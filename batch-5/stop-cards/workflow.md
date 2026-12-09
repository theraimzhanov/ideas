# 🚌 Stop Cards — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app, even offline]) --> Route{Route saved?}
    Route -- No --> Setup[2 · Set up the route]
    Setup --> Home
    Route -- Yes --> Home[1 · Home]
    Home -- 📚 --> Decks[Decks: add / paste cards]
    Decks --> Home
    Home -- Start ride --> Card[3 · Card]
    Card -- Show answer --> Ans[4 · Knew it?]
    Ans -- more cards at this stop --> Card
    Ans -- stop finished --> Line[5 · Route line]
    Line -- next stop --> Card
    Line -- last stop done --> End[6 · Arrived]
    End --> Home
```

## 2. Starting a ride (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant R as route.js
    participant L as leitner.js
    participant UI as screen
    You->>UI: Start ride (12 stops)
    UI->>L: cards due today in Biology ch. 4
    L-->>R: 10 due + 26 new = 36
    R->>R: perStop = ceil(36 / 12) = 3, due cards first
    R-->>UI: stop 1 = [c12, c4, c31]
    You->>UI: Knew it
    UI->>L: c12: box 1 → 2, due in 3 days
    L->>L: save at once (survives the app closing)
```

## 3. A card's life (Leitner)
```mermaid
stateDiagram-v2
    [*] --> Box1: new card
    Box1 --> Box2: knew it (back in 3 days)
    Box2 --> Box3: knew it (back in 7 days)
    Box3 --> Box3: knew it
    Box2 --> Box1: not yet (tomorrow)
    Box3 --> Box1: not yet (tomorrow)
    Box1 --> Box1: not yet
```

## 4. Offline
```mermaid
flowchart LR
    V[first visit with internet] --> SW[service worker caches html, css, js]
    SW --> Off[later: open with no signal]
    Off --> LS[cards from localStorage]
    LS --> Ride[ride works fully]
```

## 5. A user's first month (story)
1. **Week 1:** 50-minute ride, used to scroll videos. Sets up 14 stops and pastes 40 biology cards. Does 2 rides, forgets on the others.
2. **Week 2:** the route line becomes a game: "finish before the bridge". Rides both ways most days.
3. **Week 3:** adds an English-verbs deck for the ride home; the metro tunnel has no signal, but it still works.
4. **Week 4:** 4–5 rides a week, ~130 cards. Before the biology test most cards are in box 3, and they studied less at home in the evening.
