# Premier League Predictions

A no-login, mobile-first site for a Premier League table prediction game. Participants send
you (the admin) their guesses, you paste them into a data file and push — the site rebuilds
and their prediction is locked in. No database, no accounts, free to host.

## How it works

- **Table predictions**: each participant ranks all 20 teams from 1st to 20th before the
  season starts.
  - Exact position: **+1 point**
  - Every position off costs one point less: off by 1 → 0, off by 2 → -1, off by 3 → -2, etc.
  - Formula: `points = 1 - |predicted position - actual position|`
- **Extra guesses**: any number of admin-defined bonus questions (e.g. "who finishes 10th?",
  "rank the top assister"), each worth a configurable number of points.
- **No login**: participants just message/email you their picks; you're the only one who
  edits the data.

Live standings (used to score in-progress table predictions) come from the free
[football-data.org](https://www.football-data.org/) API.

## Project structure

- `data/teams.ts` — the 20 Premier League clubs for the season. Update this once per season
  (promotions/relegations change the list).
- `data/participants.ts` — one entry per participant: their full 20-team ranking and their
  answers to the extra questions. **This is what you edit every time someone sends you their
  guesses.**
- `data/extra-questions.ts` — the admin-defined bonus questions. Add/edit questions here, and
  fill in `correctAnswer` once the real-world result is known to start scoring it.
- `lib/scoring.ts` — pure scoring functions (no UI/data dependencies, easy to unit test).
- `lib/standings.ts` — fetches and caches the live Premier League table.
- `app/` — pages: leaderboard (`/`), a participant's detail page (`/p/[slug]`), the live table
  (`/table`), and the rules (`/rules`).

## Adding a participant

1. Open `data/participants.ts`.
2. Add an object with:
   - `slug`: a unique URL-safe id, e.g. `"john-smith"`.
   - `name`: display name.
   - `predictions`: an array of all 20 team ids from `data/teams.ts`, ordered from predicted
     1st to predicted 20th. Every id must appear exactly once.
   - `extraAnswers`: a map from each question id (in `data/extra-questions.ts`) to their
     answer — a single option string for `single-pick` questions, or an ordered array of
     options for `ranking` questions.
3. Commit and push. Vercel redeploys automatically and the guess is locked in.

The two example entries (`example-alice`, `example-bob`) are placeholders — delete them once
you have real participants.

## Resolving extra questions

Once a bonus question's real answer is known, open `data/extra-questions.ts` and set that
question's `correctAnswer` (a string for `single-pick`, an ordered array for `ranking`).
Commit and push to apply the points. Leaving `correctAnswer` unset keeps that question showing
as "pending" and excluded from totals.

## Local development

```bash
npm install
cp .env.local.example .env.local   # add your football-data.org API key
npm run dev
```

Open http://localhost:3000 — resize your browser or use device emulation to check the mobile
layout, since this UI is designed mobile-first (bottom tab bar, card-based lists).

## Getting a free football-data.org API key

1. Sign up at https://www.football-data.org/client/register (free tier).
2. Copy your API token into `FOOTBALL_DATA_API_KEY` in `.env.local` (local dev) and in your
   Vercel project's Environment Variables (production).
3. The free tier is rate-limited (10 requests/minute); the app caches the live table for an
   hour (`revalidate: 3600` in `lib/standings.ts`) so this is never an issue in practice.

If no API key is set, the site still works — it just shows every prediction as "pending"
since it has nothing to score against.

## Deploying for free

1. Push this repo to GitHub.
2. Go to https://vercel.com, sign in, and "Import Project" from your GitHub repo.
3. Add the `FOOTBALL_DATA_API_KEY` environment variable in the Vercel project settings.
4. Deploy. Vercel's free (Hobby) tier is enough for this project — no database, no paid
   add-ons required.
5. From then on, every `git push` to your main branch redeploys automatically. Adding a
   participant is: edit `data/participants.ts` → commit → push.
