# 🎲 Shelf Spin — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Has{Games on shelf?}
    Has -- No --> Shelf[1 · My shelf: quick-add]
    Shelf --> Tonight
    Has -- Yes --> Tonight[2 · Tonight: players + time]
    Tonight -- 0 fit --> Close[Show closest games / split tables]
    Tonight -- some fit --> Vote[3 · Mood vote, pass the phone]
    Vote -- last player --> Wheel[4 · Top 3 + spin]
    Wheel --> Result[5 · Tonight's game]
    Result -- re-spin, once --> Wheel
    Result -- timer ends --> After[6 · Again? 👍/👎]
    After --> History[(history)]
```

## 2. Picking the top 3 (what the code does)
```mermaid
sequenceDiagram
    actor Host
    participant UI as app.js
    participant P as pick.js
    participant W as wheel.js
    Host->>UI: 5 players, 60 min
    UI->>P: fits(games, 5, 60)
    P-->>UI: 7 of 12
    Host->>UI: 5 hidden mood votes
    UI->>P: score(fits, {laugh:2, think:1, chill:1, compete:1})
    P->>P: mood sum + again bonus → Codenames 4, Dixit 3, Wavelength 3, …
    P-->>UI: top 3 + slices 40/30/30
    Host->>W: Spin!
    W->>W: random angle (3–5 turns) → ease-out 4 s
    W-->>Host: "Dixit 🃏" + 5-line rules
```

## 3. The scoring pipeline
```mermaid
flowchart LR
    G[12 games] --> F{min ≤ 5 ≤ max<br>and mins ≤ 60?}
    F -- no --> X[crossed out: 5]
    F -- yes --> M[mood sum]
    V[votes 😂2 🧠1 😌1 🏆1] --> M
    M --> A[+ again −2…+2]
    A --> T[sort, tie → played least recently]
    T --> Top[top 3 → slices]
```

## 4. A night's states
```mermaid
stateDiagram-v2
    [*] --> Setup
    Setup --> Voting: players + time set
    Voting --> Voting: next player
    Voting --> Spinning: all voted
    Spinning --> Picked
    Picked --> Spinning: re-spin (1 per night)
    Picked --> Playing: start timer
    Playing --> Rating: timer ends / "we're done"
    Rating --> [*]
```

## 5. A club's first month (story)
1. **Week 1:** the organiser adds 12 games with quick-add in 5 minutes. First night: 6 people, 90 min → Codenames. The game starts 15 minutes earlier than usual.
2. **Week 2:** someone always wants Catan, but it never fits 5+ players. The crossed-out reason ("3–4 👥") ends the argument without anyone being the bad guy.
3. **Week 3:** Uno gets 👎 twice and drops down; Dixit and Wavelength go up. The wheel feels "like it knows us".
4. **Week 4:** the organiser shares the shelf link in the club chat; new members see the games and their 5-line rules before they arrive.
