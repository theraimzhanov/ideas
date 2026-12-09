# 👀 Far Look — full plan

## 1. One-sentence pitch
**Far Look is a study timer that, every 20 minutes, gives your eyes a 20-second game ("find something far away that is green"), then saves the colour you found, so you end the day with a little palette of the far-away things you looked at instead of tired eyes.**

## 2. Who it's for
Students who spend hours on a laptop or phone (lectures, homework, gaming) and finish the day with dry, tired eyes. Especially people who know about screen breaks but never take them.

## 3. Why it works (from the research)
- **76%** of university students in a Riyadh study had digital eye-strain symptoms, but only **37%** knew the **20-20-20 rule**. In Oman, **59%** had eye strain and few took breaks. → The problem isn't knowledge, it's **doing it**.
- The rule: every **20 minutes**, look at something **20 feet (6 m) away** for **20 seconds**. → The app follows it exactly, and a "far" challenge makes you actually look far (a pop-up that only says "take a break" is easy to close).
- A game with a small reward (a colour for your palette) gives a reason to do it **now**, not later.
- Honest limits: the studies use questionnaires, so they show the problem is common, not exactly how much breaks help. The app doesn't promise to fix eyesight; it says "see an eye doctor if it hurts or gets worse".
- Sources: [research.md → Eyes & screens](../research.md#2-eyes--screens-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Timer | `setInterval` + saved start time (so it stays right if the tab sleeps) |
| Is the user studying? | Page Visibility API: the timer counts screen time in this tab; a "study session" button for other apps |
| Break card | CSS animation, a 20-second ring countdown in SVG |
| Logic | Plain JavaScript (`app.js`, `timer.js`, `challenges.js`, `palette.js`) |
| Saving | `localStorage` |
| Sound / notification | A soft sound with the Web Audio API; Notifications API when the tab is in the background |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Study session** timer (start / pause / stop) with "next far look in 2:48".
2. Every **20 minutes**: a break card with **one challenge** and a **20-second** countdown ring.
3. **60 challenges** in 4 kinds: colour ("find something far away that is green"), "something moving", "the farthest thing you can see", counting ("count the windows on the building across").
4. **Pick what you found**: 8 colour swatches + an optional word ("a tree on the hill").
5. **Today's palette**: a strip of the colours you found, with "5 of 6 far looks taken".
6. **Week**: far looks per day and an evening **"tired eyes" rating** (1–5).
7. "**No window?**" option: look down a corridor or at the farthest wall instead.

**Version 2**
- Use the camera to check you looked far (photo of the view → shows it in the palette).
- Blink reminder animation in the corner.
- A browser extension version that works in any tab.

**Not doing:** eye tests, medical claims, blocking the screen, guilt streaks.

## 6. Data
`challenges.js`:
```js
{ id: "c-green", kind: "colour", text: "Find something far away that is green", colour: "#22C55E", hint: "a tree, a sign, a roof" }
```
`localStorage` key `farLook`:
```js
{ every: 20, length: 20,                     // minutes between, seconds per look
  days: { "2026-12-09": {
      offered: 6,
      looks: [ { t: "15:20", c: "c-green", colour: "#22C55E", word: "tree on the hill" }, … ],  // taken
      eyes: 2 } } }                           // evening rating 1–5 (5 = very tired)
```

## 7. Logic
| What | How | Example |
|---|---|---|
| Next far look | `every − (screen minutes since last look)` | 20 − 17:12 = **2:48** |
| Paused tab | time only counts while the tab is visible or a session is on | lunch break doesn't count |
| Taken / skipped | taken if you finish the 20 s and pick a colour; "Later" = skipped | 5 taken, 1 skipped |
| Today | `looks.length` of `offered` | **5 of 6** |
| Challenge choice | random, but not the same kind twice in a row, and not a challenge used in the last 3 days | colour → moving → count |
| Eye trend | average evening rating, first week vs this week | 3.8 → 2.3 |

## 8. File structure (app repo)
```
far-look/
├── index.html      ← views: study, break, pick, palette, week, settings
├── style.css
├── app.js
├── timer.js        ← counting, visibility, "next far look" (pure functions → easy to test)
├── challenges.js   ← 60 challenges
├── palette.js      ← today's colours, week
└── sw.js           ← background notification
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Timer (days 1–3)
- [ ] Study session, 20-minute countdown that survives a sleeping tab, Page Visibility.
### Part 2: Break card (days 4–5)
- [ ] Slide-in card, challenge text, 20-second SVG ring, soft sound.
- ✅ Done when the ring runs 20 s and the card closes itself.
### Part 3: Pick + palette (days 6–7)
- [ ] 8 swatches, optional word, today's palette strip, "5 of 6".
### Part 4: Challenges + week (days 8–10)
- [ ] Write 60 challenges, no-repeat rule, week bars, evening eye rating, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Ignored when the tab is hidden | Notification + sound; the next card waits for you |
| No window nearby | "No window?" mode with indoor challenges (farthest door, end of a corridor) |
| Annoying in an exam or call | "Quiet for 1 hour" button; no card while a video is full-screen |
| Cheating (picking a colour without looking) | Fine: it's for you. The 20 s ring still keeps your eyes off the screen |
| Medical worries | Clear note: "eyes hurt or blurry vision for days? See an eye doctor." |

## 11. Demo idea
Start a session → skip to 20:00 → the card slides in: "Find something far away that is green 🌳" → look out of the window, the ring counts 20 s → tap green, type "tree on the hill" → the colour joins today's palette (5 of 6).

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
