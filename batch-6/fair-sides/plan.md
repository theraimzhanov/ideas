# ⚽ Fair Sides — full plan

## 1. One-sentence pitch
**Fair Sides makes two equally strong teams for a pickup game in one shake of the phone, mixes friends up so the same pairs aren't always together, and after the game asks everyone to vote for "best pass", "best effort" and "funniest moment", never "most goals".**

## 2. Who it's for
Students who play football, basketball or volleyball with friends after class or at a dorm, where two captains pick teams and the same people always get picked last. Also student club organisers who run weekly games for 10–20 people.

## 3. Why it works (from the research)
- **10–40%** of young people drop out of organised sport, and over half of one football group had quit after 4 years. → Keeping people coming back is the real problem.
- The two top reasons for quitting were **"not having fun" (45%)** and **"I wasn't a good player" (31%)**. → Balanced teams make games close (more fun); shout-outs for effort and passes give weaker players something they can win.
- Dropout has **many causes**. → The app doesn't claim to fix everything; it fixes the two parts that are in the organiser's hands.
- Sources: [research.md → Team sports](../research.md#2-team-sports-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Shake to make teams | `DeviceMotionEvent` (iPhone needs one permission tap; a button works too) |
| Logic | Plain JavaScript (`app.js`, `split.js`, `votes.js`) |
| Saving | `localStorage` (the organiser's phone only, skill levels never leave it) |
| Sounds | Web Audio API: whistle at start and end |
| Hosting | GitHub Pages (works offline as a PWA, fields often have no signal) |

## 5. Features
**Version 1 (must have)**
1. **Group**: names + a private skill level 1–5 (🔒 only on the organiser's phone, never shown on team screens).
2. **Who's here?**: tick the players who came.
3. **Shake → two teams** with the closest possible total skill; friends who were together the last 3 games get swapped with someone of the same level.
4. **Team cards**: big orange / blue cards to show the group (names only).
5. **Match timer**: halves, whistle sound, optional score.
6. **Shout-out vote**: pass the phone; each player picks a name for "best pass", "best effort", "funniest moment". You can't vote for yourself.
7. **Season page**: shout-outs per person; a gentle hint if someone has none yet.

**Version 2**
- Odd numbers: a rotating sub with equal minutes.
- 3 or 4 teams for a small tournament.
- Skill levels that adjust slowly from close/one-sided results.

**Not doing:** goals or assists tables, player ratings visible to others, public leagues.

## 6. Data
`localStorage` key `fairSides`:
```js
{ players: [ { id: "aida", name: "Aida", skill: 5 }, … ],            // skill 1–5, private
  games: [ { date: "2026-12-09", here: ["aida","bek",…],
             teams: { orange: ["aida","dana","farida","hana","ilyas"], blue: ["bek","chyngyz","emil","galym","jamila"] },
             score: [4, 3],
             shouts: { pass: "jamila", effort: "galym", fun: "hana" } } ] }
```

## 7. Logic
| What | How | Example (10 players here) |
|---|---|---|
| Total skill | sum of skills | 5+4+4+3+3+3+2+2+2+1 = **29** |
| First split | sort by skill, "snake" order A B B A A B B A A B | A: Aida 5, Dana 3, Emil 3, Hana 2, Ilyas 2 = **15**; B: Bek 4, Chyngyz 4, Farida 3, Galym 2, Jamila 1 = **14** |
| Best possible | odd total → a difference of 1 is the best | 15 : 14 ✅ |
| Mix friends | a pair together in each of the last 3 games → swap one with a same-skill player on the other team | Dana + Emil were together 3 times → swap Emil ↔ Farida (both 3) |
| Final teams | still 15 : 14 | 🟧 Aida, Dana, Farida, Hana, Ilyas · 🟦 Bek, Chyngyz, Emil, Galym, Jamila |
| Shout-outs | most votes per category; a tie goes to whoever has fewer shout-outs this season | best pass: Jamila (4 of 10 votes) |
| Season | count shout-outs per player | 6 games × 3 = 18 shout-outs, 12 of 12 players got at least 1 |

## 8. File structure (app repo)
```
fair-sides/
├── index.html   ← views: group, here, teams, show, timer, vote, season
├── style.css
├── app.js
├── split.js     ← snake split, swap to balance, mix friends (pure functions → easy to test)
├── votes.js     ← pass-the-phone votes, tie-break, season counts
├── shake.js     ← DeviceMotion + permission button
└── sw.js        ← offline
```

## 9. Build in parts (~1.5 weeks, ~1 h/day)
### Part 1: Group + who's here (days 1–2)
- [ ] Add players with skill; tick attendance; skill hidden behind a 🔒 switch.
### Part 2: Splitting (days 3–5)
- [ ] `split.js`: snake split, then try all 1-for-1 swaps to get closer. Test: the 10-player example → 15 : 14.
- [ ] Friend mixing from the last 3 games. Test: Dana + Emil → swap Emil ↔ Farida.
### Part 3: Show + play (days 6–7)
- [ ] Big team cards, shake to re-roll, timer with whistle.
### Part 4: Votes + season (days 8–10)
- [ ] Pass-the-phone votes (no self-votes), season page, PWA, GitHub Pages.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Players feel judged by skill numbers | Skills only on the organiser's phone, never on any shared screen; the team screen shows only "Balanced ✅" |
| Skill levels are wrong | "Was it close?" after each game; one-sided games suggest checking levels |
| Shake doesn't work (iPhone permission, laptop) | Big "Make teams" button does the same |
| Votes become popularity contests | Categories are about passes, effort and fun; ties go to whoever has fewer shout-outs |
| Odd number of players | v1: the team with fewer players gets the higher total (e.g. 4 vs 5 → stronger 4) |

## 11. Demo idea
Line up 10 friends (or 10 name cards). Tick who's here → shake the phone → "🟧 15 : 14 🟦, the best possible" → show the big team cards → skip to the end → pass the phone: "best pass → Jamila" → the season page shows everyone has at least one shout-out.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
