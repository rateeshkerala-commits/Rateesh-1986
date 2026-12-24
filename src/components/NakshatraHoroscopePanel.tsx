import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Compass,
  Copy,
  Flame,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import type { DailyPanchangam } from '../utils/panchangamLogic';
import type { TransitTone } from '../utils/rashiPhalamLogic';
import {
  calculateAllNakshatraHoroscopes,
  type DailyNakshatraPrediction,
} from '../utils/nakshatraHoroscopeLogic';

interface NakshatraHoroscopePanelProps {
  accentColor: string;
  showMalayalam: boolean;
  panchangam: DailyPanchangam;
  selectedStarIndex: number;
  onSelectStar: (starIndex: number) => void;
}

type ToneFilter = 'all' | TransitTone;

function toneBadgeMeta(tone: TransitTone): {
  label: string;
  dot: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
} {
  if (tone === 'auspicious') {
    return {
      label: 'Auspicious',
      dot: '#14532D',
      textClass: 'text-[#065F46] dark:text-[#86EFAC]',
      bgClass: 'bg-[#F0FDF4] dark:bg-[#0D261A]',
      borderClass: 'border-[#BBF7D0] dark:border-[#1E563B]',
    };
  }
  if (tone === 'caution') {
    return {
      label: 'Mindful',
      dot: '#9B1C1C',
      textClass: 'text-[#991B1B] dark:text-[#FCA5A5]',
      bgClass: 'bg-[#FEF2F2] dark:bg-[#2C1317]',
      borderClass: 'border-[#FECACA] dark:border-[#6B252E]',
    };
  }
  return {
    label: 'Balanced',
    dot: '#B45309',
    textClass: 'text-[#92400E] dark:text-[#FDE68A]',
    bgClass: 'bg-[#FFFBEB] dark:bg-[#2B220F]',
    borderClass: 'border-[#FDE68A] dark:border-[#634B1D]',
  };
}

