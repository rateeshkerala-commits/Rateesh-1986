import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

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

  app.post('/api/recite-tts', async (req: Request, res: Response) => {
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
  });

  app.post('/api/translate', async (req: Request, res: Response) => {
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
  });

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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Muchilot Bhagavathi Sangam server running at http://0.0.0.0:${PORT}`);
  });
}

void startServer();
