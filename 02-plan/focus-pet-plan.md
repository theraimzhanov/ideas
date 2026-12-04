# Stage 2 — Full plan: 🐣 Focus Pet

> Draft made while you were asleep, using my recommended idea. If you pick a different idea, I'll redo this stage for it.

## 1. One-sentence pitch

**Focus Pet is a study timer with a pixel pet that grows when you focus and gets sad when you switch tabs.**

## 2. Who it's for

A student who wants to study for 25 minutes without opening their phone or another tab — and who would rather be motivated by something cute than by guilt.

## 3. Tech stack (all free, beginner-friendly)

| Part | Tool | Why |
|---|---|---|
| Structure | **HTML** | One page, 4 screens shown/hidden with JavaScript |
| Style | **CSS** | Colours, layout, pet animations (`@keyframes`) |
| Logic | **Plain JavaScript** | Timer, pet growth, stats — no framework to learn first |
| Saving data | **`localStorage`** | Saves in the browser, no server or login needed |
| Tab detection | **Page Visibility API** (`document.hidden`) | Knows when you leave the tab |
| Pet art | **Emoji or simple CSS/SVG shapes** | No drawing skills needed; swap for real pixel art later |
| Hosting | **GitHub Pages** (or Netlify) | Free, gives you a link to share |
| Code editor | **VS Code** + Live Server extension | Instantly see changes |

## 4. Features — what's in and what's later

**Version 1 (must have)**
1. First-time setup: name your pet, choose a colour.
2. Home screen: pet, its stage, today's minutes, streak, "Start focus" button.
3. Focus session: choose 15 / 25 / 45 min, big countdown, pet reacts.
4. Tab-switch rule: leave the tab → warning + 10-second grace period → if not back, session fails and pet is sad.
5. Session complete: pet eats, XP bar fills, maybe it evolves.
6. Stats screen: today, this week, total, best streak, last 7 days as bars.
7. Everything saved in `localStorage`.

**Version 2 (nice to have, only after v1 works)**
- Sound effects + break timer (5 min after each session).
- Pet accessories unlocked by streaks (hat at 3 days, glasses at 7 days…).
- Install it on your phone home screen (PWA).
- Dark mode.

**Not doing** — accounts, friends, servers, payments. Keeps it easy.

## 5. Pet growth rules

| Stage | Look | Total focus minutes needed |
|---|---|---|
| 0 | 🥚 Egg | 0 |
| 1 | 🐣 Baby | 25 |
| 2 | 🐥 Kid | 150 |
| 3 | 🐤 Teen | 500 |
| 4 | 🦅 Legend | 1500 |

Mood:
- **Happy** — studying now, or completed a session today.
- **Worried** — you left the tab during a session (grace period).
- **Sad** — last session failed, or no focus for 2+ days.
- **Sleepy** — nothing yet today.

The pet **never dies** — failing only makes it sad until your next good session. (Kind design = people keep using it.)

## 6. Data saved (one object in `localStorage`)

```js
// key: "focusPet"
{
  pet: { name: "Mochi", color: "#FFB347", createdAt: "2026-12-04" },
  totalMinutes: 175,            // decides the growth stage
  sessions: [                   // history, newest last
    { date: "2026-12-04", minutes: 25, success: true },
    { date: "2026-12-04", minutes: 25, success: false }
  ],
  streak: { current: 3, best: 5, lastDay: "2026-12-04" },
  settings: { defaultMinutes: 25, graceSeconds: 10 }
}
```

Stage, mood, today's minutes and the weekly chart are **calculated** from this, not stored.

## 7. File structure (the app repo)

```
focus-pet/
├── index.html      ← all 4 screens
├── style.css       ← colours, layout, animations
├── app.js          ← screen switching + start-up
├── timer.js        ← countdown + tab detection
├── pet.js          ← stage, mood, growth
├── storage.js      ← load/save localStorage
└── README.md
```

## 8. Build in parts (≈ 2 weeks, ~1 hour a day)

Each part ends with something you can **see working**. Don't start the next part until the current one works.

### Part 1 — Skeleton & screens (days 1–2)
- [ ] Create repo `focus-pet`, add `index.html`, `style.css`, `app.js`.
- [ ] Make 4 `<section>`s: setup, home, focus, stats.
- [ ] Function `showScreen(name)` hides all and shows one.
- [ ] Style the home screen with fake numbers.
- ✅ **Done when:** you can click between all 4 screens on your phone.

### Part 2 — The timer (days 3–4)
- [ ] Buttons 15 / 25 / 45 set the time.
- [ ] `setInterval` every second, show `MM:SS`.
- [ ] Use the **end time** (`Date.now() + minutes*60000`) instead of counting down, so it stays correct if the browser sleeps.
- [ ] Give up button.
- ✅ **Done when:** a 1-minute test session counts down and ends.

### Part 3 — Tab detection (day 5)
- [ ] Listen to `visibilitychange`.
- [ ] If hidden during a session → start 10-second grace timer.
- [ ] Back in time → continue. Not back → session fails.
- ✅ **Done when:** switching tabs for 15 seconds fails the session.

### Part 4 — Save data (days 6–7)
- [ ] `storage.js`: `load()` and `save(data)` with `JSON.parse/stringify`.
- [ ] Save a session record at the end of each session.
- [ ] Update `totalMinutes` and streak.
- [ ] First-time setup screen saves pet name + colour.
- ✅ **Done when:** you refresh the page and nothing is lost.

### Part 5 — The pet comes alive (days 8–10)
- [ ] `getStage(totalMinutes)` and `getMood(data)` in `pet.js`.
- [ ] Show the right emoji/shape + colour.
- [ ] CSS animations: bounce (happy), shake (worried), droop (sad), slow breathing (sleepy).
- [ ] XP bar to the next stage.
- [ ] "Level up!" celebration when it evolves.
- ✅ **Done when:** finishing a session visibly changes the pet.

### Part 6 — Stats screen (days 11–12)
- [ ] Today / this week / total / best streak cards.
- [ ] Last-7-days bars (simple `<div>`s with height = minutes — no library needed).
- ✅ **Done when:** stats match your real sessions.

### Part 7 — Polish & publish (days 13–14)
- [ ] Mobile layout check, big buttons, readable text.
- [ ] Empty states ("No sessions yet — your egg is waiting 🥚").
- [ ] Publish on GitHub Pages, test the link on your phone.
- [ ] README with screenshots + link.
- ✅ **Done when:** a friend can open the link and use it without your help.

## 9. Risks & simple fixes

| Risk | Fix |
|---|---|
| Phone locks the screen during a session → counts as leaving? | Treat it the same as a tab switch in v1; mention it in the app ("keep this screen open"). Later: allow screen-off. |
| Browser throttles timers in background | Use the end-time method (Part 2). |
| User clears browser data → pet lost | Add "Export / Import save" button in v2. |
| Getting stuck on art | Use emoji in v1. Art is a v2 upgrade. |

## 10. How to show it off

- 30-second screen recording: start session → switch tab → pet panics → come back → pet levels up.
- Put the GitHub Pages link in your CV/portfolio.

➡️ What it looks like: [03-design](../03-design/)
