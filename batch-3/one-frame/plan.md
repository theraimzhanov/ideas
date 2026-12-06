# 📷 One Frame — full plan

## 1. One-sentence pitch
**One Frame gives you one photography challenge a day (leading lines, reflections, shadows…), a camera with live composition guides, and room for just one kept photo a day, which become a monthly collage. It's a photography course hidden in a daily game.**

## 2. Who it's for
A student with thousands of random phone photos who'd like to take *better* ones, and to notice more of the world around them, without buying a camera or posting for likes.

## 3. Why it works (from the research)
- Taking photos made people **enjoy experiences more** and **pay more attention** (9 studies, including eye-tracking in a museum).
- Taking a photo *on purpose* improved **visual memory** of the scene.
- **Posting** photos for others did *not* bring the same benefit. → The app is private, with no feed and no likes.
- **One photo a day** forces you to look and choose, instead of taking 40 random shots.
- Sources: [research.md → Photography](../research.md#8-photography-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (dark camera UI) |
| Logic | Plain JavaScript (`app.js`, `challenges.js`, `camera.js`, `frames.js`, `collage.js`) |
| Live camera | `navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })` in a `<video>` |
| Guides | an SVG/CSS layer on top of the video: thirds, centre cross, diagonal lines |
| Take the photo | draw the video frame on a `<canvas>` → `toBlob("image/jpeg", 0.85)`. Fallback: `<input type=file capture>` (photo without guides) |
| Saving | **IndexedDB** (resized to 1600 px, ~250 KB each) + `localStorage` for the list |
| Collage | `<canvas>` grid of the month → download PNG; print stylesheet for A4 |
| Hosting | GitHub Pages (HTTPS needed for the camera) |

## 5. Features
**Version 1 (must have)**
1. **Daily challenge** from 12 lessons in a fixed order that restarts on the 1st of each month: rule of thirds, only one colour, reflections, shadows, frame in a frame, leading lines, triangles, symmetry, low angle, negative space, patterns, close-up texture. Each has a short lesson, an illustration and one tip.
2. **Camera with guides**: off / thirds / centre / lines.
3. **Tries**: take as many as you want, but **keep only one** for today.
4. One-line note: "What made you stop here?"
5. **Month view**: kept frames by day, with today's and upcoming challenges.
6. **Collage** at the end of the month (missed days skipped) → save or print.
7. **Lessons**: how often you practised each idea.

**Version 2**
- "Same place, every week" mode (a time-lapse of seasons).
- Exposure tips (tap to focus/expose where supported).
- Export the month as a small PDF zine.

**Not doing:** filters, a social feed, AI scoring, cloud upload.

## 6. Data
```js
// localStorage key "oneFrame"
{
  frames: [
    { date: "2026-12-06", lesson: "lines", photoId: "f1206", tries: 3,
      note: "The path pulls you straight to the girl in the red coat." }
  ],
  settings: { guide: "thirds" }
}
// IndexedDB "photos": { id: "f1206", blob }
```
`challenges.js` holds the 12 lessons; the day's lesson is chosen by a fixed order, so everyone with the app gets the same challenge on the same day (good for doing it with friends).

## 7. Logic
| What | How | Example |
|---|---|---|
| Today's lesson | `LESSONS[(dayOfMonth − 1) % 12]` (fixed order, restarts each month) | 6 Dec → index 5 → leading lines; 7 Dec → triangles |
| Frame number | day of month / days in month | "Frame 6 of 31" |
| Keep only one | saving today replaces today's frame (with "are you sure?") | 3 tries, 1 kept |
| Collage size | 6 columns, `rows = ceil(n / 6)`, square tiles cropped from the centre | 28 frames → 6 × 5 grid (2 empty) |
| Lesson count | frames grouped by `lesson` | leading lines ×3 |

## 8. File structure (app repo)
```
one-frame/
├── index.html     ← views: challenge, camera, keep, month, collage, lessons
├── style.css
├── app.js
├── challenges.js  ← 12 lessons with text + SVG illustration
├── camera.js      ← getUserMedia, guides, capture
├── frames.js      ← IndexedDB, keep-one rule
└── collage.js     ← canvas grid + download
```

## 9. Build in parts (~2–2.5 weeks, ~1 h/day)
### Part 1: Lessons (days 1–3)
- [ ] 12 lessons with text and simple SVG pictures, today's challenge screen.
### Part 2: Camera (days 4–7)
- [ ] getUserMedia, back camera, guide overlay, capture to canvas; test on iPhone + Android.
- ✅ Done when a photo with the right size saves from the live camera.
### Part 3: Keep one + IndexedDB (days 8–9)
- [ ] Tries, keep/replace, note.
### Part 4: Month view (days 10–11)
- [ ] Calendar of thumbnails, upcoming challenges.
### Part 5: Collage + lessons (days 12–14)
- [ ] Canvas collage, download/print, lesson stats.
### Part 6: Polish (days 15–16)
- [ ] File-input fallback, permission-denied screen, GitHub Pages, README with your own collage.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Browser camera quality is lower than the phone's camera app | Request the highest resolution; fallback "use your camera app" via file input |
| Camera permission denied | A clear screen explaining why, plus the file-input fallback |
| iPhone quirks (`playsinline`, autoplay) | `<video playsinline muted autoplay>`; test early (Part 2) |
| Storage | Resize to 1600 px; a year ≈ 90 MB in IndexedDB; collage export as backup |
| Privacy (photos of people) | Private by design; a tip about asking before photographing people |

## 11. Demo idea
Open today's challenge "Leading lines" → camera with yellow guide lines → snap a hallway or stairs → keep it → show last month's collage.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
