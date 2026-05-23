"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchLeaderboard, type LeaderboardEntry } from "@/lib/supabase";

const TABS = [
  { key: "easy",   label: "Einsteiger"    },
  { key: "medium", label: "Fortgeschritten" },
  { key: "hard",   label: "Experte"       },
];

const MEDALS = ["🥇","🥈","🥉"];

export default function LeaderboardPage() {
  const [tab, setTab]       = useState("medium");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchLeaderboard(tab).then(data => {
      setEntries(data);
      setLoading(false);
    });
  }, [tab]);

  return (
    <div className="min-h-screen bg-[#F4F6FB] safe-top safe-bottom">
      <div className="w-full max-w-md mx-auto px-4 pt-6 pb-10 page-enter">

        <Link href="/" className="text-slate-400 mb-5 flex items-center gap-1 text-sm">← Startseite</Link>

        <h1 className="font-display text-2xl font-bold text-[#0F2044] mb-5">🏆 Rangliste</h1>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-slate-100 mb-5">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${tab === t.key ? "bg-[#1A3A6B] text-white" : "text-slate-500"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-slate-400 py-12">Lade…</div>
        ) : entries.length === 0 ? (
          <div className="text-center text-slate-400 py-12">
            <p className="text-3xl mb-3">🌱</p>
            <p className="font-medium text-[#0F2044]">Noch keine Einträge</p>
            <p className="text-sm mt-1">Sei der Erste!</p>
            <Link href={`/game?mode=${tab}`}
              className="inline-block mt-4 px-6 py-2.5 bg-[#1A3A6B] text-white rounded-xl text-sm font-semibold">
              Jetzt spielen
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {entries.map((e, i) => (
              <div
                key={e.id ?? i}
                className={`bg-white rounded-xl border p-3.5 flex items-center gap-3 ${i < 3 ? "border-amber-200" : "border-slate-100"}`}
              >
                <div className="w-8 text-center text-xl shrink-0">
                  {i < 3 ? MEDALS[i] : <span className="text-sm font-bold text-slate-400">{i + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[#0F2044] truncate">{e.nickname}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{e.correct}/{e.total} richtig</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-[#0F2044]">{e.score}</div>
                  <div className="text-[10px] text-slate-400">Punkte</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && entries.length > 0 && (
          <div className="mt-6 text-center">
            <Link href={`/game?mode=${tab}`}
              className="inline-block px-8 py-3 bg-[#1A3A6B] text-white rounded-2xl text-sm font-semibold">
              Mitspielen & einsteigen
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
