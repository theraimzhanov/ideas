# 🎯 Map Darts — full plan

## 1. One-sentence pitch
**Map Darts gives you 5 places a day to find on a blank map with no labels: you tap where you think it is, the app draws a line to the real place and tells you how many kilometres off you were, so geography becomes an honest, fun daily game.**

## 2. Who it's for
A student who studies geography, wants to follow the news ("where is that?"), or travels. It also suits friends who like to compare scores.

## 3. Why it works (from the research)
- In the National Geographic–Roper survey, **6 in 10** young US adults couldn't find Iraq on a world map and **48%** couldn't find Mississippi in their own country.
- Multiple-choice quizzes test *recognition*. Tapping on a blank map tests **recall**, which helps memory more (testing effect).
- A **distance score** is fairer than right/wrong: being 70 km off is nearly right, and you can see yourself improve.
- Honest limit: the surveys are old (2002–2006) and from the US. We use them to show the problem, not its size today.
- Sources: [research.md → Geography](../research.md#3-geography-) · [learning science](../research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Map shapes | [Natural Earth](https://www.naturalearthdata.com/) via [world-atlas](https://github.com/topojson/world-atlas) (public domain / ISC) |
| Drawing the map | [d3-geo](https://github.com/d3/d3-geo) (ISC) → SVG paths; zoom with `viewBox`; **no labels, no tiles** |
| Distance | Haversine formula (10 lines of JS) |
| Places | `places.js`: name, lat, lon, pack, one fun fact (hand-written, ~300 places) |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

We use plain SVG instead of Leaflet, because a game map needs *no* street tiles or labels, and SVG works offline.

## 5. Features
**Version 1 (must have)**
1. **Daily 5**: the same 5 places for everyone on a given day (chosen from the date), so friends can compare.
2. **Throw**: a blank map zoomed to the right part of the world; tap to place your dart; tap again to move it; **Throw**.
3. **Reveal**: a line from your dart to the real place, the distance in km, points (0–1,000) and a fun fact.
4. **Round summary**: 5 results, total out of 5,000, a share text with emoji (🎯🟩🟨🟥).
5. **Packs** for practice: capitals, Central Asia, rivers & lakes, your own country, mountains.
6. **Knowledge map**: world regions coloured by your average score (green = strong, red = weak).

**Version 2**
- Country *shapes* (tap anywhere inside Peru = full points).
- Teacher packs shared by link.
- "Where in the news" pack, updated weekly by hand.

**Not doing:** street maps, GPS, ads, accounts.

## 6. Data
`places.js`:
```js
{ id: "lima", name: "Lima", lat: -12.046, lon: -77.043, pack: "capitals",
  view: { center: [-62, -18], scale: 260 },            // which part of the map to show
  fact: "Lima is one of the driest capitals in the world: it almost never rains." }
```
`localStorage` key `mapDarts`:
```js
{ days: { "2026-12-09": [ { id: "lima", guess: [-16.5, -68.15], km: 1078, pts: 461 }, … ] },
  regions: { "south-america": { sum: 1380, n: 3 }, "central-asia": { sum: 2770, n: 3 } },
  streak: 12 }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Distance | haversine, Earth radius 6,371 km, to the place's **centre point** | La Paz-ish tap → Lima = 1,078 km |
| Points | `max(0, round(1000 × (1 − km / 2000)))` | 1,078 km → 461 · 72 km → 964 |
| Daily 5 | seeded random from the date (`"2026-12-09"` → number → pick 5 different places) | same 5 for every player |
| Round total | sum of 5 | 461 + 964 + 877 + 824 + 806 = 3,932 |
| Share emoji | ≥ 900 🟩 · 600–899 🟨 · < 600 🟥 | 🟥🟩🟨🟨🟨 |
| Region score | average points per region, last 30 days, as % of 1,000 | South America 46% |

## 8. File structure (app repo)
```
map-darts/
├── index.html   ← views: today, throw, reveal, summary, packs, knowledge
├── style.css
├── app.js
├── map.js       ← d3-geo projection, SVG drawing, tap → lat/lon (projection.invert)
├── geo.js       ← haversine, points (pure functions → easy to test)
├── daily.js     ← seeded pick of 5 places
├── places.js    ← ~300 places in 6 packs
└── data/countries-110m.json   ← from world-atlas
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Map (days 1–4)
- [ ] Draw the world with d3-geo; zoom to a region; tap → lat/lon with `projection.invert`.
- ✅ Done when tapping Lima's spot prints about −12, −77.
### Part 2: One dart (days 5–6)
- [ ] Place/move a pin, Throw, haversine, line, points, fact.
### Part 3: Daily 5 + summary (days 7–9)
- [ ] Seeded daily pick, round summary, share text.
### Part 4: Packs (days 10–12)
- [ ] Write ~100 places first, practice mode.
### Part 5: Knowledge map + polish (days 13–16)
- [ ] Region averages, coloured world map, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Small taps on a phone are inaccurate | Zoomed regional views; drag the pin to adjust before throwing |
| Big places (lakes, countries) and a centre point are unfair | Use a generous 2,000 km scale in v1; v2 checks "inside the shape" |
| The map file is big | 110m world-atlas is ~100 KB; cache it with the browser |
| Writing 300 places with facts | Start with 60 (one pack per day of building); add more later |
| Borders are political | Use Natural Earth's neutral shapes; don't ask about disputed places |

## 11. Demo idea
"Where is Lima?" → tap near La Paz → a dashed line flies to Lima: "1,078 km off · 461 points" + fact → the round ends at 3,932 / 5,000 → share 🟥🟩🟨🟨🟨 → the knowledge map shows South America in orange.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
