# 🗺️ Walk the World — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> R{Route chosen?}
    R -- No --> Routes[5 · Choose a route]
    Routes --> Journey
    R -- Yes --> Journey[1 · My journey]
    Journey -- Log movement --> Log[2 · Log movement]
    Log -- Add to journey --> Arr{Passed a new stop?}
    Arr -- Yes --> Post[3 · New postcard]
    Arr -- No --> Journey
    Post --> Journey
    Journey -- Postcards tab --> Cards[4 · Postcards]
    Journey -- Week tab --> Week[6 · This week]
    Journey -- change route --> Routes
```

## 2. Saving a log (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant L as log.js
    participant R as route.js
    participant LS as localStorage
    You->>UI: Walk · 45 min → Add
    UI->>L: add({date, type, min: 45})
    L->>LS: save
    L-->>R: total km = sum of minutes
    R->>R: next stop, km left, walker x/y
    R->>R: stops with km ≤ total and not in "arrived"?
    alt new stop reached
        R->>LS: arrived[stop] = today
        UI->>You: postcard 🎉
    else
        UI->>You: walker moves on the map
    end
```

## 3. Data flow
```mermaid
flowchart LR
    A[Logs: date, type, minutes] --> DB[(localStorage)]
    RT[routes.js: stops, km, x/y, facts] --> RJ[route.js]
    DB --> RJ
    RJ --> M[Map: walked line + walker]
    RJ --> N[Next stop + km left]
    RJ --> P[Postcards unlocked]
    DB --> W[week.js: daily bars, goal, streak]
```

## 4. A user's first two months (story)
1. Week 1: picks the Silk Road, logs walks to class (20 min) and a dance class (30 min). 110 km.
2. Week 3: reaches 300 km; starts walking the long way home to "get to Lanzhou faster".
3. Week 6: Lanzhou postcard 🌉; hits 150 min/week for the first time.
4. Week 13: 1,337 km, 86 km from Dunhuang. Goes for a 45-minute walk on Saturday *because* of the app.
