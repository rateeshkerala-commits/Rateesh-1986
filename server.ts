import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  expressSafeErrorMiddleware,
  fetchWithFastRetry,
  installProcessCrashGuards,
  pruneExpiredEntries,
  safeRoute,
  ServiceCircuitBreaker,
} from './server/resilience.ts';

installProcessCrashGuards();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ALLOWED_LANGUAGES = new Set([
  'English',
  'Malayalam',
  'Tamil',
  'Telugu',
  'Kannada',
  'Hindi',
  'Marathi',
  'Bengali',
  'Odia',
  'Gujarati',
  'Punjabi',
  'Assamese',
]);
const ALLOWED_VOICES = new Set(['Charon', 'Kore', 'Puck', 'Fenrir', 'Zephyr']);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Bounded in-memory caches + temp disk cache so already-generated chants do not burn quota on restart
const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 64;
const TTS_DISK_CACHE_DIR = path.join(os.tmpdir(), 'muchilot-tts-cache');
const translateCache = new Map<string, string[]>();
const MAX_TRANSLATE_CACHE = 128;

try {
  fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });
} catch {
  // ignore disk cache dir creation errors
}

function getTtsDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return path.join(TTS_DISK_CACHE_DIR, `${hash}.txt`);
}

function readCachedTtsAudio(cacheKey: string): string | null {
  const memHit = ttsCache.get(cacheKey);
  if (memHit) return memHit;
  try {
    const filePath = getTtsDiskCachePath(cacheKey);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8').trim();
      if (data) {
        setBoundedCache(ttsCache, cacheKey, data, MAX_TTS_CACHE);
        return data;
      }
    }
  } catch {
    // ignore disk read failure
  }
  return null;
}

function writeCachedTtsAudio(cacheKey: string, audioBase64: string): void {
  setBoundedCache(ttsCache, cacheKey, audioBase64, MAX_TTS_CACHE);
  try {
    fs.writeFileSync(getTtsDiskCachePath(cacheKey), audioBase64, 'utf8');
  } catch {
    // ignore disk write failure
  }
}

let ttsCooldownUntilMs = 0;
let ttsCooldownScope: 'minute' | 'daily' | 'unknown' = 'unknown';
let ttsCooldownMessage = '';

function parseServerQuotaError(err: unknown): {
  isQuota: boolean;
  scope: 'minute' | 'daily' | 'unknown';
  retryAfterSeconds: number;
  userMessage: string;
} {
  const raw = err instanceof Error ? err.message : String(err);
  const isQuota = /429|RESOURCE_EXHAUSTED|quota|rate[- ]limit/i.test(raw);
  if (!isQuota) {
    return {
      isQuota: false,
      scope: 'unknown',
      retryAfterSeconds: 0,
      userMessage: raw,
    };
  }
  const isDaily = /PerDay|per day/i.test(raw);
  const isMinute = /PerMinute|per minute/i.test(raw);
  const scope: 'minute' | 'daily' | 'unknown' = isDaily
    ? 'daily'
    : isMinute
    ? 'minute'
    : 'unknown';

  let retryAfterSeconds = scope === 'daily' ? 3600 : 60;
  const delayJsonMatch = raw.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
  if (delayJsonMatch) {
    retryAfterSeconds = Math.max(15, Number(delayJsonMatch[1]));
  } else {
    const hmsMatch = raw.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i);
    if (hmsMatch && (hmsMatch[1] || hmsMatch[2] || hmsMatch[3])) {
      retryAfterSeconds = Math.max(
        15,
        Math.ceil(
          Number(hmsMatch[1] || 0) * 3600 +
            Number(hmsMatch[2] || 0) * 60 +
            Number(hmsMatch[3] || 0)
        )
      );
    }
  }

  const userMessage =
    scope === 'daily'
      ? 'Free-tier daily AI chant voice quota reached (10 chants/day). Continuing with Tanpura Shruti, Carnatic Gamaka & Manjira accompaniment; configure a billing-enabled API key in Settings > Secrets for unlimited AI vocal chanting.'
      : `AI chant voice rate limit reached. Continuing with Tanpura Shruti & Carnatic Gamaka; retry in ~${Math.min(120, retryAfterSeconds)}s.`;

  return { isQuota: true, scope, retryAfterSeconds, userMessage };
}