function DomainMeter({
  label,
  value,
  accentColor,
}: {
  label: string;
  value: number;
  accentColor: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-[#44403C] dark:text-[#D1C6B5]">{label}</span>
        <span className="font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">{value}/5</span>
      </div>
      <div className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className="h-1.5 flex-1 rounded-full transition-colors"
            style={{
              backgroundColor: step <= value ? accentColor : '#E5DDD0',
              opacity: step <= value ? 1 : 0.65,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function NakshatraHoroscopePanel({
  accentColor,
  showMalayalam,
  panchangam,
  selectedStarIndex,
  onSelectStar,
}: NakshatraHoroscopePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [toneFilter, setToneFilter] = useState<ToneFilter>('all');
  const [copied, setCopied] = useState(false);

  const allPredictions = useMemo(
    () => calculateAllNakshatraHoroscopes(panchangam),
    [panchangam],
  );

  const active: DailyNakshatraPrediction =
    allPredictions[selectedStarIndex] ?? allPredictions[panchangam.nakshatram.index] ?? allPredictions[0];

  const toneCounts = useMemo(() => {
    const counts = { auspicious: 0, balanced: 0, caution: 0 };
    for (const p of allPredictions) counts[p.tone] += 1;
    return counts;
  }, [allPredictions]);

  const filteredStars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPredictions.filter((p) => {
      if (toneFilter !== 'all' && p.tone !== toneFilter) return false;
      if (!q) return true;
      return (
        p.star.malayalamName.toLowerCase().includes(q) ||
        p.star.malayalamScript.toLowerCase().includes(q) ||
        p.star.sanskritName.toLowerCase().includes(q) ||
        p.star.deity.toLowerCase().includes(q) ||
        p.star.ruler.toLowerCase().includes(q) ||
        p.tarabala.name.toLowerCase().includes(q)
      );
    });
  }, [allPredictions, searchQuery, toneFilter]);

  const activeTone = toneBadgeMeta(active.tone);

  const handleCopy = async () => {
    const lines = [
      `Daily Nakshatra Horoscope — ${panchangam.displayDate}`,
      `Birth Star: ${active.star.malayalamName} (${active.star.malayalamScript} / ${active.star.sanskritName})`,
      `Star Lord: ${active.star.ruler} · Deity: ${active.star.deity} · Gana: ${active.star.gana}`,
      `Tarabala Today: ${active.tarabala.name} (${active.tarabala.malayalam})`,
      active.isJanmaStar ? 'Special Note: Janma Nakshatram (Pirannal) today!' : '',
      `Headline: ${active.headline}`,
      `Prediction: ${active.predictionText}`,
      `Malayalam: ${active.malayalamPrediction}`,
      `Suggested Vazhipadu: ${active.star.suggestedVazhipadu} (${active.star.suggestedVazhipaduMalayalam})`,
      `Chant: ${active.star.mantra} (${active.star.mantraMalayalam})`,
      `Lucky Window (Abhijit): ${active.luckyWindowLabel}`,
      `Caution Window (Rahu Kalam): ${active.cautionWindowLabel}`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      {/* Spotlight Card for Selected Malayalam Birth Star */}
      <div className="rounded-xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#EFE8DA]/55 dark:bg-[#131B2E]/90 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${activeTone.bgClass} ${activeTone.borderClass} ${activeTone.textClass}`}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeTone.dot }} />
                {activeTone.label}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F4EFE6] dark:bg-[#1C2742] border border-[#D6CEBE] dark:border-[#344263] text-[11px] font-medium text-[#44403C] dark:text-[#D1C6B5]">
                <Star className="w-3 h-3 text-[#B45309] dark:text-[#FCD34D]" />
                {active.tarabala.name}
                {showMalayalam && (
                  <span className="font-malayalam ml-0.5 opacity-85">({active.tarabala.malayalam})</span>
                )}
              </span>
              {active.isJanmaStar && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] dark:bg-[#3A2A12] border border-[#F59E0B]/50 text-[11px] font-semibold text-[#92400E] dark:text-[#FDE68A]">
                  <Sparkles className="w-3 h-3" />
                  Janma Nakshatram / Pirannal
                </span>
              )}
              {active.isChandrashtama && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEE2E2] dark:bg-[#3B171D] border border-[#F87171]/50 text-[11px] font-semibold text-[#991B1B] dark:text-[#FCA5A5]">
                  <AlertTriangle className="w-3 h-3" />
                  Chandrashtama
                </span>
              )}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
              {active.star.malayalamName}
              {showMalayalam && (
                <span className="ml-2 font-malayalam text-xl font-medium text-[#57534E] dark:text-[#ABA397]">
                  {active.star.malayalamScript}
                </span>
              )}
              <span className="ml-2 text-sm font-sans font-normal text-[#78716C] dark:text-[#9AA3B5]">
                ({active.star.sanskritName})
              </span>
            </h3>

            <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
              Star Lord: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{active.star.ruler}</strong> ·
              Deity: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{active.star.deity}</strong> ·
              Rashi: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{active.primaryRashiLabel}</strong>
              {showMalayalam && (
                <span className="font-malayalam ml-1">({active.primaryRashiMalayalam})</span>
              )} · Gana: {active.star.gana}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#131B2E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:bg-[#EFE7DA] dark:hover:bg-[#1E2A45] transition-colors shrink-0 self-start"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#14532D] dark:text-[#86EFAC]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" style={{ color: accentColor }} />
                Copy Reading
              </>
            )}
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Narrative Prediction */}
          <div className="lg:col-span-7 space-y-3">
            <div className="space-y-1">
              <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                {active.headline}
              </p>
              {showMalayalam && (
                <p className="font-malayalam text-sm font-medium text-[#7C2D12] dark:text-[#FCD34D]">
                  {active.malayalamHeadline}
                </p>
              )}
            </div>

            <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
              {active.predictionText}
            </p>

            {showMalayalam && (
              <p className="font-malayalam text-[13px] text-[#57534E] dark:text-[#ABA397] leading-relaxed bg-[#F4EFE6]/80 dark:bg-[#131B2E]/90 px-3.5 py-2.5 rounded-lg border border-[#E5DDD0] dark:border-[#26324E]">
                {active.malayalamPrediction}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 rounded-lg border border-[#BBF7D0]/80 dark:border-[#1E563B] bg-[#F0FDF4]/80 dark:bg-[#0D261A]/60 text-xs space-y-0.5">
                <p className="font-semibold text-[#065F46] dark:text-[#86EFAC] inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Auspicious Window (Abhijit)
                </p>
                <p className="text-[#1C1917] dark:text-[#F5EDE0] tabular-nums font-medium">
                  {active.luckyWindowLabel}
                </p>
              </div>
              <div className="p-3 rounded-lg border border-[#FECACA]/80 dark:border-[#6B252E] bg-[#FEF2F2]/80 dark:bg-[#2C1317]/60 text-xs space-y-0.5">
                <p className="font-semibold text-[#991B1B] dark:text-[#FCA5A5] inline-flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Caution Window (Rahu Kalam)
                </p>
                <p className="text-[#1C1917] dark:text-[#F5EDE0] tabular-nums font-medium">
                  {active.cautionWindowLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Scores, Temple Vazhipadu & Lucky Guide */}
          <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#E5DDD0] lg:dark:border-[#26324E] lg:pl-5">
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#57534E] dark:text-[#ABA397]">
                Daily Star Strength
              </p>
              <DomainMeter label="Overall Day" value={active.overallScore} accentColor={accentColor} />
              <DomainMeter label="Work & Effort" value={active.careerScore} accentColor={accentColor} />
              <DomainMeter label="Harmony & Family" value={active.harmonyScore} accentColor={accentColor} />
              <DomainMeter label="Health & Calm" value={active.healthScore} accentColor={accentColor} />
              <DomainMeter label="Devotion & Grace" value={active.devotionScore} accentColor={accentColor} />
            </div>

            <div className="p-3.5 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/75 dark:bg-[#131B2E]/90 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7C2D12] dark:text-[#FCD34D] inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                Recommended Vazhipadu &amp; Chant
              </p>
              <div className="text-xs space-y-0.5">
                <p className="font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
                  {active.star.suggestedVazhipadu}
                </p>
                {showMalayalam && (
                  <p className="font-malayalam text-[#57534E] dark:text-[#ABA397]">
                    {active.star.suggestedVazhipaduMalayalam}
                  </p>
                )}
                <p className="text-[#57534E] dark:text-[#ABA397]">
                  Presiding: {active.star.templeDeity}
                </p>
              </div>
              <div className="pt-1.5 border-t border-[#E5DDD0] dark:border-[#26324E] text-xs">
                <p className="font-serif italic text-[#1C1917] dark:text-[#F5EDE0] text-sm">
                  “{active.star.mantra}”
                </p>
                {showMalayalam && (
                  <p className="font-malayalam text-[11px] text-[#57534E] dark:text-[#ABA397]">
                    {active.star.mantraMalayalam}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#57534E] dark:text-[#ABA397]">
              <span className="px-2 py-1 rounded bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E]">
                Color: <strong className="text-[#1C1917] dark:text-[#F5EDE0]">{active.star.luckyColor}</strong>
              </span>
              <span className="px-2 py-1 rounded bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E]">
                Number: <strong className="text-[#1C1917] dark:text-[#F5EDE0] tabular-nums">{active.star.luckyNumber}</strong>
              </span>
              <span className="px-2 py-1 rounded bg-[#F4EFE6] dark:bg-[#131B2E] border border-[#E5DDD0] dark:border-[#26324E] inline-flex items-center gap-1">
                <Compass className="w-3 h-3" />
                {active.star.symbol}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Browse & Select All 27 Malayalam Nakshatras */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5EDE0]">
              All 27 Malayalam Birth Stars (നക്ഷത്രഫലം)
            </h4>
            <p className="text-xs text-[#57534E] dark:text-[#ABA397]">
              Select your birth star to personalize daily predictions across the portal. Saved automatically in this browser.
            </p>
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#78716C]" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search star, deity, or lord…"
              className="w-full h-9 pl-8 pr-3 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#0C111E] text-xs text-[#1C1917] dark:text-[#F5EDE0] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#B45309]/35"
            />
          </div>
        </div>

        {/* Tone Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            { id: 'all', label: `All 27` },
            { id: 'auspicious', label: `Auspicious (${toneCounts.auspicious})` },
            { id: 'balanced', label: `Balanced (${toneCounts.balanced})` },
            { id: 'caution', label: `Mindful (${toneCounts.caution})` },
          ] as const).map((tab) => {
            const isSelected = toneFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setToneFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#1C1917] dark:bg-[#F59E0B] text-[#FBF9F5] dark:text-[#0C111E]'
                    : 'border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#EFE7DA] dark:hover:bg-[#1A2540]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setToneFilter('all');
              setSearchQuery('');
              onSelectStar(panchangam.nakshatram.index);
            }}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#7C2D12] dark:text-[#FCD34D] hover:underline"
          >
            <Star className="w-3 h-3" />
            Jump to Today’s Star ({panchangam.nakshatram.malayalam})
          </button>
        </div>

        {/* 27-Star Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredStars.map((item) => {
            const isSelected = item.star.index === active.star.index;
            const meta = toneBadgeMeta(item.tone);
            return (
              <button
                key={item.star.index}
                type="button"
                onClick={() => onSelectStar(item.star.index)}
                style={isSelected ? { borderColor: accentColor, boxShadow: `0 0 0 1px ${accentColor}` } : undefined}
                className={`text-left p-3.5 rounded-xl border transition-all space-y-1.5 ${
                  isSelected
                    ? 'bg-[#FFFFFF] dark:bg-[#18223A]'
                    : 'border-[#E5DDD0] dark:border-[#26324E] bg-[#FBF9F5]/85 dark:bg-[#0C111E]/85 hover:border-[#B45309]/50 dark:hover:border-[#F59E0B]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: meta.dot }}
                        aria-hidden="true"
                      />
                      <span className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5EDE0] truncate">
                        {item.star.malayalamName}
                      </span>
                      {item.isJanmaStar && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FEF3C7] dark:bg-[#3A2A12] text-[#92400E] dark:text-[#FDE68A] shrink-0">
                          Today
                        </span>
                      )}
                    </div>
                    {showMalayalam && (
                      <p className="font-malayalam text-xs text-[#57534E] dark:text-[#ABA397] pl-3.5">
                        {item.star.malayalamScript}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5EDE0] tabular-nums shrink-0">
                    {item.overallScore}/5
                  </span>
                </div>

                <div className="pl-3.5 flex items-center justify-between gap-2 text-[11px] text-[#57534E] dark:text-[#ABA397]">
                  <span className="truncate">{item.tarabala.name}</span>
                  <span className="text-[#78716C] dark:text-[#9AA3B5] shrink-0">{item.star.ruler}</span>
                </div>
              </button>
            );
          })}
        </div>

        {filteredStars.length === 0 && (
          <div className="p-6 text-center rounded-xl border border-dashed border-[#D6CEBE] dark:border-[#344263] text-xs text-[#57534E] dark:text-[#ABA397]">
            No Malayalam birth stars match “{searchQuery}”. Try searching Aswathi, Rohini, Thiruvonam, or clear the filter.
          </div>
        )}
      </div>
    </div>
  );
}
