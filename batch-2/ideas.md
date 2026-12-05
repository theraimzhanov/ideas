# Batch 2 — Part 1: 10 new app ideas (10 different fields)

All are phone-friendly websites built with **HTML + CSS + JavaScript** and saved in `localStorage`. None needs a server for version 1.

Difficulty: ⭐ = very easy … ⭐⭐⭐⭐⭐ = hard. The order matches the order of the full plans (Parts 2–6).

## Quick comparison

| # | Idea | Field | Problem | Difficulty | Wow factor |
|---|---|---|---|---|---|
| 1 | 🌦️ **Mood Weather** | Mental wellbeing | Feelings pile up without being understood | ⭐⭐ | Your month becomes a weather map |
| 2 | 🧊 **Cool-Off Cart** | Finance | Impulse buys from social media | ⭐⭐ | Wants "freeze" for 72 h; skipped buys fill a savings jar |
| 3 | 🥛 **Use-It-Up** | Food | Forgotten food going bad | ⭐⭐ | A fridge where items change colour as they get close to expiring |
| 4 | 🎮 **Rejection XP** | Career | Job rejections and ghosting feel crushing | ⭐⭐ | Every rejection = XP; "100 rejections" challenge |
| 5 | 🌍 **Eco Bingo** | Environment | Climate worry → freezing, not acting | ⭐⭐ | Weekly bingo card of tiny eco actions |
| 6 | 🐾 **Pet Passport** | Pets | Forgetting vaccines, meds, flea treatment | ⭐⭐ | One tap adds reminders to your phone calendar |
| 7 | 🗺️ **Walk the World** | Fitness | Not moving enough; gym anxiety | ⭐⭐ | Your walks move a pin along a famous route |
| 8 | 🎸 **Tempo Ladder** | Music | Quitting an instrument, not seeing progress | ⭐⭐⭐ | Metronome + speed graph + "then vs now" recordings |
| 9 | 🦜 **Parrot Practice** | Language | Afraid to speak out loud | ⭐⭐⭐ | Speak to the browser; it checks your sentence privately |
| 10 | 🎲 **Dice Walk** | Travel / local | Staying in, not knowing your own city | ⭐⭐⭐ | Roll dice → a random mini-adventure near you |

---

## 1. 🌦️ Mood Weather — "how's the weather inside you?"
**Problem:** Stress and sadness build up quietly. Research shows writing helps most when you *think about why*, not just vent.
**Idea:** Once a day, pick your inner weather (☀️ sunny · ⛅ cloudy · 🌧️ rainy · ⛈️ stormy · 🌈 after the storm) and write **one sentence: "because…"**. The calendar becomes a weather map of your month.
**Features:** daily check-in in 10 seconds · month "forecast" calendar · patterns ("Mondays are often rainy") · gentle prompts on stormy days · private, saved only on the device.
**You learn:** dates and calendars, `localStorage`, simple counting and statistics.
**Twist:** weather is a friendly, non-clinical way to talk about feelings.
**Care:** not a therapy app. Include a "need help now?" link to local helplines.

## 2. 🧊 Cool-Off Cart — "want it? Freeze it first."
**Problem:** 53% of students feel social-media pressure to overspend.
**Idea:** When you want to buy something, add it to the **freezer** (name, price, link). It stays frozen for 72 hours. When it thaws, the app asks **"Still want it?"**. Yes → buy guilt-free. No → the price drops into your **"money saved" jar**.
**Features:** add an item in 10 seconds · ice-melting countdown · decision screen · savings jar with total · "you skipped 7 of 10 wants" stats.
**You learn:** timers with real dates, lists, simple CSS animation.
**Twist:** it doesn't say "no", it says "later". Easier to accept.

## 3. 🥛 Use-It-Up — "eat me first!"
**Problem:** Households waste over 1 billion meals a day, often because food is forgotten at the back of the fridge.
**Idea:** A drawing of your fridge. Add items with quick presets (milk = 7 days, bread = 5…). Items turn **green → yellow → red** as they get close to expiry. An "Eat me first" list on top. Mark items as eaten 😋 or binned 🗑️ to see your score.
**Features:** quick-add presets · coloured fridge shelves · eat-first list · eaten vs wasted score each month.
**You learn:** date maths, sorting, grids in CSS.
**Twist:** a fridge you can *see* on your phone at the supermarket.
**Different from Fridge Roulette (batch 1)?** Yes: that one picks recipes, this one stops waste.

