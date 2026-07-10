import type { User, Session } from "@supabase/supabase-js";

/**
 * Auth types prepared for future authentication integration.
 * Server-side code should validate users via supabase.auth.getUser().
 */
export type AuthUser = User;
export type AuthSession = Session;

export type AuthenticatedContext = {
  user: AuthUser;
  session: AuthSession;
};

export type AuthRouteConfig = {
  /** Routes that require authentication once auth is enabled. */
  protectedRoutes: string[];
  /** Routes only accessible to unauthenticated users (e.g. login). */
  authRoutes: string[];
};

export const authRouteConfig: AuthRouteConfig = {
  protectedRoutes: ["/dashboard"],
  authRoutes: ["/login", "/signup"],
};
