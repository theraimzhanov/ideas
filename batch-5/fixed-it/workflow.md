# 🔧 Fixed It! — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Wall[1 · Fixed wall]
    Wall -- + Fix something --> New[2 · What's broken?]
    New -- guide found --> Steps[3 · Guide steps]
    New -- no guide --> Own[My own steps]
    Own --> Steps
    Steps -- all ticked --> Done[4 · Fixed it! after photo]
    Done -- Put on wall --> Wall
    Wall -- tap a WIP tile --> Steps
    Wall -- 📘 --> Guides[5 · Guides]
    Guides --> Steps
    Done -- 📤 --> Share[6 · Share card]
```

## 2. Finishing a repair (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant P as photos.js
    participant R as repairs.js
    participant W as wall.js
    You->>R: tick step 5 of 5
    R-->>You: "Take the after photo"
    You->>P: photo → resize 600 px → IndexedDB "idb:7a"
    You->>R: new price €30, weight 0.5 kg (default for clothes)
    R->>R: done = 9 Dec, minutes = 18
    R->>W: totals: 7 · €178 · 7.33 kg
    W-->>You: hoodie tile flies onto the wall 📌
```

## 3. Guide match
```mermaid
flowchart LR
    T["what's wrong: 'zip stays open'"] --> K[keywords: zip]
    C[category: clothes] --> M{match a guide?}
    K --> M
    M -- yes --> G[Fix a zip slider]
    M -- no --> S[safety check list → my own steps]
```

## 4. A repair's life
```mermaid
stateDiagram-v2
    [*] --> Started: before photo
    Started --> InProgress: first step ticked
    InProgress --> Nudged: 7 days with no new tick
    Nudged --> InProgress
    InProgress --> Fixed: last step + after photo
    Fixed --> OnWall
    OnWall --> [*]
```

## 5. A user's first month (story)
1. **Week 1:** a wobbly desk chair. The 15-minute guide and an Allen key fix it; first tile on the wall, €25.
2. **Week 2:** sews a coat button and patches jeans. "€75 saved" feels real on a student budget.
3. **Week 3:** the hoodie zip sits at 3 of 5 steps for a week; the nudge reminds them, 2 steps later it's done.
4. **Week 4:** shares the hoodie card; a flatmate asks for help with a backpack strap. 7 fixes, €178, 7.3 kg.
