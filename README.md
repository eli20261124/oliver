# Oliver

> *"To plant an olive tree is to believe in tomorrow."*
> *「種下一棵橄欖樹，是對明日的信仰。」*

---

## English · 英語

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
├── index.html              # App shell
├── style.css               # Full visual system (responsive, print)
├── app.js                  # State, rendering, filtering, lazy loading
├── data.json               # Core root metadata (20 roots)
├── extended_data.json      # Deep treasury (1 800 terms, grouped by prefix)
├── build_treasury_data.js  # Generator — run with Node.js
└── README.md
```

---

---

## 繁體中文 · Traditional Chinese

## Oliver 是誰？

**Oliver** 這個名字源自拉丁文 *Olivarius*，意指「橄欖樹的守護者」。橄欖樹在三千年的人類文明中，始終是**和平、智慧與長壽**的象徵。Oliver 這款應用程式懷抱同樣的初心：成為一位耐心、溫暖、學識淵博的語言學習夥伴，陪你走進語言的結構深處。

Oliver 不是背單字軟體。它是一座**語言寶庫**——一部涵蓋 200 個拉丁語根的結構性地圖集，而這些語根正是英語與所有主要羅曼語系的文法骨架。Oliver 不要求你死背孤立的單字；它揭示詞彙背後的*邏輯*：一旦看見語根，陌生的詞語便自然變得可讀、可解。

---

## 為什麼是拉丁語根？

掌握 Oliver 中的 200 個核心拉丁語根，你將能解讀以下語言中 **60–80% 的學術、科學與專業詞彙**：

| 語言 | 覆蓋率估算 |
|---|---|
| 英語 | 約 60% 的學術／專業詞彙 |
| 西班牙語 | 約 80% 的文學與正式詞彙 |
| 法語 | 約 78% 的高教育程度散文 |
| 義大利語 | 約 82% 的同源詞結構重疊 |
| 葡萄牙語 | 約 76% 的正式／學術詞彙 |

單一語根 **SPEC**（觀察）就能同時解鎖 *inspect*、*spectacle*、*perspective*、*retrospect*、*espectáculo*、*spectateur*、*spettacolo*、*espetáculo*。Oliver 讓這種跨語言的規律變得清晰可見，幾分鐘便能內化。

---

## Oliver 為誰而設計？

Oliver 是為嚴肅看待語言學習的人所建：

- **多語者**——系統性地在羅曼語系之間搭建橋梁
- **研究生與學術研究者**——需要快速解讀學術文本
- **醫療與法律專業人士**——其專業詞彙以拉丁語根為主
- **TOEFL / GRE / IELTS 考生**——希望真正掌握高階詞彙，而非僅靠辨識
- **語言教育工作者**——尋求以詞源學為基礎的參考工具
- **任何人**——對連結半個人類詞彙的隱形文法感到好奇者

---

## 功能特色

### 大矩陣——五語並列一覽
每個拉丁語根以水平五欄呈現：英語・西語・法語・義語・葡語。每筆詞條並排顯示單字、詞性與情境定義，讓同源詞族一目了然。

### 前綴實驗室 Prefix Lab
全域篩選列列出語料庫中所有已確認的前綴（*con-*、*ex-*、*trans-*、*sub-*、*pro-*……）。啟用某一前綴，畫面即聚焦於帶有該前綴的語根，讓你以語素族群為單位進行系統性學習。

### 深度寶庫 Deep Dive
每個語根可展開，呈現最多 90 筆按前綴分組的進階詞彙，附有**難度分層**（L1 / L2 / L3）與完整繁體中文雙語注解。

### 同源詞高亮 Cognate Highlighting
游標停留在任一單字上，對應的五語同源詞將以 0.3 秒柔光同步浮現，範圍精準鎖定當前語根，不干擾其他內容。

### 雙語介面（EN / 中文繁體）
常駐語言切換鈕可在英語與繁體中文之間即時切換所有語義注解；偏好設定儲存於 `localStorage`，重整頁面後依然保留。

### 學科導航側欄
可折疊側欄將語根分組為九大語義領域：*Imperium、Scientia、Cognitio、Chronos、Logos、Fabrica、Aequitas、Natura、Societas*。

### 隨機模式 Roulette
🎲 按鈕隨機浮現一個語根及其詞源與趣聞，適合日常輕鬆接觸。

### 全裝置響應式設計
- **桌機（≥ 769 px）**：完整五語矩陣，支援同源詞游標互動。
- **手機（≤ 768 px）**：每個語根以白色卡片呈現；前綴列變為可橫滑排列；深度寶庫在卡片內展開，平滑推移下方內容。

### 匯出功能
- **Anki CSV 匯出**，供間隔重複複習。
- **列印宣言模式**，生成整潔的可印刷參考頁。

---

## 技術架構

| 層級 | 技術 |
|---|---|
| 前端 | 純 HTML5、CSS3、ES2020 JavaScript |
| 資料 | 靜態 JSON（`data.json`、`extended_data.json`）|
| 字型 | Playfair Display（語根標題）・Inter（介面）|
| 部署 | GitHub Pages——零後端、零依賴 |
| 在地化 | 記憶體內雙語物件 + `localStorage` 持久化 |
| 資料生成 | Node.js 生成器（`build_treasury_data.js`）|

無框架。無建置步驟。無追蹤器。任何裝置即開即用。

---

## 本機啟動

```bash
git clone https://github.com/eli20261124/oliver.git
cd oliver
npx serve .
# 或
python3 -m http.server 5500
# 開啟 http://localhost:5500
```

---

## 重新生成資料

```bash
node build_treasury_data.js
```

將重新寫入 `data.json`（20 個核心語根）與 `extended_data.json`（1,800 筆附難度分層與同源鍵的深度詞彙）。

---

## 專案結構

```
oliver/
├── index.html              # 應用程式殼層
├── style.css               # 視覺系統（響應式、列印）
├── app.js                  # 狀態、渲染、篩選、懶載入
├── data.json               # 核心語根資料（20 個語根）
├── extended_data.json      # 深度寶庫（1,800 筆詞條）
├── build_treasury_data.js  # 生成器腳本（Node.js）
└── README.md
```

---

## License · 授權條款

MIT License · MIT 授權

Copyright (c) 2026 Oliver Contributors
版權所有 © 2026 Oliver Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

特此免費授予任何取得本軟體及相關文件檔案（「軟體」）副本的人，不受限制地處理本軟體的權利，包括但不限於使用、複製、修改、合併、發布、散布、再授權及／或銷售本軟體副本的權利，並允許被提供本軟體的人員在符合以下條件的情況下這樣做：

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

上述版權聲明及本授權聲明應包含於本軟體的所有副本或重要部分中。

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

本軟體係「依現狀」提供，不附帶任何明示或暗示的保證，包括但不限於對適銷性、特定用途適用性及非侵權性的保證。在任何情況下，作者或版權持有人均不對任何索賠、損害或其他責任承擔責任，無論是在合約訴訟、侵權行為或其他方面，均源於、出自或與本軟體或本軟體的使用或其他交易有關。
