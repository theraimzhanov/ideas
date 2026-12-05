# 🦜 Parrot Practice — full plan

## 1. One-sentence pitch
**Parrot Practice shows you a useful sentence, you say it out loud, and the browser's speech recognition shows which words it understood (green) and missed (red), so you can practise speaking as many times as you want without anyone listening.**

## 2. Who it's for
A student learning English (or another language) who can read and write OK but freezes when speaking, because they're afraid of making mistakes in front of people.

## 3. Why it works (from the research)
- Learners say **speaking is the most important skill and also their weakest**.
- Language apps have high dropout ("app attrition"), and many apps focus on tapping and reading, not speaking.
- In one study (co-authored by app staff), a month of practising speaking with an AI system raised learners' **speaking confidence**.
- → A private, judgement-free place to speak out loud, with instant feedback word by word.
- Sources: [research.md → Language](../research.md#9-language-learning)

**Honest limits:** speech recognition is not a pronunciation teacher. It can miss correct words (noise, accent) and accept imperfect ones. The app says "words the computer understood", never "your pronunciation is X% correct".

## 4. Tech stack (all free)
| Part | Tool |
|---|---|
| Page + style | HTML, CSS |
| Logic | Plain JavaScript (`app.js`, `speech.js`, `compare.js`, `packs.js`, `progress.js`) |
| Speech → text | **Web Speech API** `SpeechRecognition` (Chrome, Edge; Safari support is limited and varies) |
| Text → speech ("Listen") | `speechSynthesis` (works in all modern browsers) |
| Saving | `localStorage` |
| Hosting | GitHub Pages (HTTPS, needed for the mic) |

**Privacy note:** in Chrome, speech recognition is usually done by an **online speech service**, so audio may be sent to the browser maker's servers. Tell users this on the first screen. The app itself stores **only text**, never audio.

## 5. Features
**Version 1 (must have)**
1. Target language + helper language (start: English with Russian translations; packs are just JSON, so others are easy to add).
2. 3 phrase packs × 20 phrases: Café & shop, Travel, Job interview. Plus "My phrases" (add your own).
3. Practice screen: phrase, translation, 🔊 Listen (normal + slow), 🎤 tap to speak.
4. Word check: each target word green/red, what the app heard, score `x / y`, tips for common sounds.
5. "Mastered" = all words matched once (or 2 times, setting).
6. Daily goal (5 phrases), streak.
7. Progress: mastered count, tries, words you often miss (tap → phrases with that word), sentences spoken this week.
8. **Type mode fallback** when the browser has no speech recognition or the mic is blocked.

**Version 2**
- More packs and languages; packs made by teachers (import JSON).
- Shadowing mode: listen, then repeat straight away, sentence by sentence.
- Record and replay your own voice (MediaRecorder).

## 6. Comparing words (`compare.js`)
1. **Normalise** both texts: lowercase, remove punctuation (`,.?!`), turn numbers into words if needed ("3" → "three"), handle contractions ("I'm" = "I am").
2. Split into words.
3. Align with **LCS** (longest common subsequence, a classic small dynamic-programming algorithm, ~20 lines) to find which target words appear in order in what was heard.
4. Target words in the LCS → ✅, others → ❌.
5. Also try the recognizer's alternatives (`maxAlternatives = 3`) and keep the best score.

```js
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.maxAlternatives = 3;
recognition.onresult = e => {
  const options = [...e.results[0]].map(a => a.transcript);
  const best = options.map(t => compare(target, t)).sort((a,b) => b.score - a.score)[0];
  showResult(best);
};
```

## 7. Data (`localStorage` key `parrot`)
```js
{
  lang: { target: "en-US", helper: "ru" },
  phrases: {                               // progress per phrase id
    "cafe-15": { tries: 3, best: 8, of: 8, mastered: "2026-12-05" }
  },
  missed: { "with": 9, "three": 6 },       // word → times missed
  days: { "2026-12-05": 4 },               // phrases practised per day
  custom: [ { id: "my-1", text: "I'm studying computer science.", helper: "Я изучаю информатику." } ]
}
```
Packs live in `packs.js` (not in storage): `{ id, emoji, name, phrases: [{ id, text, helper }] }`.

## 8. File structure (app repo)
```
parrot-practice/
├── index.html   ← views: today, speak, result, type mode, progress, settings
├── style.css
├── app.js
├── packs.js     ← phrase packs (EN + RU)
├── speech.js    ← SpeechRecognition + speechSynthesis wrappers, feature detection
├── compare.js   ← normalise + LCS word alignment
├── tips.js      ← sound tips (th, v/w, final consonants…)
└── progress.js  ← mastered, streak, missed words
```

## 9. Build in parts (~2 weeks, ~1 h/day)
### Part 1: Phrases + Listen (days 1–2)
- [ ] `packs.js` with 3 × 20 phrases (write simple, useful ones; check translations with a teacher/friend).
- [ ] Practice screen with `speechSynthesis` Listen + slow (`rate = 0.7`).
- ✅ Done when you can browse phrases and hear them.

### Part 2: Speech recognition (days 3–4)
- [ ] Feature detection: `window.SpeechRecognition || window.webkitSpeechRecognition`.
- [ ] Tap mic → listen → show raw text. Handle errors (no-speech, not-allowed).
- ✅ Done when your speech shows up as text in Chrome.

### Part 3: Word comparison (days 5–7)
- [ ] `normalise()`, LCS alignment, green/red words, score, alternatives.
- [ ] Unit-test `compare()` with 10 example pairs in the console.
- ✅ Done when "could I half a coffee we milk please" marks *have* and *with* red.

### Part 4: Progress + goal (days 8–9)
- [ ] Mastered, tries, daily goal dots, streak, missed words.

### Part 5: Type mode (day 10)
- [ ] If no recognition or mic denied → type box + same compare.

### Part 6: Tips + my phrases (days 11–12)
- [ ] Tips for common problem sounds; add/edit own phrases.

### Part 7: Polish & publish (days 13–14)
- [ ] Privacy note, browser support note, GitHub Pages, README.

## 10. Risks & fixes
| Risk | Fix |
|---|---|
| Browser doesn't support recognition (Safari/Firefox) | Type mode + "open in Chrome/Edge" note |
| Recognition misses correct words (accent, noise) | Say "words the computer understood"; use alternatives; quiet place tip; never shame |
| Privacy of voice | Explain online speech service; store text only |
| Wrong translations | Keep phrases simple; have a native speaker check |
| Numbers/contractions mismatch | Normalisation rules + tests |

## 11. Demo idea
Say "Could I have a coffee with milk, please?" badly on purpose → 6/8 with red words → listen slowly → say it again → 8/8 "Nailed it!".

➡️ [screens.md](screens.md) · [workflow.md](workflow.md)
