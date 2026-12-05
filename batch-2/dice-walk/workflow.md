# 🎲 Dice Walk — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> First{First time?}
    First -- Yes --> Safety0[6 · Safety intro<br/>+ location permission]
    Safety0 --> Roll
    First -- No --> Roll[1 · Roll]
    Roll -- ROLL --> Day{Daylight and<br/>location OK?}
    Day -- No --> Block[Come back tomorrow ☀️<br/>or check permissions]
    Day -- Yes --> Result[2 · Your adventure]
    Result -- Roll again --> Result
    Result -- Start walking --> Walk[3 · Walking]
    Walk -- Found it! --> Done[4 · Mission complete]
    Walk -- End walk --> Done
    Walk -- too far from start --> Back[Time to head back]
    Back --> Walk
    Done -- Save --> Log[5 · Logbook]
    Roll -- Logbook tab --> Log
    Roll -- Safety tab --> Safety[6 · Safety settings]
```

## 2. During the walk (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Walking screen
    participant G as Geolocation
    participant O as DeviceOrientation
    participant W as walk.js
    You->>UI: Start walking
    UI->>G: watchPosition(high accuracy)
    UI->>O: listen (iPhone: ask permission)
    loop every GPS update
        G-->>W: lat, lng, accuracy
        W->>W: ignore if accuracy > 30 m or jump too big
        W->>W: distance += haversine(last, new)
        W->>W: far from start > maxKm? → warn
        W-->>UI: metres walked
    end
    loop every orientation event
        O-->>UI: heading → rotate arrow to target direction
    end
    You->>UI: 📸 Found it!
    UI->>G: clearWatch (save battery)
```

## 3. Data flow
```mermaid
flowchart LR
    D[dice.js<br/>direction, time, mission] --> W[walk.js]
    G[GPS points] --> W
    W --> R[route + km + minutes]
    P[Photo] --> IDB[(IndexedDB photos)]
    R --> LS[(localStorage adventures)]
    LS --> L[Logbook + totals]
    LS --> M[Leaflet route map]
    IDB --> L
    S[SunCalc + settings] --> Roll[Roll allowed?]
```

## 4. A user's first month (story)
1. Saturday 11:20: bored, rolls → "NE · 12 min · find something blue". Finds a blue door on a street they'd never walked down. 2.1 km.
2. Next weekend: "W · try a café you've never been to". New favourite café.
3. Rolls with a flatmate (v2 friend mode), same mission, and they race to find 3 street artworks.
4. End of month: 4 adventures, 6+ km, and knows the neighbourhood much better.
