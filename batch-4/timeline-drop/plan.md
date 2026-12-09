# 🏛️ Timeline Drop — full plan

## 1. One-sentence pitch
**Timeline Drop deals you 5 history event cards a day to drag into the right order, then shows the real years, so you practise recalling *when* and *in what order* things happened, and the cards you misplace come back sooner.**

## 2. Who it's for
A student with a history (or art history, literature, science history) exam who re-reads notes but mixes up which event came first. It is also nice for anyone who likes history trivia.

## 3. Why it works (from the research)
- Students who took a short-answer test after **history lectures** remembered more **a month later** than students who re-studied, and more than those who took a multiple-choice test.
- A classroom meta-analysis found a clear benefit of retrieval practice (about g = 0.67).
- → Putting cards in order is a **recall test**: you must remember, not recognise one right answer among four.
- Spaced repetition (Leitner boxes) brings back the cards you get wrong.
- Honest limit: ordering events trains *chronology*. It doesn't replace understanding *why* things happened, so each card has a one-line "why it matters".
- Sources: [research.md → History](../research.md#2-history-) · [learning science](../research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (cards, era colour bands) |
| Logic | Plain JavaScript (`app.js`, `decks.js`, `round.js`, `leitner.js`, `share.js`) |
| Drag and drop | **Pointer Events** (`pointerdown/move/up`), works with fingers and a mouse |
| Sharing a deck | Deck JSON compressed into the link with [lz-string](https://github.com/pieroxy/lz-string) (MIT), same idea as Fair Flat |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Decks**: 2 sample decks (World history 1400–1600, 20th century) + make your own.
2. **Today's round**: 5 cards chosen by the Leitner rules from one deck.
3. **Drag into order**: earliest at the top. Tap **Check**.
4. **Result**: real years, ✓/✗ for each card, how many *pairs* were in the right order (out of 10), and the "why it matters" line.
5. **Year guess bonus**: one card per round: move a slider to the year; see how many years off you were.
6. **Leitner boxes**: a card in the right place → next box; wrong place → Box 1.
7. **Make a card**: title, year (BCE allowed), "why it matters", era. **Share the deck** as a link.

**Version 2**
- "Who" mode: match a person to an event.
- A map mode (where it happened), linked to Map Darts.
- Class decks: a teacher shares one link with the class.

**Not doing:** long texts, video, accounts, ads.

## 6. Data
`decks` in `localStorage` key `timelineDrop`:
```js
{ decks: {
    "world-1400": { name: "World history 1400–1600", cards: [
      { id: "c01", title: "Gutenberg's printing press", year: 1440, approx: true,
        why: "Books became cheap, so ideas spread fast.", era: "Renaissance" },
      { id: "c02", title: "Fall of Constantinople", year: 1453, why: "End of the Byzantine Empire." },
      { id: "c03", title: "Columbus reaches the Americas", year: 1492, why: "Start of lasting contact between Europe and the Americas." },
      { id: "c04", title: "Luther's 95 Theses", year: 1517, why: "Start of the Protestant Reformation." },
      { id: "c05", title: "Magellan–Elcano voyage returns", year: 1522, why: "First trip around the world." }
      /* … 24 cards */ ] } },
  boxes: { "c03": { box: 1, due: "2026-12-10" }, "c01": { box: 3, due: "2026-12-13" } },
  rounds: [ { date: "2026-12-09", deck: "world-1400", pairs: 9, placed: 3, yearOff: 40 } ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Right place | card's position in your order == its position sorted by year | 3 of 5 |
| Pairs score | for all 10 pairs (i, j), count pairs where your order agrees with the years | swap Columbus ↔ Luther → 9/10 |
| Ties | two cards with the same year: either order counts as right | — |
| Leitner | right place → `box + 1` (max 5); wrong → Box 1; interval `[1, 2, 4, 8, 16][box − 1]` days | Box 2 → 3, due in 4 days |
| Today's 5 | due cards, lowest box first; fill with new cards from the deck | 3 due + 2 new |
| Year bonus | `off = |guess − year|`, points `max(0, 100 − off)` | 1480 vs 1440 → 40 off, 60 pts |
| Mastered | cards in Box 5 | 3 of 24 |

## 8. File structure (app repo)
```
timeline-drop/
├── index.html    ← views: decks, round, result, year, edit, progress
├── style.css
├── app.js
├── decks.js      ← sample decks + your own
├── round.js      ← pick 5, check order, pairs score (pure functions → easy to test)
├── leitner.js    ← boxes and due dates (reused from Bug Snack)
├── drag.js       ← pointer-events drag and drop
└── share.js      ← deck ⇄ link with lz-string
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Cards + drag (days 1–4)
- [ ] Show 5 cards, drag to reorder on a phone (Pointer Events), Check button.
- ✅ Done when reordering works smoothly with one finger.
### Part 2: Result (days 5–6)
- [ ] Real years, ✓/✗, pairs score, "why it matters".
### Part 3: Leitner + today's 5 (days 7–8)
- [ ] Boxes, due dates, picking cards.
### Part 4: Year bonus + deck editor (days 9–11)
- [ ] Slider, years off; add/edit cards; BCE years.
### Part 5: Sharing + progress (days 12–14)
- [ ] Deck link, progress screen, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Drag and drop is tricky on phones | Pointer Events + big cards; fallback ↑/↓ buttons on each card |
| Unknown exact years ("c. 1440") | `approx: true` shows "c. 1440", and the year bonus says "about 40 years off" |
| Writing decks takes time | 2 sample decks; students make their own from the syllabus (that's studying too) |
| Wrong facts in shared decks | Each card shows who made the deck; the sample decks list sources |
| Just memorising order of these 5 | Rounds mix cards, so the same 5 rarely appear together |

## 11. Demo idea
Drag 5 cards → Check → "9 of 10 pairs right: Columbus (1492) came before Luther (1517)" → year bonus: guess 1480 for the printing press → "40 years off" → open progress: the 1400s band is turning green.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
