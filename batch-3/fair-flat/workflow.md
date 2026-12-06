# 🧽 Fair Flat — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> How{How did you open it?}
    How -- plain link, no flat yet --> Setup[3 · Set up the flat]
    Setup --> Share[4 · Share QR / link]
    Share --> Week
    How -- "#f=… flat link" --> Import[Import flat<br/>→ which one is you?]
    Import --> Week
    How -- "#u=… update link" --> Merge[Add ticks ✓<br/>"Ben's update added"]
    Merge --> Week
    How -- normal visit --> Week[1 · This week]
    Week -- tick done --> Upd[5 · Send update to flat chat]
    Week -- Rota tab --> Rota[2 · Rota]
    Rota -- Ask for a swap --> Swap[swap message]
    Week -- Fair tab --> Fair[6 · Is it fair?]
```

## 2. Sharing without a server
```mermaid
sequenceDiagram
    actor Ben
    participant P1 as Ben's phone
    participant Chat as Flat group chat
    participant P2 as Chen's phone
    Ben->>P1: set up Flat 4B
    P1->>P1: JSON → compress → #f=… link + QR
    P1->>Chat: share link
    Chat->>P2: Chen opens link
    P2->>P2: decode #f → save flat, "I'm Chen"
    Note over P1,P2: both calculate (person + week) % 4 → same rota
    Ben->>P1: ✓ bins done
    P1->>Chat: "✅ Ben: bins done" + #u=… link
    Chat->>P2: Chen taps it
    P2->>P2: done = done ∪ update → chart updated
```

## 3. Rota maths
```mermaid
flowchart LR
    S[start Monday<br/>26 Oct] --> W["week index = floor(days / 7)<br/>30 Nov → 5"]
    W --> C["chore = chores[(person + week) % 4]"]
    P[Ben = person 1] --> C
    C --> R["(1 + 5) % 4 = 2 → 🗑️ Bins"]
```

## 4. A flat's first month (story)
1. **Week 1:** Ben sets up Flat 4B and shares the QR in the kitchen. Everyone scans it in 2 minutes.
2. **Week 2:** Dana forgets the kitchen; the Fair tab shows it quietly. They talk, and she swaps week 3 with Chen.
3. **Week 4:** updates in the chat become a habit: "✅ Aida: bathroom done".
4. **Week 6:** no more "I always do the bins!" arguments. The chart shows everyone is at 4–6 of 6.
