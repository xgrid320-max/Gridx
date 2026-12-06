import "server-only";
import { createClient } from "@supabase/supabase-js";

// Secret-key client — bypasses RLS. Import only from server actions / route
// handlers, never from a client component.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
  { auth: { persistSession: false } }
);
