# 🎤 Speak Ladder — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Lad[1 · The ladder]
    Lad -- tap current rung --> Prep[2 · Prep<br/>topic + nervous before]
    Prep -- prep timer --> Rec[3 · Recording]
    Rec -- time up / stop --> Ana[analyse: wpm, fillers, pauses]
    Ana --> Res[4 · Result + nervous after]
    Res -- Save --> Up{2 tries on this rung?}
    Up -- Yes --> Open2[next rung opens]
    Up -- No --> Lad
    Open2 --> Lad
    Lad -- rungs 9–12 --> Real[Real-world rung:<br/>timer only, then 'how did it go?']
    Real --> Res
    Lad -- 📈 --> Chart[5 · Nerves chart]
    Lad -- 💬 --> Topics[6 · Topics]
```

## 2. Recording and analysing (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Record screen
    participant MR as MediaRecorder
    participant SR as SpeechRecognition
    participant AN as AnalyserNode
    participant A as analyse.js
    participant DB as IndexedDB
    You->>UI: start (after prep)
    UI->>MR: start() (audio)
    UI->>SR: start() (continuous, interim results)
    UI->>AN: watch volume every 100 ms
    AN-->>UI: silence ≥ 2 s → pauses + 1
    SR-->>UI: words → live count
    UI->>MR: stop() at 1:00
    UI->>A: analyse(transcript, 60 s)
    A-->>UI: 138 wpm · like ×4 · you know ×2
    UI->>DB: save session + audio Blob
```

## 3. The ladder rule
```mermaid
flowchart LR
    R1[30 s · phone] --> R4[1 min · phone]
    R4 --> R6[1 min · no prep]
    R6 --> R8[2 min · phone]
    R8 --> R9[2 min · a friend]
    R9 --> R12[3 min · 2–3 people]
```
Each rung adds only **one** harder thing (longer, no notes, no prep, or a real listener).

## 4. A user's first month (story)
1. **Week 1:** records rungs 1–3 alone in their room. Hates their voice, then gets used to it.
2. **Week 2:** rung 5 opinions; notices "like" 4 times a minute and starts pausing instead.
3. **Week 3:** rung 9: tells a friend a 2-minute story without notes. Nervous 4 → 2.
4. **Week 4:** a class presentation. Still nervous, but practises it 3 times as "my own topic" first. It goes fine.
