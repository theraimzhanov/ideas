# Stage 1 — 5 app ideas

All 5 are websites that work on a phone, built with **HTML + CSS + JavaScript**. Difficulty: ⭐ = very easy, ⭐⭐⭐⭐⭐ = hard.

## Quick comparison

| # | Idea | Problem it solves | Difficulty | Time to v1 | Wow factor |
|---|---|---|---|---|---|
| 1 | **Focus Pet** | Procrastination | ⭐⭐ | 1–2 weeks | A pet that grows when you study and gets sad if you leave the tab |
| 2 | **Tiny Steps** | Big assignments feel scary | ⭐⭐ | 1 week | A "melting candle" deadline + one-tap "just do 10 minutes" |
| 3 | **Sleep Bank** | Bad sleep | ⭐⭐ | 1 week | Sleep shown as a bank account with "sleep debt" and interest |
| 4 | **Fridge Roulette** | Money + cooking | ⭐⭐⭐ | 1–2 weeks | Type what's in your fridge, spin a wheel, get a cheap recipe |
| 5 | **Study Signal** | Loneliness | ⭐⭐⭐⭐ | 2–3 weeks | "I'm at the library until 6 — join me" map/board for your campus |

**My recommendation: #1 Focus Pet** — it's the easiest of the creative ones, it hits the #1 problem from the research (procrastination, 45%), and it's very easy to show off in a portfolio or class demo.

---

## 1. 🐣 Focus Pet — "your pet eats your focus time"

**Problem:** You sit down to study and open TikTok 3 minutes later.

**Idea:** A focus timer with a cute pixel pet. Every focus session **feeds** the pet and it grows (egg → baby → teen → adult). If you switch tabs during a session, the pet gets sad and the session fails.

**Main features**
- Start a focus session (15 / 25 / 45 min).
- Pet reacts live: happy while you focus, worried if you leave the tab.
- Pet grows with total focus minutes; streak of days in a row.
- Stats: minutes today, this week, best streak.
- Name your pet, pick its colour.

**What you learn:** timers (`setInterval`), the Page Visibility API (detect tab switching — 1 line of code), `localStorage`, CSS animations.

**Creative twist:** emotional feedback instead of a boring countdown.

---

## 2. 🕯️ Tiny Steps — "break the monster into bites"

**Problem:** "Write a 10-page essay" is so scary you don't start.

**Idea:** Type a big task + deadline. The app helps you split it into **tiny 10-minute steps**. The deadline is shown as a candle that melts as time passes. A big button says **"Just do ONE step"** and starts a 10-minute timer.

**Main features**
- Add task + deadline; add small steps (with suggested templates: essay, exam, project).
- Candle visual that shrinks toward the deadline.
- "One step" button → 10-minute timer → tick the step → confetti.
- Progress bar per task.

**What you learn:** dates and time maths, lists (add/delete/edit), `localStorage`, CSS shapes.

**Creative twist:** the melting candle makes deadlines visible without being stressful.

---

## 3. 🏦 Sleep Bank — "you owe your body 6 hours"

**Problem:** Students sleep badly but don't notice how much it adds up.

**Idea:** Log what time you slept and woke up. The app treats sleep like **money**: your target (e.g. 8h) is your "salary", short nights create **sleep debt**, and good nights pay it back. A fake bank statement shows your week.

**Main features**
- Log bedtime + wake time (2 taps).
- Balance: "+1h 20m" or "−4h 10m sleep debt".
- Weekly "bank statement" with a chart.
- Funny messages: "Your body has sent you a late-payment notice."

**What you learn:** time calculations, simple charts (Chart.js), `localStorage`.

**Creative twist:** money metaphor makes a boring habit funny and easy to understand.

---

## 4. 🎡 Fridge Roulette — "what can I cook with 2 eggs and rice?"

**Problem:** Little money, little time, random leftovers, so you order expensive food.

**Idea:** Type the ingredients you have. The app finds recipes from a **free recipe API** ([TheMealDB](https://www.themealdb.com/api.php)) and puts them on a **spinning wheel**. Spin → that's dinner.

**Main features**
- Ingredient input with chips (eggs ✕, rice ✕).
- Fetch matching recipes from the API.
- Animated spin wheel to choose.
- Recipe page with steps; save favourites.

**What you learn:** `fetch` and APIs, async JavaScript, canvas/CSS rotation animation.

**Creative twist:** turns "I don't know what to eat" into a game.

**Harder because:** you depend on an outside API, and its ingredient search is limited (one ingredient at a time) so you need to combine results yourself.

---

## 5. 📡 Study Signal — "study alone, together"

**Problem:** Students feel lonely, but asking someone to hang out feels awkward.

**Idea:** Post a "signal": *"Library 2nd floor, until 18:00, studying maths, anyone welcome."* Other students on your campus see the live board and can tap **"I'm coming"**. Low pressure — you're studying anyway.

**Main features**
- Post a signal (place, until when, subject).
- Live board of active signals; they disappear when time runs out.
- "I'm coming" counter.
- Simple login.

**What you learn:** a real backend (Supabase or Firebase), login, real-time updates.

**Creative twist:** "soft socialising" — meeting people without the pressure of a plan.

**Harder because:** needs a server, accounts, and safety (don't show exact locations, report button). Great as a **version 2 project** after you've finished an easier one.

---

## Next step

Pick one (or keep my recommendation, **Focus Pet**). Because you were asleep, I went ahead and made the full plan and design for **Focus Pet** as a draft — see [`02-plan`](../02-plan/) and [`03-design`](../03-design/). If you choose another idea, I'll make the plan for that one instead.
