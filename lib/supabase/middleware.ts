import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/lib/types/database";
import { getPublicSupabaseEnv } from "@/lib/supabase/env";

/**
 * Refreshes the Supabase auth session and syncs cookies on each request.
 * Prepared for future authentication — no route protection is applied yet.
 */
export async function updateSession(request: NextRequest) {
  const env = getPublicSupabaseEnv();

  if (!env) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient<Database>(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        supabaseResponse = NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  // Validates the JWT and refreshes the session if needed.
  // Use supabase.auth.getUser() — not getSession() — when implementing auth guards.
  await supabase.auth.getUser();

  return supabaseResponse;
}
