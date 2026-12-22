# DS Interview Workspace — plan

A complete practice workspace for **data science interviews only**, built for how interviews work in 2026: some rounds allow AI, take-homes come with a live defence, in-person rounds are back, GenAI evaluation is its own round, and causal inference is rising. See [research-2026.md](research-2026.md) for the evidence.

## Who it is for
- Students and early-career people preparing for data scientist roles in one of four areas: product/analytics, ML, GenAI, or analytics engineering.
- People who already know the basics and need structured, honest practice:
  - spaced-repetition recall
  - timed rounds
  - real SQL and Python they can run
  - code-review drills
  - a plan that fits their interview date

## Principles
1. **Runs on your device, no account, no server and no API keys.** Progress lives in the browser's `localStorage`, and you can export or import it as a JSON backup.
2. **Static site, no build step.** Plain HTML/CSS/JS modules, so it deploys to GitHub Pages as it is.
3. **Practise the 2026 format.** Each question carries the round types it fits (`phone`, `onsite`, `take-home`, `ai-allowed`) and a trend label (`core`, `rising`, `new`).
4. **Grade judgment, not recall.** Every question has hints, a model answer, a rubric, follow-ups and common mistakes.

## Tracks (11)

| id | Track | Trend |
|---|---|---|
| stats | Statistics & probability | core |
| exp | Experimentation & A/B testing | core → deeper (CUPED, SRM, sequential) |
| causal | Causal inference | rising |
| sql | SQL | core (AI-allowed debugging rising) |
| python | Python & pandas | core |
| ml | ML fundamentals | core |
| mlsd | ML system design | rising (LLM systems) |
| genai | GenAI & LLM evaluation | **new** |
| product | Product sense & metrics | core |
| aicollab | Working with AI (review / debug AI output) | **new** |
| behavioral | Behavioural & take-home defence | core (defence rising) |

## Features

| Screen | What it does |
|---|---|
| **Today** (dashboard) | Countdown to your interview, flashcards due, today's plan tasks, readiness by track, streak |
| **Question bank** | Filter by track, difficulty, round type, role, trend and search. Each question opens with hints, answer, rubric, follow-ups and mistakes. Star, rate, add notes |
| **Flashcards** | Spaced repetition (SM-2 style: Again / Hard / Good / Easy) across all questions or one track |
| **Mock interview** | Round templates (Product DS onsite, ML DS, GenAI DS, AI-assisted debugging, take-home defence, phone screen). Timer, one question at a time, notes, optional voice recording kept on your device, AI allowed / not toggle, rubric self-grade, history |
| **SQL lab** | Real SQLite in the browser (sql.js, vendored). Sample product tables, tasks checked automatically against an expected result |
| **Python lab** | Real Python in the browser (Pyodide, loaded on demand). Tasks with hidden tests; pandas tasks load pandas |
| **Study plan** | Interview date + role + hours per day + self-rated level per track → a day-by-day plan that weights weak and high-value tracks; tick tasks off |
| **Story bank** | STAR stories for behavioural rounds, tagged with competencies; a coverage grid shows gaps |
| **What's changing** | The 2026 market changes with evidence ratings and sources, linked to the tracks and rounds that train each change |
| **Settings** | Role, interview date, export/import/reset |

## Architecture

```
ds-interview-prep/
  app/index.html           single page, hash router (#/today, #/bank, …)
  app/css/app.css
  app/js/main.js           router + layout
  app/js/store.js          state in localStorage, export/import, migrations
  app/js/srs.js            spaced repetition (pure, tested)
  app/js/planner.js        study plan generator (pure, tested)
  app/js/readiness.js      readiness score per track (pure, tested)
  app/js/sqlcheck.js       compare result sets (pure, tested)
  app/js/md.js             tiny safe markdown renderer (pure, tested)
  app/js/views/*.js        one module per screen
  app/data/tracks.js, rounds.js, trends.js, sql-tasks.js, py-tasks.js
  app/data/questions/*.js  one file per track
  app/vendor/sql-wasm.*    SQLite compiled to WebAssembly
  tests/*.test.mjs         node --test unit tests
  tests/e2e.mjs            Playwright smoke test of every screen
```

## Build parts (3 days)

See [PROGRESS.md](PROGRESS.md) for status.

1. Research, plan, app shell, store, dashboard, question bank
2. Flashcards with spaced repetition and unit tests
3. Content: stats, experimentation, causal inference
4. Content: SQL, Python, ML fundamentals
5. Content: ML system design, GenAI evaluation, product sense
6. Content: AI-collaboration drills, behavioural
7. SQL lab
8. Python lab
9. Mock interview rounds
10. Study planner and story bank
11. What's changing page, readiness, settings
12. Tests (unit and e2e), mobile and accessibility polish
13. GitHub Pages deploy, README with screenshots
14. Final review and summary
