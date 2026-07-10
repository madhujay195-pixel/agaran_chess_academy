import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/types/database";
import { requirePublicSupabaseEnv } from "@/lib/supabase/env";

/**
 * Server Supabase client for Server Components, Server Actions, and Route Handlers.
 * Reads and writes auth cookies to keep sessions in sync when auth is enabled.
 */
export async function createClient() {
  const { url, anonKey } = requirePublicSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component without mutable cookies — safe to ignore.
        }
      },
    },
  });
}
