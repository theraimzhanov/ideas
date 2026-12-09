# 🍎 Guess & Drop — full plan

## 1. One-sentence pitch
**Guess & Drop asks you a short physics question ("which ball lands first?"), makes you commit to a guess and say how sure you are, then plays a small simulation in slow motion so you *see* the answer, and keeps a collection of the results that surprised you.**

## 2. Who it's for
A school or first-year student in physics who can repeat formulas but still has the everyday ideas ("heavy things fall faster", "a moving thing needs a push to keep moving"). Also for curious people who like "trick" questions.

## 3. Why it works (from the research)
- "Heavier objects fall faster" is so common that it's **question 1 of the Force Concept Inventory**, the standard misconceptions test.
- Misconceptions like *impetus* and *a moving object needs a force* stayed among **395 first-year university students** after teaching.
- Teachers use **predict → observe → explain**: when you first commit to a wrong guess and then see it fail, the wrong idea is easier to replace.
- The **confidence** question shows the most important cases: *confident and wrong*.
- Honest limit: a simulation is a model, not a real experiment. The app says when air resistance is ignored, and suggests a 30-second real test at home when it's safe (drop two balls).
- Sources: [research.md → Physics](../research.md#6-physics-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Simulation | `<canvas>` + `requestAnimationFrame`; simple formulas: `y = ½ g t²`, `x = v t`, friction `a = μ g` |
| Logic | Plain JavaScript (`app.js`, `cards.js`, `sims.js`, `stats.js`) |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

No physics library is needed: each card uses one or two formulas. Writing them yourself is part of the learning.

## 5. Features
**Version 1 (must have)**
1. **Today's 3 cards**: short questions with 2–3 answer pictures.
2. **Predict**: pick an answer and move a **confidence slider** (50–100%).
3. **Watch**: the simulation runs with a stopwatch; **slow-motion** and **replay** buttons.
4. **Explain**: one or two sentences + the formula, and "try it at home" if safe.
5. **Surprised me** 😮: every *confident and wrong* card is saved to a collection to re-watch.
6. **My guessing**: a 2×2 chart: confident/unsure × right/wrong.
7. 30 cards in 5 topics: falling, pushing & moving, sliding & friction, circles & orbits, light & shadows.

**Version 2**
- Change the numbers yourself (mass, height) and run again.
- "Explain it in your own words" box, compared with the official explanation.
- Cards made by teachers, shared by link.

**Not doing:** full physics engine, long theory pages, grades.

## 6. Data
`cards.js`:
```js
{ id: "fall-01", topic: "falling",
  q: "A bowling ball (7 kg) and a tennis ball (58 g) are dropped from 2 m at the same time. Which lands first?",
  options: ["Bowling ball", "Tennis ball", "Same time"], answer: 2,
  sim: { type: "drop", h: 2, objects: ["bowling", "tennis"] },     // air resistance ignored
  explain: "Gravity pulls harder on the heavy ball, but it is also harder to speed up. Both fall with the same acceleration (9.8 m/s²).",
  formula: "t = √(2h / g) = √(4 / 9.8) ≈ 0.64 s",
  home: "Drop a ball and a shoe from knee height at the same time." }
```
`localStorage` key `guessDrop`:
```js
{ answers: [ { id: "fall-01", date: "2026-12-09", pick: 0, conf: 80, ok: false } ],
  surprised: ["fall-01", "push-04", "circle-02"] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Fall time | `t = √(2h / g)`, g = 9.8 m/s² | 2 m → 0.64 s |
| Animation | position at time `t·speed` each frame; slow-mo `speed = 0.25` | 0.64 s takes 2.6 s in slow motion |
| Confident | `conf ≥ 70` | 80% → confident |
| Surprised me | confident **and** wrong → add to the collection | fall-01 |
| Guessing chart | count the 4 boxes | 10 + 5 + 6 + 3 = 24 answers |
| Calibration line | "When you're ≥ 70% sure, you're right X% of the time" | 10 / 15 = 67% |
| Today's 3 | 1 card from the weakest topic + 2 new (or "surprised me" repeats after 7 days) | — |

## 8. File structure (app repo)
```
guess-and-drop/
├── index.html   ← views: today, predict, watch, explain, chart, surprised
├── style.css
├── app.js
├── cards.js     ← 30 cards
├── sims.js      ← drop, slide, push, orbit, shadow (each a small draw function)
└── stats.js     ← confident/right counts (pure functions → easy to test)
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Predict screen (days 1–3)
- [ ] Card, options, confidence slider, saving the answer.
### Part 2: The first simulation (days 4–7)
- [ ] Canvas drop of two balls with a stopwatch, slow-mo, replay.
- ✅ Done when both balls land at 0.64 s.
### Part 3: Explain + collection (days 8–9)
- [ ] Explanation, formula, "surprised me" list.
### Part 4: 4 more simulation types (days 10–13)
- [ ] Sideways throw, sliding with friction, ball on a string (circle), shadow.
### Part 5: Chart + 30 cards + polish (days 14–16)
- [ ] 2×2 chart, write the cards, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| "But a feather falls slower!" | Cards say when air resistance is ignored; one card is *about* air resistance (feather vs hammer) |
| A wrong simulation teaches a wrong idea | Each sim is checked against the formula in a test (landing time, distance) |
| Players just pick "same time" every time | Cards are mixed so "same time" is right only sometimes |
| Animation is choppy on old phones | Simple shapes, 30 fps is enough, time-based (not frame-based) motion |
| Not enough cards | Start with 10 in 2 topics; the formulas are reused |

## 11. Demo idea
"Bowling ball or tennis ball?" → pick bowling ball, 80% sure → slow motion: both hit the floor together at 0.64 s → "😮 Added to Surprised me" → the chart: "When you're sure, you're right 67% of the time."

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
