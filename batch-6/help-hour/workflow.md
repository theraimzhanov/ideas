# 🤝 Help Hour — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Deck[1 · This week's deeds]
    Deck -- filters --> Deck
    Deck -- tap a deed --> Card[2 · Deed card]
    Card -- Plan it --> Plan[3 · Plan it]
    Plan -- reminder 1 h before --> Done[4 · Done!]
    Card -- did it already --> Done
    Done --> Log[5 · My log]
    Log --> Cert[6 · Certificate → print / PDF]
    Deck -- + own deed --> Own[Add your own deed]
    Own --> Deck
```

## 2. Logging a deed (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as app.js
    participant Ph as photos.js
    participant L as log.js
    You->>UI: Done! 70 min, "2 full bags", 2 photos
    UI->>Ph: resize to 800 px → IndexedDB
    Ph-->>UI: ids 41, 42
    UI->>L: add {litter-walk, 2026-12-05, 70}
    L->>L: total = 620 + 70 = 690 min
    L-->>UI: 11 h 30 min · 9 deeds
    UI->>You: "Nice one! 🎉" + new total
```

## 3. Filtering the deck
```mermaid
flowchart LR
    D[40 deeds] --> A{has 👥 friends?}
    A -- yes --> B{has 🌳 outside?}
    B -- yes --> C{has 🆓 free?}
    C -- yes --> R[9 deeds]
    A -- no --> X[hidden]
    B -- no --> X
    C -- no --> X
```

## 4. A deed's states
```mermaid
stateDiagram-v2
    [*] --> InDeck
    InDeck --> Planned: plan it
    Planned --> Reminded: 1 h before
    Reminded --> Done: log it
    Planned --> InDeck: skip / move
    InDeck --> Done: did it already
    Done --> OnCertificate
    OnCertificate --> [*]
```

## 5. A student's first term (story)
1. **September:** wants volunteering hours for a scholarship but has no time for a weekly shift. Does a litter walk with a friend, then gives away books and cooks for a neighbour (4 h 20).
2. **October:** exams; only 2 small deeds (1 h 45). No streak is lost, so there's no guilt.
3. **November:** finds the animal shelter deed; walks dogs for 2 hours and maps ramps on campus for a friend in a wheelchair (4 h 15).
4. **December:** 9 deeds, 11 h 30 min. Prints the certificate for the scholarship form and plans the 10th deed: cards for a care home.
