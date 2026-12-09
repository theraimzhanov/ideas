# 🫀 Body Pin — full plan

## 1. One-sentence pitch
**Body Pin asks you to drag an organ (heart, liver, kidneys…) onto an outline of a body, then shows where it really is and how many centimetres off you were, so you learn your own anatomy by testing yourself, the same test researchers used.**

## 2. Who it's for
A school student in biology, a first-year nursing, sports or medical student, or anyone who just wants to know where their liver actually is ("is my heart on the left?").

## 3. Why it works (from the research)
- In a UK survey of 722 people, only **46.5%** placed the **heart** correctly on a body outline, and knowledge hadn't improved in 30 years.
- People in these studies were **eager to learn** anatomy despite low scores.
- Placing the organ yourself is **retrieval practice** (a recall test), which beats looking at a labelled diagram.
- → The research test itself becomes the game, with a **distance score** instead of right/wrong.
- Honest limit: the outline is simplified; real organ positions vary between people and with breathing. The app says "about" and shows a zone, not a point.
- Sources: [research.md → Human body](../research.md#5-the-human-body-) · [learning science](../research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Body + organs | Hand-made **SVG** (a body outline 340 px tall = 170 cm, so **2 px = 1 cm**) |
| Drag and drop | Pointer Events |
| Logic | Plain JavaScript (`app.js`, `parts.js`, `round.js`, `score.js`) |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

Organ shapes can be drawn by you in a free editor (Inkscape, Figma) or simplified from public-domain anatomy drawings (Wikimedia Commons, check each licence).

## 5. Features
**Version 1 (must have)**
1. **Today's 5**: five body parts from your current level.
2. **Drop it**: drag the organ chip onto the body outline. A reminder: *your* left is the picture's right.
3. **Reveal**: the real position glows, a line shows the distance in cm, points (0–100), and one fact.
4. **Round summary**: 5 results, total out of 500.
5. **Levels**: Organs (12) → Bones (12) → Muscles (12). Front and back views.
6. **My body map**: each part coloured by your average (green / yellow / red).

**Version 2**
- "Which organ is this?" reverse mode: a zone glows, you name it.
- Body systems mode (digestion path: mouth → stomach → small intestine…).
- A printable sheet for class.

**Not doing:** medical advice, symptoms, realistic gory pictures.

## 6. Data
`parts.js`:
```js
{ id: "liver", name: "Liver", level: "organs", view: "front",
  x: 86, y: 125,          // centre in SVG px (2 px = 1 cm); body midline x = 100
  rx: 14, ry: 9,          // the glowing zone
  fact: "The liver is the biggest organ inside your body. It sits on your RIGHT, under the ribs." }
```
`localStorage` key `bodyPin`:
```js
{ rounds: { "2026-12-09": [ { id: "liver", cm: 11, pts: 0 }, { id: "heart", cm: 2, pts: 80 }, … ] },
  avg: { liver: { sum: 0, n: 1 }, heart: { sum: 230, n: 3 } } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Distance | `cm = hypot(dropX − x, dropY − y) / 2` | liver: drop (108, 125) vs (86, 125) → 22 px = 11 cm |
| Points | `max(0, round(100 − 10 × cm))` | 2 cm → 80 · 11 cm → 0 |
| Inside the zone | if the drop is inside the ellipse, `cm = 0` → 100 points | lungs: 1 cm → 90 |
| Mirror mistake | if `sign(dropX − 100) ≠ sign(x − 100)` and the mirror point is within 3 cm → show "wrong side!" tip | liver dropped on the left |
| Round total | sum of 5, max 500 | 0 + 80 + 70 + 60 + 90 = 300 |
| Body map colour | average ≥ 80 green · 50–79 yellow · < 50 red | heart avg 77 → yellow |
| Level unlock | average ≥ 70 over the last 3 rounds | Bones open |

## 8. File structure (app repo)
```
body-pin/
├── index.html    ← views: today, drop, reveal, summary, map
├── style.css
├── app.js
├── body.svg      ← outline + organ shapes (front, back)
├── parts.js      ← 36 parts with x, y, zone, fact
├── score.js      ← distance, points, mirror check (pure functions → easy to test)
└── drag.js
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: The body (days 1–3)
- [ ] Draw the outline and 12 organ zones in SVG; check positions against 2 anatomy references.
### Part 2: Drag + reveal (days 4–7)
- [ ] Drag a chip, convert screen → SVG coordinates (`getScreenCTM().inverse()`), distance, glow, line, fact.
- ✅ Done when the liver dropped on the wrong side shows "wrong side!".
### Part 3: Round + summary (days 8–9)
- [ ] Today's 5, total, saving.
### Part 4: Levels + map (days 10–12)
- [ ] Bones and muscles, back view, body map colours.
### Part 5: Polish (days 13–14)
- [ ] Sounds (optional), GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Wrong anatomy in the drawing | Check each position against 2 sources (a textbook + an open anatomy atlas); credit them in the README |
| Left/right confusion | Big "YOUR left / YOUR right" labels on the outline; the mirror tip |
| Finger hides the drop point | The dragged chip floats 40 px above the finger, with a small target dot |
| Body differences (sex, size) | Use a neutral outline and say "about"; zones are generous |
| Squeamish users | Simple flat shapes and colours, no realistic pictures |

## 11. Demo idea
"Drop the liver" → drop it on the picture's right → "11 cm off, wrong side! The liver is on YOUR right" → "Drop the heart" → 2 cm off, 80 points → the body map turns green part by part.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
