# 🗂️ Set Gaps — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Sets[1 · My sets]
    Sets -- new --> New[Range 1–640 or a custom list]
    New --> Grid
    Sets -- open --> Grid[2 · The grid]
    Grid --> Almost[3 · Almost done]
    Almost -- find a swap --> Share[4 · My swap QR / link]
    Share -- scan friend --> Match[5 · Match]
    Match -- both confirm --> After[6 · After the swap]
    After --> Grid
```

## 2. Matching two lists, no server (what the code does)
```mermaid
sequenceDiagram
    participant A as Aida's phone
    participant B as Bek's phone
    participant S as swap.js
    A->>A: encode have/doubles → 2 × 640 bits → base64url
    A-->>B: QR / link (#s=football-2026&n=Aida&h=…&d=…)
    B->>S: decode Aida's lists
    S->>S: B gives = B.doubles ∩ A.missing → 12
    S->>S: A gives = A.doubles ∩ B.missing → 9
    S->>S: fair = 9 each; Bek's picks that complete Aida's pages first
    S-->>B: give 9 / get 9 list
    B-->>A: Bek's own QR back (same steps on Aida's phone)
    A->>A: confirm → 521 have, Page 1 complete 🎉
```

## 3. Fair pick
```mermaid
flowchart LR
    G[Bek can give 12] --> P{completes one of Aida's pages?}
    P -- yes --> F[pick first: 4, 11, 17]
    P -- no --> R[then lowest page gap: 23, 29, …]
    F --> N{9 picked?}
    R --> N
    N -- yes --> Done[swap list 9 ↔ 9]
    N -- no --> P
```

## 4. A sticker's states
```mermaid
stateDiagram-v2
    [*] --> Missing
    Missing --> Have: tap / got in a swap
    Have --> Double: tap (×2)
    Double --> Double: ×3, ×4 …
    Double --> Have: given in a swap
    Have --> Missing: undo
```

## 5. A collector's first month (story)
1. **Week 1:** types in 380 stickers with "paste ranges" in 10 minutes instead of ticking one by one. 59%.
2. **Week 2:** shows the QR in class; three friends scan it. Emil and she swap 11 ↔ 11 in the break, and nobody argues about "got, got, need".
3. **Week 3:** the "almost done" view shows 3 pages at 17/20; she asks around for exactly those 9 numbers.
4. **Week 4:** Bek's swap completes Page 1 🎉. 81.4%. The doubles pile is now 39 numbers, all with a purpose.
