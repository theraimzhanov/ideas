# 📦 Maybe Box — full plan

## 1. One-sentence pitch
**Maybe Box helps you declutter one thing a day: take a photo, swipe Keep, Go or Maybe, and anything you're unsure about goes into a real box with a 30-day timer, so the scary "but I might need it" decision becomes small and safe.**

## 2. Who it's for
Students in small rooms and shared flats (dorms, first apartment) with drawers full of cables, old clothes and "maybe one day" things, who feel stressed by the mess but never find a free Saturday to sort it all.

## 3. Why it works (from the research)
- In a UCLA study, people who described their home as **cluttered** had stress-hormone patterns that didn't fall in the evening. It's a link, not proof that clutter causes stress.
- Clutter and **procrastination** go together: sorting is a dull task people delay, which makes more clutter.
- → The app makes the task **tiny** (one thing a day, about 1 minute) and removes the hardest part: the final decision. **Maybe** is allowed, but it has a **deadline**.
- After 30 days in the box without opening it, most people find they didn't need the thing, and *they* decide, not the app.
- Honest limits: "clutter causes depression" is **not** what the research shows, so the app never says it. It's about a calmer room, not therapy.
- Sources: [research.md → Decluttering](../research.md#5-decluttering-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Photos | `<input type=file accept=image/* capture>`, resized to 600 px on `<canvas>`, stored in IndexedDB |
| Swipe | Pointer Events: left = Go, right = Keep, up = Maybe (+ 3 buttons) |
| Logic | Plain JavaScript (`app.js`, `things.js`, `maybe.js`, `stats.js`) |
| Saving | `localStorage` for the list, IndexedDB for photos |
| Reminder | one daily notification at a time you choose (optional) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **One thing a day**: a gentle prompt with ideas ("a cable you don't recognise", "a T-shirt you haven't worn this year").
2. **Photo + name** of the thing.
3. **Swipe**: ➡️ Keep · ⬅️ Go · ⬆️ Maybe.
4. **Go → where?** Donate · Sell · Give to a friend · Bin (recycle). A running "donate bag" count.
5. **Maybe Box**: the thing goes into a real box; the app shows days left (30).
6. **Time's up**: after 30 days, "You didn't open the box. Still need it?" → Keep or Let go.
7. **Progress**: things decided, let go (by where), money from selling, before/after photo of a shelf.

**Version 2**
- Room zones (desk, wardrobe, bag) with a % "done" for each.
- "Sell" list with a price and a reminder to post it.
- Flatmate mode for shared spaces.

**Not doing:** buying storage boxes, a shop, judgement ("you have too much!"), streaks that break.

## 6. Data
`localStorage` key `maybeBox`:
```js
{ things: [
    { id: 23, date: "2026-12-09", name: "old blue jacket", photo: "idb:23", choice: "go", where: "donate" },
    { id: 1, date: "2026-11-09", name: "film poster", photo: "idb:1", choice: "maybe", maybeUntil: "2026-12-09", final: "go", where: "bin" }, … ],
  soldMoney: 25, startDate: "2026-11-09" }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Decided | number of things | 23 |
| Counts now | Keep / Go / Maybe; a Maybe that ends counts as its final choice | 9 / 12 / 2 |
| Days left in the box | `maybeUntil − today` | lamp: 19 days |
| Time's up | `today ≥ maybeUntil` → ask | poster: 30 days, never opened |
| Let go by where | count of Go things per place | donate 6 · sell 2 · bin 3 · friend 1 = 12 |
| Daily rhythm | things / days since start, never a streak | 23 things in 31 days |
| Prompt of the day | random from 40 prompts, not repeated in 2 weeks | "a cable you don't recognise" |

## 8. File structure (app repo)
```
maybe-box/
├── index.html   ← views: today, swipe, where, maybe box, ask, progress
├── style.css
├── app.js
├── things.js    ← add, choose, counts (pure functions → easy to test)
├── maybe.js     ← timers, time's up
├── photos.js    ← resize + IndexedDB
├── swipe.js
└── prompts.js   ← 40 "one thing" prompts
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Photo + list (days 1–3)
- [ ] Take a photo, resize, save in IndexedDB, show a list of things.
### Part 2: Swipe + where (days 4–5)
- [ ] Swipe left/right/up, buttons, "where?" sheet.
- ✅ Done when a Go → Donate thing appears in the donate bag count.
### Part 3: Maybe Box (days 6–8)
- [ ] 30-day timers, days left, time's up question, final choice.
### Part 4: Progress (days 9–10)
- [ ] Counts, let go by where, money, before/after photos, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Photos fill the phone storage | Resize to 600 px (~60 KB each); delete photos of things that left |
| Regret ("I threw away something I needed") | Maybe exists for this; "Go" asks once more for things marked *important* (documents, chargers in use) |
| Forgetting the real box | First Maybe shows "put it in a real box now 📦" with a picture |
| Boring after 2 weeks | 40 prompts, room zones in v2, before/after photos are motivating |
| Feels like judgement | Keep is always a fine choice; the app never counts "too much" |

## 11. Demo idea
Prompt: "a piece of clothing you haven't worn this year" → photo of an old jacket → swipe left → Donate → "donate bag: 3 things" → open the Maybe Box: the poster's 30 days are up → "Still need it?" → Let go → progress: 12 things let go, €25 from selling.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
