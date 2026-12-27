import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Moon,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
  Wind,
} from 'lucide-react';
import {
  buildPilgrimTravelAdvice,
  computePilgrimMuhurthams,
  describeWmoWeather,
  selectKeyHourlySlots,
  TEMPLE_WEATHER_HUBS,
  type TempleWeatherHubId,
  type TempleWeatherPayload,
  type WeatherIconKind,
} from '../utils/templeWeatherLogic';

const WEATHER_STORAGE_KEY = 'sacred_kerala_weather_v1';

type WeatherCacheMap = Partial<Record<TempleWeatherHubId, TempleWeatherPayload>>;

function readStoredWeather(): WeatherCacheMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(WEATHER_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as WeatherCacheMap) : {};
  } catch {
    return {};
  }
}

function writeStoredWeather(hubId: TempleWeatherHubId, payload: TempleWeatherPayload): void {
  if (typeof window === 'undefined') return;
  try {
    const prev = readStoredWeather();
    prev[hubId] = payload;
    window.localStorage.setItem(WEATHER_STORAGE_KEY, JSON.stringify(prev));
  } catch {
    // ignore storage quota errors
  }
}

function WeatherGlyph({ icon, className }: { icon: WeatherIconKind; className?: string }) {
  switch (icon) {
    case 'sun':
      return <Sun className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'cloud-sun':
      return <CloudSun className={className} />;
    case 'fog':
      return <CloudFog className={className} />;
    case 'rain':
      return <CloudRain className={className} />;
    case 'storm':
      return <CloudLightning className={className} />;
    default:
      return <Cloud className={className} />;
  }
}

interface TempleWeatherMuhurthamWidgetProps {
  defaultLocationId?: TempleWeatherHubId;
  defaultDayOffset?: 0 | 1;
  accentColor?: string;
  compact?: boolean;
}

