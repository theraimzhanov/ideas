# 🎮 Rejection XP — full plan

## 1. One-sentence pitch
**Rejection XP is a job-application tracker that turns the hunt into a game: every application, rejection and follow-up earns XP, and your big goal is to collect 100 "no's".**

## 2. Who it's for
A student or fresh graduate applying for internships and first jobs, who loses track of applications and feels crushed by silence and rejection.

## 3. Why it works (from the research)
- **81%** of applicants are rejected without talking to a human; **68%** of recent grads were ghosted after interviews. → rejection is normal, so the app treats it as *progress*, not failure.
- "Collect rejections" is a known coaching idea (aiming for a number of no's keeps you applying). The app makes it visible and counts it for you.
- "Ghosted" items close themselves after 21 days, so the board doesn't fill with false hope.
- Sources: [research.md → Career](../research.md#4-career--jobs)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `jobs.js`, `xp.js`, `stats.js`) |
| Saving | `localStorage` |
| Copy email | `navigator.clipboard.writeText()` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. Log an application: company, role, link, source, date (+10 XP).
2. Board with 4 filters: Applied · Interview · No · Ghosted (phone-friendly tabs instead of wide columns).
3. Change status: Interview invite (+50), Offer (+200), Rejected (+15), Follow-up sent (+5).
4. After a rejection: celebration, "no's" ring (x / 100), optional "what did you learn?" note.
5. **Ghost check:** applications with no update for 21 days get asked about: Mark ghosted (+5), Copy follow-up email (+5), Still waiting.
6. Levels every 150 XP with names (Rookie → Explorer → Brave applicant → Persistent → Unstoppable → Legend).
7. Progress: weekly application goal, funnel (applied → reply → interview → offer), top lessons.
8. Application detail: timeline of every step, notes, interview date.

**Version 2**
- Export to CSV (for a spreadsheet).
- Interview reminders as calendar file (`.ics`).
- Cover-letter notes per company.

**Not doing:** job search, scraping job sites, accounts.

## 6. XP rules
| Action | XP |
|---|---|
| Applied | +10 |
| Follow-up sent | +5 |
| Rejected | **+15** (bigger than applying, on purpose) |
| Ghosted (after 21 days) | +5 |
| Interview invite | +50 |
| Offer | +200 |
| Level | `Math.max(1, Math.floor(xp / 150))` → level 4 at 600 XP, level 5 at 750 |

XP is **calculated from the history**, not stored as one number. So if you undo a mistake, XP fixes itself.

## 7. Data (`localStorage` key `rejectionXP`)
```js
{
  jobs: [
    { id: "j7", company: "PixelPark", role: "Junior web developer", link: "", source: "job site",
      status: "interview" /* applied | interview | offer | rejected | ghosted */,
      events: [
        { type: "applied",   date: "2026-11-18" },
        { type: "followup",  date: "2026-11-28" },
        { type: "interview", date: "2026-12-02", when: "2026-12-08T14:00" }
      ],
      notes: "Small team, uses Vue.", lesson: "" }
  ],
  settings: { weeklyGoal: 5, ghostDays: 21, yourName: "" }
}
```

## 8. Key calculations
| What | How |
|---|---|
| Total XP | sum of `XP[event.type]` over all events of all jobs |
| No's | count of jobs with status `rejected` or `ghosted` |
| Ghost check list | status `applied`, last event older than `ghostDays` |
| "👻 in 2d" hint | `ghostDays - daysSince(lastEvent)` when ≤ 3 |
| Got a reply | jobs that ever had `interview`, `offer` or `rejected` |
| Lessons | split lesson notes into words, count known keywords (or show most repeated words) |

## 9. File structure (app repo)
```
rejection-xp/
├── index.html   ← views: board, add, rejection, ghost check, progress, detail
├── style.css
├── app.js       ← navigation + rendering
├── jobs.js      ← add / change status / events
├── xp.js        ← XP table, levels, level names
├── stats.js     ← funnel, weekly goal, lessons
└── email.js     ← follow-up email template
```

## 10. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Skeleton (days 1–2)
- [ ] Board, Progress, Settings tabs; filter tabs on the board.
- [ ] Fake job cards.
- ✅ Done when filters switch the list.

### Part 2: Add & save (days 3–4)
- [ ] Form with validation; first event `applied`.
- [ ] Save/load; coloured letter logo from the company's first letter.
- ✅ Done when jobs survive refresh.

### Part 3: Status changes + XP (days 5–7)
- [ ] Detail view with timeline + buttons for each next step.
- [ ] `xp.js`: totals, level, name, progress to next level.
- [ ] Rejection screen with ring + level-up banner.
- ✅ Done when XP and level change correctly.

### Part 4: Ghost check (days 8–9)
- [ ] Find jobs older than 21 days with no update; show the check screen on app open.
- [ ] Follow-up email template with company, role, date filled in; copy button.
- ✅ Done when a test job dated 25 days ago appears in the check.

### Part 5: Progress (days 10–11)
- [ ] Weekly goal bar, funnel, lessons.

### Part 6: Polish (days 12–13)
- [ ] Kind messages (randomly picked, never mocking).
- [ ] Empty state ("Apply to your first job, +10 XP").
- [ ] Undo last status change.

### Part 7: Publish (day 14)
- [ ] GitHub Pages, README with screenshots.

## 11. Risks & fixes
| Risk | Fix |
|---|---|
| Gamifying rejection feels like mocking | Tone review: messages praise courage, never joke about failure |
| People log fake applications for XP | It's personal; only you see it. Fine. |
| Ghost check too early for slow companies | `ghostDays` setting (14 / 21 / 30) |
| Lost data | v2 CSV export |

## 12. Demo idea
Log 3 applications → mark one rejected → +15 XP and LEVEL UP banner → show the ghost check copying a follow-up email.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
