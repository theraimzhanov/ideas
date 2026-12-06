# 📚 Page Garden — full plan

## 1. One-sentence pitch
**Page Garden turns reading into a little garden: every 10 pages you read grows a flower today, finished books go on a bookshelf with their real covers, and a 10-minute timer makes starting easy.**

## 2. Who it's for
A student who used to love reading but now reaches for the phone feed instead, and wants to get back to books without a big reading challenge or a social network.

## 3. Why it works (from the research)
- Daily reading for fun dropped from about **28% to 16%** of Americans in 20 years, and adults now average about 16 minutes a day.
- Almost **2 in 3 adults under 30** who read less blame social media. The feed wins because it gives a reward every few seconds.
- → Page Garden gives reading its own quick, visible reward (a flower every 10 pages), and a **10-minute timer** makes starting feel small.
- No likes, no followers, no public reviews: the reward is the garden, not other people.
- Sources: [research.md → Reading](../research.md#2-reading-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (garden bed, bookshelf spines, timer ring with `conic-gradient`) |
| Logic | Plain JavaScript (`app.js`, `books.js`, `garden.js`, `timer.js`, `quotes.js`) |
| Book search | **[Open Library Search API](https://openlibrary.org/dev/docs/api/search)**: `https://openlibrary.org/search.json?q=hobbit&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median&limit=5` (free, no key) |
| Covers | `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg` |
| Saving | `localStorage` |
| Timer | `setInterval` + saved start time (so it survives a reload); a short vibration (`navigator.vibrate`) where supported |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Add a book: search Open Library (cover, author, year, page count), or add by hand (title + pages).
2. **Today's garden**: one flower for every full 10 pages read today; a sprout shows progress to the next flower.
3. **Reading timer**: 10 minutes (or 5/20), saves the start page; at the end "What page are you on now?".
4. **Log pages** without the timer.
5. Current book with progress bar (page / total, %).
6. **Bookshelf**: finished books as coloured spines; totals for the year; yearly goal with a friendly "pages per day needed".
7. **Quotes jar**: save a line with the page or chapter.
8. Reading streak (a day counts if you read 1+ page). One "rest day" a week doesn't break it.

**Version 2**
- Garden history: a month of garden beds as a calendar.
- Different flowers per genre (🌻 fiction, 🌵 non-fiction…).
- Export bookshelf + quotes as a picture to share.

**Not doing:** reviews, friends, a social feed, e-book reader.

## 6. Data
`localStorage` key `pageGarden`:
```js
{
  books: [
    { id: "b1", title: "The Hobbit", author: "J. R. R. Tolkien",   // id: Open Library work key in the real app
      pages: 310, coverId: 123456 /* example */, added: "2026-11-30", finished: null }
  ],
  sessions: [
    { bookId: "b1", date: "2026-12-06", from: 88,  to: 94,  minutes: 5 },
    { bookId: "b1", date: "2026-12-06", from: 94,  to: 124, minutes: 22 }
  ],
  quotes: [ { bookId: "b1", text: "It does not do to leave a live dragon…", where: "ch. 12" } ],
  settings: { yearGoal: 12, timerMinutes: 10 }
}
```
**Nothing derived is saved.** The current page, flowers, streak and totals are calculated from `sessions`.

## 7. Calculations
| What | Formula |
|---|---|
| Pages in a session | `to − from` |
| Pages today | sum of today's sessions (example: 6 + 30 = **36**) |
| Flowers today | `Math.floor(pagesToday / 10)` → **3** |
| Sprout progress | `pagesToday % 10` → 6/10, so "4 more pages" |
| Current page | `to` of the book's latest session |
| Book progress | `current / pages` → 124 / 310 = **40%** |
| Pages per day needed | `booksLeft × averagePagesOfFinishedBooks / daysLeftInYear` → 3 × ~290 / 25 ≈ **35** |
| Average speed | pages in the last 14 days ÷ 14 |

## 8. File structure (app repo)
```
page-garden/
├── index.html   ← views: garden, search, timer, log, shelf, quotes
├── style.css
├── app.js       ← routing, today's numbers
├── books.js     ← Open Library search + manual add
├── garden.js    ← flowers from pages
├── timer.js     ← timer that survives reload
└── quotes.js
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Books by hand (days 1–2)
- [ ] Add book by hand, current book card with progress, save.

### Part 2: Log pages + garden (days 3–5)
- [ ] Log form, sessions, flowers + sprout maths, streak.
- ✅ Done when logging 94 → 124 shows 3 flowers.

### Part 3: Timer (days 6–7)
- [ ] 10-minute ring, start page saved, "what page now?" at the end; survives a reload.

### Part 4: Open Library search (days 8–9)
- [ ] `fetch` search, show 5 results with covers, add one; offline message; fallback cover colour if `cover_i` is missing.

### Part 5: Bookshelf + goal (days 10–11)
- [ ] Mark finished, spines, yearly totals, pages-per-day message.

### Part 6: Quotes + polish (days 12–13)
- [ ] Quotes jar, empty states, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Open Library is slow or down | Manual add always works; search waits 300 ms after typing (debounce) |
| Wrong page count from the API | Let the user edit the total pages |
| People cheat on pages | It's their own garden, no competition, so there's no reason to cheat |
| Timer stops when the phone sleeps | Save the start time; calculate time left from `Date.now()` |
| Copyright of covers | Covers are loaded from Open Library and shown only for the user's own list |

## 11. Demo idea
Start the timer, (skip ahead), "What page now? 124" → three flowers pop up in the garden with a little animation → open the bookshelf with 9 colourful spines.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
