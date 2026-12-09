# 🎙️ Two-Mic Pod — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Setup[1 · Pick a show + hosts]
    Setup -- both agree ✓ --> Check[2 · Mic check]
    Check -- start --> Rec[3 · On air]
    Rec -- next card --> Rec
    Rec -- pause/resume --> Rec
    Rec -- stop --> Trim[4 · Trim & chapters]
    Trim --> Export[5 · Cover & share]
    Export --> Eps[6 · Episodes]
    Eps -- new episode --> Setup
```

## 2. Recording with a jingle (what the code does)
```mermaid
sequenceDiagram
    actor H as Hosts
    participant R as rec.js
    participant J as jingle.js
    participant M as MediaRecorder
    participant DB as IndexedDB
    H->>R: Start recording
    R->>R: mic stream + jingle → one MediaStreamDestination
    R->>M: start(10 s chunks)
    R->>J: play 6 s jingle (into the mix)
    R->>R: chapter 0:00, card 1 at 0:06
    loop every card
        H->>R: Next card
        R->>R: chapter = current time
    end
    M-->>DB: save each 10 s chunk
    H->>R: Stop → end jingle → stop at 5:12
    R-->>H: Trim screen with 8 chapters
```

## 3. From raw recording to shareable files
```mermaid
flowchart LR
    Raw[raw 5:12 webm] --> Dec[decodeAudioData]
    Dec --> Wave[waveform on canvas]
    Wave --> Cut[keep 0:00–5:10]
    Cut --> Enc[re-encode with MediaRecorder]
    Enc --> File[audio ≈1.2 MB]
    Meta[title · #4 · 🦊🐼 · 5:10] --> Cover[canvas 1080² PNG]
    File & Cover --> Share[share sheet / download]
```

## 4. An episode's states
```mermaid
stateDiagram-v2
    [*] --> Setup
    Setup --> Checked: mic check ok
    Checked --> Recording
    Recording --> Paused: pause
    Paused --> Recording: resume
    Recording --> Recorded: stop
    Recorded --> Trimmed
    Trimmed --> Exported
    Exported --> [*]
```

## 5. Two friends' first month (story)
1. **Week 1:** after joking about it for months, they record "Rate my week" in the dorm kitchen. It's 4 minutes and they laugh at their own jingle.
2. **Week 2:** "Two truths & a lie" is the favourite; a classmate guesses the lie in the group chat and asks to be a guest.
3. **Week 3:** "Explain it in 60 s" turns into exam revision: they explain photosynthesis and the French Revolution.
4. **Week 4:** episode 4, 19:48 of their own show in total. The covers in a row look like a real podcast.
