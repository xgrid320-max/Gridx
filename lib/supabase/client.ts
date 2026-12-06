import { createClient } from "@supabase/supabase-js";

// Public, read-only (RLS-restricted) client — safe to use in server components
// for reads, and the only one ever bundled for the browser.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
