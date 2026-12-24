# Progress — DS Interview Workspace

Started Tue 22 Dec 2026, about 19:30 UTC. Deadline: Fri 25 Dec 2026, about 19:30 UTC (3 days).
Work runs in parts. A scheduled task continues the work every few hours.

- [x] **Part 1**: research → [research-2026.md](research-2026.md); plan → [PLAN.md](PLAN.md); app shell, store, dashboard and question bank
- [x] **Part 2**: flashcards with spaced repetition, plus unit tests (`tests/logic.test.mjs`)
- [x] **Part 7**: SQL lab. 15 auto-checked tasks on a built-in sample database (sql.js vendored, works offline)
- [x] **Part 8**: Python lab. 10 tasks with hidden tests, run in a web worker (Pyodide), with a timeout for endless loops
- [x] **Part 9**: mock rounds. 9 templates, timer, voice recording, AI on/off, in-person mode, rubric grading, history
- [x] **Part 10**: study planner and story bank
- [x] **Part 11**: "What's changing" page, readiness score, settings with export/import/reset
- [x] **Part 12a**: e2e smoke test of every screen (`tests/e2e.mjs`): 12/12 pass, including Python
- [x] **Part 3**: content for stats, experimentation and causal inference, now 12 questions each → [stats](../app/data/questions/stats.js) · [exp](../app/data/questions/exp.js) · [causal](../app/data/questions/causal.js). Numbers checked by hand; 60 questions in total
- [x] **Part 4**: content for SQL, Python and ML fundamentals, now 12 questions each → [sql](../app/data/questions/sql.js) · [python](../app/data/questions/python.js) · [ml](../app/data/questions/ml.js). New SQL and pandas answers were run on test data; 87 questions in total. Also fixed code blocks in flashcard prompts, and Hard on a new card now means 12 h
- [x] **Part 5**: content for ML system design (now 10 questions), GenAI evaluation (12) and product sense (12) → [mlsd](../app/data/questions/mlsd.js) · [genai](../app/data/questions/genai.js) · [product](../app/data/questions/product.js). All worked numbers (MRR, kappa, cosine, token cost, price break-even, review capacity) were checked by hand. 112 questions in total
- [x] **Part 6**: content for working with AI (now 11 questions, 8 of them review AI-written code) and behavioural (now 11) → [aicollab](../app/data/questions/aicollab.js) · [behavioral](../app/data/questions/behavioral.js). The SQL and pandas fixes were run on test data; 128 questions in total
- [x] **Part 7b**: SQL lab now has 25 tasks, 5 of them "fix the AI" → [sql-tasks.js](../app/data/sql-tasks.js). Each solution runs on seedSQL() and every AI starter fails the check. Also fixed: long code lines made pages wider than the window, and the lab task lists now scroll in place on wide screens
- [x] **Part 8b**: Python lab now has 18 tasks: 6 use pandas, 4 are AI-review → [py-tasks.js](../app/data/py-tasks.js). With local python3, every solution passes its tests and every starter fails them. The 4 new pure-Python tasks also pass in Pyodide. The pandas tasks could only be checked with local python, because the offline Pyodide copy here has no pandas; the app loads pandas from the CDN
- [x] **Part 12b**: accessibility pass. axe-core now reports 0 violations on 14 screens, in light and dark mode, at desktop and phone width (`npm run a11y`, [tests/a11y.mjs](../tests/a11y.mjs)). Also checked: revealed flashcards, open question details, SQL results and a running mock round. Fixes: labelled progress bars, an empty table header, amber text contrast, dark-mode text on the accent color, heading order, keyboard-focusable code blocks, Tab reaching the skip link first, an h1 on the mock screen, phone pages wider than the screen, a compact lab task list on phones, and the dark-mode code block border
- [x] **Part 13**: the [README](../README.md) now shows current counts, a 9-screen gallery, a dark-mode shot and a phone shot. All [screenshots](screens/) were refreshed from the e2e run, which now hides leftover pop-ups before each shot. The full e2e passes when served from a subfolder (/ds-interview-prep/app/), as GitHub Pages will serve it. **The repo owner still has to turn Pages on in Settings → Pages**, because the Pages API is blocked from the build session
- [x] **Part 14**: final review. I re-checked by hand every worked number in the statistics, experimentation and causal tracks, then scanned every other question with numbers. I also ran a similarity check over all 128 questions for near-duplicates. Fixes: a wrong sentence about COUNT and NULLs in `sql-d7-retention`; `beh-mistake` overlapped `beh-failure`, so it was replaced by `beh-speed-vs-rigor`; `sql-running-total` overlapped `ai-window-frame`, so it was rewritten as month-to-date running totals, with its SQL run on test data. Final run: `npm test` 17/17, e2e all checks, `npm run a11y` 0 violations. All 25 SQL solutions run and every AI starter fails the check. All 18 Python solutions pass their tests and every starter fails them.

## Final summary (25 Dec 2026)

**Built:** a static, offline-first web app with no backend, at `ds-interview-prep/app/`. It contains:
- 128 questions across 11 tracks, each with hints, a model answer, the interviewer's rubric, follow-ups and pitfalls
- flashcards with spaced repetition
- 9 timed mock round types with self-grading
- a SQL lab with 25 tasks on real SQLite, 5 of them "fix the AI"
- a Python lab with 18 tasks on Pyodide, 6 with pandas and 4 AI-review
- a study planner, a STAR story bank, a "what's changing in 2026" page with sources, readiness scoring, export/import, dark mode and a phone layout

**Not done / limits:**
- **GitHub Pages is not on yet.** The repo owner has to open Settings → Pages, choose "Deploy from a branch", then `main` and `/ (root)`. The Pages API was blocked from the build session. The URL will be https://theraimzhanov.github.io/ideas/ds-interview-prep/app/
- The pandas tasks were checked with local Python 3 / pandas, not inside Pyodide. The offline Pyodide copy used for testing has no pandas; the live app loads it from the CDN.
- Model answers were written and checked by an AI. They are careful but not reviewed by a human interviewer, so treat them as strong drafts.
- Progress is stored in the browser (localStorage). Use Settings → Export to back it up or move it to another device.

