# 👵 Ask Grandma — full plan

## 1. One-sentence pitch
**Ask Grandma gives you ready-made question cards for your next call with a grandparent (or any older relative), records or writes down their answers, and turns them into a family storybook you can print, before the stories are lost.**

## 2. Who it's for
A student who calls their grandparents but runs out of things to say after "how are you?", or who lives far away and wants to know where their family comes from.

## 3. Why it works (from the research)
- Teenagers and young adults who **know more family stories** have higher self-esteem and lower anxiety (Duke & Fivush, "Do You Know?" scale).
- Stories from **older generations** predicted wellbeing better than people's own personal stories, in several cultures.
- Grandparents and grandchildren mostly talk by **phone and messages**, and both sides benefit (WashU 2025).
- Honest limit: most studies are correlational, so knowing stories may not be the *cause*. But the conversations are good either way.
- The real problem is **not knowing what to ask**. Question cards solve that.
- Sources: [research.md → Family history](../research.md#6-family-history-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (+ a print stylesheet for the book) |
| Logic | Plain JavaScript (`app.js`, `people.js`, `questions.js`, `record.js`, `book.js`, `quiz.js`) |
| Recording | **MediaRecorder** (call on speaker, the phone's mic records both voices); `audio/webm` or `audio/mp4` depending on the browser |
| Saving | **IndexedDB** for audio and photos, `localStorage` for people, answers text and quiz |
| Storybook | HTML page + `@media print` → the browser's "Save as PDF" |
| Hosting | GitHub Pages (HTTPS needed for the microphone) |

## 5. Features
**Version 1 (must have)**
1. **Family**: people (name, relation, emoji/photo), number of stories, last call.
2. **Prepare a call**: themes (childhood, first job, love story, hard times, recipes, places, traditions); pick 3 questions out of 150.
3. **Call mode**: one big question at a time, a follow-up idea, record button with timer, "next question".
4. **Saved answer**: audio player, typed summary or quote, tags (decade, place), old photo.
5. **Storybook**: answers grouped into chapters by theme; each story has a title, who told it and when; **print / save as PDF**.
6. **Do you know?** quiz: 20 yes/no questions inspired by the Duke & Fivush scale; each "no" suggests a question for the next call.
7. **Consent reminder** before every recording.

**Version 2**
- Family tree view (simple, 3 generations).
- Speech-to-text for the summary (Web Speech API, Chrome only, with a privacy note like Parrot Practice).
- Share one story with family as a single HTML file.

**Not doing:** genealogy databases, DNA, uploading recordings to a server.

## 6. Data
```js
// localStorage key "askGrandma"
{
  people: [ { id: "asan", name: "Grandpa Asan", relation: "Dad's dad", emoji: "👴" } ],
  answers: [
    { id: "a16", personId: "asan", questionId: "job01", date: "2026-12-06",
      audioId: "au16", seconds: 252, title: "Bricks and new shoes",
      text: "I was 15. I carried bricks at a building site all summer…",
      tags: ["work", "1960s"], photoId: null }
  ],
  quiz: [ { date: "2026-10-04", yes: 9 }, { date: "2026-12-06", yes: 13 } ]
}
```
`questions.js` (in code): `{ id: "job01", theme: "job", text: "What was your very first job, and how much did it pay?", followUp: "What did you buy with your first pay?" }`.

## 7. Logic
| What | How |
|---|---|
| Stories per person | count `answers` by `personId` (9 + 5 + 2 = **16** after today) |
| "Call soon" hint | last answer date for a person > 14 days ago |
| Question suggestions | questions of the chosen theme not yet asked to *this* person |
| Chapters | group answers by question theme; order: childhood → youth → first job → love → hard times → traditions → recipes |
| Quiz score | number of "yes" of 20; history to show progress (9 → 13) |
| Recording length | `MediaRecorder` start/stop time → `seconds` (4:12 = 252 s) |

## 8. File structure (app repo)
```
ask-grandma/
├── index.html     ← views: family, pick, call, answer, storybook, quiz
├── style.css
├── print.css      ← storybook print layout
├── app.js
├── people.js
├── questions.js   ← 150 questions in 7 themes
├── record.js      ← MediaRecorder + IndexedDB
├── book.js        ← chapters + print
└── quiz.js        ← "Do you know?" 20 questions
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: People + questions (days 1–3)
- [ ] Family list, question deck by theme, pick 3.
### Part 2: Call mode + text answers (days 4–5)
- [ ] One question at a time, typed answer, save.
### Part 3: Recording (days 6–8)
- [ ] MediaRecorder, timer, IndexedDB, audio player; test on iPhone and Android.
- ✅ Done when a 5-minute recording plays back after reopening the app.
### Part 4: Storybook (days 9–11)
- [ ] Chapters, story titles, print stylesheet, "Save as PDF".
### Part 5: Quiz + polish (days 12–14)
- [ ] 20-question quiz with history, consent reminder, empty states, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Recording without permission | Reminder before every recording; recording stays on the phone. Laws on recording calls differ by country, so the app says to always ask first |
| Sad memories (war, loss, illness) | "Hard times" theme is optional and marked; tip: "it's OK to stop or change the subject" |
| Audio files get big | Opus/webm is ~1 MB a minute; show storage used; "export" button (v2) |
| Losing everything if the browser data is cleared | Storybook PDF and audio download as backup |
| Language: grandparents speak another language | The app works in any language you type; questions can be translated (v2: Kyrgyz/Russian/English packs) |

## 11. Demo idea
Pick 3 "first job" questions → call mode shows the big question → play back a 10-second clip → open the storybook page "Bricks and new shoes" → press Print.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
