import type { MissionCompletion, WeeklyXpPoint } from "@/lib/types";
import { handleSupabaseError, type Supabase } from "@/services/errors";

export async function getDailyMissions(
  supabase: Supabase,
  userId: string,
  missionDate: string,
): Promise<MissionCompletion[]> {
  const { data, error } = await supabase
    .from("mission_completions")
    .select("*")
    .eq("user_id", userId)
    .eq("mission_date", missionDate)
    .order("mission_key", { ascending: true });

  if (error) {
    handleSupabaseError(error);
  }

  return data ?? [];
}

export async function updateMissionProgress(
  supabase: Supabase,
  missionId: string,
  completedCount: number,
  isComplete: boolean,
): Promise<MissionCompletion> {
  const { data, error } = await supabase
    .from("mission_completions")
    .update({
      completed_count: completedCount,
      is_complete: isComplete,
      updated_at: new Date().toISOString(),
    })
    .eq("id", missionId)
    .select()
    .single();

  if (error) {
    handleSupabaseError(error);
  }

  return data;
}

export async function getWeeklyXp(
  supabase: Supabase,
  userId: string,
  startDate: string,
  endDate: string,
): Promise<WeeklyXpPoint[]> {
  const { data, error } = await supabase
    .from("xp_logs")
    .select("xp_amount, logged_at")
    .eq("user_id", userId)
    .gte("logged_at", startDate)
    .lte("logged_at", endDate)
    .order("logged_at", { ascending: true });

  if (error) {
    handleSupabaseError(error);
  }

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const xpByDay = new Map<string, number>();

  for (const log of data ?? []) {
    const day = dayLabels[new Date(log.logged_at).getDay()];
    xpByDay.set(day, (xpByDay.get(day) ?? 0) + log.xp_amount);
  }

  return dayLabels.slice(1).concat(dayLabels[0]).map((day) => ({
    day,
    xp: xpByDay.get(day) ?? 0,
  }));
}
