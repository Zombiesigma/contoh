import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import { FadeReveal } from '@/src/components/MotionPrimitives';
import { WeddingPhoto } from '@/src/components/WeddingPhoto';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = WEDDING_CONFIG.gallery;
  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, items.length]);

  return (
    <section id="galeri" className="scroll-mt-8 px-6 py-16 text-center sm:px-9 sm:py-20">
      <FadeReveal>
        <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted">
          <Camera className="h-3.5 w-3.5 text-maroon" strokeWidth={1.7} />
          <span>Galeri Momen</span>
        </div>
        <h2 className="mt-1.5 font-display text-4xl font-medium italic text-maroon sm:text-[42px]">
          Our Photobooth
        </h2>
        <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
          Ketuk salah satu bingkai untuk melihat potret lebih dekat.
        </p>
      </FadeReveal>

      {/* Vintage 6-Frame Photobooth Strip */}
      <FadeReveal delay={0.1} className="mt-8">
        <div className="animate-float-slow mx-auto max-w-[360px] rounded-md border border-ink/10 bg-ivory p-4 shadow-[0_22px_50px_rgba(43,37,32,0.16)]">
          <div className="mb-3 flex items-center justify-between text-[11px] text-muted">
            <span className="font-display text-sm italic text-maroon">
              {WEDDING_CONFIG.couple.shortTitle}
            </span>
            <span className="tabular-nums tracking-[0.12em]">
              {WEDDING_CONFIG.date.compact}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {items.map((item, idx) => (
              <motion.button
                key={item.key}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[2px] border border-ink/8 bg-canvas-deep text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
                aria-label={`Lihat ${item.title}`}
              >
                <WeddingPhoto
                  photoKey={item.key}
                  alt={item.title}
                  monogram={item.monogram}
                  subtitle={item.title}
                  tone={item.tone}
                  motion={idx % 2 === 0 ? 'ken-burns' : 'ken-burns-alt'}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-2.5 text-ivory opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <div className="min-w-0">
                    <p className="truncate font-display text-base italic leading-tight">
                      {item.title}
                    </p>
                  </div>
                  <Expand className="h-3.5 w-3.5 shrink-0 opacity-90" strokeWidth={1.7} />
                </div>
              </motion.button>
            ))}
          </div>

          <div className="mt-3.5 flex items-center justify-center gap-3 border-t border-ink/10 pt-3 text-[11px] text-muted">
            <span>Frame 01–06</span>
            <span aria-hidden="true">·</span>
            <span className="font-display text-sm italic text-ink/80">
              {WEDDING_CONFIG.events.venue.title}
            </span>
          </div>
        </div>
      </FadeReveal>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              key={activeItem.key}
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-xl bg-ivory p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup galeri"
                className="absolute -right-2 -top-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-maroon text-ivory shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="aspect-[3/4] w-full overflow-hidden rounded-md border border-ink/10">
                <WeddingPhoto
                  photoKey={activeItem.key}
                  alt={activeItem.title}
                  monogram={activeItem.monogram}
                  subtitle={activeItem.title}
                  tone={activeItem.tone}
                  motion="none"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="text-left">
                  <p className="font-display text-2xl italic leading-tight text-maroon">
                    {activeItem.roman}. {activeItem.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{activeItem.caption}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex - 1 + items.length) % items.length)}
                    aria-label="Foto sebelumnya"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-maroon hover:text-maroon focus-visible:outline-2 focus-visible:outline-maroon"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                    aria-label="Foto berikutnya"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-maroon hover:text-maroon focus-visible:outline-2 focus-visible:outline-maroon"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
