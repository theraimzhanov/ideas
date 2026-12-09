# Batch 6 — Part 1: 10 new app ideas (fun & community) 🎉

All 10 are phone-friendly websites built with **HTML + CSS + JavaScript** that save data in the browser. None needs a server or an API key for version 1. Evidence: [research.md](research.md)

**Shared rule for this batch:** *the phone is the referee, not the player.* Each app removes one annoying step before or around a real-world activity, then gets out of the way.

Difficulty: ⭐ = very easy … ⭐⭐⭐⭐⭐ = hard. The order matches the order of the full plans (Parts 2–6).

## Quick comparison

| # | Idea | Field | Problem | Difficulty | Wow factor |
|---|---|---|---|---|---|
| 1 | 🎲 **Shelf Spin** | Board games | "What do we play?" eats 20 minutes | ⭐⭐ | Everyone taps their mood; the shelf filters by players + time, then a wheel spins |
| 2 | ⚽ **Fair Sides** | Team sports | 45% quit because it's not fun, 31% feel "not good enough" | ⭐⭐ | Shake the phone → two balanced teams; after the game, vote "best pass", not goals |
| 3 | 🤝 **Help Hour** | Volunteering | 26% don't know how to get involved; nobody wants a long commitment | ⭐⭐ | 40 one-hour, one-time good deeds with steps; a log that turns into a CV certificate |
| 4 | 🏛️ **Slow Look** | Museums | People look at art for 28 seconds | ⭐⭐ | A 3-minute "eye quest" for any artwork: find 3 hands, a hidden face, the light source |
| 5 | 💃 **Mirror Steps** | Dance | Tutorials are too fast and not mirrored | ⭐⭐⭐ | Front camera as a mirror + your video at 50% speed + "5, 6, 7, 8" count-in |
| 6 | 🎭 **Yes, And** | Improv | Fear of saying the "wrong" thing | ⭐ | Pass-the-phone 60-second scenes with random who/where/problem cards |
| 7 | 🎙️ **Two-Mic Pod** | Podcasts | Everyone listens, nobody makes one | ⭐⭐⭐ | Record a 5-min show with a friend: question cards, a jingle, one file to share |
| 8 | 🧩 **Same Grid** | Puzzles & logic | Puzzles sold as fake "brain training" | ⭐⭐⭐ | A daily picture-logic grid, the same for everyone with no server; share an emoji result |
| 9 | 🐦 **Window Birds** | Birdwatching | Beginners don't know any bird names | ⭐⭐ | 10-minute window count: pick by size + colour from a short local list, build your life list |
| 10 | 🗂️ **Set Gaps** | Collecting | Hard to see what's missing and who has your duplicates | ⭐⭐ | A numbered grid of any set; send a swap link and both lists match up |

---

## 1. 🎲 Shelf Spin: "stop arguing, start playing"
**Problem:** Board-game nights are growing as a way to meet people, but the first 20 minutes go to "what do we play?": too long, too many players, someone already hates it.
**Idea:** Add your games once (name, min–max players, minutes, weight light/medium/heavy). On game night, enter how many people and how much time. Each player taps a mood on the passed phone: **chill / think / laugh / compete**. The shelf filters to games that fit, ranks them by mood votes, and a **wheel spins** between the top 3. After the game, a 1-tap "again? 👍👎" learns what the group likes. A "rules in 5 lines" note per game helps you teach it.
**Features:** game shelf · players + time filter · mood votes · spin wheel · play history · 5-line rules notes · share shelf as a link.
**You learn:** filtering and sorting arrays, CSS rotation animation, `localStorage`, data in a URL.
**Twist:** the wheel makes the choice feel fair and fun, so nobody "lost" the argument.

