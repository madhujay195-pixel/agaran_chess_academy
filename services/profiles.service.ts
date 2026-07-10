import type { Profile, ProfileStats } from "@/lib/types";
import { handleSupabaseError, type Supabase } from "@/services/errors";

export async function getProfileById(
  supabase: Supabase,
  userId: string,
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}

export async function getProfileStats(
  supabase: Supabase,
  userId: string,
): Promise<ProfileStats> {
  const profile = await getProfileById(supabase, userId);

  if (!profile) {
    handleSupabaseError({ message: "Profile not found", code: "NOT_FOUND" });
  }

  const today = new Date().toISOString().slice(0, 10);

  const { data: xpLogs, error: xpError } = await supabase
    .from("xp_logs")
    .select("xp_amount")
    .eq("user_id", userId)
    .gte("logged_at", `${today}T00:00:00`)
    .lte("logged_at", `${today}T23:59:59`);

  if (xpError) {
    handleSupabaseError(xpError);
  }

  const todayXp = xpLogs?.reduce((sum, log) => sum + log.xp_amount, 0) ?? 0;

  return {
    todayXp,
    xpGoal: profile.xp_goal,
    currentStreak: profile.current_streak,
    puzzleRating: profile.puzzle_rating,
  };
}

export async function updateProfile(
  supabase: Supabase,
  userId: string,
  updates: Partial<Pick<Profile, "display_name" | "avatar_url" | "xp_goal">>,
): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}
