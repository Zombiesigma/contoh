import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  Feather,
  Gem,
  Heart,
  MapPin,
  Navigation,
  Wine,
} from 'lucide-react';
import { WEDDING_CONFIG } from '@/src/config/wedding';
import {
  BotanicalBranch,
  CornerFiligree,
  FloatingPetals,
  PinkyPromiseIllustration,
  RedThreadConnector,
  SectionDivider,
} from '@/src/components/Botanicals';
import { CalendarSection } from '@/src/components/CalendarSection';
import { CountdownSection } from '@/src/components/CountdownSection';
import { CoverScreen } from '@/src/components/CoverScreen';
import { DesktopShowcase } from '@/src/components/DesktopShowcase';
import { GallerySection } from '@/src/components/GallerySection';
import { GiftSection } from '@/src/components/GiftSection';
import { ErrorBoundary, FadeReveal } from '@/src/components/MotionPrimitives';
import {
  MusicPlayerCard,
  type AudioControllerState,
} from '@/src/components/MusicPlayer';
import { RsvpSection } from '@/src/components/RsvpSection';
import { TypewriterText } from '@/src/components/TypewriterText';
import { WeddingPhoto } from '@/src/components/WeddingPhoto';

function readGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return 'Tamu Undangan';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to');
  if (!raw || !raw.trim()) return 'Tamu Undangan';
  return raw.replace(/\+/g, ' ').trim().slice(0, 80);
}

