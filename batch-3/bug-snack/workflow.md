# 💻 Bug Snack — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today's 5]
    Today -- Next snack --> Type{Snack type}
    Type -- 🐛 bug --> Bug[2 · Tap the bug]
    Type -- 🖨️ prints --> Prints[4 · What prints?]
    Bug -- Check --> R{Right?}
    Prints -- choose --> R
    R -- Yes --> Up[3 · Correct!<br/>box + 1]
    R -- No --> Down[Explanation<br/>back to Box 1]
    Up -- Run both --> Run[sandboxed run]
    Up --> More{5 done?}
    Down --> More
    More -- No --> Type
    More -- Yes --> Done[🔥 streak + 1]
    Today -- Boxes tab --> Boxes[5 · Leitner boxes]
    Today -- Topics tab --> Topics[6 · Topics]
```

## 2. Answer + Leitner update (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Snack screen
    participant L as leitner.js
    participant RN as runner.js (iframe sandbox)
    participant LS as localStorage
    You->>UI: tap line 3 → Check
    UI->>L: answer("loops-07", correct = true)
    L->>L: box 1 → 2, due = 6 Dec + 2 days
    L->>LS: cards["loops-07"] = {box: 2, due: 8 Dec}
    You->>UI: ▶ Run both
    UI->>RN: postMessage(buggy code), postMessage(fixed code)
    RN-->>UI: console.log → "NaN", "2" (timeout 1 s)
```

## 3. Choosing today's 5
```mermaid
flowchart LR
    C[(cards)] --> D[due today or earlier]
    D --> S[sort: lowest box first]
    S --> P[take up to 4]
    N[next new snack<br/>in current topic] --> M[today's 5]
    P --> M
    M --> SH[shuffle]
```

## 4. A user's first month (story)
1. **Week 1:** does 5 snacks on the bus every morning. Gets most variable snacks right; loops trip them up.
2. **Week 2:** the `<=` bug comes back twice before it sticks. Then they spot the same bug in their own homework!
3. **Week 3:** unlocks Functions. 12-day streak.
4. **Week 4:** 84 of 150 seen, 9 mastered. Restarts the online course they had quit, now finishing chapters.
