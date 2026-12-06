# 📷 One Frame — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Ch[1 · Today's challenge]
    Ch -- Open camera --> Perm{Camera allowed?}
    Perm -- No --> FB[Explain + use phone camera<br/>file input fallback]
    Perm -- Yes --> Cam[2 · Camera + guides]
    Cam -- shutter --> Keep[3 · Keep one?]
    FB --> Keep
    Keep -- Try again --> Cam
    Keep -- Keep --> Month[4 · Month]
    Month -- last day of month --> Col[5 · Collage]
    Ch -- Lessons tab --> Les[6 · Lessons]
```

## 2. Taking a photo with guides (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Camera screen
    participant V as video + getUserMedia
    participant C as canvas
    participant IDB as IndexedDB
    You->>UI: Open camera
    UI->>V: getUserMedia({facingMode: environment})
    V-->>UI: live stream (+ SVG guide layer on top)
    You->>UI: shutter
    UI->>C: drawImage(video) at full size
    C->>C: resize to 1600 px → toBlob(jpeg)
    You->>UI: Keep as today's frame
    UI->>IDB: put({id: f1206, blob}) (replaces earlier pick)
    UI->>V: stop tracks (camera light off)
```

## 3. Data flow
```mermaid
flowchart LR
    L[challenges.js<br/>12 lessons] --> T["today = lessons[(dayOfMonth − 1) % 12]"]
    T --> Cam[camera + guides]
    Cam --> F[(frames + photos)]
    F --> M[month view]
    F --> CO[collage canvas]
    F --> LS[lesson counts]
```

## 4. A user's first month (story)
1. **Day 1 (rule of thirds):** realises they always put things in the middle.
2. **Week 1:** "only red things" makes them notice red doors, a scarf, a fire hydrant. Takes 3 tries, keeps 1.
3. **Week 3:** starts crouching for leading lines without thinking about it.
4. **End of November:** the collage of 28 frames becomes their phone wallpaper.
