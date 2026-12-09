# ⌨️ Type to Learn — full plan

## 1. One-sentence pitch
**Type to Learn turns your own class notes into touch-typing lessons, one sentence at a time, with a finger-colour keyboard, speed and accuracy, and a "fill the gap" mode that hides key words, so every typing session is also a revision session.**

## 2. Who it's for
A student who types with two fingers, writes essays and online exams on a laptop, and never has time for "boring" typing practice because there's always studying to do.

## 3. Why it works (from the research)
- The share of US graduates who took a typing class fell from **44% (2000) to 2.5% (2019)** (teachers' data, reported in the news).
- Young people are fast on **phones** (study of 37,000+ people), but that doesn't prove keyboard skill; experts say it should be practised.
- Claims that "most students type only 13 words a minute" come from one class, so we don't use them.
- → Students still write essays and exams on keyboards. Practising on **your own notes** makes typing time also **study time**, and "fill the gap" adds a recall test (testing effect).
- Sources: [research.md → Typing](../research.md#9-typing-) · [learning science](../research.md#0-the-learning-science-behind-the-batch-)

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS (on-screen keyboard with finger colours) |
| Typing | `keydown` events on the page (laptop); the app is made for laptops, a phone shows "use a keyboard" |
| Logic | Plain JavaScript (`app.js`, `notes.js`, `lesson.js`, `stats.js`, `gaps.js`) |
| Saving | `localStorage` |
| Hosting | GitHub Pages |

## 5. Features
**Version 1 (must have)**
1. **Paste notes**: paste text → split into sentences → lessons of ~5 sentences (about 400 characters).
2. **Typing lesson**: the sentence shows typed letters green, mistakes red, the next key highlighted on the keyboard in its **finger colour**.
3. **Live stats**: words per minute (WPM) and accuracy.
4. **Result**: WPM, accuracy, errors, your **weak keys**.
5. **Fill the gap** mode: key words (long words, numbers, words in **bold** in your notes) are hidden; you type them from memory.
6. **Progress**: WPM chart and a weak-key heatmap on the keyboard.
7. Daily goal: 10 minutes.

**Version 2**
- Home-row warm-up lessons for complete beginners.
- Import a `.txt` or `.md` file.
- Other keyboard layouts (Russian ЙЦУКЕН, Kyrgyz).

**Not doing:** leaderboards, ads, accounts, uploading your notes.

## 6. Data
`localStorage` key `typeToLearn`:
```js
{ notes: [ { id: "bio-cells", title: "Biology: cells", text: "The cell is the basic unit of life. …", words: 412 } ],
  sessions: [ { date: "2026-12-09", note: "bio-cells", lesson: 2, mode: "type",
                chars: 412, secs: 162, keys: 419, errors: 7, wpm: 31, acc: 98 } ],
  missed: { e: 14, r: 9, ",": 8, o: 6, t: 5 } }
```

## 7. Logic
| What | How | Example |
|---|---|---|
| WPM (standard) | `(correct chars / 5) / minutes` | 412 / 5 / 2.7 min = 31 WPM |
| Accuracy | `correct keystrokes / all keystrokes` | 412 / 419 = 98% |
| Lessons | split on `. ! ?`, then group sentences until ~400 chars | 18 sentences → 4 lessons |
| Weak keys | count wrong presses per expected key, top 5 | e 14 · r 9 · , 8 |
| Finger colour | lookup table key → finger (8 fingers + thumbs) | `e` → left middle |
| Gap words | words ≥ 8 letters, numbers, `**bold**` words; max 1 per sentence | "mitochondria" |
| Gap check | case-insensitive; 1 wrong letter allowed for long words | "mitocondria" → ✓ with a note |

## 8. File structure (app repo)
```
type-to-learn/
├── index.html   ← views: notes, paste, lesson, result, gap, progress
├── style.css    ← keyboard + finger colours
├── app.js
├── notes.js     ← save/split notes into lessons
├── lesson.js    ← keydown handling, caret, colours
├── gaps.js      ← choose and check gap words
└── stats.js     ← WPM, accuracy, weak keys (pure functions → easy to test)
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Typing core (days 1–4)
- [ ] Show a sentence, handle `keydown`, green/red letters, caret, backspace.
- ✅ Done when you can type a whole sentence and see correct colours.
### Part 2: Keyboard + stats (days 5–7)
- [ ] On-screen keyboard with finger colours, next-key highlight, live WPM and accuracy.
### Part 3: Notes → lessons (days 8–9)
- [ ] Paste, split, save several notes.
### Part 4: Gap mode (days 10–11)
- [ ] Pick gap words, check answers.
### Part 5: Progress + polish (days 12–14)
- [ ] WPM chart, weak-key heatmap, daily goal, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Notes have strange characters (bullets, emoji, formulas) | Clean the text: replace bullets, curly quotes and dashes; skip lines with formulas |
| Looking at the on-screen keyboard instead of touch-typing | Option to hide the keyboard after week 1 |
| Typing notes ≠ understanding notes | Gap mode makes you recall words, not just copy |
| Phones | A clear message: "this app needs a keyboard" (it's a laptop skill) |
| Boring | Your own content, a daily 10-minute goal, and the WPM line going up |

## 11. Demo idea
Paste biology notes → "4 lessons" → type one sentence with the coloured keyboard → result: 31 WPM, 98% → switch to gap mode: "The ____ is the powerhouse of the cell" → type "mitochondria" from memory ✓.

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
