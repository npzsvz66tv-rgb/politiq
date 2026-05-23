# 🗳️ PolitIQ by NextJen – Wahlprogramm-Quiz

Ein mobil-optimiertes Quiz-Spiel von **NextJen**, das echte Aussagen aus deutschen Wahlprogrammen zeigt.
Spielerinnen und Spieler müssen die richtige Partei zuordnen – mit Gamification und Lerneffekt.

## Features

- ✅ 100+ echte Wahlprogramm-Aussagen (7 Parteien, 20+ Themengebiete)
- ✅ 3 Schwierigkeitsstufen (Einsteiger / Fortgeschritten / Experte)
- ✅ Gamification: Punkte, Streak-Bonus, Schnelligkeitsbonus, Level-System
- ✅ Tages-Challenge (täglich neue Frage)
- ✅ Rangliste mit Supabase-Backend (optional)
- ✅ Ergebnis teilen (Web Share API)
- ✅ PWA – installierbar auf Smartphone
- ✅ Highscore lokal gespeichert

---

## 🚀 Deployment in 15 Minuten (kostenlos)

### Schritt 1 – Repository anlegen
```bash
git init
git add .
git commit -m "Initial commit"
# Auf GitHub hochladen (github.com → New Repository)
git remote add origin https://github.com/DEIN-NAME/demokratie-leben.git
git push -u origin main
```

### Schritt 2 – Vercel deployen
1. Gehe zu [vercel.com](https://vercel.com) → "New Project"
2. GitHub-Repository importieren
3. Deploy klicken – fertig! (läuft sofort ohne Supabase)

### Schritt 3 – Rangliste aktivieren (optional)
1. [supabase.com](https://supabase.com) → "New Project" (kostenlos)
2. SQL Editor → Inhalt von `supabase-setup.sql` ausführen
3. Project Settings → API → URL und anon key kopieren
4. Vercel → Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = deine URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = dein key
5. Redeploy

---

## 💻 Lokale Entwicklung

```bash
npm install
cp .env.local.example .env.local
# (Optional: Supabase-Keys in .env.local eintragen)
npm run dev
# → http://localhost:3000
```

---

## 📁 Projektstruktur

```
demokratie-leben/
├── app/
│   ├── page.tsx          # Startseite / Modusauswahl
│   ├── game/page.tsx     # Spieloberfläche
│   ├── result/page.tsx   # Ergebnisseite
│   ├── daily/page.tsx    # Tages-Challenge
│   ├── leaderboard/      # Rangliste
│   └── globals.css
├── lib/
│   ├── questions.ts      # 100+ Fragen-Datenbank
│   ├── game.ts           # Spiellogik & Scoring
│   └── supabase.ts       # Backend-Client
└── public/
    └── manifest.json     # PWA-Manifest
```

---

## ➕ Neue Fragen hinzufügen

In `lib/questions.ts` einfach ein neues Objekt ins `QUESTIONS`-Array einfügen:

```typescript
{
  id: 101,
  text: "Zitat aus dem Wahlprogramm...",
  party: "SPD",           // SPD | CDU | GRU | FDP | AFD | LNK | BSW
  category: "Wirtschaft", // beliebige Kategorie
  difficulty: "medium",   // easy | medium | hard
  explanation: "Kontext-Erklärung für den Lerneffekt (2–3 Sätze)."
}
```

---

## 🛠️ Tech Stack

| Tool | Zweck | Kosten |
|------|-------|--------|
| Next.js 14 | Framework | kostenlos |
| Tailwind CSS | Styling | kostenlos |
| Vercel | Hosting | kostenlos (Free Tier) |
| Supabase | Rangliste / DB | kostenlos (Free Tier) |

**Gesamtkosten: ~12 €/Jahr** (nur Domain, wenn gewünscht)

---

## 📱 Als App installieren

Das Spiel ist eine PWA (Progressive Web App):
- **Android/Chrome**: „Zum Startbildschirm hinzufügen"
- **iOS/Safari**: Teilen-Symbol → „Zum Home-Bildschirm"

---

## 🤝 Beitragen

Dieses Projekt ist ehrenamtlich. Hilf mit:
- Neue Fragen einreichen (Pull Request oder Issue)
- Fehler melden
- Das Spiel teilen!

---

*Ein Projekt von **NextJen** – für politische Bildung und gesellschaftliches Engagement.*
