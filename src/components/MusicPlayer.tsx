import type { MouseEvent } from 'react';
import { Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import { WeddingPhoto } from '@/src/components/WeddingPhoto';

export interface AudioControllerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  audioUnavailable: boolean;
  togglePlay: () => void;
  seekBy: (deltaSeconds: number) => void;
  seekToRatio: (ratio: number) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MusicPlayerCard({ audio }: { audio: AudioControllerState }) {
  const progress = audio.duration > 0 ? Math.min(100, (audio.currentTime / audio.duration) * 100) : 0;

  const handleBarClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.seekToRatio(Math.max(0, Math.min(1, ratio)));
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-maroon via-[#608FB5] to-maroon-dark p-4 text-ivory shadow-[0_18px_40px_rgba(79,127,168,0.24)] sm:p-5">
      {/* Subtle inner brass hairline */}
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-ivory/12" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(166,134,86,0.28),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* Spinning Vinyl Cover */}
        <div className="relative h-20 w-20 shrink-0">
          <div
            className={`animate-vinyl-spin relative h-full w-full rounded-full border-2 border-ivory/25 bg-[#1F1716] p-2 shadow-lg ring-4 ring-black/20 ${
              audio.isPlaying ? '' : 'animate-vinyl-paused'
            }`}
          >
            <div className="h-full w-full overflow-hidden rounded-full border border-brass/50">
              <WeddingPhoto
                photoKey="musicCover"
                alt="Cover musik pernikahan Yugis dan Yunita"
                monogram="Y"
                tone="blush"
                motion="none"
                compact
                className="rounded-full"
              />
            </div>
            {/* Vinyl center spindle */}
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass bg-maroon-dark"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-medium italic leading-tight text-ivory">
                {WEDDING_CONFIG.music.title}
              </p>
              <p className="mt-0.5 truncate text-xs text-ivory/75">
                {WEDDING_CONFIG.music.subtitle}
              </p>
            </div>
            {/* Live Equalizer Bars */}
            <div className="mt-1 flex h-4 items-end gap-0.5 shrink-0" aria-hidden="true">
              {[0, 0.2, 0.4, 0.15].map((delay, i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${delay}s` }}
                  className={`w-[2.5px] rounded-full bg-brass transition-all duration-300 ${
                    audio.isPlaying ? 'animate-eq-bar h-full' : 'h-1.5 opacity-45'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 flex items-center gap-2 text-[11px] text-ivory/80 tabular-nums">
            <span>{formatTime(audio.currentTime)}</span>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Posisi pemutaran musik"
              aria-valuemin={0}
              aria-valuemax={Math.round(audio.duration || 100)}
              aria-valuenow={Math.round(audio.currentTime)}
              onClick={handleBarClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') audio.seekBy(5);
                if (e.key === 'ArrowLeft') audio.seekBy(-5);
              }}
              className="group relative h-2 flex-1 cursor-pointer rounded-full bg-ivory/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
            >
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-brass to-ivory transition-[width] duration-150"
              />
            </div>
            <span>{audio.duration > 0 ? formatTime(audio.duration) : '00:00'}</span>
          </div>

          {/* Action buttons */}
          <div className="mt-2.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-ivory/75">
              {audio.isPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-brass" strokeWidth={1.7} />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-ivory/60" strokeWidth={1.7} />
              )}
              {audio.audioUnavailable
                ? 'Tambahkan file audio MP3'
                : audio.isPlaying
                  ? 'Sedang diputar'
                  : 'Tekan untuk memutar'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => audio.seekBy(-10)}
                aria-label="Mundur 10 detik"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ivory/85 transition-colors hover:bg-ivory/14 hover:text-ivory focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={audio.togglePlay}
                aria-label={audio.isPlaying ? 'Jeda musik' : 'Putar musik'}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-ivory text-maroon-dark shadow-md transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                {audio.isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" strokeWidth={1.8} />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px] fill-current" strokeWidth={1.8} />
                )}
              </button>
              <button
                type="button"
                onClick={() => audio.seekBy(10)}
                aria-label="Maju 10 detik"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ivory/85 transition-colors hover:bg-ivory/14 hover:text-ivory focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <RotateCw className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
