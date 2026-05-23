"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getDailyQuestion, getOptions, DAILY_DONE_KEY, calcPoints } from "@/lib/game";
import { PARTIES, type Party } from "@/lib/questions";

export default function DailyPage() {
  const router   = useRouter();
  const question = getDailyQuestion();
  const options  = getOptions(question, Object.keys(PARTIES) as Party[]);

  const [phase, setPhase]   = useState<"playing" | "done">("playing");
  const [chosen, setChosen] = useState<Party | null>(null);
  const [alreadyDone, setAlreadyDone] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(DAILY_DONE_KEY) === new Date().toDateString()) {
      setAlreadyDone(true);
      setPhase("done");
    }
  }, []);

  function handleAnswer(p: Party) {
    if (phase !== "playing") return;
    setChosen(p);
    setPhase("done");
    localStorage.setItem(DAILY_DONE_KEY, new Date().toDateString());
  }

  const correct = chosen === question.party;
  const pts     = chosen ? calcPoints(correct, 5, 25, 0) : 0;

  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col safe-top safe-bottom">
      <div className="w-full max-w-md mx-auto px-4 pt-6 pb-8 page-enter">

        <button onClick={() => router.push("/")} className="text-slate-400 mb-6 flex items-center gap-1 text-sm">
          ← Startseite
        </button>

        <div className="flex items-center gap-2 mb-5">
          <span className="text-2xl">⚡</span>
          <div>
            <h1 className="font-display text-xl font-bold text-[#0F2044]">PolitIQ – Tages-Challenge</h1>
            <p className="text-xs text-slate-400">{new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}</p>
          </div>
        </div>

        {alreadyDone && phase === "done" && !chosen && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-4 text-sm text-green-800 font-medium">
            ✓ Du hast die heutige Challenge bereits gemeistert!
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 rounded-full px-2 py-0.5 mb-3 inline-block">
            {question.category}
          </span>
          <blockquote className="font-display text-[17px] leading-relaxed text-[#0F2044]">
            „{question.text}"
          </blockquote>

          {phase === "done" && chosen && (
            <div className={`mt-4 rounded-xl p-3 text-sm leading-relaxed ${correct ? "bg-green-50 border border-green-200 text-green-900" : "bg-red-50 border border-red-200 text-red-900"}`}>
              <div className="font-semibold mb-1">
                {correct ? `✓ Richtig! +${pts} Punkte` : `✗ Es war: ${PARTIES[question.party].name}`}
              </div>
              <p className="text-[13px] opacity-80">{question.explanation}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-5">
          {options.map(pKey => {
            const p = PARTIES[pKey];
            let cls = "opt-btn bg-white border-2 border-slate-200 rounded-2xl p-3 flex flex-col items-center gap-2";
            if (phase === "done") {
              if (pKey === question.party) cls += " reveal";
              else if (pKey === chosen)    cls += " wrong";
            }
            return (
              <button
                key={pKey}
                disabled={phase === "done"}
                onClick={() => handleAnswer(pKey)}
                className={cls}
              >
                <span className="w-7 h-7 rounded-full block" style={{ background: p.color }} />
                <span className="text-sm font-semibold text-[#0F2044]">{p.name}</span>
              </button>
            );
          })}
        </div>

        {phase === "done" && (
          <button onClick={() => router.push("/game?mode=medium")}
            className="w-full py-4 bg-[#1A3A6B] text-white rounded-2xl font-semibold text-base">
            Vollständiges Quiz spielen →
          </button>
        )}
      </div>
    </div>
  );
}
