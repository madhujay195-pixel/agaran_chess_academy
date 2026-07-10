import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";
import { requireServerSupabaseEnv } from "@/lib/supabase/env";

/**
 * Admin Supabase client using the service role key.
 * Bypasses Row Level Security — use only in trusted server-side code.
 */
export function createAdminClient() {
  const { url, serviceRoleKey } = requireServerSupabaseEnv();

  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
