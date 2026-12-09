# 💧 Bottle Lines — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{Bottle set up?}
    First -- No --> Setup[2 · Set up your bottle]
    Setup -- Draw my lines --> Today[1 · Today]
    First -- Yes --> Today
    Today -- tap a line --> Tap[3 · Tap the line]
    Tap -- bottle not empty --> Today
    Tap -- bottle empty → Refill --> B2[4 · Next bottle]
    B2 --> Today
    Today -- 📅 --> Week[5 · My week]
    Today -- ⚙️ --> Set[6 · Settings]
    Set -- change photo --> Setup
```

## 2. Tapping a line (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as bottle.js
    participant D as day.js
    participant P as plan.js
    You->>UI: tap the 14:00 line (14:05)
    UI->>D: addTap("14:05")
    D->>D: taps = 4 → 4 × 187.5 = 750 mL
    D->>P: onTrack(now 14:05, taps 4)
    P-->>D: due = 4 (9:30, 11:00, 12:30, 14:00) → on track ✅
    D-->>UI: level 0%, total 0.75 L
    UI->>You: "Bottle 1 done" + Refill / Undo (10 s)
```

## 3. Making the day plan
```mermaid
flowchart LR
    G[goal 1500 mL] --> N[bottles = ceil 1500/750 = 2]
    S[bottle 750 mL] --> N
    N --> L[lines = 2 × 4 = 8]
    Day[8:00–20:00 = 12 h] --> T[every 12 h / 8 = 1 h 30]
    L --> T
    T --> Times[9:30 · 11:00 · … · 20:00]
```

## 4. Reminder check (at 11:00 and 16:00)
```mermaid
stateDiagram-v2
    [*] --> Check
    Check --> Quiet: reached ≥ due
    Check --> Nudge: reached < due
    Nudge --> Quiet: you tap a line
    Quiet --> [*]
```

## 5. A user's first month (story)
1. **Week 1:** marks lines on their blue bottle. Most days end at about 1 L; the afternoon is empty.
2. **Week 2:** the 16:00 reminder fires 4 times. They start keeping the bottle on the desk, not in the bag, and the lines on the screen match the real bottle.
3. **Week 3:** the week chart shows weekends are low. They turn on the weekend 13:00 reminder.
4. **Week 4:** average 1.34 L; the 15:00 headache before lectures happens less often. No streak to lose, so a bad day doesn't make them quit.