## 4. 🎮 Rejection XP — "collect 100 no's"
**Problem:** 81% of applicants are rejected without talking to a human. 68% of grads get ghosted.
**Idea:** A job-application tracker that turns the hunt into a game. Applying = +10 XP, rejection = **+15 XP** (you were brave), interview = +50. No reply after 21 days → automatically marked "👻 ghosted" (+5 XP, move on). Challenge: **reach 100 rejections**.
**Features:** board with columns (Applied → Interview → Offer / Rejected / Ghosted) · XP bar and levels · weekly goal · notes per company.
**You learn:** a board layout, moving items between columns, dates.
**Twist:** reframes rejection as progress, which is a known coaching technique.

## 5. 🌍 Eco Bingo — "small actions, full card"
**Problem:** 85% of young people worry about climate. Many freeze instead of acting.
**Idea:** Every Monday you get a new **5×5 bingo card** of tiny, doable actions ("reusable bottle", "meat-free lunch", "walk instead of bus", "fix something"). Tap to mark. A line = BINGO 🎉. A full card = "Planet Hero" badge.
**Features:** random weekly card from a list of 60 actions · bingo detection · weekly history · share card as image.
**You learn:** grids, random shuffling, win checking (rows, columns, diagonals).
**Twist:** turns climate worry into a game you can finish this week.

## 6. 🐾 Pet Passport — "never forget the flea pill again"
**Problem:** Forgetting is the most common reason for missed vet care, and 42% of owners say they get no reminders.
**Idea:** Make a profile card for each pet (photo, name, birthday, weight). Add care items that repeat (vaccine yearly, deworming every 3 months, flea treatment monthly). **One tap adds the reminders to your phone's calendar**, so no server is needed.
**Features:** pet cards · care schedule with "next due" · ".ics" calendar export with 3 reminders (a month before, a day before, on the day) · weight chart · printable passport.
**You learn:** forms, images (`FileReader`), generating a file for download.
**Twist:** the calendar trick replaces push notifications, which would need a server.

## 7. 🗺️ Walk the World — "walk the Silk Road from your room"
**Problem:** 2.5+ hours of activity a week is linked to lower anxiety, but some students avoid gyms.
**Idea:** Log walks, runs or any workout (minutes → km). Your total moves a pin along a **famous route**, like the Silk Road, Paris → Rome, or the Great Wall. Reaching a city unlocks a **postcard** with a fun fact.
**Features:** quick log · journey progress on a simple route drawing · postcards collection · weekly 150-minute goal ring.
**You learn:** maths for distance and percentages, SVG paths, `localStorage`.
**Twist:** exercise becomes travel. No gym, no body photos.

## 8. 🎸 Tempo Ladder — "watch your speed climb"
**Problem:** Beginners quit an instrument mostly from lack of practice and lost interest. They don't see progress.
**Idea:** For each song or exercise, practise with the built-in **metronome** and log the fastest tempo you can play cleanly. A graph shows 60 → 72 → 88 BPM climbing. Record a 30-second clip each week and play **"then vs now"**.
**Features:** metronome (Web Audio) · songs list with target BPM · tempo graph · audio clips (MediaRecorder) · practice streak.
**You learn:** Web Audio timing, recording audio, simple charts.
**Twist:** hearing your week-1 recording is a huge motivation boost.
**Harder because:** accurate metronome timing and storing audio (use IndexedDB or keep only the last clips).

## 9. 🦜 Parrot Practice — "speak without being judged"
**Problem:** Speaking is learners' most important skill and their weakest, and they are afraid of being heard making mistakes.
**Idea:** The app shows a sentence (with translation). You press 🎤 and say it. The browser's **speech recognition** turns it into text, and the app highlights words it understood ✅ and missed ❌. Retry as often as you like; nobody hears you.
**Features:** phrase packs (travel, café, interview) · word-by-word match · "listen" button (text-to-speech) · daily 5-phrase goal · add your own phrases.
**You learn:** Web Speech API (speech → text and text → speech), string comparison.
**Twist:** the computer "listens" to you, which is less scary than a person.
**Harder because:** speech recognition works best in Chrome/Edge; plan a fallback (type it instead).

## 10. 🎲 Dice Walk — "let the dice plan your afternoon"
**Problem:** Young people are the loneliest age group and often stay in scrolling.
**Idea:** Tap to roll. You get a **direction, a time, and a mission**, like *"Walk 12 minutes north-east. Find something blue. Take a photo."* At the end, your path appears on a map (Leaflet + OpenStreetMap). Collect missions in a logbook.
**Features:** dice roll animation · compass direction (from geolocation) · 50+ missions · timer · map of your walk · logbook.
**You learn:** Geolocation API, maps with Leaflet, random generation.
**Twist:** a tiny adventure in your own city in 30 minutes.
**Harder because:** GPS on phones, maps, and safety (daylight-only reminder, no sharing locations).

---

## Next
Parts 2–6 give each idea a full plan, screen mockups and workflow diagrams, 2 ideas per part, in this order. Progress: [PROGRESS.md](PROGRESS.md).
