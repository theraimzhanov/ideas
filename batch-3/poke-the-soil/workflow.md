# 🌱 Poke the Soil — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Any{Any plants?}
    Any -- No --> Add[5 · Add a plant]
    Add --> Today
    Any -- Yes --> Today[1 · Today]
    Today -- Check --> Poke[2 · Poke the soil]
    Poke -- Dry --> Water[Water it fully<br/>empty saucer after 15 min]
    Water -- Watered ✓ --> Today
    Poke -- Damp --> Skip[3 · Don't water yet!<br/>check again in 2 days]
    Poke -- Wet --> Wet[Too wet!<br/>check drainage, again in 4 days]
    Skip --> Today
    Wet --> Today
    Today -- Plants tab --> Card[4 · Plant card]
    Card -- Edit --> Add
    Today -- Stats tab --> Stats[6 · Stats]
```

## 2. One check (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Poke screen
    participant R as rhythm.js
    participant LS as localStorage
    You->>UI: tap "Damp"
    UI->>LS: checks.push({plant: Monty, date: 6 Dec, answer: damp})
    UI->>R: nextCheck(Monty)
    R->>LS: read Monty's checks
    R->>R: last answer damp → 6 Dec + 2 days
    R-->>UI: Tue 8 Dec
    UI->>R: skipsLast30Days()
    R-->>UI: 8
    UI->>You: "Don't water yet! I'll ask again on Tue 8 Dec"
```

## 3. How the rhythm learns
```mermaid
flowchart LR
    C[(checks)] --> F[only "dry" answers<br/>for this plant]
    F --> N{2 or more?}
    N -- No --> P[use preset<br/>e.g. Monstera 7 days]
    N -- Yes --> G[gaps between the last 4<br/>8, 8, 7 days]
    G --> A[average → 8 days]
    A --> NC[next check = last dry + 8 − 1]
    P --> NC
```

## 4. A user's first month (story)
1. **Week 1:** adds Monty, Basil, Potato and Sid. Monty's first check comes after the preset (7 days).
2. **Week 2:** Monty is damp on the first check. They would have watered it with a normal reminder app! Two days later it's dry, so they water it.
3. **Week 3:** the app learns Monty dries about every 8 days and Basil every 2. Sid (snake plant) is only checked every couple of weeks.
4. **Week 4:** a new leaf on Monty 🍃, written in the diary. Stats: 8 skips = 8 times they didn't overwater.
