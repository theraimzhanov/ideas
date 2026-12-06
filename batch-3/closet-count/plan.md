# 👕 Closet Count — full plan

## 1. One-sentence pitch
**Closet Count lets you tap what you wore today in 10 seconds, then shows the cost per wear of every item, the clothes you've forgotten, and how much of your closet you *really* use, measured from your own data instead of a myth.**

## 2. Who it's for
A student with a full wardrobe and "nothing to wear", who buys new clothes often (sometimes because of social media) and wants to save money or shop more sustainably.

## 3. Why it works (from the research)
- In one survey, women said **at least a third** of their wardrobe is never worn. In one app's data, the average item was worn only about **7 times**.
- The famous "we wear 20% of our clothes" has **no real study** behind it, so the app *measures your own number* instead of repeating a myth.
- **Cost per wear** (price ÷ wears) is a simple idea that changes how you see a "cheap" item you never wear and an "expensive" one you wear every week.
- It pairs well with **Cool-Off Cart** (batch 2): both slow down impulse buying.
- Sources: [research.md → Fashion](../research.md#3-fashion--clothes-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS grid (closet grid, filter chips) |
| Logic | Plain JavaScript (`app.js`, `closet.js`, `wears.js`, `stats.js`, `challenge.js`) |
| Photos | `<input type="file" accept="image/*" capture="environment">`, square-cropped and resized to 300 px on a `<canvas>`, saved in **IndexedDB** |
| Saving | `localStorage` (items + wears) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Add an item: photo (or emoji), name, type (top / bottom / shoes / outer / other), price (optional), date bought.
2. **Today I wore…**: grid of items, "Recent" first, tap to select, save. Can also fix yesterday.
3. **Closet**: filter by type, sort by cost per wear, wears, or "last worn".
4. **Item page**: wears, cost per wear, last worn, goal "under $2 per wear → X more wears".
5. **Forgotten clothes**: not worn in 60+ days (or never). "Wear one this week" / move to donate-sell pile.
6. **Shop your closet** challenge: 30 days, no new clothes; counts different items worn and forgotten ones rescued.
7. **Stats**: % of closet worn in the last 60 days, most worn, best and worst cost per wear.
8. Currency setting (any symbol).

**Version 2**
- Outfit photos (a whole look), "what did I wear last time I met X?".
- Season tags (hide summer clothes in winter from the "forgotten" list).
- Export the donate pile as a list to post on a marketplace.

**Not doing:** shopping links, AI outfit suggestions, social sharing.

## 6. Data
`localStorage` key `closetCount`:
```js
{
  items: [
    { id: "i7", name: "Denim jacket", type: "outer", price: 60, bought: "2026-09-10",
      photoId: "ph7", pile: false }
  ],
  wears: [
    { date: "2026-12-06", items: ["i1", "i4", "i9", "i7"] }   // one entry per day
  ],
  challenge: { start: "2026-11-25", days: 30, newClothes: 0 },
  settings: { currency: "$", forgottenDays: 60, goalPerWear: 2 }
}
```
**Nothing derived is saved.** Wear counts, cost per wear, last worn and stats come from `wears`.

## 7. Calculations
| What | Formula | Example |
|---|---|---|
| Wears of an item | number of days in `wears` that include its id | Denim jacket: 12 |
| Cost per wear | `price / max(wears, 1)` | 60 / 12 = **$5.00** |
| Wears needed for goal | `ceil(price / goal) − wears` | ceil(60 / 2) − 12 = **18** |
| Forgotten | last worn > 60 days ago, or never worn and bought > 60 days ago | 14 items |
| % used | items worn in last 60 days / all items (not in pile) | 27 / 41 = **66%** |
| Challenge day | days since start + 1 | 25 Nov → 6 Dec = day **12** |

## 8. File structure (app repo)
```
closet-count/
├── index.html    ← views: today, closet, item, forgotten, challenge, stats
├── style.css
├── app.js
├── closet.js     ← add/edit items, photos (IndexedDB)
├── wears.js      ← save today's outfit, counts, last worn
├── stats.js      ← cost per wear, % used, forgotten
└── challenge.js
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Items (days 1–3)
- [ ] Add-item form, emoji fallback, closet grid with filters.
### Part 2: Today I wore (days 4–5)
- [ ] Select + save, one entry per day, edit yesterday.
- ✅ Done when wear counts go up after saving.
### Part 3: Item page + cost per wear (days 6–7)
- [ ] Wears, cost per wear, goal bar, sort by cost per wear.
### Part 4: Photos (days 8–9)
- [ ] Camera input, square crop, IndexedDB.
### Part 5: Forgotten + stats (days 10–11)
- [ ] Forgotten list, donate/sell pile, % used, most worn.
### Part 6: Challenge + polish (days 12–13)
- [ ] 30-day challenge, empty states, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Adding 40+ items is boring | Emoji + name is enough to start; add photos later; "Recent" items first |
| Forgetting to log | It takes 10 seconds; you can log yesterday too |
| Underwear, socks etc. clutter the grid | Suggest skipping them, or an "always" category that isn't counted |
| Seasonal clothes look "forgotten" | v2 season tags; v1 lets you snooze an item for 3 months |
| Photos fill storage | Resize to 300 px, use IndexedDB |

## 11. Demo idea
Tap 4 items → save → open the denim jacket: "$5.00 per wear, 18 more wears to get under $2". Then show the stats: "14 items (34%) are sleeping", and the forgotten list.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
