import { useEffect, useState } from 'react';
import { WEDDING_CONFIG, type PhotoKey } from '@/src/config/wedding';
import { BotanicalBranch } from '@/src/components/Botanicals';

interface WeddingPhotoProps {
  photoKey: PhotoKey;
  alt: string;
  monogram?: string;
  subtitle?: string;
  tone?: 'ivory' | 'blush' | 'sage' | 'sand';
  motion?: 'ken-burns' | 'ken-burns-alt' | 'none';
  className?: string;
  compact?: boolean;
}

const TONE_CLASSES: Record<NonNullable<WeddingPhotoProps['tone']>, string> = {
  ivory: 'from-[#F6F1E9] via-[#E8DFD2] to-[#D9CEBE] text-maroon',
  blush: 'from-[#F1E6E2] via-[#E4D5CE] to-[#D4C0B7] text-maroon',
  sage: 'from-[#E8ECE4] via-[#D8E0D1] to-[#C6D0BE] text-sage-dark',
  sand: 'from-[#F3ECE1] via-[#E5DAC8] to-[#D4C5AE] text-ink',
};

/**
 * Menampilkan foto dari `public/assets/` sesuai `WEDDING_CONFIG.photos`.
 * Jika file foto belum diletakkan oleh pengguna, menampilkan plat monogram
 * botani bergaya editorial yang tetap elegan (tanpa ikon gambar rusak).
 */
export function WeddingPhoto({
  photoKey,
  alt,
  monogram = 'Y & Y',
  subtitle,
  tone = 'ivory',
  motion = 'ken-burns',
  className = '',
  compact = false,
}: WeddingPhotoProps) {
  const src = WEDDING_CONFIG.photos[photoKey];
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    setStatus('loading');
    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.onload = () => setStatus('loaded');
    probe.onerror = () => setStatus('fallback');
    probe.src = src;
    return () => {
      probe.onload = null;
      probe.onerror = null;
    };
  }, [src]);

  const motionClass =
    motion === 'ken-burns'
      ? 'animate-ken-burns'
      : motion === 'ken-burns-alt'
        ? 'animate-ken-burns-alt'
        : '';

  return (
    <div className={`relative h-full w-full overflow-hidden bg-canvas-deep ${className}`}>
      {/* Refined archival monogram plate (shown gracefully until user places real photos) */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br transition-opacity duration-700 ${
          TONE_CLASSES[tone]
        } ${status === 'loaded' ? 'opacity-0' : 'opacity-100'}`}
        aria-hidden={status === 'loaded'}
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_22%,rgba(255,253,249,0.78),transparent_62%)] ${motionClass}`}
        />
        {!compact && (
          <>
            <BotanicalBranch
              variant="eucalyptus"
              className="animate-breeze-a pointer-events-none absolute -bottom-6 -left-6 w-28 origin-bottom-left opacity-30"
            />
            <BotanicalBranch
              variant="jasmine"
              className="animate-breeze-b pointer-events-none absolute -right-7 -top-6 w-28 origin-top-right rotate-180 opacity-25"
            />
            <div className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-current opacity-15" />
          </>
        )}
        <div className="relative z-10 flex flex-col items-center px-3 text-center">
          <span
            className={`font-display italic font-medium leading-none tracking-tight ${
              compact ? 'text-2xl' : 'text-4xl sm:text-5xl'
            }`}
          >
            {monogram}
          </span>
          {subtitle && !compact && (
            <span className="mt-2 font-sans text-[11px] font-medium tracking-[0.08em] text-muted">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Actual user photography */}
      {status === 'loaded' && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className={`h-full w-full object-cover will-change-transform ${motionClass}`}
        />
      )}
    </div>
  );
}
