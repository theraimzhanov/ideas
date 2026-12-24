# 📊 DS Interview Workspace

A complete practice workspace for **data science interviews**, built for how interviews work now (2025–26):
- some rounds allow AI
- take-homes come with a live defence
- in-person rounds are back
- GenAI evaluation is its own round
- causal inference is asked more often

Read the evidence in [docs/research-2026.md](docs/research-2026.md).

It runs in the browser. You need no account, server or API key, and your progress stays on your device.

**What it holds:**
- **128 interview questions** across 11 tracks, each with a model answer and the interviewer's rubric
- **25 SQL tasks** that are checked automatically, 5 of them "fix the AI's query"
- **18 Python tasks**: 6 use pandas and 4 are AI-review
- **9 timed mock round types**
- a study planner, a story bank and a page on how interviews are changing

![Today dashboard](docs/screens/today.png)

## What's inside

| Screen | What you do there |
|---|---|
| 🏠 **Today** | Countdown to your interview, cards due, today's plan, readiness per track, streak |
| 📚 **Questions** | Question bank across 11 tracks. Filter by round type (phone / onsite / take-home / AI-allowed), role, trend and difficulty. Every question has hints, a model answer, the **interviewer's rubric**, follow-ups and common mistakes |
| 🃏 **Flashcards** | Spaced repetition (Again / Hard / Good / Easy, keys 1–4) |
| ⏱️ **Mock rounds** | 9 timed round types, for example the Product DS execution round, the GenAI eval round, **AI-assisted coding & review** and **take-home defence**. Record your voice (kept on your device), use in-person mode with no notes, then grade yourself on the rubric |
| 🗃️ **SQL lab** | Real SQLite in the browser, on a sample product database (users, events, orders, experiments, subscriptions). Tasks are checked automatically, including "fix the AI's query" |
| 🐍 **Python lab** | Real Python (Pyodide) in the browser, checked by hidden tests: stats from scratch, CUPED, AUC, pandas, and "fix the AI's merge" |
| 🗓️ **Study plan** | Enter your date, role, hours per day and level per track. You get a day-by-day plan weighted toward weak tracks that matter for your role, with weekly mocks |
| 🗣️ **Story bank** | STAR stories tagged with competencies, plus a coverage grid that shows your gaps |
| 📰 **What's changing** | The 2026 changes, each with an evidence rating, its sources, and links to practise it |
| ⚙️ **Settings** | Role, date, the company's AI policy, export/import backup, reset |

**Tracks:** Statistics & probability · Experimentation & A/B testing · Causal inference · SQL · Python & pandas · ML fundamentals · ML system design · **GenAI & LLM evaluation** (new) · Product sense & metrics · **Working with AI** (new) · Behavioural & take-home defence.

## Run it

No build step. Serve the `app/` folder with any static server. ES modules don't load from `file://`, so opening the file directly won't work.

```bash
cd ds-interview-prep
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080.

- The SQL lab works offline (sql.js is in `app/vendor/`).
- The Python lab downloads Pyodide from its official CDN the first time you press Run.

## Put it online (GitHub Pages, free)

1. On GitHub, open the repo's **Settings → Pages**.
2. Under "Build and deployment", pick **Deploy from a branch**, then branch `main` and folder `/ (root)`, and save.
3. After about a minute the app is live at **https://theraimzhanov.github.io/ideas/ds-interview-prep/app/**.

Everything uses relative paths, so the app also works from any other static host (Netlify, Cloudflare Pages, a USB stick plus `python3 -m http.server`). The Python lab needs internet the first time you press Run, to download Pyodide (about 10 MB) and pandas when a task uses it.

## Tests

```bash
npm install
npm test
```

`npm test` runs unit tests for spaced repetition, the planner, result checking, markdown and readiness. It also checks that every question is complete and every SQL solution runs.

For the browser smoke test of every screen, start the server first, then:

```bash
npm run e2e
```

For the accessibility check (axe-core on 14 screens, in light and dark mode, at desktop and phone width, plus a check that no page is wider than the screen):

```bash
npm run a11y
```

Accessibility basics in the app:
- a skip link
- focus moves to the page after each navigation
- visible focus outlines
- labelled progress bars
- keyboard-reachable scrolling regions
- dark mode that follows your system setting
- a bottom navigation bar on phones

## Project layout

```
app/index.html          single page app (hash routes)
app/js/                 store, srs, planner, readiness, sqlcheck, md, views/
app/data/questions/     one file per track: edit or add questions here
app/data/sql-*.js       sample database + SQL lab tasks
app/data/py-tasks.js    Python lab tasks
app/data/rounds.js      mock round templates
docs/                   research, plan, progress, screenshots
tests/                  unit + e2e tests
```

### Adding a question

Add an object to the right file in `app/data/questions/`. `npm test` checks that it has every required field:

```js
{ id: 'exp-new-thing', track: 'exp', diff: 2, trend: 'rising', time: 8,
  formats: ['onsite'], roles: ['product'],
  title: '…', prompt: '…', hints: ['…'], answer: `markdown…`,
  rubric: ['…', '…', '…'], followups: ['…'], pitfalls: ['…'] }
```

## Screens

| Questions | Flashcards | SQL lab |
|---|---|---|
| ![](docs/screens/bank.png) | ![](docs/screens/flashcards.png) | ![](docs/screens/sql.png) |
| **Mock round** | **Study plan** | **Python lab** |
| ![](docs/screens/mock-run.png) | ![](docs/screens/plan.png) | ![](docs/screens/python.png) |
| **Question + rubric** | **What's changing** | **Story bank** |
| ![](docs/screens/question.png) | ![](docs/screens/trends.png) | ![](docs/screens/stories.png) |

Dark mode follows your system setting. Phones get a bottom navigation bar.

| Dark mode | Phone |
|---|---|
| ![](docs/screens/dark-question.png) | ![](docs/screens/mobile-today.png) |

Status of the build: [docs/PROGRESS.md](docs/PROGRESS.md).
