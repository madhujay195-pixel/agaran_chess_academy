/**
 * Supabase database types for Agaran Chess Academy.
 *
 * Regenerate after schema changes:
 *   npx supabase gen types typescript --project-id <project-id> > lib/types/database.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          puzzle_rating: number;
          current_streak: number;
          xp_goal: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          puzzle_rating?: number;
          current_streak?: number;
          xp_goal?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          avatar_url?: string | null;
          puzzle_rating?: number;
          current_streak?: number;
          xp_goal?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      games: {
        Row: {
          id: string;
          user_id: string;
          opponent: string;
          result: Database["public"]["Enums"]["game_result"];
          time_control: string;
          rating_change: number;
          played_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          opponent: string;
          result: Database["public"]["Enums"]["game_result"];
          time_control: string;
          rating_change?: number;
          played_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          opponent?: string;
          result?: Database["public"]["Enums"]["game_result"];
          time_control?: string;
          rating_change?: number;
          played_at?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "games_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      mission_completions: {
        Row: {
          id: string;
          user_id: string;
          mission_key: Database["public"]["Enums"]["mission_key"];
          completed_count: number;
          total_count: number;
          is_complete: boolean;
          mission_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          mission_key: Database["public"]["Enums"]["mission_key"];
          completed_count?: number;
          total_count: number;
          is_complete?: boolean;
          mission_date: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          mission_key?: Database["public"]["Enums"]["mission_key"];
          completed_count?: number;
          total_count?: number;
          is_complete?: boolean;
          mission_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "mission_completions_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      xp_logs: {
        Row: {
          id: string;
          user_id: string;
          xp_amount: number;
          logged_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          xp_amount: number;
          logged_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          xp_amount?: number;
          logged_at?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "xp_logs_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      achievements: {
        Row: {
          id: string;
          user_id: string;
          achievement_key: string;
          earned_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          achievement_key: string;
          earned_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          achievement_key?: string;
          earned_at?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "achievements_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      game_result: "win" | "loss" | "draw";
      mission_key:
        | "woodpecker"
        | "rapid"
        | "analyse"
        | "blindfold"
        | "reasoning"
        | "physical";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];

export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T];
