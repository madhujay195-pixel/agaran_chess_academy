import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";

export type Supabase = SupabaseClient<Database>;

export class ServiceError extends Error {
  readonly code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "ServiceError";
    this.code = code;
  }
}

export function handleSupabaseError(error: {
  message: string;
  code?: string;
}): never {
  throw new ServiceError(error.message, error.code);
}
