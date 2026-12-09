# ✍️ Sprint Page — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Home[1 · Today]
    Home -- Start a sprint --> Setup[2 · Set up]
    Setup -- Start --> Sprint[3 · Sprinting]
    Sprint -- autosave every 5 s --> Store[(localStorage)]
    Sprint -- time up --> Done[4 · Done!]
    Done -- tap a sentence --> Best[(best sentence)]
    Done -- Save --> Home
    Done -- .txt --> File[(download)]
    Home -- 📅 --> Month[5 · Month heatmap]
    Home -- ⭐ --> Lines[6 · Best sentences]
    Sprint -- page closed by accident --> Resume[open again → continue the sprint]
```

## 2. No-backspace mode (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant TA as textarea
    participant S as sprint.js
    You->>TA: press Backspace (laptop)
    TA->>S: keydown (key = "Backspace")
    S->>TA: preventDefault() + small shake
    You->>TA: press ⌫ (phone keyboard)
    TA->>S: beforeinput (inputType = "deleteContentBackward")
    S->>TA: preventDefault()
    You->>TA: type "the old man"
    TA->>S: input → count words (130)
```

## 3. From words to the heatmap
```mermaid
flowchart LR
    T[sprint text] --> W[count words: 342]
    W --> D[(days 2026-12-09 = 342)]
    D --> L{level}
    L -- 0 --> E[empty]
    L -- 1–149 --> L1[light]
    L -- 150–299 --> L2[medium]
    L -- 300+ --> L3[dark]
    D --> ST[streak: days in a row]
```

## 4. A user's first month (story)
1. **Week 1:** 5-minute sprints, 120 words each. No-backspace feels scary, then freeing.
2. **Week 2:** 10-minute sprints with "describe" prompts; the heatmap starts to look like a pattern.
3. **Week 3:** uses "essay opener" prompts to start a history essay: the first draft is done in 3 sprints.
4. **Week 4:** 2,500+ words in the month. The best-sentence page becomes a small collection they're proud of.
