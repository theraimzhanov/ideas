# 🎯 Map Darts — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today]
    Today -- Start --> Played{Already played today?}
    Played -- Yes --> Sum[4 · Round summary]
    Played -- No --> Throw[2 · Throw dart n]
    Throw -- Throw --> Rev[3 · Reveal]
    Rev -- n < 5 --> Throw
    Rev -- n = 5 --> Sum
    Sum -- Share --> Clip[(copy text)]
    Today -- 📦 --> Packs[5 · Packs]
    Packs -- pick a pack --> Throw
    Today -- 🗺️ --> Map[6 · My knowledge map]
    Today -- weakest region --> Packs
```

## 2. One dart (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Throw screen
    participant M as map.js (d3-geo)
    participant G as geo.js
    participant LS as localStorage
    You->>UI: tap at pixel (142, 176)
    UI->>M: projection.invert([142, 176])
    M-->>UI: lat −16.5, lon −68.15
    You->>UI: Throw
    UI->>G: haversine(guess, Lima)
    G-->>UI: 1,078 km → 461 points
    UI->>LS: days["2026-12-09"].push({id: "lima", km: 1078, pts: 461})
    UI->>LS: regions["south-america"] += 461
    UI-->>You: line + "1,078 km off" + fact
```

## 3. Picking the daily 5 (same for everyone, no server)
```mermaid
flowchart LR
    D["date '2026-12-09'"] --> H[hash → seed number]
    H --> R[seeded random]
    P[(places.js, ~300)] --> R
    R --> F[5 different places]
    F --> Day[today's daily 5]
```

## 4. A user's first month (story)
1. **Week 1:** plays the daily 5 in the morning with tea. Scores around 3,000.
2. **Week 2:** starts a group chat with 3 friends who post their emoji squares every day.
3. **Week 3:** the knowledge map shows Africa in red; plays the Africa pack 3 times.
4. **Week 4:** a news story mentions Nairobi, and they know exactly where it is. Average score: 3,900.
