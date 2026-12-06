# Batch 3 — Part 1: 10 new app ideas (10 new fields)

All 10 are phone-friendly websites built with **HTML + CSS + JavaScript** that save data in the browser. None needs a server for version 1. Evidence: [research.md](research.md)

Difficulty: ⭐ = very easy … ⭐⭐⭐⭐⭐ = hard. The order matches the order of the full plans (Parts 2–6).

## Quick comparison

| # | Idea | Field | Problem | Difficulty | Wow factor |
|---|---|---|---|---|---|
| 1 | 🌱 **Poke the Soil** | Plants | Plants die from overwatering *and* forgetting | ⭐⭐ | It never says "water now"; it says "poke the soil" and learns your plant's real rhythm |
| 2 | 📚 **Page Garden** | Reading | Feeds replaced books | ⭐⭐ | Every 10 pages grows a flower; finished books become a bookshelf |
| 3 | 👕 **Closet Count** | Fashion | Clothes bought, never worn | ⭐⭐ | Cost per wear, and a "forgotten clothes" list from your own data |
| 4 | 🤝 **Kind Deck** | Kindness | Wanting to help but not knowing how | ⭐ | Draw a card; a weekly "Kindness Day" of 5 acts (what the research says works) |
| 5 | 🎨 **Doodle Daily** | Art | "I can't draw" and no habit | ⭐⭐ | A random prompt + 10-minute timer; a wall of your drawings shows progress |
| 6 | 👵 **Ask Grandma** | Family history | Family stories get lost | ⭐⭐ | Question cards for a call, voice answers, and a printable family storybook |
| 7 | 🧽 **Fair Flat** | Home sharing | Chore fights ("I always clean!") | ⭐⭐⭐ | A fair rotation shared through a link/QR, so no server or login is needed |
| 8 | 📷 **One Frame** | Photography | Lots of photos, little looking | ⭐⭐⭐ | One photo a day with a composition challenge and a live grid over the camera |
| 9 | ✨ **Sky Tonight** | Astronomy | "There's nothing to see in the city" | ⭐⭐⭐ | Shows the Moon and planets you *can* see tonight, then you tick them off |
| 10 | 💻 **Bug Snack** | Coding | Coding courses get abandoned | ⭐⭐⭐ | 5-minute daily "spot the bug" snacks with spaced repetition |

---

## 1. 🌱 Poke the Soil: "don't water, check"
**Problem:** Overwatering (33%) and underwatering (32%) kill about the same number of new owners' plants. A fixed "water every 7 days" timer makes overwatering worse.
**Idea:** Each plant gets a card. When it's time to **check**, the app asks: "Poke the soil 2 cm deep. Dry or damp?" Dry → water it → 💧. Damp → "skip, I'll ask again in 2 days". The app **learns** each plant's real rhythm from your answers (the average days between "dry" answers).
**Features:** plant cards with photo and light spot · today's "check" list · dry/damp answer · learned watering rhythm · plant health diary.
**You learn:** averages, dates, `localStorage`, images.
**Twist:** it teaches the right habit (check first) instead of nagging you.

## 2. 📚 Page Garden: "read 10 pages, grow a flower"
**Problem:** Daily reading for fun dropped by more than 40% in 20 years, and the phone feed took its place.
**Idea:** Add a book (search **Open Library** for the cover). Start a 10-minute reading timer or just log pages. Every **10 pages grows a flower** in today's garden bed. A finished book moves to your **bookshelf** with its cover.
**Features:** book search with covers · page log + timer · garden that grows · bookshelf · favourite-quotes jar · yearly goal.
**You learn:** fetch from a free API (no key), SVG/CSS drawing, dates.
**Twist:** reading gets a visible reward, like a game, without points pressure.

## 3. 👕 Closet Count: "what do you really wear?"
**Problem:** Many people never wear a big part of their wardrobe (women said about a third in one survey). The average item was worn ~7 times in one app's data.
**Idea:** Add your clothes quickly (photo + type + price). Each day tap what you wore (10 seconds). The app shows **cost per wear** (price ÷ times worn), your **forgotten clothes** (not worn in 60 days) and a **30-day "shop your closet" challenge**.
**Features:** closet grid · daily "today I wore" · cost per wear · forgotten list · challenge · "sell/donate" pile.
**You learn:** division and sorting, photo grids, filters.
**Twist:** your own numbers instead of a myth, and it saves money too (pairs with Cool-Off Cart).

