# Batch 5 — Part 1: 10 new app ideas (everyday life) 🏠

All 10 are phone-friendly websites built with **HTML + CSS + JavaScript** that save data in the browser. None needs a server or an API key for version 1. Evidence: [research.md](research.md)

**Shared rule for this batch:** *don't nag, show.* Each app turns an easy-to-forget habit into something you can see or play with, and it keeps reminders few.

Difficulty: ⭐ = very easy … ⭐⭐⭐⭐⭐ = hard. The order matches the order of the full plans (Parts 2–6).

## Quick comparison

| # | Idea | Field | Problem | Difficulty | Wow factor |
|---|---|---|---|---|---|
| 1 | 💧 **Bottle Lines** | Drinking water | Water apps count abstract "glasses" and nag | ⭐ | Draw lines on a picture of *your* bottle; tap the line you reached |
| 2 | 👀 **Far Look** | Eyes & screens | Only 37% know the 20-20-20 rule | ⭐⭐ | Every 20 min: "find something far away that is green", a 20-second eye game |
| 3 | 🦒 **Giraffe Neck** | Posture | ~1 in 2 students have neck pain | ⭐⭐⭐ | The phone's tilt sensor bends a giraffe's neck as you scroll |
| 4 | 🚌 **Stop Cards** | Commute | Long trips steal study time | ⭐⭐ | Your deck is split into "stops"; finish one card set per bus stop, offline |
| 5 | 📦 **Maybe Box** | Decluttering | "I might need it" stops every decision | ⭐⭐ | Swipe one thing a day: Keep / Go / Maybe; Maybe items get a 30-day timer |
| 6 | 🩹 **CPR Beat** | First aid | Only ~40% are trained; CPR doubles survival | ⭐⭐ | Tap the screen to a 110-beat song; it tells you if you're too slow or fast |
| 7 | 🎁 **Gift Whisper** | Birthdays & gifts | People prefer gifts they asked for | ⭐⭐ | Save hints friends drop all year; 10 days before their birthday, the list appears |
| 8 | 🔧 **Fixed It!** | Repair & DIY | Broken things get thrown away | ⭐⭐ | Photo steps of a repair; a "fixed wall" with money saved and kg kept out of the bin |
| 9 | 📋 **Admin Hour** | Life admin | ~1 hour a day of admin; young adults struggle most | ⭐⭐ | All forms and bills in one stack; clear them in one weekly "boss fight" |
| 10 | 🧥 **Layer Up** | Weather | "30% rain" confuses people; one rule doesn't fit all | ⭐⭐⭐ | Learns *your* "too cold / OK / too warm" and says what to wear today |

---

## 1. 💧 Bottle Lines: "your bottle, your lines"
**Problem:** Water apps ask you to log "glasses", which nobody counts, and send reminders that you mute in a day. Their claims ("8 glasses or your brain shrinks") have no clear source.
**Idea:** Take a photo of **your own bottle** (or pick a shape). Mark 4 lines on it, like a real time-marker bottle: 10:00, 13:00, 16:00, 19:00. During the day, tap the line you've drunk down to. Refills count as new bottles. The bottle picture empties as you drink, and the day's total in litres builds up. Honest tips: "a little tired and headachy? Try a glass first."
**Features:** bottle photo or shape · 4 time lines · tap to mark · refills · day total vs your goal (default 1.5 L) · 7-day dots · max 2 gentle reminders a day.
**You learn:** drawing on an image with `<canvas>`, time of day, `localStorage`, simple notifications.
**Twist:** it copies a real trick (lines on a bottle) instead of inventing a new chore.

## 2. 👀 Far Look: "find something far away that is green"
**Problem:** About 3 in 4 students in one study had eye-strain symptoms, but most didn't know or use the 20-20-20 rule.
**Idea:** While you study, a soft timer runs. Every 20 minutes a little card slides in: **"Look out of the window: find something far away that is *green*."** You look for 20 seconds (the card counts down), then tap the colour you found. The app builds a **"far-away palette"**: a collection of colours you found each day. The challenge changes: a colour, "something moving", "the farthest thing you can see", "count windows".
**Features:** study timer with 20-minute eye breaks · 60 challenges · 20-second countdown · colour palette of the day · daily breaks done · quiet mode.
**You learn:** timers, the Page Visibility API, colour pickers, CSS animation.
**Twist:** the break is a tiny game of "I spy" for your eyes, not a guilt pop-up.

