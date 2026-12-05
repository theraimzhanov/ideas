# 🥛 Use-It-Up — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{First time?}
    First -- Yes --> Note[Food-safety note<br/>presets are guides]
    Note --> Fridge
    First -- No --> Fridge[1 · My fridge]
    Fridge -- "+" --> Add[2 · Quick add]
    Add -- Add to fridge --> Fridge
    Fridge -- tap item --> Sheet[3 · Item sheet]
    Sheet -- Eaten --> Fridge
    Sheet -- Still fine +2 days --> Fridge
    Sheet -- Binned --> Why[4 · Why binned?]
    Why -- Save --> Fridge
    Fridge -- Shop check tab --> Shop[5 · Shop check]
    Fridge -- Score tab --> Score[6 · Monthly score]
```

## 2. Life of one food item
```mermaid
stateDiagram-v2
    [*] --> Fresh: added (expires = today + preset days)
    Fresh --> Soon: 3 days left
    Soon --> EatFirst: 1 day left
    EatFirst --> Expired: date passed
    Fresh --> Eaten
    Soon --> Eaten
    EatFirst --> Eaten
    Expired --> Binned
    EatFirst --> Binned
    EatFirst --> Soon: still fine +2 days
    Eaten --> [*]: counts as used 😋
    Binned --> [*]: counts as waste + reason
```
Colours are **calculated** each time the fridge is drawn, so they're always right even if the app was closed for days.

## 3. Drawing the fridge (what the code does)
```mermaid
sequenceDiagram
    participant UI as index.html
    participant F as fridge.js
    participant LS as localStorage
    UI->>F: load()
    F->>LS: getItem("useItUp")
    LS-->>F: items
    F->>F: keep status "in", compute daysLeft
    F->>F: sort by daysLeft, pick colour
    F-->>UI: shelves (4 per row) + eat-first list
    UI->>UI: render tiles
```

## 4. Data flow
```mermaid
flowchart LR
    A[Quick add] --> DB[(localStorage<br/>useItUp.items)]
    B[Eaten / Binned + reason] --> DB
    DB --> C[Fridge view<br/>colours + eat-first]
    DB --> D[Shop check<br/>what I have + warning]
    DB --> E[stats.js]
    E --> F[Monthly score]
```

## 5. A user's first week (story)
1. Sunday: back from the shop, adds milk, eggs, chicken, greens, bananas and bread in 8 seconds.
2. Tuesday morning: chicken is 🔴 "1 day". Tap → idea: fried rice with greens. Cooks it → Eaten.
3. Thursday: at the supermarket, opens Shop check, sees eggs have 12 days left and doesn't buy more.
4. Saturday: bananas went brown → Binned, reason "bought too much".
5. Next month: Shop check warns "Buy 3 bananas, not 6?". Used-up rate goes from 74% to 88%.
