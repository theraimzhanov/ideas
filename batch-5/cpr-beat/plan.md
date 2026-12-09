# 🩹 CPR Beat — full plan

## 1. One-sentence pitch
**CPR Beat is a 3-minute refresher you do every few months: picture cards for the steps of hands-only CPR, a rhythm game where you tap (or press a cushion) at 100–120 beats a minute while the app shows if you're too slow or too fast, and short "what would you do?" scenarios. It always says it is practice, not a course.**

## 2. Who it's for
Students who did a first-aid lesson once (or never), and anyone who wants to feel ready to help if someone collapses at the bus stop, in the gym or at home.

## 3. Why it works (from the research)
- In 30,000+ cardiac arrests in Sweden, **10.5%** survived 30 days when a bystander started CPR before the ambulance, against **4%** without; early CPR **more than doubled** the odds.
- Across high- and middle-income countries only about **40%** of people are trained in CPR, and skills fade without practice.
- In Denmark, mass first-aid training went with more bystander CPR and better survival.
- → Two things decide good chest compressions that a phone can practise: the **steps** (what to do first) and the **speed**: **100–120 compressions a minute**. Rhythm is exactly what games are good at training.
- Honest limits: a phone can't check **depth** (5–6 cm in adults) or hand position, and it can't replace a real course with a manikin. The app pushes you to **book a real course** and tells you to **follow the emergency operator's instructions**.
- Sources: [research.md → First aid](../research.md#6-first-aid-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Beat | Web Audio API: a click on every beat (no music files, so no copyright problem) |
| Tap timing | `pointerdown` timestamps → speed in beats per minute |
| Cushion mode | phone on a cushion: the motion sensor (`devicemotion`) counts presses (v1.5, Android first) |
| Logic | Plain JavaScript (`app.js`, `steps.js`, `rhythm.js`, `quiz.js`) |
| Content | Steps text checked against the European Resuscitation Council / American Heart Association public guidance |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Steps** as 4 picture cards: ① check: shout, tap, look for **normal breathing** · ② **call** the emergency number on speaker, send someone for an **AED** · ③ **push** hard and fast in the **centre of the chest** · ④ **don't stop** until help takes over or the AED tells you to.
2. **Rhythm game** (2-minute round): a beat at 110 per minute fades out after 20 s; you keep tapping. Live speed meter with a green zone **100–120**.
3. **Result**: average speed, % of taps in the zone, pauses longer than 2 s, "too slow at the start / too fast at the end".
4. **Scenarios**: 12 short "what would you do?" questions with an explanation.
5. **Emergency number** setting (e.g. 112, 911, 103) shown on every screen.
6. **Reminder every 3 months** and a "find a real course" link.

**Version 2**
- Cushion mode with the motion sensor.
- AED quiz (where are AEDs in your school?).
- Choking and recovery-position cards.

**Not doing:** being used *during* a real emergency instead of calling, depth or hand-position claims, medical diagnosis, child/baby CPR (different technique; points to a course).

## 6. Data
`localStorage` key `cprBeat`:
```js
{ emergency: "112",
  rounds: [ { date: "2026-12-09", seconds: 120, taps: 226, avg: 113, inZone: 0.86, pauses: 1,
              firstHalf: 104, secondHalf: 122 } ],
  quiz: { "2026-12-09": [ { id: "q-busstop", ok: true }, … ] },
  lastPractice: "2026-12-09", remindAfterDays: 90 }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Live speed | `60 / mean of the last 4 gaps between taps (s)` | gaps 0.55 s → **109 / min** |
| Zone | 100–120 green · < 100 "faster" · > 120 "slower" | 126 → "a bit slower" |
| Average | taps / minutes | 226 / 2 = **113 / min** |
| In zone | taps whose live speed is 100–120 / all taps | 194 / 226 = **86%** |
| Pause | gap > 2 s | 1 pause (3 s) |
| Start vs end | average of first and second minute | 104 → 122 (speeding up) |
| Guide beat | on for the first 20 s, then off, so you learn to keep it yourself | 110 / min |
| Next practice | last + 90 days | 9 Mar 2027 |

## 8. File structure (app repo)
```
cpr-beat/
├── index.html   ← views: home, steps, rhythm, result, scenarios, settings
├── style.css
├── app.js
├── steps.js     ← 4 cards (text checked against official guidance)
├── rhythm.js    ← metronome, tap timing, zone (pure functions → easy to test)
├── quiz.js      ← 12 scenarios
└── sources.md   ← where each step comes from
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Steps (days 1–2)
- [ ] 4 cards with own drawings; text from official public guidance; emergency number setting.
### Part 2: Rhythm (days 3–6)
- [ ] Web Audio metronome, tap timestamps, live speed, green zone, 2-minute round.
- ✅ Done when tapping with a 110-bpm metronome shows ~110 and green.
### Part 3: Result + scenarios (days 7–9)
- [ ] Average, % in zone, pauses, start vs end; 12 scenarios.
### Part 4: Polish (day 10)
- [ ] 90-day reminder, course link, a first-aid trainer or nurse checks the text, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Someone uses the app instead of calling | First line on every screen: "Emergency? Call 112 now." The home screen has a big call button (`tel:` link) |
| Wrong medical content | Text copied from public guidance, sources listed, checked by a trainer before launch; date of the guideline shown |
| Tapping ≠ pushing a chest | Say so clearly; the game trains *speed and stamina of rhythm* only; link to a real course |
| Guidelines change | `sources.md` with the version; update yearly |
| Hurting a friend while practising | "Never practise on a person. Use a cushion or the screen." |

## 11. Demo idea
Open the app → swipe through the 4 step cards → start the rhythm game: the beat helps for 20 s, then stops → keep tapping; the needle stays green at 109–114 → result: "113 a minute, 86% in the zone, you sped up at the end" → scenario: "Your friend collapses and isn't breathing normally. First?" → "Call 112 on speaker and start pushing" ✓.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
