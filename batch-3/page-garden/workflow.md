# 📚 Page Garden — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Has{Reading a book?}
    Has -- No --> Search[2 · Add a book]
    Search -- found --> Garden
    Search -- not found --> Manual[Add by hand] --> Garden
    Has -- Yes --> Garden[1 · Today's garden]
    Garden -- Read for 10 minutes --> Timer[3 · Reading timer]
    Timer -- done --> Log[4 · Log pages]
    Garden -- Just log pages --> Log
    Log -- Plant them --> Garden
    Log -- Save a quote --> Quotes[6 · Quotes jar]
    Log -- last page reached --> Finished[🎉 Book finished!] --> Shelf[5 · Bookshelf]
    Garden -- Shelf tab --> Shelf
    Garden -- Quotes tab --> Quotes
```

## 2. Searching for a book (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as Search screen
    participant B as books.js
    participant OL as Open Library
    participant LS as localStorage
    You->>UI: type "hobbit"
    UI->>B: wait 300 ms (debounce)
    B->>OL: GET /search.json?q=hobbit&fields=…&limit=5
    OL-->>B: docs: title, author_name, cover_i, pages
    B-->>UI: 5 results
    UI->>OL: load covers (covers.openlibrary.org/b/id/…-M.jpg)
    You->>UI: tap ＋ on The Hobbit
    UI->>LS: books.push({title, author, pages: 310, coverId})
```

## 3. From pages to flowers
```mermaid
flowchart LR
    S[(sessions)] --> T[today's sessions<br/>6 + 30 pages]
    T --> P[pages today = 36]
    P --> F["flowers = floor(36 / 10) = 3"]
    P --> SP["sprout = 36 % 10 = 6 → 4 more pages"]
    S --> C[current page = 124]
    C --> B[progress 124 / 310 = 40%]
    S --> ST[streak: days with 1+ page]
```

## 4. A user's first month (story)
1. **Day 1:** adds *The Hobbit* from Open Library. Reads for one 10-minute timer: 12 pages, 1 flower 🌷.
2. **Week 1:** reads on the bus instead of scrolling. 5-day streak. Saves the dragon quote.
3. **Week 3:** finishes *The Hobbit*. It appears on the shelf as book #10 of 12.
4. **End of month:** the shelf message says ~35 pages a day are needed for the goal, so they add a second timer before bed.
