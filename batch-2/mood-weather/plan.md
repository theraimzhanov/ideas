# 🌦️ Mood Weather — full plan

## 1. One-sentence pitch
**Mood Weather is a 10-second daily check-in where you pick your "inner weather" and write one "because…" sentence, and your month turns into a weather map of how you felt.**

## 2. Who it's for
A student who feels up and down but never stops to notice *why*. They don't want a "mental health app" that feels heavy or clinical.

## 3. Why it works (from the research)
- Expressive writing helped depression-vulnerable students, **especially when they think about *why***, not just vent. → the app asks one "because…" sentence every time.
- Writing only about emotions, without making sense of them, did worse. → after a stormy day, the app asks "what helped?" the next day, not "how bad was it?".
- Sources: [research.md → Mental wellbeing](../research.md#1-mental-wellbeing)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `entries.js`, `patterns.js`) |
| Saving | `localStorage` (private, nothing leaves the phone) |
| Calendar | CSS grid (7 columns), built from JavaScript `Date` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Pick 1 of 6 weathers: ☀️ Sunny · ⛅ Cloudy · 🌧️ Rainy · ⛈️ Stormy · 🌈 Clearing · 🌫️ Foggy (= numb / don't know).
2. "Because…" sentence (max 140 characters, required, so you actually think about it).
3. One entry per day; you can edit today or any past day.
4. Month map: calendar with an emoji per day; swipe or tap ‹ › for other months.
5. Stormy-day card: 4 small things to try + a "Need to talk to someone now?" button linking to helplines.
6. Patterns: count per weather (last 30 days), most common weather by weekday, top words on sunny days, check-in streak.

**Version 2**
- Daily reminder (install as PWA + notifications).
- Export as image ("my November sky") to share.
- Password/PIN lock.
- Export / import a backup file.

**Not doing:** accounts, servers, AI analysis, diagnosis. It's a diary, **not** therapy. The app says this on the first screen.

## 6. Data (`localStorage` key `moodWeather`)
```js
{
  entries: {
    "2026-12-05": { w: "cloudy", because: "exam tomorrow but I finished my notes", t: 1764921600000 },
    "2026-12-04": { w: "rainy",  because: "slept 4 hours", t: 1764835200000 }
  },
  settings: { helplineUrl: "https://findahelpline.com", weekStartsMonday: true }
}
```
Using the **date string as the key** makes "one entry per day" automatic and lookups instant.

## 7. How "patterns" are calculated (simple JavaScript)
| Pattern | How |
|---|---|
| Count per weather | loop over last 30 days, `counts[w]++` |
| Weekday pattern | `new Date(key).getDay()` → count weathers per weekday → pick the top one with **at least 3 entries** (so it doesn't guess from 1 day) |
| Words on sunny days | split "because" text into words, lowercase, remove short/common words ("the", "and", "but", "i"…), count, show top 5 |
| Streak | walk backwards from today while an entry exists |
| Smart tip on screen 2 | e.g. find past days with the same weather and see what the next day's weather was |

## 8. File structure (app repo)
```
mood-weather/
├── index.html     ← 4 views: today, month, patterns, day detail
├── style.css
├── app.js         ← navigation + rendering
├── entries.js     ← load/save/add/edit/delete
├── patterns.js    ← all the counting
└── stopwords.js   ← list of common words to ignore
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Screens skeleton (days 1–2)
- [ ] 3 tabs (Today / Month / Patterns) + bottom nav; `showView(name)`.
- [ ] Weather picker grid with 6 buttons; selected state.
- ✅ Done when you can tap between tabs and select a weather.

### Part 2: Save today (days 3–4)
- [ ] `todayKey()` → `"YYYY-MM-DD"` (use **local** date, not `toISOString()`, which is UTC and can be the wrong day!).
- [ ] Save `{w, because}`; show "Today's forecast" card after saving.
- [ ] Edit button re-opens the picker filled in.
- ✅ Done when a refresh still shows today's weather.

### Part 3: Month map (days 5–7)
- [ ] Build a 7-column grid: empty cells before day 1, then each day.
- [ ] Emoji if there's an entry, grey number if not; outline today.
- [ ] ‹ › month buttons; summary card ("22 check-ins · mostly sunny").
- [ ] Tap a day → day detail (view / edit / delete).
- ✅ Done when you can see and edit last month.

### Part 4: Stormy-day support (day 8)
- [ ] If weather is ⛈️ or 🌧️ two days in a row → show the support card.
- [ ] Helpline button opens [findahelpline.com](https://findahelpline.com) (international list).
- ✅ Done when picking stormy shows the card.

### Part 5: Patterns (days 9–11)
- [ ] Counts bars, weekday pattern, sunny words, streak.
- [ ] Show "Not enough data yet, check in for 7 days" until there are 7 entries.
- ✅ Done when the numbers match a hand-count of test data.

### Part 6: Polish (days 12–13)
- [ ] Fill test data button (dev only) to check the calendar with 60 fake days.
- [ ] Soft animations (sun pulse, rain drops); dark mode optional.
- [ ] First-screen note: "Private diary, not medical advice."

### Part 7: Publish (day 14)
- [ ] GitHub Pages, test on your phone, README with screenshots.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Wrong day saved around midnight / time zones | Build the date key from `getFullYear/getMonth/getDate` (local time) |
| Someone in a crisis uses the app | Visible helpline button; never give medical advice; clear "not therapy" note |
| Losing data when clearing the browser | v2 export/import; tell the user it's stored on this device only |
| Privacy (shared phone) | v2 PIN lock; no data ever leaves the device |
| Word patterns look silly with little data | Only show after 7+ entries and words seen 2+ times |

## 11. Demo idea
Fill it with 2 months of test data → show the colourful calendar → tap a stormy day → show the "clearing" next day. 20 seconds, very visual.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
