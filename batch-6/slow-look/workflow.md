# 🏛️ Slow Look — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Start[1 · Start a look]
    Start -- photo --> Q[Quest: 6 tasks]
    Start -- no photo mode --> Q
    Q --> Find[2 · Find: pins on the photo]
    Q --> Think[3 · Think: pick / short answer]
    Q --> Img[4 · Imagine: one line]
    Find --> Next{6 done?}
    Think --> Next
    Img --> Next
    Next -- no --> Q
    Next -- yes --> Sum[5 · Your look]
    Sum -- stamp --> Pass[6 · Passport]
    Pass -- next work --> Start
```

## 2. One task (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant Q as quest.js
    participant UI as app.js
    participant P as pins.js
    Q->>UI: task 1 "Find 3 hands" (find, 30 s)
    UI->>You: show task 3 s, then dim to the ring
    You->>UI: tap photo ×3
    UI->>P: toPercent(x, y, width, height)
    P-->>UI: (0.20, 0.72) (0.30, 0.72) (0.84, 0.72)
    UI->>Q: answer saved
    Q->>Q: ring hits 0 or 3 pins → next task
    Q-->>UI: task 2 "Where does the light come from?"
```

## 3. Picking the 6 tasks
```mermaid
flowchart LR
    T[30 tasks] --> F[10 find] & K[10 think] & I[10 imagine]
    F --> P1[pick 2]
    K --> P2[pick 2]
    I --> P3[pick 2]
    P1 & P2 & P3 --> X{used in the last look?}
    X -- yes --> R[re-pick]
    X -- no --> O[order: find, find, think, think, think/imagine…]
```

## 4. A quest's states
```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Showing: start
    Showing --> Looking: after 3 s (screen dims)
    Looking --> Answering: tap
    Looking --> Looking: +30 s
    Answering --> Showing: next task
    Looking --> Showing: time up / skip
    Answering --> Summary: task 6 done
    Summary --> Stamped
    Stamped --> [*]
```

## 5. A student's first month (story)
1. **School trip (20 Oct):** usually done with the gallery in 15 minutes. Tries Slow Look on 2 works; the second takes 4:30 because they keep tapping "+30 s". It's the only part of the trip they remember.
2. **History Museum (14 Nov):** uses it on a vase and an embroidery for a class essay; the pins and answers become the essay's first paragraph.
3. **Free museum day (9 Dec):** goes with a friend, does 3 looks, and compares new titles over coffee.
4. **After a month:** 7 stamps, 22:30 of looking. "I don't know more facts, but I actually *saw* the paintings."
