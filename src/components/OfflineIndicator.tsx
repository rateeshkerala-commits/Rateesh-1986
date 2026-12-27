import { WifiOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md rounded-xl border border-[#D97706]/45 bg-[#1C1917]/95 dark:bg-[#162038]/95 backdrop-blur-md px-4 py-2.5 text-[#FBF9F5] shadow-xl flex items-center gap-3"
        >
          <WifiOff className="w-4 h-4 text-[#FCD34D] shrink-0" aria-hidden="true" />
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Offline Mode — Cached temples &amp; tools ready
            </p>
            <p className="text-[11px] text-[#E7DFD3] font-[var(--font-malayalam)] truncate mt-0.5">
              ഓഫ്‌ലൈൻ മോഡ് · ക്ഷേത്ര വിവരങ്ങളും പഞ്ചാംഗവും ലഭ്യമാണ്
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
