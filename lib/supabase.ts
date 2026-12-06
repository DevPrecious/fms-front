import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn(
    "Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
  );
}

/** Public, read-only client (plus form inserts). The site has no logins. */
export const supabase = createClient(
  url || "http://localhost:54321",
  anonKey || "missing-anon-key",
  { auth: { persistSession: false, autoRefreshToken: false } },
);
