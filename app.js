'use strict';

/* ================================================================
   Oliver — Root-Expansion Engine
   Pure Vanilla JS. No frameworks. No audio layer.
   ================================================================ */

const LANG_MAP = [
  { code: 'en', flag: '🇺🇸' },
  { code: 'es', flag: '🇪🇸' },
  { code: 'fr', flag: '🇫🇷' },
  { code: 'it', flag: '🇮🇹' },
  { code: 'pt', flag: '🇵🇹' },
];

const DEPT_DOMAINS = {
  imperium: ['power', 'law'],
  scientia: ['medical', 'science'],
  cognitio: ['mind', 'senses'],
  chronos: ['time', 'space'],
  logos: ['language', 'symbols'],
  fabrica: ['production', 'action'],
  aequitas: ['logic', 'measure'],
  natura: ['life', 'environment'],
  societas: ['emotions', 'society'],
};

const DEPT_LABELS = {
  imperium: '🏛️ Imperium',
  scientia: '🩺 Scientia',
  cognitio: '🧠 Cognitio',
  chronos: '⏳ Chronos',
  logos: '🗣️ Logos',
  fabrica: '🛠️ Fabrica',
  aequitas: '⚖️ Aequitas',
  natura: '🌿 Natura',
  societas: '🤝 Societas',
  phonetics: '🔤 Phonetics',
  morphology: '📊 Morphology',
};

const DECK_DEPTS = new Set(['phonetics', 'morphology']);
const MAX_ROOTS = 200;
const UI_LANG_KEY = 'oliver_ui_language';

const state = {
  roots: [],
  activeFilter: null,
  activePrefix: null,
  uiLanguage: 'en',
  expandedRoots: new Set(),
  extendedData: null,
  isExtendedLoading: false,
  extendedLoadError: null,
};

const $rootList = document.getElementById('root-list');
const $hamburger = document.getElementById('hamburger');
const $sidebar = document.getElementById('sidebar');
const $overlay = document.getElementById('sidebar-overlay');
const $diceBtn = document.getElementById('dice-btn');
const $diceBanner = document.getElementById('dice-banner');
const $diceClose = document.getElementById('dice-close');
const $diceRoot = document.getElementById('dice-root');
const $diceTrivia = document.getElementById('dice-trivia');
const $langToggle = document.getElementById('lang-toggle');
const $prefixBar = document.getElementById('prefix-bar');
const $prefixChips = document.getElementById('prefix-chips');
const $prefixClear = document.getElementById('prefix-clear');
const $filterIndicator = document.getElementById('filter-indicator');
const $filterLabel = document.getElementById('filter-label');
const $filterClear = document.getElementById('filter-clear');
const $exportCsvBtn = document.getElementById('export-csv-btn');
const $printBtn = document.getElementById('print-btn');

document.addEventListener('DOMContentLoaded', () => {
  hydrateLanguagePreference();
  fetchRoots();
  bindSidebar();
  bindTopBar();
  bindPrefixBar();
  bindRootListEvents();
  bindExports();
});

