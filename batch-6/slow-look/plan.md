# 🏛️ Slow Look — full plan

## 1. One-sentence pitch
**Slow Look turns any artwork into a 3-minute "eye quest" of 6 tiny tasks, like "find 3 hands", "where does the light come from?" and "give it a new title", so you look 6 times longer than the average visitor and keep a passport stamp for each piece.**

## 2. Who it's for
Students on a school trip or a free museum day who walk past everything in 20 minutes and remember nothing. Also art and history students who need to describe a work for class, and anyone who "doesn't get art".

## 3. Why it works (from the research)
- Visitors look at a famous artwork for **28.6 seconds on average** (median 21 s, most common 10 s), including reading the label and selfies, and that hasn't changed since 2001. → The app's goal is simple: **3 minutes on one work**.
- "Slow looking" events ask people to spend 10+ minutes on one piece. → Slow Look is a pocket, beginner version.
- The problem is **not looking**, not missing facts. → Tasks are for the eyes; the app shows almost no text about the art.
- Sources: [research.md → Museums](../research.md#4-museums--local-culture-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Photo of the work | `<input type=file accept=image/* capture>` (no flash note) |
| Pins on the photo | absolutely positioned dots in % of the image size |
| Timer ring | SVG circle with `stroke-dashoffset` |
| Logic | Plain JavaScript (`app.js`, `quest.js`, `passport.js`) |
| Saving | IndexedDB (photos + answers), `localStorage` (settings) |
| Offline | service worker (museums often have bad signal) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Start**: museum name (remembered), take a photo of the work or pick from your gallery.
2. **Quest of 6 tasks**, 30 seconds each (= 3 minutes), picked from 30 tasks in 3 kinds: **find** (tap pins on the photo), **think** (pick or type a short answer), **imagine** (one line).
3. **Timer ring** per task; "+30 s" if you want more time; "skip" is fine.
4. **Summary**: time spent vs the 28-second average, your pins and answers on one card.
5. **Passport**: one stamp per artwork, grouped by museum; total looking time and your longest look.

**Version 2**
- Look together: 2 friends do the same quest, then compare pins.
- Teacher packs: a fixed set of tasks for a class trip.
- Use any picture at home (art books, postcards).

**Not doing:** artwork recognition (needs an AI API), art history text, sharing photos of works publicly (copyright and museum rules).

## 6. Data
IndexedDB store `looks`:
```js
{ id: 7, museum: "City Art Museum", date: "2026-12-09", photo: Blob, title: "Mountain lake",
  secs: 180,
  answers: [ { task: "find-3-hands", pins: [[0.22,0.71],[0.31,0.69],[0.64,0.74]] },
             { task: "light-from", pins: [[0.86,0.12]] },
             { task: "one-second-before", text: "The boat just left the shore" },
             { task: "smallest-thing", pins: [[0.47,0.58]] },
             { task: "main-colour", choice: "blue" },
             { task: "new-title", text: "Waiting for the ferry" } ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Pick 6 tasks | 2 find + 2 think + 2 imagine, random, no repeats from the last look | find 3 hands · light from · one second before · smallest thing · main colour · new title |
| Quest time | 6 × 30 s, + 30 s per "more time" tap | 3:00 (or 4:30 with 3 taps) |
| Compare | `secs / 28.6` | 180 / 28.6 = **6.3× the average** → "about 6× longer" |
| Pins | `x / width`, `y / height` → 0–1, so they fit any screen size | (0.86, 0.12) = top right |
| Passport total | sum of `secs` | 6 × 180 + 270 = 1,350 s = **22 min 30 s** |
| Longest look | max `secs` | 270 s = **4:30** |

## 8. File structure (app repo)
```
slow-look/
├── index.html   ← views: start, task, summary, passport
├── style.css
├── app.js
├── tasks.json   ← 30 tasks with a kind and a type (pins / choice / text)
├── quest.js     ← pick tasks, timer, answers (pure functions → easy to test)
├── pins.js      ← tap → % position, draw pins
├── passport.js  ← stamps, totals, longest
└── sw.js        ← offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Tasks + timer (days 1–3)
- [ ] Write 30 tasks; quest picker; SVG ring timer with +30 s and skip.
### Part 2: Photo + pins (days 4–5)
- [ ] Take or pick a photo; tap to drop numbered pins; save in %.
### Part 3: Summary (days 6–7)
- [ ] Answers card; "6× longer than the average" line. Test: 180 s → 6.3×.
### Part 4: Passport + offline (days 8–10)
- [ ] Stamps by museum, totals, longest; service worker; GitHub Pages; try it in a real museum.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Photos not allowed in a museum | "No photo" mode: answer from looking only (pins become a list) |
| Flash or loud phone annoys others | A "museum mode" banner: no flash, silent, dim screen |
| Staring at the phone instead of the art | Tasks show for 3 s, then the screen dims to the ring; you look up, then tap answers |
| Tasks don't fit every work (no people in a landscape) | "Doesn't fit → new task" button, no penalty |
| Feels like homework | No scores or right answers, just your own answers and a stamp |

## 11. Demo idea
Hold up a postcard of a painting → "Start a Slow Look" → do 2 tasks live (drop 3 pins on hands, tap the light source) → jump to the summary: "3:00, about 6× longer than the 28-second average" → open the passport with 7 stamps.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