export default function App() {
  const guestName = useMemo(readGuestNameFromUrl, []);
  const [isOpened, setIsOpened] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioUnavailable, setAudioUnavailable] = useState(false);

  // Subtle top reading progress line
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Lock body scroll while cover screen is closed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  // Wire audio element events
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTime = () => setCurrentTime(el.currentTime);
    const onMeta = () => {
      if (Number.isFinite(el.duration)) setDuration(el.duration);
      setAudioUnavailable(false);
    };
    const onError = () => {
      setAudioUnavailable(true);
      setIsPlaying(false);
    };
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('loadedmetadata', onMeta);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('loadedmetadata', onMeta);
      el.removeEventListener('error', onError);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setAudioUnavailable(false))
        .catch(() => {
          if (el.error || el.readyState === 0) {
            setAudioUnavailable(true);
          }
          setIsPlaying(false);
        });
    } else {
      el.pause();
    }
  }, []);

  const seekBy = useCallback((deltaSeconds: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(el.duration, el.currentTime + deltaSeconds));
  }, []);

  const seekToRatio = useCallback((ratio: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = ratio * el.duration;
  }, []);

  const audioState: AudioControllerState = useMemo(
    () => ({
      isPlaying,
      currentTime,
      duration,
      audioUnavailable,
      togglePlay,
      seekBy,
      seekToRatio,
    }),
    [isPlaying, currentTime, duration, audioUnavailable, togglePlay, seekBy, seekToRatio]
  );

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const el = audioRef.current;
    if (el) {
      el.play().catch(() => {
        if (el.error || el.readyState === 0) {
          setAudioUnavailable(true);
        }
      });
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_CONFIG.events.venue.address);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh bg-stage text-ink">
        {/* Global ambient drifting petals (subtle & continuous, also visible on cover) */}
        <FloatingPetals className="z-[55]" />

        {/* Subtle archival grain overlay */}
        <div className="paper-grain pointer-events-none fixed inset-0 z-40" aria-hidden="true" />

        {/* Hidden native audio element */}
        <audio ref={audioRef} src={WEDDING_CONFIG.music.file} loop preload="none" />

        {/* Full-screen opening cover */}
        <AnimatePresence>
          {!isOpened && (
            <CoverScreen guestName={guestName} onOpen={handleOpenInvitation} />
          )}
        </AnimatePresence>

        {/* Responsive Split-Stage Layout (Full editorial stage on desktop, native scroll on mobile) */}
        <div className="relative z-10 flex min-h-svh w-full flex-col lg:flex-row">
          <DesktopShowcase guestName={guestName} />

          {/* Main Invitation Stationery Column */}
          <main className="relative w-full overflow-x-clip bg-canvas shadow-[0_0_60px_rgba(43,37,32,0.12)] lg:w-[min(540px,46vw)] lg:shrink-0 lg:border-l lg:border-ink/10">
            {/* Subtle top scroll progress bar */}
            {isOpened && (
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="fixed left-0 right-0 top-0 z-30 h-[2.5px] origin-left bg-gradient-to-r from-maroon via-brass to-sage lg:left-auto lg:w-[min(540px,46vw)]"
                aria-hidden="true"
              />
            )}

            {/* Ambient subtle background washes inside the stationery sheet */}
            <div className="paper-lattice pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

            {/* 1. PEMBUKA, AYAT & MONOGRAM PASANGAN */}
            <section
              id="pembuka"
              className="relative scroll-mt-0 overflow-hidden px-6 pb-16 pt-14 text-center sm:px-9 sm:pb-20 sm:pt-18"
            >
              <BotanicalBranch
                variant="eucalyptus"
                className="animate-breeze-a pointer-events-none absolute -left-8 -top-6 w-36 origin-top-left rotate-90 text-sage/45"
              />
              <BotanicalBranch
                variant="jasmine"
                className="animate-breeze-b pointer-events-none absolute -right-8 -top-4 w-36 origin-top-right -rotate-90 -scale-x-100 text-maroon/35"
              />

              {/* Compact Mobile Hero Banner (since left DesktopShowcase hides on <lg) */}
              <FadeReveal className="mb-10 lg:hidden">
                <p className="text-[11px] font-medium tracking-[0.18em] text-muted">
                  The Wedding of
                </p>
                <p className="mt-1 font-display text-4xl font-medium italic text-maroon">
                  {WEDDING_CONFIG.couple.groomShort}{' '}
                  <span className="font-normal text-brass">&amp;</span>{' '}
                  {WEDDING_CONFIG.couple.brideShort}
                </p>
                <p className="mt-1 text-xs text-muted tabular-nums">
                  {WEDDING_CONFIG.date.dayName}, {WEDDING_CONFIG.date.fullDisplay}
                </p>
              </FadeReveal>

              {/* Framed Quran Verse Sanctuary */}
              <FadeReveal delay={0.06}>
                <div className="relative mx-auto max-w-md rounded-2xl border border-ink/10 bg-ivory/88 px-6 py-8 shadow-[0_14px_34px_rgba(43,37,32,0.06)] sm:px-8 sm:py-10">
                  <CornerFiligree className="absolute left-2.5 top-2.5 h-6 w-6 text-brass/80" />
                  <CornerFiligree className="absolute right-2.5 top-2.5 h-6 w-6 rotate-90 text-brass/80" />
                  <CornerFiligree className="absolute bottom-2.5 right-2.5 h-6 w-6 rotate-180 text-brass/80" />
                  <CornerFiligree className="absolute bottom-2.5 left-2.5 h-6 w-6 -rotate-90 text-brass/80" />

                  <p className="font-arabic text-base leading-relaxed text-ink/85" dir="rtl" lang="ar">
                    {WEDDING_CONFIG.verse.salam}
                  </p>
                  <p className="mt-4 font-arabic text-xl leading-[2.1] text-maroon sm:text-[22px]" dir="rtl" lang="ar">
                    {WEDDING_CONFIG.verse.arabic}
                  </p>
                  <TypewriterText
                    text={WEDDING_CONFIG.verse.translation}
                    speed={6}
                    className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-ink/85 sm:text-[13px]"
                  />
                  <p className="mt-3 text-[11px] font-semibold tracking-[0.12em] text-muted">
                    — {WEDDING_CONFIG.verse.reference}
                  </p>
                </div>
              </FadeReveal>

              {/* Paired Floating Portrait Medallions */}
              <FadeReveal delay={0.14} className="mt-14">
                <p className="text-xs font-medium tracking-[0.14em] text-muted">
                  We Are Getting Married
                </p>
                <h2 className="mt-1.5 font-display text-4xl font-medium italic leading-tight text-ink sm:text-[42px]">
                  {WEDDING_CONFIG.couple.groomShort}{' '}
                  <span className="text-maroon">+</span>{' '}
                  {WEDDING_CONFIG.couple.brideShort}{' '}
                  <span className="text-brass">=</span>{' '}
                  <span className="text-maroon">Love</span>
                </h2>

                <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
                  <div className="animate-float-sway-a flex flex-col items-center">
                    <div className="h-28 w-24 rounded-t-full rounded-b-[42px] border-[3px] border-ivory bg-ivory shadow-[0_14px_28px_rgba(43,37,32,0.14)] ring-1 ring-sage/45 sm:h-32 sm:w-28">
                      <WeddingPhoto
                        photoKey="yugis"
                        alt="Potret Yugis Permana"
                        monogram="Y"
                        subtitle="Yugis"
                        tone="sage"
                        motion="ken-burns"
                        className="rounded-t-full rounded-b-[39px]"
                      />
                    </div>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon/25 bg-ivory text-maroon shadow-xs">
                    <Heart className="animate-heartbeat-soft h-4 w-4 fill-maroon" strokeWidth={1.6} />
                  </div>

                  <div className="animate-float-sway-b flex flex-col items-center">
                    <div className="h-28 w-24 rounded-t-full rounded-b-[42px] border-[3px] border-ivory bg-ivory shadow-[0_14px_28px_rgba(43,37,32,0.14)] ring-1 ring-maroon/40 sm:h-32 sm:w-28">
                      <WeddingPhoto
                        photoKey="yunita"
                        alt="Potret Yunita"
                        monogram="Y"
                        subtitle="Yunita"
                        tone="blush"
                        motion="ken-burns-alt"
                        className="rounded-t-full rounded-b-[39px]"
                      />
                    </div>
                  </div>
                </div>
              </FadeReveal>
            </section>

            <SectionDivider />

            {/* 2. MUSIC PLAYER & SAVE THE DATE CALENDAR */}
            <section
              id="tanggal"
              className="scroll-mt-8 bg-gradient-to-b from-ivory/35 to-transparent px-6 py-16 sm:px-9 sm:py-20"
            >
              <FadeReveal>
                <MusicPlayerCard audio={audioState} />
              </FadeReveal>
              <CalendarSection />
            </section>

            <SectionDivider />

            {/* 3. THE GROOM & THE BRIDE */}
            <section
              id="mempelai"
              className="relative scroll-mt-8 overflow-hidden px-6 py-16 text-center sm:px-9 sm:py-20"
            >
              <FadeReveal>
                <p className="text-xs font-medium tracking-[0.14em] text-muted">
                  Dengan Memohon Rahmat Dan Ridho-nya.
                </p>
                <h2 className="mt-1.5 font-display text-4xl font-medium italic text-maroon sm:text-[42px]">
                  Mempelai Berbahagia
                </h2>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted">
                  Kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami...
                </p>
              </FadeReveal>

              <div className="relative mx-auto mt-12 max-w-sm">
                {/* Self-drawing Red Thread of Fate */}
                <RedThreadConnector className="pointer-events-none absolute left-[38%] top-20 z-0 h-40 w-36" />

                {/* Groom */}
                <FadeReveal delay={0.08} className="relative z-10 mr-auto flex w-[72%] flex-col items-center">
                  <div className="relative">
                    <BotanicalBranch
                      variant="eucalyptus"
                      className="animate-breeze-a pointer-events-none absolute -bottom-4 -left-10 w-24 origin-bottom-left text-sage/60"
                    />
                    <div className="animate-float-sway-a relative h-48 w-40 rounded-t-full rounded-b-[52px] bg-sage p-2 shadow-[0_18px_38px_rgba(43,37,32,0.16)] ring-1 ring-sage ring-offset-4 ring-offset-canvas sm:h-52 sm:w-44">
                      <WeddingPhoto
                        photoKey="yugis"
                        alt={WEDDING_CONFIG.couple.groom.fullName}
                        monogram="Y"
                        subtitle="The Groom"
                        tone="sage"
                        motion="ken-burns"
                        className="rounded-t-full rounded-b-[44px]"
                      />
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-medium tracking-[0.14em] text-sage-dark">
                    The Groom
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-medium italic leading-tight text-maroon sm:text-4xl">
                    {WEDDING_CONFIG.couple.groom.fullName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {WEDDING_CONFIG.couple.groom.parentsLine1}
                    <br />
                    {WEDDING_CONFIG.couple.groom.parentsLine2}
                  </p>
                </FadeReveal>

                {/* Bride */}
                <FadeReveal delay={0.18} className="relative z-10 ml-auto mt-6 flex w-[72%] flex-col items-center">
                  <div className="relative">
                    <BotanicalBranch
                      variant="jasmine"
                      className="animate-breeze-b pointer-events-none absolute -right-10 -top-4 w-24 origin-top-right -scale-x-100 text-maroon/45"
                    />
                    <div className="animate-float-sway-b relative h-48 w-40 rounded-t-full rounded-b-[52px] bg-sage p-2 shadow-[0_18px_38px_rgba(43,37,32,0.16)] ring-1 ring-sage ring-offset-4 ring-offset-canvas sm:h-52 sm:w-44">
                      <WeddingPhoto
                        photoKey="yunita"
                        alt={WEDDING_CONFIG.couple.bride.fullName}
                        monogram="Y"
                        subtitle="The Bride"
                        tone="blush"
                        motion="ken-burns-alt"
                        className="rounded-t-full rounded-b-[44px]"
                      />
                    </div>
                  </div>
                  <p className="mt-4 text-xs font-medium tracking-[0.14em] text-sage-dark">
                    The Bride
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-medium italic leading-tight text-maroon sm:text-4xl">
                    {WEDDING_CONFIG.couple.bride.fullName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {WEDDING_CONFIG.couple.bride.parentsLine1}
                    <br />
                    {WEDDING_CONFIG.couple.bride.parentsLine2}
                  </p>
                </FadeReveal>
              </div>
            </section>

            <SectionDivider />

            {/* 4. VENUE & TIMELINE */}
            <section
              id="acara"
              className="scroll-mt-8 bg-gradient-to-b from-ivory/35 to-transparent px-6 py-16 text-center sm:px-9 sm:py-20"
            >
              <FadeReveal>
                <p className="text-xs font-medium tracking-[0.14em] text-muted">
                  Rangkaian Acara
                </p>
                <h2 className="mt-1.5 font-display text-4xl font-medium italic leading-[1.06] text-maroon sm:text-[42px] text-balance">
                  Venue &amp; Timeline
                </h2>
                <p className="mt-2 text-xs text-muted tabular-nums">
                  {WEDDING_CONFIG.date.dayName}, {WEDDING_CONFIG.date.fullDisplay}
                </p>
              </FadeReveal>

              {/* Refined Vertical Timeline */}
              <div className="relative mx-auto mt-10 max-w-sm text-left">
                <div
                  className="pointer-events-none absolute bottom-10 left-5 top-6 w-px bg-gradient-to-b from-maroon/40 via-brass/50 to-sage/40"
                  aria-hidden="true"
                />

                {/* Akad */}
                <FadeReveal delay={0.08} className="relative flex gap-4 pb-8">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon/30 bg-ivory text-maroon shadow-xs">
                    <Gem className="h-4 w-4" strokeWidth={1.7} />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="font-display text-3xl font-medium italic leading-none text-maroon">
                      {WEDDING_CONFIG.events.akad.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-ink tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-brass" strokeWidth={1.8} />
                      {WEDDING_CONFIG.events.akad.time}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {WEDDING_CONFIG.events.akad.note}
                    </p>
                  </div>
                </FadeReveal>

                {/* Resepsi */}
                <FadeReveal delay={0.14} className="relative flex gap-4 pb-8">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass/45 bg-ivory text-maroon shadow-xs">
                    <Wine className="h-4 w-4" strokeWidth={1.7} />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="font-display text-3xl font-medium italic leading-none text-maroon">
                      {WEDDING_CONFIG.events.resepsi.title}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-ink tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-brass" strokeWidth={1.8} />
                      {WEDDING_CONFIG.events.resepsi.time}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {WEDDING_CONFIG.events.resepsi.note}
                    </p>
                  </div>
                </FadeReveal>

                {/* Lokasi */}
                <FadeReveal delay={0.2} className="relative flex gap-4">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sage/40 bg-sage text-ivory shadow-xs">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h3 className="font-display text-3xl font-medium italic leading-none text-maroon">
                      Lokasi Acara
                    </h3>
                    <p className="mt-2 text-sm font-medium text-ink">
                      {WEDDING_CONFIG.events.venue.address}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={WEDDING_CONFIG.events.venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sage px-5 py-2 text-xs font-semibold text-ivory shadow-sm transition-colors duration-200 hover:bg-sage-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage whitespace-nowrap"
                      >
                        <Navigation className="h-3.5 w-3.5" strokeWidth={1.8} />
                        Buka Google Maps
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-ink/20 bg-ivory px-4 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-sage hover:text-sage-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage whitespace-nowrap"
                      >
                        {addressCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-sage-dark" strokeWidth={2.2} />
                            <span>Alamat Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Salin Alamat</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </FadeReveal>
              </div>
            </section>

            <SectionDivider />

            {/* 5. OUR STORY + PINKY PROMISE */}
            <section
              id="kisah"
              className="relative scroll-mt-8 overflow-hidden px-6 py-16 text-center sm:px-9 sm:py-20"
            >
              <FadeReveal>
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted">
                  <Feather className="h-3.5 w-3.5 text-maroon" strokeWidth={1.7} />
                  <span>Cerita Singkat</span>
                </div>
                <h2 className="mt-1.5 font-display text-4xl font-medium italic text-maroon sm:text-[42px]">
                  Our Story
                </h2>
                <p className="mt-1 font-display text-2xl italic text-ink/85">
                  {WEDDING_CONFIG.story.subtitle}
                </p>
              </FadeReveal>

              <FadeReveal delay={0.08} className="mx-auto mt-6 max-w-sm">
                <div className="border-y border-ink/10 py-6">
                  <TypewriterText
                    text={WEDDING_CONFIG.story.body}
                    speed={14}
                    className="text-sm leading-[1.85] text-ink/90"
                  />
                </div>
              </FadeReveal>

              <div className="-mx-6 mt-6 sm:-mx-9">
                <PinkyPromiseIllustration />
              </div>
            </section>

            <SectionDivider />

            {/* 6. PHOTOBOOTH GALLERY */}
            <div className="bg-gradient-to-b from-ivory/35 to-transparent">
              <GallerySection />
            </div>

            <SectionDivider />

            {/* 7. WEDDING GIFT */}
            <GiftSection />

            <SectionDivider />

            {/* 8. RSVP & LIVE WISHES (FIREBASE FIRESTORE VIA .ENV) */}
            <div className="bg-gradient-to-b from-ivory/40 to-transparent">
              <ErrorBoundary fallbackMessage="Bagian RSVP tidak dapat dimuat saat ini. Pastikan konfigurasi Firebase dan koneksi internet aktif, lalu coba lagi.">
                <RsvpSection defaultGuestName={guestName} />
              </ErrorBoundary>
            </div>

            <SectionDivider />

            {/* 9. CLOSING COUNTDOWN & FOOTER */}
            <CountdownSection />
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
