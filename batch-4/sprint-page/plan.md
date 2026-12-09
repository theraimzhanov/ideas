# ✍️ Sprint Page — full plan

## 1. One-sentence pitch
**Sprint Page gives you a prompt and a 10-minute timer to just write, with an optional "no backspace" mode so you stop editing and start writing, then saves your best sentence and fills a month heatmap with the words you wrote.**

## 2. Who it's for
A student who has to write essays, stories or reports and freezes at the blank page, or who writes slowly because they fix every sentence before finishing it. Also for anyone who wants a daily writing habit.

## 3. Why it works (from the research)
- Only **27%** of US 8th and 12th graders reached "Proficient" in the 2011 national writing test (NAEP).
- Grade 8 girls were twice as likely as boys to be proficient (**37% vs 18%**), so many students, especially boys, need more low-pressure practice.
- → Writing gets better by **writing a lot**. Short, timed sprints with a prompt make starting easy; separating *writing* from *editing* removes the freeze.
- Honest limit: the NAEP data is from one country and 2011. Volume alone doesn't teach grammar or structure; the app's essay prompts give a simple structure, and editing happens later, in your normal editor.
- Sources: [research.md → Writing](../research.md#8-writing-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (a calm, full-screen writing area) |
| Writing area | `<textarea>`; "no backspace" mode blocks `Backspace`/`Delete` in `keydown` and in `beforeinput` (for phone keyboards) |
| Logic | Plain JavaScript (`app.js`, `prompts.js`, `sprint.js`, `stats.js`, `heatmap.js`) |
| Saving | `localStorage` (text is small: 10 min ≈ 2 KB) |
| Export | Download `.txt` (Blob + link) or copy to clipboard |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Today's prompt** (or "write about anything").
2. **Sprint**: 5 / 10 / 15 minutes; timer and live word count; the text stays saved even if the page closes.
3. **No-backspace mode** 🔒: optional, for "just write".
4. **Done**: words, words per minute, and **pick your best sentence** (tap it).
5. **Month heatmap**: every day coloured by words written, like a GitHub contribution graph.
6. **Best sentences** collection.
7. 120 prompts in 4 kinds: story, describe, opinion, essay opener (with a mini-structure).

**Version 2**
- "Edit later" pass: open an old sprint with backspace on, and see before/after word counts.
- Word goals per week.
- Share a prompt with friends and compare word counts (not texts).

**Not doing:** AI writing for you, grammar scores, public posting.

## 6. Data
`localStorage` key `sprintPage`:
```js
{ sprints: [ { date: "2026-12-09", prompt: "describe-17", mins: 10, noBack: true,
               text: "The bus smelled of wet coats…", words: 342,
               best: "Everyone was looking at their phones except the old man, who was looking at everyone." } ],
  days: { "2026-12-01": 300, "2026-12-02": 280, "2026-12-03": 315, "2026-12-05": 410,
          "2026-12-06": 350, "2026-12-07": 260, "2026-12-08": 290, "2026-12-09": 342 } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Word count | `text.trim().split(/\s+/).filter(Boolean).length` | 342 |
| Pace | `words / mins` | 342 / 10 = 34 wpm |
| Heatmap level | 0 = none · 1–149 · 150–299 · 300+ | 342 → darkest |
| Streak | days in a row with words > 0 | 5–9 Dec → 5 days |
| Month total | sum of `days` this month | 2,547 words |
| Sentences | split on `. ! ?` + space, to let you tap one as "best" | — |
| No-backspace | cancel `keydown` Backspace/Delete and `beforeinput` with `inputType` starting with `delete` | — |

## 8. File structure (app repo)
```
sprint-page/
├── index.html   ← views: home, setup, sprint, done, month, best
├── style.css
├── app.js
├── prompts.js   ← 120 prompts
├── sprint.js    ← timer, autosave, no-backspace
├── stats.js     ← words, streak, levels (pure functions → easy to test)
└── heatmap.js   ← month grid (CSS grid)
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Sprint screen (days 1–3)
- [ ] Textarea, timer, live word count, autosave every 5 s.
### Part 2: No-backspace (days 4–5)
- [ ] Block deletes on laptop and phone keyboards (test Android + iPhone).
- ✅ Done when you can't delete on 2 different phones.
### Part 3: Done screen (days 6–8)
- [ ] Stats, sentence splitting, pick best sentence, export.
### Part 4: Heatmap + streak (days 9–11)
- [ ] Month grid, levels, streak, total.
### Part 5: Prompts + polish (days 12–14)
- [ ] 120 prompts, best-sentence page, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Phone keyboards ignore `keydown` | Also block `beforeinput` delete events; test on real phones |
| No-backspace is frustrating | It's optional and off by default; a tip explains "typos are fine, you edit later" |
| Losing text if the tab closes | Autosave every 5 seconds and on `visibilitychange` |
| Writing junk to fill the count | The best-sentence step asks for quality; the heatmap is private |
| Data lost on clearing the browser | Export all sprints as one `.txt` file |

## 11. Demo idea
Pick "Describe a crowded bus" → switch on no-backspace → write for 10 minutes (sped up) → 342 words, 34 wpm → tap the best sentence → the December heatmap gets another dark square, 5-day streak.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
