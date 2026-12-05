# 🥛 Use-It-Up — full plan

## 1. One-sentence pitch
**Use-It-Up is a picture of your fridge on your phone: food changes from green to yellow to red as it gets close to expiring, so you eat it before it goes in the bin.**

## 2. Who it's for
A student who shops once a week, forgets what's at the back of the fridge, and throws food away (and money with it).

## 3. Why it works (from the research)
- Households waste the equivalent of **over 1 billion meals a day**. Waste per person at home is similar in rich and poor countries, so it's a problem almost everyone has.
- Food gets wasted mostly because it's **forgotten** or **bought in too large amounts**. → the app makes expiry *visible* (colours) and asks *why* something was binned, so you buy smarter.
- Sources: [research.md → Food](../research.md#3-food--cooking)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (flexbox shelves, grid for presets) |
| Logic | Plain JavaScript (`app.js`, `fridge.js`, `presets.js`, `stats.js`) |
| Saving | `localStorage` |
| Dates | JavaScript `Date`, "days left" = whole days between today and expiry |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Quick add from **12 presets** with typical shelf life (milk 7 d, eggs 21 d, bread 5 d, chicken 2 d…) + custom item with your own date. Tap several, add once.
2. Fridge view: items on 3 shelves, **sorted by days left**, coloured 🟢 4+ days · 🟡 2–3 days · 🔴 today/tomorrow · ⚫ expired.
3. "Eat first" strip at the top (all red items).
4. Tap an item → **Eaten** / **Binned** / **Still fine, +2 days**. Shows a simple idea to use it with another item you have.
5. Binned → one-tap reason (forgot / bought too much / didn't like / went bad early).
6. Shop check: list of what you already have, so you don't buy eggs twice; a warning from last month's waste.
7. Monthly score: eaten vs binned, used-up rate, most wasted item, main reason, zero-waste week streak.

**Version 2**
- Notifications in the morning for red items (PWA).
- Scan barcodes ([Open Food Facts](https://world.openfoodfacts.org/data) API) to get names.
- Share the fridge with flatmates (needs a backend, so it's a bigger step).
- Recipe search with [TheMealDB](https://www.themealdb.com/api.php) for red items.

**Food safety note:** presets are **rough guides**. The app always says "check the label and use your senses". It never tells someone that food is safe to eat.

## 6. Data (`localStorage` key `useItUp`)
```js
{
  items: [
    { id: "a1", name: "Chicken", emoji: "🍗", addedOn: "2026-12-04", expires: "2026-12-06",
      status: "in" /* in | eaten | binned */, closedOn: null, reason: null }
  ],
  customPresets: [ { name: "Kefir", emoji: "🥛", days: 10 } ],
  settings: { soonDays: 3 }
}
```
Keep eaten and binned items (`status` changes, not deleted) so the score and shop-check warnings work.

## 7. Key calculations
| What | How |
|---|---|
| Days left | `Math.round((dateOnly(expires) - dateOnly(today)) / 86400000)` (compare **dates only**, no hours) |
| Colour | `≤1` red · `≤3` yellow · else green · `<0` expired |
| Eat-first | items `in` with days left ≤ 1, sorted ascending |
| "Use with" idea | small list of pairs in `ideas.js`, e.g. chicken+greens → fried rice; banana → smoothie / pancakes |
| Used-up rate | eaten ÷ (eaten + binned) this month |
| Most wasted | count binned items by name, top 2 |
| Zero-waste week | a Monday–Sunday with 0 binned items and ≥ 3 eaten |

## 8. File structure (app repo)
```
use-it-up/
├── index.html    ← views: fridge, add, item sheet, binned reason, shop check, score
├── style.css
├── app.js        ← navigation + rendering
├── fridge.js     ← add / eat / bin / extend, days-left logic
├── presets.js    ← 12 presets with emoji + days
├── ideas.js      ← "use it with…" pairs
└── stats.js      ← monthly score
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Skeleton (days 1–2)
- [ ] 3 tabs (Fridge / Shop check / Score) + "+" button.
- [ ] Draw a fridge with 3 shelves using fake items.
- ✅ Done when it looks like a fridge on your phone.

### Part 2: Add items (days 3–4)
- [ ] Preset grid; multi-select; "expires" auto-filled, editable with `<input type="date">`.
- [ ] Custom item form.
- [ ] Save/load.
- ✅ Done when added items stay after refresh.

### Part 3: Colours & sorting (days 5–6)
- [ ] `daysLeft()`, `colourFor()`; sort items; fill shelves 4 per row.
- [ ] Eat-first strip.
- [ ] Test by changing the phone date or adding items with past dates.
- ✅ Done when colours match days left correctly.

### Part 4: Item actions (days 7–8)
- [ ] Bottom sheet: Eaten / Binned / +2 days.
- [ ] Binned reason screen.
- [ ] "Use with" idea if a matching pair exists.
- ✅ Done when items leave the fridge and are counted.

### Part 5: Shop check (day 9)
- [ ] List all `in` items with status pills.
- [ ] Warning: most-binned item last month + its top reason.

### Part 6: Score (days 10–12)
- [ ] Monthly counts, rate bar, most wasted, main reason, streak.
- [ ] Compare with last month.

### Part 7: Polish & publish (days 13–14)
- [ ] Empty fridge state ("Empty fridge! Time to shop 🛒").
- [ ] Food-safety note on first open.
- [ ] GitHub Pages + README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Wrong "days left" around midnight / time zones | Compare `YYYY-MM-DD` dates only, built from local time |
| Users trust presets too much | Label as guides; "check the label" text; easy to edit the date |
| Adding items is boring → people stop | Presets + multi-select keep it under 10 seconds |
| Forgetting to mark items eaten | Red items show a quick ✅ on long-press in v2 |

## 11. Demo idea
Add 6 items with presets in 5 seconds → show the coloured fridge → tap red chicken → idea "fried rice with greens" → Eaten → score goes up.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
