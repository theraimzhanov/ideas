# ✨ Sky Tonight — full plan

## 1. One-sentence pitch
**Sky Tonight shows what you can really see in tonight's sky from your city (the Moon, bright planets and the easy constellations), tells you exactly where to look in compass directions and "fists" above the horizon, and lets you tick them off on a 20-item city sky checklist.**

## 2. Who it's for
A student who looks up, sees "nothing" because of city lights, and doesn't know that Saturn or Jupiter is right there. It suits anyone curious about space, with no telescope and no astronomy knowledge.

## 3. Why it works (from the research)
- Light pollution hides the **Milky Way from more than ⅓ of humanity** (about 60% of Europeans and 80% of North Americans), and more than 80% of people live under light-polluted skies.
- But the **Moon, bright planets and bright stars** are visible even from cities. People just don't know *where* or *when* to look.
- → The app only shows what's realistic for a city, and gives directions in plain words (compass + fists), not star-map jargon.
- Sources: [research.md → Astronomy](../research.md#9-astronomy--night-sky-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (dark theme + **red night mode** to protect night vision) |
| Logic | Plain JavaScript (`app.js`, `sky.js`, `compass.js`, `checklist.js`, `log.js`) |
| Astronomy maths | **[Astronomy Engine](https://github.com/cosinekitty/astronomy)** (MIT): `Equator`, `Horizon`, `SearchRiseSet`, `MoonPhase`, `SearchMoonQuarter`, all offline in the browser |
| Location | Geolocation API (once), or pick a city; rounded to 0.1° and saved only on the phone |
| Compass | DeviceOrientation (same code as Dice Walk), fallback: written direction |
| Star positions | a small list of bright stars/clusters with RA/Dec (Betelgeuse, Sirius, Vega, Pleiades…) |
| Saving | `localStorage` |
| Hosting | GitHub Pages (HTTPS for location and compass) |

**The mockups use real data:** I calculated the sky for Bishkek (42.87° N, 74.59° E) on Sun 6 Dec 2026 at 19:00 local time with Astronomy Engine:

| Object | Result |
|---|---|
| Saturn | up, SE (az 147°), 43° high, mag 0.6, sets 02:38 |
| Jupiter | rises 23:03 (mag −2.2) |
| Mars | rises 23:36 |
| Venus | rises 04:34 (mag −4.8), morning "star" |
| Moon | 6% lit, rises 06:49; New Moon Wed 9 Dec, Full Moon Thu 24 Dec |
| Sunset | 17:27 |

## 5. Features
**Version 1 (must have)**
1. **Tonight**: list of what's visible this evening (Moon, Mercury–Saturn if bright and above 10°, 8 bright constellations/stars), each with "up now / rises 23:03 / morning".
2. **Moon note**: phase, % lit, rise/set, and "good night for stars?" (less Moon = better).
3. **Where to look**: compass arrow to the object (if the phone has a compass) + "face south-east, 4 fists up" (1 fist at arm's length ≈ 10°).
4. **Object card**: simple facts, brightness, how to tell planets from stars, what binoculars show.
5. **City sky checklist**: 20 things (Moon phases, 5 planets, Orion, Big Dipper, Polaris, Pleiades, Cassiopeia, Sirius…). Tick "I saw it!".
6. **Observation log**: time, object, a short note.
7. **Red night mode** (whole screen red/black).
8. **Moon this month**: phases with dates.

**Version 2**
- ISS passes (needs fresh orbit data from the internet, e.g. Celestrak TLE + satellite.js).
- Meteor showers calendar (Geminids peak mid-December).
- Point-the-phone sky view (AR-like) using orientation.

**Not doing:** a full star chart with 100,000 stars, telescope control, deep-sky objects that cities can't see.

## 6. Data
```js
// localStorage key "skyTonight"
{
  place: { name: "Bishkek", lat: 42.9, lon: 74.6 },   // rounded, stays on the phone
  seen: { saturn: "2026-12-06T19:12", jupiter: "2026-12-02T01:10", orion: "2026-12-03T22:40" },
  log: [ { obj: "saturn", time: "2026-12-06T19:12", note: "From the balcony…" } ],
  settings: { red: false }
}
```
Nothing about the sky is stored: it's calculated fresh every time from the date and place.

## 7. Key logic
| What | How |
|---|---|
| Position | `Equator(body, time, observer, true, true)` → `Horizon(time, observer, ra, dec, "normal")` → altitude + azimuth |
| "Up now" | altitude > 10° (lower is usually hidden by buildings) |
| Rises/sets | `SearchRiseSet(body, observer, ±1, time, 1)` |
| Is it dark? | Sun altitude < −12° (nautical twilight) |
| Direction words | `["N","NE","E","SE","S","SW","W","NW"][Math.round(az / 45) % 8]` → 147° = SE |
| Fists | `Math.round(altitude / 10)` → 43° = 4 fists |
| Planet visible? | magnitude < 2 (brighter = smaller number) |
| Compass arrow | rotation = object azimuth − phone heading |

## 8. File structure (app repo)
```
sky-tonight/
├── index.html    ← views: tonight, where, object, checklist, moon, log
├── style.css     ← dark + .red night mode
├── app.js
├── sky.js        ← all Astronomy Engine calls (easy to test with fixed dates)
├── stars.js      ← bright stars & constellations with RA/Dec + facts
├── compass.js
├── checklist.js
└── log.js
```

## 9. Build in parts (~2–3 weeks, ~1 h/day)
### Part 1: Sky maths in the console (days 1–3)
- [ ] Load Astronomy Engine, calculate Saturn for a fixed date/place, compare with the table above.
- ✅ Done when your numbers match within 1°.
### Part 2: Tonight list (days 4–6)
- [ ] Location, darkness, visible objects, rise/set, Moon note.
### Part 3: Where to look (days 7–9)
- [ ] Direction words, fists, compass arrow (reuse Dice Walk code).
### Part 4: Object cards + checklist (days 10–12)
- [ ] 20 objects with facts, "I saw it!", progress.
### Part 5: Moon month + log (days 13–14)
- [ ] Moon quarters, observation log.
### Part 6: Red mode + polish (days 15–17)
- [ ] Red mode, cloudy-night message, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Wrong positions | Test against a known source (e.g. Stellarium) for 3 dates; Astronomy Engine is accurate to well under 1° |
| Clouds | "Cloudy? Here's when the next good night is" (Moon-based); no weather API in v1 |
| Compass is inaccurate near metal/indoors | "Go outside, move away from cars"; always show the written direction too |
| Location privacy | Rounded to ~10 km, never sent anywhere |
| Buildings block the horizon | Only show objects above 10°; tip: "find an open spot or a rooftop" |

## 11. Demo idea
Open the app at dusk → "Saturn: SE, 4 fists up" → follow the arrow → point at the real Saturn → "I saw it!" → checklist 8/20.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
