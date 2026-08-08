import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseApiKey = import.meta.env.VITE_SUPABASE_API_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseApiKey &&
    !supabaseUrl.includes("YOUR_PROJECT") &&
    !supabaseApiKey.includes("PASTE_API_KEY_HERE"),
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseApiKey)
  : null;
