# 🦒 Giraffe Neck — full plan

## 1. One-sentence pitch
**Giraffe Neck reads your phone's tilt sensor while you study or read on it and shows a giraffe whose neck droops when you hold the phone low and flat (head bent down) and stands tall when you lift it towards eye level, so you *see* your posture instead of being told to "sit up straight".**

## 2. Who it's for
Students who read lecture slides, PDFs and notes on their phone for long stretches (on the bed, on the bus, in the library) and feel a stiff neck in the evening.

## 3. Why it works (from the research)
- **47%** of 845 smartphone-using university students in Ethiopia had neck pain in the past year; in Jordan (500 students), **longer phone use went with longer and worse neck pain**. One study of medical students found no link, so the evidence is mixed.
- → The app doesn't promise to cure pain. It makes one thing **visible**: how low you hold the phone, which decides how far you bend your head.
- The phone already has a motion sensor (`DeviceOrientationEvent`): its **front-to-back tilt** (`beta`) is about 90° when held upright at eye level and about 0° when flat on a table.
- A funny character gives **instant, non-preachy feedback**, the same idea as Focus Pet in batch 1.
- Honest limits: a website can only read the sensor **while it is open**, and phone tilt is only a **rough guess** of head angle (you could hold the phone up and still slump). So it's a posture practice tool, not a medical tracker.
- Sources: [research.md → Posture & neck](../research.md#3-posture--neck-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Tilt | `DeviceOrientationEvent` (`beta`); on iPhone a button calls `DeviceOrientationEvent.requestPermission()` |
| Smoothing | average of the last 20 readings (≈1 s) so the giraffe doesn't shake |
| Giraffe | SVG; the neck is a group rotated with CSS `transform` |
| Reader | a simple built-in reader: paste text or open a PDF with [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0), so you study *inside* the app |
| Saving | `localStorage` |
| Hosting | GitHub Pages (HTTPS is needed for the sensor) |

## 5. Features
**Version 1 (must have)**
1. **Calibrate**: hold the phone at comfortable eye level and tap → your "straight" angle (e.g. 84°).
2. **Session**: read your notes/PDF in the app while a small giraffe sits at the top.
3. **Live tilt** = straight angle − current angle. **Happy** ≤ 25°, **OK** 25–45°, **Droopy** > 45°.
4. Giraffe neck bends with the tilt; after 2 minutes droopy, a soft hint: "lift the phone 👆".
5. **Happy-neck minutes** per session and per day.
6. **6 stretch cards** (1 minute, with drawings): chin tuck, shoulder rolls, look over shoulder…
7. **Week chart**: % of phone time with a happy giraffe.

**Version 2**
- Laptop mode with the webcam (head position) using a free face model, only on the device.
- Giraffe outfits unlocked by happy weeks.
- Reminder to stretch every 30 minutes of session time.

**Not doing:** diagnosis, pain scores, claims like "your neck carries 27 kg", tracking outside the app.

## 6. Data
`localStorage` key `giraffeNeck`:
```js
{ straight: 84,                                   // calibrated beta at eye level
  days: { "2026-12-09": { happy: 1560, ok: 540, droopy: 360 } },   // seconds (26 + 9 + 6 min)
  stretches: { "2026-12-09": ["chin-tuck", "shoulder-roll", "look-left"] } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Smoothed angle | mean of last 20 `beta` values | 68° |
| Tilt | `straight − angle` (min 0) | 84 − 68 = **16°** → happy |
| Zone | ≤ 25 happy · 25–45 OK · > 45 droopy | 84 − 24 = 60° → droopy |
| Giraffe neck | rotate the neck by `tilt × 1.2` (max 80°) so it's easy to see | 60° → 72° droop |
| Hint | droopy for 120 s in a row | "lift the phone 👆" |
| Happy % | `happy / (happy + ok + droopy)` | 26 / 41 min = **63%** |
| Session happy % | same, for one session | 9:30 / 12:40 = **75%** |

## 8. File structure (app repo)
```
giraffe-neck/
├── index.html    ← views: session, calibrate, stretches, day, settings
├── style.css
├── app.js
├── tilt.js       ← permission, smoothing, zone (pure functions → easy to test)
├── giraffe.svg   ← own drawing, neck as a separate group
├── reader.js     ← paste text / PDF.js
├── stretches.js  ← 6 cards
└── stats.js
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Sensor (days 1–3)
- [ ] Read `beta`, iPhone permission button, smoothing, show the number. Test on a real phone through GitHub Pages (HTTPS).
### Part 2: Giraffe (days 4–6)
- [ ] Draw the giraffe in SVG; rotate the neck from the tilt; 3 face expressions.
- ✅ Done when tilting the phone makes the neck droop smoothly.
### Part 3: Calibrate + session + reader (days 7–10)
- [ ] Calibration, zones, timers per zone, hint, simple reader (paste text, then PDF.js).
### Part 4: Stretches + charts (days 11–14)
- [ ] 6 stretch cards, day and week charts, settings, README with honest limits.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| iPhone blocks the sensor | Permission button on first start; explain why |
| Phone tilt ≠ head angle | Say so on the settings page; calibrate to *your* comfy eye level |
| Lying in bed (phone held above face) | If `beta` > 120° or the phone is upside down, pause counting |
| Only works while open | Built-in reader so studying happens inside the app |
| Medical worries | "Pain that lasts or tingling in arms? See a doctor or physio." |

## 11. Demo idea
Open a PDF in the app → hold the phone low on your lap: the giraffe's neck slowly droops and its face gets sad → lift the phone to eye level: it stands tall and smiles → the counter shows "happy neck 9:30 of 12:40".

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
