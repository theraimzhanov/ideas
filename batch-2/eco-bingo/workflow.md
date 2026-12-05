# 🌍 Eco Bingo — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Week{Card exists for<br/>this Monday?}
    Week -- No --> New[Make new card<br/>shuffle 24 + FREE, save]
    New --> Card
    Week -- Yes --> Card[1 · This week's card]
    Card -- tap cell --> Sheet[2 · Action sheet]
    Sheet -- I did it --> Line{New line<br/>complete?}
    Line -- Yes --> Bingo[3 · BINGO!]
    Line -- No --> Card
    Sheet -- Swap --> Card
    Bingo -- Share --> Share[6 · Share image]
    Bingo -- Back --> Card
    Card -- History tab --> History[4 · History]
    Card -- Actions tab --> Actions[5 · My actions]
```

## 2. Marking an action (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant C as card.js
    participant LS as localStorage
    You->>UI: tap "Full-load laundry" → I did it
    UI->>C: mark(weekKey, 14)
    C->>C: done.push(14)
    C->>C: lines = LINES.filter(all done)
    C->>LS: save week
    C-->>UI: newLines = lines.length - linesSeen
    alt newLines > 0
        UI->>You: BINGO! 🎉
        C->>LS: linesSeen = lines.length
    else
        UI->>You: ✓ on the cell (+ "1 away" hint if any)
    end
```

## 3. The 12 winning lines
```mermaid
flowchart LR
    subgraph Rows
      R1[0-1-2-3-4] --- R2[5-6-7-8-9] --- R3[10-11-12-13-14] --- R4[15-16-17-18-19] --- R5[20-21-22-23-24]
    end
    subgraph Columns
      C1[0-5-10-15-20] --- C2[1-6-11-16-21] --- C3[2-7-12-17-22] --- C4[3-8-13-18-23] --- C5[4-9-14-19-24]
    end
    subgraph Diagonals
      D1[0-6-12-18-24] --- D2[4-8-12-16-20]
    end
```
Index 12 (centre) is FREE, so it's always done.

## 4. A user's first month (story)
1. Week 1 (Mon): gets a card, does 4 easy ones (reusable cup, lights off…). No bingo, but sees how it works.
2. Week 2: turns off "compost" (no garden), swaps "car-share". Gets the first BINGO on Thursday, earning the 🌱 badge.
3. Week 3: shares the card image; a friend starts playing too.
4. Week 4: 13 actions, 2 lines. Streak 4 weeks. The habits (cup, bag, leftovers) now happen without thinking.
