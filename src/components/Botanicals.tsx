import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  driftA: string;
  driftB: string;
  driftC: string;
  variant: 'petal' | 'leaf' | 'blossom';
  colorClass: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 15, duration: '17s', delay: '-2s', opacity: 0.42, driftA: '26px', driftB: '-18px', driftC: '20px', variant: 'petal', colorClass: 'text-maroon/65' },
  { id: 2, left: '16%', size: 12, duration: '21s', delay: '-9s', opacity: 0.36, driftA: '-22px', driftB: '24px', driftC: '-14px', variant: 'leaf', colorClass: 'text-sage/70' },
  { id: 3, left: '28%', size: 11, duration: '15s', delay: '-5s', opacity: 0.45, driftA: '18px', driftB: '-26px', driftC: '12px', variant: 'blossom', colorClass: 'text-ivory' },
  { id: 4, left: '41%', size: 14, duration: '23s', delay: '-14s', opacity: 0.3, driftA: '-30px', driftB: '16px', driftC: '-18px', variant: 'petal', colorClass: 'text-brass/75' },
  { id: 5, left: '54%', size: 13, duration: '18s', delay: '-3s', opacity: 0.38, driftA: '24px', driftB: '-20px', driftC: '26px', variant: 'leaf', colorClass: 'text-sage/65' },
  { id: 6, left: '67%', size: 10, duration: '16s', delay: '-11s', opacity: 0.46, driftA: '-16px', driftB: '22px', driftC: '-10px', variant: 'blossom', colorClass: 'text-ivory' },
  { id: 7, left: '78%', size: 16, duration: '22s', delay: '-7s', opacity: 0.35, driftA: '20px', driftB: '-28px', driftC: '16px', variant: 'petal', colorClass: 'text-maroon/55' },
  { id: 8, left: '89%', size: 12, duration: '19s', delay: '-16s', opacity: 0.36, driftA: '-24px', driftB: '18px', driftC: '-20px', variant: 'leaf', colorClass: 'text-sage/60' },
  { id: 9, left: '22%', size: 9, duration: '24s', delay: '-18s', opacity: 0.38, driftA: '14px', driftB: '-16px', driftC: '22px', variant: 'blossom', colorClass: 'text-brass/80' },
  { id: 10, left: '61%', size: 13, duration: '20s', delay: '-12s', opacity: 0.32, driftA: '-20px', driftB: '26px', driftC: '-14px', variant: 'petal', colorClass: 'text-maroon/45' },
  { id: 11, left: '94%', size: 11, duration: '17.5s', delay: '-4s', opacity: 0.4, driftA: '-26px', driftB: '12px', driftC: '-22px', variant: 'blossom', colorClass: 'text-ivory' },
  { id: 12, left: '47%', size: 10, duration: '25s', delay: '-20s', opacity: 0.28, driftA: '28px', driftB: '-14px', driftC: '18px', variant: 'leaf', colorClass: 'text-sage/55' },
];

