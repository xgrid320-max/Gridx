import "server-only";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

/**
 * Bypasses RLS with the service-role secret key — only ever imported from
 * server actions / route handlers (the "server-only" import above makes
 * bundling this into any client component a build error). Used exclusively
 * by the password-gated /admin dashboard to write projects/products; every
 * public-facing read still goes through the anon client in client.ts.
 */
export const supabaseAdmin =
  url && secretKey ? createClient(url, secretKey, { auth: { persistSession: false } }) : null;
