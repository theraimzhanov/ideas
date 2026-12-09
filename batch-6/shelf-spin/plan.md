# 🎲 Shelf Spin — full plan

## 1. One-sentence pitch
**Shelf Spin knows your board-game shelf: say how many people came and how much time you have, pass the phone so everyone taps a mood, and a wheel spins between the 3 best games, so "what do we play?" takes 1 minute instead of 20.**

## 2. Who it's for
Students who host game nights in a dorm, a club or a café, own 5–30 games, and lose the start of every evening to "too long", "only 4 players", "I hate that one". Also club organisers who teach new people each week.

## 3. Why it works (from the research)
- Board-game meetups are growing as a way for adults to meet people (900+ Meetup groups in the US), and players say a game makes it **easier to connect**. → The app protects the fun part by removing the boring start.
- There's **no study** that board games cure loneliness. → The app makes no health promise; it just saves time.
- The friction is **before** the game: choosing and teaching. → A filter + mood vote + a short "rules in 5 lines" note.
- Sources: [research.md → Board games](../research.md#1-board-games-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Wheel | SVG slices + CSS `transform: rotate()` with an ease-out animation |
| Logic | Plain JavaScript (`app.js`, `pick.js`, `shelf.js`) |
| Saving | `localStorage` |
| Share the shelf | the shelf as compressed JSON in the link (`#…`) |
| Hosting | GitHub Pages (works offline as a PWA) |

## 5. Features
**Version 1 (must have)**
1. **Shelf**: add a game with name, min–max players, minutes, and 1–2 mood tags (chill / think / laugh / compete). Optional "rules in 5 lines".
2. **Tonight**: number of players + time available → "7 of 12 games fit".
3. **Mood vote**: pass the phone; each player taps one mood. Votes are hidden until the end, so nobody copies.
4. **Top 3 + wheel**: score each game that fits, take the top 3, slice sizes = their scores, spin.
5. **Result**: the game, its 5-line rules, and a "start" button with a timer.
6. **Again? 👍 / 👎** after the game: changes the game's next score by ±1.

**Version 2**
- Share the shelf with a club (one link, everyone sees the same shelf).
- "Teach mode": a step-by-step rules card for each game, written by the club.
- Import a list from a spreadsheet (CSV).

**Not doing:** buying links, an online game database (needs an API key), ratings from strangers.

## 6. Data
`localStorage` key `shelfSpin`:
```js
{ games: [ { id: "dixit", name: "Dixit", min: 3, max: 6, mins: 30, moods: ["chill","laugh"],
             rules: "1. Storyteller picks a card…", again: 0 },          // again = sum of last 👍(+1)/👎(−1), kept between −2 and +2
           … ],
  nights: [ { date: "2026-12-09", players: 5, mins: 60, votes: {laugh:2,think:1,chill:1,compete:1},
              top3: ["codenames","dixit","wavelength"], picked: "dixit", again: +1 } ] }
```

## 7. Logic
| What | How | Example (12 games, 5 players, 60 min) |
|---|---|---|
| Fits tonight | `min ≤ players ≤ max` and `mins ≤ time` | Catan (3–4), Azul (2–4), Pandemic (2–4), Chess (2) and Monopoly (120 min) drop out → **7 of 12 fit** |
| Mood score | sum of tonight's votes for the game's tags | votes laugh 2, think 1, chill 1, compete 1 → Codenames (laugh+think) = 3 |
| Again bonus | + the game's `again` value (−2…+2) | Codenames +1 → **4**; Uno (laugh+compete = 3) −1 → 2 |
| Top 3 | sort by score; a tie goes to the game played least recently | Codenames 4, Dixit 3, Wavelength 3 |
| Wheel slices | `score / sum of top-3 scores` | 4/10 = **40%**, 3/10 = **30%**, 3/10 = **30%** |
| Spin | random angle 3–5 full turns + slice, `crypto.getRandomValues` | lands on Dixit |
| Pass-the-phone | one screen per player, "hand to next" in between | player 3 of 5 |

## 8. File structure (app repo)
```
shelf-spin/
├── index.html   ← views: shelf, tonight, vote, wheel, result, after
├── style.css
├── app.js
├── pick.js      ← fits, score, top 3, slices (pure functions → easy to test)
├── wheel.js     ← draw SVG slices, spin animation
├── shelf.js     ← add/edit games, share link
└── sw.js        ← offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Shelf (days 1–2)
- [ ] Add / edit / delete games; list with player and time chips.
### Part 2: Picking (days 3–4)
- [ ] `pick.js`: fits, scores, top 3. Test with the 12-game example → Codenames 4, Dixit 3, Wavelength 3.
### Part 3: Vote + wheel (days 5–7)
- [ ] Pass-the-phone vote screens; SVG wheel with 40/30/30 slices; spin animation.
- ✅ Done when 5 votes give the same top 3 as the test.
### Part 4: Result, after, share (days 8–10)
- [ ] Rules card + timer, 👍/👎, history, share link, PWA, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Typing in 30 games is boring | Start with 20 common games as quick-add buttons; only tap the ones you own |
| Nothing fits (e.g. 9 players) | Show the closest games: "Wavelength fits up to 12" and "split into two tables?" |
| Someone hates the wheel's result | One free re-spin per night, shown to everyone |
| The same game always wins | Tie-break by "played least recently"; the 👎 lowers it |
| Wrong player counts | Edit any game from the result screen |

## 11. Demo idea
Put 12 boxes on a table. "5 of us, 1 hour" → "7 of 12 fit" → pass the phone around the room to vote → the wheel spins with 40/30/30 slices → "Dixit!" → its rules in 5 lines → everyone's playing within 1 minute.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
