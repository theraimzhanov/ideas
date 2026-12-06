# ✨ Sky Tonight — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Place{Place known?}
    Place -- No --> Loc[Allow location<br/>or pick a city]
    Loc --> Dark
    Place -- Yes --> Dark{Is it dark?}
    Dark -- No --> Wait[Dark at 18:34<br/>here's what you'll see]
    Dark -- Yes --> Tonight[1 · Tonight]
    Wait --> Tonight
    Tonight -- tap object --> Card[3 · Object card]
    Card -- Where? --> Where[2 · Where to look]
    Where -- I saw it! --> Check[4 · Checklist +1]
    Check --> Log[6 · Log a note]
    Tonight -- Moon --> Moon[5 · Moon this month]
    Tonight -- 🔴 --> Red[Red night mode on any screen]
```

## 2. Calculating "up now" (what the code does)
```mermaid
sequenceDiagram
    participant UI as Tonight screen
    participant S as sky.js
    participant AE as Astronomy Engine
    UI->>S: visibleTonight(place, now)
    S->>AE: Horizon(Sun) → altitude < −12°? (dark)
    loop Moon, Mercury … Saturn + bright stars
        S->>AE: Equator → Horizon (alt, az)
        S->>AE: SearchRiseSet (next rise / set)
        S->>S: keep if bright (mag < 2) and alt > 10° now or rises before 01:00
    end
    S-->>UI: Saturn SE 43° up now · Jupiter rises 23:03 · …
    UI->>UI: words: 147° → "SE", 43° → "4 fists"
```

## 3. Data flow
```mermaid
flowchart LR
    T[date + time] --> AE[Astronomy Engine]
    P[place, rounded] --> AE
    ST[stars.js<br/>RA/Dec] --> AE
    AE --> V[visible list]
    V --> W[where to look]
    O[phone heading] --> W
    V --> C[(seen + log)]
```

## 4. A user's first month (story)
1. **Sun 6 Dec, 19:00:** sees "Saturn, SE, 4 fists up". Steps onto the balcony, and there it is. First tick.
2. **Week 2 (New Moon, dark nights):** finds Orion and the Pleiades after 22:00.
3. **Mid-December:** stays up late for Jupiter, the brightest thing in the sky after the Moon and Venus.
4. **Full Moon, Thu 24 Dec:** looks at the Moon with a friend's binoculars and sees craters. Checklist: 11/20.
