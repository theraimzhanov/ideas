# 🎮 Rejection XP — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Ghost{Any application<br/>21+ days without update?}
    Ghost -- Yes --> Check[4 · Ghost check]
    Ghost -- No --> Board[1 · Job board]
    Check -- Mark ghosted / Copy email / Still waiting --> Board
    Board -- "+" --> Add[2 · Log application]
    Add -- Save +10 --> Board
    Board -- tap job --> Detail[6 · Application detail]
    Detail -- They said no --> No[3 · Logged a no +15]
    Detail -- Interview invite --> Detail
    Detail -- Got an offer --> Offer[🎉 Offer screen +200]
    No -- Next application --> Add
    Offer --> Board
    Board -- Progress tab --> Progress[5 · Progress]
```

## 2. Life of one application
```mermaid
stateDiagram-v2
    [*] --> Applied: +10
    Applied --> Applied: follow-up +5
    Applied --> Interview: invite +50
    Applied --> Rejected: +15
    Applied --> Ghosted: 21 days silence +5
    Interview --> Offer: +200
    Interview --> Rejected: +15
    Interview --> Ghosted: silence after interview +5
    Ghosted --> Interview: they replied late!
    Rejected --> [*]: counts toward 100 no's
    Ghosted --> [*]: counts toward 100 no's
    Offer --> [*]
```

## 3. Logging a rejection (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant J as jobs.js
    participant X as xp.js
    participant LS as localStorage
    You->>UI: "They said no"
    UI->>X: levelBefore = level(totalXP())
    UI->>J: addEvent(job, "rejected")
    J->>LS: save
    UI->>X: total = totalXP(); levelAfter = level(total)
    X-->>UI: +15, total, no's count
    UI->>You: +15 XP, ring 14/100
    alt levelAfter > levelBefore
        UI->>You: LEVEL UP banner
    end
```

## 4. Data flow
```mermaid
flowchart LR
    A[Add / status change] --> DB[(localStorage<br/>rejectionXP.jobs + events)]
    DB --> X[xp.js<br/>XP, level, no's]
    DB --> S[stats.js<br/>funnel, weekly goal, lessons]
    DB --> G[ghost finder<br/>21+ days]
    X --> B[Board header]
    S --> P[Progress]
    G --> C[Ghost check]
```

## 5. A user's first two weeks (story)
1. Day 1: logs 5 applications from last week → 50 XP, Level 1 "Rookie".
2. Day 4: first rejection email. Opens the app → "+15 XP. That took courage." Writes lesson "needs React".
3. Day 9: interview invite from PixelPark → +50 XP (115 XP total).
4. Day 22: app opens with Ghost check for 2 silent companies → copies follow-up email for one, marks the other ghosted.
5. Day 14 of the next month: 27 applications, 14 no's, Level 4 "Persistent". Still applying, which is the real win.
