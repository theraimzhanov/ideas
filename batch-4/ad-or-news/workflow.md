# 📰 Ad or News? — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Today[1 · Today]
    Today -- Start today's 5 --> Sort[2 · Sort the post]
    Sort -- wrong --> Clue[3 · The clue]
    Sort -- right --> Spot[4 · Spotted!]
    Clue -- Next post --> More{5 done?}
    Spot -- Next post --> More
    More -- No --> Sort
    More -- Yes --> Sum[5 · Round summary]
    Sum -- Done --> Today
    Today -- 🧠 tab --> Hab[6 · My habits]
    Today -- already played today --> Sum
```

## 2. One post (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant R as round.js
    participant P as posts.js
    participant S as storage.js
    participant UI as screen
    R->>P: today's 5 (seeded by date)
    P-->>R: ad-031 (type: ad)
    R->>UI: draw post card + 4 boxes
    You->>UI: drag card to 📰 News
    UI->>R: pick = "news"
    R->>R: ok = (pick == type) → false
    R->>S: save {id, pick, ok}, byType.ad = [18, 25], mixups["ad→news"] + 1
    R->>UI: ring around "Sponsored" + clue text + habit ②
```

## 3. Choosing tomorrow's 5
```mermaid
flowchart LR
    D[date] --> Seed[seeded random]
    Seed --> Pick[pick 5 posts not seen in 30 days]
    Pick --> Rule{at least 1 ad and 1 fake?}
    Rule -- no --> Pick
    Rule -- yes --> Mix[most common mix-up: ad→news ×5]
    Mix --> Swap[swap one post for an extra ad]
    Swap --> Five[tomorrow's 5]
```

## 4. Streak
```mermaid
stateDiagram-v2
    [*] --> Waiting
    Waiting --> Played: finish today's 5
    Played --> Waiting: next day starts (streak kept)
    Waiting --> Broken: a whole day missed
    Broken --> Played: play again (streak = 1)
```

## 5. A user's first month (story)
1. **Week 1:** gets 3 of 5 most days. Ads that look like science news fool them every time.
2. **Week 2:** starts checking the top corner for "Sponsored" or "Partner" before reading. Ads go from 50% to 70%.
3. **Week 3:** opinion columns are now the weak spot; the habits page shows Opinion 63%, so they learn the "I think" / "Column" signs.
4. **Week 4:** a "school holidays cancelled" message goes round the class group chat. They search it first, find no other source and tell their friends it's fake.
