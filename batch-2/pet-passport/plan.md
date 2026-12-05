# 🐾 Pet Passport — full plan

## 1. One-sentence pitch
**Pet Passport keeps a profile card and care schedule for each pet, and with one tap adds the reminders (vaccines, deworming, flea treatment) to your phone's own calendar, so you never forget, and no server is needed.**

## 2. Who it's for
A student or young adult with a cat or dog (maybe their first pet) who keeps forgetting when the last flea treatment was, and can't find the vaccination date when the vet asks.

## 3. Why it works (from the research)
- **Forgetting** is the most common reason pet owners miss care. The suggested pattern is **3 reminders**: about a month before, near the date, and after.
- **42%** of pet parents in one vendor survey said they get no reminders from their vet.
- → The app makes the schedule visible and sends reminders **through the phone calendar**, which works even when the website is closed.
- Sources: [research.md → Pets](../research.md#6-pets--animals)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `pets.js`, `care.js`, `ics.js`, `weight.js`) |
| Saving | `localStorage` (photos as small resized images, see risks) |
| Photo | `<input type="file" accept="image/*">` + `FileReader` + canvas resize |
| Reminders | Generate an **`.ics` calendar file** (plain text) and download it with a `Blob` |
| Chart | Inline SVG polyline (no library) |
| Print | `window.print()` + print CSS |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Pets list with photo/emoji, age (calculated from birthday), weight, and the most urgent task.
2. Pet passport: born, weight, microchip (last 4 digits shown), vet name.
3. Care items: type, repeats every (1 / 3 / 6 / 12 months, or custom days), last done → **next due** calculated.
4. Status pills: 🔴 late · 🟡 within 30 days · 🟢 later.
5. **Add to my calendar:** downloads one `.ics` with 3 events per item (1 month before, 1 day before, on the day).
6. Mark as done: date + note → next due moves forward; history saved.
7. Weight log + small chart.
8. "Upcoming" tab: all pets' tasks for the next 30 days.
9. Print passport for the vet.

**Version 2**
- Medicine course tracker (e.g. pills twice a day for 7 days).
- Share a pet with a flatmate (needs a backend).
- PWA notifications as a second reminder option.

**Not doing:** medical advice, dose calculators. The app says **"use the schedule your vet gave you"**.

## 6. Data (`localStorage` key `petPassport`)
```js
{
  pets: [
    { id: "p1", name: "Mochi", species: "cat", breed: "Domestic shorthair", sex: "female",
      born: "2023-03-12", chip: "…4417", vet: "Dr. Asanova", photo: "data:image/jpeg;base64,…",
      care: [
        { id: "c1", type: "flea", label: "Flea treatment", everyMonths: 1,
          history: [ { date: "2026-11-03", note: "" }, { date: "2026-12-05", note: "Spot-on drops" } ] }
      ],
      weights: [ { date: "2026-07-01", kg: 3.7 }, { date: "2026-12-01", kg: 4.2 } ] }
  ]
}
```
**Next due** = last `history` date + `everyMonths`. It's calculated, not stored, so marking done updates it automatically.

## 7. The calendar trick (`ics.js`)
An `.ics` file is plain text that every calendar app understands:
```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//PetPassport//EN
BEGIN:VEVENT
UID:p1-c1-2027-01-14-due@petpassport
DTSTAMP:20261205T090000Z
DTSTART;VALUE=DATE:20270114
SUMMARY:🪱 Mochi: deworming today
END:VEVENT
… (two more events: 1 month before, 1 day before)
END:VCALENDAR
```
- Build the text in JavaScript → `new Blob([text], {type: "text/calendar"})` → download link.
- Use **separate all-day events** instead of alarms, because some calendar apps ignore alarms inside imported files.
- Stable `UID`s so re-importing updates instead of duplicating (works in many calendar apps; tell users to delete old ones if they see doubles).

## 8. Key calculations
| What | How |
|---|---|
| Age | years/months between `born` and today |
| Add months | `new Date(y, m + n, d)`. Careful: 31 Jan + 1 month → clamp to the last day of February |
| Days until due | dates only, `Math.round((due - today) / 86400000)` |
| Status | `< 0` late · `≤ 30` soon · else ok |
| Upcoming | all care items of all pets with days ≤ 30, sorted |

## 9. File structure (app repo)
```
pet-passport/
├── index.html   ← views: pets, passport, add care, calendar, done, weight, upcoming
├── style.css    ← + print.css for the vet printout
├── app.js
├── pets.js      ← add/edit pets, photo resize
├── care.js      ← next due, status, mark done
├── ics.js       ← calendar file builder
└── weight.js    ← log + SVG chart
```

## 10. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Pets (days 1–3)
- [ ] Pets list + add/edit pet form; emoji avatar first.
- [ ] Photo upload resized to ~300 px (canvas → JPEG) to keep storage small.
- ✅ Done when 2 pets with photos survive refresh.

### Part 2: Care schedule (days 4–6)
- [ ] Add care item; type chips; repeat chips; last done date.
- [ ] `nextDue()`, status pills, sort by urgency.
- ✅ Done when a 1-month item last done 3 Nov shows "2 days late" on 5 Dec.

### Part 3: Mark done + history (day 7)
- [ ] Done form with date + note; history list.

### Part 4: Calendar export (days 8–9)
- [ ] `ics.js`: build events, escape commas/semicolons in text, CRLF line endings.
- [ ] Test: import on your phone (iPhone Calendar / Google Calendar).
- ✅ Done when 3 events appear on the right dates.

### Part 5: Weight + upcoming (days 10–11)
- [ ] Weight form, SVG chart, upcoming tab.

### Part 6: Print + polish (days 12–13)
- [ ] Print layout (passport + schedule + history).
- [ ] "Use your vet's schedule" note; empty states.

### Part 7: Publish (day 14)
- [ ] GitHub Pages, README, screenshots.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| Photos fill `localStorage` (≈5 MB limit) | Resize to ~300 px JPEG (≈30 KB). v2: IndexedDB |
| Calendar import differs by app | Separate all-day events (no alarms); short how-to under the button |
| Wrong medical schedule | User enters their vet's schedule; app gives no medical advice |
| Month maths bugs (31st) | Clamp to the last day of the month; test cases |

## 12. Demo idea
Add Mochi → add "Flea treatment, monthly, last 3 Nov" → red "2 days late" → Mark done → green → Download calendar file → open on phone → 3 reminders appear.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
