# 🌍 Eco Bingo — full plan

## 1. One-sentence pitch
**Eco Bingo gives you a new 5×5 bingo card of tiny eco actions every Monday; tap the ones you did, and five in a row is BINGO.**

## 2. Who it's for
A student who worries about the climate but feels "what can *I* even do?", and who'd rather play a small game than read another scary article.

## 3. Why it works (from the research)
- **85%** of 16–25-year-olds are worried about climate change.
- Climate worry makes some youth act and others **freeze**. Researchers say young people need help turning concern into concrete action.
- → The app gives **small, concrete, doable** actions, a weekly finish line, and progress you can see. It never shows doom news.
- Sources: [research.md → Environment](../research.md#5-environment)

**Honest note:** one person's laundry won't fix the climate. The app's value is building habits and a feeling of agency, and it says so. It doesn't claim "you saved X kg of CO₂" because those numbers are rough and easy to get wrong.

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS grid (5×5) |
| Logic | Plain JavaScript (`app.js`, `card.js`, `actions.js`, `history.js`) |
| Saving | `localStorage` |
| Random card | Seeded shuffle (same card all week, even after refresh) |
| Share image | `<canvas>` → `toBlob()` → Web Share API (or download) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Weekly card: 24 random actions + FREE centre, new every Monday.
2. Tap a cell → sheet with the action, a short "why", **I did it** / **Swap** (3 swaps per week).
3. Bingo detection: 5 rows, 5 columns, 2 diagonals. Celebration on each new line.
4. "1 away from BINGO" hint.
5. History: past weeks (mini card picture), actions, bingos, streak (weeks with ≥ 5 actions).
6. Badges: first bingo, 2 lines, full card ("Planet Hero"), 5-week streak.
7. Actions library (60 built in) with on/off switches + add your own.
8. Share image of this week's card.

**Version 2**
- Play with friends (same card for a group, needs a backend).
- Themes for months (e.g. "Plastic-free July" cards).
- Reminder on Sunday evening: "1 day left!".

## 6. Data (`localStorage` key `ecoBingo`)
```js
{
  weeks: {
    "2026-11-30": {                 // Monday of the week = key
      cells: ["bike","cup","unplug", /* … 25 ids, index 12 = "free" */],
      done:  [0,1,5,6,9,10,11,12,13,17,20], // indexes marked (12 = free, always)
      swapsLeft: 2,
      linesSeen: 0                  // to celebrate each new line only once
    }
  },
  disabled: ["compost","carshare"],
  custom: [ { id: "c1", emoji: "🧃", text: "Bring lunch box", why: "" } ]
}
```
`actions.js` holds the 60 built-in actions: `{ id, emoji, text, how, why }`.

## 7. Key logic
| What | How |
|---|---|
| Week key | find this week's Monday in **local** time → `"YYYY-MM-DD"` |
| Same card all week | create once when the week key is new, then save it, so no re-shuffle on refresh |
| Shuffle | Fisher–Yates on enabled actions, take 24, insert `"free"` at index 12 |
| Lines | list of 12 index groups (5 rows, 5 cols, 2 diagonals); a line is complete if every index is in `done` |
| "1 away" | any line with exactly 4 done |
| Swap | replace a cell with a random enabled action not already on the card; `swapsLeft--` |
| Streak | count back from last week while `done.length - 1 >= 5` |
| Share image | draw the grid on a canvas with emoji + title, export PNG |

## 8. File structure (app repo)
```
eco-bingo/
├── index.html   ← views: card, history, actions
├── style.css
├── app.js       ← navigation + rendering
├── actions.js   ← 60 actions with emoji, how, why
├── card.js      ← new card, mark, swap, lines
├── history.js   ← streak, badges
└── share.js     ← canvas image
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Static card (days 1–2)
- [ ] 5×5 grid from a hard-coded list; FREE centre; tap toggles ✓.
- ✅ Done when it looks good on a phone and taps work.

### Part 2: Actions list + weekly card (days 3–4)
- [ ] Write 60 actions in `actions.js` (with a one-line "why").
- [ ] Week key + shuffle + save.
- ✅ Done when the card stays the same after refresh, and changes when you fake next Monday.

### Part 3: Bingo logic (days 5–6)
- [ ] Line groups, completion check, "1 away" hint.
- [ ] Celebration only for *new* lines.
- ✅ Done when all 12 lines are detected (test each one!).

### Part 4: Action sheet + swaps (day 7)
- [ ] Bottom sheet with how/why, I did it, Swap.

### Part 5: History + badges (days 8–10)
- [ ] Week list with mini grids, totals, streak, badges.

### Part 6: Actions settings + share (days 11–12)
- [ ] On/off switches (keep at least 30 on, otherwise there aren't enough actions to fill a card).
- [ ] Add custom action.
- [ ] Canvas share image.

### Part 7: Polish & publish (days 13–14)
- [ ] Confetti, empty states, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Actions don't fit everyone (no bike, no compost) | On/off switches + swaps + custom actions |
| Guilt / climate anxiety | Positive tone only; no doom stats; missing a week is fine |
| False CO₂ claims | Don't show CO₂ numbers; give plain-language "why" |
| Too few actions enabled | Minimum 30 enabled actions |
| Emoji look different on each phone | Fine for v1; that's normal |

## 11. Demo idea
Show a card one cell from a line → tap "Full-load laundry" → I did it → BINGO animation → share image.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
