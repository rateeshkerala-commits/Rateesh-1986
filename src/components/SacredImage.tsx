import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface SacredImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function SacredImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: SacredImageProps) {
  const [failed, setFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      <figure className={`m-0 group ${className}`}>
        <div
          className={`relative overflow-hidden rounded-xl border border-[#DFD5C5] bg-[#EFE9DD] dark:bg-[#1A243C] shadow-[0_12px_32px_-12px_rgba(28,25,23,0.14)] ${aspectClass}`}
        >
          {!failed ? (
            <>
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect larger view: ${alt}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1917]/80 dark:bg-[#253252]/80 backdrop-blur-sm text-[#FBF9F5] text-xs font-medium opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#1C1917] transition-all duration-200"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Inspect
              </button>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F4EFE6] via-[#EBE2D3] to-[#DFD3BF]">
              <svg
                viewBox="0 0 64 64"
                className="w-12 h-12 text-[#9B1C1C] dark:text-[#F87171] mb-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M32 10c4 8 10 12 10 20a10 10 0 1 1-20 0c0-8 6-12 10-20Z" />
                <path d="M18 44h28M22 50h20M26 56h12" />
              </svg>
              <p className="font-serif text-lg text-[#1C1917] dark:text-[#F5EDE0]">{alt}</p>
            </div>
          )}
        </div>
        {caption && (
          <figcaption className="mt-3 text-xs font-serif italic text-[#57534E] dark:text-[#ABA397] leading-relaxed">
            {caption}
          </figcaption>
        )}
      </figure>

      <AnimatePresence>
        {lightboxOpen && !failed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/85 dark:bg-[#253252]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#FBF9F5] dark:bg-[#0C111E] rounded-2xl border border-[#D6CEBE] dark:border-[#344263] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6] dark:bg-[#131B2E]">
                <p className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] truncate">{alt}</p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close image viewer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0C111E] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#9B1C1C] dark:hover:border-[#F87171]/70 transition-colors shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  Close
                </button>
              </div>
              <div className="bg-[#1C1917] dark:bg-[#253252] flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              {caption && (
                <p className="px-5 py-3.5 text-xs sm:text-sm font-serif italic text-[#44403C] dark:text-[#D1C6B5] bg-[#FBF9F5] dark:bg-[#0C111E] border-t border-[#E5DDD0] dark:border-[#26324E]">
                  {caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
