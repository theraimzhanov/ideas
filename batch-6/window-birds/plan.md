# 🐦 Window Birds — full plan

## 1. One-sentence pitch
**Window Birds is a 10-minute bird count from your window or a bench: when you see a bird, tap its size and main colour, pick it from 3–6 pictures on a short local list, and +1. Your counts build a "life list" of every species you've found, no bird names needed to start.**

## 2. Who it's for
Students who want a calm 10-minute break outside of screens-for-entertainment, biology/ecology students, and anyone who sees "some brown bird" every day and has never known its name.

## 3. Why it works (from the research)
- Across Europe, people with **more bird species** around them report **higher life satisfaction** (14 more species ≈ the effect of ~$150 more income a month). It's a correlation, not proof. → The app helps you *notice* the birds already there, and doesn't promise happiness.
- Citizen-science projects welcome beginner counts. → Counts can be exported as a simple CSV for later eBird entry.
- Beginners give up because guides list **thousands of species**. → Start from "what did it look like?" on a **short local list** of ~30 common birds.
- Sources: [research.md → Birdwatching](../research.md#9-birdwatching-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Bird lists | `packs/*.json`: ~30 birds per region (name, size, colours, months seen, picture) |
| Pictures | simple drawings made for the app (SVG), or Wikimedia Commons photos with the licence shown |
| Logic | Plain JavaScript (`app.js`, `count.js`, `pick.js`, `life.js`) |
| Saving | `localStorage` (counts, life list) |
| Export | CSV made in JS → download |
| Hosting | GitHub Pages (offline PWA) |

## 5. Features
**Version 1 (must have)**
1. **Region pack**: e.g. "Central Asia city" with 30 birds; months when each is around (so summer birds hide in December).
2. **10-minute count** with a timer; the screen stays on.
3. **Add a bird**: size (sparrow / pigeon / crow) + main colour (8 options) → 3–6 matching pictures → tap the right one; or "not sure" (saved as "unknown small brown").
4. **Tally** with +/− per species during the count.
5. **Summary**: birds, species, new ones ⭐.
6. **Life list**: every species with the date you first saw it.
7. **Season view**: species per count over the weeks; **CSV export**.

**Version 2**
- Sound hints (a 3-second call per bird).
- A bigger pack (60 birds) for parks and rivers.
- Class challenge: everyone counts the same Friday at 8:00.

**Not doing:** photo AI identification (needs an API), GPS tracking of where you live, rare-bird alerts (could disturb nests).

## 6. Data
```js
// packs/central-asia-city.json
[ { id: "great-tit", name: "Great tit", size: "sparrow", colours: ["yellow","black"], months: [1,2,3,4,5,6,7,8,9,10,11,12], img: "great-tit.svg" }, … ]   // 30
// localStorage "windowBirds"
{ pack: "central-asia-city",
  counts: [ { date: "2026-12-09", start: "08:10", mins: 10,
              tally: { "house-sparrow": 7, "rock-dove": 4, "common-myna": 3, "great-tit": 2, "carrion-crow": 2, "magpie": 1 } }, … ],
  life: { "house-sparrow": "2026-10-28", …, "great-tit": "2026-12-09" } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Matches | size = chosen and chosen colour in `colours` and this month in `months` | sparrow-size + yellow in December → **Great tit, Greenfinch, Goldfinch** (Golden oriole hidden: summer only) |
| Count totals | sum of tally / number of keys | 7+4+3+2+2+1 = **19 birds, 6 species** |
| New species | not in `life` yet → add with today's date | Great tit ⭐ → life list **13 → 14** |
| Season | most species in one count, per week | 4 · 4 · 4 · 5 · 5 · 5 · 6 over 7 weeks (12 counts) |
| CSV | one row per species per count | `2026-12-09,08:10,10,Great tit,2` |

## 8. File structure (app repo)
```
window-birds/
├── index.html   ← views: start, count, add, summary, life, season
├── style.css
├── app.js
├── packs/central-asia-city.json
├── img/         ← 30 SVG drawings
├── pick.js      ← size + colour + month filter (pure → easy to test)
├── count.js     ← timer, tally, Wake Lock
├── life.js      ← life list, season, CSV
└── sw.js        ← offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: The pack (days 1–3)
- [ ] 30 local birds with size, colours, months; simple SVG drawings (or licensed photos).
### Part 2: Count + add (days 4–6)
- [ ] Timer, size/colour picker, matches, tally. Test: sparrow + yellow in Dec → 3 birds.
### Part 3: Summary + life list (days 7–8)
- [ ] New ⭐, life list with dates. Test: the example count → 19 birds, 6 species, 14 in the life list.
### Part 4: Season + export (days 9–10)
- [ ] Weekly chart, CSV, Wake Lock, PWA, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Wrong ID (sparrow vs tree sparrow) | Show the 1–2 key differences on each match card ("brown cap, black cheek spot") |
| Counting the same bird twice | Tip on screen: "count the most you see at one time" for flocks |
| Boring when nothing comes | 10 minutes is short; "0 birds" is still saved (it's real data) |
| Pictures with unclear licences | Draw simple SVGs; any photo shows its licence and author |
| Disturbing birds | Tips: stay still, no feeding, no going near nests |

## 11. Demo idea
Stand at a window for 1 minute (or show a bird photo) → tap "sparrow size" + "yellow" → 3 pictures appear → tap Great tit → +1 → end the count → "19 birds, 6 species, 1 new ⭐" → open the life list: 14 species since October.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
