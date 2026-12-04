# Stage 3 — Full app workflow: 🐣 Focus Pet

GitHub draws these diagrams automatically.

## 1. Screen map (where every button goes)

```mermaid
flowchart TD
    Open([Open the website]) --> Check{Saved data<br/>in localStorage?}
    Check -- No --> Setup[1 · Setup<br/>name + colour]
    Setup -- Hatch my pet --> Home
    Check -- Yes --> Home[2 · Home<br/>pet, XP, today, streak]

    Home -- Start focus --> Focus[3 · Focus session<br/>15 / 25 / 45 min]
    Home -- Stats tab --> Stats[6 · Stats]
    Home -- Settings tab --> Settings[Settings]
    Stats --> Home
    Settings --> Home

    Focus -- timer reaches 0 --> Done[5 · Session complete<br/>+minutes, maybe LEVEL UP]
    Focus -- leave tab/app --> Away[4 · You left the tab<br/>10-second grace]
    Away -- back in time --> Focus
    Away -- too late --> Fail[Session failed<br/>pet is sad]
    Focus -- Give up --> Fail

    Done -- Take a break --> Break[5-min break timer]
    Break --> Home
    Done -- Back home --> Home
    Fail -- Try again --> Focus
    Fail -- Home --> Home
```

## 2. One focus session, step by step (what the code does)

```mermaid
sequenceDiagram
    actor You
    participant UI as Screen (index.html)
    participant T as timer.js
    participant P as pet.js
    participant S as storage.js (localStorage)

    You->>UI: tap 25 → Start
    UI->>T: start(25)
    T->>T: endTime = now + 25 min
    loop every second
        T->>UI: show remaining MM:SS + ring
    end
    alt you switch tab
        T->>T: visibilitychange → hidden, start 10s grace
        You->>UI: come back
        T->>T: back within 10s? continue : fail
    end
    T->>S: save session {date, minutes, success}
    S->>S: totalMinutes += 25, update streak
    T->>P: getStage(totalMinutes), getMood(data)
    P->>UI: new pet look (+ LEVEL UP if stage changed)
    UI->>You: confetti 🎉
```

## 3. Pet state rules

```mermaid
stateDiagram-v2
    [*] --> Sleepy: new day, no focus yet
    Sleepy --> Happy: start / finish a session
    Happy --> Worried: left the tab during session
    Worried --> Happy: back within 10 s
    Worried --> Sad: not back in time
    Happy --> Sad: gave up
    Sad --> Happy: next successful session
    Happy --> Sad: no focus for 2+ days
```

Growth (separate from mood): 🥚 0 → 🐣 25 → 🐥 150 → 🐤 500 → 🦅 1500 total minutes. The pet never dies.

## 4. Data flow

```mermaid
flowchart LR
    A[Session ends] --> B[storage.save]
    B --> C[(localStorage<br/>key: focusPet)]
    C --> D[storage.load on app open]
    D --> E[pet.js<br/>stage + mood]
    D --> F[stats<br/>today, week, streak, 7-day bars]
    E --> G[Home screen]
    F --> G
    F --> H[Stats screen]
```

## 5. A user's first day (story)

1. Opens the link on phone → sees an egg → names it "Mochi", picks orange → **Hatch**.
2. Home: egg, 0 min, "Start focus".
3. Picks 25 min. After 6 minutes opens Instagram → comes back after 4 s → yellow box "Mochi is worried" → continues.
4. Timer ends → confetti → egg hatches into 🐣 Baby (25 min) → LEVEL UP.
5. Takes 5-min break → back Home → streak 🔥 1.
6. Next day: Mochi is sleepy until the first session → streak 🔥 2.
