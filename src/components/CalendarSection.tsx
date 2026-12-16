import { CalendarPlus, ExternalLink } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import {
  BuntingGarland,
  CalendarCrest,
  InterlockingRings,
} from '@/src/components/Botanicals';
import { FadeReveal } from '@/src/components/MotionPrimitives';
import { TypewriterText } from '@/src/components/TypewriterText';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '@/src/lib/calendar';

const DAYS_OF_WEEK = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
// January 1, 2027 is a Friday (index 5)
const JAN_2027_CELLS: Array<number | null> = [
  null,
  null,
  null,
  null,
  null,
  ...Array.from({ length: 31 }, (_, i) => i + 1),
];

export function CalendarSection() {
  return (
    <div className="mt-10 text-center">
      <FadeReveal>
        <BuntingGarland className="mb-3 w-44" />
        <p className="text-xs font-medium tracking-[0.14em] text-muted">Menuju Hari Bahagia</p>
        <h2 className="mt-1 font-display text-4xl font-medium italic text-maroon sm:text-[42px] text-balance">
          Can You Believe It?
        </h2>
      </FadeReveal>

      <TypewriterText
        text={WEDDING_CONFIG.introLead}
        speed={16}
        className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink/90"
      />

      {/* Save the Date Ornate Calendar */}
      <FadeReveal delay={0.1} className="mt-12">
        <div className="flex items-center justify-center gap-2.5">
          <InterlockingRings className="animate-heartbeat-soft h-6 w-7 text-maroon" />
          <h3 className="font-display text-3xl font-medium italic text-maroon sm:text-4xl">
            Save the Date
          </h3>
        </div>
        <p className="mt-1 text-xs text-muted">
          {WEDDING_CONFIG.date.dayName}, {WEDDING_CONFIG.date.fullDisplay}
        </p>

        <div className="relative mx-auto mt-8 max-w-sm rounded-2xl border border-maroon/40 bg-ivory/85 px-5 pb-6 pt-8 shadow-[0_14px_34px_rgba(43,37,32,0.08)]">
          {/* Crest */}
          <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-canvas px-2">
            <CalendarCrest className="h-8 w-28" />
          </div>

          <p className="font-display text-3xl font-medium italic text-maroon">
            {WEDDING_CONFIG.date.monthDisplay}
          </p>

          <div className="mt-4 grid grid-cols-7 gap-y-2 border-t border-ink/10 pt-4 text-center text-xs tabular-nums">
            {DAYS_OF_WEEK.map((day, i) => (
              <span
                key={day}
                className={`pb-1 font-semibold ${i === 0 ? 'text-maroon/85' : 'text-muted'}`}
              >
                {day}
              </span>
            ))}

            {JAN_2027_CELLS.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} aria-hidden="true" />;
              }
              const isWeddingDay = day === WEDDING_CONFIG.date.dayNumber;
              if (isWeddingDay) {
                return (
                  <span
                    key={day}
                    title="Hari Pernikahan Yugis & Yunita"
                    className="relative mx-auto flex h-9 w-9 items-center justify-center font-semibold text-ivory"
                  >
                    <span
                      className="animate-halo-pulse pointer-events-none absolute inset-0 rounded-full border border-maroon/70"
                      aria-hidden="true"
                    />
                    <span
                      className="animate-orbit-slow pointer-events-none absolute -inset-1 rounded-full border border-dashed border-brass/80"
                      aria-hidden="true"
                    />
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-maroon text-sm shadow-[0_4px_12px_rgba(115,169,209,0.4)]">
                      {day}
                    </span>
                  </span>
                );
              }
              return (
                <span
                  key={day}
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[13px] ${
                    idx % 7 === 0 ? 'text-maroon/70' : 'text-ink/85'
                  }`}
                >
                  {day}
                </span>
              );
            })}
          </div>

          {/* Add to Calendar Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 border-t border-ink/10 pt-5">
            <button
              type="button"
              onClick={downloadWeddingIcs}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-maroon px-5 py-2 text-xs font-semibold text-ivory shadow-sm transition-colors duration-200 hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon whitespace-nowrap"
            >
              <CalendarPlus className="h-4 w-4" strokeWidth={1.7} />
              Simpan Kalender
            </button>
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/20 bg-ivory px-4 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-maroon/40 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon whitespace-nowrap"
            >
              <span>Google Calendar</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
            </a>
          </div>
        </div>
      </FadeReveal>
    </div>
  );
}
