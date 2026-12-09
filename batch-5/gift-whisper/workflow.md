# 🎁 Gift Whisper — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Up[1 · Upcoming]
    Short([Home-screen shortcut]) --> Wh
    Up -- Whisper --> Wh[2 · Whisper a hint]
    Wh -- Save --> Up
    Notif([🔔 10 days before]) --> Ten[3 · Friend's hints]
    Up -- tap a friend --> Ten
    Ten -- make a plan --> Plan[4 · Plan]
    Plan -- given ✓ --> Hist[5 · Gifts given]
    Up -- 📜 --> Hist
    Up -- ⭐ --> Mine[6 · My wish list]
    Mine -- share --> Link([link opens a read-only list])
```

## 2. The 10-day reminder (what the code does)
```mermaid
sequenceDiagram
    participant SW as service worker
    participant D as dates.js
    participant H as hints.js
    participant You
    SW->>D: daily check at 9:00 (9 Dec)
    D->>D: Mira 12-19 → 10 days left ✓
    D->>H: hints for Mira this year
    H-->>SW: 3 hints
    SW->>You: 🔔 "Someone's birthday in 10 days 🎁" (no name on the lock screen)
    You->>SW: open
    SW-->>You: Mira's page with hints, budget, last gift
```

## 3. A gift's life
```mermaid
stateDiagram-v2
    [*] --> Hint: whisper (any day)
    Hint --> Planned: picked in the 10-day plan
    Hint --> Waiting: not used this year (kept)
    Planned --> Bought: ✓ bought
    Planned --> Nudge: 1 day left, not bought
    Nudge --> Bought
    Bought --> Given: ✓ given → history
    Given --> [*]
```

## 4. A user's first month (story)
1. **Week 1:** adds 9 friends and their birthdays from the group chat; downloads the calendar file as a backup.
2. **Week 2:** at a café a friend says "I'd love to learn climbing". Whispers it on the spot.
3. **Week 3:** the first 10-day reminder: two hints for Mira make the plan easy, €18 instead of a random €25 gift box.
4. **Week 4:** Mira says "you remembered!". The user shares their own wish list link in the group chat before their own birthday.
