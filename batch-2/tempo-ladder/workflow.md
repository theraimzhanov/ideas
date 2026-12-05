# 🎸 Tempo Ladder — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Any{Any pieces?}
    Any -- No --> AddP[Add a piece<br/>name + goal BPM]
    AddP --> Pieces
    Any -- Yes --> Pieces[1 · My pieces]
    Pieces -- tap piece --> Metro[2 · Metronome]
    Metro -- I played it cleanly --> Log[3 · Log clean tempo]
    Log -- Save --> Graph[4 · Speed graph]
    Log -- Record clip --> Rec[Record 30 s]
    Rec --> Clips[5 · Then vs now]
    Graph --> Pieces
    Pieces -- tap piece › graph --> Graph
    Pieces -- tap piece › clips --> Clips
    Pieces -- Practice tab --> Practice[6 · Practice log]
```

## 2. Metronome timing (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Metronome screen
    participant S as scheduler (every 25 ms)
    participant A as AudioContext (audio clock)
    You->>UI: tap ▶ (unlocks audio)
    UI->>A: create / resume
    loop every 25 ms
        S->>A: any beat due in the next 100 ms?
        S->>A: schedule click at exact time (accent on beat 1)
        S->>UI: flash dot at that time
    end
    You->>UI: tap ⏸
    UI->>S: stop, save practice minutes
```

## 3. Recording a clip
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant M as MediaRecorder
    participant DB as IndexedDB
    You->>UI: 🎙️ Record
    UI->>You: allow microphone? (first time)
    UI->>M: start (auto-stop after 30 s)
    M-->>UI: audio Blob
    UI->>DB: put({pieceId, date, bpm, blob})
    UI->>You: clip added to "then vs now"
```

## 4. Data flow
```mermaid
flowchart LR
    M[Metronome session] --> PR[(practice minutes per day)]
    C[Clean tempo] --> T[(pieces + tempos<br/>localStorage)]
    R[Recording] --> DB[(clips<br/>IndexedDB)]
    T --> L[Pieces list: best / goal]
    T --> G[Speed graph]
    DB --> V[Then vs now]
    PR --> P[Streak + heatmap]
```

## 5. A user's first two months (story)
1. Week 1: adds "G–C–D chord changes", goal 100. Can only do 60 BPM cleanly. Records a shaky clip.
2. Weeks 2–4: 15 minutes most days; the graph climbs 64 → 70 → 72. Small, but visible.
3. Week 6: stuck at 80, almost quits, then plays week-1 vs now and hears the difference. Keeps going.
4. Week 9: 92 BPM. NEW BEST. Starts a new piece: "My favourite riff".
