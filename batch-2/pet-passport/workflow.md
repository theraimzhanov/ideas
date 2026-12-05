# 🐾 Pet Passport — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Any{Any pets?}
    Any -- No --> AddPet[Add pet form<br/>name, species, born, photo]
    AddPet --> Pets
    Any -- Yes --> Pets[1 · My pets]
    Pets -- "+" --> AddPet
    Pets -- tap pet --> Passport[2 · Pet passport]
    Passport -- + care item --> AddCare[3 · Add care item]
    AddCare --> Passport
    Passport -- tap care item --> Done[5 · Mark as done]
    Done --> Passport
    Passport -- Add all to calendar --> Cal[4 · Calendar export]
    Cal -- Download .ics --> Phone[[Phone calendar app]]
    Passport -- Weight --> Weight[6 · Weight & history]
    Weight -- Print --> Print[[Printed passport]]
    Pets -- Upcoming tab --> Upcoming[Next 30 days, all pets]
```

## 2. How reminders reach you without a server
```mermaid
sequenceDiagram
    actor You
    participant UI as Pet Passport
    participant ICS as ics.js
    participant Cal as Phone calendar
    You->>UI: Add all to my calendar
    UI->>ICS: for each care item: nextDue()
    ICS->>ICS: 3 events per item (−1 month, −1 day, due day)
    ICS-->>UI: text/calendar Blob
    UI->>You: download mochi-care.ics
    You->>Cal: open file → Add all
    Note over Cal: Website can be closed now.<br/>The calendar app sends the reminders.
    Cal-->>You: 🔔 "Mochi: deworming tomorrow"
    You->>UI: Mark as done
    UI->>UI: next due moves forward
    You->>UI: download again for the new dates
```

## 3. Life of one care item
```mermaid
stateDiagram-v2
    [*] --> OK: added (last done + interval)
    OK --> Soon: 30 days before due
    Soon --> Late: due date passed
    Soon --> OK: marked done
    Late --> OK: marked done
```

## 4. Data flow
```mermaid
flowchart LR
    A[Pet form + photo] --> DB[(localStorage<br/>petPassport.pets)]
    B[Care items + done history] --> DB
    C[Weight entries] --> DB
    DB --> N[care.js<br/>next due + status]
    N --> L[Pets list / Upcoming]
    N --> P[Passport schedule]
    N --> I[ics.js → .ics file]
    DB --> W[SVG weight chart]
```

## 5. A user's first month (story)
1. Day 1: adopts a kitten, adds "Mochi" with a photo; adds the vet's schedule (vaccine yearly, deworming every 3 months, flea monthly).
2. Downloads the calendar file → 9 reminders appear in the phone calendar.
3. Day 27: phone says "Mochi: flea treatment tomorrow". Next day: does it, marks it done in the app, downloads the updated file.
4. Vet visit: shows the printed passport with all dates and the weight chart. The vet is happy.
