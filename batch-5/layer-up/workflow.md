# 🧥 Layer Up — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{City set?}
    First -- No --> Set[6 · Settings: city + times outside]
    Set --> Today
    First -- Yes --> Today[1 · Today's outfit]
    Today -- tap rain --> Rain[2 · What does 30% mean?]
    Today -- Why? --> Me[4 · Why this outfit?]
    Today -- 📅 --> Five[5 · Next 5 days]
    Eve([🔔 21:00]) --> Check[3 · Evening check]
    Check --> Learn{5+ answers?}
    Learn -- yes --> Me
    Learn -- no --> Today
```

## 2. Morning forecast (what the code does)
```mermaid
sequenceDiagram
    participant A as app.js
    participant F as forecast.js
    participant OM as Open-Meteo
    participant O as outfit.js
    A->>F: today, lat 42.87 lon 74.59
    F->>OM: hourly apparent_temperature, precipitation_probability
    OM-->>F: 8:00 → 6°, 17:30 → 9°, rain 30%
    F-->>A: cache for offline
    A->>O: coldest outside = 6°, offset +3
    O->>O: lines +3 → coat < 7 → "coat + hat"
    O->>O: 30% → "3 of 10 days", small umbrella
    O-->>A: picture + words
```

## 3. Learning the offset
```mermaid
flowchart LR
    A[evening answer] --> B{rating}
    B -- too cold --> C[that day's feels-like was below your real line]
    B -- just right --> D[keep]
    B -- too warm --> E[line is lower]
    C --> F[average last 14 answers]
    D --> F
    E --> F
    F --> G[offset changes by at most 1 °C a week]
    G --> H[+3 °C]
```

## 4. A user's first month (story)
1. **Week 1:** the default lines say "jacket" at 10 °C; they say "too cold" 3 times.
2. **Week 2:** after 5 answers the offset moves to +1, then +2. "Why?" shows the blue dots around 10 °C.
3. **Week 3:** offset +3. The morning picture now says "coat + hat" at 6 °C, and they stop freezing at the bus stop.
4. **Week 4:** they finally understand "30% rain": a small umbrella in the bag, not a big one in the hand.