function setBoundedCache<T>(cache: Map<string, T>, key: string, value: T, maxSize: number) {
  if (cache.size >= maxSize) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  cache.set(key, value);
}

async function withGeminiRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isNonRetryable =
        /400|401|403|404|429|RESOURCE_EXHAUSTED|quota|rate[- ]limit|INVALID_ARGUMENT|PERMISSION_DENIED|NOT_FOUND/i.test(
          msg
        );
      if (isNonRetryable || attempt === maxRetries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function parseTranslationJson(rawText: string): string[] {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const parsed = JSON.parse(cleaned || '{}') as { translations?: unknown };
  if (!Array.isArray(parsed.translations)) {
    return [];
  }
  return parsed.translations.map((t) => String(t ?? ''));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  const TEMPLE_WEATHER_ALLOWLIST: Record<
    string,
    { id: string; label: string; region: string; lat: number; lon: number; isHillTrek: boolean }
  > = {
    sabarimala: {
      id: 'sabarimala',
      label: 'Sabarimala Sannidhanam',
      region: 'Pathanamthitta',
      lat: 9.4337,
      lon: 77.0825,
      isHillTrek: true,
    },
    pamba: {
      id: 'pamba',
      label: 'Pamba & Nilakkal Base',
      region: 'Pathanamthitta',
      lat: 9.4126,
      lon: 77.0659,
      isHillTrek: true,
    },
    kannur: {
      id: 'kannur',
      label: 'Kannur (Muchilot & Chirakkal)',
      region: 'North Malabar',
      lat: 11.8745,
      lon: 75.3704,
      isHillTrek: false,
    },
    taliparamba: {
      id: 'taliparamba',
      label: 'Taliparamba (Rajarajeshwara)',
      region: 'North Malabar',
      lat: 12.0439,
      lon: 75.3602,
      isHillTrek: false,
    },
    parassini: {
      id: 'parassini',
      label: 'Parassinikadavu Muthappan',
      region: 'North Malabar',
      lat: 11.9845,
      lon: 75.3941,
      isHillTrek: false,
    },
    madayikavu: {
      id: 'madayikavu',
      label: 'Madayikavu & Payyanur',
      region: 'North Malabar',
      lat: 12.0308,
      lon: 75.2528,
      isHillTrek: false,
    },
  };

  interface WeatherCacheEntry {
    expiresAt: number;
    payload: unknown;
  }
  const templeWeatherCache = new Map<string, WeatherCacheEntry>();
  const WEATHER_CACHE_TTL_MS = 10 * 60 * 1000;
  const weatherBreaker = new ServiceCircuitBreaker({
    name: 'open-meteo',
    failureThreshold: 3,
    cooldownMs: 30_000,
  });

  // Periodically prune expired weather cache entries without holding the event loop open
  const pruneTimer = setInterval(() => {
    pruneExpiredEntries(templeWeatherCache);
  }, 5 * 60 * 1000);
  pruneTimer.unref?.();

  app.get('/api/temple-weather', safeRoute(async (req: Request, res: Response) => {
    const rawId = typeof req.query.location === 'string' ? req.query.location.trim().toLowerCase() : 'sabarimala';
    const hub = TEMPLE_WEATHER_ALLOWLIST[rawId];
    if (!hub) {
      res.status(400).json({ error: 'Unsupported temple location.' });
      return;
    }

    const nowMs = Date.now();
    const cached = templeWeatherCache.get(hub.id);
    if (cached && cached.expiresAt > nowMs) {
      res.json({ ...(cached.payload as Record<string, unknown>), cached: true });
      return;
    }

    if (!weatherBreaker.canAttempt(nowMs)) {
      if (cached) {
        res.json({ ...(cached.payload as Record<string, unknown>), cached: true, staleFallback: true });
        return;
      }
      res.status(503).json({ error: 'Live weather service is recovering automatically. Please retry shortly.' });
      return;
    }

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${hub.lat}&longitude=${hub.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day` +
      `&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,uv_index_max,wind_speed_10m_max` +
      `&timezone=Asia%2FKolkata&forecast_days=2`;

    try {
      const resp = await fetchWithFastRetry(url, {}, { timeoutMs: 6500, retries: 1, retryDelayMs: 180 });
      if (!resp.ok) {
        weatherBreaker.recordFailure(`HTTP ${resp.status}`);
        if (cached) {
          res.json({ ...(cached.payload as Record<string, unknown>), cached: true, staleFallback: true });
          return;
        }
        res.status(502).json({ error: 'Live weather service is temporarily unavailable.' });
        return;
      }
      const data = (await resp.json()) as {
        elevation?: number;
        current?: {
          time?: string;
          temperature_2m?: number;
          relative_humidity_2m?: number;
          apparent_temperature?: number;
          precipitation?: number;
          weather_code?: number;
          wind_speed_10m?: number;
          is_day?: number;
        };
        daily?: {
          time?: string[];
          weather_code?: number[];
          temperature_2m_max?: number[];
          temperature_2m_min?: number[];
          precipitation_probability_max?: number[];
          precipitation_sum?: number[];
          uv_index_max?: number[];
          wind_speed_10m_max?: number[];
        };
        hourly?: {
          time?: string[];
          temperature_2m?: number[];
          precipitation_probability?: number[];
          weather_code?: number[];
          wind_speed_10m?: number[];
        };
      };

      const pickDay = (idx: number) => ({
        dateIso: data.daily?.time?.[idx] ?? '',
        weatherCode: Number(data.daily?.weather_code?.[idx] ?? 0),
        tempMaxC: Number(data.daily?.temperature_2m_max?.[idx] ?? 0),
        tempMinC: Number(data.daily?.temperature_2m_min?.[idx] ?? 0),
        precipProbMax: Number(data.daily?.precipitation_probability_max?.[idx] ?? 0),
        precipSumMm: Number(data.daily?.precipitation_sum?.[idx] ?? 0),
        uvIndexMax: Number(data.daily?.uv_index_max?.[idx] ?? 0),
        windMaxKmh: Number(data.daily?.wind_speed_10m_max?.[idx] ?? 0),
      });

      const hourlyTimes = data.hourly?.time ?? [];
      const hourlyPoints = hourlyTimes.map((time, idx) => ({
        time,
        tempC: Number(data.hourly?.temperature_2m?.[idx] ?? 0),
        precipProb: Number(data.hourly?.precipitation_probability?.[idx] ?? 0),
        weatherCode: Number(data.hourly?.weather_code?.[idx] ?? 0),
        windKmh: Number(data.hourly?.wind_speed_10m?.[idx] ?? 0),
      }));

      const payload = {
        fetchedAt: new Date(nowMs).toISOString(),
        elevationM: typeof data.elevation === 'number' ? Math.round(data.elevation) : null,
        location: hub,
        current: {
          time: data.current?.time ?? '',
          tempC: Number(data.current?.temperature_2m ?? 0),
          feelsLikeC: Number(data.current?.apparent_temperature ?? 0),
          humidity: Number(data.current?.relative_humidity_2m ?? 0),
          precipitationMm: Number(data.current?.precipitation ?? 0),
          weatherCode: Number(data.current?.weather_code ?? 0),
          windKmh: Number(data.current?.wind_speed_10m ?? 0),
          isDay: data.current?.is_day !== 0,
        },
        today: pickDay(0),
        tomorrow: pickDay(1),
        hourly: hourlyPoints,
      };

      weatherBreaker.recordSuccess();
      setBoundedCache(
        templeWeatherCache,
        hub.id,
        { expiresAt: nowMs + WEATHER_CACHE_TTL_MS, payload },
        16
      );
      res.json({ ...payload, cached: false });
    } catch (err) {
      weatherBreaker.recordFailure(err);
      if (cached) {
        res.json({ ...(cached.payload as Record<string, unknown>), cached: true, staleFallback: true });
        return;
      }
      console.error('Temple weather fetch error:', err);
      res.status(502).json({ error: 'Unable to reach live weather feed right now.' });
    }
  }));

  const openAudioCache = new Map<string, unknown[]>();
  const MAX_OPEN_AUDIO_CACHE = 48;
  const archiveBreaker = new ServiceCircuitBreaker({
    name: 'archive-org',
    failureThreshold: 3,
    cooldownMs: 30_000,
  });

  function formatArchiveLicenseLabel(rawUrl: string): string {
    const u = rawUrl.toLowerCase();
    if (u.includes('publicdomain/zero') || u.includes('cc0')) return 'CC0 Public Domain';
    if (u.includes('publicdomain/mark')) return 'Public Domain Mark';
    if (u.includes('publicdomain')) return 'Public Domain';
    const match = u.match(/licenses\/([a-z-]+)\/([\d.]+)/);
    if (match) return `CC ${match[1].toUpperCase()} ${match[2]}`;
    if (u.includes('creativecommons')) return 'Creative Commons';
    return 'Open Archive';
  }

  function formatLengthLabel(rawLen: unknown): string {
    const secs = Number(rawLen);
    if (!Number.isFinite(secs) || secs <= 0) return '';
    const mins = Math.floor(secs / 60);
    const rem = Math.round(secs % 60);
    return `${mins}:${String(rem).padStart(2, '0')}`;
  }

  app.get('/api/open-audio/search', safeRoute(async (req: Request, res: Response) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const cleanQuery = rawQuery.replace(/[^\p{L}\p{N}\s\-']/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (cleanQuery.length < 2) {
      res.status(400).json({ error: 'Enter at least 2 characters to search open-source audio.' });
      return;
    }

    const cacheKey = cleanQuery.toLowerCase();
    const cachedResults = openAudioCache.get(cacheKey);
    if (cachedResults) {
      res.json({ query: cleanQuery, results: cachedResults, cached: true });
      return;
    }

    if (!archiveBreaker.canAttempt()) {
      res.status(503).json({ error: 'Open-source archive search is recovering automatically. Please retry shortly.' });
      return;
    }

    const archiveQuery = `mediatype:audio AND (${cleanQuery}) AND (licenseurl:*creativecommons* OR licenseurl:*publicdomain* OR licenseurl:*cc0*)`;
    const searchUrl =
      `https://archive.org/advancedsearch.php?q=${encodeURIComponent(archiveQuery)}` +
      `&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=licenseurl&rows=8&output=json`;

    try {
      const searchResp = await fetchWithFastRetry(searchUrl, {}, { timeoutMs: 7500, retries: 1, retryDelayMs: 180 });
      if (!searchResp.ok) {
        archiveBreaker.recordFailure(`HTTP ${searchResp.status}`);
        res.status(502).json({ error: 'Open-source archive search is temporarily unavailable.' });
        return;
      }
      const searchJson = (await searchResp.json()) as {
        response?: {
          docs?: Array<{
            identifier?: string;
            title?: string;
            creator?: string | string[];
            licenseurl?: string;
          }>;
        };
      };
      const docs = (searchJson.response?.docs ?? []).slice(0, 6);

      const resolved = await Promise.all(
        docs.map(async (doc) => {
          const id = typeof doc.identifier === 'string' ? doc.identifier.trim() : '';
          if (!id) return null;
          try {
            const metaResp = await fetch(
              `https://archive.org/metadata/${encodeURIComponent(id)}`,
              { signal: AbortSignal.timeout(7000) }
            );
            if (!metaResp.ok) return null;
            const meta = (await metaResp.json()) as {
              metadata?: { licenseurl?: string; creator?: string | string[]; title?: string };
              files?: Array<{
                name?: string;
                source?: string;
                length?: string | number;
                size?: string | number;
                title?: string;
              }>;
            };
            const files = meta.files ?? [];
            const mp3s = files.filter(
              (f) => typeof f.name === 'string' && /\.mp3$/i.test(f.name) && f.source === 'original'
            );
            const chosen = mp3s[0] ?? files.find((f) => typeof f.name === 'string' && /\.(mp3|ogg|m4a)$/i.test(f.name));
            if (!chosen || !chosen.name) return null;

            const encodedPath = chosen.name
              .split('/')
              .map((seg) => encodeURIComponent(seg))
              .join('/');
            const licenseUrl = meta.metadata?.licenseurl || doc.licenseurl || '';
            const rawCreator = meta.metadata?.creator ?? doc.creator ?? '';
            const creator = Array.isArray(rawCreator) ? rawCreator[0] || '' : String(rawCreator || '');

            return {
              id: `${id}/${chosen.name}`,
              title: String(chosen.title || doc.title || meta.metadata?.title || id).trim(),
              creator: creator.trim() || 'Internet Archive Contributor',
              license: formatArchiveLicenseLabel(licenseUrl),
              licenseUrl,
              duration: formatLengthLabel(chosen.length),
              sizeMb: chosen.size ? Number((Number(chosen.size) / 1024 / 1024).toFixed(1)) : null,
              audioUrl: `https://archive.org/download/${encodeURIComponent(id)}/${encodedPath}`,
              sourcePageUrl: `https://archive.org/details/${encodeURIComponent(id)}`,
            };
          } catch {
            return null;
          }
        })
      );

      archiveBreaker.recordSuccess();
      const results = resolved.filter((item): item is NonNullable<typeof item> => item !== null);
      setBoundedCache(openAudioCache, cacheKey, results, MAX_OPEN_AUDIO_CACHE);
      res.json({ query: cleanQuery, results, cached: false });
    } catch (err) {
      archiveBreaker.recordFailure(err);
      console.error('Open audio search error:', err);
      res.status(502).json({ error: 'Unable to reach Internet Archive right now. Please try again.' });
    }
  }));

  app.post('/api/recite-tts', safeRoute(async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets to enable Indianized AI voice chanting.',
      });
      return;
    }

    const body = req.body as {
      text?: unknown;
      language?: unknown;
      voiceName?: unknown;
      raga?: unknown;
      bypassCooldown?: unknown;
    };

    const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
    const language =
      typeof body?.language === 'string' && ALLOWED_LANGUAGES.has(body.language)
        ? body.language
        : 'Malayalam';
    const voiceName =
      typeof body?.voiceName === 'string' && ALLOWED_VOICES.has(body.voiceName)
        ? body.voiceName
        : 'Charon';
    const raga = typeof body?.raga === 'string' ? body.raga.trim().slice(0, 80) : '';

    if (rawText.length < 2 || rawText.length > 900) {
      res.status(400).json({ error: 'Text must be between 2 and 900 characters.' });
      return;
    }

    const cacheKey = `${language}:${voiceName}:${rawText}`;
    const cached = readCachedTtsAudio(cacheKey);
    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    if (body?.bypassCooldown === true) {
      ttsCooldownUntilMs = 0;
    }

    const now = Date.now();
    if (now < ttsCooldownUntilMs) {
      const remainingSeconds = Math.max(1, Math.ceil((ttsCooldownUntilMs - now) / 1000));
      res.status(429).json({
        error: ttsCooldownMessage,
        code: 'QUOTA_EXHAUSTED',
        quotaScope: ttsCooldownScope,
        retryAfterSeconds: remainingSeconds,
      });
      return;
    }

    try {
      const styleGuidance =
        `Authentic North Malabar Kerala Kavu devotional Bhagavathi stotram and Thottam chanting with ${language} and Sanskrit pronunciation, ` +
        `clear Indian retroflex and aspirated consonants, serene rhythmic pauses between lines, warm meditative reverence` +
        (raga ? `, subtle ${raga} cadence` : '') +
        `.`;

      const response = await withGeminiRetry(() =>
        ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: rawText,
                  speechMetadata: {
                    style: styleGuidance,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName },
              },
            },
          },
        })
      );

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: 'Audio synthesis returned an empty response.' });
        return;
      }

      writeCachedTtsAudio(cacheKey, base64Audio);
      res.json({ audioBase64: base64Audio, mimeType: 'audio/wav', cached: false });
    } catch (err) {
      const quota = parseServerQuotaError(err);
      if (quota.isQuota) {
        const cooldownMs =
          quota.scope === 'daily'
            ? Math.min(6 * 3600 * 1000, Math.max(30 * 60 * 1000, quota.retryAfterSeconds * 1000))
            : Math.min(5 * 60 * 1000, Math.max(45 * 1000, quota.retryAfterSeconds * 1000));
        ttsCooldownUntilMs = Date.now() + cooldownMs;
        ttsCooldownScope = quota.scope;
        ttsCooldownMessage = quota.userMessage;
        console.warn(
          `Gemini TTS ${quota.scope} quota reached; cooling down for ${Math.round(cooldownMs / 1000)}s.`
        );
        res.status(429).json({
          error: quota.userMessage,
          code: 'QUOTA_EXHAUSTED',
          quotaScope: quota.scope,
          retryAfterSeconds: Math.ceil(cooldownMs / 1000),
        });
        return;
      }

      console.error('Gemini TTS error:', err);
      const message =
        err instanceof Error ? err.message : 'Unable to generate Indianized devotional audio.';
      res.status(502).json({ error: message });
    }
  }));

  app.post('/api/translate', safeRoute(async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets to enable AI translation.',
      });
      return;
    }

    const body = req.body as {
      texts?: unknown;
      targetLanguage?: unknown;
    };

    const targetLanguage =
      typeof body?.targetLanguage === 'string' ? body.targetLanguage.trim() : '';
    if (!ALLOWED_LANGUAGES.has(targetLanguage)) {
      res.status(400).json({ error: 'Unsupported target language.' });
      return;
    }

    if (!Array.isArray(body?.texts) || body.texts.length === 0 || body.texts.length > 6) {
      res.status(400).json({ error: 'Provide between 1 and 6 text items to translate.' });
      return;
    }

    const cleanTexts = body.texts.map((item) =>
      typeof item === 'string' ? item.trim().slice(0, 4000) : ''
    );
    if (cleanTexts.every((t) => t.length === 0)) {
      res.status(400).json({ error: 'Translation texts cannot be empty.' });
      return;
    }

    const translateKey = `${targetLanguage}:${JSON.stringify(cleanTexts)}`;
    const cachedTranslation = translateCache.get(translateKey);
    if (cachedTranslation) {
      res.json({ translations: cachedTranslation, cached: true });
      return;
    }

    try {
      const translations = await withGeminiRetry(async () => {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: JSON.stringify({
            targetLanguage,
            texts: cleanTexts,
          }),
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            systemInstruction:
              `Translate each string in the input "texts" array naturally and respectfully into ${targetLanguage} using the native ${targetLanguage} script (for example Malayalam, Tamil, Telugu, Kannada, Devanagari, Bengali, Odia, Gujarati, Gurmukhi, or Assamese script). Preserve devotional salutations ("Amme Bhagavathi Saranam", "Om Sri Muchilot Bhagavathye Namah", "Amma", "Theyyam", "Kavu") accurately. Return the exact same number of strings in the exact same order.`,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                translations: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ['translations'],
            },
          },
        });

        const parsed = parseTranslationJson(response.text ?? '{}');
        if (parsed.length === 0) {
          throw new Error('Translation returned no items.');
        }
        return parsed;
      });

      setBoundedCache(translateCache, translateKey, translations, MAX_TRANSLATE_CACHE);
      res.json({ translations, cached: false });
    } catch (err) {
      const quota = parseServerQuotaError(err);
      if (quota.isQuota) {
        console.warn(`Gemini translate ${quota.scope} quota reached.`);
        res.status(429).json({
          error: 'Translation quota limit reached temporarily. Please wait a moment and try again.',
          code: 'QUOTA_EXHAUSTED',
          retryAfterSeconds: quota.retryAfterSeconds,
        });
        return;
      }
      console.error('Gemini translate error:', err);
      const message =
        err instanceof Error ? err.message : 'Unable to translate text at the moment.';
      res.status(502).json({ error: message });
    }
  }));

  app.use(expressSafeErrorMiddleware);

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.use(expressSafeErrorMiddleware);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Muchilot Bhagavathi Sangam server running at http://0.0.0.0:${PORT}`);
  });
}

void startServer();
