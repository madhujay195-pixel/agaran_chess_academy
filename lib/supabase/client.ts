import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/types/database";
import { requirePublicSupabaseEnv } from "@/lib/supabase/env";

/**
 * Browser Supabase client for Client Components.
 * Uses the public anon key — safe for client-side usage.
 */
export function createClient() {
  const { url, anonKey } = requirePublicSupabaseEnv();

  return createBrowserClient<Database>(url, anonKey);
}