export function TempleWeatherMuhurthamWidget({
  defaultLocationId = 'sabarimala',
  defaultDayOffset = 1,
  accentColor,
  compact = false,
}: TempleWeatherMuhurthamWidgetProps) {
  const [selectedHubId, setSelectedHubId] = useState<TempleWeatherHubId>(defaultLocationId);
  const [dayOffset, setDayOffset] = useState<0 | 1>(defaultDayOffset);
  const [showMalayalam, setShowMalayalam] = useState(false);
  const [weatherByHub, setWeatherByHub] = useState<WeatherCacheMap>(() => readStoredWeather());
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usingCachedOffline, setUsingCachedOffline] = useState(false);

  const activeHub = useMemo(
    () => TEMPLE_WEATHER_HUBS.find((h) => h.id === selectedHubId) ?? TEMPLE_WEATHER_HUBS[0],
    [selectedHubId]
  );

  const resolvedAccent =
    accentColor ?? (activeHub.group === 'sabarimala' ? '#14532D' : '#9B1C1C');

  const fetchHubWeather = useCallback(async (hubId: TempleWeatherHubId, force = false) => {
    const existing = readStoredWeather()[hubId];
    const ageMs = existing ? Date.now() - new Date(existing.fetchedAt).getTime() : Infinity;
    if (!force && existing && ageMs < 8 * 60 * 1000) {
      setWeatherByHub((prev) => (prev[hubId] ? prev : { ...prev, [hubId]: existing }));
      setFetchError(null);
      setUsingCachedOffline(false);
      return;
    }

    setLoading(true);
    setFetchError(null);
    setUsingCachedOffline(false);

    try {
      const resp = await fetch(`/api/temple-weather?location=${encodeURIComponent(hubId)}`);
      if (!resp.ok) {
        throw new Error(`Weather request returned ${resp.status}`);
      }
      const data = (await resp.json()) as TempleWeatherPayload;
      writeStoredWeather(hubId, data);
      setWeatherByHub((prev) => ({ ...prev, [hubId]: data }));
    } catch {
      if (existing) {
        setWeatherByHub((prev) => ({ ...prev, [hubId]: existing }));
        setUsingCachedOffline(true);
      } else {
        setFetchError(
          'Live weather is unavailable offline right now. Auspicious Muhurtham timings below are still calculated accurately.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchHubWeather(selectedHubId, false);
  }, [selectedHubId, fetchHubWeather]);

  const now = useMemo(() => new Date(), [selectedHubId, dayOffset]);
  const muhurtham = useMemo(
    () => computePilgrimMuhurthams(now, activeHub, dayOffset),
    [now, activeHub, dayOffset]
  );

  const payload = weatherByHub[selectedHubId];
  const activeDayWeather = payload ? (dayOffset === 0 ? payload.today : payload.tomorrow) : null;
  const hourlySlots = useMemo(() => {
    if (!payload || !activeDayWeather) return [];
    return selectKeyHourlySlots(payload.hourly, activeDayWeather.dateIso);
  }, [payload, activeDayWeather]);

  const weatherSummary = useMemo(() => {
    if (!payload || !activeDayWeather) return null;
    if (dayOffset === 0) {
      return describeWmoWeather(payload.current.weatherCode, payload.current.isDay);
    }
    return describeWmoWeather(activeDayWeather.weatherCode, true);
  }, [payload, activeDayWeather, dayOffset]);

  const travelAdvice = useMemo(() => {
    if (!activeDayWeather) return null;
    return buildPilgrimTravelAdvice(activeDayWeather, activeHub);
  }, [activeDayWeather, activeHub]);

  const updatedLabel = useMemo(() => {
    if (!payload?.fetchedAt) return null;
    try {
      return new Date(payload.fetchedAt).toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata',
      });
    } catch {
      return null;
    }
  }, [payload?.fetchedAt]);

  return (
    <section
      id="travel-weather"
      aria-label="Live Weather and Auspicious Muhurtham Planner"
      className={`scroll-mt-20 ${compact ? 'pt-6' : 'pt-10 sm:pt-12'} space-y-5`}
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5DDD0] dark:border-[#26324E] pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#14532D] dark:text-[#6EE7B7]">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>
              {showMalayalam
                ? 'തത്സമയ കാലാവസ്ഥ · ശുഭ മുഹൂർത്തം'
                : 'Tomorrow’s Pilgrimage Weather & Muhurtham'}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5EDE0]">
            {showMalayalam
              ? 'ശബരിമല & ഉത്തര മലബാർ യാത്രാ ആസൂത്രകൻ'
              : 'Sabarimala & North Malabar Travel Planner'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Day Toggle */}
          <div
            role="tablist"
            aria-label="Forecast day"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE9DD] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={dayOffset === 1}
              onClick={() => setDayOffset(1)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                dayOffset === 1
                  ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                  : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
              }`}
            >
              {showMalayalam ? 'നാളെ' : 'Tomorrow'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dayOffset === 0}
              onClick={() => setDayOffset(0)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                dayOffset === 0
                  ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                  : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
              }`}
            >
              {showMalayalam ? 'ഇന്ന് (തത്സമയം)' : 'Today (Live)'}
            </button>
          </div>

          <button
            type="button"
            aria-pressed={showMalayalam}
            onClick={() => setShowMalayalam((s) => !s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showMalayalam
                ? 'bg-[#9B1C1C] border-[#9B1C1C] text-[#FBF9F5]'
                : 'bg-[#F4EFE6] dark:bg-[#131B2E] border-[#D6CEBE] dark:border-[#344263] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C]'
            }`}
          >
            {showMalayalam ? 'മലയാളം ✓' : 'മലയാളം'}
          </button>

          <button
            type="button"
            onClick={() => void fetchHubWeather(selectedHubId, true)}
            disabled={loading}
            aria-label="Refresh live weather forecast"
            title="Refresh live weather"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#131B2E] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#14532D] dark:hover:border-[#6EE7B7] disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{showMalayalam ? 'പുതുക്കുക' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Location Switcher */}
      <div
        role="tablist"
        aria-label="Select temple location"
        className="flex items-center gap-1.5 p-1 rounded-xl bg-[#EFE9DD] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E] overflow-x-auto w-full"
      >
        {TEMPLE_WEATHER_HUBS.map((hub) => {
          const active = hub.id === selectedHubId;
          return (
            <button
              key={hub.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedHubId(hub.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#FFFFFF] dark:bg-[#253252] text-[#1C1917] dark:text-[#F5EDE0] shadow-xs'
                  : 'text-[#57534E] dark:text-[#ABA397] hover:text-[#1C1917] dark:hover:text-[#FFFBEB]'
              }`}
            >
              {showMalayalam ? hub.malayalamLabel.split(' ')[0] : hub.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Main Split Grid: Weather Card (7 cols) + Auspicious Muhurthams Card (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Weather Card */}
        <article
          style={{ borderTopColor: resolvedAccent }}
          className="lg:col-span-7 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.2)]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#57534E] dark:text-[#ABA397]">
                {activeHub.region} · {muhurtham.displayDate} ({showMalayalam ? muhurtham.weekdayMalayalam : muhurtham.weekdayLabel})
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                {showMalayalam ? activeHub.malayalamLabel : activeHub.label}
              </h3>
              {payload?.elevationM != null && activeHub.isHillTrek && (
                <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
                  Elevation ~{payload.elevationM} m · Western Ghats Forest Route
                </p>
              )}
            </div>

            {payload && activeDayWeather && weatherSummary && (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] dark:bg-[#1A243C] border border-[#E5DDD0] dark:border-[#2C3A5B] flex items-center justify-center text-[#B45309] dark:text-[#FCD34D]">
                  <WeatherGlyph icon={weatherSummary.icon} className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="font-serif text-3xl sm:text-4xl font-semibold leading-none text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                    {dayOffset === 0
                      ? `${Math.round(payload.current.tempC)}°`
                      : `${Math.round(activeDayWeather.tempMaxC)}°`}
                    <span className="text-lg font-normal text-[#57534E] dark:text-[#ABA397]">
                      {dayOffset === 0 ? 'C' : ` / ${Math.round(activeDayWeather.tempMinC)}°`}
                    </span>
                  </p>
                  <p className="text-xs font-medium text-[#44403C] dark:text-[#D1C6B5] mt-1">
                    {showMalayalam ? weatherSummary.malayalamLabel : weatherSummary.label}
                  </p>
                </div>
              </div>
            )}
          </div>

          {fetchError && !activeDayWeather && (
            <div className="rounded-xl border border-[#F59E0B]/40 bg-[#FEF3C7]/60 dark:bg-[#3A2A12]/50 p-4 text-xs text-[#92400E] dark:text-[#FDE68A]">
              {fetchError}
            </div>
          )}

          {loading && !activeDayWeather && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-pulse">
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="h-16 rounded-xl bg-[#EFE9DD] dark:bg-[#1A243C]" />
              ))}
            </div>
          )}

          {activeDayWeather && payload && (
            <>
              {/* Key Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70 p-3">
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    <Droplets className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                    {showMalayalam ? 'മഴ സാധ്യത' : 'Rain Chance'}
                  </p>
                  <p className="text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-1">
                    {Math.round(activeDayWeather.precipProbMax)}%
                    <span className="text-[11px] font-normal text-[#57534E] dark:text-[#ABA397] ml-1">
                      {activeDayWeather.precipSumMm.toFixed(1)}mm
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70 p-3">
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    <Wind className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#5EEAD4]" />
                    {showMalayalam ? 'കാറ്റ്' : 'Wind'}
                  </p>
                  <p className="text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-1">
                    {Math.round(
                      dayOffset === 0 ? payload.current.windKmh : activeDayWeather.windMaxKmh
                    )}{' '}
                    <span className="text-[11px] font-normal text-[#57534E] dark:text-[#ABA397]">
                      km/h
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70 p-3">
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    <Sun className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FCD34D]" />
                    {dayOffset === 0
                      ? showMalayalam ? 'ആർദ്രത' : 'Humidity'
                      : showMalayalam ? 'UV സൂചിക' : 'Peak UV'}
                  </p>
                  <p className="text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-1">
                    {dayOffset === 0
                      ? `${Math.round(payload.current.humidity)}%`
                      : activeDayWeather.uvIndexMax.toFixed(1)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5] dark:bg-[#0C111E]/70 p-3">
                  <p className="inline-flex items-center gap-1 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    <Sunrise className="w-3.5 h-3.5 text-[#C2410C] dark:text-[#FDBA74]" />
                    {showMalayalam ? 'ഉദയം / അസ്തമയം' : 'Sun'}
                  </p>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums mt-1.5 leading-tight">
                    {muhurtham.sunriseLabel}
                    <span className="block text-[10px] font-normal text-[#57534E] dark:text-[#ABA397]">
                      {muhurtham.sunsetLabel}
                    </span>
                  </p>
                </div>
              </div>

              {/* Hourly Travel Window Strip */}
              {hourlySlots.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57534E] dark:text-[#ABA397]">
                    {showMalayalam
                      ? dayOffset === 1 ? 'നാളത്തെ സമയക്രമം' : 'ഇന്നത്തെ സമയക്രമം'
                      : dayOffset === 1 ? 'Tomorrow by Travel Window (IST)' : 'Today by Travel Window (IST)'}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {hourlySlots.map((slot) => {
                      const info = describeWmoWeather(
                        slot.weatherCode,
                        slot.hour24 >= 6 && slot.hour24 <= 18
                      );
                      return (
                        <div
                          key={slot.hour24}
                          className="rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/60 dark:bg-[#151F35] px-2.5 py-2 text-center space-y-1"
                        >
                          <p className="text-[10px] font-medium text-[#57534E] dark:text-[#ABA397]">
                            {showMalayalam ? slot.slotMalayalam : slot.slotLabel}
                          </p>
                          <div className="flex items-center justify-center gap-1.5 text-[#1C1917] dark:text-[#F5EDE0]">
                            <WeatherGlyph
                              icon={info.icon}
                              className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FCD34D] shrink-0"
                            />
                            <span className="text-sm font-semibold tabular-nums">
                              {slot.tempC}°
                            </span>
                          </div>
                          <p className="text-[10px] text-[#1D4ED8] dark:text-[#93C5FD] tabular-nums">
                            {slot.precipProb}% rain
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Travel Advisory Footer */}
              {travelAdvice && (
                <div
                  className={`rounded-xl border p-3.5 space-y-1.5 ${
                    travelAdvice.level === 'alert'
                      ? 'border-[#DC2626]/40 bg-[#FEF2F2] dark:bg-[#2F1419] text-[#991B1B] dark:text-[#FCA5A5]'
                      : travelAdvice.level === 'caution'
                        ? 'border-[#D97706]/40 bg-[#FFFBEB] dark:bg-[#2E2311] text-[#92400E] dark:text-[#FDE68A]'
                        : 'border-[#14532D]/30 bg-[#F0FDF4] dark:bg-[#0F261D] text-[#14532D] dark:text-[#A7F3D0]'
                  }`}
                >
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    {travelAdvice.level === 'good' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    {showMalayalam ? travelAdvice.headlineMalayalam : travelAdvice.headline}
                  </p>
                  <ul className="space-y-0.5 text-[11px] leading-relaxed pl-5 list-disc">
                    {(showMalayalam ? travelAdvice.bulletsMalayalam : travelAdvice.bullets).map(
                      (line, idx) => (
                        <li key={idx}>{line}</li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {updatedLabel && (
                <p className="text-[10px] text-[#57534E] dark:text-[#ABA397]">
                  {usingCachedOffline ? 'Saved offline snapshot · ' : 'Live Open-Meteo feed · '}
                  Updated {updatedLabel} IST
                </p>
              )}
            </>
          )}
        </article>

        {/* Auspicious Times (Muhurtham) Card */}
        <article className="lg:col-span-5 rounded-2xl border border-[#D6CEBE] dark:border-[#344263] border-t-4 border-t-[#B45309] dark:border-t-[#F59E0B] bg-[#FFFFFF]/95 dark:bg-[#11192C]/95 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.2)]">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309] dark:text-[#FCD34D]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  {showMalayalam
                    ? dayOffset === 1 ? 'നാളത്തെ മുഹൂർത്തം' : 'ഇന്നത്തെ മുഹൂർത്തം'
                    : dayOffset === 1 ? 'Tomorrow’s Muhurthams' : 'Today’s Muhurthams'}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  {showMalayalam ? muhurtham.nakshatramMalayalam : muhurtham.nakshatramLabel}
                  <span className="text-sm font-normal text-[#57534E] dark:text-[#ABA397] ml-2">
                    {muhurtham.tithiLabel}
                  </span>
                </h3>
              </div>
            </div>

            {/* Auspicious Windows */}
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#14532D] dark:text-[#6EE7B7]">
                {showMalayalam ? 'ശുഭ സമയങ്ങൾ (യാത്ര & ദർശനം)' : 'Auspicious Windows'}
              </p>

              <div className="rounded-xl border border-[#14532D]/25 dark:border-[#34D399]/30 bg-[#F0FDF4]/80 dark:bg-[#0F261D]/70 p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#14532D] dark:text-[#A7F3D0]">
                    {showMalayalam ? 'ബ്രഹ്മമുഹൂർത്തം' : 'Brahma Muhurtham'}
                  </p>
                  <p className="text-[11px] text-[#44403C] dark:text-[#D1C6B5]">
                    {showMalayalam ? 'യാത്ര ആരംഭിക്കാനും പ്രാർത്ഥനയ്ക്കും' : 'Best for dawn departure & japa'}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-semibold tabular-nums text-[#14532D] dark:text-[#A7F3D0] whitespace-nowrap">
                  {muhurtham.brahmaMuhurtham.startLabel} – {muhurtham.brahmaMuhurtham.endLabel}
                </span>
              </div>

              <div className="rounded-xl border border-[#B45309]/30 dark:border-[#F59E0B]/35 bg-[#FFFBEB]/85 dark:bg-[#2E2311]/70 p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#92400E] dark:text-[#FDE68A]">
                    {showMalayalam ? 'അഭിജിത് മുഹൂർത്തം' : 'Abhijit Muhurtham'}
                  </p>
                  <p className="text-[11px] text-[#44403C] dark:text-[#D1C6B5]">
                    {showMalayalam ? 'ഉച്ചയിലെ ശുഭ സമയം' : 'Peak midday auspicious hour'}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-semibold tabular-nums text-[#92400E] dark:text-[#FDE68A] whitespace-nowrap">
                  {muhurtham.abhijitMuhurtam.startLabel} – {muhurtham.abhijitMuhurtam.endLabel}
                </span>
              </div>

              <div className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#151F35] p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    <Sunset className="w-3.5 h-3.5 text-[#C2410C] dark:text-[#FDBA74]" />
                    {showMalayalam ? 'സന്ധ്യാ ദീപാരാധന' : 'Evening Sandhya'}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    {showMalayalam ? 'ദീപാരാധനയ്ക്കും വന്ദനത്തിനും' : 'Deeparadhana & dusk darshan'}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-semibold tabular-nums text-[#1C1917] dark:text-[#F5EDE0] whitespace-nowrap">
                  {muhurtham.sandhyaDeeparadhana.startLabel} – {muhurtham.sandhyaDeeparadhana.endLabel}
                </span>
              </div>
            </div>

            {/* Caution Windows */}
            <div className="pt-2 border-t border-[#E5DDD0] dark:border-[#26324E] space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9B1C1C] dark:text-[#FCA5A5]">
                {showMalayalam ? 'ഒഴിവാക്കേണ്ട സമയങ്ങൾ' : 'Caution Windows'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 text-xs">
                <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-[#FEF2F2]/75 dark:bg-[#2B151A]/60 border border-[#FECACA]/70 dark:border-[#7F2A35]/60">
                  <span className="font-medium text-[#991B1B] dark:text-[#FCA5A5]">
                    {showMalayalam ? 'രാഹുകാലം' : 'Rahu Kalam'}
                  </span>
                  <span className="tabular-nums font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                    {muhurtham.rahuKalam.startLabel} – {muhurtham.rahuKalam.endLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#0C111E]/70 border border-[#E5DDD0] dark:border-[#26324E]">
                  <span className="font-medium text-[#57534E] dark:text-[#ABA397]">
                    {showMalayalam ? 'യമഗണ്ഡം' : 'Yamagandam'}
                  </span>
                  <span className="tabular-nums font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                    {muhurtham.yamagandam.startLabel} – {muhurtham.yamagandam.endLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#0C111E]/70 border border-[#E5DDD0] dark:border-[#26324E]">
                  <span className="font-medium text-[#57534E] dark:text-[#ABA397]">
                    {showMalayalam ? 'ഗുളികകാലം' : 'Gulika Kalam'}
                  </span>
                  <span className="tabular-nums font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                    {muhurtham.gulikaKalam.startLabel} – {muhurtham.gulikaKalam.endLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-[#57534E] dark:text-[#ABA397] pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
            Computed offline using local temple coordinates ({activeHub.lat.toFixed(2)}°N,{' '}
            {activeHub.lon.toFixed(2)}°E) &amp; Lahiri Siddhanta. Confirm temple sanctum hours
            before departure.
          </p>
        </article>
      </div>
    </section>
  );
}
