# 🩹 CPR Beat — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Home[1 · Home]
    Home -- 📞 Call 112 bar --> Phone([Phone app: real call])
    Home --> Steps[2 · The 4 steps]
    Steps --> Rhythm
    Home --> Rhythm[3 · Rhythm game]
    Rhythm -- 2 min --> Res[4 · Your round]
    Res -- Try again --> Rhythm
    Home --> Quiz[5 · Scenarios]
    Home -- ⚙️ --> Set[6 · Settings & safety]
    Set -- 90 days later --> Remind([Reminder: time for a refresh])
    Remind --> Home
```

## 2. One tap (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant R as rhythm.js
    participant A as Web Audio
    participant UI as gauge
    A->>You: click every 0.545 s (110 / min) for 20 s
    You->>R: pointerdown at t = 61.20 s
    R->>R: gap = 61.20 − 60.65 = 0.55 s
    R->>R: speed = 60 / mean(last 4 gaps) = 109
    R->>UI: needle 109, green, "good speed"
    R->>R: inZone + 1, taps + 1
    Note over R: a gap > 2 s counts as a pause
```

## 3. Speed feedback
```mermaid
stateDiagram-v2
    [*] --> Waiting
    Waiting --> Slow: speed < 100
    Waiting --> Good: 100–120
    Slow --> Good: faster
    Good --> Fast: speed > 120
    Fast --> Good: slower
    Good --> Paused: no tap for 2 s
    Paused --> Good: tapping again
```

## 4. A user's first month (story)
1. **Day 1:** did a first-aid lesson at school 2 years ago and forgot most of it. First round: 97 a minute, only 41% in the zone, and they stop twice.
2. **Day 3:** counts "1-and-2-and" as the result screen suggests; 108 a minute, 74%.
3. **Week 2:** gets the scenario quiz 11 of 12 right; finds an AED in the university library entrance.
4. **Week 4:** books a real 3-hour course with a manikin through the app's link. The rhythm game reminder comes back in 3 months.
