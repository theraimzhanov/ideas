# 🤝 Help Hour — full plan

## 1. One-sentence pitch
**Help Hour is a deck of 40 one-hour, one-time good deeds you can do this week with no sign-up: pick one, plan it for Saturday, do it, add a photo, and your hours log turns into a one-page certificate for your CV.**

## 2. Who it's for
Students who'd like to help but don't know where to start, can't promise a weekly shift, and don't want to fill in forms for an organisation. Also students who need volunteering hours for a scholarship or CV.

## 3. Why it works (from the research)
- **44%** of young people in England volunteered last year. Among those who didn't, **26% didn't know what's available or how to get involved** and **30% were too busy**. → Every deed is concrete, has steps, and takes about one hour.
- For adults, the biggest barrier is **not wanting an ongoing commitment**. → Everything is one-time; no "join for a year".
- Sources: [research.md → Volunteering](../research.md#3-volunteering-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Deed deck | `deeds.json` (40 deeds, written by you, easy to translate) |
| Logic | Plain JavaScript (`app.js`, `deck.js`, `log.js`) |
| Saving | `localStorage` for the log, IndexedDB for photos (resized to 800 px) |
| Certificate | a print-styled page (`@media print`) → "Save as PDF" in the browser |
| Reminder | one notification 1 hour before a planned deed (service worker) |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Deck of 40 deeds** with 3 filters: alone / with friends · at home / outside · free / costs a little.
2. **Deed card**: what you need, 4–5 steps, about how long, and one safety note where needed.
3. **Plan it**: pick a day and time this week; one reminder an hour before.
4. **Done**: minutes spent, an optional photo, one line ("2 bags of litter").
5. **My log**: deeds, hours, a month chart, deeds by type.
6. **Certificate**: one page with your name, dates, total hours and the list of deeds; print or save as PDF.
7. **Add your own deed** to the deck.

**Version 2**
- Share a deed with friends as a link ("join me Saturday 10:00").
- Local deck packs per city (a list of shelters, food banks).
- A teacher/club view to confirm hours.

**Not doing:** a map of organisations (needs constant updating), donations or payments, public leaderboards.

## 6. Data
`localStorage` key `helpHour`:
```js
{ name: "Aibek T.",
  plans: [ { deed: "cards-care-home", when: "2026-12-13T15:00" } ],
  log: [ { deed: "litter-walk", date: "2026-12-05", mins: 70, note: "2 bags with Nurai", photo: "idb:42" }, … ],
  custom: [ { id: "my-1", title: "Shovel snow for the old lady at No. 7", tags: ["alone","outside","free"], steps: [...] } ] }
```
`deeds.json`: `{ id, title, emoji, tags: ["friends","outside","free"], mins: 60, need: [...], steps: [...], safety }`

## 7. Logic
| What | How | Example |
|---|---|---|
| Filter | deed has every chosen tag | with friends + outside + free → **9 of 40** |
| Total time | sum of `mins` in the log | 110+60+90+45+60+120+75+60+70 = **690 min = 11 h 30 min** |
| Month chart | sum per month | Sep 260 · Oct 105 · Nov 255 · Dec 70 min |
| Deeds by type | count by main tag | outside 5 · at home 3 · with people 1 |
| Reminder | 1 h before `when`, only once | Sun 13 Dec 14:00 for the 15:00 plan |
| Certificate | name + date range + totals + list | "9 deeds · 11 h 30 min · 5 Sep – 5 Dec 2026" |

## 8. File structure (app repo)
```
help-hour/
├── index.html   ← views: deck, deed, plan, done, log, certificate
├── style.css    ← includes @media print for the certificate
├── app.js
├── deeds.json   ← 40 deeds
├── deck.js      ← filters (pure functions → easy to test)
├── log.js       ← totals, months, by type
├── photos.js    ← IndexedDB + resize
└── sw.js        ← reminder + offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Write the deck (days 1–2)
- [ ] 40 deeds in `deeds.json` with tags, steps and safety notes. This is the real content work.
### Part 2: Deck + card (days 3–4)
- [ ] Filters, card list, deed detail. Test: friends + outside + free → 9.
### Part 3: Plan + done + log (days 5–7)
- [ ] Plan with reminder, done form with photo, log with totals. Test: the 9 example deeds → 11 h 30 min.
### Part 4: Certificate (days 8–9)
- [ ] Print page; check it fits one A4 page; GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| A deed could be unsafe (strangers, roads, sharp litter) | Safety line on each card (gloves, go with a friend, daylight); no deeds that mean entering strangers' homes alone |
| Fake hours on a certificate | It says "self-reported"; v2 adds a club/teacher check |
| Deeds feel too small to matter | Each card says what changes ("a cleaner street for ~200 neighbours") without big claims |
| Deck gets boring | "Add your own deed"; a new deed suggested each week |
| Photos of people | The done screen asks "no faces without permission" |

## 11. Demo idea
Filter "with friends + outside + free" → 9 deeds → open "Litter walk" → plan Saturday 10:00 → show the done screen with a before/after photo and 70 min → the log jumps to 11 h 30 min → tap "Certificate" → a clean one-page PDF ready for a CV.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
