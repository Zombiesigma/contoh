
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { supabase, isSupabaseConfigured } from '@/src/lib/supabase';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Clock,
  Heart,
  Loader2,
  MessageSquareHeart,
  Minus,
  Plus,
  Send,
  UserCheck,
  UserMinus,
} from 'lucide-react';
import { FadeReveal } from '@/src/components/MotionPrimitives';

type AttendanceStatus = 'Hadir' | 'Tidak Hadir';
type FilterMode = 'semua' | 'Hadir' | 'Tidak Hadir';

interface RsvpRecord {
  id: string;
  name: string;
  status: AttendanceStatus;
  guests: number;
  message: string;
  createdAtMs: number;
}

interface SupabaseRsvpRow {
  id: number | string;
  name: string;
  status: string;
  guests: number;
  message: string;
  created_at: string | null;
}

const RSVP_COLLECTION = 'rsvps';
const MAX_NAME_LEN = 80;
const MAX_MESSAGE_LEN = 500;
const MAX_GUESTS = 5;
const QUERY_LIMIT = 150;

function formatRelativeTime(ms: number): string {
  if (!ms) return 'Baru saja';

  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));

  if (diffSec < 45) return 'Baru saja';

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} mnt lalu`;

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay} hari lalu`;

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(ms));
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return 'T';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function mapRsvpRow(row: SupabaseRsvpRow): RsvpRecord {
  const timestamp = row.created_at
    ? new Date(row.created_at).getTime()
    : Date.now();

  return {
    id: String(row.id),
    name: typeof row.name === 'string' ? row.name : 'Tamu',
    status: row.status === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir',
    guests: typeof row.guests === 'number' ? row.guests : 0,
    message: typeof row.message === 'string' ? row.message : '',
    createdAtMs: Number.isFinite(timestamp) ? timestamp : Date.now(),
  };
}

