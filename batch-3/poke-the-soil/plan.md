# 🌱 Poke the Soil — full plan

## 1. One-sentence pitch
**Poke the Soil never tells you "water now". It reminds you to *check* the soil, asks "dry or damp?", and learns each plant's real watering rhythm from your answers, so you stop drowning plants and stop forgetting them.**

## 2. Who it's for
A student with 2–6 houseplants in a dorm or flat. They bought plants to make the room nicer, have already killed one or two, and don't know whether they water too much or too little.

## 3. Why it works (from the research)
- New owners blame **overwatering (33%)** and **underwatering (32%)** almost equally for dead plants. Gardening experts call overwatering the #1 killer.
- A normal reminder app ("water every 7 days") makes overwatering *worse*, because soil dries at different speeds in summer and winter, in sun and shade.
- Young adults who quit plants mostly say **"no time" (32%)**, so a check has to take 5 seconds.
- → The app copies what experienced plant owners do: **feel the soil first**. The finger test is the standard advice from gardening extension services.
- Sources: [research.md → Plants](../research.md#1-plants-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (cards, chips, simple drawing of the finger test) |
| Logic | Plain JavaScript (`app.js`, `plants.js`, `rhythm.js`, `stats.js`) |
| Saving | `localStorage` for plants and checks; IndexedDB (or small resized images in localStorage) for photos |
| Photos | `<input type="file" accept="image/*" capture="environment">`, resized to 400 px on a `<canvas>` |
| Dates | JavaScript `Date`; all "days" are whole calendar days |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Add a plant: name, type preset (sets the first check interval), light, "pot has a drainage hole?", photo.
2. **Today** screen: plants to check today, and "coming up" with dates.
3. **Poke** screen: the finger test explained with a picture, and three answers: **Dry / Damp / Wet**.
4. Answers:
   - **Dry** → "Water until it drips from the bottom, then empty the saucer after 15 minutes." Tap **Watered ✓**.
   - **Damp** → "Don't water yet!" Check again in 2 days (4 days for cactus or snake plant).
   - **Wet** → warning: "Soil is soggy. Check the pot has a hole, and empty the saucer." Check again in 4 days.
5. **Learned rhythm** per plant: the average number of days between "dry" answers.
6. Plant card: rhythm, recent checks as dots, a short notes diary (new leaf, repotted…).
7. Stats: checks in the last 30 days, watered vs skipped, rhythm per plant.
8. No-hole pot → a friendly warning on the plant card (water can't drain, so roots rot).

**Version 2**
- Season hint: "it's winter, plants drink less" (adds 20% to the first guess between Nov and Feb, northern hemisphere).
- Calendar export (.ics) of the next checks, the same trick as Pet Passport.
- Light-meter guess using the camera brightness (just a rough "low / medium / bright").

**Not doing:** plant identification by AI, a huge plant database. The 6 presets plus "Other" are enough, because the rhythm is learned.

## 6. Data
`localStorage` key `pokeTheSoil`:
```js
{
  plants: [
    { id: "p1", name: "Monty", type: "monstera", light: "bright", hole: true,
      since: "2026-09-12", photoId: "ph1" }
  ],
  checks: [
    { plantId: "p1", date: "2026-11-29", answer: "dry" },   // watered
    { plantId: "p1", date: "2026-12-06", answer: "damp" }   // skipped
  ],
  notes: [ { plantId: "p1", date: "2026-11-28", text: "New leaf unrolling!" } ]
}
```
Presets (starting guesses, in days): monstera 7 · pothos 7 · snake plant 14 · cactus 21 · herbs 2 · other 5.

**Nothing derived is saved.** Rhythm, next check date and stats are always calculated from `checks`.

## 7. Calculations
| What | Formula |
|---|---|
| Dry dates | all checks of this plant with `answer === "dry"`, sorted |
| Rhythm | if 2+ dry dates: **average gap** between the last 4 dry dates, rounded. Otherwise: the preset |
| Next check after "dry" | last dry date + rhythm − 1 day (check a day early, because checking is free) |
| Next check after "damp" | answer date + 2 days (succulents: + 4) |
| Next check after "wet" | answer date + 4 days |
| Skips | number of "damp" + "wet" answers in the last 30 days = times you *didn't* overwater |

Example (Monty): dry on 6, 14, 22 and 29 Nov → gaps 8, 8, 7 → rhythm 8 days → next check 29 Nov + 7 = **6 Dec**. Today the soil is damp → next check **8 Dec**.

```js
function rhythm(plant, checks) {
  const dry = checks.filter(c => c.plantId === plant.id && c.answer === "dry")
                    .map(c => new Date(c.date)).sort((a, b) => a - b).slice(-4);
  if (dry.length < 2) return PRESETS[plant.type];
  const gaps = dry.slice(1).map((d, i) => (d - dry[i]) / 86400000);
  return Math.round(gaps.reduce((a, b) => a + b) / gaps.length);
}
```

## 8. File structure (app repo)
```
poke-the-soil/
├── index.html    ← views: today, poke, result, plant card, add plant, stats
├── style.css
├── app.js        ← routing between views, today's list
├── plants.js     ← add/edit plants, presets, photos
├── rhythm.js     ← rhythm + next-check maths (easy to test!)
└── stats.js      ← 30-day numbers
```

## 9. Build in parts (~1.5–2 weeks, ~1 h/day)
### Part 1: Plants (days 1–2)
- [ ] Add-plant form with presets, list of plants, save to localStorage.
- ✅ Done when plants stay after a page reload.

### Part 2: Rhythm maths (days 3–4)
- [ ] `rhythm.js` with `rhythm()`, `nextCheck()`; test it in the console with Monty's example dates.
- ✅ Done when the example above gives 6 Dec and then 8 Dec.

### Part 3: Today + Poke (days 5–6)
- [ ] Today list (due ≤ today), coming up, poke screen, three answers, result screens.

### Part 4: Plant card (days 7–8)
- [ ] Photo, rhythm text, recent-check dots, notes diary, drainage warning.

### Part 5: Stats + polish (days 9–10)
- [ ] 30-day stats, empty states ("Add your first plant"), GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| People don't know how to "poke" | Picture + one sentence + chopstick alternative |
| The rhythm is wrong in the first weeks | Uses the preset until 2 dry answers; checking early is harmless |
| Some plants (cactus, orchids) need different tests | Presets show their own tip ("cactus: soil should be fully dry") |
| No push notifications without a server | Open the app once a day (it's 5 seconds); v2 adds calendar export |
| Photos fill up localStorage | Resize to 400 px or use IndexedDB |

## 11. Demo idea
Show Monty's card: "dry about every 8 days". Tap **Check** → "Damp" → "Don't water yet! You just avoided overwatering 🎉". Then show the stats: "8 skips = 8 times you didn't drown a plant."

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