## 2. ⚽ Fair Sides: "teams that feel fair"
**Problem:** Many young people quit sport mainly because it's not fun (45%) or because they feel they're not good enough (31%). Pickup games with captains picking teams make that worse.
**Idea:** Add your group once, each with a private 1–5 skill level (only the organiser sees it). Tick who showed up and **shake the phone**: the app makes **two teams with the same total skill**, mixed every time so friends aren't always together. Big team cards to show everyone. After the game, everyone votes on **"best pass", "best effort", "funniest moment"**: never "most goals". Season page shows the shout-outs each person got.
**Features:** player list · attendance · balanced split (shake or tap) · bib colours · match timer · non-goal shout-out votes · season shout-outs.
**You learn:** a balancing algorithm (greedy + swaps), `DeviceMotionEvent`, timers.
**Twist:** it fixes *both* top reasons for quitting: fair teams and praise for things weaker players can win.

## 3. 🤝 Help Hour: "one hour, this week, no forms"
**Problem:** About 1 in 4 young people who don't volunteer say they don't know what's out there or how to start, and most adults don't want an ongoing commitment.
**Idea:** A list of **40 one-hour good deeds** you can do this week, with exact steps: pick litter on your street (bag + gloves, before/after photo), write 3 cards for a care home, cook double and give one portion, help a neighbour with a phone, donate old books, map a ramp for wheelchairs. Filter by "alone / with friends", "at home / outside", "free / costs a little". When done, add a photo and a line. Your **hours log** becomes a one-page PDF-style certificate for your CV.
**Features:** 40 deed cards with steps · filters · "I'll do it Saturday" plan · photo + note log · hours and deed map · printable certificate · add your own deeds.
**You learn:** card UI, filters, IndexedDB for photos, print CSS.
**Twist:** no organisation to sign up with: it starts with what *you* can do in one hour.

## 4. 🏛️ Slow Look: "28 seconds is not enough"
**Problem:** Visitors look at a famous artwork for about 28 seconds, including reading the label and taking a selfie.
**Idea:** In a museum (or with any art photo), tap **Start a Slow Look**. A 3-minute **eye quest** of 6 short tasks: "find 3 hands", "where is the light coming from?", "what happened one second before?", "find the smallest thing", "which colour is used most?", "give it a new title". Each task has a 30-second ring. At the end, your answers and a photo go into a **museum passport**: one stamp per artwork. No art knowledge needed.
**Features:** 3-minute quest · 30 tasks mixed at random · photo of the work · your answers · passport with stamps · "slowest look" record · works offline.
**You learn:** timers with SVG rings, camera input, IndexedDB, service worker.
**Twist:** it adds *looking*, not reading: the opposite of an audio guide.