async function fetchRoots() {
  $rootList.innerHTML = '<p class="loading">Loading roots...</p>';
  try {
    const res = await fetch('./data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let data = await res.json();
    if (!Array.isArray(data)) throw new Error('data.json must be a JSON array');
    if (data.length > MAX_ROOTS) {
      console.warn(`Oliver: Loaded ${data.length} roots; capping at ${MAX_ROOTS}.`);
      data = data.slice(0, MAX_ROOTS);
    }
    state.roots = data;
    renderPrefixBar();
    refreshFilterIndicator();
    renderRoots();
  } catch (err) {
    $rootList.innerHTML = `<p class="error">Could not load data.json - ${escapeText(err.message)}</p>`;
  }
}

function getVisibleRoots() {
  let list = state.roots;

  if (state.activeFilter && DEPT_DOMAINS[state.activeFilter]) {
    const domains = DEPT_DOMAINS[state.activeFilter];
    list = list.filter((root) => Array.isArray(root.domains) && root.domains.some((d) => domains.includes(d)));
  }

  if (state.activePrefix) {
    list = list.filter((root) => {
      const matrix = Array.isArray(root.prefix_matrix) ? root.prefix_matrix : [];
      return matrix.some((item) => normalizePrefix(item.prefix) === normalizePrefix(state.activePrefix));
    });
  }

  return list;
}

function renderRoots() {
  if (state.activeFilter && DECK_DEPTS.has(state.activeFilter)) {
    $rootList.innerHTML = `<div class="deck-placeholder">${DEPT_LABELS[state.activeFilter]} deck is coming in the next update.</div>`;
    return;
  }

  const list = getVisibleRoots();
  if (!list.length) {
    $rootList.innerHTML = `<p class="empty">${fallbackText('empty_filtered')}</p>`;
    return;
  }

  const frag = document.createDocumentFragment();
  list.forEach((root) => frag.appendChild(buildRootEntry(root)));
  $rootList.innerHTML = '';
  $rootList.appendChild(frag);
}

function buildRootEntry(root) {
  const entry = document.createElement('section');
  entry.className = 'root-entry';
  entry.setAttribute('role', 'listitem');

  const header = document.createElement('div');
  header.className = 'root-header';

  const rootName = document.createElement('span');
  rootName.className = 'root-name';
  rootName.textContent = root.root;

  const etymology = document.createElement('span');
  etymology.className = 'root-etymology';
  etymology.textContent = root.etymology || '';
  header.append(rootName, etymology);

  const semanticBridge = document.createElement('p');
  semanticBridge.className = 'semantic-bridge';
  semanticBridge.textContent = getLocalizedText(root.semantic_bridge, state.uiLanguage) || fallbackText('semantic_bridge_missing');

  const prefixMatrix = buildPrefixMatrix(root.prefix_matrix);
  const branchesGrid = buildBranchesGrid(root);

  const controls = document.createElement('div');
  controls.className = 'deep-dive-controls';
  const deepBtn = document.createElement('button');
  deepBtn.type = 'button';
  deepBtn.className = 'deep-dive-btn';
  deepBtn.dataset.action = 'toggle-deep-dive';
  deepBtn.dataset.root = root.root;

  const expanded = state.expandedRoots.has(root.root);
  deepBtn.setAttribute('aria-expanded', String(expanded));
  deepBtn.textContent = expanded ? fallbackText('collapse_terms') : fallbackText('expand_terms');
  controls.appendChild(deepBtn);

  entry.append(header, semanticBridge, prefixMatrix, branchesGrid, controls);
  if (expanded) entry.appendChild(buildDeepDivePanel(root.root));

  return entry;
}

function buildPrefixMatrix(matrixData) {
  const wrapper = document.createElement('div');
  wrapper.className = 'prefix-matrix';

  if (!Array.isArray(matrixData) || !matrixData.length) {
    const empty = document.createElement('div');
    empty.className = 'deep-state';
    empty.textContent = fallbackText('prefix_matrix_missing');
    wrapper.appendChild(empty);
    return wrapper;
  }

  matrixData.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'prefix-item';

    const prefix = document.createElement('span');
    prefix.className = 'prefix-cell-prefix';
    prefix.textContent = item.prefix || '';

    const word = document.createElement('span');
    word.className = 'prefix-cell-word';
    word.textContent = item.word || '';

    const concept = document.createElement('span');
    concept.className = 'prefix-cell-concept';
    concept.textContent = getLocalizedText(item.concept, state.uiLanguage) || '';

    row.append(prefix, word, concept);
    wrapper.appendChild(row);
  });

  return wrapper;
}

