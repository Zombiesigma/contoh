
import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_PUBLIC_SUPABASE_URL?.trim() || '';

const supabaseKey =
  import.meta.env.VITE_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseKey
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            signal: init?.signal,
          }),
      },
    })
  : null;