## 5. 💃 Mirror Steps: "slow, mirrored, counted"
**Problem:** Dance lifts mood, but learning at home is hard: online tutorials are fast, and the teacher faces you, so left and right are swapped.
**Idea:** Load a dance video you have (from your phone) and pick the 8 counts you want to learn. Mirror Steps plays it **mirrored**, at **50% / 75% / 100% speed**, **looping** that one part, with a voice-style **"5, 6, 7, 8"** count-in. Split screen: the video on top, your **front camera as a mirror** below, so you can compare. Mark each part "got it", then chain parts together.
**Features:** local video · mirror switch · speed 50/75/100% · A–B loop · count-in beep · front-camera mirror · parts checklist.
**You learn:** `<video>` `playbackRate`, `getUserMedia`, Web Audio beeps, CSS transforms.
**Twist:** no AI pose tracking, just the two things that actually help: slow and mirrored.
**Limit:** you load your own videos (downloading from YouTube isn't allowed), so v1 is for class videos and your own clips.

## 6. 🎭 Yes, And: "no wrong answers"
**Problem:** Improv training has been linked with less fear of uncertainty and lower social anxiety, but starting is scary: "what if I say something stupid?"
**Idea:** A pass-the-phone party game. Tap **New scene** → three cards flip: **WHO** (two astronauts), **WHERE** (a tiny lift), **PROBLEM** (one of you has hiccups). A 60-second timer starts with a gong. Rule on screen: every line must start with **"Yes, and…"**. A "freeze!" button swaps a player. Solo mode: "Word at a time" story prompts to practise alone out loud.
**Features:** 3 card decks (100+ each) · 60-s scene timer · gong + buzzer sounds · freeze button · 5 game types · solo practice · favourite scenes.
**You learn:** random picks without repeats, timers, Web Audio, card-flip CSS.
**Twist:** the app is the "host" so no one has to be the brave one who starts.

## 7. 🎙️ Two-Mic Pod: "make the show, not just listen"
**Problem:** Half of 18–34s listen to podcasts every week, but making one feels like it needs gear and editing.
**Idea:** Pick a show format: **"Two truths & a lie"**, **"Rate my week"**, **"Explain it in 60 seconds"**. The app shows question cards one by one on one phone between two friends and **records** the conversation (MediaRecorder). It plays a short **jingle** (made with Web Audio) at the start and end, marks chapters each time you tap "next card", and exports one audio file with a cover image (title + your two emojis) for sharing.
**Features:** 3 formats · question cards · record/pause · jingle · chapter marks · trim start/end · episode list · download audio + cover image.
**You learn:** `MediaRecorder`, audio blobs, Web Audio, `<canvas>` cover art, IndexedDB.
**Twist:** the question cards keep the talk going, so the show doesn't need editing.

## 8. 🧩 Same Grid: "today's puzzle, for everyone"
**Problem:** Puzzle apps promise "brain training", which the research doesn't prove. What *is* proven is that a daily shared puzzle (like Wordle) is fun to compare with friends.
**Idea:** Every day there's a new **picture-logic grid** (nonogram): fill squares using the number clues to reveal a small picture. The puzzle is made from **today's date as a seed**, so everybody gets the same grid with **no server**. You see your time and mistakes, then share an **emoji result** ("🧩 Same Grid #42 · 3:12 · 0 ❌ 🟩🟩🟩"). Easy 5×5, normal 10×10.
**Features:** daily seeded puzzle · 5×5 and 10×10 · tap/long-press to fill/cross · mistake counter · streak · share text · archive of past days.
**You learn:** seeded random, a puzzle generator + checker, grid UI, clipboard API.
**Twist:** honest marketing: "it's fun with friends", not "it saves your brain".

## 9. 🐦 Window Birds: "10 minutes at the window"
**Problem:** People with more bird species around them report being happier, but beginners give up because guides have thousands of names.
**Idea:** Start a **10-minute window count**. To log a bird, tap **size** (sparrow / pigeon / crow) and **main colour**; the app shows 3–6 matching birds from a **short local list** (about 30 common city birds for your region, with pictures). Tap the right one, +1. After 10 minutes, see your count, and new species go into your **life list** with a date. Export a simple CSV you could later add to eBird.
**Features:** 10-min timer · size + colour picker · local list of ~30 birds · tally · life list · seasonal chart · CSV export.
**You learn:** filtering by attributes, timers, JSON data files, CSV export.
**Twist:** you never need to *know* the name; you just describe what you saw.

## 10. 🗂️ Set Gaps: "see the gaps, swap the doubles"
**Problem:** Collectors are most motivated when the set is nearly complete and the structure is clear, but stickers/cards/coins live in boxes, and it's hard to know who has your missing ones.
**Idea:** Make a set: name + numbers (e.g. "Football stickers 1–640") or your own list. A **numbered grid** shows have (green), missing (grey), double (with "×2"). Tap to change. **Swap link:** send your list as a link or QR code; when a friend opens it, the app shows **"you can give them 12, they can give you 9"**, matching both lists automatically.
**Features:** sets by number range or custom list · grid with have/missing/double · % complete bar · "almost done" view · swap link/QR with auto-match · several sets.
**You learn:** set maths (difference/intersection), compressing data into a URL, QR codes.
**Twist:** the swap match does in 2 seconds what used to take 10 minutes of "got… got… need!".
