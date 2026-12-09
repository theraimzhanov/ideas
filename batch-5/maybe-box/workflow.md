# 📦 Maybe Box — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Due{Maybe timer up?}
    Due -- Yes --> Ask[5 · 30 days are up]
    Ask -- Keep --> Today
    Ask -- Let go --> Where
    Due -- No --> Today[1 · Today's one thing]
    Today -- photo --> Swipe[2 · Keep / Go / Maybe]
    Swipe -- Keep --> Done[saved ✓]
    Swipe -- Go --> Where[3 · Where does it go?]
    Swipe -- Maybe --> Box[4 · Maybe Box: 30-day timer]
    Where --> Done
    Today -- 📦 --> Box
    Today -- ✨ --> Prog[6 · Progress]
```

## 2. Choosing Go (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant P as photos.js
    participant T as things.js
    participant UI as screen
    You->>P: photo of the jacket
    P->>P: resize to 600 px → IndexedDB "idb:23"
    You->>UI: swipe left
    UI->>T: choose(23, "go")
    T-->>UI: ask where
    You->>UI: Donate
    UI->>T: where = "donate"
    T-->>UI: counts 9 / 11 / 3, donate bag 3
```

## 3. A Maybe thing's life
```mermaid
stateDiagram-v2
    [*] --> InBox: Maybe (put it in a real box)
    InBox --> Used: you opened the box to use it
    Used --> Kept
    InBox --> TimeUp: 30 days pass
    TimeUp --> Kept: "still need it"
    TimeUp --> LetGo: "let it go" → where?
    Kept --> [*]
    LetGo --> [*]
```

## 4. A user's first month (story)
1. **Week 1:** a drawer of cables and old clothes. 6 things decided, mostly Keep and Maybe: they're unsure.
2. **Week 2:** the first donate bag is full and dropped off on the way to class. Sells an old textbook for €15.
3. **Week 3:** 12 things decided. A friend gets a board game they never played.
4. **Week 4–5:** the first Maybe timer ends: the poster stayed in the box all month, so it goes. The before/after shelf photo is the best moment.
