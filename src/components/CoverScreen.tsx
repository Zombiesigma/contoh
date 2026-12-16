import { motion } from 'framer-motion';
import { ArrowRight, Heart, Mail, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';

interface CoverScreenProps {
  guestName: string;
  onOpen: () => void;
}

export function CoverScreen({ guestName, onOpen }: CoverScreenProps) {
  return (
    <motion.section
      key="wedding-cover"
      aria-label={`Undangan pernikahan ${WEDDING_CONFIG.couple.shortTitle}`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex min-h-svh justify-center overflow-y-auto bg-[radial-gradient(420px_280px_at_50%_20%,rgba(255,252,246,0.72),transparent_70%),linear-gradient(180deg,#dad2c7_0%,#c9c0b5_55%,#beb4a6_100%)] text-ink"
    >
      <div className="relative flex min-h-svh w-full max-w-[460px] flex-col items-center justify-between overflow-hidden px-5 pt-7 sm:px-8 sm:pt-9">
        <div
          className="pointer-events-none absolute left-1/2 top-[18%] h-80 w-80 -translate-x-1/2 rounded-full bg-ivory/70 blur-3xl"
          aria-hidden="true"
        />

        <header className="relative z-10 text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ink/75 sm:text-xs">
            You&apos;ve Got Mail From
          </p>
          <h1 className="mt-1.5 whitespace-nowrap font-script text-[54px] font-semibold leading-[0.9] text-maroon sm:text-[64px]">
            {WEDDING_CONFIG.couple.groomShort}
            <span className="mx-2 font-display text-[0.55em] font-normal italic text-sage">
              &amp;
            </span>
            {WEDDING_CONFIG.couple.brideShort}
          </h1>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            {WEDDING_CONFIG.date.dayName}, {WEDDING_CONFIG.date.fullDisplay}
          </p>
        </header>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center py-4">
          <Heart
            className="absolute left-[-34px] top-[24%] h-6 w-6 -rotate-12 text-maroon/65"
            fill="currentColor"
            strokeWidth={1.2}
            aria-hidden="true"
          />
          <Sparkles
            className="absolute right-[-27px] top-[18%] h-5 w-5 rotate-12 text-sage/80"
            strokeWidth={1.4}
            aria-hidden="true"
          />
          <Heart
            className="absolute right-[-32px] bottom-[20%] h-5 w-5 rotate-12 text-maroon/55"
            fill="currentColor"
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <div className="absolute aspect-square w-[min(76vw,310px)] rounded-full border border-dashed border-maroon/30" />
          <div className="relative h-[clamp(190px,36svh,270px)] w-[min(58vw,215px)] min-w-[180px] overflow-hidden rounded-t-[999px] rounded-b-[22px] border-[5px] border-[#f4efe8] bg-[#dfd7cc] shadow-[0_12px_28px_rgba(56,51,46,0.2)] outline outline-[3px] outline-maroon">
            <img
              src={WEDDING_CONFIG.photos.hero}
              alt={`Foto ${WEDDING_CONFIG.couple.shortTitle}`}
              fetchPriority="high"
              className="h-full w-full object-cover object-[center_30%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon/10 via-transparent to-white/10" />
          </div>
        </div>

        <div className="relative z-10 -mx-5 w-[calc(100%+2.5rem)] rounded-[50%_50%_0_0/44px_44px_0_0] bg-maroon px-7 pb-7 pt-7 text-center text-ivory shadow-[0_-8px_24px_rgba(115,169,209,0.16)] sm:-mx-8 sm:w-[calc(100%+4rem)] sm:pt-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/80">
            Dear
          </p>
          <p className="mt-0.5 truncate font-script text-[38px] font-semibold leading-tight text-white sm:text-[42px]">
            {guestName}
          </p>
          <button
            type="button"
            onClick={onOpen}
            className="group mt-3 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#e3dcd2] px-6 text-xs font-semibold tracking-[0.04em] text-maroon shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
          >
            <Mail className="h-4 w-4" strokeWidth={1.8} />
            <span>Buka Pesan</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </button>
          <p className="mt-4 text-[9px] font-medium uppercase tracking-[0.13em] text-ivory/75">
            {WEDDING_CONFIG.events.venue.title}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
