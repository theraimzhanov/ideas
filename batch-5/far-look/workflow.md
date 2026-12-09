# 👀 Far Look — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Study[1 · Study session]
    Study -- 20 min of screen time --> Break[2 · Far look card]
    Break -- 20 s done --> Pick[3 · What did you find?]
    Break -- Later --> Study
    Pick -- Add to palette --> Study
    Study -- 🎨 --> Pal[4 · Today's palette]
    Pal -- evening --> Rate[eye rating 1–5]
    Study -- 📅 --> Week[5 · My week]
    Study -- ⚙️ --> Set[6 · Settings]
```

## 2. The timer (what the code does)
```mermaid
sequenceDiagram
    participant T as timer.js
    participant V as Page Visibility
    participant C as challenges.js
    participant UI as screen
    loop every second
        T->>V: tab visible or session on?
        alt yes
            T->>T: screenSec + 1
        else no
            T->>T: pause counting
        end
    end
    T->>T: screenSec = 1200 (20 min)
    T->>C: next challenge (not same kind, not used in 3 days)
    C-->>T: "green" (colour)
    T->>UI: dim screen + card + 20 s ring + soft sound
    UI-->>T: done → reset screenSec = 0
```

## 3. One far look
```mermaid
stateDiagram-v2
    [*] --> Counting
    Counting --> Card: 20 min reached
    Card --> Looking: card shown
    Looking --> Picking: 20 s ring ends
    Looking --> Skipped: Later
    Picking --> Saved: colour picked
    Saved --> Counting
    Skipped --> Counting
```

## 4. A user's first month (story)
1. **Week 1:** taps "Later" a lot. Only 2–3 far looks a day; eye rating around 4.
2. **Week 2:** the colour game gets them to the window. They notice a crane across the road and count its windows each day.
3. **Week 3:** turns on indoor challenges in the library (no window), looks down the long corridor.
4. **Week 4:** 4–6 far looks on study days; the evening rating falls from 3.8 to 2.3. The palette becomes a little diary of the view.
