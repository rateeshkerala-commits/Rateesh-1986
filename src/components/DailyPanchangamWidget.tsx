import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock, MapPin, Moon, Sparkles, Sunrise, Sunset } from 'lucide-react';
import {
  calculateDailyPanchangam,
  PANCHANGAM_LOCATIONS,
  type TimeWindow,
} from '../utils/panchangamLogic';

const LOCATION_STORAGE_KEY = 'panchangam_location_v1';

interface DailyPanchangamWidgetProps {
  accentColor: string;
  defaultLocationId?: string;
}

function formatStatusLabel(status: TimeWindow['status']): string {
  if (status === 'active') return 'Now Active';
  if (status === 'upcoming') return 'Upcoming';
  return 'Passed';
}

function statusTextClass(status: TimeWindow['status'], kind: 'auspicious' | 'caution'): string {
  if (status === 'active') {
    return kind === 'auspicious' ? 'text-[#065F46] dark:text-[#6EE7B7] font-semibold' : 'text-[#991B1B] dark:text-[#FCA5A5] font-semibold';
  }
  if (status === 'upcoming') return 'text-[#92400E] dark:text-[#FCD34D] font-medium';
  return 'text-[#78716C] dark:text-[#8E877D]';
}

function segmentStyle(
  win: TimeWindow,
  sunrise: number,
  sunset: number
): { left: string; width: string } {
  const span = Math.max(1, sunset - sunrise);
  const leftPct = Math.max(0, Math.min(100, ((win.startMinutes - sunrise) / span) * 100));
  const widthPct = Math.max(1, Math.min(100 - leftPct, ((win.endMinutes - win.startMinutes) / span) * 100));
  return { left: `${leftPct}%`, width: `${widthPct}%` };
}

