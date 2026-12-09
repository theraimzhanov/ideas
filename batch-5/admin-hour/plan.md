# 📋 Admin Hour — full plan

## 1. One-sentence pitch
**Admin Hour collects every boring task (bills, forms, renewals, appointments) into one stack the moment you think of it, then turns them into a single 30-minute "boss fight" once a week, where each finished task hits the Paper Pile monster, with a reminder only for things that are truly urgent.**

## 2. Who it's for
Students who just moved out or started university and suddenly have rent, phone bills, scholarship forms, a student card to renew and a dentist to book, and who keep these in their head (or forget them until a late fee arrives).

## 3. Why it works (from the research)
- A survey of **2,243 UK adults** found people spend about **one hour a day** on admin, and it costs stress too.
- In a US study, **paperwork raised the odds of missing or delaying care by almost 50%**, and **young adults** reported more paperwork trouble than older people.
- For student-aid forms, **deadlines** were a real barrier, and **timely, personal reminders** increased filing.
- → Three design rules: **(1) capture** a task in seconds so it leaves your head, **(2) batch** tasks into one weekly session instead of 20 nagging reminders, **(3) remind only when it's urgent** (deadline in 3 days).
- A game layer (a boss with a health bar) makes the dullest 30 minutes of the week a bit fun.
- Sources: [research.md → Life admin](../research.md#9-life-admin-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `stack.js`, `session.js`, `repeat.js`) |
| Saving | `localStorage` |
| Reminders | Notifications API + service worker (weekly session + urgent ones); `.ics` file for the weekly session as a backup |
| Boss | SVG monster + CSS shake animation on each hit |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Quick add**: task name, deadline (optional), minutes it takes (5 / 10 / 20 / 40), repeat (none, monthly, yearly).
2. **Stack** sorted by deadline; tasks without a date at the bottom.
3. **Urgent**: deadline in **3 days or less** → one reminder, red tag.
4. **Weekly Admin Hour** (you choose: Sunday 18:00, 30 minutes): the app picks tasks that fit 30 minutes, most urgent first; big tasks get **split** ("Scholarship form, part 1 of 2").
5. **Boss fight**: the Paper Pile has health = planned minutes; each done task hits it.
6. **Victory**: tasks done, minutes used, tasks left, weeks in a row.
7. **Repeat tasks**: rent every 1st, phone bill every 14th, student card every year.
8. **Student starter list**: 12 common tasks to add with one tap.

**Version 2**
- Documents folder: photo of a letter attached to its task.
- Shared flat tasks (internet bill split).
- "Body double" mode: a friend does their Admin Hour at the same time, by link.

**Not doing:** bank connections, paying bills inside the app, storing passwords or ID numbers.

## 6. Data
`localStorage` key `adminHour`:
```js
{ session: { day: 0, time: "18:00", minutes: 30 },          // Sunday
  tasks: [
    { id: 2, name: "Pay phone bill (€12)", due: "2026-12-14", min: 5, repeat: "monthly", done: null },
    { id: 3, name: "Scholarship form", due: "2026-12-20", min: 40, parts: 2, partsDone: 0 },
    { id: 6, name: "Return library book", due: "2026-12-12", min: 10, done: "2026-12-11" }, … ],
  history: [ { date: "2026-12-13", planned: 30, used: 28, done: 3 } ], weeksInARow: 4 }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Order | by due date, no date last | library 12 Dec, phone 14 Dec, trial 16 Dec… |
| Urgent | `due − today ≤ 3` days → red + one reminder | 9 Dec: library book (3 days) |
| Session plan | most urgent first, add while total ≤ 30 min | phone 5 + trial 5 + scholarship part 1 20 = **30** |
| Split | task > 30 min → parts of 20 | 40-min form → 2 × 20 |
| Boss health | planned minutes; done task subtracts its minutes | 30 → 20 after two 5-min tasks |
| Weeks in a row | session done each week | 4 |
| Repeat | when done, make the next one | phone bill 14 Dec → 14 Jan |

## 8. File structure (app repo)
```
admin-hour/
├── index.html   ← views: stack, add, session start, fight, victory, settings
├── style.css
├── app.js
├── stack.js     ← sort, urgent (pure functions → easy to test)
├── session.js   ← plan 30 minutes, split, boss health
├── repeat.js
├── starter.js   ← 12 common student tasks
└── sw.js
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Stack (days 1–3)
- [ ] Quick add, sorted stack, urgent tag, done.
### Part 2: Session plan (days 4–5)
- [ ] Pick tasks for 30 min, split big ones. Test: the 8-task stack → phone + trial + scholarship part 1.
### Part 3: Boss fight (days 6–8)
- [ ] Timer, boss SVG and health bar, hit animation, victory screen.
- ✅ Done when ticking a 5-minute task takes 5 off the boss.
### Part 4: Repeat + reminders (days 9–10)
- [ ] Monthly/yearly repeats, weekly + urgent notifications, `.ics`, starter list, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Skipping Admin Hour | It moves to the next day once; urgent tasks still remind you |
| A task takes longer than planned | "Need more time?" +10 min button; the rest moves to next week |
| Notifications fail (iPhone) | `.ics` weekly event as a backup |
| Sensitive data | The app stores only task names; a warning not to type ID or card numbers |
| Stack grows too big | Shows "2 hours of tasks: try a 45-minute session this week?" |

## 11. Demo idea
Quick add "Cancel music free trial, by 16 Dec, 5 min" → Sunday 18:00: the Paper Pile appears with 30 HP → tick "Pay phone bill": the monster shakes, 25 → tick "Cancel trial": 20 → finish the first half of the scholarship form → 💥 victory: "3 tasks in 28 minutes, 4 weeks in a row".

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