## 3. 🦒 Giraffe Neck: "see your head angle"
**Problem:** Around half of students in several studies report neck pain, and long phone use goes with worse pain.
**Idea:** A giraffe stands at the top of the screen while you use the app's timer. The phone's **motion sensor** knows how flat you hold it. Phone held low and flat = your head is bent = the giraffe's **neck droops**. Lift the phone to eye level and the giraffe stands proud. A day chart shows "minutes with a happy giraffe". Short 1-minute neck stretches with drawings.
**Features:** tilt reading (DeviceOrientation) · giraffe that bends with you · "happy neck" minutes · daily chart · 6 stretch cards · calibration.
**You learn:** device sensors, the iPhone permission step, SVG animation, smoothing noisy data.
**Twist:** it measures instead of guessing, and the giraffe makes it funny instead of preachy.
**Limit:** it only works while the app is open (a website can't read the sensor in the background), so it's a "posture practice" timer, not a 24/7 tracker.

## 4. 🚌 Stop Cards: "one set per stop"
**Problem:** Longer trips to school lower grades, mostly by eating study time and energy. 30% of Toronto students travel an hour or more each way.
**Idea:** Tell the app your route once: number of stops and minutes (for example 12 stops, 35 min). Paste or make flashcards. The app splits them into **"stops"**: about 3 cards per stop. On the bus, you do a stop's cards and tap **"next stop"**. A **route line** fills up with the stops you've passed. Everything works **offline**.
**Features:** route setup · flashcard decks · split by stops · Leitner repeat · route progress line · offline (PWA) · big buttons for one hand.
**You learn:** service workers and offline caching, splitting data into groups, Leitner boxes.
**Twist:** the bus route becomes your progress bar.

## 5. 📦 Maybe Box: "one thing a day"
**Problem:** Clutter goes with stress and procrastination. The hardest part is deciding ("I might need it").
**Idea:** Once a day, pick **one thing** in your room and take a photo. Swipe: **Keep** (it stays), **Go** (donate, sell or bin), or **Maybe**. Maybe things go into a virtual **Maybe Box** with a **30-day timer**. Put the real thing in a real box. If you didn't open the box in 30 days, the app asks "still need it?". A counter shows things let go and a before/after photo of your shelf.
**Features:** photo of one item · Keep / Go / Maybe swipe · where it went (donate, sell, bin) · 30-day maybe timer · let-go counter · before/after photos.
**You learn:** photos in IndexedDB, swipe gestures, dates and countdowns.
**Twist:** "Maybe" with a timer makes the scary decision small and safe.

## 6. 🩹 CPR Beat: "keep the rhythm"
**Problem:** Bystander CPR more than doubles survival from cardiac arrest, but only about 40% of people are trained, and skills fade.
**Idea:** A 3-minute refresher: **1.** the steps as big picture cards (check, call, push hard and fast in the middle of the chest), **2.** a **rhythm game**: tap the screen (or a cushion with the phone on it) to a beat. The app measures your speed: aim for **100–120 a minute**, with a green zone. **3.** a "what would you do?" scenario quiz. It links to a real course and says clearly: **"This is practice, not a course. In an emergency, call your local number."**
**Features:** steps cards · tap-tempo game with live speed meter · 2-minute rounds · scenario quiz · local emergency number setting · reminder every 3 months.
**You learn:** Web Audio API (a metronome), measuring tap speed, fair game scoring.
**Twist:** a life-saving skill trained like a rhythm game.

## 7. 🎁 Gift Whisper: "write down the hint when you hear it"
**Problem:** People like gifts they asked for more than surprise gifts, but givers forget the hints and search for ideas the night before.
**Idea:** Add friends with their birthdays. When a friend says "I really need a new phone case" or "I love that café", open the app and **whisper** it in: one line, 5 seconds. **10 days before** their birthday, the app shows their hints, a budget, and a "done" button. You can also share **your own wish list** by link, so others get it right too.
**Features:** friends + birthdays · quick hint (text or photo) · reminder 10 days before · hint list with budget · "given" history (no repeats) · my wish list link · add birthdays to your calendar (.ics).
**You learn:** dates and "days until", notifications, link sharing (data in the URL), making calendar files.
**Twist:** it's a hint catcher, not a gift-idea shop.

## 8. 🔧 Fixed It!: "a wall of things you saved"
**Problem:** Broken things get thrown away because fixing feels hard. People love things they made themselves, **but only if they finish**.
**Idea:** Start a repair (a torn hoodie, a loose chair leg, a phone screen protector). The app guides you through **small photo steps**: before photo, "what's wrong?", tools, steps, after photo. Finished repairs go on your **"Fixed wall"** with money saved (what a new one costs) and kg kept out of the bin. Beginner guides: sew a button, fix a zip, glue a shoe, tighten a screw.
**Features:** repair log with before/after photos · step checklist · 8 beginner guides · fixed wall · money and kg counters · share a repair card.
**You learn:** photo steps in IndexedDB, checklists, sums and totals, creating an image to share with `<canvas>`.
**Twist:** the wall of finished repairs makes you proud, which is what makes you fix the next thing.

## 9. 📋 Admin Hour: "one boss fight a week"
**Problem:** Adults spend about an hour a day on admin, and young adults struggle with paperwork most. Students are new to bills, forms, renewals and deadlines.
**Idea:** Throw every admin task into the **stack** as soon as you think of it: "renew student card (by 15 Jan)", "pay phone bill", "scholarship form". The app sorts the stack by deadline. Once a week (you pick the time, e.g. Sunday 18:00) it's **Admin Hour**: a 30-minute timer, the stack as a "boss" with a health bar, and each done task hits the boss. Urgent things (deadline in 3 days) still get a reminder.
**Features:** quick add · deadlines and "how long it takes" · sorted stack · weekly session with timer · boss health bar · urgent reminders · repeat tasks (rent every month) · student starter list.
**You learn:** sorting by date, repeat rules, a game-style progress bar, notifications.
**Twist:** batching boring tasks into one weekly game, instead of 20 nagging reminders.

## 10. 🧥 Layer Up: "what should *I* wear today?"
**Problem:** People misread "30% chance of rain", and the same 10 °C feels warm to one person and cold to another.
**Idea:** Every morning, Layer Up gets the free forecast (Open-Meteo, no key) and shows **one picture**: what to wear and whether to take an umbrella. In the evening it asks one question: **"Today you wore a hoodie at 9 °C. Were you too cold, OK, or too warm?"** After a week it learns *your* feeling ("you're cold below 11 °C, not 8 °C"). Rain is explained in plain words: "Rain on about 3 of 10 days like this. Umbrella: small one."
**Features:** forecast for your city · outfit picture (T-shirt, hoodie, jacket, coat, umbrella) · evening feeling check · personal temperature line · plain-word rain · 7-day "how right was I".
**You learn:** a free weather API with `fetch`, geolocation, a simple learning rule, SVG outfit pictures.
**Twist:** a weather app that learns *you*, not just the sky.
