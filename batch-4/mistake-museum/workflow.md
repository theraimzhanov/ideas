# 🖼️ Mistake Museum — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Gal[1 · My museum]
    Gal -- ➕ --> Add[2 · Add an exhibit]
    Add -- Hang it --> Gal
    Gal -- Restore today's 2 --> Due{Anything due?}
    Due -- No --> Rest[All restored for today 🎉]
    Due -- Yes --> Res[3 · Restore<br/>answer hidden]
    Res -- Show answer --> Ans{Got it?}
    Ans -- Got it, 3rd win --> Gold[4 · Gold frame!]
    Ans -- Got it --> Next[next check in 3 or 7 days]
    Ans -- Not yet --> Again[back to start<br/>check tomorrow]
    Gold --> Due
    Next --> Due
    Again --> Due
    Gal -- tap a frame --> Story[6 · Exhibit story]
    Gal -- 🚪 --> Rooms[5 · Rooms]
    Rooms -- tap a room --> Gal
```

## 2. Answering a restore (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Restore screen
    participant S as schedule.js
    participant DB as IndexedDB
    You->>UI: solve on paper, tap Show answer
    UI-->>You: x = −2
    You->>UI: Got it
    UI->>S: answer(ex-0019, ok = true, today = 9 Dec)
    S->>S: stage 2 → 3 → restored
    S->>DB: put {stage: 3, due: null, restored: "2026-12-09", tries + 1}
    DB-->>UI: saved
    UI-->>You: ✨ Gold frame! (16 of 23)
```

## 3. The schedule for one exhibit
```mermaid
stateDiagram-v2
    [*] --> Stage0: added (due +1 day)
    Stage0 --> Stage1: Got it (due +3 days)
    Stage1 --> Stage2: Got it (due +7 days)
    Stage2 --> Gold: Got it
    Stage0 --> Stage0: Not yet (due tomorrow)
    Stage1 --> Stage0: Not yet
    Stage2 --> Stage0: Not yet
    Gold --> [*]
```

## 4. A user's first month (story)
1. **Week 1:** after a quiz, adds 5 wrong answers. Restoring takes 5 minutes a day, on the bus.
2. **Week 2:** the Rooms screen shows "Sign errors: 4". They start writing the minus sign in a circle on tests.
3. **Week 3:** the first gold frames. Adding a mistake now feels like a collection, not a shame.
4. **Week 4:** before the test, restores all "Equations" exhibits. On the test, they catch a sign error before handing it in.
