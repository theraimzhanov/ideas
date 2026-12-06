# 💻 Bug Snack — full plan

## 1. One-sentence pitch
**Bug Snack gives you 5 tiny JavaScript "snacks" a day, where you tap the buggy line or guess what the code prints, and uses Leitner boxes so the ones you get wrong come back sooner, keeping a coding habit alive in 5 minutes a day.**

## 2. Who it's for
A student learning to code (maybe in a course they're about to drop), or someone who finished a tutorial and is forgetting it. It's for the bus, the queue, and the 5 minutes before class.

## 3. Why it works (from the research)
- Online courses have average completion rates of about **7%** of everyone who signs up.
- In programming MOOCs with 8,000+ students, most people dropped out in the **first half**, often at the end of a chapter.
- → Long lessons lose people. **Tiny daily practice** is easier to keep up, and **spaced repetition** (Leitner boxes) helps you remember: you see hard items often and easy items rarely.
- Reading and fixing small bugs is a real everyday programming skill, not just theory.
- Honest limit: completion looks much better if you only count active learners (59–70%), so the problem is mostly *starting and keeping going*.
- Sources: [research.md → Coding](../research.md#10-coding--tech-skills-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (code blocks, tap-to-select lines) |
| Logic | Plain JavaScript (`app.js`, `snacks.js`, `leitner.js`, `runner.js`, `topics.js`) |
| Code colours | small hand-written highlighter for keywords/numbers/strings, or [Prism](https://prismjs.com/) (MIT) |
| Run it | `<iframe sandbox="allow-scripts">` + `postMessage` to get `console.log` output back; 1-second timeout for infinite loops |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Today**: 5 snacks chosen by the Leitner rules (due cards first, then 1 new one).
2. **Tap the bug** 🐛: 5–10 lines of code; tap the wrong line; explanation + the fixed line.
3. **What prints?** 🖨️: 3 answer options; explanation.
4. **Run both**: runs the buggy and fixed version safely and shows the output.
5. **Leitner boxes**: right → next box (Box 1 daily, 2 → every 2 days, 3 → 4, 4 → 8, 5 → 16 days); wrong → back to Box 1.
6. **Topics**: 6 topics × 25 snacks (variables, numbers, strings, loops, functions, arrays & objects); the next topic unlocks at half.
7. Streak (a day counts if you finish today's 5).

**Version 2**
- "Fix it" type: edit the line yourself, tests check it.
- Python pack.
- Write your own snacks (for teachers or friends), shared as a link like Fair Flat.

**Not doing:** long lessons, videos, a code editor, leaderboards.

## 6. Data
`snacks.js` (in code):
```js
{ id: "loops-07", topic: "loops", type: "bug",
  code: ["function average(arr) {", "  let sum = 0;", "  for (let i=0; i<=arr.length; i++) {",
         "    sum += arr[i];", "  }", "  return sum / arr.length;", "}", "average([1, 2, 3]); // should be 2"],
  bugLine: 3,
  fix: "  for (let i=0; i<arr.length; i++) {",
  explain: "i <= arr.length goes one step too far: arr[3] is undefined, and 6 + undefined is NaN." }

{ id: "num-03", topic: "numbers", type: "prints",
  code: ["console.log(0.1 + 0.2 === 0.3);"], options: ["true", "false", "NaN"], answer: 1,
  explain: "0.1 + 0.2 is 0.30000000000000004 in binary floating point." }
```
`localStorage` key `bugSnack`:
```js
{ cards: { "loops-07": { box: 2, due: "2026-12-08" }, "num-03": { box: 1, due: "2026-12-07" } },
  days:  { "2026-12-06": ["var-12", "str-04", "loops-07", "num-03", "loops-13"] },
  streak: { last: "2026-12-05", count: 11 } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Interval | `[1, 2, 4, 8, 16][box − 1]` days | Box 2 → 2 days |
| Right answer | `box = min(box + 1, 5)`, `due = today + interval` | Box 1 → 2, due 8 Dec |
| Wrong answer | `box = 1`, `due = tomorrow` | 0.1 + 0.2 → Box 1, due 7 Dec |
| Today's 5 | due cards sorted by box (lowest first), max 4; then 1 new card from the current topic | 3 × Box 1 + 1 × Box 3 + 1 new |
| Topic unlock | seen ≥ 13 of 25 in the topic before | Loops 13 → Functions open |
| Seen | cards with any `box` | 25 + 21 + 19 + 13 + 6 = 84 |
| Mastered | cards in Box 5 | 9 |

## 8. File structure (app repo)
```
bug-snack/
├── index.html   ← views: today, snack (bug/prints), result, boxes, topics
├── style.css
├── app.js
├── snacks.js    ← 150 snacks (start with 30!)
├── leitner.js   ← boxes, due dates, today's 5 (pure functions → easy to test)
├── runner.js    ← sandboxed iframe + postMessage + timeout
└── topics.js
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Snack screen (days 1–3)
- [ ] Show code with line numbers, tap a line, check, explanation; 10 bug snacks.
### Part 2: "What prints" + 30 snacks (days 4–5)
- [ ] Options type, write 30 snacks in 3 topics.
### Part 3: Leitner (days 6–8)
- [ ] Boxes, due dates, today's 5, streak.
- ✅ Done when a wrong answer shows up again tomorrow.
### Part 4: Runner (days 9–11)
- [ ] Sandboxed iframe, capture console.log, timeout.
### Part 5: Boxes + topics screens (days 12–13)
- [ ] Bar chart, topic progress, unlock rule.
### Part 6: More snacks + polish (days 14–16)
- [ ] Toward 150 snacks, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Writing 150 good snacks takes time | Start with 30; add 5 per day while building; take ideas from your own real bugs |
| Running user-facing code is unsafe | Only snacks from `snacks.js` run, inside `sandbox="allow-scripts"` (no same-origin), with a timeout |
| Code is too small to read on a phone | Max ~40 characters per line, 9–10 px monospace, compact style (see mockup) |
| Answers can be guessed | Explanation always shown; wrong answers repeat |
| Boring after a month | 6 topics unlock gradually; v2 "fix it" type |

## 11. Demo idea
Show today's 5 → tap line 3 → "Yes! `<=` goes one step too far" → Run both: `NaN` vs `2` → the snack moves from Box 1 to Box 2.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
