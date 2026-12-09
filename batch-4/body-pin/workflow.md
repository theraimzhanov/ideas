# 🫀 Body Pin — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today]
    Today -- Start --> Drop[2 · Drop part n]
    Drop -- let go --> Rev{Inside the zone?}
    Rev -- Yes --> Perfect[100 points 🎯]
    Rev -- No --> Side{Wrong side?}
    Side -- Yes --> Wrong[3 · Reveal + wrong-side tip]
    Side -- No --> Close[4 · Reveal + distance]
    Perfect --> More{n < 5?}
    Wrong --> More
    Close --> More
    More -- Yes --> Drop
    More -- No --> Sum[5 · Round summary]
    Today -- 🧍 --> Map[6 · My body map]
    Sum --> Unlock{Average ≥ 70?}
    Unlock -- Yes --> Next[next level unlocked]
```

## 2. Letting go of the chip (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Drop screen
    participant D as drag.js
    participant S as score.js
    participant LS as localStorage
    You->>UI: release finger at screen (212, 301)
    UI->>D: toSvg(212, 301) with getScreenCTM().inverse()
    D-->>UI: SVG (108, 125)
    UI->>S: score("liver", 108, 125)
    S->>S: 22 px / 2 = 11 cm → 0 points
    S->>S: mirror (92, 125) is 3 cm from the liver → wrong side
    S-->>UI: {cm: 11, pts: 0, wrongSide: true}
    UI->>LS: save in today's round
    UI-->>You: glow + line + "Wrong side!"
```

## 3. Choosing today's 5
```mermaid
flowchart LR
    P[(12 parts in level)] --> W[weakest average first]
    Y[yesterday's misses] --> W
    W --> T[take 3]
    N[never tried] --> F[fill to 5]
    T --> F --> Today[today's 5]
```

## 4. A user's first month (story)
1. **Day 1:** puts the liver on the wrong side and the kidneys at the front. Laughs, and is surprised.
2. **Week 2:** the body map is mostly green; the liver finally turns yellow.
3. **Week 3:** unlocks Bones. The femur and the collarbone are easy; the small hand bones are not.
4. **Week 4:** in biology class, can point to where the pancreas is without looking at the book.
