import type { Enums, Tables } from "@/lib/types/database";

export type Profile = Tables<"profiles">;
export type Game = Tables<"games">;
export type MissionCompletion = Tables<"mission_completions">;
export type XpLog = Tables<"xp_logs">;
export type Achievement = Tables<"achievements">;

export type GameResult = Enums<"game_result">;
export type MissionKey = Enums<"mission_key">;

export type ProfileStats = {
  todayXp: number;
  xpGoal: number;
  currentStreak: number;
  puzzleRating: number;
};

export type WeeklyXpPoint = {
  day: string;
  xp: number;
};

export type { Database, Tables, TablesInsert, TablesUpdate, Enums } from "@/lib/types/database";
export type { AuthUser, AuthSession, AuthenticatedContext } from "@/lib/types/auth";
