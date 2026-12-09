# 🎙️ Two-Mic Pod — full plan

## 1. One-sentence pitch
**Two-Mic Pod turns one phone and two friends into a podcast: pick a show format, the app shows one question card at a time, records the talk, plays a jingle at the start and end, marks a chapter at every card, and gives you one audio file plus a cover picture to share.**

## 2. Who it's for
Students who listen to podcasts every week and joke "we should have a podcast", but think it needs mics, software and editing. Also language learners who want speaking practice that's fun, and school media clubs.

## 3. Why it works (from the research)
- **70%** of Americans 12+ have listened to a podcast and **52%** of 18–34s listen weekly; among 18–29s, podcasts take as much listening time as radio. → Students already love the format.
- Making one usually means gear and editing. → One phone, question cards that keep the talk going (so less editing), and a jingle for a "real show" feeling.
- Sources: [research.md → Podcasts](../research.md#7-podcasts-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Recording | `getUserMedia({audio:true})` + `MediaRecorder` (webm/opus on Android/Chrome, mp4/aac on iPhone Safari) |
| Jingle | Web Audio API: a 6-second 4-note melody, mixed into the recording through a `MediaStreamDestination` |
| Level meter | `AnalyserNode` (shows that both voices are heard) |
| Waveform + trim | decode with `AudioContext.decodeAudioData`, draw on `<canvas>`; trim by re-encoding the kept part |
| Cover picture | `<canvas>` → PNG (title, number, your 2 emojis, length) |
| Saving | IndexedDB (audio blobs), `localStorage` (formats, episode list) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **3 show formats** with 30+ question cards each: *Rate my week* · *Two truths & a lie* · *Explain it in 60 seconds*.
2. **Hosts**: two names + two emojis (🦊 🐼) for the cover.
3. **Mic check**: one level bar; "both of you say hi".
4. **Record**: jingle → card 1 → "next card" adds a chapter → … → jingle at the end. Pause/resume.
5. **Trim** the start and end; chapter list with times.
6. **Export**: audio file + square cover PNG; "share" uses the phone's share sheet.
7. **Episode list** with numbers, lengths and play.

**Version 2**
- Write your own card deck (class topics, language practice).
- A guest mode with 3 voices.
- Simple RSS file to publish on free hosting.

**Not doing:** uploading to Spotify/Apple (needs accounts and hosting), music from real songs (copyright), AI editing.

## 6. Data
```js
// localStorage "twoMic"
{ hosts: [ { name: "Aida", emoji: "🦊" }, { name: "Bek", emoji: "🐼" } ],
  episodes: [ { n: 4, format: "rate-my-week", date: "2026-12-09", secs: 310, sizeKB: 1240,
                chapters: [0, 6, 58, 107, 160, 211, 260, 306], audio: "idb:4", cover: "idb:4c" } ] }
// cards.json: { "rate-my-week": ["Rate your sleep this week, 1 to 10. Why?", …], … }
```

## 7. Logic
| What | How | Example (episode 4) |
|---|---|---|
| Chapters | time of each "next card" tap | jingle 0:00 · cards at 0:06, 0:58, 1:47, 2:40, 3:31, 4:20 · end jingle 5:06 |
| Card length | next chapter − this chapter | card 3: 2:40 − 1:47 = **53 s** |
| Trim | remove silence after the end jingle | 5:12 → **5:10** (2 s cut) |
| File size | seconds × bitrate / 8 | 310 s × 32 kbit/s / 8 ≈ **1,240 KB ≈ 1.2 MB** |
| Cover | canvas 1080 × 1080, format colour + emojis + "#4 · 5:10" | 🦊🐼 Rate my week #4 |
| Episode list | count + sum | 4 episodes · 19:48 in total |

## 8. File structure (app repo)
```
two-mic-pod/
├── index.html   ← views: setup, check, record, trim, export, episodes
├── style.css
├── app.js
├── cards.json   ← 3 formats × 30+ cards
├── rec.js       ← mic + jingle mix, MediaRecorder, chapters
├── jingle.js    ← 4-note melody with Web Audio
├── trim.js      ← decode, waveform, cut, re-encode
├── cover.js     ← canvas cover PNG
└── store.js     ← IndexedDB
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Record (days 1–4)
- [ ] Mic permission, level meter, record/pause/stop, play back. Test on iPhone Safari and Android Chrome.
### Part 2: Cards + jingle + chapters (days 5–7)
- [ ] Format picker, card deck, jingle mixed in, chapter marks on "next card".
### Part 3: Trim + cover (days 8–11)
- [ ] Waveform, start/end handles, cut; canvas cover. Test: 5:12 → 5:10, chapters unchanged.
### Part 4: Export + episodes (days 12–14)
- [ ] Download/share, episode list, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| iPhone records a different format (mp4) | Detect with `MediaRecorder.isTypeSupported`; both play everywhere |
| One voice is much quieter | Mic check asks both to speak; tip "phone in the middle, 30 cm away" |
| Long recordings use memory | Save chunks every 10 s to IndexedDB; limit an episode to 30 min |
| Recording a friend without asking | The start screen says "both hosts agree to record ✓" as a tap |
| Awkward silence | "Help" card with an easy follow-up question |

## 11. Demo idea
Two volunteers, one phone on the table → pick *Rate my week* → mic check → jingle plays → 3 cards in 2 minutes → stop → trim → a cover appears "🦊🐼 Rate my week #4" → play the first 20 seconds to the room, jingle included.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
