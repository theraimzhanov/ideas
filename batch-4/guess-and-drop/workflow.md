# 🍎 Guess & Drop — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today's 3 cards]
    Today -- Start --> Pred[2 · Predict + confidence]
    Pred -- Lock --> Watch[3 · Watch simulation]
    Watch -- replay / slow --> Watch
    Watch -- end --> Ex[4 · Explain]
    Ex --> CW{Sure and wrong?}
    CW -- Yes --> Sur[(add to Surprised me)]
    CW -- No --> Next
    Sur --> Next{More cards today?}
    Next -- Yes --> Pred
    Next -- No --> Done[🔥 streak + 1]
    Today -- 📊 --> Chart[5 · My guessing]
    Today -- 😮 --> Col[6 · Surprised me]
    Col -- ▶ --> Watch
```

## 2. Running the drop simulation (what the code does)
```mermaid
sequenceDiagram
    participant UI as Watch screen
    participant S as sims.js (drop)
    participant C as canvas
    UI->>S: start({h: 2, objects: [bowling, tennis]}, speed = 0.25)
    loop every frame (requestAnimationFrame)
        S->>S: t = (now − start) × speed / 1000
        S->>S: fallen = ½ × 9.8 × t² (same for both!)
        S->>C: draw both balls at y = 2 − fallen
        S->>C: stopwatch = t
    end
    S->>S: stop when fallen ≥ 2 m (t = 0.64 s)
    S-->>UI: done → show Explain
```

## 3. Saving an answer
```mermaid
flowchart LR
    A[pick + confidence] --> L[lock]
    L --> R{right?}
    R --> B[(answers list)]
    R -- wrong and conf ≥ 70 --> S[(surprised list)]
    B --> G[2×2 chart counts]
    S --> Re[repeat after 7 days]
```

## 4. A user's first month (story)
1. **Week 1:** gets the bowling-ball card wrong and is honestly shocked. Drops a ball and a shoe at home: one thud.
2. **Week 2:** the "puck on ice" card breaks the idea that things stop "by themselves" (it's friction).
3. **Week 3:** the 2×2 chart shows they're sure too often. Starts using 60% more.
4. **Week 4:** in a physics test, the falling-objects question is easy, and they can explain why.
