# Batch 4 — Part 1: 10 new app ideas (school subjects & thinking) 🏫

All 10 are phone-friendly websites built with **HTML + CSS + JavaScript** that save data in the browser. None needs a server for version 1. Evidence: [research.md](research.md)

**Shared rule for this batch:** *you answer first, then you see the truth* (the testing effect, see research §0). No app just shows you facts to read.

Difficulty: ⭐ = very easy … ⭐⭐⭐⭐⭐ = hard. The order matches the order of the full plans (Parts 2–6).

## Quick comparison

| # | Idea | Field | Problem | Difficulty | Wow factor |
|---|---|---|---|---|---|
| 1 | 🖼️ **Mistake Museum** | Math | Math anxiety; mistakes feel like failure | ⭐⭐ | Your wrong answers become "exhibits" you come back to and "restore" |
| 2 | 🏛️ **Timeline Drop** | History | Re-reading notes doesn't stick | ⭐⭐ | Drag event cards into order; see how many years off you were |
| 3 | 🎯 **Map Darts** | Geography | Can't find places on a map | ⭐⭐⭐ | Tap a blank map; "you were 840 km away"; daily 5 darts |
| 4 | ⚖️ **Atom Balance** | Chemistry | Students change subscripts to balance | ⭐⭐⭐ | A seesaw of atoms; subscripts are padlocked |
| 5 | 🫀 **Body Pin** | Human body | Half of people can't place the heart | ⭐⭐ | Drop the organ on a body outline, then see where it really is |
| 6 | 🍎 **Guess & Drop** | Physics | Wrong ideas survive lessons | ⭐⭐⭐ | Predict first, then watch a mini simulation prove you right or wrong |
| 7 | 🎤 **Speak Ladder** | Public speaking | 64% of students fear speaking | ⭐⭐⭐ | 30-second talks to your phone that slowly grow; filler-word counter |
| 8 | ✍️ **Sprint Page** | Writing | The blank page | ⭐⭐ | 10-minute sprints, "no backspace" mode, a month heatmap of words |
| 9 | ⌨️ **Type to Learn** | Typing | Typing classes nearly gone | ⭐⭐ | Typing practice on *your own* notes, so you revise while you train |
| 10 | 📰 **Ad or News?** | Media literacy | 80% believe "sponsored content" is news | ⭐⭐ | Swipe made-up posts into News / Ad / Opinion / Fake in 2 minutes a day |

---

## 1. 🖼️ Mistake Museum: "every mistake is an exhibit"
**Problem:** Math anxiety rose in most countries since 2012 and goes with lower scores everywhere. Apps with red X's and lost lives make it worse.
**Idea:** When you get a homework or test question wrong, snap a photo and add it to your **museum**. Label the mistake type (sign error, fractions, forgot a step…) and write one line: "what I'll do next time". Over the next days, the museum asks you to **"restore"** each exhibit: try a similar question again. Restored exhibits get a gold frame. The **"most common mistake"** room shows your top 3 mistake types.
**Features:** photo + mistake type · "next time" note · retry schedule (1, 3, 7 days) · gold frame when restored · mistake-type chart · calm design (no red, no lives).
**You learn:** photos in IndexedDB, dates, charts, tags/filters.
**Twist:** it turns mistakes into a collection you're proud of. That is the opposite of most math apps.

## 2. 🏛️ Timeline Drop: "what came first?"
**Problem:** Re-reading notes feels good but doesn't stick. Self-testing after history lectures beat re-studying a month later.
**Idea:** Make (or pick) a deck of events from your course: "Fall of Constantinople", "Printing press", "Columbus reaches America". The app deals 5 cards. **Drag them onto a timeline** in the order you think. Then it shows the real years, and how far off you were ("−37 years"). Cards you misplace come back more often.
**Features:** decks (make your own or start from a sample) · drag to order · years-off score · Leitner repeat · "era" colour bands · share a deck by link.
**You learn:** drag and drop with Pointer Events, sorting, Leitner boxes, link sharing.
**Twist:** it tests the *order* and *distance* between events, which is how historians think.

## 3. 🎯 Map Darts: "how far off were you?"
**Problem:** Many young adults can't find countries, or even states of their own country, on a map. Multiple-choice quizzes don't test this.
**Idea:** Every day you get **5 darts**: "Where is Lima?", "Where is Lake Issyk-Kul?". Tap the spot on a **blank map** (no labels). The app draws a line to the real place and says how many **km** you were off. Score 0–1,000 per dart. Weekly packs: capitals, rivers, Central Asia, your own country.
**Features:** daily 5 · blank map with zoom · distance score (haversine) · packs · personal "world knowledge" map (green = known, red = weak regions).
**You learn:** a map library (Leaflet) or SVG maps, coordinates, haversine maths, GeoJSON.
**Twist:** a game with an honest score: being "close" counts, which is fairer and more fun than right/wrong.

