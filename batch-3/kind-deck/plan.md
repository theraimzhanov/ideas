# 🤝 Kind Deck — full plan

## 1. One-sentence pitch
**Kind Deck gives you one small kind act a day from a deck of cards, or a weekly "Kindness Day" of 5 acts on one day (the pattern research found works best), and keeps a private journal of how each one went.**

## 2. Who it's for
A student who'd like to feel more connected and do some good, but doesn't know where to start or forgets in a busy week. It's also a good antidote to doomscrolling.

## 3. Why it works (from the research)
- Randomized trials show acts of kindness **raise happiness**. In one adult study, **5 acts on one day** each week for 6 weeks helped, but 5 acts spread over the week did not.
- In a trial with 222 university students, kindness towards **close people** (friends, family) gave the **biggest wellbeing boost**.
- Children who did kind acts became **more liked by classmates** in a 4-week study.
- → So the app offers the "5 on one day" mode and makes **close people** the default category, not only strangers.
- Honest limits: the studies are small to medium and mostly self-reported. The app says "in one study", not "science proves".
- Sources: [research.md → Kindness](../research.md#4-kindness--community-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (3D card flip with `transform: rotateY` and `backface-visibility`) |
| Logic | Plain JavaScript (`app.js`, `deck.js`, `day.js`, `journal.js`) |
| Cards | `cards.js`: 80 cards written by hand, each with category, minutes, emoji, tip |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

This is the **easiest app in batch 3** (⭐): no photos, no API, no maps. It's a good first project.

## 5. Features
**Version 1 (must have)**
1. Pick a category: 💛 close people · 🙂 strangers · 🌍 planet · 🎲 any.
2. **Draw** a card (flip animation). 2 redraws a day if it doesn't fit.
3. "I did it!" → mood (4 faces) + one optional journal line.
4. **Kindness Day**: draw 5 cards (at least 2 "close people"), tick them off during the day. Max once a week.
5. **Journal**: list of done acts with date, mood and note.
6. **This week**: count, by category, Kindness Day progress.
7. "Don't repeat" rule: a card doesn't come back for 14 days.

**Version 2**
- Write your own cards.
- Gentle evening reminder via a calendar event (.ics), like Pet Passport.
- "Kindness bingo" (reuse the Eco Bingo grid code).

**Not doing:** sharing acts publicly or points for kindness (kindness for likes isn't the goal), contacting people from the app.

## 6. Data
`cards.js` (in the code, not saved):
```js
export const CARDS = [
  { id: "c12", cat: "close", emoji: "💬", min: 2,
    text: "Text a friend one thing you really admire about them.",
    tip: "Be specific: \"the way you…\" is better than \"you're great\"." },
  { id: "c31", cat: "stranger", emoji: "🙏", min: 1,
    text: "Thank the cleaner or the bus driver by name." }
  // … 80 cards: ~35 close, ~30 strangers, ~15 planet
];
```
`localStorage` key `kindDeck`:
```js
{
  done:  [ { cardId: "c12", date: "2026-12-06", mood: 3, note: "Told Aida…" } ],
  draws: { date: "2026-12-06", left: 2 },
  kindnessDay: { date: "2026-12-06", cards: ["c12","c05","c31","c44","c19"] }
}
```

## 7. Logic
| What | How |
|---|---|
| Draw | filter `CARDS` by category, remove cards done in the last 14 days, pick one at random |
| Kindness Day draw | 2 from "close" + 3 from any category (no duplicates), shuffled (Fisher–Yates) |
| Kindness Day allowed | no `kindnessDay` in the current week (Monday–Sunday) |
| This week count | `done` entries from Monday to today → 9 |
| By category | count `done` this week, grouped by the card's `cat` → 5 / 3 / 1 |
| Most common mood | the mode of this week's `mood` values |

## 8. File structure (app repo)
```
kind-deck/
├── index.html   ← views: draw, card, reflect, kindness day, journal, week
├── style.css    ← card flip
├── app.js
├── cards.js     ← the 80 cards
├── deck.js      ← draw rules, redraws, no repeats
├── day.js       ← Kindness Day
└── journal.js   ← journal + week stats
```

## 9. Build in parts (~1 week, ~1 h/day)
### Part 1: Cards + draw (days 1–2)
- [ ] Write 30 cards to start, category chips, random draw, flip animation.
### Part 2: Done + journal (day 3)
- [ ] Mood + note, journal list.
### Part 3: Kindness Day (day 4)
- [ ] 5-card draw, checklist, once a week.
### Part 4: Week stats + rules (day 5)
- [ ] Counts, categories, no-repeat rule, redraws.
### Part 5: Polish (days 6–7)
- [ ] All 80 cards, empty states, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Cards feel cheesy | Short, specific, realistic acts; tips in plain words; test them with friends |
| Some acts cost money | Tag cards with money; v1 has only free ones |
| Safety with strangers | Only simple public acts (thank, hold the door, return a trolley); no going to strangers' homes |
| People feel guilty when they skip | No streaks, no red marks: only what you *did* is counted |
| Overclaiming the science | Use "in one study" wording; link the research |

## 11. Demo idea
Choose 💛 → tap the deck → the card flips: "Text a friend one thing you admire about them". Do it live, show the reply, save with 😊. Then show the Kindness Day checklist at 3 of 5.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
