# 🎸 Tempo Ladder — full plan

## 1. One-sentence pitch
**Tempo Ladder is a practice buddy for any instrument: a metronome, a log of the fastest tempo you can play each piece cleanly, a graph of your speed climbing, and "then vs now" recordings so you can *hear* that you're improving.**

## 2. Who it's for
A student learning guitar, piano or another instrument on their own, who practises for a few weeks, feels stuck, and quietly quits.

## 3. Why it works (from the research)
- Beginners mostly stop because of **lack of practice** and **loss of interest**. Many people quit music when they start university or work.
- Practice advice agrees: **consistency** matters, and progress you can *see* keeps motivation up.
- → Tempo (BPM) is a simple, honest number that goes up as you improve. A graph and a week-1 recording make slow progress visible.
- Sources: [research.md → Music](../research.md#8-music--creativity)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (dark theme) |
| Logic | Plain JavaScript (`app.js`, `metronome.js`, `pieces.js`, `clips.js`, `practice.js`) |
| Metronome | **Web Audio API** (`AudioContext`, `OscillatorNode`) with look-ahead scheduling |
| Recording | **MediaRecorder API** (microphone, needs HTTPS and permission) |
| Saving data | `localStorage` for pieces and logs; **IndexedDB** for audio clips (too big for localStorage) |
| Chart | Inline SVG polyline |
| Hosting | GitHub Pages (HTTPS, so the microphone works) |

## 5. Features
**Version 1 (must have)**
1. Pieces list: name, current best clean BPM, goal BPM, progress bar, "+X BPM since week 1".
2. Metronome: BPM 30–240, −/+ (1 and 5), 4/4 or 3/4 with accented first beat, tap tempo, practice timer.
3. "I played it cleanly" → confirm the BPM → new best is saved (with a definition of "clean").
4. Speed graph per piece with goal line.
5. Record 30-second clips; list with play buttons; compare first and latest ("then vs now").
6. Practice log: minutes per day (timer runs while the metronome page is open), streak, 5-week heatmap.

**Version 2**
- Practice plan suggestions ("you haven't touched C major scale in 6 days").
- Count-in bar, subdivisions (eighth notes).
- Export clips.

**Not doing:** pitch detection, automatic "clean" scoring, lessons, accounts.

## 6. Data
`localStorage` key `tempoLadder`:
```js
{
  instrument: "Guitar",
  pieces: [
    { id: "p1", name: "G–C–D chord changes", goal: 100,
      tempos: [ { date: "2026-10-04", bpm: 60 }, { date: "2026-12-05", bpm: 92 } ] }
  ],
  practice: { "2026-12-05": 25, "2026-12-04": 15 },   // minutes per day
  settings: { beatsPerBar: 4, lastBpm: 88 }
}
```
IndexedDB store `clips`: `{ id, pieceId, date, bpm, blob }`. Keep at most ~10 clips per piece (≈30 s each).

## 7. The metronome (the tricky part)
`setInterval` alone drifts and stutters. Use the standard **look-ahead scheduler**:
```js
// every 25 ms, schedule clicks that fall within the next 100 ms
function scheduler() {
  while (nextTime < ctx.currentTime + 0.1) {
    click(nextTime, beat === 0);          // accent on beat 1
    nextTime += 60 / bpm;
    beat = (beat + 1) % beatsPerBar;
  }
}
setInterval(scheduler, 25);

function click(time, accent) {
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.frequency.value = accent ? 1500 : 1000;
  gain.gain.setValueAtTime(1, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
  osc.connect(gain).connect(ctx.destination);
  osc.start(time); osc.stop(time + 0.05);
}
```
- Create/resume the `AudioContext` **after a tap** (browsers block sound until the user interacts).
- Light up the beat dots using the same scheduled times.
- **Tap tempo:** average the gaps of the last 4 taps → `60 / avgSeconds`.

## 8. Key calculations
| What | How |
|---|---|
| Best BPM | max of `tempos` |
| Since week 1 | best − first entry |
| % faster | `(best / first − 1) * 100` |
| Graph | x = date spread over width; y = `(bpm − min) / (goal − min)` |
| Streak | consecutive days with practice minutes > 0, back from today (or yesterday) |
| Heatmap levels | 0 · 1–10 · 11–20 · 21–30 · 30+ minutes |

## 9. File structure (app repo)
```
tempo-ladder/
├── index.html    ← views: pieces, metronome, log tempo, graph, clips, practice
├── style.css
├── app.js
├── metronome.js  ← Web Audio scheduler, tap tempo
├── pieces.js     ← pieces + tempo log
├── clips.js      ← MediaRecorder + IndexedDB
└── practice.js   ← minutes per day, streak, heatmap
```

## 10. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Metronome first (days 1–3)
- [ ] Web Audio click with the look-ahead scheduler; −/+; accent; beat dots.
- [ ] Test at 60 and 200 BPM against a phone metronome app.
- ✅ Done when it stays steady for 2 minutes.

### Part 2: Pieces + tempo log (days 4–5)
- [ ] Add pieces (name, goal); "I played it cleanly" → save BPM; new best message.
- ✅ Done when the list shows best/goal after refresh.

### Part 3: Graph (days 6–7)
- [ ] SVG chart with points, goal line, stats row.

### Part 4: Practice tracking (day 8)
- [ ] Timer while metronome runs; save minutes per day; streak; heatmap.

### Part 5: Recording (days 9–11)
- [ ] `getUserMedia({audio:true})` → MediaRecorder 30 s → save blob in IndexedDB.
- [ ] Clip list with `<audio>` playback; first vs latest view.
- ✅ Done when a clip still plays after refresh.

### Part 6: Tap tempo + polish (days 12–13)
- [ ] Tap tempo, 3/4, empty states, "clean" definition text.

### Part 7: Publish (day 14)
- [ ] GitHub Pages (HTTPS needed for the mic), README.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| Metronome timing drifts | Look-ahead scheduling on the audio clock (section 7) |
| iPhone silent switch / no sound | Show "turn up volume / silent mode off" hint if needed |
| Mic permission denied | Recording is optional; explain how to allow it |
| Storage fills with audio | 30 s limit, max 10 clips per piece, delete button |
| Users log fake BPMs | Personal tool; define "clean" clearly |

## 12. Demo idea
Start the metronome at 88 → "I played it cleanly" at 92 → NEW BEST → graph jumps → play week-1 clip, then today's clip.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
