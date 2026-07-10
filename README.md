# GoatWise (Web)

Goat skill-a-thon practice quizzes for kids and teens — a web port of the native GoatWise iOS app. Pick a difficulty and topic, answer questions with instant feedback and memory tips, and track local scores. **No accounts, no ads, no backend.**

## Share it

**Live URL (GitHub Pages):**

```text
https://athomas13727.github.io/goatwise-web/
```

Optional later: connect a custom domain (`goatwise.app`, etc.) or deploy the same repo to Vercel for a shorter URL.

## Features

- 8 topics: Anatomy, Goat Parts, Breeds, Care, Equipment, Health, Nutrition, Showmanship  
- Easy / Medium / Hard  
- ~120 questions with explanations and memory tips  
- Goat Parts diagram with pointer  
- Local scoreboard (today / this week) via `localStorage`  
- Optional sound effects  

## Develop

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```sh
npm run build
npm start
npm run verify
```

## Deploy (Vercel)

1. Push this repo to GitHub (`athomas13727/goatwise-web`).
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (defaults work).
4. Deploy — you get `https://<project>.vercel.app`.
5. Optional: Project → Settings → Domains → add a custom domain.

Or with the Vercel CLI:

```sh
npx vercel
```

## Project layout

| Path | Role |
|------|------|
| `src/lib/question-bank.ts` | Seeds + quiz generation (ported from iOS) |
| `src/lib/quiz-engine.ts` | Submit / next / complete |
| `src/lib/score-store.ts` | `localStorage` persistence |
| `src/components/*` | Practice, Quiz, Results, Scores, Settings |
| `public/goat-parts-diagram.png` | Diagram asset from the iOS app |

## Privacy

Scores and sound preference stay on the device browser only. Clearing site data resets them.
