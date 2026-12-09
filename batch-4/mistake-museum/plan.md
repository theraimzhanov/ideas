# 🖼️ Mistake Museum — full plan

## 1. One-sentence pitch
**Mistake Museum lets you photograph the math questions you got wrong, label what went wrong, and "restore" each one by solving it again 1, 3 and 7 days later, so your mistakes become a collection of gold-framed wins instead of a source of anxiety.**

## 2. Who it's for
A student who gets nervous about math, keeps making the "same silly mistakes", and never looks at a marked test again after seeing the grade. It also works for physics or chemistry calculations.

## 3. Why it works (from the research)
- In PISA 2022, math anxiety was **higher than in 2012** in most countries, and it went with **lower scores in every education system**.
- It can change: in Korea, anxious students fell from **44% to 32%** in ten years.
- Solving a question again later is **retrieval practice**, which beats re-reading (classroom effect size about g = 0.67).
- → The app treats a mistake as **useful information** you come back to: no red X, no lives, no timer.
- Honest limit: PISA shows a link between anxiety and scores, not that this app reduces anxiety. We only claim "practice from your own mistakes".
- Sources: [research.md → Math](../research.md#1-math-) · [learning science](../research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (picture frames with `border-image`/gradients) |
| Logic | Plain JavaScript (`app.js`, `exhibits.js`, `schedule.js`, `rooms.js`) |
| Photos | `<input type="file" accept="image/*" capture>` → resize on `<canvas>` (max 1000 px) → **IndexedDB** |
| Math in the answer | Plain text, or [KaTeX](https://katex.org/) (MIT) for nice fractions in v2 |
| Saving | IndexedDB (photos) + `localStorage` (small data) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Add an exhibit**: photo of the question → mistake type (6 chips) → the correct answer → one "next time I will…" note.
2. **Today**: exhibits due for restoring today.
3. **Restore**: you see the question only (answer hidden). Solve it on paper, tap **Show answer**, then **Got it** / **Not yet**.
4. **Schedule**: Got it → next check in 1 → 3 → 7 days. After 3 wins in a row the exhibit gets a **gold frame** (restored). Not yet → back to the start, check again tomorrow.
5. **Gallery**: all exhibits, grey frames (in progress) and gold frames (restored).
6. **Rooms**: the mistake types as rooms with counts, so you see your top 3 habits.
7. Exhibit history: every try with its date.

**Version 2**
- Question generators for common types (linear equations, fractions) so the retry uses *new numbers*.
- A "before the test" mode: all exhibits of one topic.
- Share an exhibit with a friend or teacher as an image.

**Not doing:** grades, streaks with punishment, public leaderboards, AI solving your homework.

## 6. Data
IndexedDB store `exhibits`:
```js
{ id: "ex-0019", photo: Blob, topic: "Equations", type: "sign",
  answer: "x = −2",
  note: "Distribute the minus to BOTH terms in the bracket.",
  added: "2026-11-25",
  tries: [ { date: "2026-11-26", ok: false }, { date: "2026-11-27", ok: true },
           { date: "2026-11-30", ok: true }, { date: "2026-12-09", ok: true } ],
  stage: 3, due: null, restored: "2026-12-09" }
```
Mistake types (`rooms.js`): `sign` ➖ Sign error · `fraction` ½ Fractions · `step` 🪜 Skipped a step · `read` 👀 Misread the question · `arith` 🔢 Arithmetic slip · `concept` 💡 Didn't know the method.

## 7. Logic
| What | How | Example |
|---|---|---|
| Stage | wins in a row since the last "Not yet" (0–3) | 3 wins → restored |
| Next check | `due = tryDate + [1, 3, 7][stage]` days (from the *add* date when stage = 0 and no tries) | added 25 Nov → due 26 Nov |
| Got it | `stage += 1`; if `stage == 3` → gold frame, `due = null` | 30 Nov win (stage 2) → due 7 Dec |
| Not yet | `stage = 0`, `due = tomorrow` | 26 Nov fail → due 27 Nov |
| Late tries | allowed; the next date counts from the real try date | due 7 Dec, done 9 Dec ✓ → restored |
| Today list | `due <= today`, oldest first | 2 due on Wed 9 Dec |
| Top rooms | count exhibits per type, sort | Sign 7 · Arith 5 · Step 4 |

## 8. File structure (app repo)
```
mistake-museum/
├── index.html      ← views: gallery, add, restore, result, rooms, exhibit
├── style.css       ← frames, gold shine
├── app.js
├── db.js           ← IndexedDB helpers (open, put, getAll)
├── exhibits.js     ← add, resize photo, list
├── schedule.js     ← stage, due, today list (pure functions → easy to test)
└── rooms.js        ← types + counts
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Add + gallery (days 1–4)
- [ ] Photo input, resize, save to IndexedDB, show as framed grid.
- ✅ Done when photos survive a page reload.
### Part 2: Restore flow (days 5–7)
- [ ] Hide/show answer, Got it / Not yet, history.
### Part 3: Schedule (days 8–9)
- [ ] `schedule.js` with tests for the table above; Today list; gold frame.
### Part 4: Rooms (days 10–11)
- [ ] Count per type, bar chart, tap a room to filter the gallery.
### Part 5: Polish (days 12–14)
- [ ] Empty states, calm copy, export/backup (JSON + photos), GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Photos fill the phone storage | Resize to 1000 px JPEG ~150 KB; show storage used |
| You remember the answer, not the method | The note asks *what to do next time*; v2 generators give new numbers |
| Feels like more homework | Max 3 restores a day shown; the rest wait without guilt |
| Losing data when clearing the browser | "Back up" button downloads a file |
| It looks gloomy ("mistakes") | Museum theme, gold frames, kind words: "exhibit", "restore" |

## 11. Demo idea
Snap a wrong equation → tag "Sign error" → write the note → jump to 9 Dec → restore it → ✨ gold frame → open Rooms: "Your #1 habit: sign errors (7)".

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
