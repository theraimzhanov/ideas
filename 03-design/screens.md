# Stage 3 — What the app looks like: 🐣 Focus Pet

![All screens](mockups/all-screens.png)

Source of these mockups: [mockups/mockups.html](mockups/mockups.html) (open it in a browser — you can reuse the CSS when building).

## Style guide

| Thing | Choice |
|---|---|
| Background | Warm cream `#FFF8EE` |
| Main colour (buttons) | Purple `#6C5CE7` |
| Pet colour (default) | Orange `#FFB347` |
| Success / warning / fail | `#2BB673` / `#F5A524` / `#E5484D` |
| Text | Dark purple `#2B2340`, grey `#7A7290` |
| Font | System font (no download needed) |
| Shapes | Round corners (16px), big thumb-size buttons |
| Feeling | Cute, calm, never shaming |

---

## 1 · First-time setup
<img src="mockups/1-setup.png" width="260">

- Shown only when there's no saved data.
- Type a pet name, pick 1 of 5 colours.
- **Hatch my pet →** saves to `localStorage` and opens Home.

## 2 · Home
<img src="mockups/2-home.png" width="260">

- Big pet in the middle; its **stage** (Egg/Baby/Kid/Teen/Legend) and **mood**.
- XP bar: minutes so far → minutes needed for next stage.
- Today's minutes + sessions; 🔥 streak at the top.
- **▶ Start focus** opens the Focus screen.
- Bottom nav: Home · Stats · Settings.

## 3 · Focus session
<img src="mockups/3-focus.png" width="260">

- Pick 15 / 25 / 45 minutes (25 selected by default).
- Ring fills as time passes; big `MM:SS` countdown.
- Pet bounces happily while you stay.
- **Give up** → confirm → session saved as failed.

## 4 · You left the tab
<img src="mockups/4-left-tab.png" width="260">

- Appears when you come back after switching tab/app.
- 10-second countdown in the yellow box.
- Back in time → session continues. Too late → fail screen (pet sad, "Try again" button).

## 5 · Session complete
<img src="mockups/5-complete.png" width="260">

- Confetti + "+25 minutes!".
- If the pet reached a new stage → **LEVEL UP** banner and the new look.
- New streak number.
- **Take a 5-min break** (simple break timer) or **Back home**.

## 6 · Stats
<img src="mockups/6-stats.png" width="260">

- 4 cards: today, this week, current streak, best streak.
- Bars for the last 7 days (today highlighted in orange).
- Total sessions done / failed.

## Settings (simple list, not drawn)

- Rename pet, change colour.
- Default session length.
- Grace period (5 / 10 / 20 seconds).
- Reset everything (with "Are you sure?").

➡️ How everything connects: [workflow.md](workflow.md)
