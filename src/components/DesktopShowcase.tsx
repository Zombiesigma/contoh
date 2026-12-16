import { BotanicalBranch, CornerFiligree } from '@/src/components/Botanicals';
import { WEDDING_CONFIG } from '@/src/config/wedding';

interface DesktopShowcaseProps {
  guestName: string;
}

export function DesktopShowcase({ guestName }: DesktopShowcaseProps) {
  return (
    <aside
      aria-label={`Foto pernikahan ${WEDDING_CONFIG.couple.shortTitle}`}
      className="relative hidden min-h-svh flex-1 overflow-hidden bg-slate-800 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-between"
    >
      <img
        src={WEDDING_CONFIG.photos.hero}
        alt={`Foto ${WEDDING_CONFIG.couple.shortTitle}`}
        className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/5 to-slate-900/15" />
      <div className="pointer-events-none absolute inset-7 rounded-sm border border-white/45">
        <CornerFiligree className="absolute -left-px -top-px h-10 w-10 text-brass" />
        <CornerFiligree className="absolute -right-px -top-px h-10 w-10 rotate-90 text-brass" />
        <CornerFiligree className="absolute -bottom-px -left-px h-10 w-10 -rotate-90 text-brass" />
        <CornerFiligree className="absolute -bottom-px -right-px h-10 w-10 rotate-180 text-brass" />
      </div>
      <BotanicalBranch
        variant="eucalyptus"
        className="animate-breeze-a pointer-events-none absolute -left-8 -top-4 w-56 origin-top-left rotate-90 text-white/75 xl:w-64"
      />
      <BotanicalBranch
        variant="jasmine"
        className="animate-breeze-b pointer-events-none absolute -bottom-6 -right-7 w-56 origin-bottom-right -scale-x-100 text-white/75 xl:w-64"
      />
      <div className="relative z-10 m-12 flex items-center gap-3 text-[10px] tracking-[0.23em] text-white/90">
        <span className="h-px w-9 bg-brass" />
        <span>THE WEDDING OF {WEDDING_CONFIG.couple.shortTitle}</span>
      </div>
      <div className="relative z-10 m-12 flex items-end justify-between gap-6 text-white">
        <span className="font-display text-lg italic text-white/90">A day to remember</span>
        <span className="max-w-[240px] truncate text-right text-xs text-white/85">
          For {guestName}
        </span>
      </div>
    </aside>
  );
}
