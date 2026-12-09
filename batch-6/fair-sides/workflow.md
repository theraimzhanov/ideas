# ⚽ Fair Sides — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> G{Group exists?}
    G -- No --> Add[Add players + private skill]
    Add --> Here
    G -- Yes --> Here[1 · Who's here?]
    Here -- shake / button --> Teams[2 · Balanced teams 🔒]
    Teams -- shake again --> Teams
    Teams --> Show[3 · Show everyone]
    Show --> Timer[4 · Match timer]
    Timer -- end --> Vote[5 · Shout-outs × 3 categories]
    Vote --> Season[6 · Season]
```

## 2. Making teams (what the code does)
```mermaid
sequenceDiagram
    actor Org as Organiser
    participant UI as app.js
    participant S as split.js
    participant H as history
    Org->>UI: shake (10 ticked)
    UI->>S: split(players, skills)
    S->>S: sort by skill, snake A B B A A B B A A B → 15 : 14
    S->>S: try 1-for-1 swaps → no better (odd total, gap 1)
    S->>H: pairs together in the last 3 games?
    H-->>S: Dana + Emil (3 of 3)
    S->>S: swap Emil ↔ Farida (same level) → still 15 : 14
    S-->>UI: teams + "friends mixed" note
    UI-->>Org: 🟧 15 : 14 🟦 ✅ best possible
```

## 3. Split algorithm
```mermaid
flowchart LR
    A[players here] --> B[sort by skill ↓]
    B --> C[snake order<br>A B B A A B …]
    C --> D{gap > best possible?}
    D -- yes --> E[try every 1-for-1 swap,<br>keep the best] --> D
    D -- no --> F{same pair 3 games in a row?}
    F -- yes --> G[swap with same-skill player] --> H
    F -- no --> H[final teams]
```

## 4. One evening's states
```mermaid
stateDiagram-v2
    [*] --> Attendance
    Attendance --> Split: shake
    Split --> Split: shake again
    Split --> Showing
    Showing --> FirstHalf
    FirstHalf --> HalfTime
    HalfTime --> SecondHalf
    SecondHalf --> Voting: end match
    Voting --> Saved: 3 categories done
    Saved --> [*]
```

## 5. A group's first month (story)
1. **Week 1:** the organiser adds 12 friends with skill levels. The first game ends 4 : 3 instead of the usual 9 : 2 with captains picking.
2. **Week 2:** Jamila, who used to get picked last, wins 🎯 best pass for a through-ball. She comes to the next game early.
3. **Week 3:** the "friends mixed" swap splits up Dana and Emil, who always played together; the other players notice and are happy that new pairs form.
4. **Week 4:** season page: 12 of 12 players have a shout-out. Nobody has dropped out; Kemal and Lola only missed games because of exams.
