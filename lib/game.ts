import { QUESTIONS, PARTIES, type Question, type Party } from "./questions";

export type Difficulty = "easy" | "medium" | "hard";

export interface GameConfig {
  mode: Difficulty;
  questionCount: number;
  timePerQuestion: number;
  parties: Party[];
}

export const GAME_CONFIGS: Record<Difficulty, GameConfig> = {
  easy:   { mode: "easy",   questionCount: 10, timePerQuestion: 25, parties: ["SPD","CDU","GRU","FDP","AFD"] },
  medium: { mode: "medium", questionCount: 10, timePerQuestion: 20, parties: ["SPD","CDU","GRU","FDP","AFD","LNK","BSW"] },
  hard:   { mode: "hard",   questionCount: 10, timePerQuestion: 12, parties: ["SPD","CDU","GRU","FDP","AFD","LNK","BSW"] },
};

export interface RoundResult {
  question: Question;
  chosen: Party | null;
  correct: boolean;
  timeUsed: number;
  points: number;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickQuestions(config: GameConfig): Question[] {
  const pool = config.mode === "easy"
    ? QUESTIONS.filter(q => q.difficulty === "easy" && config.parties.includes(q.party))
    : QUESTIONS.filter(q => config.parties.includes(q.party));
  return shuffle(pool).slice(0, config.questionCount);
}

export function getOptions(question: Question, allParties: Party[]): Party[] {
  const pool = allParties.filter(p => p !== question.party);
  const wrong = shuffle(pool).slice(0, Math.min(3, pool.length));
  return shuffle([question.party, ...wrong]);
}

export function calcPoints(
  correct: boolean,
  timeUsed: number,
  timeLimit: number,
  streak: number
): number {
  if (!correct) return 0;
  const base = 100;
  const speedBonus = Math.max(0, Math.round((timeLimit - timeUsed) / timeLimit * 60));
  const streakBonus = streak >= 5 ? 80 : streak >= 3 ? 40 : 0;
  return base + speedBonus + streakBonus;
}

export interface FinalStats {
  score: number;
  correctCount: number;
  totalCount: number;
  bestStreak: number;
  avgTime: number;
  level: string;
  levelEmoji: string;
  pct: number;
}

export function calcFinalStats(results: RoundResult[]): FinalStats {
  const score = results.reduce((s, r) => s + r.points, 0);
  const correctCount = results.filter(r => r.correct).length;
  const totalCount = results.length;
  const avgTime = totalCount ? Math.round(results.reduce((s, r) => s + r.timeUsed, 0) / totalCount) : 0;
  const pct = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;

  let streak = 0, best = 0;
  for (const r of results) {
    if (r.correct) { streak++; best = Math.max(best, streak); } else streak = 0;
  }

  const { level, levelEmoji } = getLevel(score);
  return { score, correctCount, totalCount, bestStreak: best, avgTime, level, levelEmoji, pct };
}

export function getLevel(score: number): { level: string; levelEmoji: string } {
  if (score >= 900) return { level: "Verfassungskenner",  levelEmoji: "🏛️" };
  if (score >= 650) return { level: "Demokratieprofi",    levelEmoji: "⭐" };
  if (score >= 350) return { level: "Wahlbürger",         levelEmoji: "📖" };
  return                   { level: "Einsteiger",          levelEmoji: "🌱" };
}

export const DAILY_SEED_KEY = "dl_daily_seed";
export const DAILY_DONE_KEY = "dl_daily_done";
export const HIGHSCORE_KEY  = "dl_highscores";

export function getTodaySeed(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function getDailyQuestion(): Question {
  const seed = getTodaySeed();
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffffffff;
  return QUESTIONS[Math.abs(hash) % QUESTIONS.length];
}

export function saveHighscore(difficulty: Difficulty, score: number, correct: number, total: number) {
  try {
    const raw = localStorage.getItem(HIGHSCORE_KEY);
    const data = raw ? JSON.parse(raw) : {};
    if (!data[difficulty] || score > data[difficulty].score) {
      data[difficulty] = { score, correct, total, date: new Date().toISOString() };
      localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(data));
    }
  } catch {}
}

export function loadHighscores() {
  try {
    const raw = localStorage.getItem(HIGHSCORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function partyColor(party: Party): string {
  return PARTIES[party]?.color ?? "#888";
}
