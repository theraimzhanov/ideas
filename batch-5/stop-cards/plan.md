# 🚌 Stop Cards — full plan

## 1. One-sentence pitch
**Stop Cards turns your bus or metro ride into study time: tell it your route once (e.g. 12 stops, 35 minutes), and it splits your flashcards into small sets, one per stop, with a route line that fills up as you ride, all working offline.**

## 2. Who it's for
Students with a long trip to school or university (20–60 minutes each way) who lose that time scrolling, and who want short study tasks that fit between stops and work with no signal underground.

## 3. Why it works (from the research)
- A Politecnico di Milano study using **GPS data** found that longer trips to university **lowered grades**, rising up to about 15–20 minutes. In Toronto, **30%** of students travel an hour or more each way. Lost study time and tiredness are likely reasons.
- → The app can't shorten the trip, but it gives some of the time back with **tiny tasks**.
- **Self-testing** with flashcards beats re-reading (the testing effect, batch 4, g ≈ 0.67), and **spaced repetition** (Leitner boxes) brings back the cards you don't know.
- Short sets fit a ride where you're interrupted every few minutes; a **stop = a natural pause**.
- Honest limits: the app doesn't know your real position (no GPS in v1, to save battery and privacy). You tap "next stop" yourself.
- Sources: [research.md → The commute](../research.md#4-the-commute-) · [batch 4 learning science](../../batch-4/research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS; big buttons for one hand, works in a crowded bus |
| Offline | Service worker + cache (a PWA you add to the home screen) |
| Logic | Plain JavaScript (`app.js`, `route.js`, `deck.js`, `leitner.js`) |
| Cards | Make in the app, or paste "question ; answer" lines (one per line) |
| Saving | `localStorage` (IndexedDB if decks get big) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Route**: name, number of stops, minutes (e.g. Home → Campus, 12 stops, 35 min).
2. **Decks**: add cards or paste lines; pick today's deck.
3. **Split**: cards per stop = `ceil(cards / stops)`; cards you don't know come first.
4. **Ride mode**: question → "Show answer" → **Knew it / Not yet**; after the stop's cards, "Next stop" moves you along the route line.
5. **Route line**: stops as dots, filled when done, with cards and % known so far.
6. **Arrived**: summary + Leitner boxes (box 1 = again tomorrow, box 2 = in 3 days, box 3 = in a week).
7. **Offline** after the first visit.

**Version 2**
- GPS "you're near stop 7" (optional).
- Audio mode for standing in a full bus (the phone reads the question, you answer out loud).
- Share a deck by link with classmates on the same course.

**Not doing:** timetables, live bus times, ads, social feed.

## 6. Data
`localStorage` key `stopCards`:
```js
{ routes: [ { id: "r1", name: "Home → Campus", stops: 12, minutes: 35 } ],
  decks: [ { id: "bio4", name: "Biology ch. 4", cards: [
      { q: "What is the active site?", a: "The part of an enzyme where the substrate binds", box: 2, due: "2026-12-12" }, … ] } ],
  rides: [ { date: "2026-12-09", route: "r1", deck: "bio4", done: 36, known: 29 } ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Cards per stop | `ceil(cards today / stops)` | 36 / 12 = **3** |
| Cards today | due cards first, then new ones, max `stops × 3` | 36 |
| Leitner | Knew it → box + 1 (max 3); Not yet → box 1 | box 1 → tomorrow, 2 → 3 days, 3 → 7 days |
| Progress | stops done / stops | 7 / 12 |
| Known so far | known / cards done | 17 / 21 = **81%** |
| End of ride | done = all cards, known count, boxes | 36 done, 29 known, 7 back to box 1 |
| Minutes per stop | minutes / stops (shown on setup) | 35 / 12 ≈ **3 min** → 1 min per card |

## 8. File structure (app repo)
```
stop-cards/
├── index.html    ← views: home, route setup, ride, answer, route line, arrived
├── style.css
├── app.js
├── route.js      ← split cards into stops (pure functions → easy to test)
├── leitner.js    ← boxes, due dates
├── deck.js       ← add/paste cards
├── sw.js         ← offline cache
└── manifest.json ← "add to home screen"
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Cards (days 1–3)
- [ ] Deck list, add card, paste "q ; a" lines, card flip.
### Part 2: Route + ride (days 4–6)
- [ ] Route setup, split into stops, ride mode, Knew it / Not yet, next stop.
- ✅ Done when 36 cards and 12 stops give 3 cards per stop.
### Part 3: Route line + Leitner (days 7–8)
- [ ] Route line with filled dots, % known, boxes and due dates, arrived summary.
### Part 4: Offline (days 9–10)
- [ ] Service worker, manifest, test in airplane mode, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| No signal underground | Everything is cached; nothing needs the internet after the first visit |
| You lose your place when the bus brakes | Every answer is saved at once; reopen = same card |
| Motion sickness when reading | Short cards, big text, audio mode in v2; "look out of the window between stops" tip |
| Not enough cards | Paste from notes; starter decks (capitals, English verbs) |
| Stops don't match your trip | "Skip stop" and "add stop" buttons during the ride |

## 11. Demo idea
Set "Home → Campus, 12 stops, 35 min" → pick Biology ch. 4 (36 cards) → "3 cards per stop" → answer 3 cards → tap "Next stop" → the bus icon moves one dot along the route line → turn on airplane mode: it still works.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
