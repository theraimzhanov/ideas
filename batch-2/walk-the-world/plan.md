# 🗺️ Walk the World — full plan

## 1. One-sentence pitch
**Walk the World turns every minute you move into one kilometre on a famous route, like the Silk Road from Xi'an to Bukhara, unlocking a postcard at each city you reach.**

## 2. Who it's for
A student who knows they should move more but doesn't like gyms, step-counter competitions or body photos, and who likes travel and collecting things.

## 3. Why it works (from the research)
- Students doing **2.5+ hours of exercise a week** had a lower risk of depression and anxiety (53,362 students). The WHO recommends adults get **at least 150–300 minutes** of moderate activity a week.
- Higher anxiety goes with less activity, and some students avoid gyms because of body-image worries.
- → The app counts **any** movement (walk, dance, yoga, football) in **minutes**, not steps or calories, and makes it a journey instead of a scoreboard.
- Sources: [research.md → Fitness](../research.md#7-health--fitness)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `log.js`, `route.js`, `week.js`) |
| Saving | `localStorage` |
| Map | **Inline SVG** (route line + dots); no map library needed in v1 |
| Route data | `routes.js`: stops with name, km from start, emoji, fact |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Pick a route: **Silk Road** (Xi'an → Bukhara, 8 stops, ≈4,160 km) or **Paris → Rome** (6 stops, ≈1,280 km).
2. Log movement: activity type + minutes (quick buttons 10/20/30/45 or type). 1 min = 1 km.
3. Journey screen: SVG route with walked part coloured, walker icon at your position, next stop + km left, weekly ring.
4. Arrive at a stop → postcard with a short, checked fun fact.
5. Postcards collection (locked ones greyed with km to go).
6. Week screen: minutes per day, total vs 150, activity mix, weeks-in-a-row streak.
7. Edit/delete a log (mistakes happen).

**Version 2**
- More routes + "my own route" (choose cities; distances calculated with the haversine formula).
- Real map with Leaflet + OpenStreetMap.
- Import steps from a phone health app (hard on the web, so it's a stretch goal).

**Not doing:** calories, weight, body photos, leaderboards.

## 6. Route data (example)
Distances are **straight-line (great-circle) distances between stops**, calculated with the haversine formula and rounded. Real roads are longer; the app says so.

| Stop | km from start |
|---|---|
| Xi'an | 0 |
| Lanzhou | 502 |
| Dunhuang | 1,423 |
| Turpan | 1,975 |
| Kashgar | 3,144 |
| Osh | 3,440 |
| Samarkand | 3,946 |
| Bukhara | 4,164 |

```js
// routes.js
export const SILK_ROAD = {
  id: "silk", name: "The Silk Road",
  stops: [
    { name: "Xi'an",    km: 0,    emoji: "🏯", fact: "Starting point of the Silk Road trade routes in China." },
    { name: "Lanzhou",  km: 502,  emoji: "🌉", fact: "A city on the Yellow River." },
    { name: "Dunhuang", km: 1423, emoji: "🏜️", fact: "Oasis town near the Mogao Caves, a UNESCO World Heritage Site." }
    // …
  ]
};
```
**Write facts yourself and double-check each one.** Short and simple is better than impressive and wrong.

## 7. Data (`localStorage` key `walkTheWorld`)
```js
{
  routeId: "silk",
  startedOn: "2026-09-04",
  logs: [ { id: "l1", date: "2026-12-05", type: "walk", min: 45 } ],
  arrived: { "Lanzhou": "2026-10-14" },   // date each stop was reached (for postcards)
  settings: { weeklyGoal: 150 }
}
```
Total km = sum of minutes. Position, next stop, % done: all calculated.

## 8. Key calculations
| What | How |
|---|---|
| Total km | `logs.reduce((s,l) => s + l.min, 0)` |
| Next stop | first stop with `km > total` |
| Km left | `next.km - total` |
| Walker position on SVG | find the segment `(stopA, stopB)` you're on, `t = (total - A.km) / (B.km - A.km)`, then `x = A.x + t*(B.x - A.x)` (same for y) |
| New arrival | after saving a log, any stop with `km <= total` not yet in `arrived` → show postcard |
| Weeks to next stop | `kmLeft / average minutes per week (last 4 weeks)` |
| Streak | consecutive past weeks with `≥ weeklyGoal` minutes |

## 9. File structure (app repo)
```
walk-the-world/
├── index.html   ← views: journey, log, postcard, postcards, routes, week
├── style.css
├── app.js
├── routes.js    ← route data (stops, km, SVG x/y, facts)
├── log.js       ← add/edit/delete logs, totals
├── route.js     ← position, next stop, arrivals, SVG drawing
└── week.js      ← weekly bars, streak
```

## 10. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Route data + static map (days 1–3)
- [ ] Write `routes.js` for the Silk Road (8 stops, x/y for the SVG, facts).
- [ ] Draw the SVG: dashed line, dots, labels.
- ✅ Done when the route looks good on a phone.

### Part 2: Logging (days 4–5)
- [ ] Log form (type chips, minute buttons), save/load, edit/delete list.
- ✅ Done when total km is right after refresh.

### Part 3: Progress on the map (days 6–7)
- [ ] Coloured walked line + walker icon at the calculated position; next stop + km left.
- ✅ Done when adding 100 min moves the walker visibly.

### Part 4: Postcards (days 8–9)
- [ ] Arrival detection, postcard screen, collection with locked cards.

### Part 5: Week screen (days 10–11)
- [ ] Daily bars (Mon–Sun), goal ring, activity mix, streak.

### Part 6: Second route + route picker (day 12)
- [ ] Paris → Rome data; switching routes keeps logs but starts the new route at 0 km (or let the user choose).

### Part 7: Polish & publish (days 13–14)
- [ ] Empty state, small animations, GitHub Pages, README.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| "1 min = 1 km" feels fake | Say it openly: it's a game scale. The real goal is 150 min a week. |
| Wrong facts about places | Few, simple facts; check each with a reliable source |
| People log huge numbers | Max 300 min per log; it's personal anyway |
| Route politics/borders | Show cities only, no country borders |
| Too slow to reach stops → boredom | Short route (Paris → Rome) for beginners; weekly ring gives quick wins |

## 12. Demo idea
Show the map at 1,337 km → log 45-minute walk → walker moves → log 45 more → "You reached Dunhuang!" postcard.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
