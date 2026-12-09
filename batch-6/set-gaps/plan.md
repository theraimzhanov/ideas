# 🗂️ Set Gaps — full plan

## 1. One-sentence pitch
**Set Gaps turns any collection (stickers, cards, coins, badges) into a numbered grid that shows what you have, what's missing and what you have twice, and a swap link or QR code that, opened on a friend's phone, instantly says "you can give each other 9".**

## 2. Who it's for
Students who collect a sticker album, trading cards, coins or badges and spend recess going "got… got… need!" through a stack. Also anyone who wants to finish a set and needs to know exactly who has their missing ones.

## 3. Why it works (from the research)
- Collectors are **more motivated when a set is close to complete and its structure is clear** (a 6-study paper on collecting and the desire for control). → A clear grid of gaps, and an "almost done" view of pages near completion.
- **Completing a set** is a reason to collect by itself, apart from money. → % complete and "page complete 🎉" are the main rewards; no prices.
- Sources: [research.md → Collecting](../research.md#10-collecting-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS Grid |
| Logic | Plain JavaScript (`app.js`, `sets.js`, `swap.js`) |
| Saving | `localStorage` |
| Swap link | have + double lists as bitsets → base64url in the link's `#` part (no server) |
| QR code | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) |
| Hosting | GitHub Pages (offline PWA) |

## 5. Features
**Version 1 (must have)**
1. **Sets** by number range ("1–640") or a custom list (coin years, badge names); optional pages (e.g. 20 per page).
2. **Grid**: tap cycles missing → have → double (×2, ×3 …). Long-press to set a number of copies.
3. **Progress**: % complete, missing count, doubles count.
4. **Almost done**: pages closest to complete, and the missing numbers in each.
5. **Swap link / QR**: your have + doubles in one link (works offline, no account).
6. **Match**: open a friend's link → "you can give them X, they can give you Y" → a fair swap list (equal numbers, numbers that complete a page first).
7. **Confirm swap**: both lists update with one tap.

**Version 2**
- Swap groups (a class): who has what across 10 friends.
- Photo of each item for custom sets (coins).
- Print a "need list" card.

**Not doing:** prices or a market (turns fun into money), public profiles, scanning stickers with AI.

## 6. Data
```js
// localStorage "setGaps"
{ sets: [ { id: "football-2026", name: "Football album 2026", from: 1, to: 640, page: 20,
            copies: { "1": 1, "2": 2, "3": 1, "4": 0, … } },          // 0 = missing, 1 = have, 2+ = doubles
          { id: "kg-coins", name: "Coins of Kyrgyzstan", list: ["1 som 2008", …], copies: {…} } ],
  swaps: [ { set: "football-2026", with: "Bek", date: "2026-12-09", gave: [2,8,15,33,40,52,118,203,377], got: [4,11,17,23,29,101,256,489,612] } ] }
// swap link: https://…/set-gaps/#s=football-2026&n=Aida&h=<base64 640 bits>&d=<base64 640 bits>
```

## 7. Logic
| What | How | Example (640 stickers) |
|---|---|---|
| Progress | have ÷ total | 512 / 640 = **80%**; missing **128**; doubles **47** numbers |
| Almost done | pages sorted by missing count | Page 1 (1–20): 17/20, missing 4, 11, 17 |
| I can give | my doubles ∩ friend's missing | **9** |
| They can give | friend's doubles ∩ my missing | **12** |
| Fair swap | min(9, 12) = 9 each; pick theirs that complete my pages first | Bek gives 4, 11, 17 → Page 1 complete |
| After | have + 9 | 521 / 640 = **81.4%**; missing 119; doubles 39 (sticker 8 was ×3, so it stays a double) |
| Link size | 2 × 640 bits = 160 bytes → base64url ≈ 214 chars | fits a QR code easily |

## 8. File structure (app repo)
```
set-gaps/
├── index.html   ← views: sets, grid, almost done, share, match, after
├── style.css
├── app.js
├── sets.js      ← progress, pages, almost-done (pure → easy to test)
├── swap.js      ← bitsets, base64url, match, fair pick
├── qr.js        ← wraps qrcode-generator
└── sw.js        ← offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Sets + grid (days 1–3)
- [ ] Create a set, grid with tap cycle, progress. Test: 512 of 640 → 80%.
### Part 2: Almost done (days 4–5)
- [ ] Pages, sorted by missing; tap a page → jump to it in the grid.
### Part 3: Swap link + QR (days 6–8)
- [ ] Encode/decode bitsets in the link; QR. Test: decode(encode(x)) = x.
### Part 4: Match + confirm (days 9–10)
- [ ] Give/get lists, fair pick, confirm updates; GitHub Pages; test with 2 phones.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| A friend's link is old (they traded since) | The link shows its date; "ask for a fresh QR" if older than 1 day |
| Unfair swaps / pressure | The app suggests equal numbers; both must tap confirm on their own phone |
| Custom sets with no numbers | Lists of names work the same way (index = position) |
| Tapping 640 stickers is slow | "Paste numbers": type "1-50, 52, 60-75" to mark many at once |
| Sharing personal data | The link holds only numbers and a first name |

## 11. Demo idea
Two phones: Aida and Bek. Aida shows her QR → Bek scans it → "you can give Aida 9, she can give you 12" → tap "fair swap 9 ↔ 9" → numbers listed → confirm on both phones → Aida's "Page 1 complete 🎉" and 80% → 81.4%.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
