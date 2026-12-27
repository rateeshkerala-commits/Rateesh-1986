import { useEffect, useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
  label?: string;
}

export function PWAInstallButton({
  compact = false,
  fullWidth = false,
  label = 'Install App',
}: PWAInstallButtonProps) {
  const { isInstallable, canPromptNative, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    if (!showInstructions) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowInstructions(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showInstructions]);

  if (isInstalled || !isInstallable) {
    return null;
  }

  const handleClick = async () => {
    if (canPromptNative) {
      await install();
      return;
    }
    setShowInstructions(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        aria-label="Install Sacred Kerala app on your device"
        title="Install Sacred Kerala app (offline ready)"
        className={
          fullWidth
            ? 'w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-medium border border-[#9B1C1C]/40 dark:border-[#FCD34D]/40 bg-[#9B1C1C]/10 dark:bg-[#253252] text-[#9B1C1C] dark:text-[#FDE68A] hover:bg-[#9B1C1C]/15 dark:hover:bg-[#304067] transition-colors'
            : compact
              ? 'inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium border border-[#9B1C1C]/35 dark:border-[#FCD34D]/35 bg-[#9B1C1C]/10 dark:bg-[#19233D] text-[#9B1C1C] dark:text-[#FDE68A] hover:bg-[#9B1C1C]/15 dark:hover:bg-[#253252] transition-colors whitespace-nowrap shrink-0'
              : 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs font-medium border border-[#9B1C1C]/35 dark:border-[#FCD34D]/35 bg-[#9B1C1C]/10 dark:bg-[#162038] text-[#9B1C1C] dark:text-[#FDE68A] hover:bg-[#9B1C1C]/15 dark:hover:bg-[#253252] transition-colors whitespace-nowrap shrink-0'
        }
      >
        <Download className={compact ? 'w-3 h-3 shrink-0' : 'w-3.5 h-3.5 shrink-0'} />
        <span className={fullWidth ? 'inline' : 'hidden sm:inline'}>{label}</span>
      </button>

      <AnimatePresence>
        {showInstructions && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0C111E]/70 backdrop-blur-sm"
            onClick={() => setShowInstructions(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#12192B] text-[#1C1917] dark:text-[#F5EDE0] shadow-2xl overflow-hidden"
            >
              <div className="p-5 border-b border-[#E5DDD0] dark:border-[#26324E] flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/pwa-192x192.png"
                    alt="Sacred Kerala app icon"
                    className="w-12 h-12 rounded-xl border border-[#D6CEBE] dark:border-[#344263] shrink-0"
                  />
                  <div>
                    <h2
                      id="pwa-install-modal-title"
                      className="font-serif text-xl font-semibold leading-tight"
                    >
                      Install Sacred Kerala
                    </h2>
                    <p className="text-xs text-[#9B1C1C] dark:text-[#FDE68A] font-[var(--font-malayalam)] mt-0.5">
                      ഹോം സ്ക്രീനിൽ ചേർക്കുക
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInstructions(false)}
                  aria-label="Close install instructions"
                  className="p-1.5 rounded-lg text-[#57534E] dark:text-[#ABA397] hover:bg-[#EFE9DD] dark:hover:bg-[#1E2A45] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 text-sm text-[#44403C] dark:text-[#D1C6B5]">
                <p className="leading-relaxed">
                  Add Gods world of Kerala to your home screen for full-screen reading, faster
                  loading, and offline access to temple guides, Panchangam, and your saved trip
                  plan.
                </p>

                {isIOS ? (
                  <ol className="space-y-3 rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#0C111E]/70 p-4">
                    <li className="flex items-start gap-3">
                      <Share className="w-4 h-4 mt-0.5 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0" />
                      <span>
                        Tap the <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Share</strong>{' '}
                        button in Safari’s toolbar.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <PlusSquare className="w-4 h-4 mt-0.5 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0" />
                      <span>
                        Scroll down and choose{' '}
                        <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                          Add to Home Screen
                        </strong>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Smartphone className="w-4 h-4 mt-0.5 text-[#9B1C1C] dark:text-[#FDE68A] shrink-0" />
                      <span>
                        Tap <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Add</strong> to
                        launch Sacred Kerala like a native app.
                      </span>
                    </li>
                  </ol>
                ) : (
                  <p className="rounded-xl border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/70 dark:bg-[#0C111E]/70 p-4 text-xs leading-relaxed">
                    Open your browser menu and select{' '}
                    <strong className="text-[#1C1917] dark:text-[#F5EDE0]">Install app</strong> or{' '}
                    <strong className="text-[#1C1917] dark:text-[#F5EDE0]">
                      Add to Home Screen
                    </strong>
                    .
                  </p>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setShowInstructions(false)}
                    className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1C1917] dark:bg-[#253252] text-[#FBF9F5] hover:bg-[#332E2A] dark:hover:bg-[#304067] transition-colors"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
