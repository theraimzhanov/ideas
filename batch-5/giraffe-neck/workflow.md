# 🦒 Giraffe Neck — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Perm{Sensor allowed?}
    Perm -- iPhone: ask --> Ask[Permission button]
    Ask --> Cal
    Perm -- Yes --> Has{Calibrated?}
    Has -- No --> Cal[3 · Calibrate]
    Cal --> Read
    Has -- Yes --> Read[1 · Reading session]
    Read -- droopy 2 min --> Droop[2 · Hint: lift the phone]
    Droop -- phone lifted --> Read
    Read -- 🧘 --> Str[4 · Stretches]
    Str --> Read
    Read -- 📊 --> Day[5 · Day & week]
    Read -- ⚙️ --> Set[6 · How it works]
    Set -- redo --> Cal
```

## 2. One sensor reading (what the code does)
```mermaid
sequenceDiagram
    participant S as phone sensor
    participant T as tilt.js
    participant G as giraffe.svg
    participant St as stats.js
    S->>T: deviceorientation beta = 23.6
    T->>T: last 20 values → mean 24°
    T->>T: tilt = 84 − 24 = 60 → droopy
    T->>G: rotate neck −72°, sad mouth
    T->>St: droopy += 0.05 s
    St->>St: droopy in a row = 125 s > 120
    St-->>G: show hint "lift the phone"
```

## 3. Zones
```mermaid
stateDiagram-v2
    [*] --> Happy
    Happy --> OK: tilt > 25°
    OK --> Happy: tilt ≤ 25°
    OK --> Droopy: tilt > 45°
    Droopy --> OK: tilt ≤ 45°
    Droopy --> Hint: 120 s in a row
    Hint --> Happy: phone lifted
    Happy --> Paused: lying down (beta > 120°)
    Paused --> Happy: sitting again
```

## 4. A user's first month (story)
1. **Week 1:** reads PDFs on the bed with the phone on their lap. The giraffe is droopy most of the time: 40–48% happy.
2. **Week 2:** finds it funny, starts holding the phone higher, propping elbows on a pillow. Does the chin tuck when the hint appears.
3. **Week 3:** uses a cheap phone stand at the desk for long readings; happy time passes 55%.
4. **Week 4:** 63% happy. Their neck feels less stiff in the evening, and they know the habit (phone up, not head down) works without the app too.
