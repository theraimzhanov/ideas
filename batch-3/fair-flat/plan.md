# 🧽 Fair Flat — full plan

## 1. One-sentence pitch
**Fair Flat gives flatmates a fair weekly chore rota that every phone calculates the same way from one shared link, with no accounts and no server, and a "who did what" chart that turns "I always clean!" arguments into facts.**

## 2. Who it's for
Students sharing a flat or dorm kitchen with 2–6 people, where the dishes pile up and nobody remembers whose turn it is.

## 3. Why it works (from the research)
- The top housemate annoyances are **dirty dishes (62%)** and **not helping with cleaning (50%)** (UK student survey).
- **87%** of US first-year students live with at least one roommate, so almost every student has this problem.
- Fights are about **fairness and memory** ("I did it last week!"). A visible rotation removes the "whose turn?" question, and a record of done chores removes guessing.
- Sources: [research.md → Home sharing](../research.md#7-home-sharing--roommates-)

## 4. The clever bit: sharing without a server
- The flat's set-up (names, chores, start Monday) is turned into JSON, compressed and put **in the link's `#fragment`** (`fairflat.github.io/#f=…`). The part after `#` is never sent to the web server, so the data stays between the flatmates.
- Every phone calculates the rota with the **same formula** from the same start date, so they always agree without talking to each other.
- When you finish a chore, the app makes a **chat message with an update link** (`#u=…`) that contains your ticks. When a flatmate opens it, their app **adds** those ticks (a set union, so the order doesn't matter and nothing gets lost).
- This is a good portfolio story: "a shared app with zero backend".

## 5. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `flat.js`, `rota.js`, `link.js`, `fair.js`) |
| Link encoding | `JSON.stringify` → [lz-string](https://github.com/pieroxy/lz-string) `compressToEncodedURIComponent` (MIT), or plain base64url for v1 |
| QR code | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) |
| Sharing | `navigator.share()` (phone share sheet), fallback: copy to clipboard |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 6. Features
**Version 1 (must have)**
1. **Set-up wizard**: flat name → people (and "this is me") → chores (presets + your own) → start Monday → house rules.
2. **Share**: QR code + link. Opening it on another phone imports the flat, and they pick "this is me".
3. **This week**: who has which chore, done ✓ / open, your row highlighted.
4. **Rota**: the next 4 weeks as a table.
5. **Tick done** → "Send update to flat chat": a ready-made message with the update link.
6. **Open an update link** → merges the ticks; shows "Chen's update added ✓".
7. **Swap request**: writes a polite message ("Can someone swap week 7 with me?"); a swap is saved as an exception.
8. **Is it fair?**: done/missed/open per person for the last 6 weeks.

**Version 2**
- Weighted chores (bathroom = 2 points, bins = 1) for fair points instead of turns.
- Shopping list for shared things (toilet paper, dish soap) in the same link system.
- Calendar export (.ics) of your weeks.

**Not doing:** accounts, a server, push notifications, fines or punishments.

## 7. Data
Inside the share link (`#f=`) and saved in `localStorage` key `fairFlat`:
```js
{
  flat: "Flat 4B",
  people: ["Aida", "Ben", "Chen", "Dana"],
  chores: [ {e:"🍳", n:"Kitchen"}, {e:"🚿", n:"Bathroom"}, {e:"🗑️", n:"Bins"}, {e:"🧹", n:"Floors"} ],
  start: "2026-10-26",               // a Monday
  rules: ["Everyone washes their own dishes the same day"],
  me: 1,                             // only on this phone, not in the link
  done:  [ {w: 5, p: 0, d: "2026-12-04"}, {w: 5, p: 1, d: "2026-12-06"} ],   // week index, person
  swaps: [ {w: 7, a: 2, b: 3} ]
}
```

## 8. Calculations
| What | Formula | Example |
|---|---|---|
| Week index | `floor((thisMonday − start) / 7 days)` | 30 Nov − 26 Oct = 35 days → **5** (shown as "Week 6") |
| Person's chore | `chores[(personIndex + weekIndex) % chores.length]` | Ben (1): (1 + 5) % 4 = 2 → **🗑️ Bins** |
| Next week | weekIndex + 1 | Ben: (1 + 6) % 4 = 3 → 🧹 Floors |
| Merge an update | `done = unique(done ∪ update.done)` by `(w, p)` | order doesn't matter |
| Fair chart | per person, last 6 weeks: done / missed (past week, no tick) / open (this week) | Dana 4 done, 1 missed, 1 open |

If there are more people than chores, some people get a "free week" (chore = none). If there are more chores than people, each person gets 2 chores in some weeks; v1 suggests merging small chores.

## 9. File structure (app repo)
```
fair-flat/
├── index.html   ← views: setup, share, this week, rota, update, fair
├── style.css
├── app.js
├── flat.js      ← setup wizard
├── rota.js      ← week index + rotation (pure functions, easy to test)
├── link.js      ← encode/decode #f and #u links, QR
└── fair.js      ← merge updates, fairness chart
```

## 10. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Rota maths (days 1–2)
- [ ] `weekIndex()`, `choreFor()`; test with the table above in the console.
### Part 2: Set-up + this week (days 3–5)
- [ ] Wizard, this-week list, rota table.
### Part 3: Share links + QR (days 6–8)
- [ ] Encode/decode, open link → import flat, "this is me".
- ✅ Done when a second phone shows the same rota after scanning.
### Part 4: Updates (days 9–11)
- [ ] Tick done, update message + link, merge on open.
### Part 5: Fair chart + swaps (days 12–14)
- [ ] Done/missed/open bars, swap messages.
### Part 6: Polish (days 15–16)
- [ ] Empty states, long names, GitHub Pages, README with the "no server" diagram.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| Someone forgets to send updates | The flat chat message is one tap; the chart says "from the updates you received" |
| Links get long | lz-string compression; short IDs; QR handles ~1–2 KB |
| Someone changes the flat set-up | Changes make a new version link; "version 2 of Flat 4B received, update?" |
| Blame and arguments | Neutral wording ("facts, not blame"), no fines, missed weeks shown only on the Fair tab |
| Tricky maths with more people than chores | Clear rules + "free week" |

## 12. Demo idea
Set up "Flat 4B" on one phone → scan the QR with a second phone → both show Ben: 🗑️ Bins. Tick done on phone 1 → share the update → open it on phone 2 → the tick appears. No server!

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
