# 🎭 Yes, And — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Home[1 · Pick a game + players]
    Home -- New scene --> Cards[2 · Three cards]
    Cards -- re-roll one --> Cards
    Cards -- Gong --> Scene[3 · Scene on]
    Scene -- Help! --> Twist[Twist card] --> Scene
    Scene -- FREEZE! --> Freeze[4 · Freeze: swap + new WHERE]
    Freeze --> Scene
    Scene -- buzzer --> After[5 · After the scene]
    After -- next scene --> Cards
    After -- ⭐ --> Saved[(favourites)]
    Home -- 🗣️ --> Solo[6 · Solo practice]
```

## 2. A scene (what the code does)
```mermaid
sequenceDiagram
    actor G as Group
    participant D as deck.js
    participant Gm as games.js
    participant S as sound.js
    G->>D: New scene
    D->>D: pick WHO/WHERE/PROBLEM not in "used"
    D-->>G: astronauts · tiny lift · hiccups
    G->>Gm: Gong! (Freeze, 90 s)
    Gm->>S: gong
    Note over Gm: timer runs
    G->>Gm: FREEZE! at 1:07 left
    Gm->>S: clap
    Gm->>D: new WHERE → wedding cake shop
    Gm-->>G: swap steps, clock keeps going
    Gm->>S: buzzer at 0:00
    Gm-->>G: After screen, next pair Dana + Emil
```

## 3. No-repeat card picking
```mermaid
flowchart LR
    A[deck of 120] --> B{any unused?}
    B -- yes --> C[random unused card] --> U[add to used]
    B -- no --> R[reset used] --> C
    C --> H{hidden forever?}
    H -- yes --> B
    H -- no --> Show[show card]
```

## 4. A round's states
```mermaid
stateDiagram-v2
    [*] --> Cards
    Cards --> Running: gong
    Running --> Frozen: FREEZE!
    Frozen --> Running: Go!
    Running --> Running: twist card
    Running --> Done: buzzer
    Done --> Saved: ⭐
    Done --> Cards: next scene
    Saved --> Cards
    Done --> [*]: end for tonight
```

## 5. A student's first month (story)
1. **Week 1:** too shy to play at a party, so they do solo prompts in their room, 3 evenings, saying lines out loud.
2. **Week 2:** at a dorm night, the app picks the pair, so they don't have to volunteer. The "astronauts in a tiny lift" scene gets the biggest laugh.
3. **Week 3:** the English teacher uses the class deck as a 10-minute speaking warm-up; they freeze in on purpose.
4. **Week 4:** joins the drama club's open night. Not a "cure", but "I'm less scared of not knowing what to say."
