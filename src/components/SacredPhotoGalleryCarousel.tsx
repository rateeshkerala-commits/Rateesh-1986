import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AnyDeityRouteSlug } from './DeityPortalView';
import {
  GALLERY_CATEGORY_META,
  SACRED_GALLERY_PHOTOS,
  type GalleryCategory,
  type SacredGalleryPhoto,
} from '../data/sacredGalleryData';

type GalleryFilter = 'all' | GalleryCategory;

export interface SacredPhotoGalleryCarouselProps {
  onOpenPage?: (slug: AnyDeityRouteSlug) => void;
  sectionId?: string;
  initialCategory?: GalleryFilter;
}

const AUTOPLAY_INTERVAL_MS = 5500;

export function SacredPhotoGalleryCarousel({
  onOpenPage,
  sectionId = 'sacred-photo-gallery',
  initialCategory = 'all',
}: SacredPhotoGalleryCarouselProps) {
  const [category, setCategory] = useState<GalleryFilter>(initialCategory);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  const counts = useMemo(() => {
    const c = { kavus: 0, architecture: 0, theyyam: 0 };
    for (const p of SACRED_GALLERY_PHOTOS) c[p.category] += 1;
    return c;
  }, []);

  const filteredPhotos = useMemo<ReadonlyArray<SacredGalleryPhoto>>(() => {
    if (category === 'all') return SACRED_GALLERY_PHOTOS;
    return SACRED_GALLERY_PHOTOS.filter((p) => p.category === category);
  }, [category]);

  const safeIndex = filteredPhotos.length > 0 ? activeIndex % filteredPhotos.length : 0;
  const activePhoto = filteredPhotos[safeIndex] ?? SACRED_GALLERY_PHOTOS[0];

  const handleCategoryChange = (next: GalleryFilter) => {
    setCategory(next);
    setActiveIndex(0);
    setDirection(1);
  };

  const stepSlide = useCallback(
    (delta: 1 | -1) => {
      if (filteredPhotos.length <= 1) return;
      setDirection(delta);
      setActiveIndex((prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length);
    },
    [filteredPhotos.length],
  );

  const jumpToIndex = (target: number) => {
    if (target === safeIndex) return;
    setDirection(target > safeIndex ? 1 : -1);
    setActiveIndex(target);
  };

  // Auto-play (disabled when reduced motion is preferred, paused on hover or lightbox open)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isLightboxOpen || filteredPhotos.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => stepSlide(1), AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, isLightboxOpen, filteredPhotos.length, stepSlide]);

  // Gently scroll active thumbnail into view inside the filmstrip
  useEffect(() => {
    const el = thumbRefs.current[safeIndex];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }, [safeIndex, category]);

  // Keyboard navigation when lightbox is open or gallery section has focus
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (isLightboxOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setIsLightboxOpen(false);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepSlide(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepSlide(-1);
        }
        return;
      }

      if (sectionRef.current?.contains(document.activeElement)) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepSlide(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepSlide(-1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen, stepSlide]);

  // Lock body scroll while lightbox modal is open
  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLightboxOpen]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  const slideVariants = {
    enter: (dir: 1 | -1) => ({ opacity: 0, x: dir > 0 ? 36 : -36, scale: 1.02 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: 1 | -1) => ({ opacity: 0, x: dir > 0 ? -36 : 36, scale: 0.99 }),
  };

  const catMeta = GALLERY_CATEGORY_META[activePhoto.category];

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="Sacred Kavus, Temple Architecture & Theyyam Photo Gallery"
      className="w-full"
    >
      <div className="rounded-2xl border border-[#D6CEBE] dark:border-[#344263] bg-[#FBF9F5] dark:bg-[#0E1525] overflow-hidden shadow-[0_14px_38px_-20px_rgba(28,25,23,0.2)]">
        {/* Header Bar */}
        <div className="px-5 sm:px-6 py-5 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/90 dark:bg-[#131B2E]/95 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#7C2D12] dark:text-[#FCD34D] inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              Visual Heritage Archive · {SACRED_GALLERY_PHOTOS.length} Plates
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-tight">
              Sacred Kavus, Temple Architecture &amp; Theyyam Rituals
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#ABA397] max-w-2xl leading-relaxed">
              Swipe, browse by category, or expand any plate to explore Kerala’s living sacred groves, copper-roofed srikovils, and torchlit Kaliyattam courtyards.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((p) => !p)}
              aria-pressed={isAutoPlaying}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#FFFFFF] dark:bg-[#18223A] text-xs font-medium text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60 transition-colors"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#9B1C1C] dark:text-[#FCD34D]" />
                  Pause Slideshow
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#1E3A5F] dark:text-[#93C5FD]" />
                  Auto-Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1E3A5F] dark:bg-[#253D6E] text-xs font-medium text-[#FBF9F5] hover:bg-[#152B47] dark:hover:bg-[#314E8A] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Expand Plate
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-5 sm:px-6 py-3 border-b border-[#E5DDD0] dark:border-[#26324E] bg-[#FFFFFF]/75 dark:bg-[#101729]/85 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Gallery categories">
            {([
              { id: 'all', label: `All (${SACRED_GALLERY_PHOTOS.length})` },
              { id: 'kavus', label: `Sacred Kavus (${counts.kavus})` },
              { id: 'architecture', label: `Temple Architecture (${counts.architecture})` },
              { id: 'theyyam', label: `Theyyam Rituals (${counts.theyyam})` },
            ] as const).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#F59E0B] text-[#FBF9F5] dark:text-[#0C111E] shadow-xs'
                      : 'border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6]/80 dark:bg-[#131B2E] text-[#44403C] dark:text-[#D1C6B5] hover:bg-[#EAE1D2] dark:hover:bg-[#1E2A45]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-[#57534E] dark:text-[#ABA397] tabular-nums">
            Plate {String(safeIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
          </span>
        </div>

        {/* Main Carousel Stage */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 bg-[#14100D]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Image Frame with Swipe Gestures */}
          <div
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden select-none cursor-grab active:cursor-grabbing bg-[#0E0B09]"
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Subtle edge scrim for control legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
            />

            {/* Prev / Next Navigation Buttons */}
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-[#FBF9F5] border border-white/20 backdrop-blur-xs inline-flex items-center justify-center transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-[#FBF9F5] border border-white/20 backdrop-blur-xs inline-flex items-center justify-center transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Overlay Label */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-xs border border-white/15 text-[11px] font-medium text-[#FDE68A]">
                {catMeta.label} · {activePhoto.region}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Open fullscreen image view"
                className="pointer-events-auto p-1.5 rounded-md bg-black/60 hover:bg-black/85 border border-white/15 text-[#FBF9F5] transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Auto-Play Progress Bar */}
            {isAutoPlaying && !isHovered && !isLightboxOpen && (
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15 overflow-hidden">
                <motion.div
                  key={`${category}-${safeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full bg-[#F59E0B]"
                />
              </div>
            )}
          </div>

          {/* Editorial Caption Panel */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-[#FBF9F5] dark:bg-[#101729] border-t lg:border-t-0 lg:border-l border-[#E5DDD0] dark:border-[#26324E] flex flex-col justify-between gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#9B1C1C] dark:text-[#FCD34D]">
                    {catMeta.label}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1C1917] dark:text-[#F5EDE0] leading-snug">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs font-medium text-[#78716C] dark:text-[#ABA397]">
                    {activePhoto.region}
                  </p>
                </div>

                <p className="text-sm text-[#44403C] dark:text-[#D1C6B5] leading-relaxed">
                  {activePhoto.caption}
                </p>

                <p className="text-xs text-[#57534E] dark:text-[#ABA397] leading-relaxed p-3 rounded-lg border border-[#E5DDD0] dark:border-[#26324E] bg-[#F4EFE6]/75 dark:bg-[#162038]/80">
                  {activePhoto.detailNote}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-3 pt-3 border-t border-[#E5DDD0] dark:border-[#26324E]">
              <div className="flex items-center justify-between gap-2">
                {activePhoto.linkedPageSlug && onOpenPage ? (
                  <button
                    type="button"
                    onClick={() => onOpenPage(activePhoto.linkedPageSlug!)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9B1C1C] hover:bg-[#7C1414] text-[#FBF9F5] text-xs font-medium transition-colors"
                  >
                    Visit Temple Page
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="text-xs text-[#78716C] dark:text-[#ABA397]">
                    Kerala Heritage Collection
                  </span>
                )}

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous plate"
                    className="w-9 h-9 rounded-lg border border-[#D6CEBE] dark:border-[#344263] bg-[#F4EFE6] dark:bg-[#162038] text-[#1C1917] dark:text-[#F5EDE0] hover:border-[#1E3A5F] dark:hover:border-[#93C5FD]/60 inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label="Next plate"
                    className="w-9 h-9 rounded-lg bg-[#1E3A5F] dark:bg-[#253D6E] text-[#FBF9F5] hover:bg-[#152B47] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-[#78716C] dark:text-[#9AA3B5]">
                Tip: Drag/swipe the photo or use Left/Right arrow keys to move through the archive.
              </p>
            </div>
          </div>
        </div>

        {/* Thumbnail Filmstrip */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#F4EFE6]/85 dark:bg-[#131B2E]/95 border-t border-[#E5DDD0] dark:border-[#26324E]">
          <div
            className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-thin"
            role="listbox"
            aria-label="Gallery thumbnails"
          >
            {filteredPhotos.map((photo, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={photo.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => jumpToIndex(idx)}
                  className={`relative shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all focus:outline-none ${
                    isSelected
                      ? 'border-[#B45309] dark:border-[#F59E0B] scale-[1.03] shadow-md opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/65 text-[9px] font-semibold text-[#FBF9F5] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-[#090B12]/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div className="flex items-center justify-between gap-4 pb-3 shrink-0" onClick={(e) => e.stopPropagation()}>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#FCD34D] font-semibold">
                  {catMeta.label} · Plate {String(safeIndex + 1).padStart(2, '0')} of {String(filteredPhotos.length).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FBF9F5] truncate">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close fullscreen gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#FBF9F5] border border-white/20 inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 min-h-0 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label="Previous fullscreen photo"
                className="absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-[#FBF9F5] border border-white/20 inline-flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={`lb-${activePhoto.id}`}
                src={activePhoto.src}
                alt={activePhoto.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
              />

              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label="Next fullscreen photo"
                className="absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-[#FBF9F5] border border-white/20 inline-flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div
              className="pt-4 shrink-0 max-w-3xl mx-auto text-center space-y-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm text-[#E7E0D4] leading-relaxed">{activePhoto.caption}</p>
              <p className="text-xs text-[#ABA397]">{activePhoto.region} — {activePhoto.detailNote}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
