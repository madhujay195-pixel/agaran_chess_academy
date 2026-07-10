/**
 * Supabase environment configuration.
 *
 * Public variables are safe to expose in the browser.
 * Service role key must only be used in server-side code.
 */

const PUBLIC_ENV_KEYS = {
  url: "NEXT_PUBLIC_SUPABASE_URL",
  anonKey: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
} as const;

const SERVER_ENV_KEYS = {
  serviceRoleKey: "SUPABASE_SERVICE_ROLE_KEY",
} as const;

export type PublicSupabaseEnv = {
  url: string;
  anonKey: string;
};

export type ServerSupabaseEnv = PublicSupabaseEnv & {
  serviceRoleKey: string;
};

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export function getPublicSupabaseEnv(): PublicSupabaseEnv | null {
  const url = readEnv(PUBLIC_ENV_KEYS.url);
  const anonKey = readEnv(PUBLIC_ENV_KEYS.anonKey);

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function requirePublicSupabaseEnv(): PublicSupabaseEnv {
  const env = getPublicSupabaseEnv();

  if (!env) {
    throw new Error(
      `Missing Supabase environment variables. Set ${PUBLIC_ENV_KEYS.url} and ${PUBLIC_ENV_KEYS.anonKey}.`,
    );
  }

  return env;
}

export function getServerSupabaseEnv(): ServerSupabaseEnv | null {
  const publicEnv = getPublicSupabaseEnv();
  const serviceRoleKey = readEnv(SERVER_ENV_KEYS.serviceRoleKey);

  if (!publicEnv || !serviceRoleKey) {
    return null;
  }

  return {
    ...publicEnv,
    serviceRoleKey,
  };
}

export function requireServerSupabaseEnv(): ServerSupabaseEnv {
  const env = getServerSupabaseEnv();

  if (!env) {
    throw new Error(
      `Missing Supabase server environment variables. Set ${PUBLIC_ENV_KEYS.url}, ${PUBLIC_ENV_KEYS.anonKey}, and ${SERVER_ENV_KEYS.serviceRoleKey}.`,
    );
  }

  return env;
}

export const supabaseEnvKeys = {
  ...PUBLIC_ENV_KEYS,
  ...SERVER_ENV_KEYS,
} as const;
