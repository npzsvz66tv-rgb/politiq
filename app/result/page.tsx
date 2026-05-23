"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { calcFinalStats, getLevel, type RoundResult, type Difficulty } from "@/lib/game";
import { PARTIES } from "@/lib/questions";

function ResultInner() {
  const params  = useSearchParams();
  const router  = useRouter();
  const score   = parseInt(params.get("score") ?? "0");
  const mode    = (params.get("mode") ?? "medium") as Difficulty;

  const [results, setResults]     = useState<RoundResult[]>([]);
  const [nickname, setNickname]   = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("dl_results");
      if (raw) setResults(JSON.parse(raw));
    } catch {}
  }, []);

  const stats = results.length > 0 ? calcFinalStats(results) : null;
  const correct = stats?.correctCount ?? 0;
  const total   = stats?.totalCount   ?? results.length;
  const pct     = total > 0 ? Math.round((correct / total) * 100) : 0;
  const { level, levelEmoji } = getLevel(score);

  const emoji   = pct === 100 ? "🏆" : pct >= 80 ? "⭐" : pct >= 60 ? "📖" : "🌱";
  const message = pct === 100 ? "Perfekt! Kein einziger Fehler!" :
                  pct >= 80   ? "Sehr gut! Starkes Wissen." :
                  pct >= 60   ? "Gut gemacht! Ein paar Überraschungen?" :
                  pct >= 40   ? "Nicht schlecht – beim nächsten Mal mehr!" :
                                "Viel gelernt heute!";

  const modeLabels: Record<string, string> = { easy: "Einsteiger", medium: "Fortgeschritten", hard: "Experte" };

  const shareText = `Ich habe beim PolitIQ-Quiz von NextJen ${correct}/${total} Fragen richtig beantwortet (${score} Punkte, Level: ${level})! 🗳️ Teste dein Wissen: politiq.nextjen.de`;

  async function handleShare() {
    if (navigator.share) {
      await navigator.share({ title: "Demokratie Leben Quiz", text: shareText });
    } else {
      await navigator.clipboard.writeText(shareText);
      alert("Ergebnis in die Zwischenablage kopiert!");
    }
  }

  async function handleSubmit() {
    if (!nickname.trim()) return;
    const { submitScore } = await import("@/lib/supabase");
    await submitScore({ nickname: nickname.trim(), score, correct, total, difficulty: mode });
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col safe-top safe-bottom">
      <div className="w-full max-w-md mx-auto px-4 pt-8 pb-8 page-enter">

        {/* Hero result */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">{emoji}</div>
          <div className="text-5xl font-bold text-[#0F2044] leading-none mb-1">{score}</div>
          <div className="text-sm text-slate-500 mb-3">Punkte · {modeLabels[mode]}</div>
          <div className="inline-flex items-center gap-1.5 bg-[#EDF2FA] text-[#1A3A6B] text-sm font-semibold px-4 py-1.5 rounded-full border border-blue-200">
            {levelEmoji} {level}
          </div>
          <p className="text-base font-medium text-[#0F2044] mt-4">{message}</p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {[
            { val: `${correct}/${total}`, label: "Richtig" },
            { val: stats?.bestStreak ?? 0, label: "Beste Serie" },
            { val: `${stats?.avgTime ?? 0}s`,  label: "Ø Zeit" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-100 p-3 text-center">
              <div className="text-xl font-bold text-[#0F2044]">{s.val}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Answer breakdown */}
        {results.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-5">
            <button
              onClick={() => setShowDetails(d => !d)}
              className="w-full flex items-center justify-between text-sm font-semibold text-[#0F2044]"
            >
              <span>Antworten im Detail</span>
              <span className="text-slate-400">{showDetails ? "▲" : "▼"}</span>
            </button>
            {showDetails && (
              <div className="mt-3 flex flex-col gap-2">
                {results.map((r, i) => (
                  <div key={i} className={`rounded-xl p-3 text-xs ${r.correct ? "bg-green-50 border border-green-100" : "bg-red-50 border border-red-100"}`}>
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 shrink-0">{r.correct ? "✓" : "✗"}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-700 leading-snug line-clamp-2">„{r.question.text}"</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="inline-flex items-center gap-1">
                            <span className="party-dot w-2.5 h-2.5" style={{ background: PARTIES[r.question.party].color }} />
                            <span className="font-semibold text-[#0F2044]">{PARTIES[r.question.party].name}</span>
                          </span>
                          {r.correct && <span className="ml-auto text-green-700 font-semibold">+{r.points} Pkt</span>}
                          {!r.correct && r.chosen && (
                            <span className="ml-auto text-red-500">Du: {PARTIES[r.chosen].name}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Submit to leaderboard */}
        {!submitted ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4">
            <p className="text-sm font-semibold text-amber-800 mb-2">In die Rangliste eintragen?</p>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={20}
                placeholder="Dein Spitzname"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                className="flex-1 rounded-xl border border-amber-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500"
              />
              <button
                onClick={handleSubmit}
                disabled={!nickname.trim()}
                className="px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-semibold disabled:opacity-40"
              >
                Eintragen
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4 text-sm text-green-800 text-center font-semibold">
            ✓ Eingetragen! Schau in die Rangliste.
          </div>
        )}

        {/* CTA buttons */}
        <div className="flex flex-col gap-3">
          <button onClick={handleShare}
            className="w-full py-3.5 bg-white border border-slate-200 text-[#0F2044] rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
            📤 Ergebnis teilen
          </button>
          <button onClick={() => router.push(`/game?mode=${mode}`)}
            className="w-full py-4 bg-[#1A3A6B] text-white rounded-2xl font-semibold text-base active:scale-[0.98] transition-transform">
            Nochmal spielen
          </button>
          <button onClick={() => router.push("/")}
            className="w-full py-3 text-slate-400 text-sm">
            ← Zurück zur Startseite
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F6FB]" />}>
      <ResultInner />
    </Suspense>
  );
}
