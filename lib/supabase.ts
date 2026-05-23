import { createClient } from "@supabase/supabase-js";

const url  = process.env.NEXT_PUBLIC_SUPABASE_URL  ?? "";
const key  = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = url && key ? createClient(url, key) : null;

export interface LeaderboardEntry {
  id?: number;
  nickname: string;
  score: number;
  correct: number;
  total: number;
  difficulty: string;
  created_at?: string;
}

export async function submitScore(entry: Omit<LeaderboardEntry, "id" | "created_at">) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("leaderboard").insert([entry]).select().single();
  if (error) console.error(error);
  return data;
}

export async function fetchLeaderboard(difficulty = "medium", limit = 20): Promise<LeaderboardEntry[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("leaderboard")
    .select("*")
    .eq("difficulty", difficulty)
    .order("score", { ascending: false })
    .limit(limit);
  if (error) { console.error(error); return []; }
  return data ?? [];
}