export function RsvpSection({
  defaultGuestName,
}: {
  defaultGuestName: string;
}) {
  const [status, setStatus] = useState<AttendanceStatus>('Hadir');
  const [guests, setGuests] = useState<number>(1);

  const [name, setName] = useState<string>(
    defaultGuestName && defaultGuestName !== 'Tamu Undangan'
      ? defaultGuestName.slice(0, MAX_NAME_LEN)
      : ''
  );

  const [message, setMessage] = useState<string>('');
  const [entries, setEntries] = useState<RsvpRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterMode>('semua');

  useEffect(() => {
    if (
      defaultGuestName &&
      defaultGuestName !== 'Tamu Undangan' &&
      !name.trim()
    ) {
      setName(defaultGuestName.slice(0, MAX_NAME_LEN));
    }
  }, [defaultGuestName, name]);

  // Load RSVP data and subscribe to Supabase Realtime.
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let active = true;

    const loadEntries = async () => {
      const { data, error } = await supabase
        .from(RSVP_COLLECTION)
        .select('id, name, status, guests, message, created_at')
        .eq('is_public', true)
        .order('created_at', { ascending: false })
        .limit(QUERY_LIMIT);

      if (!active) return;

      if (error) {
        console.error('[RSVP] Gagal memuat data:', error);
        setLoading(false);
        return;
      }

      const list = ((data ?? []) as SupabaseRsvpRow[]).map(mapRsvpRow);

      setEntries(list);
      setLoading(false);
    };

    void loadEntries();

    const channel = supabase
      .channel('public-rsvp-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: RSVP_COLLECTION,
        },
        () => {
          void loadEntries();
        }
      )
      .subscribe((subscriptionStatus) => {
        if (subscriptionStatus === 'CHANNEL_ERROR') {
          console.error('[RSVP] Supabase Realtime gagal terhubung.');
        }
      });

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, []);

  const stats = useMemo(() => {
    let attending = 0;
    let totalGuests = 0;
    let absent = 0;

    for (const item of entries) {
      if (item.status === 'Hadir') {
        attending += 1;
        totalGuests += item.guests;
      } else {
        absent += 1;
      }
    }

    return {
      total: entries.length,
      attending,
      totalGuests,
      absent,
    };
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (filter === 'semua') return entries;

    return entries.filter((item) => item.status === filter);
  }, [entries, filter]);

  const handleStatusChange = (next: AttendanceStatus) => {
    setStatus(next);

    if (next === 'Hadir' && guests < 1) {
      setGuests(1);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedSuccess(false);

    if (!isSupabaseConfigured || !supabase) {
      setFormError(
        'Konfigurasi Supabase belum tersedia. Periksa environment variables.'
      );
      return;
    }

    if (submitting) return;

    const trimmedName = name.trim().slice(0, MAX_NAME_LEN);
    const trimmedMessage = message.trim().slice(0, MAX_MESSAGE_LEN);

    const normalizedGuests =
      status === 'Hadir'
        ? Math.max(1, Math.min(MAX_GUESTS, Math.round(guests)))
        : 0;

    if (!trimmedName) {
      setFormError('Mohon tuliskan nama Anda.');
      return;
    }

    if (!trimmedMessage) {
      setFormError('Mohon tuliskan ucapan dan doa terbaik Anda.');
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from(RSVP_COLLECTION).insert({
        name: trimmedName,
        status,
        guests: normalizedGuests,
        message: trimmedMessage,
        is_public: true,
      });

      if (error) {
        console.error('[RSVP] Gagal mengirim:', error);

        const normalizedError = error.message.toLowerCase();

        if (
          normalizedError.includes('permission') ||
          normalizedError.includes('row-level security') ||
          error.code === '42501'
        ) {
          setFormError(
            'Database menolak RSVP. Periksa konfigurasi Row Level Security Supabase.'
          );
        } else if (
          normalizedError.includes('network') ||
          normalizedError.includes('fetch')
        ) {
          setFormError(
            'Server database tidak dapat dijangkau. Periksa koneksi internet.'
          );
        } else {
          setFormError(
            'Gagal mengirim RSVP. Silakan coba kembali beberapa saat lagi.'
          );
        }

        return;
      }

      setMessage('');
      setSubmittedSuccess(true);

      // Refresh the feed immediately after a successful submission.
      const { data, error: refreshError } = await supabase
        .from(RSVP_COLLECTION)
        .select('id, name, status, guests, message, created_at')
        .eq('is_public', true)
        .order('created_at', { ascending: false })
        .limit(QUERY_LIMIT);

      if (!refreshError && data) {
        setEntries((data as SupabaseRsvpRow[]).map(mapRsvpRow));
      }

      window.setTimeout(() => {
        setSubmittedSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('[RSVP] Unexpected error:', error);
      setFormError(
        'Terjadi kesalahan saat mengirim RSVP. Silakan coba kembali.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="scroll-mt-8 px-6 py-16 sm:px-9 sm:py-20">
      <FadeReveal className="text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted">
          <MessageSquareHeart className="h-3.5 w-3.5 text-maroon" strokeWidth={1.7} />
          <span>Konfirmasi Kehadiran</span>
        </div>

        <h2 className="mt-1.5 font-display text-4xl font-medium italic text-maroon sm:text-[42px] text-balance">
          RSVP &amp; Ucapan Doa
        </h2>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Mohon bantu kami mempersiapkan hari bahagia ini dengan mengonfirmasi kehadiran Anda.
        </p>
      </FadeReveal>

      <FadeReveal delay={0.08} className="mt-8">
        <div className="mx-auto max-w-md rounded-2xl border border-ink/10 bg-ivory p-6 text-left shadow-[0_14px_36px_rgba(43,37,32,0.07)] sm:p-7">
          {!isSupabaseConfigured ? (
            <div className="py-4 text-center">
              <AlertCircle className="mx-auto h-7 w-7 text-maroon/80" strokeWidth={1.6} />

              <p className="mt-3 font-display text-2xl italic text-maroon">
                Database RSVP Belum Terhubung
              </p>

              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Periksa variabel{' '}
                <code className="font-semibold text-ink">
                  VITE_SUPABASE_URL
                </code>{' '}
                dan{' '}
                <code className="font-semibold text-ink">
                  VITE_SUPABASE_PUBLISHABLE_KEY
                </code>{' '}
                pada konfigurasi environment.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <span className="block text-xs font-semibold text-ink">
                  Apakah Anda berkenan hadir?
                </span>

                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStatusChange('Hadir')}
                    aria-pressed={status === 'Hadir'}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon ${
                      status === 'Hadir'
                        ? 'border-sage bg-sage text-ivory shadow-sm'
                        : 'border-ink/15 bg-canvas/50 text-ink hover:border-sage/50'
                    }`}
                  >
                    <UserCheck className="h-4 w-4" strokeWidth={1.75} />
                    <span>Hadir</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStatusChange('Tidak Hadir')}
                    aria-pressed={status === 'Tidak Hadir'}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon ${
                      status === 'Tidak Hadir'
                        ? 'border-maroon bg-maroon text-ivory shadow-sm'
                        : 'border-ink/15 bg-canvas/50 text-ink hover:border-maroon/50'
                    }`}
                  >
                    <UserMinus className="h-4 w-4" strokeWidth={1.75} />
                    <span>Berhalangan</span>
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {status === 'Hadir' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center justify-between pt-1">
                      <label htmlFor="guest-stepper" className="text-xs font-semibold text-ink">
                        Jumlah Tamu
                        <span className="ml-1.5 font-normal text-muted">
                          (maks. {MAX_GUESTS})
                        </span>
                      </label>

                      <div
                        id="guest-stepper"
                        className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-canvas/60 p-1"
                      >
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          disabled={guests <= 1}
                          aria-label="Kurangi jumlah tamu"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-ivory text-ink transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-maroon"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>

                        <span className="min-w-[2.2rem] text-center text-sm font-semibold text-ink tabular-nums">
                          {guests}
                        </span>

                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                          disabled={guests >= MAX_GUESTS}
                          aria-label="Tambah jumlah tamu"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-ivory text-ink transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-maroon"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-semibold text-ink">
                  Nama Lengkap
                </label>

                <input
                  id="rsvp-name"
                  type="text"
                  required
                  maxLength={MAX_NAME_LEN}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tuliskan nama Anda"
                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-canvas/45 px-3.5 py-3 text-sm text-ink placeholder:text-muted/65 transition-colors focus:border-maroon focus:bg-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/20"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="rsvp-message" className="text-xs font-semibold text-ink">
                    Ucapan &amp; Doa
                  </label>

                  <span className="text-[11px] text-muted tabular-nums">
                    {message.length}/{MAX_MESSAGE_LEN}
                  </span>
                </div>

                <textarea
                  id="rsvp-message"
                  required
                  rows={3}
                  maxLength={MAX_MESSAGE_LEN}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan doa dan harapan terbaik..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-ink/15 bg-canvas/45 px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-muted/65 transition-colors focus:border-maroon focus:bg-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/20"
                />
              </div>

              {formError && (
                <div role="alert" className="flex items-start gap-2 text-xs font-medium text-maroon">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span>{formError}</span>
                </div>
              )}

              <AnimatePresence>
                {submittedSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2 text-xs font-medium text-sage-dark"
                  >
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.1} />
                    <span>
                      Terima kasih, konfirmasi dan doa Anda telah tersimpan.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory shadow-[0_8px_20px_rgba(115,169,209,0.22)] transition-all duration-200 hover:bg-maroon-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" strokeWidth={1.8} />
                    <span>Kirim RSVP</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </FadeReveal>

      <FadeReveal delay={0.14} className="mx-auto mt-10 max-w-md text-left">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/12 pb-3.5">
          <div>
            <h3 className="font-display text-3xl font-medium italic leading-none text-ink">
              Daftar Ucapan
            </h3>

            <p className="mt-1.5 text-xs text-muted tabular-nums">
              {stats.total} ucapan
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="text-sage-dark font-medium">
                {stats.attending} hadir
              </span>
              {stats.totalGuests > 0 && ` (${stats.totalGuests} tamu)`}
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span>{stats.absent} berhalangan</span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter ucapan tamu"
            className="inline-flex items-center gap-0.5 rounded-lg bg-canvas-deep/80 p-1"
          >
            {(
              [
                { id: 'semua', label: 'Semua' },
                { id: 'Hadir', label: 'Hadir' },
                { id: 'Tidak Hadir', label: 'Absen' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[32px] cursor-pointer rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-maroon ${
                  filter === tab.id
                    ? 'bg-ivory text-maroon shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-scroll mt-2 max-h-[380px] overflow-y-auto pr-1">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-maroon" strokeWidth={1.8} />
              <span>Memuat ucapan tamu...</span>
            </div>
          ) : filteredEntries.length === 0 ? (
            <div className="py-12 text-center">
              <Heart className="mx-auto h-5 w-5 text-maroon/45" strokeWidth={1.6} />

              <p className="mt-2 font-display text-xl italic text-ink/80">
                {entries.length === 0
                  ? 'Jadilah yang pertama menuliskan doa'
                  : 'Belum ada ucapan pada kategori ini'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              <AnimatePresence initial={false}>
                {filteredEntries.map((item) => (
                  <motion.li
                    key={item.id}
                    layout="position"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-3 py-4"
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${
                        item.status === 'Hadir'
                          ? 'bg-sage/15 text-sage-dark'
                          : 'bg-maroon/12 text-maroon'
                      }`}
                      aria-hidden="true"
                    >
                      {getInitials(item.name)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.name}
                        </p>

                        <span className="inline-flex items-center gap-1 text-[11px] text-muted tabular-nums">
                          <Clock className="h-3 w-3 opacity-70" strokeWidth={1.6} />
                          {formatRelativeTime(item.createdAtMs)}
                        </span>
                      </div>

                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                        {item.status === 'Hadir' ? (
                          <span className="inline-flex items-center gap-1 font-medium text-sage-dark">
                            <Check className="h-3 w-3" strokeWidth={2.2} />
                            Hadir
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-medium text-maroon/85">
                            <Heart className="h-3 w-3" strokeWidth={1.9} />
                            Doa dari jauh
                          </span>
                        )}

                        {item.status === 'Hadir' && item.guests > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {item.guests} tamu
                            </span>
                          </>
                        )}
                      </p>

                      <p className="mt-2 break-words text-sm leading-relaxed text-ink/90">
                        “{item.message}”
                      </p>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </FadeReveal>
    </section>
  );
}
