# 🌦️ Mood Weather — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today{Entry for today?}
    Today -- No --> Check[1 · Check-in<br/>pick weather + because]
    Today -- Yes --> Forecast[2 · Today's forecast]
    Check -- Save --> Storm{Stormy, or<br/>rainy 2 days in a row?}
    Storm -- Yes --> Support[4 · Stormy-day support]
    Storm -- No --> Forecast
    Support -- Close --> Forecast
    Support -- Need help now --> Help[[Helpline website]]
    Forecast -- Edit --> Check
    Forecast -- Month tab --> Month[3 · Month map]
    Forecast -- Patterns tab --> Patterns[5 · Patterns]
    Month -- tap a day --> Day[6 · Day detail]
    Day -- Edit --> Check
    Day -- Delete --> Month
    Month -- ‹ › --> Month
```

## 2. Saving a check-in (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as index.html
    participant E as entries.js
    participant LS as localStorage
    You->>UI: tap ⛅, type "because…", Save
    UI->>UI: check: weather picked? sentence not empty?
    UI->>E: save(todayKey(), {w, because})
    E->>LS: setItem("moodWeather", JSON)
    E-->>UI: ok
    UI->>UI: stormy? → show support card
    UI->>You: today's forecast + tip
```

## 3. Data flow
```mermaid
flowchart LR
    A[Check-in saved] --> B[(localStorage<br/>moodWeather.entries)]
    B --> C[Month map<br/>emoji per day]
    B --> D[patterns.js]
    D --> E[Counts per weather]
    D --> F[Weekday pattern]
    D --> G[Sunny-day words]
    D --> H[Streak]
    E & F & G & H --> P[5 · Patterns screen]
```

## 4. A user's first week (story)
1. Monday: opens the link, reads "private diary, not therapy", picks 🌧️ "because I have 3 deadlines".
2. Tuesday: ⛈️ "failed the quiz", support card shows, does the 10-minute walk.
3. Wednesday: 🌈 "talked to Aibek, feel lighter".
4. Sunday: 7 check-ins; Patterns unlock and show "Words on sunny days: friends, football".
5. End of month: the calendar is mostly ☀️ and ⛅. Screenshot it and send to a friend.