function buildBranchesGrid(root) {
  const grid = document.createElement('div');
  grid.className = 'branches-grid';
  const branchCognateKey = buildCognateKey(root.root, 'core-branch');

  LANG_MAP.forEach(({ code, flag }) => {
    const b = root.branches && root.branches[code];
    if (!b) return;

    const branch = document.createElement('div');
    branch.className = 'branch';
    branch.dataset.lang = code;

    const anchor = document.createElement('div');
    anchor.className = 'branch-anchor';

    const flagEl = document.createElement('span');
    flagEl.className = 'branch-flag';
    flagEl.setAttribute('aria-hidden', 'true');
    flagEl.textContent = flag;

    const langLabel = document.createElement('span');
    langLabel.className = 'branch-lang';
    langLabel.textContent = code.toUpperCase();

    anchor.append(flagEl, langLabel);

    const body = document.createElement('div');
    body.className = 'branch-body';

    const word = document.createElement('span');
    word.className = 'branch-word';
    word.textContent = b.word;
    word.classList.add('cognate-word');
    word.dataset.cognateKey = branchCognateKey;

    const pos = document.createElement('span');
    pos.className = 'branch-pos';
    pos.textContent = b.pos;

    const meaning = document.createElement('span');
    meaning.className = 'branch-meaning';
    meaning.textContent = getLocalizedText(b.meaning, state.uiLanguage) || '';

    body.append(word, pos, meaning);
    branch.append(anchor, body);
    grid.appendChild(branch);
  });

  return grid;
}

function buildDeepDivePanel(rootName) {
  const panel = document.createElement('div');
  panel.className = 'deep-dive-panel';

  if (state.isExtendedLoading && state.extendedData === null) {
    panel.innerHTML = `<div class="deep-state">${escapeText(fallbackText('loading_extended'))}</div>`;
    return panel;
  }

  if (state.extendedLoadError) {
    panel.innerHTML = `<div class="deep-state">${escapeText(state.extendedLoadError)}</div>`;
    return panel;
  }

  const node = state.extendedData && state.extendedData[rootName];
  const groups = node && Array.isArray(node.groups) ? node.groups : [];
  const visibleGroups = state.activePrefix
    ? groups.filter((group) => normalizePrefix(group.prefix) === normalizePrefix(state.activePrefix))
    : groups;

  if (!visibleGroups.length) {
    panel.innerHTML = `<div class="deep-state">${escapeText(fallbackText('treasury_missing'))}</div>`;
    return panel;
  }

  const groupsWrap = document.createElement('div');
  groupsWrap.className = 'deep-groups';

  visibleGroups.forEach((group) => {
    const groupEl = document.createElement('section');
    groupEl.className = 'deep-group';

    const groupHeader = document.createElement('div');
    groupHeader.className = 'deep-group-header';

    const prefix = document.createElement('span');
    prefix.className = 'deep-prefix';
    prefix.textContent = group.prefix || '(Base)';

    const hint = document.createElement('p');
    hint.className = 'deep-logic-hint';
    hint.textContent = getLocalizedText(group.logic_hint, state.uiLanguage) || '';

    groupHeader.append(prefix, hint);

    const termsWrap = document.createElement('div');
    termsWrap.className = 'deep-tags';

    const terms = Array.isArray(group.terms) ? group.terms : [];
    terms.forEach((term) => {
      const card = document.createElement('article');
      const difficulty = normalizeDifficulty(term.difficulty);
      card.className = `deep-term deep-term-${difficulty.toLowerCase()}`;
      const cognateKey = buildCognateKey(rootName, term.cognate_key || deriveCognateToken(term.en));

      const en = document.createElement('div');
      en.className = 'deep-term-en';
      en.textContent = term.en || '';
      en.classList.add('cognate-word');
      en.dataset.cognateKey = cognateKey;

      const cognates = document.createElement('div');
      cognates.className = 'deep-term-cognates';
      const chunks = [
        ['ES', term.es || '-'],
        ['FR', term.fr || '-'],
        ['IT', term.it || '-'],
        ['PT', term.pt || '-'],
      ];

      chunks.forEach(([code, value], idx) => {
        const chunk = document.createElement('span');
        chunk.className = 'cognate-word';
        chunk.dataset.cognateKey = cognateKey;
        chunk.textContent = `${code} ${value}`;
        cognates.appendChild(chunk);

        if (idx < chunks.length - 1) {
          const sep = document.createTextNode(' · ');
          cognates.appendChild(sep);
        }
      });

      const zh = document.createElement('div');
      zh.className = 'deep-term-zh';
      zh.textContent = state.uiLanguage === 'zh_tw' ? `中文釋義：${term.zh_tw || '-'}` : '';

      const lvl = document.createElement('span');
      lvl.className = 'deep-term-level';
      lvl.textContent = difficulty;

      card.append(en, cognates);
      if (state.uiLanguage === 'zh_tw') card.appendChild(zh);
      card.appendChild(lvl);
      termsWrap.appendChild(card);
    });

    groupEl.append(groupHeader, termsWrap);
    groupsWrap.appendChild(groupEl);
  });

  panel.appendChild(groupsWrap);

  return panel;
}

