# 🧥 Layer Up — full plan

## 1. One-sentence pitch
**Layer Up turns the free weather forecast into one picture of what *you* should wear today (and whether to take an umbrella), learns from a 1-tap evening question ("too cold, OK or too warm?") that you, say, feel cold below 11 °C instead of 8 °C, and explains rain chances in plain words.**

## 2. Who it's for
Students who walk, bike or wait for buses in all weather, who are always either freezing or carrying a coat for nothing, and who find "30% chance of rain" confusing.

## 3. Why it works (from the research)
- People in 5 cities were asked what "**30% chance of rain**" means; only in New York did most give the meteorologists' meaning ("it rains on 3 of 10 days like this"). Many thought "it will rain 30% of the time". **Maths skill made almost no difference**, so the problem is the wording (Gigerenzer et al. 2005).
- → The app always says what the number means ("rain on about 3 of 10 days like this") and turns it into a **decision**: umbrella yes / small one / no.
- People feel the same temperature differently, so one fixed rule ("below 10 °C wear a coat") is wrong for many. → The app **learns your own offset** from a 1-tap evening rating.
- The free Open-Meteo API gives temperature, "feels like", wind and rain chance by hour with **no API key**.
- Sources: [research.md → Weather & what to wear](../research.md#10-weather--what-to-wear-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Forecast | [Open-Meteo](https://open-meteo.com/) `forecast` endpoint: hourly `apparent_temperature`, `precipitation_probability`, `wind_speed_10m` (CC BY 4.0, credited in the app) |
| Location | Geolocation API, or type a city (Open-Meteo geocoding, no key) |
| Outfit picture | own SVG layers: T-shirt, long sleeve, hoodie, jacket, coat, hat, umbrella |
| Logic | Plain JavaScript (`app.js`, `forecast.js`, `outfit.js`, `learn.js`) |
| Saving | `localStorage` (+ the last forecast, so the morning screen works offline) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Today**: one outfit picture for the times **you're outside** (e.g. 8:00 and 17:30), using the colder of them.
2. **Rain in plain words**: "Rain on about 3 of 10 days like this" + umbrella decision.
3. **Evening check** (21:00): "You wore a coat at 6 °C. Too cold / OK / too warm?" (1 tap).
4. **Learning**: your **personal offset** (e.g. +3 °C: you feel cold earlier than most) after at least 5 answers.
5. **"Why this outfit?"** chart of your answers and your cold line (11 °C vs the default 8 °C).
6. **Next 5 days** with outfit icons.
7. **Settings**: city, times outside, "I bike" (wind counts more).

**Version 2**
- Notification at 7:30 with today's outfit.
- Separate offsets for sun vs cloud, or for walking vs biking.
- Clothes you really own (photo of your coat).

**Not doing:** severe-weather warnings (use official services), ads, social feed.

## 6. Data
`localStorage` key `layerUp`:
```js
{ city: { name: "My city", lat: 42.87, lon: 74.59 }, outside: ["08:00", "17:30"], bike: false,
  offset: 3,                                          // °C added to every outfit line
  answers: [ { date: "2026-12-09", feels: 6, outfit: "coat", rating: "ok" },
             { date: "2026-12-04", feels: 12, outfit: "hoodie", rating: "cold" }, … ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Feels-like for today | the colder of your outside hours | 8:00 → 6 °C, 17:30 → 9 °C → **6 °C** |
| Outfit lines (default) | T-shirt ≥ 22 · long sleeve 16–22 · hoodie 11–16 · jacket 4–11 · coat + hat < 4 | 6 °C → jacket |
| Personal lines | each line + offset | +3: jacket 7–14, coat < 7 → 6 °C → **coat** |
| Learn the offset | "too cold" → that day's feels-like was under your real line; average over the last 14 answers, step 1 °C | cold at 12 °C in a hoodie → offset grows |
| Rain words | `p` % → "rain on about p/10 of 10 days like this" | 30% → **3 of 10** |
| Umbrella | ≥ 50% yes · 20–49% small one in your bag · < 20% no | 30% → small one |
| Bike | wind > 20 km/h → feels-like − 2 °C | — |

## 8. File structure (app repo)
```
layer-up/
├── index.html    ← views: today, rain, evening check, why, 5 days, settings
├── style.css
├── app.js
├── forecast.js   ← fetch + cache Open-Meteo
├── outfit.js     ← lines, umbrella, rain words (pure functions → easy to test)
├── learn.js      ← offset from answers
└── outfit.svg    ← clothing layers
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Forecast (days 1–3)
- [ ] City search, fetch hourly data, show feels-like at your outside times, cache.
### Part 2: Outfit + rain (days 4–7)
- [ ] Draw the SVG layers; outfit lines; rain in words; umbrella rule.
- ✅ Done when 6 °C and 30% rain show "jacket" (default) and "small umbrella".
### Part 3: Learning (days 8–11)
- [ ] Evening check, answers list, offset rule, "why" chart.
### Part 4: 5 days + polish (days 12–14)
- [ ] 5-day strip, settings, credit Open-Meteo, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Forecast is wrong | Say "forecast, not a promise"; the evening check learns from what really happened to you |
| Learns from a weird day (ill, wet clothes) | Offset changes at most 1 °C a week; needs 5+ answers; "skip today" button |
| No internet in the morning | Cached forecast from the night before |
| Location privacy | Only the city is saved; coordinates rounded to 2 decimals |
| API limits | Open-Meteo is free for non-commercial use; one call per hour max |

## 11. Demo idea
Morning: "Feels like 6 °C at 8:00 → coat + hat. Rain on about 3 of 10 days like this → small umbrella" → tap "why?" → "Most people: jacket. You: coat, because you said 'too cold' 4 times at 10–12 °C" → evening: one tap "OK" ✓.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
