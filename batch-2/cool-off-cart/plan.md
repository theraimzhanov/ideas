# 🧊 Cool-Off Cart — full plan

## 1. One-sentence pitch
**Cool-Off Cart lets you "freeze" anything you want to buy for 72 hours; when it thaws you decide again, and every want you skip drops its price into a savings jar.**

## 2. Who it's for
A student who scrolls, sees something cool, and buys it in 30 seconds, then regrets it at the end of the month.

## 3. Why it works (from the research)
- **53%** of students feel social-media pressure to overspend; **2 in 5** say money stresses them. → the problem is the *impulse*, not the budget sheet.
- Waiting before buying is a well-known money tip (often called the "24-hour" or "72-hour" rule). The app makes the waiting automatic and *rewards* it.
- It says **"later"**, not **"no"**. You can still buy, so it doesn't feel like punishment.
- Sources: [research.md → Personal finance](../research.md#2-personal-finance)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `items.js`, `jar.js`) |
| Saving | `localStorage` |
| Time | `Date.now()` timestamps (no timers needed while the app is closed) |
| Currency | `Intl.NumberFormat` (formats `3450` → "3,450 som" / "$3,450") |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Add a want: name, price, optional link, emoji/category, reason (Saw it online / Need it / Bored / Treat myself), freeze time (24 h / 72 h / 7 days).
2. Freezer list: each item shows a melting bar and "thaws in 19h"; thawed items jump to the top.
3. Decision screen: "Still want it?" → **Buy** / **Skip** / **Freeze 3 more days**. Shows the reason you gave.
4. Skip → coin animation into the jar; total saved + "≈ N lunches".
5. Jar: total saved, optional goal with progress bar, reasons stats, average time a want "survives".
6. History: every decision, bought vs skipped totals.
7. Settings: currency, lunch price (for the "≈ N lunches" line), default freeze time.

**Version 2**
- Share a link from a shop straight into the app (PWA share target).
- Monthly report ("November: skipped 7 wants, saved 3,450").
- Install on home screen + notification when an item thaws.

**Not doing:** bank connections, real payments, accounts.

## 6. Data (`localStorage` key `coolOffCart`)
```js
{
  items: [
    { id: "k3j9", name: "Oversized tee", emoji: "👕", price: 1500, link: "",
      reason: "online", addedAt: 1764660000000, thawAt: 1764919200000,
      status: "frozen" /* frozen | bought | skipped */, decidedAt: null }
  ],
  goal: { name: "New laptop bag", amount: 6000 },
  settings: { currency: "KGS", unit: "som", lunchPrice: 150, defaultHours: 72 }
}
```
**"Thawed" is not stored.** It's calculated: `status === "frozen" && Date.now() >= thawAt`. This way the app is correct even if it was closed for a week.

## 7. Key calculations
| What | How |
|---|---|
| Time left | `thawAt - Date.now()` → format as "2d 5h" / "19h" / "35m" |
| Melt bar % | `(now - addedAt) / (thawAt - addedAt) * 100` |
| Jar total | sum of `price` where `status === "skipped"` |
| Skip rate | skipped ÷ (skipped + bought) |
| "Wants die within X h" | average of `decidedAt - addedAt` for skipped items |
| Lunches | `Math.floor(total / lunchPrice)` |

## 8. File structure (app repo)
```
cool-off-cart/
├── index.html     ← views: freezer, add, decide, jar, history, settings
├── style.css
├── app.js         ← navigation + rendering
├── items.js       ← add / list / decide / refreeze
├── jar.js         ← totals and stats
└── format.js      ← money + "time left" formatting
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Skeleton (days 1–2)
- [ ] 3 tabs (Freezer / Jar / History) + floating "+" button; `showView()`.
- [ ] Static freezer list with fake items.
- ✅ Done when you can click through all views on your phone.

### Part 2: Add & save (days 3–4)
- [ ] Form with validation (name required, price ≥ 0).
- [ ] Create item with `id`, `addedAt = Date.now()`, `thawAt = addedAt + hours*3600000`.
- [ ] Save/load `localStorage`.
- ✅ Done when items survive a refresh.

### Part 3: Melting freezer (days 5–6)
- [ ] Render time left + melt bar; sort: thawed first, then soonest thaw.
- [ ] Refresh the list every 60 s (`setInterval`) while open.
- [ ] Test trick: a hidden "1 minute" freeze option for development.
- ✅ Done when a 1-minute item visibly thaws.

### Part 4: Decide (days 7–8)
- [ ] Tap thawed item → decision view with the reason shown.
- [ ] Buy / Skip / Freeze 3 more days (`thawAt += 3 days`).
- [ ] Skip → coin-drop CSS animation + "+1,500 saved".
- ✅ Done when the jar total changes after skipping.

### Part 5: Jar & history (days 9–11)
- [ ] Totals, goal progress, reason counts, average survival time.
- [ ] History list with coloured tags.
- ✅ Done when numbers match the history list.

### Part 6: Settings & polish (days 12–13)
- [ ] Currency + lunch price; `Intl.NumberFormat`.
- [ ] Empty states ("Freezer is empty. Nice! 🧊").
- [ ] Confirm before deleting.

### Part 7: Publish (day 14)
- [ ] GitHub Pages, phone test, README with screenshots.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| People cheat (buy anyway without logging) | It's a self-help tool; the stats only lie to yourself. Keep it friendly. |
| Price unknown | Allow 0 / blank. Item counts as a skip but adds 0 to the jar. |
| Phone clock changed | Small risk; ignore in v1. |
| Lost data | v2 export/import; say "saved on this device". |

## 11. Demo idea
Add an item with the 1-minute test freeze → watch it melt → "Do you still want it?" → **Skip** → coins fall into the jar. 25 seconds.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