function bindRootListEvents() {
  $rootList.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-action="toggle-deep-dive"]');
    if (!btn) return;
    await toggleDeepDive(btn.dataset.root);
  });

  $rootList.addEventListener('mouseover', (event) => {
    const target = event.target.closest('.cognate-word[data-cognate-key]');
    if (!target) return;
    toggleCognateGlow(target, true);
  });

  $rootList.addEventListener('mouseout', (event) => {
    const source = event.target.closest('.cognate-word[data-cognate-key]');
    if (!source) return;

    const to = event.relatedTarget && event.relatedTarget.closest
      ? event.relatedTarget.closest('.cognate-word[data-cognate-key]')
      : null;
    if (to && to.dataset.cognateKey === source.dataset.cognateKey) return;
    toggleCognateGlow(source, false);
  });

  $rootList.addEventListener('focusin', (event) => {
    const target = event.target.closest('.cognate-word[data-cognate-key]');
    if (!target) return;
    toggleCognateGlow(target, true);
  });

  $rootList.addEventListener('focusout', (event) => {
    const source = event.target.closest('.cognate-word[data-cognate-key]');
    if (!source) return;
    toggleCognateGlow(source, false);
  });
}

async function toggleDeepDive(rootName) {
  if (!rootName) return;

  if (state.expandedRoots.has(rootName)) {
    state.expandedRoots.delete(rootName);
    renderRoots();
    return;
  }

  state.expandedRoots.add(rootName);
  if (state.extendedData === null && !state.isExtendedLoading) {
    await loadExtendedData();
    return;
  }
  renderRoots();
}

async function loadExtendedData() {
  state.isExtendedLoading = true;
  state.extendedLoadError = null;
  renderRoots();

  try {
    const res = await fetch('./extended_data.json');
    if (!res.ok) throw new Error(`Could not load extended_data.json (HTTP ${res.status})`);
    const payload = await res.json();
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('extended_data.json must be an object keyed by root');
    }
    state.extendedData = payload;
  } catch (err) {
    state.extendedLoadError = err.message || 'Failed to load extended data';
  } finally {
    state.isExtendedLoading = false;
    renderRoots();
  }
}

function bindSidebar() {
  $hamburger.addEventListener('click', toggleSidebar);
  $overlay.addEventListener('click', closeSidebar);

  document.querySelectorAll('.dept-item').forEach((item) => {
    const onActivate = (event) => {
      if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.stopPropagation();

      const dept = item.dataset.dept;
      if (!dept) return;

      document.querySelectorAll('.dept-item').forEach((el) => el.classList.remove('active'));
      item.classList.add('active');

      if (item.classList.contains('subdept-item')) {
        item.closest('.has-children').classList.add('active');
      }

      state.activeFilter = dept;
      refreshFilterIndicator();
      renderRoots();
      if (window.innerWidth < 768) closeSidebar();
    };

    item.addEventListener('click', onActivate);
    item.addEventListener('keydown', onActivate);
  });

  $filterClear.addEventListener('click', clearFilter);
}

