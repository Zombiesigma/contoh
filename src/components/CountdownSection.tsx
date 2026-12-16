import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import { BotanicalBranch, InterlockingRings } from '@/src/components/Botanicals';
import { FadeReveal } from '@/src/components/MotionPrimitives';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function computeTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_CONFIG.date.isoStart).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: false,
  };
}

function AnimatedUnit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex min-w-[60px] flex-col items-center sm:min-w-[70px]">
      <div className="relative h-12 w-full overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: '60%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-60%', opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold text-maroon tabular-nums sm:text-5xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-[11px] font-medium tracking-[0.08em] text-muted">{label}</span>
    </div>
  );
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-16 text-center sm:px-9 sm:pb-24 sm:pt-20">
        <BotanicalBranch
          variant="eucalyptus"
          className="animate-breeze-a pointer-events-none absolute -bottom-10 -left-10 w-36 origin-bottom-left text-sage/40"
        />
        <BotanicalBranch
          variant="jasmine"
          className="animate-breeze-b pointer-events-none absolute -bottom-10 -right-10 w-36 origin-bottom-right -scale-x-100 text-maroon/35"
        />

        <FadeReveal className="relative z-10">
          <div className="flex justify-center">
            <InterlockingRings className="animate-heartbeat-soft h-8 w-9 text-maroon" />
          </div>
          <h2 className="mt-3 font-display text-4xl font-medium italic leading-[1.08] text-maroon sm:text-[42px] text-balance">
            We Can’t Wait to Celebrate with You
          </h2>

          {timeLeft.finished ? (
            <p className="mt-8 font-display text-3xl italic text-sage-dark">
              Hari Bahagia Telah Tiba
            </p>
          ) : (
            <div
              className="mx-auto mt-8 inline-flex items-start justify-center gap-1 border-y border-ink/12 px-3 py-5 sm:gap-2.5 sm:px-6"
              aria-label="Hitung mundur menuju hari pernikahan"
            >
              <AnimatedUnit value={timeLeft.days} label="Hari" />
              <span className="pt-2 font-display text-2xl text-brass" aria-hidden="true">:</span>
              <AnimatedUnit value={timeLeft.hours} label="Jam" />
              <span className="pt-2 font-display text-2xl text-brass" aria-hidden="true">:</span>
              <AnimatedUnit value={timeLeft.minutes} label="Menit" />
              <span className="pt-2 font-display text-2xl text-brass" aria-hidden="true">:</span>
              <AnimatedUnit value={timeLeft.seconds} label="Detik" />
            </div>
          )}

          <p className="mt-7 text-xs font-semibold tracking-[0.22em] text-ink tabular-nums">
            {WEDDING_CONFIG.date.compact}
          </p>

          <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-muted">
            {WEDDING_CONFIG.closing.note}
          </p>
          <p className="mt-5 font-display text-xl italic text-ink">
            {WEDDING_CONFIG.closing.salam}
          </p>
          <p className="mt-4 font-display text-4xl font-medium italic text-maroon">
            {WEDDING_CONFIG.couple.groomShort} &amp; {WEDDING_CONFIG.couple.brideShort}
          </p>
        </FadeReveal>
      </section>

      <footer className="bg-ink px-6 py-6 text-xs text-ivory/75">
        <div className="mx-auto flex max-w-md items-center justify-between gap-4">
          <span className="font-display text-base italic text-ivory">
            {WEDDING_CONFIG.couple.shortTitle}
          </span>
          <span className="inline-flex items-center gap-1.5 text-ivory/70">
            <span>{WEDDING_CONFIG.date.fullDisplay}</span>
            <Heart className="h-3.5 w-3.5 fill-maroon text-maroon" strokeWidth={1.6} />
          </span>
        </div>
      </footer>
    </>
  );
}
