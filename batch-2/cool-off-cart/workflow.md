# 🧊 Cool-Off Cart — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Freezer[1 · Freezer]
    Freezer -- "+" --> Add[2 · Freeze a new want]
    Add -- Freeze it --> Freezer
    Freezer -- tap thawed item --> Decide[3 · Still want it?]
    Freezer -- tap frozen item --> Peek[Item details<br/>edit / delete]
    Peek --> Freezer
    Decide -- Skip --> Skipped[4 · Skipped! coins → jar]
    Decide -- Buy --> Bought[Marked bought<br/>open link if saved]
    Decide -- Freeze 3 more days --> Freezer
    Skipped --> Freezer
    Bought --> Freezer
    Freezer -- Jar tab --> Jar[5 · Savings jar]
    Freezer -- History tab --> History[6 · History]
```

## 2. Life of one item
```mermaid
stateDiagram-v2
    [*] --> Frozen: Freeze it (thawAt = now + 72h)
    Frozen --> Thawed: time passes (calculated, not stored)
    Thawed --> Frozen: Freeze 3 more days
    Thawed --> Skipped: No, skip it (+price to jar)
    Thawed --> Bought: Yes, buy it
    Frozen --> Deleted: delete
    Skipped --> [*]
    Bought --> [*]
```

## 3. Opening the app (what the code does)
```mermaid
sequenceDiagram
    participant UI as index.html
    participant I as items.js
    participant LS as localStorage
    UI->>I: load()
    I->>LS: getItem("coolOffCart")
    LS-->>I: JSON
    I->>I: for each frozen item: thawed = now >= thawAt
    I-->>UI: sorted list (thawed first)
    UI->>UI: draw melt bars + "thaws in…"
    loop every 60 s while open
        UI->>I: recalculate times
    end
```

## 4. A user's first week (story)
1. Sunday night: sees a hoodie on Instagram → opens Cool-Off Cart → adds it, reason "Saw it online", 72 h.
2. Monday–Tuesday: adds earbuds and game skins. The freezer has 3 items melting.
3. Wednesday night: hoodie thaws. "Do you still want it?" Honestly, no. **Skip** → +1,500 som in the jar.
4. Friday: earbuds thaw. Still wants them (old ones broke) → **Buy**. No guilt.
5. End of month: jar shows 3,450 som saved; 6 of 10 wants were "Saw it online".
