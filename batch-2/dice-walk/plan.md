# 🎲 Dice Walk — full plan

## 1. One-sentence pitch
**Dice Walk rolls three dice (a direction, a time and a mission) and turns a boring afternoon into a 30-minute adventure in your own city, with your route and a photo saved in a logbook.**

## 2. Who it's for
A student who spends free time scrolling in their room, maybe new to the city, who'd like to go out but needs a small, playful push and no planning.

## 3. Why it works (from the research)
- People aged **13–29 report the highest loneliness of any age group** (WHO), and many young people prefer scrolling to going out.
- Small, low-effort reasons to go outside, explore and notice things are easier to start than "make plans with people".
- Walking also adds to the weekly activity minutes (see Walk the World).
- Sources: [research.md → Travel & local](../research.md#10-travel--local-exploring)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (dice roll animation with CSS transforms) |
| Logic | Plain JavaScript (`app.js`, `dice.js`, `walk.js`, `compass.js`, `logbook.js`, `safety.js`) |
| Location + distance | **Geolocation API** `watchPosition` + haversine formula |
| Compass | **DeviceOrientation** events (iPhone needs a permission tap; fallback: text direction only) |
| Map | **[Leaflet](https://leafletjs.com/)** + OpenStreetMap tiles (show attribution, follow the tile usage policy) |
| Daylight | **[SunCalc](https://github.com/mourner/suncalc)** (small, open-source) for sunset time at your location |
| Photo | `<input type="file" accept="image/*" capture="environment">`, resized; stored in **IndexedDB** |
| Saving | `localStorage` (logbook text + routes), IndexedDB (photos) |
| Hosting | GitHub Pages (HTTPS required for location and camera) |

## 5. Features
**Version 1 (must have)**
1. Choose time: 15 / 30 / 60 min.
2. Roll: 3 dice animate → **direction** (8 compass directions), **walk-out time** (a share of the chosen time), **mission** (from 50+ missions).
3. 2 re-rolls per adventure (if you don't like the result).
4. Walking screen: compass arrow (if available), countdown, metres walked, mission reminder, "Found it!" / End.
5. Mission complete: photo (optional), short note, map of the route (out + back), distance & time, 1–5 star rating.
6. Logbook: all adventures with photo, mission, direction, km, rating; totals.
7. Safety: daylight-only rolling (blocked after sunset, using SunCalc), max distance setting, warnings, "location never leaves your phone".

**Version 2**
- Mission packs (photo, food, history, nature, "talk to someone" for brave mode).
- "Walk with a friend" mode: same roll on two phones using a shared code (seeded random, no server needed!).
- Badges (10 adventures, every direction done, 5 km total).

**Not doing:** sharing live location, social feed, sending people to specific private places.

## 6. Dice & missions
```js
const DIRECTIONS = ["N","NE","E","SE","S","SW","W","NW"];
const MISSIONS = [
  { id: "blue",  emoji: "🔵", text: "Find something blue and take a photo" },
  { id: "cafe",  emoji: "☕", text: "Try a café you've never been to" },
  { id: "tree",  emoji: "🌳", text: "Find the oldest-looking tree" },
  { id: "art",   emoji: "🎨", text: "Spot 3 street artworks" }
  // … 50+, each tagged: outdoor/indoor, needsMoney: true/false
];
// walk-out time ≈ 40% of chosen time, so there's time to come back and do the mission
const outMinutes = Math.round(chosen * 0.4);   // 30 → 12 min
```
Missions are filtered by settings (e.g. no "inside cafés" if turned off).

## 7. Data
`localStorage` key `diceWalk`:
```js
{
  adventures: [
    { id: "a13", date: "2026-12-05T11:24", dir: "NE", outMin: 12, mission: "blue",
      km: 2.1, min: 31, stars: 4, note: "A blue door on a street I never walked down",
      route: [[42.8746, 74.6122], [42.8751, 74.6130] /* … simplified points */],
      photoId: "ph13" }
  ],
  settings: { daylightOnly: true, maxKm: 2, indoorMissions: true, saveRoute: true }
}
```
IndexedDB `photos`: `{ id, blob }`. Keep routes small: save a point only every ~20 m.

## 8. Key logic
| What | How |
|---|---|
| Distance walked | sum of haversine distances between GPS points; **ignore** points with accuracy > 30 m or jumps > 50 m in 2 s |
| Compass heading | iPhone: `event.webkitCompassHeading`; Android: `deviceorientationabsolute` → `360 - alpha`. Arrow rotation = target bearing − heading |
| Daylight check | `SunCalc.getTimes(now, lat, lng).sunset`; block rolls in the last 45 min before sunset and after |
| Max distance | if straight-line distance from start > `maxKm`, show "time to head back" |
| Route map | Leaflet polyline of saved points; start marker; mission marker |

## 9. File structure (app repo)
```
dice-walk/
├── index.html   ← views: roll, result, walking, complete, logbook, safety
├── style.css
├── app.js
├── dice.js      ← directions, missions, re-rolls
├── walk.js      ← geolocation, distance, timer, max-distance check
├── compass.js   ← device orientation + fallback
├── map.js       ← Leaflet route drawing
├── logbook.js   ← adventures + photos (IndexedDB)
└── safety.js    ← daylight (SunCalc), settings
```

## 10. Build in parts (~2–3 weeks, ~1 h/day). This is the hardest idea in the list.
### Part 1: Dice (days 1–2)
- [ ] Time chips, ROLL button, 3-dice CSS animation, result cards, 2 re-rolls.
- ✅ Done when rolling feels fun on a phone.

### Part 2: Walking timer + GPS distance (days 3–5)
- [ ] `watchPosition`, haversine, accuracy filter, countdown.
- [ ] Test outside! (GPS doesn't work well indoors.)
- ✅ Done when a real 10-minute walk shows roughly the right distance.

### Part 3: Compass (days 6–7)
- [ ] Orientation permission (iPhone), heading, rotating arrow; fallback to text only.

### Part 4: Complete + map (days 8–10)
- [ ] Photo input + resize + IndexedDB; Leaflet map of the route; stars + note.

### Part 5: Logbook (days 11–12)
- [ ] List, totals, open an old adventure.

### Part 6: Safety (days 13–14)
- [ ] SunCalc daylight rule, max-distance warning, safety text, settings.

### Part 7: Polish & publish (days 15–16)
- [ ] 50+ missions, empty states, GitHub Pages, README with a real walk screenshot.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| Safety (night, unsafe areas, traffic) | Daylight-only, max distance, "skip any direction that feels unsafe", no looking at the screen while crossing |
| Privacy | Location never leaves the phone; route saving can be turned off |
| GPS noise (wrong distance) | Accuracy filter, ignore jumps, show "≈" |
| No compass on some phones / permission denied | Show direction as text + map |
| Map tile limits | Low traffic is fine; follow OSM policy, show attribution |
| Battery | Stop GPS when the walk ends or the screen is hidden |

## 12. Demo idea
Roll on camera → "NE · 12 min · something blue" → (pre-recorded) walk → photo of a blue door → the map shows the loop → saved in logbook.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
