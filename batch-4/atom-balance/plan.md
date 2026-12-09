# ⚖️ Atom Balance — full plan

## 1. One-sentence pitch
**Atom Balance shows each chemical equation as pictures of atoms with a seesaw for every element: you add or remove whole molecules until every seesaw is level, and the small numbers (subscripts) are padlocked, so you learn to balance equations the right way.**

## 2. Who it's for
A school student starting chemistry (age 13–17) or a first-year student who can "do the trick" but doesn't really see what balancing means. Also good for a tutor to use with a student.

## 3. Why it works (from the research)
- Students who can balance equations still often **change the subscripts** (H₂O → H₂O₂) to make it work, which changes the substance (Yarroch 1985).
- College students confuse **subscripts and coefficients** (Chemistry Education Research and Practice, 2012).
- Even future chemistry teachers can follow the procedure without understanding it (Education Sciences, 2024).
- → The app **shows atoms** (particles), not just symbols, and **blocks** the most common mistake with a padlock that explains itself.
- Honest limit: a 2024 study found particle-picture applets didn't clearly improve balancing *on their own*. So the app also asks you to write the counts, and gives the "why" each time.
- Sources: [research.md → Chemistry](../research.md#4-chemistry-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (atoms as circles; seesaw tilt with `transform: rotate`) |
| Logic | Plain JavaScript (`app.js`, `equations.js`, `parse.js`, `balance.js`, `levels.js`) |
| Formulas | Plain HTML `<sub>`; a tiny parser turns `"CH4"` into `{C: 1, H: 4}` (and `"Ca(OH)2"` into `{Ca: 1, O: 2, H: 2}`) |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Levels**: 4 levels × 10 equations (simple → burning → brackets → harder).
2. **Balance screen**: molecules drawn as atoms; **+ / −** under each molecule changes its coefficient (1–9).
3. **Seesaws**: one per element with the count on each side; it tilts to the heavier side and turns green when level.
4. **Padlock 🔒**: tapping a subscript shows why it's locked ("H₂O₂ is hydrogen peroxide, not water").
5. **Hints** (up to 2): "Start with the element that is in only one molecule on each side."
6. **Balanced!**: stars (3 with no hints, 2 with one, 1 with two), a real-life note about the reaction.
7. Progress: stars per level, your "tricky elements".

**Version 2**
- Write mode: type the coefficients without pictures (for the exam).
- Ionic equations and states (s), (l), (g), (aq).
- "Make your own equation" for teachers, shared by link.

**Not doing:** a full chemistry course, reaction prediction, timers.

## 6. Data
`equations.js`:
```js
{ id: "b03", level: 2, left: ["CH4", "O2"], right: ["CO2", "H2O"],
  answer: [1, 2, 1, 2],
  name: "Burning methane",
  life: "This is what happens in a gas stove: methane + oxygen → carbon dioxide + water." }
```
`localStorage` key `atomBalance`:
```js
{ done: { "b03": { stars: 3, hints: 0, moves: 2 } }, tricky: { O: 5, H: 2 } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Atom count of a molecule | `parse("CH4")` → `{C: 1, H: 4}` | `Ca(OH)2` → `{Ca: 1, O: 2, H: 2}` |
| Side total | sum over molecules of `coefficient × count` | 1 CO₂ + 2 H₂O → O = 2 + 2 = 4 |
| Seesaw | left − right per element; 0 = level (green) | O: 2 vs 4 → tilts right |
| Balanced | every element level **and** coefficients have no common factor > 1 | 2, 4, 2, 4 → "simplify: divide by 2" |
| Stars | 3 − hints used (min 1) | 0 hints → ★★★ |
| Tricky element | +1 for an element that was unbalanced when you asked for a hint or pressed Check | O: 5 times |
| Check answer | any coefficients that balance are right, not only `answer` | — |

## 8. File structure (app repo)
```
atom-balance/
├── index.html     ← views: levels, balance, lock, hint, done, progress
├── style.css      ← atoms (C black, H white, O red, N blue, Cl green, Na purple…)
├── app.js
├── parse.js       ← formula → atom counts (with brackets)  ← test well!
├── balance.js     ← totals, seesaws, balanced?, gcd
├── equations.js   ← 40 equations
└── levels.js
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Parser + counts (days 1–3)
- [ ] `parse.js` with tests: H2O, CO2, Ca(OH)2, Al2(SO4)3.
- ✅ Done when all tests pass.
### Part 2: Balance screen (days 4–7)
- [ ] Draw molecules as atoms, + / − buttons, live counts.
### Part 3: Seesaws + check (days 8–10)
- [ ] One seesaw per element, tilt animation, balanced + gcd rule, stars.
### Part 4: Padlock + hints (days 11–12)
- [ ] Lock explanations (a short list per common molecule), 2 hints per equation.
### Part 5: Levels + progress (days 13–16)
- [ ] 40 equations, level unlock (7 of 10 done), progress screen, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Big molecules (Al₂(SO₄)₃) have too many atoms to draw | Show atoms up to 12 per molecule; above that show "×3" groups |
| Guessing by tapping randomly | Stars drop only with hints, but "moves" are counted, and the hint explains a method |
| Wrong equation data | Every equation is checked by `balance.js` with its own `answer` in a test |
| Only pictures, not exam skills | v2 write mode; the done screen always shows the written equation |
| Colours for colour-blind users | Each atom also shows its letter |

## 11. Demo idea
CH₄ + O₂ → CO₂ + H₂O → tap + on H₂O (H level) → the O seesaw tips right → tap the "2" in O₂: 🔒 "you'd make ozone" → tap + on O₂ → all seesaws level → ★★★ "this is your gas stove".

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
