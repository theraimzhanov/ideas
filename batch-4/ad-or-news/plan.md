# 📰 Ad or News? — full plan

## 1. One-sentence pitch
**Ad or News? shows you 5 made-up social posts a day (news, ads, opinion pieces and fake stories) that you sort with a swipe in about 2 minutes, then points to the clue you could have spotted, so you build the habits of checking who made something and whether it's an ad.**

## 2. Who it's for
Any student who scrolls news and posts every day: from 12-year-olds to university students. Also useful for teachers as a 5-minute class warm-up.

## 3. Why it works (from the research)
- In a Stanford study, more than **80%** of middle-school students believed an ad labelled **"sponsored content"** was a real news story. Some noticed the label and still believed it.
- The study collected **7,804 responses** in 12 US states; a bigger 2019 follow-up found the same problems.
- → Students need **fast, repeated practice** of a few habits, especially **lateral reading**: leave the page and check what other sources say about it.
- Short daily rounds fit better than one long lesson, and the same 4 habits are repeated in every explanation.
- Honest limits: every post in the app is **made up** (no real people, brands or outlets), so it trains *habits*, not knowledge of real sources. The app never says which real outlets to trust.
- Sources: [research.md → Media literacy](../research.md#10-news--media-literacy-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (posts styled like a generic social feed, not a copy of any real app) |
| Swipe | Pointer Events; drag a card to one of 4 corners, or tap the 4 buttons |
| Logic | Plain JavaScript (`app.js`, `posts.js`, `round.js`, `habits.js`) |
| Posts | `posts.js`: ~150 fictional posts written by hand (JSON), each with its type and clues |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Daily 5**: 5 posts with a mix of types.
2. **Sort**: swipe or tap into 📰 News · 🛍️ Ad · 💬 Opinion · 🚫 Fake.
3. **Clue**: after each post, the clue is circled on the post ("tiny 'Sponsored' label", "account is 2 weeks old", "no date", "only this account reports it") with the **habit** it belongs to.
4. **Round summary**: score out of 5, which types you mix up.
5. **4 habits** page: ① Who made it? ② Is it trying to sell? ③ What do other sources say? (lateral reading) ④ Is it news or someone's opinion? Your accuracy per type.
6. 7-day score and streak.

**Version 2**
- "Check it yourself" tasks: search a (fictional) claim in a mini search page inside the app.
- Satire as a 5th type.
- Teacher mode: one class code, the same 5 posts for everyone.

**Not doing:** real people, real brands or outlets, political sides, comments.

## 6. Data
`posts.js`:
```js
{ id: "ad-031", type: "ad",
  author: "Zelvo Water", handle: "@zelvowater", verified: false, age: "3 years",
  label: "Sponsored", date: "2 h",
  title: "Scientists say: this water boosts memory by 40% 🧠",
  body: "Students who switched to Zelvo scored higher on tests. Try it today!",
  clues: [ { where: "label", text: "Tiny 'Sponsored' label: it's paid for." },
           { where: "author", text: "The brand itself is the 'source' of the science." } ],
  habit: 2 }
```
`localStorage` key `adOrNews`:
```js
{ days: { "2026-12-09": [ { id: "ad-031", pick: "news", ok: false }, … ] },
  byType: { news: [27, 30], ad: [18, 25], opinion: [13, 20], fake: [20, 25] },  // [right, seen]
  streak: 9 }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Daily 5 | seeded by the date; at least 1 ad and 1 fake each day; never repeat a post within 30 days | 1 news, 2 ads, 1 opinion, 1 fake |
| Right / wrong | `pick == type` | ad picked as news → wrong |
| Accuracy per type | `right / seen` | ads 18 / 25 = 72% |
| Weakest type | lowest accuracy, shown on the home screen | opinion 65% |
| Extra practice | the most common mix-up → one extra post of that true type tomorrow | ad → news ×5 → +1 ad |
| Mix-ups | count (true type → picked type) pairs | ad → news ×5 |
| 7-day score | right answers in the last 7 days (max 35) | 29 / 35 |

## 8. File structure (app repo)
```
ad-or-news/
├── index.html   ← views: today, post, clue, summary, habits
├── style.css    ← generic post card (own design)
├── app.js
├── posts.js     ← ~150 fictional posts
├── round.js     ← daily pick, scoring (pure functions → easy to test)
├── swipe.js     ← drag to 4 corners
└── habits.js
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Post card + 4 buttons (days 1–3)
- [ ] A realistic but generic post design; 4 answer buttons; right/wrong.
### Part 2: Clues (days 4–6)
- [ ] Circle the clue on the post (label, author, date…), explanation, habit tag.
- ✅ Done when the "Sponsored" label glows on an ad.
### Part 3: Write posts (days 7–9)
- [ ] 40 posts first (10 per type), checked by a friend for fairness.
### Part 4: Round + habits (days 10–12)
- [ ] Daily 5, summary, accuracy per type, mix-ups, streak.
### Part 5: Swipe + polish (days 13–14)
- [ ] Swipe to corners, GitHub Pages, README with "all posts are fictional".

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Looks like a real brand or person | Invent all names; check that none is a real company; generic post design |
| Unfair "trick" posts | Every post has at least one visible clue; a friend tests the first 40 |
| Political bias | Topics are everyday (food, school, sport, tech, weather), never parties or politicians |
| Opinion vs news is hard to judge | Clear labels in the posts ("Opinion", "Column", "I think…"), and the clue explains it |
| Gets boring | 150 posts; v2 adds "check it yourself" search tasks |

## 11. Demo idea
A post: "Scientists say: this water boosts memory by 40%" → swipe to 📰 News → ✗ "It's an ad: see the tiny 'Sponsored' label and who the source is" → next: "BREAKING: all school holidays cancelled" from a 2-week-old account → 🚫 Fake ✓ → summary: "You mix up ads and news; tomorrow brings one more ad."

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
