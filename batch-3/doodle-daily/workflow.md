# 🎨 Doodle Daily — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{First time?}
    First -- Yes --> Hello[Hi! Any pencil, any paper.<br/>Day 1 starts now]
    Hello --> Today
    First -- No --> Today[1 · Today's prompt]
    Today -- Different prompt --> Today
    Today -- Rest day 😴 --> Rest[Rest day saved] --> Wall
    Today -- Start --> Timer[2 · Drawing timer]
    Timer -- time's up / done early --> Snap[3 · Snap it]
    Snap -- Retake --> Snap
    Snap -- Put on wall --> Wall[4 · My wall]
    Wall -- day 30, 60, 90… --> VS[5 · Then vs now]
    Today -- Progress tab --> Prog[6 · Progress]
```

## 2. Saving a drawing (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Snap screen
    participant P as photos.js
    participant IDB as IndexedDB
    participant LS as localStorage
    You->>UI: take photo
    UI->>P: file from camera
    P->>P: draw on canvas → square crop → 600 px
    P->>P: canvas.toBlob(jpeg, 0.8) ≈ 60 KB
    P->>IDB: put({id: d30, blob})
    UI->>LS: days.push({date: 6 Dec, prompt: mug, photo: d30, 10 min})
    UI->>You: wall with today outlined
```

## 3. Which prompt today?
```mermaid
flowchart LR
    D[day number] --> M{day % 30 = 0?}
    M -- yes --> Same[day-1 prompt again<br/>→ then vs now]
    M -- no --> R[random prompt]
    R --> N{used in last 20 days?}
    N -- yes --> R
    N -- no --> Show[show prompt]
```

## 4. A user's first month (story)
1. **Day 1 (Sat 7 Nov):** "Your mug". Draws a wobbly box with an ear. Almost gives up.
2. **Week 2:** cats and clouds are the most fun. Takes a rest day on a busy exam day, with no guilt.
3. **Week 3:** starts drawing on the bus with a cheap pocket sketchbook.
4. **Day 30 (Sun 6 Dec):** "Your mug (again!)". Side by side, the new mug has a real handle, a rounded bottom and steam. Saves the comparison image.
