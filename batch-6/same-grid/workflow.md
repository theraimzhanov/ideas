# 🧩 Same Grid — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today #42]
    Today -- play 5×5 / 10×10 --> Play[2 · Solving]
    Play -- all lines match --> Solved[3 · Solved!]
    Solved --> Share[4 · Share text]
    Today -- 📊 --> Stats[5 · Stats]
    Today -- 🗓️ --> Arch[6 · Archive]
    Arch -- old grid --> Play
```

## 2. Same puzzle on every phone, no server (what the code does)
```mermaid
sequenceDiagram
    participant P as Phone A / Phone B
    participant D as daily.js
    participant J as pictures.json
    participant C as clues.js
    P->>D: today = 2026-12-09 (local date)
    D->>D: number = days since 2026-10-29 + 1 = 42
    D->>J: shuffle(normal, seed 2026)[42 mod 365]
    J-->>D: "A house" (10 rows of . and #)
    D->>C: clues(picture)
    C-->>P: rows 2,4,6,8,10,8,2 2 2,8,3 3,3 3 · cols 1,7,8,5 3,…
    Note over P: both phones show identical clues
```

## 3. Build-time check (every picture must have one solution)
```mermaid
flowchart LR
    Pic[new picture] --> Cl[make clues]
    Cl --> S[line solver: repeat rows and columns]
    S --> Q{all 100 squares known?}
    Q -- yes, matches picture --> OK[add to pictures.json]
    Q -- no --> Rej[reject: needs guessing or has 2 answers]
```

## 4. A square's states (while playing)
```mermaid
stateDiagram-v2
    [*] --> Empty
    Empty --> Filled: tap (correct)
    Empty --> Mistake: tap (wrong) → +1 ❌
    Mistake --> Crossed: auto
    Empty --> Crossed: long-press / ✕ mode
    Crossed --> Empty: tap again
    Filled --> Empty: undo
```

## 5. A student's first month (story)
1. **Week 1:** a friend posts "🧩 Same Grid #12 · 6:40" in the class chat. They try it; the first 10×10 takes 9 minutes and 4 mistakes.
2. **Week 2:** learns the tricks ("10 = full row", "8 in 10 = the middle 6 are sure"). Times drop under 5 minutes.
3. **Week 3:** misses Friday (#30) for a trip. The streak resets, but there's no guilt pop-up; they play #30 from the archive on Sunday.
4. **Week 4:** streak 12, best 2:51. The morning puzzle replaces 5 minutes of scrolling on the bus.
