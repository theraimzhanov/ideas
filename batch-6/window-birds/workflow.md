# 🐦 Window Birds — full workflow

## 1. Screen map
```mermaid
flowchart TD
    Open([Open app]) --> Pack{Pack chosen?}
    Pack -- No --> Choose[Pick a region pack]
    Choose --> Start
    Pack -- Yes --> Start[1 · Start a count]
    Start --> Count[2 · Counting, 10:00 timer]
    Count -- + / − --> Count
    Count -- new bird --> Add[3 · Size + colour → matches]
    Add -- pick / not sure --> Count
    Count -- time up / end --> Sum[4 · Count done]
    Sum --> Life[5 · Life list]
    Life --> Season[6 · Season & CSV]
```

## 2. Adding a new bird (what the code does)
```mermaid
sequenceDiagram
    actor You
    participant UI as app.js
    participant P as pick.js
    participant C as count.js
    participant L as life.js
    You->>UI: size = sparrow, colour = yellow
    UI->>P: match(pack, "sparrow", "yellow", month 12)
    P-->>UI: Great tit, Greenfinch, Goldfinch (oriole: summer → hidden)
    You->>UI: Great tit
    UI->>C: tally["great-tit"] = 1
    C-->>UI: 14 birds so far
    Note over C: count ends at 08:20
    C->>L: new species? great-tit not in life
    L-->>UI: ⭐ new · life list 13 → 14
```

## 3. Matching filter
```mermaid
flowchart LR
    A[30 birds] --> M{seen in December?}
    M -- no --> H1[hidden: 6 summer birds]
    M -- yes --> S{size = sparrow?}
    S -- no --> H2[hidden]
    S -- yes --> K{has yellow?}
    K -- yes --> R[3 matches]
    K -- no --> H3[hidden]
```

## 4. A count's states
```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Counting: start (Wake Lock on)
    Counting --> Adding: new bird
    Adding --> Counting: picked / not sure
    Counting --> Done: 10:00 or end
    Done --> Saved: tally + new species
    Saved --> [*]
```

## 5. A student's first two months (story)
1. **Late October:** counts from the dorm window before class. Sees "brown birds" and "pigeons": 4 species, all named by size + colour.
2. **November:** learns tree sparrow vs house sparrow from the hint line; adds starlings and a blackbird on a park bench count.
3. **Early December:** a yellow-and-black bird at the feeder → Great tit, first ⭐ in weeks. Life list 14.
4. **Class report:** exports the CSV (52 rows) for an ecology assignment; the season chart shows they notice more every week from the same window.