## 4. ⚖️ Atom Balance: "the seesaw doesn't lie"
**Problem:** Students change the small numbers (subscripts) to balance equations, which changes the chemical itself.
**Idea:** An equation like **H₂ + O₂ → H₂O** appears. Each molecule is a little **picture of atoms** (coloured balls). Tap **+/−** to change how many molecules there are. A **seesaw** for each element (H, O) tilts until both sides match. Subscripts have a **padlock 🔒**: tapping it explains why you can't change them.
**Features:** 40 equations in 4 levels · atom pictures · seesaw per element · padlock explanation · hints · "real life" note for each reaction.
**You learn:** counting with objects, SVG/CSS animation, level design.
**Twist:** it shows atoms, not just symbols, and blocks the most common mistake.

## 5. 🫀 Body Pin: "where is your heart, really?"
**Problem:** Only 46.5% of adults put the heart in the right place on a body outline.
**Idea:** A body outline. The app says **"Drop the liver"**. You drag the organ onto the body. Then the real position glows, and you see the distance ("2 cm too low"). After each organ: one short fact ("The liver is the biggest internal organ"). Levels: main organs → bones → muscles.
**Features:** 3 levels × 12 parts · drag and drop · "how far off" score · a fact card each time · "my body map" (green/yellow/red) · front/back view.
**You learn:** drag and drop, SVG shapes, distance between points.
**Twist:** the exact test from the research becomes a game.

## 6. 🍎 Guess & Drop: "predict, then watch"
**Problem:** "Heavier things fall faster" and other wrong ideas survive physics lessons, even at university.
**Idea:** Each card is a small question: "A bowling ball and a tennis ball are dropped from 2 m. Which lands first?" You **commit to a guess** (and how sure you are). Then a **mini simulation** plays it out on a canvas, with slow motion and a stopwatch. Then one sentence explains why.
**Features:** 30 predict cards (falling, pushing, sliding, circles, light) · confidence slider · canvas simulation · "surprised me" collection · scores for "confident and right" vs "confident and wrong".
**You learn:** canvas animation, simple physics formulas (gravity, friction), `requestAnimationFrame`.
**Twist:** it uses the "predict → observe → explain" method that teachers use against misconceptions.

## 7. 🎤 Speak Ladder: "from 30 seconds to 3 minutes"
**Problem:** About 64% of college students fear public speaking, and those who speak less often fear it more.
**Idea:** A ladder of tiny speaking challenges. Rung 1: "Talk for 30 seconds about your breakfast" to your phone. Each rung is a bit longer or harder (no notes, a harder topic, then a 3-minute talk). The app records you, counts **filler words** ("um", "like") and words per minute, and lets you rate how nervous you felt (1–5). Over time, the nervous chart should go down.
**Features:** 12-rung ladder · 100 topics · recording + playback · filler-word count and pace (Chrome speech recognition) · nervousness chart.
**You learn:** MediaRecorder, the Web Speech API, timers, charts.
**Twist:** small exposure steps, measured by numbers, so you can see the fear shrinking.

## 8. ✍️ Sprint Page: "10 minutes, no backspace"
**Problem:** Only 27% of 8th and 12th graders write at a proficient level, and the blank page stops many from practising.
**Idea:** Pick a prompt or your own topic, start a **10-minute sprint** and just write. Optional **"no backspace" mode** (you can't delete, so you stop editing and start writing). At the end: word count, a "best sentence" you highlight, and a **month heatmap** of words written, like a GitHub contribution graph.
**Features:** prompts (story, opinion, describe, school essay openers) · timer · no-backspace mode · word count · best-sentence collection · heatmap · export to text.
**You learn:** text areas and key events, word counting, a calendar heatmap, file download.
**Twist:** it shows *quantity* first, which is how writing habits are built.

## 9. ⌨️ Type to Learn: "practise typing on your own notes"
**Problem:** Very few students take typing classes now, but essays and many exams are still on keyboards.
**Idea:** Paste your class notes (biology, history…). The app turns them into **typing lessons**: one sentence at a time, with a colour keyboard showing which finger to use. It tracks **words per minute** and **accuracy**, and the keys you miss most. Because you type your own notes, you **revise** them at the same time. Mode "fill the gap" hides key words to make it a recall test too.
**Features:** paste notes → lessons · finger-colour keyboard · WPM and accuracy · weak-key heatmap · "fill the gap" mode · daily 10-minute goal.
**You learn:** keyboard events, timing, text processing, heatmaps.
**Twist:** two skills for the price of one: typing and studying.

## 10. 📰 Ad or News?: "2 minutes to sharpen your eyes"
**Problem:** Over 80% of students in a Stanford study thought a "sponsored content" ad was real news.
**Idea:** Every day, **5 made-up posts** (news article, ad, opinion piece, fake story, satire) that look like real social posts. **Swipe** each into a box: News / Ad / Opinion / Fake. Then the app shows the **clue** you could have used ("See the tiny 'Sponsored' label?", "Who is the author?", "Search the claim: no big outlet has it").
**Features:** 150 fictional posts (no real brands or people) · swipe sorting · clue explanations · 4 habits checklist (lateral reading) · weekly score.
**You learn:** swipe gestures, card UI, writing realistic content, JSON data.
**Twist:** practice that takes 2 minutes a day, using made-up examples, so it is safe and never out of date.
