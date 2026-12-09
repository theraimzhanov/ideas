# ⚖️ Atom Balance — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Lv[1 · Levels]
    Lv -- Continue --> Bal[2 · Balance]
    Bal -- + / − --> Bal
    Bal -- tap a subscript --> Lock[3 · Padlock]
    Lock -- Got it --> Bal
    Bal -- 💡 Hint --> Hint[4 · Hint<br/>−1 star]
    Hint --> Bal
    Bal -- all level --> Gcd{Common factor?}
    Gcd -- Yes --> Simp[Simplify: divide all by 2]
    Simp --> Bal
    Gcd -- No --> Done[5 · Balanced!]
    Done -- Next --> Unl{7 of 10 done?}
    Unl -- Yes --> New[next level unlocked]
    Unl -- No --> Bal
    Lv -- 📊 --> Prog[6 · Progress]
```

## 2. Pressing + (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Balance screen
    participant P as parse.js
    participant B as balance.js
    You->>UI: + under O₂ (1 → 2)
    UI->>P: parse("CH4"), parse("O2"), parse("CO2"), parse("H2O")
    P-->>UI: {C:1,H:4}, {O:2}, {C:1,O:2}, {H:2,O:1}
    UI->>B: totals([1,2,1,2])
    B-->>UI: left {C:1,H:4,O:4} · right {C:1,H:4,O:4}
    UI->>B: balanced? and gcd(1,2,1,2) = 1
    B-->>UI: yes
    UI-->>You: all seesaws green → ⚖️ Balanced!
```

## 3. Parsing a formula with brackets
```mermaid
flowchart LR
    F["Ca(OH)2"] --> T[read symbols: Ca, (, O, H, ), 2]
    T --> S[stack: inside brackets O:1 H:1]
    S --> M[")2" → multiply by 2 → O:2 H:2]
    M --> R["{Ca:1, O:2, H:2}"]
```

## 4. A user's first month (story)
1. **Week 1:** plays level 1 on the bus. Tries to change a subscript twice and reads the padlock both times.
2. **Week 2:** level 2 (burning). Learns "balance oxygen last" from the tricky-elements tip.
3. **Week 3:** level 3 with brackets. Gets Ca(OH)₂ wrong at first, then the atom pictures make the ×2 click.
4. **Week 4:** in a chemistry test, writes 2H₂ + O₂ → 2H₂O without thinking of changing H₂O.
