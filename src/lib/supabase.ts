import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Missing env vars must not crash the whole site at build time — only the
// contact form needs this client, so it degrades to null instead.
export const supabase = url && key ? createClient(url, key) : null;