function clearFilter() {
  state.activeFilter = null;
  state.activePrefix = null;
  document.querySelectorAll('.dept-item').forEach((el) => el.classList.remove('active'));
  syncPrefixChipState();
  refreshFilterIndicator();
  renderRoots();
}

function toggleSidebar() {
  const isOpen = $sidebar.classList.toggle('open');
  $hamburger.setAttribute('aria-expanded', String(isOpen));
  $overlay.hidden = !isOpen;
}

function closeSidebar() {
  $sidebar.classList.remove('open');
  $hamburger.setAttribute('aria-expanded', 'false');
  $overlay.hidden = true;
}

function refreshFilterIndicator() {
  const parts = [];
  if (state.activeFilter) {
    parts.push(DEPT_LABELS[state.activeFilter] || state.activeFilter);
  }
  if (state.activePrefix) {
    parts.push(`Prefix ${state.activePrefix}`);
  }

  if (!parts.length) {
    $filterIndicator.hidden = true;
    return;
  }

  $filterLabel.textContent = parts.join(' · ');
  $filterIndicator.hidden = false;
}

function bindTopBar() {
  $diceBtn.addEventListener('click', rollDice);
  $diceClose.addEventListener('click', () => {
    $diceBanner.hidden = true;
  });
  if ($langToggle) {
    syncLanguageToggleUI();
    $langToggle.addEventListener('click', () => {
      state.uiLanguage = state.uiLanguage === 'en' ? 'zh_tw' : 'en';
      localStorage.setItem(UI_LANG_KEY, state.uiLanguage);
      syncLanguageToggleUI();
      renderRoots();
    });
  }
}

function bindPrefixBar() {
  if (!$prefixChips || !$prefixClear) return;

  $prefixChips.addEventListener('click', (event) => {
    const chip = event.target.closest('.prefix-chip');
    if (!chip) return;

    const prefix = chip.dataset.prefix || null;
    state.activePrefix = prefix === state.activePrefix ? null : prefix;
    syncPrefixChipState();
    refreshFilterIndicator();
    renderRoots();
  });

  $prefixClear.addEventListener('click', () => {
    state.activePrefix = null;
    syncPrefixChipState();
    refreshFilterIndicator();
    renderRoots();
  });
}

function renderPrefixBar() {
  if (!$prefixChips) return;

  const prefixes = new Set();
  state.roots.forEach((root) => {
    const matrix = Array.isArray(root.prefix_matrix) ? root.prefix_matrix : [];
    matrix.forEach((item) => {
      if (item && item.prefix) prefixes.add(item.prefix);
    });
  });

  const sorted = [...prefixes].sort((a, b) => normalizePrefix(a).localeCompare(normalizePrefix(b)));
  $prefixChips.innerHTML = '';
  sorted.forEach((prefix) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'prefix-chip';
    chip.dataset.prefix = prefix;
    chip.textContent = prefix;
    chip.setAttribute('role', 'listitem');
    $prefixChips.appendChild(chip);
  });
  syncPrefixChipState();
}

function syncPrefixChipState() {
  if (!$prefixChips) return;
  $prefixChips.querySelectorAll('.prefix-chip').forEach((chip) => {
    const active = normalizePrefix(chip.dataset.prefix) === normalizePrefix(state.activePrefix);
    chip.classList.toggle('active', active);
  });
}

function rollDice() {
  if (!state.roots.length) return;
  const root = state.roots[Math.floor(Math.random() * state.roots.length)];
  $diceRoot.textContent = root.root;
  $diceTrivia.textContent = getLocalizedText(root.trivia, state.uiLanguage) || root.etymology || '';
  $diceBanner.hidden = false;
}

