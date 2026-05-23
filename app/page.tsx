"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { loadHighscores, getLevel, getDailyQuestion, DAILY_DONE_KEY } from "@/lib/game";
import { PARTIES } from "@/lib/questions";

export default function Home() {
  const [highscores, setHighscores] = useState<Record<string, { score: number; correct: number; total: number }>>({});
  const [dailyDone, setDailyDone] = useState(false);
  const daily = getDailyQuestion();

  useEffect(() => {
    setHighscores(loadHighscores());
    setDailyDone(localStorage.getItem(DAILY_DONE_KEY) === new Date().toDateString());
  }, []);

  const modes = [
    { key: "easy",   label: "Einsteiger",    desc: "5 Parteien · 25 Sek · klare Positionen", icon: "🌱", color: "from-green-50 to-green-100 border-green-200" },
    { key: "medium", label: "Fortgeschritten", desc: "7 Parteien · 20 Sek · alle Themen",     icon: "📖", color: "from-blue-50 to-blue-100 border-blue-200" },
    { key: "hard",   label: "Experte",        desc: "7 Parteien · 12 Sek · Zeitdruck",       icon: "🔥", color: "from-orange-50 to-orange-100 border-orange-200" },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center bg-[#F4F6FB] safe-top safe-bottom">
      <div className="w-full max-w-md px-4 pt-8 pb-6 page-enter">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🗳️</div>
          <h1 className="font-display text-3xl font-bold text-[#0F2044] leading-tight">
            PolitIQ
          </h1>
          <p className="text-sm text-[#1A3A6B] font-semibold mt-1 mb-1">by NextJen</p>
          <p className="text-sm text-slate-500 mt-1 leading-relaxed">
            100+ echte Wahlprogramm-Aussagen · Lerne und überrasche dich selbst
          </p>
        </div>

        {/* Daily Challenge */}
        <div className={`rounded-2xl p-4 mb-6 border ${dailyDone ? "bg-slate-50 border-slate-200 opacity-60" : "bg-amber-50 border-amber-200"}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">⚡</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Tages-Challenge</span>
            {dailyDone && <span className="ml-auto text-xs text-slate-400">Heute erledigt ✓</span>}
          </div>
          <p className="text-sm text-slate-700 line-clamp-2 mb-3">„{daily.text}"</p>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full">{daily.category}</span>
            {!dailyDone && (
              <Link href="/daily" className="ml-auto text-xs font-semibold text-amber-700 underline underline-offset-2">
                Jetzt spielen →
              </Link>
            )}
          </div>
        </div>

        {/* Mode selection */}
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 px-1">Spielmodus wählen</h2>
        <div className="flex flex-col gap-3 mb-8">
          {modes.map(m => {
            const hs = highscores[m.key];
            const { level } = hs ? getLevel(hs.score) : { level: null };
            return (
              <Link
                key={m.key}
                href={`/game?mode=${m.key}`}
                className={`flex items-center gap-4 rounded-2xl p-4 border bg-gradient-to-r ${m.color} active:scale-[0.98] transition-transform`}
              >
                <span className="text-3xl">{m.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[#0F2044]">{m.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{m.desc}</div>
                </div>
                <div className="text-right shrink-0">
                  {hs ? (
                    <>
                      <div className="text-sm font-bold text-[#0F2044]">{hs.score} Pkt</div>
                      <div className="text-xs text-slate-400">{level}</div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">Noch nicht gespielt</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Party Legend */}
        <div className="rounded-2xl bg-white border border-slate-100 p-4 mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Parteien im Spiel</h2>
          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(PARTIES) as [string, { name: string; color: string }][]).map(([k, p]) => (
              <div key={k} className="flex items-center gap-2 text-sm">
                <span className="party-dot" style={{ background: p.color }} />
                <span className="text-slate-700">{p.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer links */}
        <div className="flex justify-center gap-6 text-xs text-slate-400">
          <Link href="/leaderboard" className="underline underline-offset-2">Rangliste</Link>
          <a href="https://nextjen.de" className="underline underline-offset-2">Über NextJen</a>
        </div>
      </div>
    </main>
  );
}
