# 👵 Ask Grandma — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Any{Any people?}
    Any -- No --> AddP[Add a person]
    AddP --> Fam
    Any -- Yes --> Fam[1 · Family]
    Fam -- Prepare a call --> Pick[2 · Pick 3 questions]
    Pick --> Call[3 · During the call]
    Call --> Ask{They agree<br/>to recording?}
    Ask -- Yes --> Rec[● Record]
    Ask -- No --> Type[Write notes instead]
    Rec --> Next{More questions?}
    Type --> Next
    Next -- Yes --> Call
    Next -- No --> Ans[4 · Saved answers]
    Ans -- Add to storybook --> Book[5 · Storybook]
    Book -- Print --> PDF[PDF / paper]
    Fam -- Do you know? tab --> Quiz[6 · Quiz]
    Quiz -- each NO --> Pick
```

## 2. Recording an answer (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Call screen
    participant MR as MediaRecorder
    participant IDB as IndexedDB
    participant LS as localStorage
    You->>UI: tap ● (after asking permission)
    UI->>MR: getUserMedia({audio}) → start()
    MR-->>UI: data chunks every second
    You->>UI: Next question
    UI->>MR: stop()
    MR-->>UI: Blob (audio/webm, 4:12)
    UI->>IDB: put({id: au16, blob})
    UI->>LS: answers.push({asan, job01, au16, 252 s})
```

## 3. From answers to a book
```mermaid
flowchart LR
    A[(answers)] --> G[group by theme]
    G --> O[order chapters<br/>childhood → … → recipes]
    O --> P[page per story<br/>title · who · when · quote]
    P --> H[storybook HTML]
    H --> PR[print.css → Save as PDF]
```

## 4. A user's first month (story)
1. **Week 1:** takes the quiz and scores 9/20. Doesn't know how the grandparents met!
2. **Week 2:** calls Grandma Nura with 3 "love story" questions. A 20-minute call instead of the usual 3 minutes.
3. **Week 3:** Grandpa Asan tells the "bricks and new shoes" story. They both laugh.
4. **Week 4:** prints the first chapters for the family dinner. Quiz score: 13/20.
