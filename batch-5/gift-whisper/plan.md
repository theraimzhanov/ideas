# 🎁 Gift Whisper — full plan

## 1. One-sentence pitch
**Gift Whisper is a 5-second "hint catcher": when a friend mentions something they'd love ("my headphones only work on one side"), you whisper it into the app, and 10 days before their birthday it shows you all their hints with your budget, so you give what they actually wanted instead of panic-buying the night before.**

## 2. Who it's for
Students with lots of friends' birthdays and little money, who forget birthdays or end up buying the same chocolates for everyone. Also people who never know what to ask for themselves (the app has a wish-list link).

## 3. Why it works (from the research)
- In five studies, people **appreciated gifts they had asked for** more than surprise gifts, and rated them as **more thoughtful**. Givers wrongly expected surprises to feel more thoughtful. (Gino & Flynn 2011)
- Givers thought **money** was the worst gift, but receivers liked it **more** than gifts from their own wish list.
- → The best gift idea is something the person **already said**. People drop these hints all year, but we forget them by the birthday.
- → So the app is about **catching hints at the moment you hear them** (5 seconds), and showing them **at the right time** (10 days before: enough time to buy, not so early you forget again).
- Sources: [research.md → Birthdays & gifts](../research.md#7-birthdays--gifts-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `friends.js`, `hints.js`, `dates.js`) |
| Saving | `localStorage` (photos of hints in IndexedDB) |
| Reminders | Notifications API + service worker; plus an `.ics` calendar file with all birthdays as a backup |
| Wish-list link | the list is packed into the URL (`#w=` + compressed JSON), so no server is needed |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Friends** with name, birthday, emoji and a budget.
2. **Whisper a hint** in 5 seconds: pick a friend, type one line (or a photo of a shop window), optional type (thing / experience / food).
3. **Upcoming**: friends sorted by days to birthday, with the number of hints saved.
4. **10 days before**: a notification and a page with all hints, the budget and "ideas from hints".
5. **Plan**: pick hints → a short gift plan with price → "bought" ✓ → "given" ✓.
6. **History**: what you gave each year (no repeats, no forgetting what you gave).
7. **My wish list**: your own list, shared as a link (with "money is welcome too").
8. **Calendar file** with all birthdays.

**Version 2**
- Group gifts: split the price with others by link.
- Hints from a voice note.
- Contacts import.

**Not doing:** a shop, affiliate links, social feed, reading friends' messages.

## 6. Data
`localStorage` key `giftWhisper`:
```js
{ friends: [ { id: "mira", name: "Mira", emoji: "🌻", birthday: "12-19", budget: 20 } , … ],
  hints: [ { friend: "mira", date: "2026-09-14", text: "Headphones broken, only the left side works", type: "thing" },
           { friend: "mira", date: "2026-10-02", text: "Wants to try climbing", type: "experience" },
           { friend: "mira", date: "2026-11-09", text: "Loves the cardamom buns at Café Lumo", type: "food" } ],
  given: [ { friend: "mira", year: 2025, what: "Yellow scarf", price: 15 } ],
  plan: { mira: { hints: [1, 2], text: "Climbing day pass + 2 cardamom buns", price: 18, bought: false } },
  myWishes: [ "Second-hand film camera", "Board game: anything co-op", "Money for driving lessons" ] }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Days to birthday | next date of `MM-DD` after today − today | 9 Dec → 19 Dec = **10** |
| Order | by days left | Mira 10 · Daniyar 25 · Leo 67 · Sofia 83 |
| Reminder | at 9:00 when days left = 10 (and 1 if not bought) | today, for Mira |
| Hint age | show "3 months ago" so you remember the context | 14 Sep |
| Plan price check | price ≤ budget → green | €18 of €20 ✓ |
| No repeats | warn if the plan text matches a past gift | — |
| Wish link | `location.origin + "#w=" + btoa(JSON)` | opens a read-only list |

## 8. File structure (app repo)
```
gift-whisper/
├── index.html   ← views: upcoming, whisper, friend, plan, history, my wishes
├── style.css
├── app.js
├── dates.js     ← days to birthday, leap years (pure functions → easy to test)
├── hints.js
├── friends.js
├── ics.js       ← calendar file
└── sw.js        ← reminders
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Friends + dates (days 1–3)
- [ ] Add friends, days to birthday (test 29 Feb!), upcoming list.
### Part 2: Whisper (days 4–5)
- [ ] The 5-second hint form (big button, last friend remembered), hint list per friend.
- ✅ Done when a hint takes 3 taps and one line.
### Part 3: Plan + history (days 6–8)
- [ ] 10-days page, plan with budget, bought/given, history, no-repeat warning.
### Part 4: Reminders + wish link (days 9–10)
- [ ] Notifications, `.ics`, my wish list link, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Forgetting to whisper | Home-screen shortcut opens straight to "whisper"; last friend preselected |
| A friend sees your phone | Optional PIN; hints hidden on the lock-screen notification ("Someone's birthday in 10 days 🎁") |
| Notifications fail (iPhone) | `.ics` calendar file with a 10-day alarm per birthday |
| No hints for someone | Their page suggests "ask them for a wish list link" and "money is a good gift too" |
| Leap-year birthdays | 29 Feb → 28 Feb in normal years |

## 11. Demo idea
On 14 Sep a friend says "my headphones only work on the left" → 3 taps, one line → months pass → 9 Dec notification: "Mira's birthday in 10 days" → her 3 hints appear → pick "climbing" + "cardamom buns" → €18 of €20 ✓ → bought.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
