import { useState } from 'react';
import { Check, Copy, Gift, Landmark } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import { FadeReveal } from '@/src/components/MotionPrimitives';
import { TypewriterText } from '@/src/components/TypewriterText';

export function GiftSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="hadiah" className="scroll-mt-8 px-6 py-16 text-center sm:px-9 sm:py-20">
      <FadeReveal>
        <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted">
          <Gift className="h-3.5 w-3.5 text-maroon" strokeWidth={1.7} />
          <span>Tanda Kasih</span>
        </div>
        <h2 className="mt-1.5 font-display text-4xl font-medium italic text-maroon sm:text-[42px] text-balance">
          A Few Notes from Us
        </h2>
      </FadeReveal>

      <TypewriterText
        text={WEDDING_CONFIG.gifts.note}
        speed={15}
        className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink/90"
      />

      {/* Sage Perforated Keepsake Ticket */}
      <FadeReveal delay={0.1} className="mt-8">
        <div className="mx-auto max-w-sm -rotate-[1deg] transition-transform duration-300 hover:rotate-0">
          <div className="ticket-notches relative overflow-hidden rounded-xl bg-gradient-to-br from-sage via-[#495A3C] to-sage-dark px-6 py-6 text-left text-ivory shadow-[0_18px_40px_rgba(43,37,32,0.2)]">
            <div
              className="pointer-events-none absolute inset-2.5 rounded-lg border border-dashed border-ivory/30"
              aria-hidden="true"
            />
            <div className="relative z-10 mb-3 flex items-center justify-between border-b border-dashed border-ivory/25 pb-2.5 text-[11px] text-ivory/80">
              <span>Amplop Digital</span>
              <span className="font-display text-sm italic text-ivory">
                {WEDDING_CONFIG.couple.shortTitle}
              </span>
            </div>

            <div className="relative z-10 divide-y divide-dashed divide-ivory/25">
              {WEDDING_CONFIG.gifts.accounts.map((acc) => {
                const isCopied = copiedId === acc.id;
                return (
                  <div key={acc.id} className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory">
                        <Landmark className="h-4 w-4" strokeWidth={1.6} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-2xl font-medium italic leading-none text-ivory">
                          {acc.bank}
                        </p>
                        <p className="mt-1.5 text-sm font-semibold tracking-wider text-ivory tabular-nums">
                          {acc.number}
                        </p>
                        <p className="truncate text-xs text-ivory/80">{acc.owner}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(acc.id, acc.number)}
                      aria-label={`Salin nomor rekening ${acc.bank}`}
                      className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory whitespace-nowrap ${
                        isCopied
                          ? 'bg-ivory text-sage-dark'
                          : 'bg-ivory/90 text-ink hover:bg-ivory'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </FadeReveal>
    </section>
  );
}
