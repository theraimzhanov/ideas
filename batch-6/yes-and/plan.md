# 🎭 Yes, And — full plan

## 1. One-sentence pitch
**Yes, And is a pass-the-phone improv game: tap "New scene" and three cards flip (WHO: two astronauts, WHERE: a tiny lift, PROBLEM: one of you has hiccups), a 60-second timer starts with a gong, and the only rule is that every line starts with "Yes, and…".**

## 2. Who it's for
Students at a party, in a drama club, in English class or at a camp who want something funnier than "truth or dare". Also shy students who'd like to practise speaking without a script, alone first (solo mode), then with friends.

## 3. Why it works (from the research)
- A short improv session **raised tolerance of uncertainty** in two lab experiments. → Short, quick scenes are the core of the game.
- Teens in a 10-week school improv course had **lower social anxiety** afterwards, but the study had **no randomized control group**. → The app is a game first; it never says "cures anxiety".
- The key skill is **"yes, and"**: accept what you get and add to it, with **no wrong answers**. → The rule is on screen all the time; nobody can "fail" a scene.
- Sources: [research.md → Improv & acting](../research.md#6-improv--acting-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (card flip with `transform: rotateY`) |
| Card decks | `decks.json`: WHO, WHERE, PROBLEM (120 each) + solo prompts (60) |
| Logic | Plain JavaScript (`app.js`, `deck.js`, `games.js`) |
| Sounds | Web Audio API: gong, buzzer, "freeze!" clap; no audio files |
| Saving | `localStorage` (favourite scenes, used cards, settings) |
| Hosting | GitHub Pages (works offline as a PWA) |

## 5. Features
**Version 1 (must have)**
1. **5 game types**: Scene (60 s) · Freeze (a player shouts freeze and takes over a pose) · One word at a time (a story, word by word around the circle) · Expert (one player is an "expert" on a silly topic, others ask questions) · Emotion switch (the app calls a new emotion every 15 s).
2. **Three cards** (WHO / WHERE / PROBLEM) with "re-roll one card" if nobody likes it.
3. **Timer** with a gong at the start and a buzzer at the end, and a "Freeze!" button.
4. **Rule bar**: "Every line starts with *Yes, and…*" on screen all the time.
5. **After the scene**: ⭐ to save the cards of a great scene; "next players" hint.
6. **Solo practice**: a 90-second prompt to say out loud, adding 5 "yes, and" lines; no recording.
7. **No repeats** until the deck runs out.

**Version 2**
- Make your own deck (class topics: a history scene, English vocabulary).
- Team score mode for drama clubs (audience claps, measured by the mic).
- Language packs (Kyrgyz, Russian, English).

**Not doing:** recording people, posting scenes online, scoring who is "funny".

## 6. Data
```js
// decks.json
{ who: ["two astronauts", "a cat and its owner", …],          // 120
  where: ["a tiny lift", "the last bus", …],                    // 120
  problem: ["one of you has hiccups", "you forgot whose birthday it is", …],   // 120
  solo: ["I found a door inside my fridge.", …] }               // 60
// localStorage "yesAnd"
{ used: { who: [3, 17, …], where: […], problem: […] },
  favourites: [ { who: 0, where: 0, problem: 0, game: "scene", date: "2026-12-09" } ],
  tonight: { scenes: 7, secs: 480 }, soloDays: ["2026-12-07","2026-12-08","2026-12-09"] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Pick a card | random from cards not in `used`; reset the deck when empty | 120 WHO cards → 120 scenes before a repeat |
| Combinations | 120 × 120 × 120 | **1,728,000** different scenes |
| Scene time | 60 s; Freeze rounds 90 s | 5 scenes + 2 freeze rounds = 300 + 180 = **480 s = 8 min** |
| Emotion switch | a new emotion every 15 s | 60 s → 4 emotions |
| Who's next | round-robin pairs from the player list | 4 players → pairs AB, CD, AC, BD, AD, BC |
| Solo | 90 s timer, 5 "yes, and" taps | 3 sessions this week |

## 8. File structure (app repo)
```
yes-and/
├── index.html   ← views: home, cards, scene, freeze, after, solo
├── style.css
├── app.js
├── decks.json
├── deck.js      ← pick without repeats, re-roll (pure functions → easy to test)
├── games.js     ← rules and timers for the 5 game types
├── sound.js     ← gong, buzzer, clap with Web Audio
└── sw.js        ← offline
```

## 9. Build in parts (~1 week, ~1 h/day)
### Part 1: Decks (days 1–2)
- [ ] Write 120 + 120 + 120 cards and 60 solo prompts (the fun part, ask friends for ideas).
### Part 2: Cards + timer (days 3–4)
- [ ] Card flip, re-roll, no repeats, 60 s timer with gong and buzzer. Test: 120 picks → no duplicate.
### Part 3: Game types (days 5–6)
- [ ] Freeze, one word, expert, emotion switch; player pairs.
### Part 4: After + solo (day 7)
- [ ] Favourites, tonight's count, solo mode, PWA, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Cards that hurt someone (bodies, religion, real people) | Write cards about situations, not people; a "skip & hide this card forever" button |
| Nobody wants to go first | The app picks the first pair; "Expert" mode lets one confident player lead |
| Scenes die after 20 s | A "help!" button shows a twist card ("a third person walks in…") |
| Same cards every night | No-repeat memory across nights |
| Used in class, too silly | A "class deck" switch with school-friendly cards |

## 11. Demo idea
Pick "Freeze", two volunteers → tap "New scene" → WHO "two astronauts", WHERE "a tiny lift", PROBLEM "one of you has hiccups" → gong → a 90-second round of "Yes, and…" → after 23 s someone shouts "Freeze!" → a third person takes the pose → new WHERE card → buzzer → ⭐ save the scene.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
