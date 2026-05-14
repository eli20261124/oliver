# Oliver

> *"To plant an olive tree is to believe in tomorrow."*

---

## Who Is Oliver?

The name **Oliver** traces its roots to the Latin *Olivarius* — one who tends the olive grove. The olive tree has stood for three thousand years as the enduring symbol of **Peace, Wisdom, and Longevity** across civilisations. Oliver the app carries the same intention: to be a patient, warm, and deeply knowledgeable companion as you journey through the architecture of language.

Oliver is not a flashcard app. It is a **Linguistic Treasury** — a structured atlas of the 200 Latin roots that form the skeletal grammar of English and every major Romance language. Instead of drilling isolated words, Oliver reveals the *logic* behind vocabulary: once you see the root, words cease to be foreign and become legible.

---

## Why Latin Roots?

By mastering the 200 core Latin roots housed in Oliver, you gain the ability to decode **60–80% of academic, scientific, and professional vocabulary** across:

| Language | Coverage Estimate |
|---|---|
| English | ~60% of academic/professional vocabulary |
| Spanish | ~80% of literary and formal vocabulary |
| French | ~78% of educated prose |
| Italian | ~82% structural cognate overlap |
| Portuguese | ~76% formal/academic vocabulary |

A single root like **SPEC** (to observe) unlocks *inspect*, *spectacle*, *perspective*, *retrospect*, *espectáculo*, *spectateur*, *spettacolo*, and *espectáculo* simultaneously. Oliver makes this cross-language pattern recognition visible and learnable in minutes.

---

## Who Is Oliver For?

Oliver was designed for people who think rigorously about language:

- **Polyglots** building systematic bridges between their Romance languages
- **Graduate students and researchers** who need to decode academic prose rapidly
- **Medical and legal professionals** whose lexicon is predominantly Latinate
- **TOEFL / GRE / IELTS candidates** working to own high-register vocabulary, not merely recognise it
- **Language educators** who want a reference tool grounded in etymology rather than rote frequency lists
- **Anyone** curious about the invisible grammar connecting half of human vocabulary

---

## Features

### Grand Matrix — 5 Languages at a Glance
Each Latin root is presented as a horizontal five-column panel: English · Spanish · French · Italian · Portuguese. Every entry shows the **word**, **part of speech**, and **contextual definition** side by side, revealing cognate families at a single glance.

### Prefix Lab
A global filter bar surfaces all attested prefixes across the corpus (*con-*, *ex-*, *trans-*, *sub-*, *pro-*, …). Activating a prefix instantly collapses the view to only the roots that carry that prefix, letting you study morphological families as a cohesive cluster.

### Deep Dive Treasury
Each root can be expanded to reveal up to 90 grouped deep-vocabulary entries organised by prefix cluster. Entries carry **difficulty tiers** (L1 / L2 / L3) and full bilingual Traditional Chinese annotations for learners who benefit from a parallel-language bridge.

### Cognate Highlighting
Hovering over any word in the matrix softly illuminates every cognate sibling across the five languages using a 0.3 s ambient glow. The highlight is scoped to the current root entry, so the visual signal is precise and never distracting.

### Bilingual Interface (EN / 中文繁體)
A persistent language toggle switches all semantic annotations, group logic-hints, and deep-dive descriptions between English and Traditional Chinese. The preference is saved to `localStorage` and survives page reloads.

### Department Navigation
A collapsible sidebar groups roots into nine semantic domains — *Imperium*, *Scientia*, *Cognitio*, *Chronos*, *Logos*, *Fabrica*, *Aequitas*, *Natura*, *Societas* — enabling thematic study sessions.

### Roulette Mode
The 🎲 dice button surfaces a random root with its etymology and a trivia fact, useful for casual daily exposure outside of structured study sessions.

### Universal Responsive Design
- **Desktop (≥ 769 px):** Full five-language matrix with cognate hover interactions.
- **Mobile (≤ 768 px):** Each root entry becomes a clean white card (10 px radius, soft drop shadow). Languages stack vertically with flag · code · word · definition. The Prefix Lab becomes a horizontally swipeable row that never wraps. Deep Dive expands in-card, pushing subsequent cards down smoothly.

### Export
- **Anki CSV export** for importing roots into spaced-repetition review.
- **Print Manifesto** mode strips the UI and produces a clean, pageable reference sheet.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla HTML5, CSS3, ES2020 JavaScript |
| Data | Static JSON (`data.json`, `extended_data.json`) |
| Typography | Playfair Display (serif roots) · Inter (UI) |
| Hosting | GitHub Pages (zero backend, zero dependencies) |
| Localisation | In-memory bilingual objects + `localStorage` persistence |
| Data generation | Node.js generator script (`build_treasury_data.js`) |

No frameworks. No build step. No trackers. Opens instantly on any device.

---

## Getting Started Locally

```bash
git clone https://github.com/<your-username>/oliver.git
cd oliver
# Any static server works — e.g.:
npx serve .
# or
python3 -m http.server 5500
# then open http://localhost:5500
```

---

## Data Regeneration

The treasury data is produced by a deterministic Node.js script. Run it after adding new roots to `build_treasury_data.js`:

```bash
node build_treasury_data.js
```

This rewrites `data.json` (20 core root entries) and `extended_data.json` (20 × 90 deep-vocabulary entries with difficulty tiers and cognate keys).

---

## Project Structure

```
oliver/
├── index.html            # App shell
├── style.css             # Full visual system (responsive, print)
├── app.js                # State, rendering, filtering, lazy loading
├── data.json             # Core root metadata (20 roots)
├── extended_data.json    # Deep treasury (1 800 terms, grouped by prefix)
├── build_treasury_data.js# Generator — run with Node.js
└── README.md
```

---

## License

MIT © Oliver Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software, and to permit persons to whom the software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
