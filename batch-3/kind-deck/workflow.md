# 🤝 Kind Deck — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Draw[1 · Draw a card]
    Draw -- pick category + tap deck --> Card[2 · Your card]
    Card -- Draw another --> Left{Redraws left?}
    Left -- Yes --> Card
    Left -- No --> Keep[Keep this one or come back tomorrow]
    Card -- I did it! --> Reflect[3 · How did it go?]
    Reflect -- Save --> Journal[5 · Journal]
    Draw -- Kindness Day tab --> KD{Already done this week?}
    KD -- No --> Day[4 · Kindness Day<br/>5 cards]
    KD -- Yes --> Next[Next one from Monday]
    Day -- tick an act --> Reflect
    Journal --> Week[6 · This week]
```

## 2. Drawing a card (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Draw screen
    participant D as deck.js
    participant C as cards.js
    participant LS as localStorage
    You->>UI: choose 💛 Close people, tap deck
    UI->>D: draw("close")
    D->>C: all cards with cat = close (35)
    D->>LS: read done (last 14 days)
    D->>D: remove recent cards → pick random
    D-->>UI: c12 "Text a friend what you admire"
    UI->>You: flip animation
    You->>UI: I did it! 😊 + note
    UI->>LS: done.push({c12, 6 Dec, mood 3, note})
```

## 3. Kindness Day rules
```mermaid
flowchart LR
    W{Kindness Day<br/>this week?} -- yes --> X[wait until Monday]
    W -- no --> P[pick 2 close + 3 from any category]
    P --> S[shuffle → 5 cards for today]
    S --> T[tick them during the day]
    T --> R{5 of 5 by midnight?}
    R -- yes --> Star[☀️ Kindness Day complete]
    R -- no --> Ok[still counted as kind acts, no guilt]
```

## 4. A user's first month (story)
1. **Day 1:** draws "Text a friend what you admire". The friend replies with 10 hearts. It feels good.
2. **Week 1:** 6 acts, mostly close people. First Kindness Day on Sunday: 3 of 5, and that's fine.
3. **Week 2:** tries strangers: thanks the bus driver by name, returns a lost student card.
4. **Week 4:** reads back through the journal on a bad day and remembers that small things matter.
