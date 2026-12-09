# 🔧 Fixed It! — full plan

## 1. One-sentence pitch
**Fixed It! guides you through small repairs (a broken zip, a loose chair leg, a hole in your jeans) with photo steps, then puts each finished repair on your "Fixed wall" with the money you saved and the kilos you kept out of the bin, so you feel proud enough to fix the next thing.**

## 2. Who it's for
Students on a small budget who throw away or replace things that are only a little broken, and who think "I'm not handy". Also anyone who likes before/after photos.

## 3. Why it works (from the research)
- The **IKEA effect**: in four studies, people valued things they built themselves (IKEA boxes, origami, Lego) **almost as much as experts' work**, but **only if they finished** them (Norton, Mochon & Ariely 2012).
- → Finishing is everything. The app breaks a repair into **small steps** with a tick each, and a clear **"done"** moment (the after photo).
- → The **Fixed wall** turns finished repairs into a collection you're proud of, which gives a reason to fix the next thing.
- Money saved and kg kept out of the bin make the result concrete.
- Honest limits: the app only covers **safe beginner repairs** (textiles, furniture screws, glue, bags, glasses). No electrics, gas or anything plugged into the wall.
- Sources: [research.md → Repair & DIY](../research.md#8-repair--diy-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Photos | `<input type=file capture>`, resized on `<canvas>`, stored in IndexedDB |
| Logic | Plain JavaScript (`app.js`, `repairs.js`, `guides.js`, `wall.js`) |
| Guides | `guides.js`: 8 beginner guides written by hand (steps, tools, time) with own drawings |
| Share card | draw before/after + numbers on a `<canvas>` → PNG download / Web Share API |
| Saving | `localStorage` + IndexedDB |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **New repair**: before photo, "what's wrong?", category (clothes, furniture, shoes, bags, glasses, other).
2. **Guide match**: if it fits one of the **8 beginner guides** (sew a button, fix a zip slider, patch jeans, tighten a chair, glue a shoe sole, fix a backpack strap, tighten glasses, sew a seam), show it; else "my own steps".
3. **Steps** with ticks, tools list, a timer and an optional photo per step.
4. **Done**: after photo, "what would a new one cost?" and weight (pre-filled per category).
5. **Fixed wall**: a grid of before/after cards; totals: things fixed, € saved, kg kept out of the bin.
6. **Share card**: one image with before/after and your totals.

**Version 2**
- Ask a friend: share a "help me fix this" link with the photo.
- Local repair-café finder (list made by hand).
- Badges per category ("Zip master").

**Not doing:** electrical repairs, a shop, sponsored tools, tutorials for dangerous jobs.

## 6. Data
`localStorage` key `fixedIt`:
```js
{ repairs: [
    { id: 7, title: "Hoodie zip", cat: "clothes", guide: "zip-slider", before: "idb:7b", after: "idb:7a",
      steps: [true, true, true, true, true], minutes: 18, newPrice: 30, kg: 0.5, done: "2026-12-09" },
    { id: 2, title: "Desk chair leg", cat: "furniture", newPrice: 25, kg: 3.5, done: "2026-10-12" }, … ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| € saved | sum of `newPrice` of finished repairs | 40 + 25 + 35 + 30 + 10 + 8 = **€148** (6 fixes) |
| kg kept | sum of `kg` | 0.6 + 3.5 + 0.8 + 0.7 + 1.2 + 0.03 ≈ **6.8 kg** |
| After the hoodie | + €30, + 0.5 kg | 7 fixes · **€178** · **7.3 kg** |
| Default weight | by category if you don't know | clothes 0.5 · shoes 0.8 · chair 3.5 |
| Guide match | keywords in "what's wrong" + category | "zip" + clothes → zip-slider guide |
| Steps done | ticks / steps | 3 / 5 |
| Unfinished nudge | a repair with steps started but not done for 7 days | "finish your hoodie? 2 steps left" |

## 8. File structure (app repo)
```
fixed-it/
├── index.html   ← views: wall, new repair, steps, done, guides, share
├── style.css
├── app.js
├── repairs.js   ← add, steps, totals (pure functions → easy to test)
├── guides.js    ← 8 beginner guides
├── photos.js    ← resize + IndexedDB
├── share.js     ← canvas share card
└── img/         ← own step drawings (SVG)
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Repairs + photos (days 1–4)
- [ ] New repair with before photo, list of repairs, IndexedDB.
### Part 2: Guides + steps (days 5–8)
- [ ] Write 8 guides with drawings; steps with ticks and timer; guide match.
- ✅ Done when "zip" + clothes opens the zip guide and 5 ticks finish it.
### Part 3: Done + wall (days 9–11)
- [ ] After photo, price and kg, the wall grid and totals.
### Part 4: Share + polish (days 12–14)
- [ ] Canvas share card, unfinished nudge, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Unsafe repairs | Only 8 safe guides; "other" repairs show a warning list (no electrics, gas, car brakes) |
| Guides are wrong or unclear | Test each guide yourself with photos; ask a friend to follow it |
| "New price" is a guess | Make it clear it's your estimate; round numbers |
| Photos fill storage | Resize to 600 px; only before/after kept after finishing |
| Giving up halfway | Unfinished nudge after 7 days; small steps; the wall shows "almost done" items |

## 11. Demo idea
Before photo of a hoodie with a zip that won't close → the app suggests "Fix a zip slider (15 min, pliers)" → tick 5 steps → after photo → the hoodie flies onto the Fixed wall → "7 things fixed · €178 saved · 7.3 kg kept out of the bin" → share card.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
