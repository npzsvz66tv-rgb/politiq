-- Führe dieses SQL im Supabase SQL Editor aus:
-- https://app.supabase.com → SQL Editor → New query

CREATE TABLE IF NOT EXISTS leaderboard (
  id          BIGSERIAL PRIMARY KEY,
  nickname    TEXT        NOT NULL CHECK (char_length(nickname) BETWEEN 1 AND 20),
  score       INTEGER     NOT NULL CHECK (score >= 0),
  correct     INTEGER     NOT NULL,
  total       INTEGER     NOT NULL,
  difficulty  TEXT        NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index für schnelle Abfragen
CREATE INDEX IF NOT EXISTS leaderboard_score_idx ON leaderboard (difficulty, score DESC);

-- Row Level Security (jeder kann lesen, jeder kann eintragen)
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Jeder kann Rangliste lesen"
  ON leaderboard FOR SELECT USING (true);

CREATE POLICY "Jeder kann Punkte eintragen"
  ON leaderboard FOR INSERT WITH CHECK (true);