export function DailyPanchangamWidget({
  accentColor,
  defaultLocationId,
}: DailyPanchangamWidgetProps) {
  const [locationId, setLocationId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(LOCATION_STORAGE_KEY);
        if (saved && PANCHANGAM_LOCATIONS.some((l) => l.id === saved)) return saved;
      } catch {
        // ignore storage restrictions
      }
    }
    return defaultLocationId && PANCHANGAM_LOCATIONS.some((l) => l.id === defaultLocationId)
      ? defaultLocationId
      : PANCHANGAM_LOCATIONS[0].id;
  });

  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const handleLocationChange = (nextId: string) => {
    setLocationId(nextId);
    try {
      window.localStorage.setItem(LOCATION_STORAGE_KEY, nextId);
    } catch {
      // ignore storage restrictions
    }
  };

  const activeLocation = useMemo(
    () => PANCHANGAM_LOCATIONS.find((l) => l.id === locationId) ?? PANCHANGAM_LOCATIONS[0],
    [locationId]
  );

  const panchangam = useMemo(
    () => calculateDailyPanchangam(now, activeLocation),
    [now, activeLocation]
  );

  const daylightSpan = Math.max(1, panchangam.sunsetMinutes - panchangam.sunriseMinutes);
  const nowPct =
    panchangam.currentLocalMinutes >= panchangam.sunriseMinutes &&
    panchangam.currentLocalMinutes <= panchangam.sunsetMinutes
      ? ((panchangam.currentLocalMinutes - panchangam.sunriseMinutes) / daylightSpan) * 100
      : null;

  const timings: Array<{
    key: string;
    label: string;
    subtitle: string;
    window: TimeWindow;
    kind: 'auspicious' | 'caution';
    barColor: string;
  }> = [
    {
      key: 'abhijit',
      label: 'Abhijit Muhurtam',
      subtitle: 'Most auspicious midday window',
      window: panchangam.abhijitMuhurtam,
      kind: 'auspicious',
      barColor: '#14532D',
    },
    {
      key: 'rahu',
      label: 'Rahu Kalam',
      subtitle: 'Avoid starting new ventures',
      window: panchangam.rahuKalam,
      kind: 'caution',
      barColor: '#9B1C1C',
    },
    {
      key: 'gulika',
      label: 'Gulika Kalam',
      subtitle: 'Traditional caution window',
      window: panchangam.gulikaKalam,
      kind: 'caution',
      barColor: '#B45309',
    },
    {
      key: 'yama',
      label: 'Yamagandam',
      subtitle: 'Quiet routine observance',
      window: panchangam.yamagandam,
      kind: 'caution',
      barColor: '#78716C',
    },
  ];

  return (
    <section
      id="sec-panchangam"
      aria-labelledby="panchangam-heading"
      className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-14"
    >
      <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/90 overflow-hidden shadow-[0_10px_30px_-18px_rgba(28,25,23,0.16)]">
        {/* Header Bar */}
        <div className="px-5 sm:px-7 py-5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/70 dark:bg-[#12192B]/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p
              className="text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-1.5"
              style={{ color: accentColor }}
            >
              <CalendarDays className="w-3.5 h-3.5 shrink-0" />
              Daily Kerala Panchangam · IST
            </p>
            <h2
              id="panchangam-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight"
            >
              {panchangam.displayDate} — {panchangam.vara.malayalam} ({panchangam.vara.english})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-center">
            <label className="inline-flex items-center gap-2 text-xs text-[#57534E] dark:text-[#ABA397]">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
              <select
                aria-label="Select Panchangam location"
                value={activeLocation.id}
                onChange={(e) => handleLocationChange(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] focus:outline-none"
                style={{ borderColor: undefined }}
              >
                {PANCHANGAM_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.label} ({loc.region})
                  </option>
                ))}
              </select>
            </label>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E] dark:text-[#ABA397] tabular-nums">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {panchangam.currentTimeLabel} IST
            </span>
          </div>
        </div>

        {/* Body: Nakshatram & Tithi (left) + Sunrise/Sunset & Muhurtam Cards (right) */}
        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Nakshatram & Tithi Highlight */}
            <div className="lg:col-span-5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/90 dark:bg-[#12192B]/90 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p
                  className="text-[11px] uppercase tracking-[0.16em] font-semibold inline-flex items-center gap-1.5"
                  style={{ color: accentColor }}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  Today’s Nakshatram (Star)
                </p>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-none">
                    {panchangam.nakshatram.malayalam}
                  </p>
                  {panchangam.nakshatram.sanskrit !== panchangam.nakshatram.malayalam && (
                    <span className="font-serif italic text-xl text-[#57534E] dark:text-[#ABA397]">
                      ({panchangam.nakshatram.sanskrit})
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#44403C] dark:text-[#D1C6B5] tabular-nums">
                  Pada {panchangam.nakshatram.pada} of 4 · Presiding deity:{' '}
                  <strong className="font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                    {panchangam.nakshatram.deity}
                  </strong>
                </p>
                {panchangam.nakshatram.changesDuringDay && (
                  <p className="text-[11px] text-[#92400E] dark:text-[#FCD34D] leading-relaxed">
                    Transitions later today to{' '}
                    <strong>
                      {panchangam.nakshatram.nextMalayalam} ({panchangam.nakshatram.nextSanskrit})
                    </strong>
                    .
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[#E5DDD0] dark:border-[#26324E] grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-0.5">
                  <p className="text-[#78716C] dark:text-[#8E877D] inline-flex items-center gap-1">
                    <Moon className="w-3 h-3 shrink-0" />
                    Tithi
                  </p>
                  <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                    {panchangam.tithi.name}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">{panchangam.tithi.paksha}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[#78716C] dark:text-[#8E877D]">Vara (Weekday)</p>
                  <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                    {panchangam.vara.sanskrit}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#ABA397]">{panchangam.daylightNote}</p>
                </div>
              </div>
            </div>

            {/* 4 Timing Windows Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {timings.map((item) => (
                <div
                  key={item.key}
                  style={{ borderLeftColor: item.barColor }}
                  className={`rounded-xl border border-[#E5DDD0] dark:border-[#26324E] border-l-[3px] p-4 flex flex-col justify-between gap-2 transition-colors ${
                    item.window.status === 'active'
                      ? item.kind === 'auspicious'
                        ? 'bg-[#ECFDF5]/80 dark:bg-[#0B2A20]/80'
                        : 'bg-[#FEF2F2]/75 dark:bg-[#2F1419]/75'
                      : 'bg-[#FFFFFF]/90 dark:bg-[#12192B]/90'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#57534E] dark:text-[#ABA397] mt-0.5">{item.subtitle}</p>
                    </div>
                    <span className={`text-[11px] whitespace-nowrap shrink-0 ${statusTextClass(item.window.status, item.kind)}`}>
                      {formatStatusLabel(item.window.status)}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">
                    {item.window.startLabel} – {item.window.endLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Daylight Visual Timeline Bar */}
          <div className="space-y-2 pt-2 border-t border-[#E5DDD0] dark:border-[#26324E]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#44403C] dark:text-[#D1C6B5] tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                <Sunrise className="w-3.5 h-3.5 text-[#B45309]" />
                Sunrise {panchangam.sunriseLabel}
              </span>
              <div className="hidden sm:flex items-center gap-4 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#14532D]" aria-hidden="true" />
                  Abhijit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#9B1C1C]" aria-hidden="true" />
                  Rahu Kalam
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#B45309]" aria-hidden="true" />
                  Gulika Kalam
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F5EDE0]">
                Sunset {panchangam.sunsetLabel}
                <Sunset className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#F87171]" />
              </span>
            </div>

            <div className="relative h-3.5 w-full rounded-full bg-[#E5DDD0] overflow-visible">
              {/* Gulika */}
              <span
                title={`Gulika Kalam: ${panchangam.gulikaKalam.startLabel} – ${panchangam.gulikaKalam.endLabel}`}
                style={segmentStyle(
                  panchangam.gulikaKalam,
                  panchangam.sunriseMinutes,
                  panchangam.sunsetMinutes
                )}
                className="absolute top-0 bottom-0 bg-[#B45309]/80 rounded-xs"
              />
              {/* Rahu */}
              <span
                title={`Rahu Kalam: ${panchangam.rahuKalam.startLabel} – ${panchangam.rahuKalam.endLabel}`}
                style={segmentStyle(
                  panchangam.rahuKalam,
                  panchangam.sunriseMinutes,
                  panchangam.sunsetMinutes
                )}
                className="absolute top-0 bottom-0 bg-[#9B1C1C]/90 rounded-xs"
              />
              {/* Abhijit */}
              <span
                title={`Abhijit Muhurtam: ${panchangam.abhijitMuhurtam.startLabel} – ${panchangam.abhijitMuhurtam.endLabel}`}
                style={segmentStyle(
                  panchangam.abhijitMuhurtam,
                  panchangam.sunriseMinutes,
                  panchangam.sunsetMinutes
                )}
                className="absolute -top-0.5 -bottom-0.5 bg-[#14532D] rounded-xs shadow-xs"
              />
              {/* Current Time Marker */}
              {nowPct !== null && (
                <span
                  title={`Current time: ${panchangam.currentTimeLabel} IST`}
                  style={{ left: `${nowPct}%` }}
                  className="absolute -top-1.5 -bottom-1.5 w-[2.5px] -translate-x-1/2 bg-[#1C1917] dark:bg-[#253252] rounded-full shadow-xs"
                />
              )}
            </div>

            <p className="text-[11px] text-[#78716C] dark:text-[#8E877D] leading-relaxed">
              Computed locally using Lahiri sidereal (Nirayana) solar–lunar ephemeris for{' '}
              {activeLocation.label}. Always confirm ceremonial muhurthams and temple festival
              timings with your local temple panchangam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