export function FloatingPetals({ className = 'z-20' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {PETALS.map((p) => {
        const cssVars = {
          left: p.left,
          top: '-32px',
          '--petal-duration': p.duration,
          '--petal-delay': p.delay,
          '--petal-opacity': p.opacity,
          '--petal-drift-a': p.driftA,
          '--petal-drift-b': p.driftB,
          '--petal-drift-c': p.driftC,
        } as CSSProperties;

        return (
          <span
            key={p.id}
            style={cssVars}
            className={`animate-petal absolute block will-change-transform ${p.colorClass}`}
          >
            {p.variant === 'petal' && (
              <svg width={p.size} height={p.size * 1.3} viewBox="0 0 18 24" fill="currentColor">
                <path d="M9 1C13.8 5.2 17 10.6 15.6 16.4C14.5 20.6 11.4 23 9 23C6.6 23 3.5 20.6 2.4 16.4C1 10.6 4.2 5.2 9 1Z" />
              </svg>
            )}
            {p.variant === 'leaf' && (
              <svg width={p.size} height={p.size * 1.4} viewBox="0 0 18 26" fill="none">
                <path
                  d="M9 24C14.2 19.4 16.5 12.2 14.5 5.4C13.6 2.5 11 1 9 1C7 1 4.4 2.5 3.5 5.4C1.5 12.2 3.8 19.4 9 24Z"
                  fill="currentColor"
                  fillOpacity="0.82"
                />
                <path d="M9 3V23" stroke="#FDFBF7" strokeWidth="0.9" strokeOpacity="0.65" />
              </svg>
            )}
            {p.variant === 'blossom' && (
              <svg width={p.size} height={p.size} viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 1.5C11.4 4.2 11.4 7 10 8.8C8.6 7 8.6 4.2 10 1.5Z" />
                <path d="M18.5 10C15.8 11.4 13 11.4 11.2 10C13 8.6 15.8 8.6 18.5 10Z" />
                <path d="M10 18.5C8.6 15.8 8.6 13 10 11.2C11.4 13 11.4 15.8 10 18.5Z" />
                <path d="M1.5 10C4.2 8.6 7 8.6 8.8 10C7 11.4 4.2 11.4 1.5 10Z" />
                <circle cx="10" cy="10" r="1.4" fill="#C5A880" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function BotanicalBranch({
  className = '',
  variant = 'eucalyptus',
}: {
  className?: string;
  variant?: 'eucalyptus' | 'jasmine';
}) {
  if (variant === 'jasmine') {
    return (
      <svg
        viewBox="0 0 180 200"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M14 192C38 152 64 110 88 54C98 31 108 18 122 8"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M44 144C30 132 18 116 14 96"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M66 106C84 98 104 94 128 96"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M84 62C72 48 64 34 62 18"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path
          d="M34 156C16 152 10 136 18 126C30 128 38 142 34 156Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M54 128C40 118 38 100 48 92C60 98 62 116 54 128Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M78 102C90 88 108 86 116 96C106 108 88 110 78 102Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M92 78C108 72 122 58 120 46C106 48 94 62 92 78Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M72 46C58 40 50 28 54 18C66 20 74 34 72 46Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Delicate Melati / Jasmine Blossoms */}
        {[
          { cx: 124, cy: 12, r: 9 },
          { cx: 132, cy: 96, r: 8 },
          { cx: 16, cy: 92, r: 7 },
          { cx: 99, cy: 36, r: 6 },
        ].map((b, idx) => (
          <g key={idx} transform={`translate(${b.cx} ${b.cy})`}>
            <ellipse rx={b.r * 0.36} ry={b.r} fill="#FDFBF7" stroke="#64748B" strokeOpacity="0.45" strokeWidth="0.85" />
            <ellipse rx={b.r * 0.36} ry={b.r} transform="rotate(72)" fill="#FDFBF7" stroke="#64748B" strokeOpacity="0.45" strokeWidth="0.85" />
            <ellipse rx={b.r * 0.36} ry={b.r} transform="rotate(144)" fill="#FDFBF7" stroke="#64748B" strokeOpacity="0.45" strokeWidth="0.85" />
            <circle r={b.r * 0.24} fill="#C5A880" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 210"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 204C36 160 54 114 66 56C72 30 76 16 82 6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M52 126C76 108 102 92 132 80"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Paired eucalyptus leaves */}
      <path d="M28 174C10 168 4 152 12 140C26 144 34 158 28 174Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1" />
      <path d="M34 166C52 168 66 156 64 142C50 140 36 152 34 166Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1" />
      <path d="M44 136C26 128 20 112 28 100C42 106 50 120 44 136Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1" />
      <path d="M56 98C38 88 34 72 44 60C56 68 62 84 56 98Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1" />
      <path d="M62 90C80 86 92 72 88 58C74 60 62 74 62 90Z" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="1" />
      <path d="M68 58C54 48 52 32 62 22C72 30 74 46 68 58Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      <path d="M72 48C86 42 96 28 92 16C80 20 72 34 72 48Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
      {/* Secondary twig leaves */}
      <path d="M84 104C92 88 108 82 118 90C110 104 96 110 84 104Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.95" />
      <path d="M108 90C120 78 136 74 146 82C134 94 118 98 108 90Z" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="0.95" />
      <circle cx="84" cy="6" r="3" fill="currentColor" fillOpacity="0.35" />
      <circle cx="136" cy="78" r="2.5" fill="#C5A880" fillOpacity="0.65" />
    </svg>
  );
}

export function SectionDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center px-8 py-1 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-brass/50" />
      <motion.svg
        width="44"
        height="18"
        viewBox="0 0 44 18"
        fill="none"
        className="mx-3 text-maroon/75"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <path d="M4 9C9 6.2 13 6.2 16 9C13 11.8 9 11.8 4 9Z" stroke="#C5A880" strokeWidth="0.9" fill="#C5A880" fillOpacity="0.14" />
        <path d="M22 3.2L27.8 9L22 14.8L16.2 9L22 3.2Z" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="22" cy="9" r="1.8" fill="currentColor" />
        <path d="M40 9C35 6.2 31 6.2 28 9C31 11.8 35 11.8 40 9Z" stroke="#C5A880" strokeWidth="0.9" fill="#C5A880" fillOpacity="0.14" />
      </motion.svg>
      <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-brass/50" />
    </div>
  );
}

export function CornerFiligree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M2 38V10C2 5.6 5.6 2 10 2H38" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M7 30V13C7 9.7 9.7 7 13 7H30" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.45" />
      <circle cx="7" cy="7" r="1.6" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

export function InterlockingRings({ className = 'w-8 h-7 text-maroon' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 30" fill="none" className={className} aria-hidden="true">
      <circle cx="13" cy="18" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="23" cy="18" r="8" stroke="#C5A880" strokeWidth="1.5" />
      <path d="M13 4.2L15.6 7L13 9.8L10.4 7L13 4.2Z" fill="currentColor" />
      <path d="M13 1V2.6M7.2 3.8L8.5 4.8M18.8 3.8L17.5 4.8" stroke="#C5A880" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function BuntingGarland({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 210 46"
      fill="none"
      className={`mx-auto origin-top ${className}`}
      aria-hidden="true"
      animate={{ rotate: [-1.2, 1.2, -1.2] }}
      transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M6 6Q105 32 204 6" stroke="#64748B" strokeWidth="1.35" strokeOpacity="0.75" />
      <polygon points="28,12 46,16 35,32" fill="#64748B" fillOpacity="0.1" stroke="#64748B" strokeWidth="1.2" />
      <polygon points="62,18 82,20 71,36" fill="#475569" fillOpacity="0.14" stroke="#475569" strokeWidth="1.2" />
      <polygon points="96,21 114,21 105,39" fill="#C5A880" fillOpacity="0.18" stroke="#C5A880" strokeWidth="1.2" />
      <polygon points="128,20 148,18 139,36" fill="#475569" fillOpacity="0.14" stroke="#475569" strokeWidth="1.2" />
      <polygon points="164,16 182,12 175,32" fill="#64748B" fillOpacity="0.1" stroke="#64748B" strokeWidth="1.2" />
    </motion.svg>
  );
}

export function CalendarCrest({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 126 36" fill="none" className={className} aria-hidden="true">
      <path d="M6 28C30 28 40 8 63 8C86 8 96 28 120 28" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 26C38 24 48 14 63 14C78 14 88 24 102 26" stroke="#C5A880" strokeWidth="0.95" strokeLinecap="round" />
      <circle cx="63" cy="20" r="4" stroke="#64748B" strokeWidth="1.3" fill="#FDFBF7" />
      <circle cx="63" cy="20" r="1.4" fill="#C5A880" />
    </svg>
  );
}

export function RedThreadConnector({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M12 18C68 18 42 74 70 64C86 58 78 86 62 78C46 70 64 46 82 62C102 80 74 134 128 142"
        stroke="#64748B"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="70"
        cy="71"
        r="3.2"
        fill="#64748B"
        className="animate-heartbeat-soft origin-center [transform-box:fill-box]"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.9, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ delay: 1.1, duration: 0.45 }}
      />
    </svg>
  );
}

export function PinkyPromiseIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-md ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 120" className="w-full h-auto" fill="none">
        {/* Left Hand */}
        <motion.path
          d="M-4 48L62 48C74 48 78 58 66 63L48 66C62 68 66 78 52 81L38 83C50 86 49 95 36 96L-4 98"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.88 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Right Hand */}
        <motion.path
          d="M424 48L358 48C346 48 342 58 354 63L372 66C358 68 354 78 368 81L382 83C370 86 371 95 384 96L424 98"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.88 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Flowing Red Thread */}
        <motion.path
          d="M68 56C132 56 176 74 210 56C220 46 232 58 210 74C188 58 200 46 210 56C244 74 288 56 352 56"
          stroke="#64748B"
          strokeWidth="1.65"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Delicate accent thread glow */}
        <motion.path
          d="M68 59C132 59 176 78 210 60C244 78 288 59 352 59"
          stroke="#C5A880"
          strokeWidth="0.7"
          strokeDasharray="3 5"
          strokeOpacity="0.6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        />
      </svg>
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ delay: 1.25, duration: 0.45 }}
      >
        <span className="animate-heartbeat-soft block h-2.5 w-2.5 rounded-full bg-maroon/30 ring-4 ring-maroon/10" />
      </motion.div>
    </div>
  );
}
