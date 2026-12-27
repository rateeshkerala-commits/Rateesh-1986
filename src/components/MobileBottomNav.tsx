import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Compass,
  Home,
  PhoneCall,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { toSafeTelHref, UNIVERSAL_EMERGENCY_NUMBERS } from '../data/emergencyDirectoryData';
import { usePilgrimProfile } from '../hooks/usePilgrimProfile';

interface MobileBottomNavProps {
  isLaunchSite: boolean;
  onGoHome: () => void;
  onGoShrines: () => void;
  onOpenPlan: () => void;
  onGoSafety: () => void;
  onOpenSearch: () => void;
}

const QUICK_CAMP_LINES = [
  { label: 'Sabarimala Medical Control', number: '04735-203232' },
  { label: 'Sannidhanam Police', number: '04735-202984' },
  { label: 'Kannur Police Control', number: '0497-2763337' },
  { label: 'GMC Pariyaram Casualty', number: '0497-2888111' },
];

export function MobileBottomNav({
  isLaunchSite,
  onGoHome,
  onGoShrines,
  onOpenPlan,
  onGoSafety,
  onOpenSearch,
}: MobileBottomNavProps) {
  const { showMalayalam } = usePilgrimProfile();
  const [sosOpen, setSosOpen] = useState(false);

  useEffect(() => {
    if (!sosOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSosOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sosOpen]);

  return (
    <>
      {/* Compact Floating SOS Dial Button (Mobile Only) */}
      <button
        type="button"
        onClick={() => setSosOpen(true)}
        aria-label="Open quick emergency SOS dial numbers"
        title="Quick SOS (112 / 108)"
        className="lg:hidden fixed bottom-[4.75rem] right-4 z-40 h-11 px-3 rounded-full bg-[#9B1C1C] text-[#FBF9F5] border border-[#FECACA]/40 shadow-lg hover:bg-[#7F1D1D] active:scale-95 transition-all inline-flex items-center gap-1.5 text-xs font-semibold"
      >
        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
        <span>SOS</span>
      </button>

      {/* Safe-Area Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#D6CEBE] dark:border-[#26324E] bg-[#FBF9F5]/95 dark:bg-[#0C111E]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(28,25,23,0.2)]"
      >
        <div className="grid grid-cols-5 h-15">
          <button
            type="button"
            onClick={onGoHome}
            className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
              isLaunchSite
                ? 'text-[#9B1C1C] dark:text-[#FDE68A]'
                : 'text-[#57534E] dark:text-[#ABA397]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>{showMalayalam ? 'ഹോം' : 'Home'}</span>
          </button>

          <button
            type="button"
            onClick={onGoShrines}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#57534E] dark:text-[#ABA397] active:text-[#9B1C1C] dark:active:text-[#FDE68A] transition-colors"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{showMalayalam ? 'ക്ഷേത്രങ്ങൾ' : 'Shrines'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPlan}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#57534E] dark:text-[#ABA397] active:text-[#14532D] dark:active:text-[#6EE7B7] transition-colors"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>{showMalayalam ? 'യാത്ര' : 'Plan'}</span>
          </button>

          <button
            type="button"
            onClick={onGoSafety}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#9B1C1C] dark:text-[#FCA5A5] active:opacity-75 transition-opacity"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{showMalayalam ? 'സുരക്ഷ' : 'Safety'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#57534E] dark:text-[#ABA397] active:text-[#1C1917] dark:active:text-[#F5EDE0] transition-colors"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>{showMalayalam ? 'തിരയുക' : 'Search'}</span>
          </button>
        </div>
      </nav>

      {/* Quick SOS Dial Modal */}
      <AnimatePresence>
        {sosOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-sos-title"
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-[#0C111E]/75 backdrop-blur-sm"
            onClick={() => setSosOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#FECACA]/70 dark:border-[#7F2A35] bg-[#FBF9F5] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-[#E5DDD0] dark:border-[#26324E] flex items-center justify-between gap-2 bg-[#FEF2F2] dark:bg-[#2B151A]">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-[#9B1C1C] dark:text-[#FCA5A5] shrink-0" />
                  <div>
                    <h2
                      id="quick-sos-title"
                      className="font-serif text-lg font-semibold leading-tight text-[#9B1C1C] dark:text-[#FCA5A5]"
                    >
                      {showMalayalam ? 'അടിയന്തര സഹായം (SOS)' : 'Quick Emergency Dial (SOS)'}
                    </h2>
                    <p className="text-[11px] text-[#57534E] dark:text-[#D1C6B5]">
                      {showMalayalam ? 'ഒരു ടാപ്പിൽ വിളിക്കാം · ഓഫ്‌ലൈൻ ലഭ്യമാണ്' : 'One-tap dial · Available offline'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSosOpen(false)}
                  aria-label="Close emergency dial sheet"
                  className="p-1.5 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:bg-[#FFFFFF]/60 dark:hover:bg-[#1E2A45]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {UNIVERSAL_EMERGENCY_NUMBERS.map((item) => (
                    <a
                      key={item.number}
                      href={toSafeTelHref(item.number)}
                      className="rounded-xl border border-[#FECACA] dark:border-[#7F2A35] bg-[#FEF2F2] dark:bg-[#2B151A]/75 p-3 flex items-center justify-between gap-2 active:scale-[0.98] transition-transform"
                    >
                      <div>
                        <p className="font-serif text-2xl font-bold leading-none text-[#9B1C1C] dark:text-[#FCA5A5] tabular-nums">
                          {item.number}
                        </p>
                        <p className="text-[11px] font-semibold mt-1">
                          {showMalayalam ? item.labelMalayalam : item.label}
                        </p>
                      </div>
                      <PhoneCall className="w-4 h-4 text-[#9B1C1C] dark:text-[#FCA5A5] shrink-0" />
                    </a>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#57534E] dark:text-[#ABA397]">
                    {showMalayalam ? 'പ്രധാന ക്യാമ്പുകളും പോലീസും' : 'Key Camp & Police Lines'}
                  </p>
                  {QUICK_CAMP_LINES.map((line) => (
                    <a
                      key={line.number}
                      href={toSafeTelHref(line.number)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF] dark:bg-[#162038] text-xs font-medium hover:border-[#9B1C1C] transition-colors"
                    >
                      <span className="truncate pr-2">{line.label}</span>
                      <span className="tabular-nums font-semibold text-[#14532D] dark:text-[#6EE7B7] shrink-0">
                        {line.number}
                      </span>
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSosOpen(false);
                    onGoSafety();
                  }}
                  className="w-full py-2.5 rounded-lg bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] text-xs font-medium hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
                >
                  {showMalayalam
                    ? 'എല്ലാ ഹെൽപ്പ്‌ലൈനുകളും വസ്ത്രനിയമങ്ങളും കാണുക'
                    : 'View Full Helplines & Dress Code Guide'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
