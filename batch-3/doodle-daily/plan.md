# 🎨 Doodle Daily — full plan

## 1. One-sentence pitch
**Doodle Daily gives you one random drawing prompt a day and a 10-minute timer. You draw with any pencil, snap a photo, and your drawings fill a wall, with a "Day 1 vs Day 30" comparison that shows you really are improving.**

## 2. Who it's for
A student who says "I can't draw" but would like a calm, creative break away from screens, with no art class, no expensive tools and no audience.

## 3. Why it works (from the research)
- A WHO review of **3,000+ studies** found the arts improve wellbeing and help prevent illness. Taking part in arts helps reduce anxiety, depression and stress.
- Honest limit: there's very little research on **drawing alone at home**, so the app promises a calm creative habit, not therapy.
- What makes people quit a creative habit is **not seeing progress**, the same lesson as Tempo Ladder (music). → Every 30 days the app repeats your day-1 prompt so you can compare.
- 10 minutes, any paper, no eraser = the smallest possible start.
- Sources: [research.md → Art](../research.md#5-art--drawing-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (dashed "paper" prompt card, conic-gradient timer, CSS grid wall) |
| Logic | Plain JavaScript (`app.js`, `prompts.js`, `timer.js`, `photos.js`, `wall.js`) |
| Photo | `<input type="file" accept="image/*" capture="environment">` → square crop + resize to 600 px on `<canvas>` → JPEG blob |
| Saving | **IndexedDB** for photos (a month of photos is too big for localStorage), `localStorage` for the small list |
| Then vs now | `<canvas>` puts two drawings side by side → `toBlob()` → download / share |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Today's prompt** from a list of 120 (objects, nature, faces, "draw with your other hand", "draw without lifting the pencil"…). 1 re-roll per day.
2. **10-minute timer** (5 / 10 / 20) with a drawing tip; the screen stays on (`navigator.wakeLock` where supported).
3. **Snap it**: photo → crop → save.
4. **Wall**: every day since you started as a grid of thumbnails; rest days show 😴.
5. **Then vs now**: every 30 days, the day-1 prompt comes back; side-by-side view, save as one image.
6. **Progress**: drawings, drawing time, favourite prompt types, next "then vs now" date.
7. **Rest days**: 2 per week, so there's no broken streak and no guilt.

**Version 2**
- Prompt packs: faces, perspective, "30 days of hands".
- Weekly "theme week" (7 prompts about one subject).
- Export the wall as a poster (canvas, A4).

**Not doing:** drawing *in* the app (paper is the point), likes, public gallery, AI feedback.

## 6. Data
`localStorage` key `doodleDaily`:
```js
{
  start: "2026-11-07",
  days: [
    { date: "2026-11-07", promptId: "mug",   photoId: "d1",  minutes: 10 },
    { date: "2026-11-12", rest: true },
    { date: "2026-12-06", promptId: "mug",   photoId: "d30", minutes: 10 }
  ],
  rerollsUsed: { date: "2026-12-06", n: 0 }
}
```
IndexedDB store `photos`: `{ id: "d30", blob }`.

## 7. Logic
| What | How | Example |
|---|---|---|
| Day number | days since `start` + 1 | 7 Nov → 6 Dec = **day 30** |
| Today's prompt | day number % 30 === 0 → the day-1 prompt; otherwise random, not used in the last 20 days | day 30 → "Your mug (again!)" |
| Rest days left | 2 − rest days in this Mon–Sun week | used 1 → "1 of 2" |
| Drawings | days with a `photoId` | 26 |
| Drawing time | sum of `minutes` | 26 × 10 = **4 h 20 m** |
| Next then-vs-now | `start` + 59 days (day 60) | **Tue 5 Jan** |

## 8. File structure (app repo)
```
doodle-daily/
├── index.html   ← views: today, timer, snap, wall, then-vs-now, progress
├── style.css
├── app.js
├── prompts.js   ← 120 prompts + tips
├── timer.js     ← timer + wake lock
├── photos.js    ← crop/resize + IndexedDB
└── wall.js      ← grid, then-vs-now canvas
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Prompts + timer (days 1–3)
- [ ] Prompt card, re-roll, timer ring, tips.
### Part 2: Photo + IndexedDB (days 4–6)
- [ ] Camera input, square crop, resize, save/load blobs.
- ✅ Done when a photo is still there after closing the browser.
### Part 3: Wall (days 7–8)
- [ ] Grid since start, rest days, tap to open a drawing.
### Part 4: Then vs now (days 9–10)
- [ ] Day-30 rule, side-by-side, export one image.
### Part 5: Progress + rest days (days 11–12)
- [ ] Stats, 2 rest days a week.
### Part 6: Polish (days 13–14)
- [ ] 120 prompts, empty states, GitHub Pages, README with your own wall.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| "My drawings are bad" | No sharing, no ratings; tips focus on *looking*; then-vs-now shows real progress |
| Photos use storage | Resize to 600 px JPEG (~60 KB) → a year is about 22 MB in IndexedDB |
| Clearing the browser deletes everything | "Back up" button: download a ZIP of the photos (v2) or the then-vs-now images |
| Boring prompts | Mix easy objects with playful rules (other hand, one line, 30 seconds) |
| Missed days feel like failure | Rest days, and no streak counter on the main screen |

## 11. Demo idea
Show the wall with 30 squares filling up, then tap **Then vs now**: the wobbly day-1 mug next to today's mug with a handle and steam.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