function bindExports() {
  $exportCsvBtn.addEventListener('click', exportAnkiCSV);
  $printBtn.addEventListener('click', () => window.print());
}

function exportAnkiCSV() {
  const list = getVisibleRoots();
  const rows = ['Front\tBack\tTags'];

  list.forEach((root) => {
    LANG_MAP.forEach(({ code }) => {
      const b = root.branches && root.branches[code];
      if (!b) return;
      const front = `${root.root} -> ${code.toUpperCase()}`;
      const back = `${b.word} (${b.pos}) - ${getLocalizedText(b.meaning, state.uiLanguage)}`;
      const tags = (root.domains || []).join(' ');
      rows.push(`${front}\t${back}\t${tags}`);
    });
  });

  const blob = new Blob([rows.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `oliver-anki-${state.activeFilter || 'all'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hydrateLanguagePreference() {
  const saved = localStorage.getItem(UI_LANG_KEY);
  if (saved === 'en' || saved === 'zh_tw') {
    state.uiLanguage = saved;
  }
}

function syncLanguageToggleUI() {
  if (!$langToggle) return;
  const zhMode = state.uiLanguage === 'zh_tw';
  $langToggle.setAttribute('aria-pressed', String(zhMode));
  $langToggle.textContent = zhMode ? '🌐 EN/中' : '🌐 ZH/EN';
}

function getLocalizedText(value, lang) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value !== 'object') return String(value);

  if (lang === 'zh_tw') return value.zh_tw || value.en || '';
  return value.en || value.zh_tw || '';
}

function fallbackText(key) {
  const dict = {
    semantic_bridge_missing: {
      en: 'Semantic bridge is being prepared.',
      zh_tw: '語義橋接內容準備中。',
    },
    prefix_matrix_missing: {
      en: 'Prefix matrix coming soon.',
      zh_tw: '前綴矩陣建置中。',
    },
    collapse_terms: {
      en: '[-] Collapse Related Terms',
      zh_tw: '[-] 收合延伸詞群',
    },
    expand_terms: {
      en: '[+] Expand 100+ Related Terms',
      zh_tw: '[+] 展開 100+ 延伸詞群',
    },
    loading_extended: {
      en: 'Loading extended term network...',
      zh_tw: '載入延伸詞彙網路中...',
    },
    treasury_missing: {
      en: 'Treasury data missing for this root.',
      zh_tw: '此詞根尚未載入詞彙庫資料。',
    },
    empty_filtered: {
      en: 'No roots found for this filter combination.',
      zh_tw: '目前的篩選條件下沒有符合的詞根。',
    },
  };

  return getLocalizedText(dict[key], state.uiLanguage);
}

function normalizePrefix(prefix) {
  return String(prefix || '').trim().toUpperCase();
}

function normalizeDifficulty(level) {
  const v = String(level || '').toUpperCase();
  if (v === 'L2' || v === 'L3') return v;
  return 'L1';
}

function buildCognateKey(rootName, token) {
  return `${String(rootName || '').toUpperCase()}::${normalizeCognateToken(token)}`;
}

function normalizeCognateToken(token) {
  return String(token || '')
    .toLowerCase()
    .replace(/\s+(framework|model|analysis|pathway|protocol|mechanism|paradigm|matrix|synthesis)$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function deriveCognateToken(word) {
  return normalizeCognateToken(word || '');
}

function toggleCognateGlow(anchorNode, isOn) {
  const rootEntry = anchorNode.closest('.root-entry');
  if (!rootEntry) return;

  const key = anchorNode.dataset.cognateKey;
  if (!key) return;

  rootEntry.querySelectorAll(`.cognate-word[data-cognate-key="${CSS.escape(key)}"]`).forEach((el) => {
    el.classList.toggle('cognate-glow', isOn);
  });
}
