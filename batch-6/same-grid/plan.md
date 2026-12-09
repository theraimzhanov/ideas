# 🧩 Same Grid — full plan

## 1. One-sentence pitch
**Same Grid gives everyone in the world the same picture-logic puzzle each day, with no server: the grid is chosen from the date, you fill squares from the number clues until a little picture appears, and you share a spoiler-free result like "🧩 Same Grid #42 · 3:12 · 0 ❌".**

## 2. Who it's for
Students who like Wordle-style daily games and group-chat bragging, and anyone who wants a 3–5 minute break that isn't scrolling. Also a great first "real algorithm" project for a student developer.

## 3. Why it works (from the research)
- In 19,000+ older adults, people who did number or word puzzles more often **scored better on thinking tests**, but the authors say it **doesn't prove** puzzles protect the brain. → No "brain training" promises anywhere in the app.
- What clearly works is the **daily shared puzzle** format: one puzzle a day, the same for everyone, easy to compare. → That's the whole design.
- Sources: [research.md → Puzzles & logic](../research.md#8-puzzles--logic-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS Grid |
| Pictures | `pictures.json`: 365 hand-drawn 10×10 and 365 5×5 pictures, each checked by a solver at build time |
| Daily pick | seeded random from the date (mulberry32), no server |
| Logic | Plain JavaScript (`app.js`, `daily.js`, `clues.js`, `solver.js`) |
| Share | Clipboard API + Web Share API |
| Saving | `localStorage` (results, streak, in-progress grid) |
| Hosting | GitHub Pages (works offline as a PWA) |

## 5. Features
**Version 1 (must have)**
1. **Today's grid**, number #N, two sizes: Easy 5×5 and Normal 10×10.
2. **Clues** for each row and column, worked out from the picture.
3. **Tap = fill, long-press (or the ✕ switch) = cross out.** A wrong fill shows red and counts a mistake.
4. **Finished rows/columns** turn their clues grey so you can see progress.
5. **Solved!**: the picture appears in colour with its name; your time and mistakes.
6. **Share** a spoiler-free result text.
7. **Stats**: streak, games played, this week's times, best time.
8. **Archive**: play past days (they don't count for the streak).

**Version 2**
- 15×15 "hard" on weekends.
- Friends' results pasted in to make a small leaderboard (still no server).
- Make-your-own picture → share as a link.

**Not doing:** accounts, global leaderboards (needs a server), ads, "brain age".

## 6. Data
```js
// pictures.json (built once, every picture checked by solver.js to have exactly one solution)
{ normal: [ { name: "A house", rows: ["....##....", "...####...", …] }, … ],   // 365
  easy:   [ … ] }                                                           // 365
// localStorage "sameGrid"
{ results: { "42": { normal: { secs: 192, mistakes: 0 }, easy: { secs: 48, mistakes: 0 } }, … },
  streak: 12, played: 38, best: 171 }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Puzzle number | days since launch (29 Oct 2026) + 1 | 9 Dec → 41 days → **#42** |
| Which picture | `shuffle(pictures, seed = 2026)[number mod 365]`: everyone's phone computes the same | #42 → "A house" |
| Clues | runs of filled squares in each line | row 6 `.##.##.##.` → **2 2 2**; column 4 → **5 3** |
| One solution | line solver fills everything with no guessing (checked at build time) | the house: 100 of 100 squares solved by line logic ✅ |
| Mistake | fill a square that's empty in the picture | 0 today |
| Streak | days in a row with today's normal grid solved | 28 Nov – 9 Dec = **12** |
| Week average | mean of this week's normal times | (4:40 + 3:56 + 3:12) / 3 = **3:56** |
| Next grid | local midnight − now | 09:38 → **14:22** |

## 8. File structure (app repo)
```
same-grid/
├── index.html    ← views: today, play, solved, share, stats, archive
├── style.css
├── app.js
├── pictures.json
├── daily.js      ← number from date, seeded shuffle (pure → easy to test)
├── clues.js      ← clues from a picture
├── solver.js     ← line solver; used by tools/check.js to test every picture
├── tools/check.js← run once: rejects pictures without one clear solution
└── sw.js         ← offline
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Clues + solver (days 1–4)
- [ ] `clues.js`, `solver.js`. Test: the house → rows 2 / 4 / 6 / 8 / 10 / 8 / 2 2 2 / 8 / 3 3 / 3 3, fully solved.
### Part 2: Pictures (days 5–7)
- [ ] Draw ~60 pictures to start (repeat yearly later); `check.js` rejects unclear ones.
### Part 3: Play screen (days 8–11)
- [ ] Grid with tap/long-press, mistakes, grey finished clues, timer, saving progress.
### Part 4: Daily, share, stats (days 12–14)
- [ ] Date → number → picture, share text, streak, archive, PWA, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| A puzzle has two solutions (unfair) | Every picture goes through the solver before release |
| Time zones: "today" differs | The number uses the phone's local date, like Wordle |
| Fat-finger taps on 10×10 | 26 px cells, zoom-free; undo button; long-press to cross |
| Drawing 365 pictures is a lot | Start with 60 and loop; friends can submit pictures |
| Share spoils the picture | The share text never shows the grid, only time and mistakes |

## 11. Demo idea
Two phones side by side → both open Same Grid → both show **#42** with identical clues (no internet needed) → solve a few rows live using "10 means fill the whole row" → jump to the solved house → paste the share text in a group chat.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
