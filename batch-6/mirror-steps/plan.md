# 💃 Mirror Steps — full plan

## 1. One-sentence pitch
**Mirror Steps takes a dance video you already have, cuts it into 8-count parts, and plays one part at a time mirrored, slowed to 50% and looped with a "5, 6, 7, 8" count-in, while your front camera shows you underneath, so you can learn a combo at home step by step.**

## 2. Who it's for
Students who take a dance class (hip-hop, K-pop, folk, salsa) or film a friend's choreography, and then forget it by the next week. Also shy beginners who want to practise alone before dancing in front of others.

## 3. Why it works (from the research)
- In 256 children and teens, **mood was clearly higher after a dance class than before**, and in an RCT with teenage girls, regular dance **reduced emotional distress**. → Dancing more often is worth making easier. The app only says "dancing feels good"; it makes no health claims.
- A review found effects **similar to normal PE**. → The app is about fun and learning, not therapy.
- Learning from video is hard because tutorials are **fast** and the teacher **faces you** (left/right swapped). → The two fixes are speed and mirroring.
- Sources: [research.md → Dance](../research.md#5-dance-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Your video | `<input type=file accept=video/*>` → `URL.createObjectURL` (the file stays on the phone) |
| Mirror | CSS `transform: scaleX(-1)` |
| Slow down | `video.playbackRate` (0.5 / 0.75 / 1), `preservesPitch` on |
| Loop a part | `timeupdate` → jump back to A when past B |
| Count-in | Web Audio beeps at the song's tempo |
| Your mirror | `getUserMedia({video:{facingMode:"user"}})`, mirrored, never recorded |
| Saving | IndexedDB (video file + parts), `localStorage` (practice log) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Load a video** from your phone; give it a name and the tempo (type it or tap along 8 times).
2. **Mark parts**: set where count 1 starts; the app cuts 8-count parts from the tempo (120 BPM → 4 s each). Nudge each start by ±0.1 s.
3. **Practise one part**: mirrored, 50/75/100%, looped, a "5, 6, 7, 8" count-in before each loop.
4. **Front camera** under the video (switch it off any time). Nothing is recorded.
5. **Speed ladder**: after 3 loops that feel clean, tap "got it at 50%" → moves to 75%, then 100%.
6. **Chain**: play parts 1–4 together once each is learned.
7. **Practice log**: minutes per day, parts learned, and an optional mood tap before/after.

**Version 2**
- Record yourself next to the video to compare (stays on the phone).
- Share part marks with classmates (just the times, not the video).
- Automatic beat finding from the audio.

**Not doing:** AI pose scoring (heavy, often wrong), downloading from YouTube/TikTok (not allowed), uploading anything.

## 6. Data
```js
// IndexedDB "videos"
{ id: 1, name: "Hip-hop class combo", file: Blob, length: 124, bpm: 120, count1: 32.0,
  parts: [ { n: 1, a: 32.0, b: 36.0, best: 1.0 }, { n: 2, a: 36.0, b: 40.0, best: 1.0 },
           { n: 3, a: 40.0, b: 44.0, best: 0.5 }, { n: 4, a: 44.0, b: 48.0, best: 0 }, … ] }   // best = highest speed "got it"
// localStorage "mirrorLog"
{ "2026-12-09": { mins: 15, before: 3, after: 4 }, … }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Tempo from taps | `60 / average gap between taps` | gaps 0.5 s → **120 BPM** |
| One 8-count | `8 × 60 / BPM` | 8 × 0.5 = **4 s** |
| Parts | from `count1`, every 4 s | P1 0:32–0:36 · P2 0:36–0:40 · P3 0:40–0:44 … P6 0:52–0:56 |
| Real time of a loop | `4 s / speed` | 50% → **8 s**, 75% → 5.3 s |
| Count-in | 4 beeps at `60 / (BPM × speed)` | 50% → a beep every **1 s** ("5, 6, 7, 8") |
| Learned | `best = 1.0` | 3 of 6 parts at 100%, part 3 at 50% |
| Chain | P1 a → P4 b | 0:32–0:48 = 16 s at 100% |
| Week | sum of minutes | 12+0+15+10+0+20+8 = **65 min** |
| Mood (optional) | average before vs after | 3.0 → 4.2 over 5 sessions |

## 8. File structure (app repo)
```
mirror-steps/
├── index.html   ← views: library, parts, practise, chain, log
├── style.css
├── app.js
├── tempo.js     ← BPM from taps, part times (pure functions → easy to test)
├── player.js    ← mirror, speed, A–B loop, count-in
├── camera.js    ← front camera mirror on/off
├── store.js     ← IndexedDB
└── sw.js        ← offline
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Player (days 1–4)
- [ ] Load a local video; mirror; speeds; A–B loop. Test with a 4 s loop at 50% = 8 s.
### Part 2: Tempo + parts (days 5–7)
- [ ] Tap tempo, count-1 marker, auto parts. Test: 120 BPM from 0:32 → 6 parts ending at 0:56.
### Part 3: Count-in + camera (days 8–10)
- [ ] Web Audio beeps before each loop; front camera below with an off switch.
### Part 4: Ladder, chain, log (days 11–14)
- [ ] Got-it buttons, chain play, practice log, GitHub Pages; test on iPhone and Android.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Big video files fill the phone storage | Keep only the trimmed part (e.g. 0:30–1:00) using a "keep this part" option; show the size |
| Camera feels creepy | Off by default; a clear "never recorded, never sent" line; works fine without it |
| Loop jumps late (timeupdate is slow) | Check with `requestAnimationFrame`; jump 0.05 s early |
| Wrong tempo | "Tap along" + ±1 BPM buttons; you can see the beeps line up with the music |
| Mirror confuses for back-facing moves | Mirror switch on every part |

## 11. Demo idea
Load a 2-minute class video → tap the tempo 8 times → "120 BPM" → set count 1 at 0:32 → 6 parts appear → open part 3 at 50%, mirrored, with "5, 6, 7, 8" → dance it in front of the camera split screen → tap "got it" → it jumps to 75%.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
