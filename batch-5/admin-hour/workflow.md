# 📋 Admin Hour — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Stack[1 · The stack]
    Stack -- + --> Add[2 · Quick add]
    Add --> Stack
    Urgent([🔔 deadline in 3 days]) --> Stack
    Weekly([🔔 Sunday 18:00]) --> Boss[3 · Admin Hour starts]
    Stack -- ⚔️ --> Boss
    Boss -- Start --> Fight[4 · The fight]
    Fight -- all done or 30:00 --> Win[5 · Victory]
    Win --> Stack
    Stack -- ⚙️ --> Set[6 · Settings]
```

## 2. Planning the 30 minutes (what the code does)
```mermaid
sequenceDiagram
    participant S as session.js
    participant K as stack.js
    S->>K: open tasks by due date
    K-->>S: phone 5 (14 Dec), trial 5 (16 Dec), scholarship 40 (20 Dec), CV 30…
    S->>S: phone 5 → total 5
    S->>S: trial 5 → total 10
    S->>S: scholarship 40 > 30 → split 2 × 20, take part 1 → total 30
    S->>S: 30 = limit → stop
    S-->>S: boss health = 30
```

## 3. A task's life
```mermaid
stateDiagram-v2
    [*] --> InStack: quick add
    InStack --> Urgent: deadline ≤ 3 days (one reminder)
    InStack --> Planned: picked for Admin Hour
    Urgent --> Planned
    Urgent --> Done: done any time
    Planned --> Done: ticked in the fight (boss − minutes)
    Planned --> InStack: not finished → next week, first in line
    Done --> InStack: repeat (next month / year)
    Done --> [*]
```

## 4. A user's first month (story)
1. **Week 1:** adds 12 tasks from the starter list and their head in 10 minutes. Feels lighter at once.
2. **Week 2:** first Admin Hour: phone bill, bank address change, dentist booked. The boss is silly, but it works.
3. **Week 3:** the library-book reminder (3 days) saves a late fee; the scholarship form is split into 2 Sundays.
4. **Week 4:** 4 Sundays in a row. The free trial is cancelled before it charges; the stack is down to 6 tasks.
