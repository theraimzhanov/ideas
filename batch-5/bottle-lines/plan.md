# 💧 Bottle Lines — full plan

## 1. One-sentence pitch
**Bottle Lines turns a photo of your own water bottle into a "time-marker bottle": the app draws lines with times on it (9:30, 11:00, 12:30…), you tap the line you've drunk down to, and the picture shows at a glance whether you're on track, with at most 2 gentle reminders a day.**

## 2. Who it's for
Students who sit in class, the library or at a laptop all day, forget to drink, and then feel tired or get a headache in the afternoon. Also people who tried a water app and deleted it because it nagged every hour.

## 3. Why it works (from the research)
- Studies use an "adequate intake" of about **1.5 L (women) / 1.7 L (men)** of drinking water a day, plus water from food. → The default goal is **1.5 L** and you can change it.
- College students who drank again after a long time without water had **less fatigue and better attention**. But in normal life, small differences in drinking had **limited effects on thinking**. → The app is honest: it says water helps you *not feel tired*, never "drink more = smarter".
- Water apps make claims with **no clear source** ("8 glasses or your brain shrinks"). → No scary claims, no "glasses".
- Real **time-marker bottles** (lines with times printed on the bottle) are a popular, simple trick. → The app copies the trick onto *any* bottle you already own.
- Sources: [research.md → Drinking water](../research.md#1-drinking-water-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Bottle picture | Photo from `<input type=file capture>`, or one of 4 drawn shapes (SVG); lines drawn on top with `<canvas>` |
| Logic | Plain JavaScript (`app.js`, `plan.js`, `day.js`) |
| Saving | `localStorage` (photo as a small resized image in IndexedDB) |
| Reminders | Notifications API + service worker (max 2 a day; works best when the app is added to the home screen) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Bottle setup**: photo or shape, mark the top and bottom of the water, enter the size (e.g. 750 mL).
2. **Day plan**: goal (default 1.5 L) + your day (default 8:00–20:00) → number of bottles and **4 lines per bottle** with times.
3. **Tap a line** when the water is down to it. The drawn water level drops; the day total goes up.
4. **Refill**: when a bottle is empty, "Refill" starts bottle 2 with its own line times.
5. **On track?**: green if you reached the line whose time has passed, orange if you're one line behind.
6. **Week dots**: 7 days with litres per day.
7. **Max 2 reminders** (default 11:00 and 16:00) and only if you're behind.

**Version 2**
- Several bottles (a small one for class, a big one at home).
- Hot days: +0.25 L to the goal when it's above 28 °C (Open-Meteo, no key).
- A home-screen widget-like shortcut "tap line".

**Not doing:** medical advice, "dehydration scores", counting coffee as minus water, streaks that punish you.

## 6. Data
`localStorage` key `bottleLines`:
```js
{ bottle: { name: "My blue bottle", ml: 750, top: 0.12, bottom: 0.91 },   // top/bottom of the water in the photo (0–1)
  goalMl: 1500, dayStart: "08:00", dayEnd: "20:00",
  reminders: ["11:00", "16:00"],
  days: { "2026-12-09": { taps: ["09:41", "11:05", "12:20", "14:05"] }, … } }  // each tap = one line (¼ bottle)
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Bottles a day | `ceil(goal / bottle size)` | 1500 / 750 = **2 bottles** |
| Lines | 4 per bottle → `bottles × 4` lines, each = ¼ bottle | 8 lines of 187.5 mL |
| Line times | day length / number of lines, from the day start | 12 h / 8 = every **1 h 30**: 9:30, 11:00, 12:30, 14:00, 15:30, 17:00, 18:30, 20:00 |
| Day total | `taps × bottle / 4` | 3 taps → 562 mL ≈ **0.56 L** |
| On track | lines reached ≥ lines whose time has passed | 13:10: due 3 (9:30, 11:00, 12:30), reached 3 → ✅ |
| Reminder | at 11:00 / 16:00, only if reached < due | 16:00: due 5, reached 4 → 1 reminder |
| Where to draw a line | `y = top + (bottom − top) × (k / 4)` in the photo | line 2 at the middle of the water |
| Week average | all lines on full days × ¼ bottle / number of full days | 43 lines × 187.5 mL = 8.06 L / 6 = **1.34 L** |

## 8. File structure (app repo)
```
bottle-lines/
├── index.html   ← views: today, setup, week, settings
├── style.css
├── app.js
├── plan.js      ← bottles, line times, on-track (pure functions → easy to test)
├── bottle.js    ← draw photo/shape + water level + lines on canvas
├── day.js       ← taps, totals, week
├── sw.js        ← reminders + offline
└── shapes/      ← 4 SVG bottle shapes
```

## 9. Build in parts (~1 week, ~1 h/day)
### Part 1: Day plan (days 1–2)
- [ ] `plan.js`: bottles, line times, on-track. Test: 750 mL, 1.5 L, 8–20 → 9:30 … 20:00.
### Part 2: The bottle (days 3–4)
- [ ] Draw a shape with water level and labelled lines; tap a line → level drops.
- ✅ Done when tapping line 3 shows 0.56 L and "on track".
### Part 3: Photo setup (day 5)
- [ ] Take a photo, drag two handles to the top and bottom of the water, resize to 600 px.
### Part 4: Refill, week, reminders (days 6–7)
- [ ] Bottle 2, 7-day dots, 2 reminders through the service worker, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Reminders don't arrive on iPhone | Explain "add to home screen"; the bottle picture still works without reminders |
| Tapping the wrong line | Undo button for 10 s; tap a line again to remove it |
| People think "more is better" | Goal capped at 3 L in settings, with a note: "more isn't better; drink when thirsty" |
| Photo is dark or tilted | Shapes as a fallback; handles let you fix top/bottom |
| Gets ignored after a week | No streak guilt; the bottle itself is the reminder because you see it on your desk |

## 11. Demo idea
Take a photo of a real bottle → drag the two handles → the app draws 4 lines with times on it → drink, tap line 3 at 13:10 → "0.56 L, on track ✅" → hold the real bottle next to the phone: the lines match.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
