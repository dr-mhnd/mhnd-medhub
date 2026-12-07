/* =========================================================================
   MhnD MedHub — app.js
   Vanilla ES6+ single-page app with hash routing (works on GitHub Pages).

   Routes
     #/                                   → Home dashboard
     #/system/:systemId[/:categoryId]     → System view (category tabs)
     #/topic/:systemId/:topicId[/:mode]   → Learning workspace (review | flashcards | quiz)
   ========================================================================= */

(function () {
  'use strict';

  const DATA = window.MEDICAL_DATA;
  const app = document.getElementById('app');

  /* Per-system accent colours (designer palette, 9 distinct hues) */
  const ACCENTS = {
    respiratory: '#0284C7', cardiovascular: '#E11D48', nervous: '#7C3AED',
    gastrointestinal: '#EA580C', hepatobiliary: '#65A30D', renal: '#4F46E5',
    musculoskeletal: '#CA8A04', endocrine: '#C026D3', hematology: '#B91C1C'
  };
  const accentOf = id => ACCENTS[id] || '#0D9488';
  const accentStyle = id => ' style="--accent:' + accentOf(id) + '"';
  const toastEl = document.getElementById('toast');
  const themeBtn = document.getElementById('themeToggle');

  /* ---------------------------------------------------------------------
     Storage (safe wrappers — private mode / blocked storage never breaks the app)
     --------------------------------------------------------------------- */
  const PREFIX = 'medatlas:';
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    clearProgress() {
      try {
        Object.keys(localStorage)
          .filter(k => k.startsWith(PREFIX + 'mastered:') || k.startsWith(PREFIX + 'best:'))
          .forEach(k => localStorage.removeItem(k));
      } catch (e) { /* ignore */ }
    }
  };

  /* ---------------------------------------------------------------------
     Icons (inline SVG, stroke-based, 24×24)
     --------------------------------------------------------------------- */
  const ICONS = {
    lungs: '<path d="M12 3v7"/><path d="M12 10c-.8 1.2-2 1.8-3 2"/><path d="M12 10c.8 1.2 2 1.8 3 2"/><path d="M8.6 6.5C6.2 6.8 4 10.6 4 15.2c0 2.7.9 4.8 3 4.8 2.3 0 3-1.7 3-3.8V9.2c0-1.6-.4-2.8-1.4-2.7z"/><path d="M15.4 6.5c2.4.3 4.6 4.1 4.6 8.7 0 2.7-.9 4.8-3 4.8-2.3 0-3-1.7-3-3.8V9.2c0-1.6.4-2.8 1.4-2.7z"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="M3.5 12H9l1-2 2 4.5 2-6.5 1.5 4H20.5"/>',
    brain: '<path d="M12 5a3 3 0 0 0-5.8-1A3 3 0 0 0 3.5 8a3 3 0 0 0-.6 4.6A3.5 3.5 0 0 0 6 18a3 3 0 0 0 6 1z"/><path d="M12 5a3 3 0 0 1 5.8-1A3 3 0 0 1 20.5 8a3 3 0 0 1 .6 4.6A3.5 3.5 0 0 1 18 18a3 3 0 0 1-6 1z"/><path d="M12 5v14"/><path d="M8 9.5a2 2 0 0 1 2 2"/><path d="M16 9.5a2 2 0 0 0-2 2"/>',
    stomach: '<path d="M9 2v3.5a2.5 2.5 0 0 0 2.5 2.5h1.5a6 6 0 0 1 6 6 7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-.5a3 3 0 0 1 3-3h1.5"/><path d="M13 15.5c1.5 0 2.5-1 2.5-2.5"/>',
    liver: '<path d="M3 9c0-2.5 2.2-4 5.5-4H19c1.4 0 2 1 2 2.2 0 4.3-5 9.3-10.2 11.3-2 .8-3.3-.4-3.3-2.3V15c0-1.1-.9-2-2-2H5c-1.2 0-2-.8-2-2z"/><path d="M11 5c0 3 1 5 3 6.5"/>',
    kidney: '<path d="M14.5 3.5C10 3.5 6 7 6 12s4 8.5 8.5 8.5c2.7 0 4-1.7 4-3.6 0-1.7-1.6-2.6-1.6-4.9s1.6-3.2 1.6-4.9c0-1.9-1.3-3.6-4-3.6z"/><path d="M15.5 12H11a3 3 0 0 0-3 3v6"/>',
    bone: '<path d="M17 10c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z"/>',
    thyroid: '<path d="M12 7v10"/><path d="M12 9.5C11 6.8 9.3 5 7.5 5 5.4 5 4 7.3 4 11s1.6 7 4 7c1.8 0 3.2-1.4 4-3.2"/><path d="M12 9.5C13 6.8 14.7 5 16.5 5 18.6 5 20 7.3 20 11s-1.6 7-4 7c-1.8 0-3.2-1.4-4-3.2"/>',
    drop: '<path d="M12 2.7S5 10.2 5 14.6a7 7 0 0 0 14 0C19 10.2 12 2.7 12 2.7z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    microscope: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
    stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    cards: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
    quiz: '<path d="M9 11l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="3"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5A5.9 5.9 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    pulse: '<path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.3a.3.3 0 0 1-.5 0L9.2 2.2a.3.3 0 0 0-.5 0l-2.4 8.3A2 2 0 0 1 4.5 12H2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    vignette: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.5-2 2-2 3.8"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.5 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------------------------------------------------------------------
     Text helpers
     --------------------------------------------------------------------- */
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ESC_MAP[c]);
  // Escape, then allow ***bold italic***, **bold** and *italic*.
  const fmt = s => esc(s)
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
  const plain = s => String(s == null ? '' : s).replace(/\*/g, '');
  const pct = n => Math.round(n * 100);
  const truncate = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s;

  function hashStr(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const range = n => Array.from({ length: n }, (_, i) => i);

  /* ---------------------------------------------------------------------
     Data lookups
     --------------------------------------------------------------------- */
  const catMeta = id => DATA.categories.find(c => c.id === id) || { id: id, name: id, short: id, icon: 'layers', description: '' };
  const getSystem = id => DATA.systems.find(s => s.id === id);
  const allTopics = sys => sys.categories.reduce((acc, c) => acc.concat(c.topics.map(t => ({ topic: t, category: c }))), []);
  function findTopic(sys, topicId) {
    for (const c of sys.categories) {
      const t = c.topics.find(x => x.id === topicId);
      if (t) return { topic: t, category: c };
    }
    return null;
  }
  const hasCards = t => Array.isArray(t.flashcards) && t.flashcards.length > 0;
  const hasQuiz = t => Array.isArray(t.mcqs) && t.mcqs.length > 0;
  const isReady = t => !!t.summary || hasCards(t) || hasQuiz(t);

  /* ---------------------------------------------------------------------
     Progress (mastered flashcards + best quiz score, per topic)
     --------------------------------------------------------------------- */
  const tKey = (sysId, topicId) => sysId + '/' + topicId;
  const cardId = card => hashStr(card.front);
  function getMastered(sysId, topic) {
    const ids = new Set((topic.flashcards || []).map(cardId));
    return new Set(store.get('mastered:' + tKey(sysId, topic.id), []).filter(id => ids.has(id)));
  }
  const setMastered = (sysId, topicId, set) => store.set('mastered:' + tKey(sysId, topicId), Array.from(set));
  const getBest = (sysId, topicId) => store.get('best:' + tKey(sysId, topicId), null);
  function topicProgress(sysId, topic) {
    const parts = [];
    if (hasCards(topic)) parts.push(getMastered(sysId, topic).size / topic.flashcards.length);
    if (hasQuiz(topic)) {
      const best = getBest(sysId, topic.id);
      parts.push(best ? best.score / best.total : 0);
    }
    return parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : 0;
  }
  function systemProgress(sys) {
    const ready = allTopics(sys).filter(x => isReady(x.topic));
    if (!ready.length) return 0;
    return ready.reduce((sum, x) => sum + topicProgress(sys.id, x.topic), 0) / ready.length;
  }
  function progressBar(value, label) {
    const v = Math.max(0, Math.min(1, value));
    return (label ? '<div class="progress-label"><span>' + esc(label) + '</span><span>' + pct(v) + '%</span></div>' : '') +
      '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct(v) + '"' +
      (label ? ' aria-label="' + esc(label) + '"' : '') + '><span style="width:' + pct(v) + '%"></span></div>';
  }

  /* ---------------------------------------------------------------------
     UI helpers
     --------------------------------------------------------------------- */
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function breadcrumb(items) {
    return '<nav class="breadcrumb" aria-label="Breadcrumb"><ol>' + items.map((it, i) => {
      const last = i === items.length - 1;
      const sep = i > 0 ? icon('chevron') : '';
      return '<li>' + sep + (last || !it.href
        ? '<span' + (last ? ' aria-current="page"' : '') + '>' + esc(it.label) + '</span>'
        : '<a href="' + it.href + '">' + esc(it.label) + '</a>') + '</li>';
    }).join('') + '</ol></nav>';
  }

  const sysHref = (sysId, catId) => '#/system/' + encodeURIComponent(sysId) + (catId ? '/' + encodeURIComponent(catId) : '');
  const topicHref = (sysId, topicId, mode) => '#/topic/' + encodeURIComponent(sysId) + '/' + encodeURIComponent(topicId) + (mode ? '/' + mode : '');

  /* ---------------------------------------------------------------------
     Theme
     --------------------------------------------------------------------- */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.title = themeBtn.getAttribute('aria-label');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B1120' : '#0F172A');
    if (persist) store.set('theme', theme);
  }
  themeBtn.addEventListener('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true));
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = e => { if (store.get('theme', null) === null) applyTheme(e.matches ? 'dark' : 'light', false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------------------------------------------------------------------
     Router
     --------------------------------------------------------------------- */
  let keyHandler = null;     // keyboard handler for the active view
  let lastRouteKey = null;   // to decide whether to scroll / animate

  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(p => {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    if (parts[0] === 'system' && parts[1]) return { view: 'system', sysId: parts[1], catId: parts[2] };
    if (parts[0] === 'topic' && parts[1] && parts[2]) return { view: 'topic', sysId: parts[1], topicId: parts[2], mode: parts[3] };
    return { view: 'home' };
  }

  function render() {
    keyHandler = null;
    const route = parseRoute();
    const routeKey = route.view + '|' + (route.sysId || '') + '|' + (route.topicId || '');
    const isNewPage = routeKey !== lastRouteKey;
    lastRouteKey = routeKey;

    if (route.view === 'home') app.style.removeProperty('--accent');
    else app.style.setProperty('--accent', accentOf(route.sysId));

    let title = '';
    if (route.view === 'system') title = renderSystem(route);
    else if (route.view === 'topic') title = renderTopic(route);
    else title = renderHome();

    document.title = title ? title + ' · MhnD MedHub' : 'MhnD MedHub — Interactive Medical Learning';

    if (isNewPage) {
      window.scrollTo(0, 0);
      app.classList.remove('view-enter');
      void app.offsetWidth; // restart animation
      app.classList.add('view-enter');
      if (route.view !== 'home') app.focus({ preventScroll: true });
    }
  }

  window.addEventListener('hashchange', render);

  document.addEventListener('keydown', e => {
    if (!keyHandler || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    const tag = (t && t.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    // Let focused buttons / links handle their own Enter / Space.
    if ((tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY') && (e.key === ' ' || e.key === 'Enter')) return;
    keyHandler(e);
  });

  /* =====================================================================
     HOME
     ===================================================================== */
  let homeQuery = '';

  function renderHome() {
    const ready = [];
    DATA.systems.forEach(s => allTopics(s).forEach(x => { if (isReady(x.topic)) ready.push(x.topic); }));
    const cards = ready.reduce((n, t) => n + (t.flashcards ? t.flashcards.length : 0), 0);
    const mcqs = ready.reduce((n, t) => n + (t.mcqs ? t.mcqs.length : 0), 0);

    app.innerHTML =
      '<section class="hero has-portrait">' +
        '<div class="hero-copy">' +
        '<span class="eyebrow">' + icon('pulse') + 'Interactive medical learning</span>' +
        '<h1>Explore the human body, <span class="accent">one system at a time.</span></h1>' +
        '<p class="lead">High-yield reviews, 3D flashcards and USMLE-style questions — organised by organ system for students and clinicians.</p>' +
        '<div class="search-wrap" role="search">' + icon('search') +
          '<input id="search" type="search" placeholder="Search systems, organs or diseases…" aria-label="Search systems, organs or diseases" autocomplete="off" spellcheck="false" value="' + esc(homeQuery) + '">' +
          '<kbd>/</kbd>' +
        '</div>' +
        '<dl class="stats">' +
          '<div><dt>Body systems</dt><dd>' + DATA.systems.length + '</dd></div>' +
          '<div><dt>Topics ready</dt><dd>' + ready.length + '</dd></div>' +
          '<div><dt>Flashcards</dt><dd>' + cards + '</dd></div>' +
          '<div><dt>MCQs</dt><dd>' + mcqs + '</dd></div>' +
        '</dl>' +
        '</div>' +
        '<figure class="hero-portrait">' +
          '<span class="portrait-halo" aria-hidden="true"></span>' +
          '<picture><source media="(max-width: 900px)" srcset="assets/dr-mohanad-avatar.webp"><img src="assets/dr-mohanad.webp" alt="Dr. Mohanad Hamad" width="560" height="827" loading="eager" decoding="async"></picture>' +
          '<span class="portrait-floor" aria-hidden="true"></span>' +
          '<figcaption><span class="cap-icon">' + icon('stethoscope') + '</span><span class="cap-text"><strong>Dr. Mohanad Hamad</strong><span>Founder &amp; Curator</span></span></figcaption>' +
          '<span class="float-chip chip-a" aria-hidden="true">' + icon('quiz') + '<span><b>' + mcqs + '</b> USMLE-style MCQs</span></span>' +
          '<span class="float-chip chip-b" aria-hidden="true">' + icon('cards') + '<span><b>' + cards + '</b> 3D flashcards</span></span>' +
        '</figure>' +
      '</section>' +
      '<section id="results" aria-live="polite"></section>';

    const input = document.getElementById('search');
    input.addEventListener('input', () => { homeQuery = input.value; renderResults(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; homeQuery = ''; renderResults(); }
      if (e.key === 'Enter') {
        const first = document.querySelector('#results a');
        if (first) { e.preventDefault(); location.hash = first.getAttribute('href'); }
      }
    });
    keyHandler = e => {
      if (e.key === '/') { e.preventDefault(); input.focus(); input.select(); }
    };
    renderResults();
    return '';
  }

  function highlight(text, tokens) {
    let out = esc(text);
    tokens.forEach(tok => {
      if (tok.length < 2) return;
      const re = new RegExp('(' + esc(tok).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      out = out.replace(re, '<mark>$1</mark>');
    });
    return out;
  }

  function systemCard(s) {
    const topics = allTopics(s);
    const readyCount = topics.filter(x => isReady(x.topic)).length;
    const soon = readyCount === 0;
    return '<a class="card system-card' + (soon ? ' is-soon' : '') + '"' + accentStyle(s.id) + ' href="' + sysHref(s.id) + '">' +
      '<div class="system-card-top"><span class="system-icon">' + icon(s.icon) + '</span>' +
        (soon ? '<span class="badge badge-soon">Coming soon</span>' : '<span class="badge badge-ready">' + icon('check', 'icon-sm') + readyCount + ' ready</span>') +
      '</div>' +
      '<h3>' + esc(s.name) + '</h3>' +
      '<p class="organ">' + esc(s.organ) + '</p>' +
      '<p class="desc">' + esc(s.description) + '</p>' +
      '<div class="system-card-foot">' +
        (soon ? '<span>' + topics.length + ' topics planned</span>' : progressBar(systemProgress(s), topics.length + ' topics · your progress')) +
      '</div>' +
    '</a>';
  }

  function renderResults() {
    const el = document.getElementById('results');
    if (!el) return;
    const q = homeQuery.trim().toLowerCase();

    if (!q) {
      el.innerHTML =
        '<div class="section-head"><h2>Body systems</h2><p>Select a system to start learning</p></div>' +
        '<div class="grid systems-grid">' + DATA.systems.map(systemCard).join('') + '</div>';
      return;
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const matches = text => tokens.every(t => text.includes(t));

    const sysMatches = DATA.systems.filter(s =>
      matches([s.name, s.organ, s.description].concat(s.tags || []).join(' ').toLowerCase()));

    const topicMatches = [];
    DATA.systems.forEach(s => allTopics(s).forEach(({ topic, category }) => {
      const text = [topic.title, topic.subtitle || '', (topic.keywords || []).join(' '), s.name, s.organ, catMeta(category.id).name]
        .join(' ').toLowerCase();
      if (matches(text)) topicMatches.push({ s: s, topic: topic, category: category });
    }));
    topicMatches.sort((a, b) => (isReady(b.topic) ? 1 : 0) - (isReady(a.topic) ? 1 : 0));

    if (!sysMatches.length && !topicMatches.length) {
      el.innerHTML = '<div class="card empty-state">' + icon('search') +
        '<h3>No results for “' + esc(homeQuery.trim()) + '”</h3>' +
        '<p>Try a broader term such as <em>lungs</em>, <em>asthma</em> or <em>pneumonia</em>.</p></div>';
      return;
    }

    let html = '';
    if (sysMatches.length) {
      html += '<div class="results-block"><div class="section-head"><h2>Systems</h2><p>' + sysMatches.length + ' match' + (sysMatches.length > 1 ? 'es' : '') + '</p></div>' +
        '<div class="grid systems-grid">' + sysMatches.map(systemCard).join('') + '</div></div>';
    }
    if (topicMatches.length) {
      html += '<div class="results-block"><div class="section-head"><h2>Topics & diseases</h2><p>' + topicMatches.length + ' match' + (topicMatches.length > 1 ? 'es' : '') + '</p></div>' +
        '<div class="topic-results">' + topicMatches.slice(0, 40).map(({ s, topic, category }) => {
          const ready = isReady(topic);
          return '<a class="card topic-result"' + accentStyle(s.id) + ' href="' + (ready ? topicHref(s.id, topic.id) : sysHref(s.id, category.id)) + '">' +
            '<span class="system-icon">' + icon(s.icon) + '</span>' +
            '<span class="topic-result-body"><strong>' + highlight(topic.title, tokens) + '</strong>' +
            '<span>' + esc(s.name) + ' › ' + esc(catMeta(category.id).name) + '</span></span>' +
            (ready ? '<span class="badge badge-ready">Ready</span>' : '<span class="badge badge-soon">Coming soon</span>') +
            icon('chevron') +
          '</a>';
        }).join('') + '</div></div>';
    }
    el.innerHTML = html;
  }

  /* =====================================================================
     SYSTEM VIEW
     ===================================================================== */
  function renderSystem(route) {
    const s = getSystem(route.sysId);
    if (!s) return renderNotFound();
    const cat = s.categories.find(c => c.id === route.catId) || s.categories[0];
    const meta = catMeta(cat.id);
    const readyCount = allTopics(s).filter(x => isReady(x.topic)).length;

    app.innerHTML =
      breadcrumb([{ label: 'Home', href: '#/' }, { label: s.name }]) +
      '<header class="card page-head">' +
        '<span class="page-icon">' + icon(s.icon) + '</span>' +
        '<div><p class="eyebrow-sm">' + esc(s.organ) + '</p><h1>' + esc(s.name) + '</h1><p class="lead">' + esc(s.description) + '</p></div>' +
        (readyCount ? '<div class="head-progress">' + progressBar(systemProgress(s), 'System progress') + '</div>' : '') +
      '</header>' +
      '<div class="cat-tabs" role="tablist" aria-label="Categories">' +
        s.categories.map(c => {
          const m = catMeta(c.id);
          const active = c.id === cat.id;
          return '<a role="tab" id="tab-' + c.id + '" aria-selected="' + active + '" aria-controls="cat-panel" class="tab' + (active ? ' active' : '') + '" href="' + sysHref(s.id, c.id) + '">' +
            icon(m.icon) + '<span class="tab-label">' + esc(m.name) + '</span><span class="tab-count">' + c.topics.length + '</span></a>';
        }).join('') +
      '</div>' +
      '<section id="cat-panel" role="tabpanel" aria-labelledby="tab-' + cat.id + '" class="ws-enter">' +
        '<p class="cat-desc">' + esc(meta.description) + '</p>' +
        (cat.topics.length
          ? '<div class="grid topics-grid">' + cat.topics.map(t => topicCard(s, t)).join('') + '</div>'
          : '<div class="card soon-panel"><h2>No topics yet</h2><p>Content for this category is being prepared.</p></div>') +
      '</section>';

    // Arrow-key navigation between category tabs
    keyHandler = e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = s.categories.indexOf(cat);
      const next = s.categories[(i + (e.key === 'ArrowRight' ? 1 : -1) + s.categories.length) % s.categories.length];
      location.hash = sysHref(s.id, next.id);
      setTimeout(() => { const el = document.getElementById('tab-' + next.id); if (el) el.focus(); }, 0);
    };
    return s.name;
  }

  function topicCard(s, t) {
    if (!isReady(t)) {
      return '<div class="card topic-card is-soon"><h3>' + esc(t.title) + '</h3><span class="badge badge-soon">Coming soon</span></div>';
    }
    const nCards = hasCards(t) ? t.flashcards.length : 0;
    const nQ = hasQuiz(t) ? t.mcqs.length : 0;
    const best = getBest(s.id, t.id);
    const mastered = getMastered(s.id, t).size;
    return '<article class="card topic-card">' +
      '<a class="topic-main" href="' + topicHref(s.id, t.id, 'review') + '"><h3>' + esc(t.title) + '</h3>' +
        (t.subtitle ? '<p>' + esc(t.subtitle) + '</p>' : '') + '</a>' +
      '<div class="topic-meta">' +
        (t.summary ? '<span>' + icon('book') + 'Review</span>' : '') +
        (nCards ? '<span>' + icon('cards') + mastered + '/' + nCards + ' mastered</span>' : '') +
        (nQ ? '<span>' + icon('trophy') + (best ? 'Best ' + best.score + '/' + best.total : nQ + ' MCQs') + '</span>' : '') +
      '</div>' +
      progressBar(topicProgress(s.id, t)) +
      '<div class="topic-actions">' +
        '<a class="btn btn-outline btn-sm" href="' + topicHref(s.id, t.id, 'review') + '"' + (t.summary ? '' : ' aria-disabled="true"') + '>Review</a>' +
        '<a class="btn btn-outline btn-sm" href="' + topicHref(s.id, t.id, 'flashcards') + '"' + (nCards ? '' : ' aria-disabled="true"') + '>Cards</a>' +
        '<a class="btn btn-primary btn-sm" href="' + topicHref(s.id, t.id, 'quiz') + '"' + (nQ ? '' : ' aria-disabled="true"') + '>Quiz</a>' +
      '</div>' +
    '</article>';
  }

  /* =====================================================================
     TOPIC VIEW (learning workspace)
     ===================================================================== */
  const MODES = [
    { id: 'review', label: 'Quick Review', icon: 'book' },
    { id: 'flashcards', label: 'Flashcards', icon: 'cards' },
    { id: 'quiz', label: 'MCQ Quiz', icon: 'quiz' }
  ];
  const modeAvailable = (t, id) => id === 'review' ? !!t.summary : id === 'flashcards' ? hasCards(t) : hasQuiz(t);

  function renderTopic(route) {
    const s = getSystem(route.sysId);
    const found = s && findTopic(s, route.topicId);
    if (!found) return renderNotFound();
    const topic = found.topic;
    const category = found.category;
    const meta = catMeta(category.id);

    const crumbs = breadcrumb([
      { label: 'Home', href: '#/' },
      { label: s.name, href: sysHref(s.id) },
      { label: meta.name, href: sysHref(s.id, category.id) },
      { label: topic.title }
    ]);

    if (!isReady(topic)) {
      app.innerHTML = crumbs +
        '<div class="card soon-panel"><span class="system-icon">' + icon(s.icon) + '</span>' +
        '<h2>' + esc(topic.title) + '</h2>' +
        '<p>This topic is in development. Its review notes, flashcards and questions will appear here soon.</p>' +
        '<a class="btn btn-primary" href="' + sysHref(s.id, category.id) + '">' + icon('arrowLeft') + 'Back to ' + esc(meta.short) + '</a></div>';
      return topic.title;
    }

    let mode = route.mode;
    if (!MODES.some(m => m.id === mode) || !modeAvailable(topic, mode)) {
      mode = (MODES.find(m => modeAvailable(topic, m.id)) || MODES[0]).id;
    }

    const counts = { review: '', flashcards: hasCards(topic) ? topic.flashcards.length : 0, quiz: hasQuiz(topic) ? topic.mcqs.length : 0 };

    // Previous / next ready topic within this system
    const readyList = allTopics(s).filter(x => isReady(x.topic));
    const idx = readyList.findIndex(x => x.topic === topic);
    const prev = readyList[idx - 1];
    const next = readyList[idx + 1];

    app.innerHTML = crumbs +
      '<header class="topic-head">' +
        '<p class="eyebrow-sm">' + esc(s.name) + ' · ' + esc(meta.short) + '</p>' +
        '<h1>' + esc(topic.title) + '</h1>' +
        (topic.subtitle ? '<p class="lead">' + esc(topic.subtitle) + '</p>' : '') +
      '</header>' +
      '<div class="mode-tabs" role="tablist" aria-label="Learning modes">' +
        MODES.map(m => {
          const avail = modeAvailable(topic, m.id);
          const active = m.id === mode;
          return '<a role="tab" id="mode-' + m.id + '" class="tab' + (active ? ' active' : '') + '" aria-selected="' + active + '" aria-controls="workspace"' +
            (avail ? ' href="' + topicHref(s.id, topic.id, m.id) + '"' : ' aria-disabled="true"') + '>' +
            icon(m.icon) + '<span class="tab-label">' + m.label + '</span>' +
            (counts[m.id] ? '<span class="tab-count">' + counts[m.id] + '</span>' : '') + '</a>';
        }).join('') +
      '</div>' +
      '<section id="workspace" class="workspace ws-enter" role="tabpanel" aria-labelledby="mode-' + mode + '"></section>' +
      ((prev || next) ? '<nav class="pager" aria-label="Topic navigation">' +
        (prev ? '<a class="card prev" href="' + topicHref(s.id, prev.topic.id) + '"><span class="dir">' + icon('arrowLeft') + 'Previous topic</span><strong>' + esc(prev.topic.title) + '</strong></a>' : '<span></span>') +
        (next ? '<a class="card next" href="' + topicHref(s.id, next.topic.id) + '"><span class="dir">Next topic' + icon('arrowRight') + '</span><strong>' + esc(next.topic.title) + '</strong></a>' : '') +
      '</nav>' : '');

    const ws = document.getElementById('workspace');
    if (mode === 'review') renderReview(s, topic, ws);
    else if (mode === 'flashcards') renderFlashcards(s, topic, ws);
    else renderQuiz(s, topic, ws);

    return topic.title;
  }

  /* ---------------------------------------------------------------------
     Mode A — Quick Review
     --------------------------------------------------------------------- */
  /* Medical images for a topic (Wikimedia Commons, with credit + licence) */
  function renderFigures(s, topic) {
    const imgs = (DATA.images || {})[s.id + '/' + topic.id];
    if (!imgs || !imgs.length) return '';
    return '<section class="figures figures-' + Math.min(imgs.length, 3) + '" aria-label="Images">' + imgs.map((im, i) =>
      '<figure class="card figure-card">' +
        '<button type="button" class="figure-zoom" data-fig="' + i + '" aria-label="Enlarge image: ' + esc(im.caption) + '">' +
          '<img src="' + esc(im.src) + '" alt="' + esc(im.caption) + '" width="' + im.w + '" height="' + im.h + '" loading="lazy" decoding="async">' +
          '<span class="zoom-badge" aria-hidden="true">' + icon('search', 'icon-sm') + '</span>' +
        '</button>' +
        '<figcaption><span class="fig-caption">' + fmt(im.caption) + '</span>' + figCredit(im) + '</figcaption>' +
      '</figure>'
    ).join('') + '</section>';
  }

  function figCredit(im) {
    const lic = im.licenseUrl ? '<a href="' + esc(im.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(im.license) + '</a>' : esc(im.license);
    return '<span class="fig-credit">Image: ' + esc(im.credit) + ' · ' + lic + ' · <a href="' + esc(im.source) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></span>';
  }

  function openLightbox(im) {
    let dlg = document.getElementById('lightbox');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'lightbox';
      dlg.className = 'lightbox';
      dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.lightbox-close')) dlg.close(); });
      document.body.appendChild(dlg);
    }
    dlg.innerHTML =
      '<div class="lightbox-inner">' +
        '<button type="button" class="lightbox-close" aria-label="Close image">&times;</button>' +
        '<img src="' + esc(im.src) + '" alt="' + esc(im.caption) + '">' +
        '<p class="lightbox-caption">' + fmt(im.caption) + '<br>' + figCredit(im) + '</p>' +
      '</div>';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else window.open(im.src, '_blank', 'noopener');
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('.figure-zoom');
    if (!btn) return;
    const m = location.hash.match(/^#\/topic\/([^/]+)\/([^/]+)/);
    const imgs = m && (DATA.images || {})[m[1] + '/' + m[2]];
    if (imgs) openLightbox(imgs[+btn.dataset.fig]);
  });

  function renderReview(s, topic, ws) {
    const sm = topic.summary;
    const list = items => '<ul class="bullets">' + items.map(p => '<li>' + fmt(p) + '</li>').join('') + '</ul>';
    let html = '';
    if (sm.overview) html += '<p class="review-overview">' + fmt(sm.overview) + '</p>';
    html += renderFigures(s, topic);
    if (sm.sections && sm.sections.length) {
      html += '<div class="review-grid">' + sm.sections.map((sec, i) =>
        '<section class="card review-section"><h3><span class="num">' + (i + 1) + '</span>' + esc(sec.heading) + '</h3>' + list(sec.points) + '</section>'
      ).join('') + '</div>';
    }
    if (sm.table) {
      html += '<section class="card table-card"><h3>' + esc(sm.table.title || 'Summary table') + '</h3><div class="table-scroll" tabindex="0" role="region" aria-label="' + esc(sm.table.title || 'Table') + '"><table class="data-table">' +
        '<thead><tr>' + sm.table.headers.map(h => '<th scope="col">' + esc(h) + '</th>').join('') + '</tr></thead>' +
        '<tbody>' + sm.table.rows.map(r => '<tr>' + r.map(c => '<td>' + fmt(c) + '</td>').join('') + '</tr>').join('') + '</tbody>' +
      '</table></div></section>';
    }
    const callouts = [];
    if (sm.mnemonic) callouts.push('<section class="callout callout-mnemonic"><h3>' + icon('key') + esc(sm.mnemonic.title) + '</h3><p class="mnemonic-text">' + fmt(sm.mnemonic.text) + '</p></section>');
    if (sm.pearls && sm.pearls.length) callouts.push('<section class="callout callout-pearl' + (sm.redFlags && sm.redFlags.length ? '' : ' callout-wide') + '"><h3>' + icon('bulb') + 'Clinical pearls</h3>' + list(sm.pearls) + '</section>');
    if (sm.redFlags && sm.redFlags.length) callouts.push('<section class="callout callout-red' + (sm.pearls && sm.pearls.length ? '' : ' callout-wide') + '" role="note" aria-label="Red flags"><h3>' + icon('alert') + 'Red flags</h3>' + list(sm.redFlags) + '</section>');
    if (callouts.length) html += '<div class="callouts">' + callouts.join('') + '</div>';
    if (sm.sources && sm.sources.length) html += '<p class="sources"><strong>Sources:</strong> ' + sm.sources.map(esc).join(' · ') + '</p>';

    const ctas = [];
    if (hasCards(topic)) ctas.push('<a class="btn btn-outline" href="' + topicHref(s.id, topic.id, 'flashcards') + '">' + icon('cards') + 'Practise with flashcards</a>');
    if (hasQuiz(topic)) ctas.push('<a class="btn btn-primary" href="' + topicHref(s.id, topic.id, 'quiz') + '">' + icon('quiz') + 'Take the quiz</a>');
    if (ctas.length) html += '<div class="cta-row">' + ctas.join('') + '</div>';

    ws.innerHTML = html;
  }

  /* ---------------------------------------------------------------------
     Mode B — Flashcards
     --------------------------------------------------------------------- */
  const fcState = {}; // per topic, survives mode switches during the session

  function renderFlashcards(s, topic, ws) {
    const cards = topic.flashcards;
    const k = tKey(s.id, topic.id);
    const st = fcState[k] && fcState[k].order.length === cards.length
      ? fcState[k]
      : (fcState[k] = { order: range(cards.length), pos: 0 });
    st.flipped = false;

    function draw(direction) {
      const card = cards[st.order[st.pos]];
      const mastered = getMastered(s.id, topic);
      const isM = mastered.has(cardId(card));
      const last = st.pos === cards.length - 1;

      ws.innerHTML =
        '<div class="fc-wrap">' +
          '<div class="fc-top"><span>Card <strong>' + (st.pos + 1) + '</strong> of ' + cards.length + '</span>' +
            '<span class="mastered-count">' + icon('check') + mastered.size + ' / ' + cards.length + ' mastered</span></div>' +
          progressBar((st.pos + 1) / cards.length) +
          '<div class="fc-stage">' +
            '<div class="flashcard' + (st.flipped ? ' is-flipped' : '') + (direction ? (direction > 0 ? ' fc-slide' : ' fc-slide-back') : '') + '" tabindex="0" role="button" aria-pressed="' + st.flipped + '" aria-label="Flashcard ' + (st.pos + 1) + '. Press Space or Enter to flip.">' +
              '<div class="fc-inner">' +
                '<div class="fc-face fc-front" aria-hidden="' + st.flipped + '"><span class="fc-label">' + esc(card.type || 'Question') + '</span>' +
                  '<p class="fc-text">' + fmt(card.front) + '</p>' +
                  '<span class="fc-hint">' + icon('rotate') + 'Tap or press Space to reveal</span></div>' +
                '<div class="fc-face fc-back" aria-hidden="' + !st.flipped + '"><span class="fc-label">Answer</span>' +
                  '<p class="fc-text">' + fmt(card.back) + '</p></div>' +
              '</div>' +
              (isM ? '<span class="fc-badge">' + icon('check') + 'Mastered</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="fc-controls">' +
            '<button type="button" class="btn btn-ghost" data-act="prev"' + (st.pos === 0 ? ' disabled' : '') + '>' + icon('arrowLeft') + 'Previous</button>' +
            '<button type="button" class="btn btn-ghost" data-act="shuffle">' + icon('shuffle') + 'Shuffle</button>' +
            '<button type="button" class="btn ' + (isM ? 'btn-success' : 'btn-outline') + '" data-act="master" aria-pressed="' + isM + '">' + icon('check') + (isM ? 'Mastered' : 'Mark as Mastered') + '</button>' +
            '<button type="button" class="btn btn-primary" data-act="next">' + (last ? 'Start over' : 'Next') + icon(last ? 'rotate' : 'arrowRight') + '</button>' +
          '</div>' +
          '<p class="kbd-hint"><kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>M</kbd> mastered · <kbd>S</kbd> shuffle</p>' +
        '</div>';
    }

    function flip() {
      st.flipped = !st.flipped;
      const el = ws.querySelector('.flashcard');
      if (!el) return;
      el.classList.remove('fc-slide', 'fc-slide-back');
      el.classList.toggle('is-flipped', st.flipped);
      el.setAttribute('aria-pressed', String(st.flipped));
      el.querySelector('.fc-front').setAttribute('aria-hidden', String(st.flipped));
      el.querySelector('.fc-back').setAttribute('aria-hidden', String(!st.flipped));
    }
    function go(delta) {
      if (delta < 0 && st.pos === 0) return;
      st.pos = delta > 0 && st.pos === cards.length - 1 ? 0 : st.pos + delta;
      st.flipped = false;
      draw(delta);
    }
    function toggleMastered() {
      const card = cards[st.order[st.pos]];
      const set = getMastered(s.id, topic);
      const id = cardId(card);
      if (set.has(id)) { set.delete(id); toast('Removed from mastered'); }
      else {
        set.add(id);
        toast(set.size === cards.length ? 'All cards mastered — great work!' : 'Marked as mastered');
      }
      setMastered(s.id, topic.id, set);
      draw(0);
    }
    function shuffleDeck() {
      st.order = shuffled(st.order);
      st.pos = 0;
      st.flipped = false;
      draw(1);
      toast('Deck shuffled');
    }

    ws.onclick = e => {
      const btn = e.target.closest('[data-act]');
      if (btn) {
        const act = btn.getAttribute('data-act');
        if (act === 'prev') go(-1);
        else if (act === 'next') go(1);
        else if (act === 'shuffle') shuffleDeck();
        else if (act === 'master') toggleMastered();
        return;
      }
      if (e.target.closest('.flashcard')) flip();
    };
    ws.onkeydown = e => {
      if (e.target.classList && e.target.classList.contains('flashcard') && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        flip();
      }
    };
    keyHandler = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'm' || e.key === 'M') toggleMastered();
      else if (e.key === 's' || e.key === 'S') shuffleDeck();
    };

    draw(0);
  }

  /* ---------------------------------------------------------------------
     Mode C — MCQ Quiz
     --------------------------------------------------------------------- */
  const quizState = {};

  function newQuiz(topic, randomise) {
    const n = topic.mcqs.length;
    return {
      order: randomise ? shuffled(range(n)) : range(n),
      // Options are always shuffled so the correct answer's letter is never predictable.
      optOrder: topic.mcqs.map(q => shuffled(range(q.options.length))),
      current: 0,
      answers: new Array(n).fill(null), // original option index chosen per original question index
      done: false
    };
  }

  function renderQuiz(s, topic, ws) {
    const qs = topic.mcqs;
    const k = tKey(s.id, topic.id);
    let st = quizState[k] && quizState[k].order.length === qs.length ? quizState[k] : (quizState[k] = newQuiz(topic, false));
    const LETTERS = 'ABCDEFGH';

    const scoreOf = () => st.order.reduce((n, qi) => n + (st.answers[qi] === qs[qi].answer ? 1 : 0), 0);
    const answeredCount = () => st.answers.filter(a => a !== null).length;

    function drawQuestion() {
      const qi = st.order[st.current];
      const q = qs[qi];
      const chosen = st.answers[qi];
      const answered = chosen !== null;
      const correct = answered && chosen === q.answer;
      const last = st.current === qs.length - 1;

      const optionsHtml = st.optOrder[qi].map((oi, pos) => {
        let cls = '';
        let state = '';
        if (answered) {
          if (oi === q.answer) { cls = ' is-correct'; state = icon('check', 'state-icon'); }
          else if (oi === chosen) { cls = ' is-wrong'; state = icon('x', 'state-icon'); }
          else cls = ' is-dim';
        }
        return '<button type="button" class="option' + cls + '" data-opt="' + oi + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + LETTERS[pos] + '</span><span class="opt-text">' + fmt(q.options[oi]) + '</span>' + state + '</button>';
      }).join('');

      const correctPos = st.optOrder[qi].indexOf(q.answer);
      ws.innerHTML =
        '<div class="quiz-wrap">' +
          '<div class="quiz-top"><span>Question <strong>' + (st.current + 1) + '</strong> of ' + qs.length + '</span>' +
            '<span>Score: <strong>' + scoreOf() + '</strong> / ' + answeredCount() + '</span></div>' +
          progressBar((st.current + (answered ? 1 : 0)) / qs.length) +
          '<article class="card question">' +
            '<span class="q-type">' + icon(q.type === 'vignette' ? 'vignette' : 'bulb') + (q.type === 'vignette' ? 'Clinical vignette' : 'Direct recall') + '</span>' +
            '<p class="q-stem">' + fmt(q.question) + '</p>' +
            (q.ask ? '<p class="q-ask">' + fmt(q.ask) + '</p>' : '') +
            '<div class="options" role="group" aria-label="Answer options">' + optionsHtml + '</div>' +
            (answered
              ? '<div class="explanation ' + (correct ? 'ok' : 'bad') + '" role="status">' +
                  '<h4>' + icon(correct ? 'check' : 'x') + (correct ? 'Correct!' : 'Incorrect — the answer is ' + LETTERS[correctPos]) + '</h4>' +
                  '<p>' + fmt(q.explanation) + '</p></div>'
              : '') +
          '</article>' +
          '<div class="quiz-nav">' +
            (answered
              ? '<button type="button" class="btn btn-primary" data-act="next">' + (last ? 'See results' + icon('trophy') : 'Next question' + icon('arrowRight')) + '</button>'
              : '<p class="muted">Choose an answer to see the explanation. Keys <kbd>A</kbd>–<kbd>' + LETTERS[q.options.length - 1] + '</kbd> work too.</p>') +
          '</div>' +
        '</div>';
    }

    function drawSummary() {
      const score = scoreOf();
      const total = qs.length;
      const ratio = score / total;
      const prevBest = getBest(s.id, topic.id);
      const isNewBest = !prevBest || score > prevBest.score;
      if (isNewBest) store.set('best:' + k, { score: score, total: total, date: Date.now() });

      const R = 64;
      const C = 2 * Math.PI * R;
      const level = ratio >= 0.8 ? '' : ratio >= 0.5 ? ' mid' : ' low';
      const title = ratio === 1 ? 'Perfect score!' : ratio >= 0.8 ? 'Excellent work' : ratio >= 0.5 ? 'Good effort — keep going' : 'Keep practising';
      const LET = 'ABCDEFGH';

      ws.innerHTML =
        '<div class="quiz-wrap">' +
          '<div class="card quiz-summary">' +
            '<div class="score-ring">' +
              '<svg viewBox="0 0 160 160" aria-hidden="true"><circle class="track" cx="80" cy="80" r="' + R + '" fill="none" stroke-width="14"/>' +
              '<circle class="value' + level + '" cx="80" cy="80" r="' + R + '" fill="none" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg>' +
              '<div class="score-ring-label"><strong>' + pct(ratio) + '%</strong><span>' + score + ' / ' + total + ' correct</span></div>' +
            '</div>' +
            '<h2>' + title + '</h2>' +
            '<p>You answered <strong>' + score + '</strong> of <strong>' + total + '</strong> questions correctly.' +
              (isNewBest ? ' New personal best saved.' : ' Your best: ' + prevBest.score + ' / ' + prevBest.total + '.') + '</p>' +
            '<div class="summary-actions">' +
              '<button type="button" class="btn btn-primary" data-act="retake">' + icon('rotate') + 'Retake Quiz</button>' +
              (hasCards(topic) ? '<a class="btn btn-outline" href="' + topicHref(s.id, topic.id, 'flashcards') + '">' + icon('cards') + 'Review flashcards</a>' : '') +
              (topic.summary ? '<a class="btn btn-ghost" href="' + topicHref(s.id, topic.id, 'review') + '">' + icon('book') + 'Quick review</a>' : '') +
            '</div>' +
          '</div>' +
          '<h3 class="review-head">Answer review</h3>' +
          '<ol class="answer-review">' + st.order.map((qi, n) => {
            const q = qs[qi];
            const chosen = st.answers[qi];
            const ok = chosen === q.answer;
            const letterOf = oi => LET[st.optOrder[qi].indexOf(oi)];
            return '<li class="card answer-item ' + (ok ? 'ok' : 'bad') + '">' +
              '<span class="mark" aria-label="' + (ok ? 'Correct' : 'Incorrect') + '">' + icon(ok ? 'check' : 'x') + '</span>' +
              '<div><p class="q">' + (n + 1) + '. ' + esc(truncate(plain(q.question), 150)) + (q.ask ? ' ' + esc(plain(q.ask)) : '') + '</p>' +
                '<p class="a">' + (ok
                  ? '<span class="lbl">Your answer: </span><span class="right">' + letterOf(chosen) + '. ' + fmt(q.options[chosen]) + '</span>'
                  : '<span class="lbl">Your answer: </span><span class="wrong">' + (chosen === null ? '—' : letterOf(chosen) + '. ' + fmt(q.options[chosen])) + '</span><br>' +
                    '<span class="lbl">Correct: </span><span class="right">' + letterOf(q.answer) + '. ' + fmt(q.options[q.answer]) + '</span>') + '</p>' +
                '<details><summary>Explanation</summary><p>' + fmt(q.explanation) + '</p></details>' +
              '</div></li>';
          }).join('') + '</ol>' +
        '</div>';

      // Animate the ring after paint
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const ring = ws.querySelector('.score-ring .value');
        if (ring) ring.style.strokeDashoffset = (C * (1 - ratio)).toFixed(1);
      }));
    }

    function draw() { if (st.done) drawSummary(); else drawQuestion(); }

    function choose(oi) {
      const qi = st.order[st.current];
      if (st.done || st.answers[qi] !== null) return;
      st.answers[qi] = oi;
      drawQuestion();
      const exp = ws.querySelector('.explanation');
      if (exp && exp.scrollIntoView) exp.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const nextBtn = ws.querySelector('[data-act="next"]');
      if (nextBtn) nextBtn.focus({ preventScroll: true });
    }
    function next() {
      const qi = st.order[st.current];
      if (st.answers[qi] === null) return;
      if (st.current < qs.length - 1) st.current++;
      else st.done = true;
      draw();
      const top = ws.querySelector('.quiz-wrap');
      if (top) {
        const y = top.getBoundingClientRect().top + window.scrollY - 140;
        if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
    function retake() {
      st = quizState[k] = newQuiz(topic, true);
      draw();
      toast('Questions and options shuffled');
      const top = ws.querySelector('.quiz-wrap');
      if (top) window.scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + window.scrollY - 140), behavior: 'smooth' });
    }

    ws.onclick = e => {
      const opt = e.target.closest('[data-opt]');
      if (opt && !opt.disabled) { choose(parseInt(opt.getAttribute('data-opt'), 10)); return; }
      const act = e.target.closest('[data-act]');
      if (!act) return;
      const a = act.getAttribute('data-act');
      if (a === 'next') next();
      else if (a === 'retake') retake();
    };
    ws.onkeydown = null;
    keyHandler = e => {
      if (st.done) {
        if (e.key === 'r' || e.key === 'R') retake();
        return;
      }
      const q = qs[st.order[st.current]];
      const key = e.key.toUpperCase();
      let pos = -1;
      if (/^[1-8]$/.test(key)) pos = parseInt(key, 10) - 1;
      else if (/^[A-H]$/.test(key)) pos = LETTERS.indexOf(key);
      if (pos >= 0 && pos < q.options.length) { e.preventDefault(); choose(st.optOrder[st.order[st.current]][pos]); return; }
      if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); next(); }
    };

    draw();
  }

  /* =====================================================================
     Not found
     ===================================================================== */
  function renderNotFound() {
    app.innerHTML = breadcrumb([{ label: 'Home', href: '#/' }, { label: 'Not found' }]) +
      '<div class="card soon-panel"><span class="system-icon">' + icon('search') + '</span>' +
      '<h2>Page not found</h2><p>The system or topic you are looking for does not exist (yet).</p>' +
      '<a class="btn btn-primary" href="#/">' + icon('arrowLeft') + 'Back to all systems</a></div>';
    return 'Not found';
  }

  /* =====================================================================
     Init
     ===================================================================== */
  document.getElementById('resetProgress').addEventListener('click', () => {
    if (window.confirm('Reset all saved flashcard and quiz progress on this device?')) {
      store.clearProgress();
      Object.keys(quizState).forEach(k => delete quizState[k]);
      toast('Progress reset');
      lastRouteKey = null;
      render();
    }
  });

  if (!DATA || !Array.isArray(DATA.systems)) {
    app.innerHTML = '<div class="card soon-panel"><h2>Content failed to load</h2><p>Make sure <code>data.js</code> sits next to <code>index.html</code>.</p></div>';
    return;
  }

  applyTheme(currentTheme(), false);
  render();
})();
