# ⌨️ Type to Learn — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> KB{Keyboard found?}
    KB -- No (phone) --> Msg[Please use a laptop keyboard]
    KB -- Yes --> Notes[1 · My notes]
    Notes -- Paste new --> Paste[2 · Paste + split]
    Paste -- Save --> Notes
    Notes -- ▶ a note --> Type[3 · Typing lesson]
    Type -- last sentence --> Res[4 · Lesson done]
    Res -- Next lesson --> Type
    Res -- Gap mode --> Gap[5 · Fill the gap]
    Notes -- 🕳️ --> Gap
    Notes -- 📈 --> Prog[6 · Progress]
```

## 2. One key press (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant L as lesson.js
    participant S as stats.js
    participant UI as screen
    You->>L: keydown "i"
    L->>L: expected = text[pos] = "i"
    alt right key
        L->>UI: letter green, pos + 1, highlight next key "f" (left index)
    else wrong key
        L->>S: missed["i"] + 1
        L->>UI: letter red (stays until fixed)
    end
    L->>S: keys + 1
    S-->>UI: live WPM = (correct / 5) / minutes
```

## 3. Notes → lessons → gaps
```mermaid
flowchart LR
    P[pasted text] --> C[clean: bullets, quotes, dashes]
    C --> S[split into sentences: 18]
    S --> G[group to ~400 chars → 4 lessons]
    S --> W[gap words: bold, long, numbers]
    W --> GM[gap mode]
```

## 4. A user's first month (story)
1. **Week 1:** 18 WPM with two fingers. Uses the finger colours and feels slow, but keeps going 10 minutes a day with biology notes.
2. **Week 2:** stops looking at the keyboard for the home row. 24 WPM.
3. **Week 3:** types the Silk Road notes before a history quiz; gap mode shows they forgot 3 dates.
4. **Week 4:** 31 WPM. An online exam essay takes less time, so there's time left to check it.
