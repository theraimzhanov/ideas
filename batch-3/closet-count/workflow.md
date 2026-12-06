# 👕 Closet Count — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Any{Any items?}
    Any -- No --> Add[Add item<br/>emoji or photo, type, price]
    Add --> Today
    Any -- Yes --> Today[1 · Today I wore…]
    Today -- Save outfit --> Saved[✓ Saved] --> Closet
    Today -- Closet tab --> Closet[2 · My closet]
    Closet -- tap item --> Item[3 · Item]
    Item -- Move to pile --> Pile[Donate / sell pile]
    Closet -- Forgotten --> Forgot[4 · Forgotten clothes]
    Forgot -- Wear one this week --> Today
    Forgot -- Let it go --> Pile
    Today -- Challenge tab --> Chal[5 · Shop your closet]
    Today -- Stats tab --> Stats[6 · Stats]
```

## 2. Saving today's outfit (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Today screen
    participant W as wears.js
    participant LS as localStorage
    You->>UI: tap hoodie, black jeans, sneakers, denim jacket
    You->>UI: Save today's outfit (4)
    UI->>W: saveDay("2026-12-06", [i1, i4, i9, i7])
    W->>LS: replace today's entry (one per day)
    W-->>UI: denim jacket now 12 wears → $5.00 per wear
    UI->>You: ✓ Saved
```

## 3. Data flow
```mermaid
flowchart LR
    I[(items<br/>price, type, bought)] --> CPW[cost per wear]
    W[(wears<br/>one entry per day)] --> CNT[wear counts]
    W --> LAST[last worn]
    CNT --> CPW
    LAST --> F[forgotten: 60+ days]
    LAST --> P[% worn in 60 days]
    CH[(challenge start)] --> D[day 12 of 30]
    W --> D
```

## 4. A user's first month (story)
1. **Day 1:** adds 41 items in 20 minutes, mostly with emojis and names. A few photos.
2. **Week 1:** logs outfits every morning. The blue hoodie is already the best value.
3. **Week 2:** the forgotten list shows 14 items, including 2 never worn with tags still on. Starts "Shop your closet".
4. **Week 4:** rescued 4 forgotten items, put 3 in the donate pile, bought nothing new, and used 66% → 75% of the closet.
