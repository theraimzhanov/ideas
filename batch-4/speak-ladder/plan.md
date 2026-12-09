# 🎤 Speak Ladder — full plan

## 1. One-sentence pitch
**Speak Ladder is a 12-step ladder of tiny speaking challenges, from "talk to your phone for 30 seconds about breakfast" up to "a 3-minute talk to a small group", that records you, shows your pace, filler words and long pauses, and charts how nervous you felt, so you can watch the fear go down.**

## 2. Who it's for
A student who dreads presentations, class discussions or oral exams, and avoids speaking until the day it's required. Also useful before job interviews.

## 3. Why it works (from the research)
- **63.9%** of college students reported fear of public speaking (Journal of Voice, 2017); another US study found **61%**.
- In that study, students who **rarely spoke in groups** were more likely to be afraid.
- → The fix is practice, but in **small, safe steps** that slowly get bigger (the same idea as exposure in anxiety treatment, in a gentle form).
- Rating nervousness before and after each try makes progress **visible**.
- Honest limits: this is practice, not therapy. For strong anxiety the app points to the school counsellor. The claim "people fear speaking more than death" is a weak statistic, so we don't use it.
- Sources: [research.md → Public speaking](../research.md#7-public-speaking-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Recording | `MediaRecorder` (audio) → Blob in **IndexedDB** |
| Words + fillers | Web Speech API `SpeechRecognition` (works best in Chrome/Edge; text only, no audio leaves the browser in Chrome's on-device mode where available) |
| Long pauses | Web Audio `AnalyserNode`: volume under a threshold for > 2 s |
| Logic | Plain JavaScript (`app.js`, `ladder.js`, `topics.js`, `analyse.js`, `chart.js`) |
| Saving | IndexedDB + `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **The ladder**: 12 rungs (time, notes / no notes, prep time, audience). You move up after **2 tries** on a rung.
2. **Prep**: a random topic for the rung; "nervous before" (1–5); prep timer if the rung allows it.
3. **Record**: big timer, live waveform, a gentle beep at the end.
4. **Result**: words per minute, filler words ("like", "you know", "so", "basically"), long pauses, "nervous after" (1–5), play back.
5. **Real-world rungs** (9–12): you speak to a friend or a group; the app only times it and asks how it went.
6. **Nerves chart**: nervous before/after for every session.
7. **Topics**: 100 topics in 4 kinds: easy (your day), opinion, explain something, story.

**Version 2**
- Slide-practice mode: time each slide of your real presentation.
- Video mirror (camera) for eye contact.
- Teacher mode: a class ladder.

**Not doing:** uploading recordings, AI judging your voice, sharing publicly.

## 6. Data
`ladder.js`:
```js
[ { rung: 1, secs: 30,  notes: true,  prep: 0,  topic: "easy",    who: "phone" },
  { rung: 5, secs: 60,  notes: false, prep: 30, topic: "opinion", who: "phone" },
  { rung: 9, secs: 120, notes: false, prep: 60, topic: "any",     who: "a friend" },
  { rung: 12, secs: 180, notes: true, prep: 300, topic: "explain", who: "2–3 people" } /* 12 rungs */ ]
```
IndexedDB `sessions`:
```js
{ id: 14, date: "2026-12-09", rung: 5, topic: "Should school start at 10 am?",
  secs: 60, words: 138, fillers: { like: 4, "you know": 2 }, pauses: 2,
  before: 4, after: 2, audio: Blob }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Pace | `words / (secs / 60)`; comfortable band 110–160 wpm | 138 words in 60 s → 138 wpm ✓ |
| Fillers | count filler words in the transcript (case-insensitive, whole words/phrases) | like ×4 + you know ×2 = 6 |
| Long pause | volume < threshold for ≥ 2 s | 2 pauses |
| Move up | 2 tries done on this rung → next rung unlocks (you can stay longer) | rung 5: 2nd try → rung 6 open |
| Nerves drop | `before − after` per session; chart average of the last 5 | 4 → 2 |
| Topic pick | random from the rung's kind, not used in the last 20 sessions | — |

## 8. File structure (app repo)
```
speak-ladder/
├── index.html   ← views: ladder, prep, record, result, chart, topics
├── style.css
├── app.js
├── ladder.js    ← 12 rungs
├── topics.js    ← 100 topics
├── record.js    ← MediaRecorder + AnalyserNode (pauses, waveform)
├── analyse.js   ← wpm, fillers (pure functions → easy to test)
└── chart.js     ← nerves chart (SVG)
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Record + play (days 1–3)
- [ ] Mic permission, MediaRecorder, timer, playback, save to IndexedDB.
### Part 2: Analysis (days 4–7)
- [ ] SpeechRecognition transcript, wpm, filler count, pause detection.
- ✅ Done when a 1-minute test recording shows sensible numbers.
### Part 3: The ladder (days 8–10)
- [ ] 12 rungs, unlock rule, prep screen, nervous ratings.
### Part 4: Chart + topics (days 11–13)
- [ ] Nerves chart, 100 topics.
### Part 5: Polish (days 14–16)
- [ ] Browser support message, kind wording, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Speech recognition often **drops "um" and "uh"** | Count word fillers ("like", "so", "you know") + long pauses from the audio; say clearly that "um" may not be counted |
| Not all browsers support it | Check first; without it, the app still records, times and charts nerves |
| Hearing your own voice is awkward | Playback is optional; a tip says "everyone hates their recorded voice at first" |
| Privacy of recordings | Saved only on the phone; one tap deletes all |
| Strong anxiety | A kind note with "talk to your school counsellor" on the about page |

## 11. Demo idea
Rung 5: "Should school start at 10 am?" → nervous before 4 → record 1 minute → 138 wpm, 6 fillers, 2 pauses → nervous after 2 → the chart shows the line going down over 2 weeks.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