## 4. 🤝 Kind Deck: "one card, one kind act"
**Problem:** People want to be kind but don't know what to do. Research says kindness raises happiness, and doing 5 acts on one day works best.
**Idea:** A deck of 80 small acts ("text a friend something you admire about them", "hold the door", "help a classmate with notes"). **Draw a card** each day. Or play **Kindness Day**: 5 cards in one day, once a week. Write one line about how it went.
**Features:** card draw with flip animation · close-people / strangers / planet categories · Kindness Day mode · journal · weekly count.
**You learn:** arrays, random picking, CSS 3D flip, `localStorage`.
**Twist:** built straight from the research, including the "5 on one day" finding and the focus on close people.

## 5. 🎨 Doodle Daily: "10 minutes, any pencil"
**Problem:** Arts help wellbeing (WHO review of 3,000+ studies), but people think "I can't draw" and never start.
**Idea:** Every day you get a random **prompt** ("your shoe", "a cloud that looks like an animal", "draw with your other hand"). A **10-minute timer** starts. Take a photo of your drawing. All your drawings form a **calendar wall**, so after a month you can see how you improved.
**Features:** prompt deck (100+) · timer · photo of the drawing · calendar wall · "day 1 vs day 30" view · streak with 2 rest days a week.
**You learn:** camera input, image resize, IndexedDB, grid layouts.
**Twist:** like Tempo Ladder for drawing. Progress you can *see*.

## 6. 👵 Ask Grandma: "the questions you forgot to ask"
**Problem:** Young people who know family stories have higher self-esteem and lower anxiety, but they don't know what to ask, and the stories get lost.
**Idea:** **Question cards** sorted by theme (childhood, first job, love story, hard times, recipes). Pick 3 before a phone call. Write or **record the answer** by voice. Answers become a **family storybook** you can print or save as PDF.
**Features:** question deck · family members · voice or text answers · storybook view · print / PDF · "Do You Know?" quiz for yourself.
**You learn:** MediaRecorder, IndexedDB, print stylesheets.
**Twist:** turns a normal call with grandparents into something you keep forever.

## 7. 🧽 Fair Flat: "whose turn is it, really?"
**Problem:** Dirty dishes (62%) and not cleaning (50%) are the top housemate complaints. Fights are about fairness.
**Idea:** Set up the flat (names + chores) once and share it as a **link/QR code**. The rotation is **calculated from the week number**, so every phone shows the same rota **without a server**. Tick done chores. A fairness chart shows who did what (each phone keeps its own ticks; you can share an update link).
**Features:** set-up wizard · this week's rota · tick done · swap request message · fairness chart · share link/QR.
**You learn:** encoding data in URLs, the modulo operator for rotation, QR codes.
**Twist:** shared app with **no backend**, which is a clever trick worth showing in a portfolio.

## 8. 📷 One Frame: "one photo a day, but a good one"
**Problem:** Taking photos can make you pay more attention, but posting for likes removes the benefit.
**Idea:** Each day one **composition challenge** (rule of thirds, leading lines, reflections, only red things, shadows). The camera screen shows a **live overlay** (thirds grid, centre lines) to help. You keep **one** photo per day (no endless shots). At the end of the month it makes a **collage**.
**Features:** daily challenge + short lesson · live camera with grid overlay (getUserMedia) · one photo per day · month collage (canvas) · private gallery.
**You learn:** camera stream, canvas drawing, image export.
**Twist:** a photography course hidden inside a daily game.

## 9. ✨ Sky Tonight: "the sky isn't empty"
**Problem:** Light pollution hides the Milky Way from more than ⅓ of people, so many think there's nothing to see.
**Idea:** Using your location and **Astronomy Engine** (offline maths), show what you can see tonight even from a city: **the Moon phase and the bright planets** (Venus, Mars, Jupiter, Saturn), and where to look (direction + height in "fists" above the horizon). Tick what you saw → your **sky checklist** grows.
**Features:** tonight card (Moon + up to 5 planets with times) · "where to look" compass · checklist of 20 city-visible objects · observation log · red night mode.
**You learn:** using a science library, angles, Geolocation, dark-mode design.
**Twist:** real astronomy, calculated on the phone, no API.

## 10. 💻 Bug Snack: "5 minutes of code a day"
**Problem:** Online course completion is ~7%. Most people quit early.
**Idea:** Every day 5 tiny **snacks**: short JavaScript code with one bug. Tap the wrong line, or choose what the code prints. Wrong answers come back sooner (**Leitner boxes**, a type of spaced repetition). Optional "run it" button runs the code safely in a sandboxed iframe.
**Features:** 150 snacks in 6 topics · tap-the-bug and "what prints?" types · Leitner boxes · streak · topic progress.
**You learn:** spaced repetition logic, sandboxed iframes, syntax highlighting.
**Twist:** the app teaches the same skills you use to build it.
