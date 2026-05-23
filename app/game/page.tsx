"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, Suspense } from "react";
import {
  GAME_CONFIGS, calcPoints, calcFinalStats, pickQuestions,
  getOptions, saveHighscore, shuffle,
  type RoundResult, type Difficulty,
} from "@/lib/game";
import { PARTIES, type Party } from "@/lib/questions";

function GameInner() {
  const params     = useSearchParams();
  const router     = useRouter();
  const mode       = (params.get("mode") ?? "medium") as Difficulty;
  const config     = GAME_CONFIGS[mode] ?? GAME_CONFIGS.medium;

  const [phase, setPhase]       = useState<"ready" | "playing" | "feedback" | "done">("ready");
  const [questions]             = useState(() => pickQuestions(config));
  const [qIndex, setQIndex]     = useState(0);
  const [options, setOptions]   = useState<Party[]>([]);
  const [chosen, setChosen]     = useState<Party | null>(null);
  const [timeLeft, setTimeLeft] = useState(config.timePerQuestion);
  const [streak, setStreak]     = useState(0);
  const [results, setResults]   = useState<RoundResult[]>([]);
  const [score, setScore]       = useState(0);
  const [streakPop, setStreakPop] = useState(false);

  const timerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef   = useRef(Date.now());

  const question = questions[qIndex];

  // Build options when question changes
  useEffect(() => {
    if (!question) return;
    setOptions(getOptions(question, config.parties as Party[]));
    setChosen(null);
    setTimeLeft(config.timePerQuestion);
    startRef.current = Date.now();
    setPhase("playing");
  }, [qIndex, question, config]);

  // Timer
  useEffect(() => {
    if (phase !== "playing") return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { handleAnswer(null); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current!);
  }, [phase, qIndex]); // eslint-disable-line

  const handleAnswer = useCallback((party: Party | null) => {
    if (phase !== "playing") return;
    clearInterval(timerRef.current!);
    const timeUsed = Math.round((Date.now() - startRef.current) / 1000);
    const correct  = party === question.party;
    const newStreak = correct ? streak + 1 : 0;
    const pts = calcPoints(correct, timeUsed, config.timePerQuestion, newStreak);
    const result: RoundResult = { question, chosen: party, correct, timeUsed, points: pts };

    setChosen(party);
    setStreak(newStreak);
    setScore(s => s + pts);
    setResults(r => [...r, result]);
    setPhase("feedback");
    if (newStreak > 0 && newStreak % 3 === 0) {
      setStreakPop(true);
      setTimeout(() => setStreakPop(false), 500);
    }
  }, [phase, question, streak, config.timePerQuestion]); // eslint-disable-line

  const handleNext = useCallback(() => {
    const next = qIndex + 1;
    if (next >= questions.length) {
      const stats = calcFinalStats([...results, ...[]]);
      saveHighscore(mode, score, results.filter(r=>r.correct).length, questions.length);
      router.push(`/result?score=${score}&mode=${mode}`);
      // Pass full results via sessionStorage
      sessionStorage.setItem("dl_results", JSON.stringify([...results]));
      return;
    }
    setQIndex(next);
  }, [qIndex, questions.length, results, score, mode, router]);

  if (!question) return null;

  const progress = (qIndex / questions.length) * 100;
  const timerPct = (timeLeft / config.timePerQuestion) * 100;
  const timerColor = timerPct > 50 ? "#3a7d23" : timerPct > 25 ? "#E8A000" : "#E24B4A";
  const correctCount = results.filter(r => r.correct).length;

  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col safe-top safe-bottom">
      <div className="w-full max-w-md mx-auto flex flex-col flex-1 px-4 pt-4 pb-6">

        {/* Top bar */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => router.push("/")} className="text-slate-400 text-lg leading-none p-1">✕</button>
          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#1A3A6B] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs text-slate-500 font-medium shrink-0">{qIndex + 1}/{questions.length}</span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { val: score,  label: "Punkte" },
            { val: timeLeft, label: "Sekunden", color: timerColor },
            { val: `${correctCount}/${qIndex + (phase === "feedback" ? 1 : 0)}`, label: "Richtig" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-2.5 text-center border border-slate-100">
              <div className="text-xl font-bold leading-none" style={{ color: s.color ?? "#0F2044" }}>{s.val}</div>
              <div className="text-[10px] text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Streak */}
        {streak >= 3 && (
          <div className={`flex items-center gap-1.5 justify-center mb-3 text-sm font-semibold text-amber-700 ${streakPop ? "streak-pop" : ""}`}>
            <span>🔥</span><span>{streak}er Serie! +Bonus</span>
          </div>
        )}

        {/* Question card */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 rounded-full px-2 py-0.5">
              {question.category}
            </span>
            {question.difficulty === "hard" && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-red-400 bg-red-50 rounded-full px-2 py-0.5">schwer</span>
            )}
          </div>

          <blockquote className="font-display text-[17px] leading-relaxed text-[#0F2044] flex-1">
            „{question.text}"
          </blockquote>

          {/* Feedback */}
          {phase === "feedback" && (
            <div className={`mt-4 rounded-xl p-3 text-sm leading-relaxed animate-fade-in ${chosen === question.party ? "bg-green-50 border border-green-200 text-green-900" : "bg-red-50 border border-red-200 text-red-900"}`}>
              <div className="font-semibold mb-1 flex items-center gap-1.5">
                {chosen === question.party ? "✓ Richtig!" : `✗ Es war ${PARTIES[question.party].name}`}
                {results[results.length - 1]?.points > 0 && (
                  <span className="ml-auto text-xs font-bold text-green-700">+{results[results.length - 1].points} Pkt</span>
                )}
              </div>
              <p className="text-[13px] opacity-80">{question.explanation}</p>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {options.map(pKey => {
            const p = PARTIES[pKey];
            let cls = "opt-btn bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-2 text-center";
            if (phase === "feedback") {
              if (pKey === question.party)  cls += " reveal";
              else if (pKey === chosen)     cls += " wrong";
            }
            return (
              <button
                key={pKey}
                disabled={phase === "feedback"}
                onClick={() => handleAnswer(pKey)}
                className={cls}
                aria-label={`Antwort: ${p.name}`}
              >
                <span className="w-7 h-7 rounded-full block" style={{ background: p.color }} />
                <span className="text-sm font-semibold text-[#0F2044] leading-tight">{p.name}</span>
              </button>
            );
          })}
        </div>

        {phase === "feedback" && (
          <button
            onClick={handleNext}
            className="w-full py-4 bg-[#1A3A6B] text-white rounded-2xl font-semibold text-base active:scale-[0.98] transition-transform"
          >
            {qIndex + 1 >= questions.length ? "Ergebnis sehen 🎉" : "Weiter →"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function GamePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F6FB] flex items-center justify-center text-slate-400">Laden…</div>}>
      <GameInner />
    </Suspense>
  );
}
