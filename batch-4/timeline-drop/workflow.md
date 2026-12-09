# 🏛️ Timeline Drop — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Decks[1 · Decks]
    Decks -- Deal 5 cards --> Order[2 · Drag into order]
    Order -- Check --> Result[3 · Result]
    Result -- Year bonus --> Year[4 · Year bonus]
    Year -- Done --> Decks
    Decks -- ➕ Make --> Make[5 · Make a card]
    Make -- Share --> Link[(deck link)]
    Link -- friend opens --> Copy[deck copied<br/>to their phone]
    Decks -- 📊 --> Prog[6 · Progress]
```

## 2. Checking the order (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Round screen
    participant R as round.js
    participant L as leitner.js
    participant LS as localStorage
    You->>UI: tap Check
    UI->>R: check([c01, c02, c04, c03, c05])
    R->>R: sort by year → [c01, c02, c03, c04, c05]
    R->>R: right place: c01, c02, c05 (3/5)
    R->>R: pairs in order: 9 of 10
    R-->>UI: result
    UI->>L: up(c01, c02, c05) · reset(c03, c04)
    L->>LS: c03 → Box 1, due 10 Dec
    UI-->>You: years, ✓/✗, "Columbus came 25 years before Luther"
```

## 3. Choosing today's 5
```mermaid
flowchart LR
    D[(deck cards)] --> Due[due today or earlier]
    Due --> S[lowest box first]
    S --> T[take up to 5]
    N[new cards<br/>never seen] --> F[fill up to 5]
    T --> F
    F --> SH[shuffle] --> Round[today's round]
```

## 4. A user's first month (story)
1. **Week 1:** plays the sample deck at breakfast. Keeps mixing up Columbus and Luther.
2. **Week 2:** makes a deck from their own course (Kyrgyz history, 18 cards) during a study session. Making the cards is studying too.
3. **Week 3:** shares the deck link in the class chat; 6 classmates use it.
4. **Week 4:** before the exam, the progress screen shows the 1500s as the weak spot, so they focus there.
