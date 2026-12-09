# 💃 Mirror Steps — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Lib[1 · My videos]
    Lib -- load a video --> Tempo[Tap tempo + set count 1]
    Tempo --> Parts[2 · Cut into 8-counts]
    Lib -- open --> Parts
    Parts -- pick a part --> Prac[3 · Practise: mirrored, slow, looped]
    Prac -- got it --> Lad[4 · Speed ladder]
    Lad -- next speed --> Prac
    Lad -- all at 100% --> Parts
    Parts -- 2+ parts learned --> Chain[5 · Chain parts]
    Lib -- 📈 --> Log[6 · Practice log]
```

## 2. One loop (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant P as player.js
    participant A as Web Audio
    participant V as video
    You->>P: practise part 3 at 50%
    P->>V: playbackRate 0.5, scaleX(-1), seek 0:40
    loop every loop
        P->>A: 4 beeps, 1.0 s apart ("5, 6, 7, 8")
        A-->>P: done
        P->>V: play 0:40 → 0:44 (8 s real time)
        V-->>P: time ≥ 0:43.95 → seek 0:40
    end
    You->>P: ✅ got it at 50%
    P->>P: part 3 best = 0.5 → ladder → 75%
```

## 3. From taps to parts
```mermaid
flowchart LR
    T[8 taps, 0.5 s apart] --> B[BPM = 60 / 0.5 = 120]
    B --> E[8-count = 8 × 0.5 = 4 s]
    C[count 1 = 0:32] --> P[parts every 4 s]
    E --> P
    P --> L[P1 0:32 … P6 0:52–0:56]
```

## 4. A part's states
```mermaid
stateDiagram-v2
    [*] --> New
    New --> At50: practise
    At50 --> At75: got it
    At75 --> At100: got it
    At100 --> Learned: got it
    At75 --> At50: too fast
    Learned --> InChain
    InChain --> [*]
```

## 5. A student's first month (story)
1. **Week 1:** films the last 2 minutes of their hip-hop class (with the teacher's OK). At home, normal speed is impossible; at 50% mirrored, parts 1 and 2 click in one evening.
2. **Week 2:** learns part 4, gets stuck on part 3's spin. Loops only counts 5–8 for 10 minutes. The mood check says 3 → 4 most days.
3. **Week 3:** shows up to class knowing the first 16 counts; the teacher moves them to the front row.
4. **Week 4:** a friend sends a folk-dance video for a school event; they cut it into 4 parts and learn all of them in 3 sessions.
