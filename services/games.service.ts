import type { Game } from "@/lib/types";
import { handleSupabaseError, type Supabase } from "@/services/errors";

export async function getLatestGames(
  supabase: Supabase,
  userId: string,
  limit = 10,
): Promise<Game[]> {
  const { data, error } = await supabase
    .from("games")
    .select("*")
    .eq("user_id", userId)
    .order("played_at", { ascending: false })
    .limit(limit);

  if (error) {
    handleSupabaseError(error);
  }

  return data ?? [];
}

export async function getGameById(
  supabase: Supabase,
  gameId: string,
): Promise<Game | null> {
  const { data, error } = await supabase
    .from("games")
    .select("*")
    .eq("id", gameId)
    .maybeSingle();

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}
