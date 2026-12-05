# 🦜 Parrot Practice — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{First time?}
    First -- Yes --> Setup[Pick languages<br/>+ privacy note]
    Setup --> Home
    First -- No --> Home[1 · Today]
    Home -- tap pack --> Speak[2 · Say it]
    Speak --> Support{Speech recognition<br/>available + mic allowed?}
    Support -- No --> Type[5 · Type mode]
    Support -- Yes --> Rec[Listening…]
    Rec --> Result[3 · Word check]
    Type --> Result
    Result -- not all green --> Speak
    Result -- all green --> Perfect[4 · Nailed it!]
    Perfect -- Next phrase --> Speak
    Home -- Progress tab --> Progress[6 · Progress]
    Progress -- tap missed word --> Speak
```

## 2. One try (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant SR as SpeechRecognition (browser)
    participant C as compare.js
    participant LS as localStorage
    You->>UI: tap 🎤
    UI->>SR: start() (lang = en-US, 3 alternatives)
    You->>SR: "could I have a coffee with milk please"
    SR-->>UI: alternatives: ["could I half a coffee we milk please", …]
    UI->>C: compare(target, each alternative)
    C->>C: normalise → split → LCS align
    C-->>UI: best: 6/8, missed [have, with]
    UI->>LS: tries++, missed words++, best score
    UI->>You: green/red words + tip
```

## 3. Data flow
```mermaid
flowchart LR
    P[packs.js phrases] --> S[Say it screen]
    S --> SR[Speech recognition / typed text]
    SR --> C[compare.js]
    C --> R[Word check]
    C --> DB[(localStorage<br/>phrase progress, missed words, days)]
    DB --> H[Today: goal + streak]
    DB --> G[Progress: mastered, missed words]
```

## 4. A user's first week (story)
1. Day 1: picks English (helper: Russian). Reads the privacy note. Tries "Could I have a coffee…": 6/8. Three tries later: 8/8. 🦜
2. Day 2: does 5 Café phrases on the bus home, whispering. Streak 2.
3. Day 4: Progress shows "with ×9, three ×6". Taps "with" and practises 3 phrases with *th*.
4. Day 7: orders coffee in English at a café for real. 63 sentences spoken this week.
