/* ==========================================================================
   Deutsch-Lernen Studio v2 — Rätsel-Studio (8 interaktive Rätsel-Formate)
   1. Klassische Wortschatz-Rätsel (36 Original-Rätsel aus A1–B2):
      - Treppen-Kreuzworträtsel (H & V mit automatischem Lösungswort)
      - 2D-Kreuzworträtsel (Waagerecht & Senkrecht)
      - Interaktive Wortsuche (2-Klick-Gitter, mobil- & desktopfreundlich)
      - Silbenrätsel (klickbare Silben-Bausteine)
      - Buchstabenkette / Wortschlange (Live-Markierung gefundener Wörter)
   2. Neue Denk- & Logikspiele (A1–C1):
      - Wort-Knacker (Deutsches Wordle, 5–6 Buchstaben, inkl. Ä/Ö/Ü & Hinweis)
      - 4×4 Wort-Verbindung (Deutsches Connections, 12 Boards A1–C1)
      - Komposita-Labor (Wort-Baukasten + Artikel-Regel, 36 Begriffe)
      - Kuckucksei-Logik (Was passt nicht + Begründung, 30 Logik-Rätsel)
   ========================================================================== */
window.DLRaetselModule = (function () {
  'use strict';

  const STORAGE_DONE = 'dl_v2_raetsel_done';

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'); } catch (e) { return []; }
  }
  function markDone(id) {
    const arr = loadDone();
    if (!arr.includes(id)) {
      arr.push(id);
      try { localStorage.setItem(STORAGE_DONE, JSON.stringify(arr)); } catch (e) {}
    }
  }
  function isDone(id) { return loadDone().includes(id); }

  const ep = {
    level: 'start',      // start | denk | A1 | A2 | B1 | B2
    kindFilter: 'Alle',  // Alle | treppen | grid2d | wortsuche | silben | kette
    search: '',
    activeId: null,

    // Generic v1 puzzle state
    vals: {},
    graded: false,
    activeInp: null,

    // Wortsuche state
    wsId: null,
    wsSeed: 1,
    wsGrid: null,
    wsPlacements: [],
    wsFound: {},
    wsStart: null,

    // Wordle (Wort-Knacker) state
    wdLevel: 'A1',
    wdLen: 5,
    wdTarget: null,      // { word, art, def, vn, topic }
    wdGuesses: [],       // array of uppercase guess strings
    wdCurrent: '',
    wdStatus: 'play',    // play | won | lost
    wdHintOpen: false,
    wdMsg: '',

    // 4×4 Wort-Verbindung (Connections) state
    cnLevel: 'Alle',
    cnBoardIdx: 0,
    cnTiles: [],
    cnSelected: [],
    cnSolved: [],        // solved group indices
    cnMistakes: 0,
    cnMsg: '',
    cnOver: false,

    // Komposita-Labor state
    kmLevel: 'A1–A2',
    kmIdx: 0,
    kmArt: '',
    kmP1: '',
    kmP2: '',
    kmGraded: false,
    kmScore: 0,
    kmChecked: {},

    // Kuckucksei state
    kkLevel: 'A1–A2',
    kkIdx: 0,
    kkPicks: {},
    kkScore: 0
  };

  let keyHandler = null;
  function detachKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function levelCls(lv) {
    const k = String(lv || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (k === 'a1') return 'lvl-a1';
    if (k === 'a1a2') return 'lvl-a1a2';
    if (k === 'a2') return 'lvl-a2';
    if (k === 'b1') return 'lvl-b1';
    if (k === 'b2' || k === 'b2c1') return 'lvl-b2';
    if (k === 'c1') return 'lvl-c1';
    return 'is-start';
  }

  function levelBarsHtml(lv) {
    const map = { 'A1': 1, 'A1–A2': 2, 'A2': 2, 'B1': 3, 'B2': 4, 'B2–C1': 5, 'C1': 5 };
    const n = map[lv] || 3;
    let s = '<span class="level-bars" aria-hidden="true">';
    for (let i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="is-on"' : '') + '></i>';
    return s + '</span>';
  }

  function kindLabel(k) {
    return ({
      treppen: 'Treppen-Kreuzwort',
      grid2d: '2D-Kreuzwort',
      wortsuche: 'Wortsuche',
      silben: 'Silbenrätsel',
      kette: 'Buchstabenkette'
    })[k] || 'Rätsel';
  }

  function normCmp(s) {
    return String(s || '')
      .normalize('NFC')
      .toLocaleLowerCase('de')
      .replace(/[.,!?;:„“"'()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normStrict(s) {
    return normCmp(s)
      .replace(/ß/g, 'ss')
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
  }

  function matchLoose(input, expected) {
    const a = normCmp(input);
    const b = normCmp(expected);
    if (!a) return false;
    if (a === b || normStrict(a) === normStrict(b)) return true;
    // Allow omitting article when checking bare noun
    const bareB = b.replace(/^(der|die|das)\s+/, '');
    const bareA = a.replace(/^(der|die|das)\s+/, '');
    return bareA === bareB || normStrict(bareA) === normStrict(bareB);
  }

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seed) {
    let s = (seed || 1) >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function shuffleWith(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function allV1() { return window.DL_RAETSEL_V1 || []; }
  function denk() { return window.DL_RAETSEL_DENK || { verbindungen: [], komposita: [], kuckucksei: [] }; }
  function allWortTopics() {
    return [
      ...(window.DL_WORTSCHATZ_A1 || []),
      ...(window.DL_WORTSCHATZ_A2 || []),
      ...(window.DL_WORTSCHATZ_B1 || []),
      ...(window.DL_WORTSCHATZ_B2 || []),
      ...(window.DL_WORTSCHATZ_C1 || [])
    ];
  }

  /* ── VISUAL HOW-TO-PLAY DIAGRAMS (9 FORMATS · CLEAN NYT/AZURE STYLE) ───── */
  const STORAGE_HOWTO = 'dl_v2_raetsel_howto_hide';
  function isHowToHidden(kind) {
    try { return JSON.parse(localStorage.getItem(STORAGE_HOWTO) || '{}')[kind] === true; } catch (e) { return false; }
  }
  function toggleHowTo(kind) {
    try {
      const m = JSON.parse(localStorage.getItem(STORAGE_HOWTO) || '{}');
      m[kind] = !m[kind];
      localStorage.setItem(STORAGE_HOWTO, JSON.stringify(m));
    } catch (e) {}
  }

  const HOWTO_VISUALS = {
    wordle: {
      title: 'So spielst du Wort-Knacker',
      steps: [
        'Tippe ein echtes deutsches Wort mit 5 oder 6 Buchstaben ein (z. B. MARKT) und drücke Enter.',
        'Grün = richtiger Buchstabe am richtigen Platz · Gelb = im Wort, anderer Platz · Grau = nicht im Wort.',
        'Nutze die Hinweise für den nächsten Versuch (z. B. TASSE) — du hast 6 Versuche!'
      ],
      svg:
        '<svg viewBox="0 0 380 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="wdG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22a06b"/><stop offset="100%" stop-color="#157a4c"/></linearGradient>' +
            '<linearGradient id="wdY" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient>' +
            '<filter id="rtSh" x="-8%" y="-8%" width="116%" height="124%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#142b50" flood-opacity="0.14"/></filter>' +
          '</defs>' +
          '<rect x="6" y="6" width="368" height="136" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-weight="800" text-anchor="middle" filter="url(#rtSh)">' +
            '<rect x="24" y="16" width="44" height="44" rx="9" fill="#cbd5e1"/><text x="46" y="45" font-size="20" fill="#475569">M</text>' +
            '<rect x="76" y="16" width="44" height="44" rx="9" fill="url(#wdG)"/><text x="98" y="45" font-size="20" fill="#fff">A</text>' +
            '<rect x="128" y="16" width="44" height="44" rx="9" fill="#cbd5e1"/><text x="150" y="45" font-size="20" fill="#475569">R</text>' +
            '<rect x="180" y="16" width="44" height="44" rx="9" fill="#cbd5e1"/><text x="202" y="45" font-size="20" fill="#475569">K</text>' +
            '<rect x="232" y="16" width="44" height="44" rx="9" fill="url(#wdY)"/><text x="254" y="45" font-size="20" fill="#fff">T</text>' +
            '<path d="M254 64 C254 74, 46 66, 46 76" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>' +
            '<rect x="24" y="76" width="44" height="36" rx="8" fill="url(#wdG)"/><text x="46" y="100" font-size="18" fill="#fff">T</text>' +
            '<rect x="76" y="76" width="44" height="36" rx="8" fill="url(#wdG)"/><text x="98" y="100" font-size="18" fill="#fff">A</text>' +
            '<rect x="128" y="76" width="44" height="36" rx="8" fill="url(#wdG)"/><text x="150" y="100" font-size="18" fill="#fff">S</text>' +
            '<rect x="180" y="76" width="44" height="36" rx="8" fill="url(#wdG)"/><text x="202" y="100" font-size="18" fill="#fff">S</text>' +
            '<rect x="232" y="76" width="44" height="36" rx="8" fill="url(#wdG)"/><text x="254" y="100" font-size="18" fill="#fff">E</text>' +
          '</g>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">' +
            '<rect x="288" y="20" width="76" height="22" rx="11" fill="#e7f8ef"/><circle cx="299" cy="31" r="4.5" fill="#157a4c"/><text x="308" y="35" fill="#146338">Richtig</text>' +
            '<rect x="288" y="48" width="76" height="22" rx="11" fill="#fef3c7"/><circle cx="299" cy="59" r="4.5" fill="#d97706"/><text x="308" y="63" fill="#92400e">Woanders</text>' +
            '<rect x="288" y="76" width="76" height="22" rx="11" fill="#eef2f7"/><circle cx="299" cy="87" r="4.5" fill="#94a3b8"/><text x="308" y="91" fill="#475569">Fehlt</text>' +
            '<text x="150" y="131" text-anchor="middle" font-size="11" fill="#146338">✓ „A“ bleibt · „T“ wandert auf Platz 1 → TASSE!</text>' +
          '</g>' +
        '</svg>'
    },
    conn: {
      title: 'So spielst du 4×4 Wort-Verbindung',
      steps: [
        'Wähle 4 Wörter aus, die eine gemeinsame Gruppe bilden (z. B. Obst, Berufe, Dativverben).',
        'Klicke auf „Gruppe prüfen“ — richtige Gruppen schnappen zu einem farbigen Balken zusammen.',
        'Finde alle 4 Gruppen mit maximal 4 Fehlversuchen!'
      ],
      svg:
        '<svg viewBox="0 0 380 144" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs><linearGradient id="cnG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>' +
          '<rect x="6" y="6" width="368" height="132" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" text-anchor="middle">' +
            '<rect x="18" y="16" width="80" height="34" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/><text x="58" y="37" fill="#92400e">Apfel</text>' +
            '<rect x="106" y="16" width="80" height="34" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/><text x="146" y="37" fill="#92400e">Birne</text>' +
            '<rect x="194" y="16" width="80" height="34" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/><text x="234" y="37" fill="#92400e">Banane</text>' +
            '<rect x="282" y="16" width="80" height="34" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/><text x="322" y="37" fill="#92400e">Traube</text>' +
            '<path d="M190 54 L190 66" stroke="#059669" stroke-width="2.5" stroke-linecap="round"/><polygon points="184,64 196,64 190,72" fill="#059669"/>' +
            '<rect x="18" y="76" width="344" height="32" rx="10" fill="url(#cnG)"/>' +
            '<text x="190" y="96" fill="#ffffff" font-size="12.5">✓ GRUPPE 1: OBST · Apfel · Birne · Banane · Traube</text>' +
            '<rect x="18" y="114" width="108" height="14" rx="7" fill="#dbeafe"/><rect x="136" y="114" width="108" height="14" rx="7" fill="#ede9fe"/><rect x="254" y="114" width="108" height="14" rx="7" fill="#fce7f3"/>' +
          '</g>' +
        '</svg>'
    },
    komposita: {
      title: 'So funktioniert das Komposita-Labor',
      steps: [
        'Kombiniere Teil 1 (Bestimmungswort) + Teil 2 (Grundwort) wie zwei Puzzleteile.',
        'Goldene Regel: Immer das ZWEITE Wort bestimmt den Artikel (der Schlüssel → der Zimmerschlüssel)!',
        'Klicke auf „Prüfen“ und höre dir die Aussprache an.'
      ],
      svg:
        '<svg viewBox="0 0 380 138" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="kmB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>' +
            '<linearGradient id="kmA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient>' +
          '</defs>' +
          '<rect x="6" y="6" width="368" height="126" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<path d="M22 22 h124 v14 a10 10 0 1 1 0 20 v14 h-124 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10 z" fill="url(#kmB)"/>' +
          '<path d="M168 22 h186 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-186 v-14 a10 10 0 1 0 0 -20 z" fill="url(#kmA)"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" text-anchor="middle" fill="#ffffff">' +
            '<text x="80" y="42" font-size="11" font-weight="700" opacity="0.9">Teil 1</text>' +
            '<text x="80" y="59" font-size="14" font-weight="800">das Zimmer</text>' +
            '<text x="266" y="42" font-size="11" font-weight="700" opacity="0.95">Teil 2 · bestimmt Artikel ★</text>' +
            '<text x="266" y="59" font-size="14" font-weight="800">der Schlüssel</text>' +
          '</g>' +
          '<path d="M190 74 L190 86" stroke="#23498a" stroke-width="2.5"/><polygon points="184,84 196,84 190,91" fill="#23498a"/>' +
          '<rect x="46" y="93" width="288" height="30" rx="15" fill="#142b50"/>' +
          '<text x="190" y="113" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#ffffff"><tspan fill="#fbbf24">der</tspan> Zimmerschlüssel</text>' +
        '</svg>'
    },
    kuckucksei: {
      title: 'So spielst du Kuckucksei-Logik',
      steps: [
        'Vergleiche alle 4 Wörter (Bedeutung, Artikel, Verb-Typ oder Kasus).',
        '3 Wörter gehören zusammen — genau 1 Wort ist das „Kuckucksei“ (Außenseiter).',
        'Klicke das unpassende Wort an und lies die Erklärung!'
      ],
      svg:
        '<svg viewBox="0 0 380 134" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect x="6" y="6" width="368" height="122" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-weight="800" text-anchor="middle">' +
            '<rect x="18" y="22" width="78" height="48" rx="11" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.6"/><text x="57" y="44" font-size="11" fill="#1d4ed8">der</text><text x="57" y="60" font-size="13" fill="#142b50">Tisch</text>' +
            '<rect x="104" y="22" width="78" height="48" rx="11" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.6"/><text x="143" y="44" font-size="11" fill="#1d4ed8">der</text><text x="143" y="60" font-size="13" fill="#142b50">Stuhl</text>' +
            '<rect x="190" y="22" width="78" height="48" rx="11" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.6"/><text x="229" y="44" font-size="11" fill="#1d4ed8">der</text><text x="229" y="60" font-size="13" fill="#142b50">Ball</text>' +
            '<rect x="280" y="18" width="84" height="56" rx="14" fill="#ef4444"/><text x="322" y="42" font-size="11" fill="#fee2e2">die ★</text><text x="322" y="60" font-size="13.5" fill="#ffffff">Lampe</text>' +
            '<path d="M28 84 H258" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>' +
            '<text x="143" y="106" font-size="11.5" fill="#1d4ed8">3× maskulin (gleiches Muster)</text>' +
            '<rect x="276" y="88" width="92" height="24" rx="12" fill="#fee2e2"/><text x="322" y="104" font-size="11" fill="#b91c1c">≠ Außenseiter!</text>' +
          '</g>' +
        '</svg>'
    },
    grid2d: {
      title: 'So löst du das 2D-Kreuzworträtsel',
      steps: [
        'Klicke ein nummeriertes Feld oder einen Hinweis (Waagerecht → / Senkrecht ↓) an.',
        'Tippe jeden Buchstaben in ein eigenes Kästchen — Kreuzungen kontrollieren sich gegenseitig!',
        'Klicke zum Schluss auf „Prüfen“.'
      ],
      svg:
        '<svg viewBox="0 0 380 144" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect x="6" y="6" width="368" height="132" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-weight="800" text-anchor="middle">' +
            '<rect x="26" y="16" width="28" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="32" y="25" font-size="8" fill="#1d4ed8">1</text><text x="40" y="36" font-size="14" fill="#142b50">H</text>' +
            '<rect x="58" y="16" width="28" height="28" rx="6" fill="#23498a"/><text x="64" y="25" font-size="8" fill="#93c5fd">2</text><text x="72" y="36" font-size="14" fill="#ffffff">A</text>' +
            '<rect x="90" y="16" width="28" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="104" y="36" font-size="14" fill="#142b50">U</text>' +
            '<rect x="122" y="16" width="28" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="136" y="36" font-size="14" fill="#142b50">S</text>' +
            '<rect x="58" y="48" width="28" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="72" y="68" font-size="14" fill="#92400e">U</text>' +
            '<rect x="58" y="80" width="28" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="72" y="100" font-size="14" fill="#92400e">T</text>' +
            '<rect x="58" y="112" width="28" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="72" y="127" font-size="13" fill="#92400e">O</text>' +
          '</g>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">' +
            '<rect x="174" y="22" width="186" height="28" rx="8" fill="#dbeafe"/><text x="186" y="40" fill="#1d4ed8">1 → Waagerecht: HAUS</text>' +
            '<rect x="174" y="58" width="186" height="28" rx="8" fill="#fef3c7"/><text x="186" y="76" fill="#92400e">2 ↓ Senkrecht: AUTO</text>' +
            '<text x="178" y="108" font-size="11.5" fill="#142b50">Kreuzung „A“ verbindet beide!</text>' +
          '</g>' +
        '</svg>'
    },
    treppen: {
      title: 'So löst du ein Treppen-Rätsel',
      steps: [
        'Trage jedes gesuchte Wort waagerecht in die Buchstabenkästchen ein.',
        'Alle gold markierten Felder bilden eine senkrechte Spalte.',
        'Von oben nach unten gelesen ergeben sie das geheime Lösungswort!'
      ],
      svg:
        '<svg viewBox="0 0 380 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs><linearGradient id="trG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>' +
          '<rect x="6" y="6" width="368" height="128" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<rect x="74" y="12" width="34" height="116" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="4 3"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" text-anchor="middle">' +
            '<rect x="46" y="18" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="58" y="35" fill="#142b50">B</text>' +
            '<rect x="79" y="18" width="24" height="24" rx="5" fill="url(#trG)"/><text x="91" y="35" fill="#fff">A</text>' +
            '<rect x="112" y="18" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="124" y="35" fill="#142b50">U</text>' +
            '<rect x="142" y="18" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="154" y="35" fill="#142b50">M</text>' +
            '<rect x="46" y="46" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="58" y="63" fill="#142b50">H</text>' +
            '<rect x="79" y="46" width="24" height="24" rx="5" fill="url(#trG)"/><text x="91" y="63" fill="#fff">U</text>' +
            '<rect x="112" y="46" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="124" y="63" fill="#142b50">N</text>' +
            '<rect x="142" y="46" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="154" y="63" fill="#142b50">D</text>' +
            '<rect x="46" y="74" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="58" y="91" fill="#142b50">S</text>' +
            '<rect x="79" y="74" width="24" height="24" rx="5" fill="url(#trG)"/><text x="91" y="91" fill="#fff">T</text>' +
            '<rect x="112" y="74" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="124" y="91" fill="#142b50">U</text>' +
            '<rect x="142" y="74" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="154" y="91" fill="#142b50">H</text>' +
            '<rect x="172" y="74" width="24" height="24" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="184" y="91" fill="#142b50">L</text>' +
            '<rect x="46" y="102" width="24" height="22" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="58" y="118" fill="#142b50">T</text>' +
            '<rect x="79" y="102" width="24" height="22" rx="5" fill="url(#trG)"/><text x="91" y="118" fill="#fff">O</text>' +
            '<rect x="112" y="102" width="24" height="22" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="124" y="118" fill="#142b50">R</text>' +
          '</g>' +
          '<rect x="218" y="38" width="142" height="62" rx="12" fill="#142b50"/>' +
          '<text x="289" y="61" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" fill="#fbbf24">LÖSUNGSWORT ↓</text>' +
          '<text x="289" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="800" fill="#ffffff" letter-spacing="3">AUTO</text>' +
        '</svg>'
    },
    wortsuche: {
      title: 'So spielst du Wortsuche (2-Klick-Prinzip)',
      steps: [
        'Suche ein Wort aus der Liste im Gitter (waagerecht, senkrecht oder diagonal).',
        'Klicke zuerst den ERSTEN Buchstaben (①) an, dann den LETZTEN Buchstaben (②).',
        'Gefundene Wörter leuchten sofort farbig auf!'
      ],
      svg:
        '<svg viewBox="0 0 380 134" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs><linearGradient id="wsG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>' +
          '<rect x="6" y="6" width="368" height="122" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<rect x="20" y="16" width="174" height="102" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
          '<rect x="28" y="48" width="128" height="28" rx="14" fill="url(#wsG)"/>' +
          '<g font-family="JetBrains Mono, monospace" font-size="14" font-weight="800" text-anchor="middle">' +
            '<text x="44" y="38" fill="#94a3b8">K</text><text x="76" y="38" fill="#94a3b8">M</text><text x="108" y="38" fill="#94a3b8">P</text><text x="140" y="38" fill="#94a3b8">L</text><text x="172" y="38" fill="#94a3b8">R</text>' +
            '<text x="44" y="67" fill="#ffffff">H</text><text x="76" y="67" fill="#ffffff">A</text><text x="108" y="67" fill="#ffffff">U</text><text x="140" y="67" fill="#ffffff">S</text><text x="172" y="67" fill="#94a3b8">T</text>' +
            '<text x="44" y="98" fill="#94a3b8">W</text><text x="76" y="98" fill="#94a3b8">E</text><text x="108" y="98" fill="#94a3b8">B</text><text x="140" y="98" fill="#94a3b8">N</text><text x="172" y="98" fill="#94a3b8">O</text>' +
          '</g>' +
          '<circle cx="44" cy="46" r="8" fill="#f59e0b"/><text x="44" y="50" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#fff">1</text>' +
          '<circle cx="140" cy="46" r="8" fill="#10b981"/><text x="140" y="50" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800" fill="#fff">2</text>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">' +
            '<rect x="210" y="24" width="150" height="24" rx="8" fill="#fef3c7"/><text x="222" y="40" fill="#92400e">① Klick auf „H“</text>' +
            '<rect x="210" y="54" width="150" height="24" rx="8" fill="#e7f8ef"/><text x="222" y="70" fill="#146338">② Klick auf „S“</text>' +
            '<rect x="210" y="84" width="150" height="24" rx="8" fill="#dbeafe"/><text x="222" y="100" fill="#1d4ed8">✓ HAUS markiert!</text>' +
          '</g>' +
        '</svg>'
    },
    silben: {
      title: 'So löst du ein Silbenrätsel',
      steps: [
        'Klicke das Antwortfeld neben einem Satz an.',
        'Klicke oben die farbigen Silben-Bausteine in der richtigen Reihenfolge an (oder tippe direkt).',
        'Jede Silbe wird in der Regel genau einmal benutzt!'
      ],
      svg:
        '<svg viewBox="0 0 380 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect x="6" y="6" width="368" height="120" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" text-anchor="middle" fill="#ffffff">' +
            '<rect x="18" y="18" width="76" height="36" rx="10" fill="#ef4444"/><text x="56" y="41">KIN</text>' +
            '<rect x="106" y="18" width="76" height="36" rx="10" fill="#f59e0b"/><text x="144" y="41">DER</text>' +
            '<rect x="194" y="18" width="76" height="36" rx="10" fill="#10b981"/><text x="232" y="41">GAR</text>' +
            '<rect x="282" y="18" width="76" height="36" rx="10" fill="#2563eb"/><text x="320" y="41">TEN</text>' +
          '</g>' +
          '<path d="M56 58 Q190 78 190 82 M144 58 L190 80 M232 58 L190 80 M320 58 Q190 78 190 82" fill="none" stroke="#94a3b8" stroke-width="1.8"/>' +
          '<rect x="66" y="84" width="248" height="32" rx="16" fill="#142b50"/>' +
          '<text x="190" y="105" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14.5" font-weight="800" fill="#ffffff">Kindergarten</text>' +
        '</svg>'
    },
    kette: {
      title: 'So löst du eine Buchstabenkette',
      steps: [
        'Oben kleben alle gesuchten Wörter ohne Leerzeichen wie eine Schlange aneinander.',
        'Lies den Hinweis und tippe das erkannte Wort ins Feld ein.',
        'Jedes gefundene Wort wird oben in der Kette farbig abgetrennt!'
      ],
      svg:
        '<svg viewBox="0 0 380 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<rect x="6" y="6" width="368" height="120" rx="14" fill="#f8fbff" stroke="#d6e4f7"/>' +
          '<rect x="18" y="16" width="344" height="36" rx="10" fill="#142b50"/>' +
          '<text x="190" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#ffffff" letter-spacing="1.4">APFELBANANEBROTMILCH</text>' +
          '<g stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3">' +
            '<line x1="104" y1="14" x2="104" y2="56"/><line x1="202" y1="14" x2="202" y2="56"/><line x1="268" y1="14" x2="268" y2="56"/>' +
          '</g>' +
          '<g font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" text-anchor="middle" fill="#ffffff">' +
            '<rect x="18" y="76" width="76" height="34" rx="10" fill="#ef4444"/><text x="56" y="98">APFEL</text>' +
            '<rect x="102" y="76" width="88" height="34" rx="10" fill="#f59e0b"/><text x="146" y="98">BANANE</text>' +
            '<rect x="198" y="76" width="74" height="34" rx="10" fill="#10b981"/><text x="235" y="98">BROT</text>' +
            '<rect x="280" y="76" width="82" height="34" rx="10" fill="#2563eb"/><text x="321" y="98">MILCH</text>' +
          '</g>' +
        '</svg>'
    }
  };

  function renderHowToVisual(kind, esc) {
    const h = HOWTO_VISUALS[kind];
    if (!h) return '';
    const hidden = isHowToHidden(kind);
    return (
      '<div class="rt-howto' + (hidden ? ' is-collapsed' : '') + '">' +
        '<div class="rt-howto-head">' +
          '<span class="rt-howto-title"><span class="rt-howto-pill">So geht’s</span><span>' + esc(h.title) + '</span></span>' +
          '<button type="button" class="rt-howto-toggle" data-rt-howto="' + esc(kind) + '">' + (hidden ? 'Beispiel zeigen' : 'Ausblenden') + '</button>' +
        '</div>' +
        (hidden
          ? ''
          : '<div class="rt-howto-body">' +
              '<div class="rt-howto-svg-wrap">' + h.svg + '</div>' +
              '<ol class="rt-howto-steps">' +
                h.steps.map((s, i) => '<li><span class="rt-howto-num">' + (i + 1) + '</span><span>' + esc(s) + '</span></li>').join('') +
              '</ol>' +
            '</div>') +
      '</div>'
    );
  }

  function bindHowToToggle(app, api) {
    app.querySelectorAll('[data-rt-howto]').forEach(btn => {
      btn.onclick = () => {
        toggleHowTo(btn.dataset.rtHowto);
        api.render();
      };
    });
  }

  /* ── WORTSUCHE DETERMINISTIC GRID BUILDER ─────────────────────────────── */
  function buildWordSearchGrid(puzzle, seedOffset) {
    const words = (puzzle.words || []).slice().sort((a, b) => b.length - a.length);
    const maxLen = words.reduce((m, w) => Math.max(m, w.length), 10);
    const size = Math.max(13, Math.min(16, maxLen + 2));
    const rng = makeRng(hashSeed(puzzle.id + '_' + seedOffset));
    const grid = Array.from({ length: size }, () => Array(size).fill(''));
    const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    const placements = [];

    for (const w of words) {
      let ok = false;
      for (let attempt = 0; attempt < 220; attempt++) {
        const [dr, dc] = dirs[Math.floor(rng() * dirs.length)];
        const rMin = dr === -1 ? w.length - 1 : 0;
        const rMax = dr === 1 ? size - w.length : size - 1;
        const cMin = 0;
        const cMax = dc === 1 ? size - w.length : size - 1;
        if (rMax < rMin || cMax < cMin) continue;
        const r0 = rMin + Math.floor(rng() * (rMax - rMin + 1));
        const c0 = cMin + Math.floor(rng() * (cMax - cMin + 1));
        let fits = true;
        for (let i = 0; i < w.length; i++) {
          const cur = grid[r0 + dr * i][c0 + dc * i];
          if (cur && cur !== w[i]) { fits = false; break; }
        }
        if (fits) {
          const cells = [];
          for (let i = 0; i < w.length; i++) {
            const rr = r0 + dr * i, cc = c0 + dc * i;
            grid[rr][cc] = w[i];
            cells.push(rr + '_' + cc);
          }
          placements.push({ word: w, r0, c0, dr, dc, cells });
          ok = true;
          break;
        }
      }
      if (!ok) {
        // Fallback: guaranteed horizontal scan
        outer: for (let r = 0; r < size; r++) {
          for (let c = 0; c <= size - w.length; c++) {
            let fits = true;
            for (let i = 0; i < w.length; i++) {
              if (grid[r][c + i] && grid[r][c + i] !== w[i]) { fits = false; break; }
            }
            if (fits) {
              const cells = [];
              for (let i = 0; i < w.length; i++) {
                grid[r][c + i] = w[i];
                cells.push(r + '_' + (c + i));
              }
              placements.push({ word: w, r0: r, c0: c, dr: 0, dc: 1, cells });
              break outer;
            }
          }
        }
      }
    }

    const filler = 'ABCDEFGHIJKLMNOPRSTUVWZÄÖÜ';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c]) grid[r][c] = filler[Math.floor(rng() * filler.length)];
      }
    }
    return { size, grid, placements };
  }

  /* ── WORDLE (WORT-KNACKER) POOL FROM DL_WORTSCHATZ ────────────────────── */
  function getWordlePool(level, len) {
    const W = window.DL_WORTSCHATZ || {};
    const list = W[level] || [];
    const seen = new Set();
    const out = [];
    for (const topic of list) {
      for (const wObj of (topic.words || [])) {
        let raw = String(wObj.word || '').split(',')[0].split('/')[0].split('(')[0].trim();
        raw = raw.replace(/^(der|die|das|sich)\s+/i, '').trim();
        if (!/^[A-Za-zÄÖÜäöü]+$/.test(raw)) continue; // keep single clean letters (no ß since ß uppercases to SS)
        const up = raw.toUpperCase();
        if (up.length !== len || seen.has(up)) continue;
        seen.add(up);
        out.push({
          word: up,
          display: (wObj.art ? wObj.art + ' ' : '') + raw,
          def: wObj.def || '',
          vn: wObj.vn || '',
          topic: topic.title
        });
      }
    }
    return out;
  }

  function startWordle(level, len) {
    ep.wdLevel = level || ep.wdLevel;
    ep.wdLen = len || ep.wdLen;
    const pool = getWordlePool(ep.wdLevel, ep.wdLen);
    const chosen = pool.length ? pool[Math.floor(Math.random() * pool.length)] : {
      word: ep.wdLen === 6 ? 'SCHULE' : 'TISCH',
      display: ep.wdLen === 6 ? 'die Schule' : 'der Tisch',
      def: ep.wdLen === 6 ? 'Ort, an dem Kinder und Jugendliche lernen.' : 'Ein Möbelstück mit Platte und Beinen.',
      vn: '',
      topic: 'Basis'
    };
    ep.wdTarget = chosen;
    ep.wdGuesses = [];
    ep.wdCurrent = '';
    ep.wdStatus = 'play';
    ep.wdHintOpen = false;
    ep.wdMsg = '';
  }

  function evalWordleRow(guess, target) {
    const res = Array(target.length).fill('absent');
    const rem = {};
    for (let i = 0; i < target.length; i++) {
      if (guess[i] === target[i]) res[i] = 'correct';
      else rem[target[i]] = (rem[target[i]] || 0) + 1;
    }
    for (let i = 0; i < target.length; i++) {
      if (res[i] === 'correct') continue;
      if (rem[guess[i]] > 0) {
        res[i] = 'present';
        rem[guess[i]]--;
      }
    }
    return res;
  }

  /* ── 4×4 WORT-VERBINDUNG (CONNECTIONS) INIT ───────────────────────────── */
  function getFilteredBoards() {
    const all = denk().verbindungen || [];
    if (ep.cnLevel === 'Alle') return all;
    return all.filter(b => b.level === ep.cnLevel);
  }

  function initConnectionsBoard(idx) {
    const boards = getFilteredBoards();
    if (!boards.length) return;
    ep.cnBoardIdx = ((idx % boards.length) + boards.length) % boards.length;
    const board = boards[ep.cnBoardIdx];
    const allWords = [];
    board.groups.forEach((g, gi) => {
      g.words.forEach(w => allWords.push({ word: w, groupIdx: gi }));
    });
    ep.cnTiles = shuffleWith(allWords, makeRng(hashSeed(board.id + '_' + Date.now())));
    ep.cnSelected = [];
    ep.cnSolved = [];
    ep.cnMistakes = 0;
    ep.cnMsg = '';
    ep.cnOver = false;
  }

  /* ── OPEN HELPERS ─────────────────────────────────────────────────────── */
  function openV1(id, api) {
    detachKeys();
    ep.activeId = id;
    ep.vals = {};
    ep.graded = false;
    ep.activeInp = null;
    ep.wsId = null;
    ep.wsFound = {};
    ep.wsStart = null;
    const p = allV1().find(x => x.id === id);
    if (p && window.DLTracking) {
      window.DLTracking.log({ area: 'raetsel', level: p.level, action: 'open', itemId: p.id, title: p.title });
    }
    api.go('raetsel-item');
  }

  function openDenk(view, api) {
    detachKeys();
    if (view === 'raetsel-wordle' && !ep.wdTarget) startWordle(ep.wdLevel, ep.wdLen);
    if (view === 'raetsel-conn' && !ep.cnTiles.length) initConnectionsBoard(0);
    if (window.DLTracking) {
      window.DLTracking.log({ area: 'raetsel', level: 'A1–C1', action: 'open', itemId: view, title: getCrumb(view) });
    }
    api.go(view);
  }

  function getCrumb(view) {
    if (view === 'raetsel') return 'Rätsel';
    if (view === 'raetsel-wordle') return 'Rätsel / Wort-Knacker (Wordle)';
    if (view === 'raetsel-conn') return 'Rätsel / 4×4 Wort-Verbindung';
    if (view === 'raetsel-komposita') return 'Rätsel / Komposita-Labor';
    if (view === 'raetsel-kuckucksei') return 'Rätsel / Kuckucksei-Logik';
    if (view === 'raetsel-item') {
      const p = allV1().find(x => x.id === ep.activeId);
      return 'Rätsel / ' + (p ? p.title : 'Rätsel');
    }
    return 'Rätsel';
  }

  /* ── RENDER 1: RÄTSEL OVERVIEW & LEVEL BROWSER ────────────────────────── */
  function renderOverview(api) {
    detachKeys();
    const { esc, app } = api;
    const v1 = allV1();
    const dk = denk();
    const wortAll = allWortTopics();
    const isStart = ep.level === 'start';
    const isDenk = ep.level === 'denk';
    const isCw = ep.level === 'kreuzwort';
    const headCls = isStart || isDenk || isCw ? 'is-start' : levelCls(ep.level);

    const headHtml =
      '<div class="page-head ' + headCls + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Rätsel-Studio · Knobeln · Kombinieren · Sprachlogik</span>' +
          '<h1 class="page-title">' + (isStart ? 'Rätsel-Studio (' + (v1.length + 4) + ' Formate &amp; Rätsel)' : (isDenk ? 'Denk- &amp; Logikspiele (A1–C1)' : (isCw ? '2D-Kreuzworträtsel nach Thema (' + wortAll.length + ' · A1–C1)' : 'Wortschatz-Rätsel · Niveau ' + ep.level))) + '</h1>' +
        '</div>' +
        '<div class="pill-bar" role="group" aria-label="Rätsel-Bereich wählen">' +
          '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-rlv="start">Übersicht</button>' +
          '<button type="button" class="' + (isDenk ? 'is-active' : '') + '" data-rlv="denk">Denkspiele (4)</button>' +
          '<button type="button" class="' + (isCw ? 'is-active' : '') + '" data-rlv="kreuzwort">Kreuzwort (' + wortAll.length + ')</button>' +
          ['A1', 'A2', 'B1', 'B2'].map(lv =>
            '<button type="button" class="' + (ep.level === lv ? 'is-active' : '') + '" data-rlv="' + lv + '">' + lv + ' (' + v1.filter(x => x.level === lv).length + ')</button>'
          ).join('') +
        '</div>' +
      '</div>';

    const denkCardsHtml =
      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Denk- &amp; Logikspiele · Mit Köpfchen kombinieren</h2><span>Neu · A1 – C1</span></div>' +
        '<div class="card-grid is-2col">' +
          '<button type="button" class="level-card lvl-a2" data-rdenk="raetsel-wordle">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">WORT</span><span class="level-card-heading">Wort-Knacker (Deutsches Wordle)</span></div>' +
              levelBarsHtml('B1') +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Knacke in 6 Versuchen ein gesuchtes deutsches Wort (5 oder 6 Buchstaben, inkl. Ä/Ö/Ü) — mit Farbsignalen, deutscher Erklärung als Hinweis &amp; Aussprache.</div>' +
              '<div class="level-card-foot"><span class="badge">Unendlich Runden · A1–C1</span><span>Spielen →</span></div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="level-card lvl-b1" data-rdenk="raetsel-conn">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">4×4</span><span class="level-card-heading">Wort-Verbindung (Logik-Gruppen)</span></div>' +
              levelBarsHtml('B2') +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">16 Wörter, 4 versteckte Zusammenhänge: Finde die 4 Gruppen (Bedeutung, Artikel, Verben, D–A–CH, Falsche Freunde) mit maximal 4 Fehlversuchen!</div>' +
              '<div class="level-card-foot"><span class="badge">' + (dk.verbindungen || []).length + ' Logik-Boards · A1–C1</span><span>Spielen →</span></div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="level-card lvl-b2" data-rdenk="raetsel-komposita">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">BAU</span><span class="level-card-heading">Komposita-Labor (Wort-Baukasten)</span></div>' +
              levelBarsHtml('B1') +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Kombiniere Bestimmungswort + Grundwort und wähle den richtigen Artikel — trainiert Wortbildung, Fugen-s und die goldene Artikel-Regel.</div>' +
              '<div class="level-card-foot"><span class="badge">' + (dk.komposita || []).length + ' Komposita · A1–C1</span><span>Spielen →</span></div>' +
            '</div>' +
          '</button>' +
          '<button type="button" class="level-card lvl-c1" data-rdenk="raetsel-kuckucksei">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">LOGIK</span><span class="level-card-heading">Kuckucksei (Was passt nicht?)</span></div>' +
              levelBarsHtml('C1') +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Vier Wörter, ein heimlicher Außenseiter: Erkenne subtile Unterschiede bei Genus, Trennbarkeit, Kasus, Register und Bedeutung — mit klarer Begründung.</div>' +
              '<div class="level-card-foot"><span class="badge">' + (dk.kuckucksei || []).length + ' Logik-Rätsel · A1–C1</span><span>Spielen →</span></div>' +
            '</div>' +
          '</button>' +
        '</div>' +
      '</section>';

    if (isStart) {
      const lvDesc = {
        A1: 'Wortsuchen (Familie, Körper, Freizeit, Wohnen, Verkehr), Treppen-Rätsel mit Lösungswort & Silbenrätsel.',
        A2: 'Echte 2D-Kreuzworträtsel, Ämter- & Musik-Silbenrätsel, Buchstabenkette Essen & Treppen-Rätsel.',
        B1: '7 Treppen-Rätsel (Beruf, Behörden, Gesundheit, Unternehmen, Lernen, Umwelt), Wortsuchen & Haushalts-Kette.',
        B2: 'Anspruchsvolle B2-Treppen-Rätsel mit Lösungswort zu Arbeit & Beruf, Umwelt & Klima sowie Gesellschaft.'
      };
      app.innerHTML = headHtml +
        '<section class="start-intro">' +
          '<p class="start-intro-lead">Wortschatz und Grammatik bleiben am besten im Kopf, wenn man <strong>aktiv nachdenken, kombinieren und um die Ecke denken</strong> muss. Hier findest du alle <strong>' + v1.length + ' klassischen Wortschatz-Rätsel</strong> gebündelt an einem Ort — plus <strong>4 neue Sprachlogik-Denkspiele</strong>.</p>' +
        '</section>' +
        denkCardsHtml +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>Klassische Wortschatz-Rätsel nach Niveau</h2><span>' + v1.length + ' Rätsel · A1 – B2</span></div>' +
          '<div class="card-grid is-2col">' +
            ['A1', 'A2', 'B1', 'B2'].map(lv => {
              const items = v1.filter(x => x.level === lv);
              const done = items.filter(x => isDone(x.id)).length;
              return '<button type="button" class="level-card ' + levelCls(lv) + '" data-rlv="' + lv + '">' +
                '<div class="level-card-band">' +
                  '<div class="level-card-band-left"><span class="level-chip">' + lv + '</span><span class="level-card-heading">Wortschatz-Rätsel ' + lv + '</span></div>' +
                  levelBarsHtml(lv) +
                '</div>' +
                '<div class="level-card-body">' +
                  '<div class="level-card-sub">' + esc(lvDesc[lv]) + '</div>' +
                  '<div class="level-card-foot"><span class="badge tabular-nums">' + items.length + ' Rätsel' + (done ? ' · ' + done + ' ✓' : '') + '</span><span>Öffnen →</span></div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>2D-Kreuzworträtsel nach Wortschatz-Thema</h2><span>' + wortAll.length + ' Themen · A1 – C1</span></div>' +
          '<button type="button" class="level-card lvl-a2" data-rlv="kreuzwort" style="width:100%;text-align:left">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">2D</span><span class="level-card-heading">Alle ' + wortAll.length + ' interaktiven 2D-Kreuzworträtsel (A1–C1)</span></div>' +
              levelBarsHtml('B1') +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Echte 2D-Gitter mit Waagerecht &amp; Senkrecht zu jedem Wortschatz-Thema von A1 bis C1 — direkt mit deutschen Hinweisen spielbar.</div>' +
              '<div class="level-card-foot"><span class="badge tabular-nums">' + wortAll.length + ' Kreuzworträtsel</span><span>Alle öffnen →</span></div>' +
            '</div>' +
          '</button>' +
        '</section>';
    } else if (isDenk) {
      app.innerHTML = headHtml + denkCardsHtml;
    } else if (isCw) {
      const cwLvls = ['Alle', 'A1', 'A2', 'B1', 'B2', 'C1'];
      if (!cwLvls.includes(ep.kindFilter)) ep.kindFilter = 'Alle';
      const q = ep.search.trim().toLowerCase();
      const shownCw = wortAll.filter(t =>
        (ep.kindFilter === 'Alle' || t.level === ep.kindFilter) &&
        (!q || (t.title || '').toLowerCase().includes(q))
      );
      app.innerHTML = headHtml +
        renderHowToVisual('grid2d', esc) +
        '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px">' +
          '<div class="pill-bar">' +
            cwLvls.map(lv =>
              '<button type="button" class="' + (ep.kindFilter === lv ? 'is-active' : '') + '" data-rkind="' + lv + '">' + lv + '</button>'
            ).join('') +
          '</div>' +
          '<span class="badge tabular-nums">' + shownCw.length + ' Kreuzworträtsel</span>' +
        '</div>' +
        '<input id="rSearch" class="text-input" style="margin-bottom:14px;font-size:13.5px" type="search" value="' + esc(ep.search) + '" placeholder="Kreuzworträtsel-Thema suchen …">' +
        '<div class="card-grid is-2col">' +
          shownCw.map((t, idx) =>
            '<button type="button" class="topic-card" data-rcw-open="' + esc(t.id) + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + esc(t.level) + '</span>' +
                '<div>' +
                  '<div class="topic-card-title">' + esc(t.title) + '</div>' +
                  '<div class="topic-card-sub">2D-Kreuzworträtsel · ' + (t.words ? t.words.length : 0) + ' Wörter im Pool</div>' +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot"><span class="badge">' + esc(t.level) + ' · 2D-Gitter</span><span>Spielen →</span></div>' +
            '</button>'
          ).join('') +
        '</div>';
    } else {
      const inLevel = v1.filter(x => x.level === ep.level);
      const kinds = ['Alle', ...new Set(inLevel.map(x => x.kind))];
      if (!kinds.includes(ep.kindFilter)) ep.kindFilter = 'Alle';
      const q = ep.search.trim().toLowerCase();
      const shown = inLevel.filter(x =>
        (ep.kindFilter === 'Alle' || x.kind === ep.kindFilter) &&
        (!q || x.title.toLowerCase().includes(q) || x.topic.toLowerCase().includes(q))
      );

      app.innerHTML = headHtml +
        '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px">' +
          '<div class="pill-bar">' +
            kinds.map(k =>
              '<button type="button" class="' + (ep.kindFilter === k ? 'is-active' : '') + '" data-rkind="' + k + '">' + (k === 'Alle' ? 'Alle' : kindLabel(k)) + '</button>'
            ).join('') +
          '</div>' +
          '<span class="badge tabular-nums">' + shown.length + ' Rätsel</span>' +
        '</div>' +
        '<input id="rSearch" class="text-input" style="margin-bottom:14px;font-size:13.5px" type="search" value="' + esc(ep.search) + '" placeholder="Rätsel oder Thema auf Niveau ' + ep.level + ' suchen …">' +
        '<div class="card-grid is-2col">' +
          shown.map((p, idx) => {
            const cnt = p.words ? p.words.length : (p.items ? p.items.length : 0);
            const done = isDone(p.id);
            return '<button type="button" class="topic-card' + (done ? ' is-passed' : '') + '" data-ropen="' + p.id + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + String(idx + 1).padStart(2, '0') + '</span>' +
                '<div>' +
                  '<div class="topic-card-title">' + esc(p.title) + '</div>' +
                  '<div class="topic-card-sub">' + esc(kindLabel(p.kind)) + ' · ' + cnt + ' Begriffe' + (p.loesung ? ' · 🔑 Lösungswort' : '') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot">' +
                (done ? '<span class="badge badge-good">✓ Gelöst</span>' : '<span class="badge">' + esc(kindLabel(p.kind)) + '</span>') +
                '<span>Lösen →</span>' +
              '</div>' +
            '</button>';
          }).join('') +
        '</div>';
    }

    app.querySelectorAll('[data-rlv]').forEach(b => {
      b.onclick = () => { ep.level = b.dataset.rlv; ep.kindFilter = 'Alle'; ep.search = ''; api.render(); };
    });
    app.querySelectorAll('[data-rdenk]').forEach(b => {
      b.onclick = () => openDenk(b.dataset.rdenk, api);
    });
    app.querySelectorAll('[data-rcw-open]').forEach(b => {
      b.onclick = () => { if (api.openWortCrossword) api.openWortCrossword(b.dataset.rcwOpen); };
    });
    bindHowToToggle(app, api);
    app.querySelectorAll('[data-rkind]').forEach(b => {
      b.onclick = () => { ep.kindFilter = b.dataset.rkind; api.render(); };
    });
    const rs = document.getElementById('rSearch');
    if (rs) {
      rs.oninput = e => {
        ep.search = e.target.value;
        api.render();
        const fresh = document.getElementById('rSearch');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      };
    }
    app.querySelectorAll('[data-ropen]').forEach(b => {
      b.onclick = () => openV1(b.dataset.ropen, api);
    });
  }

  /* ── RENDER 2: PLAY ANY OF THE 36 EXTRACTED V1 WORTSCHATZ RÄTSEL ──────── */
  function renderV1Item(api) {
    detachKeys();
    const { esc, app } = api;
    const p = allV1().find(x => x.id === ep.activeId);
    if (!p) { api.go('raetsel'); return; }

    let body = '';

    if (p.kind === 'treppen') {
      const maxMark = Math.max(...p.words.map(w => (w.markPos || 1) - 1));
      let totalCells = 0, goodCells = 0;

      const rowsHtml = p.words.map((w, wi) => {
        const mIdx = (w.markPos || 1) - 1;
        const pad = maxMark - mIdx;
        let boxes = '';
        for (let s = 0; s < pad; s++) boxes += '<span class="tr-spacer"></span>';
        for (let ci = 0; ci < w.answer.length; ci++) {
          totalCells++;
          const k = wi + '_' + ci;
          const val = (ep.vals[k] || '').toUpperCase();
          const ansCh = w.answer[ci].toUpperCase();
          const ok = val === ansCh;
          if (ep.graded && ok) goodCells++;
          const cls = 'tr-box' + (ci === mIdx ? ' is-mark' : '') + (ep.graded ? (ok ? ' is-good' : ' is-bad') : '');
          boxes += '<input type="text" maxlength="1" class="' + cls + '" id="tr_' + k + '" data-tr="' + k + '" data-wi="' + wi + '" data-ci="' + ci + '" value="' + esc(val) + '" aria-label="Wort ' + (wi + 1) + ' Buchstabe ' + (ci + 1) + '">';
        }
        return '<div class="tr-row"><span class="tr-num">' + (wi + 1) + '</span><div class="tr-boxes">' + boxes + '</div></div>';
      }).join('');

      const loesBoxes = p.words.map((w, wi) => {
        const mIdx = (w.markPos || 1) - 1;
        const ch = (ep.vals[wi + '_' + mIdx] || '').toUpperCase();
        const ansCh = (w.answer[mIdx] || '').toUpperCase();
        const cls = 'tr-box is-loes' + (ep.graded ? (ch === ansCh ? ' is-good' : ' is-bad') : '');
        return '<span class="' + cls + '" id="trLoes_' + wi + '">' + esc(ch || '·') + '</span>';
      }).join('');

      body =
        '<div class="work-top"><span class="kicker">Treppen-Kreuzworträtsel · ' + p.words.length + ' Wörter</span><span class="badge">🔑 Lösungswort</span></div>' +
        '<div class="umlaut-bar"><span style="font-size:11.5px;font-weight:700;color:#526b91;margin-right:4px">Sonderzeichen:</span>' +
          ['Ä', 'Ö', 'Ü', 'ß'].map(ch => '<button type="button" class="umlaut-btn" data-ruml="' + ch + '">' + ch + '</button>').join('') +
        '</div>' +
        '<div class="tr-clues">' + p.words.map(w => '<div class="tr-clue">' + esc(w.clue) + ' <span style="color:#526b91">(' + w.answer.length + ')</span></div>').join('') + '</div>' +
        '<div class="tr-board">' + rowsHtml + '</div>' +
        '<div class="tr-loes-bar"><strong>🔑 Lösungswort:</strong> <span>' + esc(p.loesungHint || '') + '</span><div class="tr-boxes" style="margin-top:6px">' + loesBoxes + '</div></div>' +
        (ep.graded ? '<div class="feedback ' + (goodCells === totalCells ? 'is-good' : 'is-bad') + '"><strong>' + goodCells + ' / ' + totalCells + ' Buchstaben richtig' + (goodCells === totalCells ? ' — Lösungswort: ' + esc(p.loesung) + '!' : '.') + '</strong></div>' : '') +
        '<div class="work-foot"><div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" id="btnRCheck">Prüfen</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnRSolve">Lösung zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnRReset">Zurücksetzen</button>' +
        '</div></div>';

    } else if (p.kind === 'grid2d') {
      let maxR = 0, maxC = 0;
      const cellMap = {};
      for (const w of p.words) {
        for (let i = 0; i < w.answer.length; i++) {
          const rr = w.dir === 'V' ? w.r + i : w.r;
          const cc = w.dir === 'H' ? w.c + i : w.c;
          if (rr > maxR) maxR = rr;
          if (cc > maxC) maxC = cc;
          const k = rr + '_' + cc;
          if (!cellMap[k]) cellMap[k] = { ch: w.answer[i].toUpperCase(), num: 0, cross: false };
          else cellMap[k].cross = true;
          if (i === 0) cellMap[k].num = w.num;
        }
      }
      const rows = maxR + 1, cols = maxC + 1;
      let total = 0, good = 0;
      let gridHtml = '<div class="cw-grid" style="grid-template-columns:repeat(' + cols + ', 32px)">';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = cellMap[r + '_' + c];
          if (!cell) gridHtml += '<div class="cw-cell is-block"></div>';
          else {
            total++;
            const k = r + '_' + c;
            const v = (ep.vals[k] || '').toUpperCase();
            const ok = v === cell.ch;
            if (ep.graded && ok) good++;
            const cls = 'cw-cell is-open' + (cell.cross ? ' is-cross' : '') + (ep.graded ? (ok ? ' is-good' : ' is-bad') : '');
            gridHtml += '<div class="' + cls + '">' +
              (cell.num ? '<span class="cw-num">' + cell.num + '</span>' : '') +
              '<input type="text" maxlength="1" class="cw-inp" id="g2_' + k + '" data-g2="' + k + '" value="' + esc(v) + '">' +
            '</div>';
          }
        }
      }
      gridHtml += '</div>';
      const across = p.words.filter(w => w.dir === 'H').sort((a, b) => a.num - b.num);
      const down = p.words.filter(w => w.dir === 'V').sort((a, b) => a.num - b.num);

      body =
        '<div class="work-top"><span class="kicker">2D-Kreuzworträtsel · ' + p.words.length + ' Begriffe</span><span class="badge">Waagerecht &amp; Senkrecht</span></div>' +
        '<div class="umlaut-bar"><span style="font-size:11.5px;font-weight:700;color:#526b91;margin-right:4px">Sonderzeichen:</span>' +
          ['Ä', 'Ö', 'Ü', 'ß'].map(ch => '<button type="button" class="umlaut-btn" data-ruml="' + ch + '">' + ch + '</button>').join('') +
        '</div>' +
        '<div class="cw-layout">' +
          '<div class="cw-grid-wrap">' + gridHtml + '</div>' +
          '<div class="cw-clues">' +
            '<div class="cw-clue-box"><h3>Waagerecht →</h3>' + across.map(w => '<div class="cw-clue-item"><b>' + w.num + '.</b> ' + esc(w.clue) + ' <span style="color:#526b91">(' + w.answer.length + ')</span></div>').join('') + '</div>' +
            '<div class="cw-clue-box"><h3>Senkrecht ↓</h3>' + down.map(w => '<div class="cw-clue-item"><b>' + w.num + '.</b> ' + esc(w.clue) + ' <span style="color:#526b91">(' + w.answer.length + ')</span></div>').join('') + '</div>' +
          '</div>' +
        '</div>' +
        (ep.graded ? '<div class="feedback ' + (good === total ? 'is-good' : 'is-bad') + '"><strong>' + good + ' / ' + total + ' Buchstaben richtig.</strong></div>' : '') +
        '<div class="work-foot"><div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" id="btnRCheck">Prüfen</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnRSolve">Lösung zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnRReset">Zurücksetzen</button>' +
        '</div></div>';

    } else if (p.kind === 'wortsuche') {
      if (ep.wsId !== p.id || !ep.wsGrid) {
        const built = buildWordSearchGrid(p, ep.wsSeed);
        ep.wsId = p.id;
        ep.wsGrid = built;
        ep.wsPlacements = built.placements;
        ep.wsFound = {};
        ep.wsStart = null;
      }
      const { size, grid, placements } = ep.wsGrid;
      const foundCells = new Set();
      Object.keys(ep.wsFound).forEach(w => {
        const pl = placements.find(x => x.word === w);
        if (pl) pl.cells.forEach(c => foundCells.add(c));
      });
      const foundCnt = Object.keys(ep.wsFound).length;
      const allFound = foundCnt === placements.length && placements.length > 0;

      let gHtml = '<div class="ws-grid" style="grid-template-columns:repeat(' + size + ', minmax(24px, 32px))">';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const k = r + '_' + c;
          const isStart = ep.wsStart && ep.wsStart.r === r && ep.wsStart.c === c;
          const isF = foundCells.has(k);
          const cls = 'ws-cell' + (isF ? ' is-found' : '') + (isStart ? ' is-start' : '');
          gHtml += '<button type="button" class="' + cls + '" data-wsc="' + k + '">' + esc(grid[r][c]) + '</button>';
        }
      }
      gHtml += '</div>';

      body =
        '<div class="work-top"><span class="kicker">Wortsuche · ' + foundCnt + ' / ' + placements.length + ' Wörter gefunden</span><span class="badge">Ersten &amp; letzten Buchstaben klicken</span></div>' +
        '<p style="margin:0 0 12px;font-size:13.5px;color:#526b91">Klicke zuerst den <strong>ersten Buchstaben</strong> eines versteckten Wortes an und dann den <strong>letzten Buchstaben</strong> (waagerecht, senkrecht oder diagonal).</p>' +
        '<div class="ws-layout">' +
          '<div class="ws-grid-wrap">' + gHtml + '</div>' +
          '<div class="ws-list">' +
            '<h3>Gesuchte Wörter (' + placements.length + ')</h3>' +
            '<div class="ws-chips">' +
              placements.map(pl =>
                '<span class="ws-word' + (ep.wsFound[pl.word] ? ' is-found' : '') + '">' + (ep.wsFound[pl.word] ? '✓ ' : '') + esc(pl.word) + '</span>'
              ).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        (allFound ? '<div class="feedback is-good" style="margin-top:14px"><strong>Stark! Alle ' + placements.length + ' Wörter im Gitter gefunden!</strong></div>' : '') +
        '<div class="work-foot"><div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnWsHint">💡 1 Wort zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnWsShuffle">Neues Gitter mischen</button>' +
        '</div></div>';

    } else if (p.kind === 'silben' || p.kind === 'kette') {
      const items = p.items || [];
      let okCnt = 0;
      const itemsHtml = items.map((it, i) => {
        const v = ep.vals['s_' + i] || '';
        const ok = ep.graded && matchLoose(v, it.answer);
        const bad = ep.graded && !ok;
        if (ok) okCnt++;
        return '<div class="luecke-item">' +
          '<div class="luecke-prompt">' + (i + 1) + '. ' + esc(it.prompt) + '</div>' +
          '<div class="luecke-row">' +
            '<input type="text" id="sr_' + i + '" class="text-input' + (ok ? ' is-good' : (bad ? ' is-bad' : '')) + '" data-sr="s_' + i + '" value="' + esc(v) + '" placeholder="Wort eingeben …">' +
            (bad ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">→ ' + esc(it.answer) + '</span>' : '') +
          '</div>' +
        '</div>';
      }).join('');

      let topBank = '';
      if (p.kind === 'silben') {
        topBank =
          '<div class="word-bank" style="margin-bottom:14px">' +
            '<span class="word-bank-label">Silben (anklicken zum Einfügen):</span>' +
            (p.syllables || []).map(syl => '<button type="button" class="bank-chip" data-syl="' + esc(syl.replace(/-/g, '')) + '">' + esc(syl) + '</button>').join('') +
          '</div>';
      } else {
        // Highlight words found in chain
        let chainDisplay = esc(p.chain || '');
        if (ep.graded) {
          items.forEach((it, i) => {
            if (matchLoose(ep.vals['s_' + i], it.answer)) {
              const up = it.answer.toUpperCase();
              chainDisplay = chainDisplay.replace(up, '<mark class="chain-hit">' + up + '</mark>');
            }
          });
        }
        topBank = '<div class="chain-box">' + chainDisplay + '</div>';
      }

      body =
        '<div class="work-top"><span class="kicker">' + esc(kindLabel(p.kind)) + ' · ' + items.length + ' Wörter</span><span class="badge">' + esc(p.topic) + '</span></div>' +
        '<div class="umlaut-bar"><span style="font-size:11.5px;font-weight:700;color:#526b91;margin-right:4px">Sonderzeichen:</span>' +
          ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß'].map(ch => '<button type="button" class="umlaut-btn" data-ruml="' + ch + '">' + ch + '</button>').join('') +
        '</div>' +
        topBank +
        itemsHtml +
        (ep.graded ? '<div class="feedback ' + (okCnt === items.length ? 'is-good' : 'is-bad') + '"><strong>' + okCnt + ' / ' + items.length + ' richtig.</strong></div>' : '') +
        '<div class="work-foot"><div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" id="btnRCheck">Alle prüfen</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnRSolve">Lösung zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnRReset">Zurücksetzen</button>' +
        '</div></div>';
    }

    app.innerHTML =
      '<div class="page-head ' + levelCls(p.level) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Rätsel · ' + esc(p.level) + ' · ' + esc(p.topic) + '</span><h1 class="page-title">' + esc(p.title) + '</h1></div>' +
        '<span class="badge">' + esc(kindLabel(p.kind)) + '</span>' +
      '</div>' +
      '<section class="work-card">' + renderHowToVisual(p.kind, esc) + body + '</section>';

    bindHowToToggle(app, api);

    // Bind events per puzzle kind
    if (p.kind === 'treppen') {
      app.querySelectorAll('[data-tr]').forEach(inp => {
        inp.onfocus = () => { ep.activeInp = inp.id; inp.select(); };
        inp.oninput = () => {
          const ch = (inp.value || '').slice(-1).toUpperCase();
          inp.value = ch;
          ep.vals[inp.dataset.tr] = ch;
          ep.graded = false;
          const wi = Number(inp.dataset.wi), ci = Number(inp.dataset.ci);
          const w = p.words[wi];
          if (ci === (w.markPos || 1) - 1) {
            const lm = document.getElementById('trLoes_' + wi);
            if (lm) lm.textContent = ch || '·';
          }
          if (ch) {
            const nxt = document.getElementById('tr_' + wi + '_' + (ci + 1)) || document.getElementById('tr_' + (wi + 1) + '_0');
            if (nxt) nxt.focus();
          }
        };
        inp.onkeydown = e => {
          if (e.key === 'Backspace' && !inp.value) {
            const wi = Number(inp.dataset.wi), ci = Number(inp.dataset.ci);
            const prev = document.getElementById('tr_' + wi + '_' + (ci - 1));
            if (prev) prev.focus();
          }
        };
      });
      document.getElementById('btnRCheck').onclick = () => {
        ep.graded = true;
        let tot = 0, ok = 0;
        p.words.forEach((w, wi) => {
          for (let ci = 0; ci < w.answer.length; ci++) {
            tot++;
            if ((ep.vals[wi + '_' + ci] || '').toUpperCase() === w.answer[ci].toUpperCase()) ok++;
          }
        });
        if (ok === tot) markDone(p.id);
        if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: p.level, action: 'check', itemId: p.id, title: p.title, score: ok, total: tot });
        api.render();
      };
      document.getElementById('btnRSolve').onclick = () => {
        p.words.forEach((w, wi) => {
          for (let ci = 0; ci < w.answer.length; ci++) ep.vals[wi + '_' + ci] = w.answer[ci].toUpperCase();
        });
        ep.graded = true;
        api.render();
      };
      document.getElementById('btnRReset').onclick = () => { ep.vals = {}; ep.graded = false; api.render(); };
    } else if (p.kind === 'grid2d') {
      app.querySelectorAll('[data-g2]').forEach(inp => {
        inp.onfocus = () => { ep.activeInp = inp.id; inp.select(); };
        inp.oninput = () => {
          const ch = (inp.value || '').slice(-1).toUpperCase();
          inp.value = ch;
          ep.vals[inp.dataset.g2] = ch;
          ep.graded = false;
          if (ch) {
            const [r, c] = inp.dataset.g2.split('_').map(Number);
            const nr = document.getElementById('g2_' + r + '_' + (c + 1));
            const nd = document.getElementById('g2_' + (r + 1) + '_' + c);
            if (nr) nr.focus(); else if (nd) nd.focus();
          }
        };
      });
      document.getElementById('btnRCheck').onclick = () => {
        ep.graded = true;
        const map = {};
        for (const w of p.words) {
          for (let i = 0; i < w.answer.length; i++) {
            const rr = w.dir === 'V' ? w.r + i : w.r;
            const cc = w.dir === 'H' ? w.c + i : w.c;
            map[rr + '_' + cc] = w.answer[i].toUpperCase();
          }
        }
        const keys = Object.keys(map);
        const ok = keys.filter(k => (ep.vals[k] || '').toUpperCase() === map[k]).length;
        if (ok === keys.length) markDone(p.id);
        if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: p.level, action: 'check', itemId: p.id, title: p.title, score: ok, total: keys.length });
        api.render();
      };
      document.getElementById('btnRSolve').onclick = () => {
        for (const w of p.words) {
          for (let i = 0; i < w.answer.length; i++) {
            const rr = w.dir === 'V' ? w.r + i : w.r;
            const cc = w.dir === 'H' ? w.c + i : w.c;
            ep.vals[rr + '_' + cc] = w.answer[i].toUpperCase();
          }
        }
        ep.graded = true;
        api.render();
      };
      document.getElementById('btnRReset').onclick = () => { ep.vals = {}; ep.graded = false; api.render(); };
    } else if (p.kind === 'wortsuche') {
      app.querySelectorAll('[data-wsc]').forEach(btn => {
        btn.onclick = () => {
          const [r, c] = btn.dataset.wsc.split('_').map(Number);
          if (!ep.wsStart) {
            ep.wsStart = { r, c };
            api.render();
            return;
          }
          const r1 = ep.wsStart.r, c1 = ep.wsStart.c;
          ep.wsStart = null;
          if (r1 === r && c1 === c) { api.render(); return; }
          const dr = Math.sign(r - r1), dc = Math.sign(c - c1);
          const stepsR = Math.abs(r - r1), stepsC = Math.abs(c - c1);
          if (stepsR !== 0 && stepsC !== 0 && stepsR !== stepsC) { api.render(); return; }
          const steps = Math.max(stepsR, stepsC);
          let str = '';
          for (let i = 0; i <= steps; i++) str += ep.wsGrid.grid[r1 + dr * i][c1 + dc * i];
          const rev = str.split('').reverse().join('');
          const hit = ep.wsPlacements.find(pl => !ep.wsFound[pl.word] && (pl.word === str || pl.word === rev));
          if (hit) {
            ep.wsFound[hit.word] = true;
            if (Object.keys(ep.wsFound).length === ep.wsPlacements.length) {
              markDone(p.id);
              if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: p.level, action: 'finish', itemId: p.id, title: p.title, score: ep.wsPlacements.length, total: ep.wsPlacements.length });
            }
          }
          api.render();
        };
      });
      document.getElementById('btnWsHint').onclick = () => {
        const next = ep.wsPlacements.find(pl => !ep.wsFound[pl.word]);
        if (next) ep.wsFound[next.word] = true;
        if (Object.keys(ep.wsFound).length === ep.wsPlacements.length) markDone(p.id);
        api.render();
      };
      document.getElementById('btnWsShuffle').onclick = () => {
        ep.wsSeed++;
        ep.wsGrid = null;
        ep.wsFound = {};
        ep.wsStart = null;
        api.render();
      };
    } else if (p.kind === 'silben' || p.kind === 'kette') {
      app.querySelectorAll('[data-sr]').forEach(inp => {
        inp.onfocus = () => { ep.activeInp = inp.id; };
        inp.oninput = () => { ep.vals[inp.dataset.sr] = inp.value; };
      });
      app.querySelectorAll('[data-syl]').forEach(b => {
        b.onclick = () => {
          let target = ep.activeInp && document.getElementById(ep.activeInp);
          if (!target) target = document.querySelector('[data-sr]');
          if (target) {
            const add = target.value ? b.dataset.syl.toLowerCase() : (b.dataset.syl.charAt(0).toUpperCase() + b.dataset.syl.slice(1).toLowerCase());
            target.value = target.value + add;
            ep.vals[target.dataset.sr] = target.value;
            target.focus();
          }
        };
      });
      document.getElementById('btnRCheck').onclick = () => {
        ep.graded = true;
        const ok = (p.items || []).filter((it, i) => matchLoose(ep.vals['s_' + i], it.answer)).length;
        if (ok === p.items.length) markDone(p.id);
        if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: p.level, action: 'check', itemId: p.id, title: p.title, score: ok, total: p.items.length });
        api.render();
      };
      document.getElementById('btnRSolve').onclick = () => {
        (p.items || []).forEach((it, i) => { ep.vals['s_' + i] = it.answer; });
        ep.graded = true;
        api.render();
      };
      document.getElementById('btnRReset').onclick = () => { ep.vals = {}; ep.graded = false; api.render(); };
    }

    app.querySelectorAll('[data-ruml]').forEach(b => {
      b.onclick = () => {
        const el = ep.activeInp && document.getElementById(ep.activeInp);
        if (!el) return;
        if (el.maxLength === 1) {
          el.value = b.dataset.ruml;
        } else {
          const s = el.selectionStart || el.value.length;
          el.value = el.value.slice(0, s) + b.dataset.ruml + el.value.slice(s);
        }
        el.dispatchEvent(new Event('input'));
        el.focus();
      };
    });
  }

  /* ── RENDER 3: WORT-KNACKER (DEUTSCHES WORDLE · A1–C1) ────────────────── */
  function renderWordle(api) {
    detachKeys();
    const { esc, app, speakDe, addMerk } = api;
    if (!ep.wdTarget) startWordle(ep.wdLevel, ep.wdLen);
    const target = ep.wdTarget.word;
    const len = target.length;

    // Keyboard letter status map
    const keyStatus = {};
    const rank = { absent: 1, present: 2, correct: 3 };
    ep.wdGuesses.forEach(g => {
      const ev = evalWordleRow(g, target);
      for (let i = 0; i < g.length; i++) {
        const ch = g[i];
        if (!keyStatus[ch] || rank[ev[i]] > rank[keyStatus[ch]]) keyStatus[ch] = ev[i];
      }
    });

    let rowsHtml = '';
    for (let r = 0; r < 6; r++) {
      const isPast = r < ep.wdGuesses.length;
      const isCur = r === ep.wdGuesses.length && ep.wdStatus === 'play';
      const str = isPast ? ep.wdGuesses[r] : (isCur ? ep.wdCurrent : '');
      const ev = isPast ? evalWordleRow(str, target) : null;
      rowsHtml += '<div class="wd-row" style="grid-template-columns:repeat(' + len + ', 1fr)">';
      for (let c = 0; c < len; c++) {
        const ch = str[c] || '';
        const cls = 'wd-tile' + (ev ? (' is-' + ev[c]) : (ch ? ' is-filled' : ''));
        rowsHtml += '<div class="' + cls + '">' + esc(ch) + '</div>';
      }
      rowsHtml += '</div>';
    }

    const kbRows = [
      ['Q','W','E','R','T','Z','U','I','O','P','Ü'],
      ['A','S','D','F','G','H','J','K','L','Ö','Ä'],
      ['ENTER','Y','X','C','V','B','N','M','BACK']
    ];

    const kbHtml = '<div class="wd-kb">' + kbRows.map(row =>
      '<div class="wd-kb-row">' + row.map(k => {
        const lbl = k === 'ENTER' ? 'Prüfen ⏎' : (k === 'BACK' ? '⌫' : k);
        const cls = 'wd-key' + (k === 'ENTER' || k === 'BACK' ? ' is-wide' : '') + (keyStatus[k] ? ' is-' + keyStatus[k] : '');
        return '<button type="button" class="' + cls + '" data-wdk="' + k + '">' + lbl + '</button>';
      }).join('') + '</div>'
    ).join('') + '</div>';

    app.innerHTML =
      '<div class="page-head ' + levelCls(ep.wdLevel) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Denkspiel · Deutsches Wordle</span><h1 class="page-title">Wort-Knacker · ' + ep.wdLevel + ' (' + len + ' Buchstaben)</h1></div>' +
        '<div class="pill-bar">' +
          ['A1', 'A2', 'B1', 'B2', 'C1'].map(lv => '<button type="button" class="' + (ep.wdLevel === lv ? 'is-active' : '') + '" data-wdlv="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<section class="work-card">' +
        renderHowToVisual('wordle', esc) +
        '<div class="work-top">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' +
            '<span class="kicker">Versuch ' + Math.min(ep.wdGuesses.length + 1, 6) + ' / 6</span>' +
            '<span class="badge">Thema: ' + esc(ep.wdTarget.topic) + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-sm' + (ep.wdLen === 5 ? ' btn-primary' : ' btn-soft') + '" data-wdlen="5">5 Buchst.</button>' +
            '<button type="button" class="btn btn-sm' + (ep.wdLen === 6 ? ' btn-primary' : ' btn-soft') + '" data-wdlen="6">6 Buchst.</button>' +
          '</div>' +
        '</div>' +
        '<div class="wd-legend">' +
          '<span><i class="wd-dot is-correct"></i> Richtiger Platz</span>' +
          '<span><i class="wd-dot is-present"></i> Im Wort, anderer Platz</span>' +
          '<span><i class="wd-dot is-absent"></i> Nicht im Wort</span>' +
        '</div>' +
        (ep.wdHintOpen && ep.wdTarget.def
          ? '<div class="trap-box" style="margin-bottom:14px"><strong>💡 Hinweis:</strong> ' + esc(ep.wdTarget.def) + '</div>'
          : '') +
        '<div class="wd-board">' + rowsHtml + '</div>' +
        (ep.wdMsg ? '<div style="text-align:center;font-size:13px;font-weight:700;color:#244e91;margin:8px 0">' + esc(ep.wdMsg) + '</div>' : '') +
        (ep.wdStatus !== 'play'
          ? '<div class="feedback ' + (ep.wdStatus === 'won' ? 'is-good' : 'is-bad') + '" style="margin:14px 0">' +
              '<strong>' + (ep.wdStatus === 'won' ? 'Geknackt in ' + ep.wdGuesses.length + ' ' + (ep.wdGuesses.length === 1 ? 'Versuch' : 'Versuchen') + '!' : 'Schade — gesucht war:') + ' ' + esc(ep.wdTarget.display) + '</strong>' +
              (ep.wdTarget.def ? '<div style="margin-top:4px;font-size:13.5px">' + esc(ep.wdTarget.def) + '</div>' : '') +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
                '<button type="button" class="btn btn-soft btn-sm" id="btnWdSpeak">🔊 Anhören</button>' +
                '<button type="button" class="btn btn-sm" id="btnWdMerk">☆ In Merkbox</button>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnWdNext">Nächstes Wort →</button>' +
              '</div>' +
            '</div>'
          : '') +
        kbHtml +
        '<div class="work-foot">' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnWdHint"' + (!ep.wdTarget.def || ep.wdHintOpen ? ' disabled' : '') + '>💡 Hinweis (Erklärung)</button>' +
          '<button type="button" class="btn btn-sm" id="btnWdNew">Neues Wort</button>' +
        '</div>' +
      '</section>';

    function pressKey(k) {
      if (ep.wdStatus !== 'play') return;
      ep.wdMsg = '';
      if (k === 'BACK') {
        ep.wdCurrent = ep.wdCurrent.slice(0, -1);
      } else if (k === 'ENTER') {
        if (ep.wdCurrent.length < len) {
          ep.wdMsg = 'Bitte genau ' + len + ' Buchstaben eingeben.';
        } else {
          ep.wdGuesses.push(ep.wdCurrent);
          if (ep.wdCurrent === target) {
            ep.wdStatus = 'won';
            if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: ep.wdLevel, action: 'finish', itemId: 'wordle-' + target, title: 'Wort-Knacker · ' + ep.wdTarget.display, score: 7 - ep.wdGuesses.length, total: 6 });
          } else if (ep.wdGuesses.length >= 6) {
            ep.wdStatus = 'lost';
            if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: ep.wdLevel, action: 'finish', itemId: 'wordle-' + target, title: 'Wort-Knacker · ' + ep.wdTarget.display, score: 0, total: 6 });
          }
          ep.wdCurrent = '';
        }
      } else if (/^[A-ZÄÖÜ]$/.test(k) && ep.wdCurrent.length < len) {
        ep.wdCurrent += k;
      }
      api.render();
    }

    app.querySelectorAll('[data-wdk]').forEach(b => { b.onclick = () => pressKey(b.dataset.wdk); });
    app.querySelectorAll('[data-wdlv]').forEach(b => { b.onclick = () => { startWordle(b.dataset.wdlv, ep.wdLen); api.render(); }; });
    app.querySelectorAll('[data-wdlen]').forEach(b => { b.onclick = () => { startWordle(ep.wdLevel, Number(b.dataset.wdlen)); api.render(); }; });
    const hb = document.getElementById('btnWdHint'); if (hb) hb.onclick = () => { ep.wdHintOpen = true; api.render(); };
    const nb = document.getElementById('btnWdNew'); if (nb) nb.onclick = () => { startWordle(ep.wdLevel, ep.wdLen); api.render(); };
    const nx = document.getElementById('btnWdNext'); if (nx) nx.onclick = () => { startWordle(ep.wdLevel, ep.wdLen); api.render(); };
    const sp = document.getElementById('btnWdSpeak'); if (sp) sp.onclick = () => speakDe(ep.wdTarget.display);
    const mk = document.getElementById('btnWdMerk');
    if (mk) mk.onclick = () => {
      addMerk({ id: 'wd-' + target, level: ep.wdLevel, source: 'Wort-Knacker · ' + ep.wdLevel, front: ep.wdTarget.display, back: ep.wdTarget.def || ep.wdTarget.vn, note: ep.wdTarget.topic });
      mk.textContent = '★ Gemerkt';
    };

    keyHandler = e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Backspace') { e.preventDefault(); pressKey('BACK'); }
      else if (e.key === 'Enter') { e.preventDefault(); pressKey('ENTER'); }
      else if (/^[a-zA-ZäöüÄÖÜ]$/.test(e.key)) { pressKey(e.key.toUpperCase()); }
    };
    window.addEventListener('keydown', keyHandler);
  }

  /* ── RENDER 4: 4×4 WORT-VERBINDUNG (DEUTSCHES CONNECTIONS) ────────────── */
  function renderConnections(api) {
    detachKeys();
    const { esc, app } = api;
    const boards = getFilteredBoards();
    if (!boards.length) { ep.cnLevel = 'Alle'; }
    const activeBoards = getFilteredBoards();
    const board = activeBoards[Math.min(ep.cnBoardIdx, activeBoards.length - 1)];
    if (!board) { api.go('raetsel'); return; }
    if (!ep.cnTiles.length) initConnectionsBoard(ep.cnBoardIdx);

    const remainingTiles = ep.cnTiles.filter(t => !ep.cnSolved.includes(t.groupIdx));
    const solvedHtml = ep.cnSolved.map(gi => {
      const g = board.groups[gi];
      return '<div class="cn-solved is-tier-' + g.tier + '">' +
        '<div class="cn-solved-title">' + esc(g.name) + '</div>' +
        '<div class="cn-solved-words">' + g.words.map(w => esc(w)).join(' · ') + '</div>' +
        '<div class="cn-solved-note">' + esc(g.note) + '</div>' +
      '</div>';
    }).join('');

    const dots = Array.from({ length: 4 }, (_, i) => '<i class="cn-life' + (i < (4 - ep.cnMistakes) ? ' is-on' : '') + '"></i>').join('');

    app.innerHTML =
      '<div class="page-head ' + levelCls(board.level) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Denkspiel · 4×4 Logik-Gruppen</span><h1 class="page-title">' + esc(board.title) + '</h1></div>' +
        '<div class="pill-bar">' +
          ['Alle', 'A1–A2', 'B1', 'B2–C1'].map(lv => '<button type="button" class="' + (ep.cnLevel === lv ? 'is-active' : '') + '" data-cnlv="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<section class="work-card">' +
        renderHowToVisual('conn', esc) +
        '<div class="work-top">' +
          '<span class="kicker">Board ' + (ep.cnBoardIdx + 1) + ' / ' + activeBoards.length + ' · Niveau ' + esc(board.level) + '</span>' +
          '<div style="display:flex;align-items:center;gap:8px"><span style="font-size:12px;font-weight:700;color:#526b91">Versuche übrig:</span><span class="cn-lives">' + dots + '</span></div>' +
        '</div>' +
        '<p style="margin:0 0 14px;font-size:13.5px;color:#526b91">Wähle genau <strong>4 Wörter</strong> aus, die eine gemeinsame sprachliche oder inhaltliche Gruppe bilden.</p>' +
        solvedHtml +
        (remainingTiles.length
          ? '<div class="cn-grid">' +
              remainingTiles.map(t => {
                const sel = ep.cnSelected.includes(t.word);
                return '<button type="button" class="cn-tile' + (sel ? ' is-selected' : '') + '" data-cntile="' + esc(t.word) + '"' + (ep.cnOver ? ' disabled' : '') + '>' + esc(t.word) + '</button>';
              }).join('') +
            '</div>'
          : '') +
        (ep.cnMsg ? '<div class="feedback ' + (ep.cnSolved.length === 4 ? 'is-good' : (ep.cnOver ? 'is-bad' : 'is-warn')) + '" style="margin-top:12px"><strong>' + esc(ep.cnMsg) + '</strong></div>' : '') +
        '<div class="work-foot">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            (!ep.cnOver
              ? '<button type="button" class="btn btn-primary" id="btnCnSubmit"' + (ep.cnSelected.length !== 4 ? ' disabled' : '') + '>Gruppe prüfen (' + ep.cnSelected.length + '/4)</button>' +
                '<button type="button" class="btn btn-soft btn-sm" id="btnCnShuffle">Mischen</button>' +
                '<button type="button" class="btn btn-sm" id="btnCnClear">Auswahl leeren</button>' +
                '<button type="button" class="btn btn-sm" id="btnCnReveal">Auflösen</button>'
              : '<button type="button" class="btn btn-soft btn-sm" id="btnCnRetry">Nochmal spielen</button>') +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnCnNext">Nächstes Board →</button>' +
        '</div>' +
      '</section>';

    app.querySelectorAll('[data-cnlv]').forEach(b => {
      b.onclick = () => { ep.cnLevel = b.dataset.cnlv; initConnectionsBoard(0); api.render(); };
    });
    app.querySelectorAll('[data-cntile]').forEach(b => {
      b.onclick = () => {
        if (ep.cnOver) return;
        const w = b.dataset.cntile;
        if (ep.cnSelected.includes(w)) ep.cnSelected = ep.cnSelected.filter(x => x !== w);
        else if (ep.cnSelected.length < 4) ep.cnSelected.push(w);
        ep.cnMsg = '';
        api.render();
      };
    });
    const sub = document.getElementById('btnCnSubmit');
    if (sub) {
      sub.onclick = () => {
        if (ep.cnSelected.length !== 4) return;
        const counts = {};
        ep.cnSelected.forEach(w => {
          const t = ep.cnTiles.find(x => x.word === w);
          if (t) counts[t.groupIdx] = (counts[t.groupIdx] || 0) + 1;
        });
        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const [topG, topCnt] = [Number(entries[0][0]), entries[0][1]];
        if (topCnt === 4) {
          ep.cnSolved.push(topG);
          ep.cnSelected = [];
          if (ep.cnSolved.length === 4) {
            ep.cnOver = true;
            ep.cnMsg = 'Perfekt gelöst! Alle 4 Logik-Gruppen entdeckt!';
            markDone(board.id);
            if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: board.level, action: 'finish', itemId: board.id, title: '4×4 Verbindung · ' + board.title, score: 4 - ep.cnMistakes, total: 4 });
          } else {
            ep.cnMsg = 'Stark! Gruppe „' + board.groups[topG].name + '“ gefunden.';
          }
        } else {
          ep.cnMistakes++;
          if (ep.cnMistakes >= 4) {
            ep.cnOver = true;
            ep.cnSelected = [];
            for (let gi = 0; gi < 4; gi++) if (!ep.cnSolved.includes(gi)) ep.cnSolved.push(gi);
            ep.cnMsg = 'Keine Versuche mehr — hier siehst du alle 4 Gruppen zur Auflösung.';
          } else {
            ep.cnMsg = topCnt === 3 ? 'Knapp — eins daneben! 3 von 4 Wörtern gehören in dieselbe Gruppe.' : 'Diese 4 Wörter bilden noch keine gemeinsame Gruppe.';
          }
        }
        api.render();
      };
    }
    const sh = document.getElementById('btnCnShuffle');
    if (sh) sh.onclick = () => { ep.cnTiles = shuffleWith(ep.cnTiles, makeRng(Date.now())); api.render(); };
    const cl = document.getElementById('btnCnClear');
    if (cl) cl.onclick = () => { ep.cnSelected = []; api.render(); };
    const rv = document.getElementById('btnCnReveal');
    if (rv) rv.onclick = () => {
      ep.cnOver = true; ep.cnSelected = [];
      for (let gi = 0; gi < 4; gi++) if (!ep.cnSolved.includes(gi)) ep.cnSolved.push(gi);
      ep.cnMsg = 'Alle 4 Gruppen aufgedeckt.';
      api.render();
    };
    const rt = document.getElementById('btnCnRetry');
    if (rt) rt.onclick = () => { initConnectionsBoard(ep.cnBoardIdx); api.render(); };
    document.getElementById('btnCnNext').onclick = () => { initConnectionsBoard(ep.cnBoardIdx + 1); api.render(); };
  }

  /* ── RENDER 5: KOMPOSITA-LABOR (WORT-BAUKASTEN + ARTIKEL) ─────────────── */
  function renderKomposita(api) {
    detachKeys();
    const { esc, app, speakDe } = api;
    const all = (denk().komposita || []).filter(k => k.level === ep.kmLevel);
    if (!all.length) { api.go('raetsel'); return; }
    const idx = Math.min(ep.kmIdx, all.length - 1);
    const cur = all[idx];

    const rng = makeRng(hashSeed(cur.word + '_km'));
    const p1Pool = [...new Set([cur.p1, ...shuffleWith(all.filter(x => x.p1 !== cur.p1).map(x => x.p1), rng).slice(0, 3)])];
    const p2Pool = [...new Set([cur.p2, ...shuffleWith(all.filter(x => x.p2 !== cur.p2).map(x => x.p2), rng).slice(0, 3)])];
    const p1Opts = shuffleWith(p1Pool, rng);
    const p2Opts = shuffleWith(p2Pool, rng);

    const built = (ep.kmArt ? ep.kmArt + ' ' : '___ ') + (ep.kmP1 || '…') + (ep.kmP2 ? ep.kmP2.toLowerCase() : '…');
    const isOk = ep.kmGraded && ep.kmArt === cur.art && ep.kmP1 === cur.p1 && ep.kmP2 === cur.p2;

    app.innerHTML =
      '<div class="page-head ' + levelCls(ep.kmLevel) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Denkspiel · Wortbildung &amp; Artikel-Regel</span><h1 class="page-title">Komposita-Labor · ' + esc(ep.kmLevel) + '</h1></div>' +
        '<div class="pill-bar">' +
          ['A1–A2', 'B1', 'B2–C1'].map(lv => '<button type="button" class="' + (ep.kmLevel === lv ? 'is-active' : '') + '" data-kmlv="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<section class="work-card">' +
        renderHowToVisual('komposita', esc) +
        '<div class="work-top">' +
          '<span class="kicker">Aufgabe ' + (idx + 1) + ' / ' + all.length + '</span>' +
          '<span class="badge tabular-nums">Richtig: ' + Object.values(ep.kmChecked).filter(Boolean).length + '</span>' +
        '</div>' +
        '<div class="context-box"><div class="context-who">Welches zusammengesetzte Nomen ist gesucht?</div><div>' + esc(cur.clue) + '</div></div>' +
        '<div class="km-preview">' + esc(built) + '</div>' +
        '<div class="km-cols">' +
          '<div class="km-col"><div class="kicker" style="margin-bottom:8px">1. Artikel</div>' +
            ['der', 'die', 'das'].map(a => '<button type="button" class="opt-btn' + (ep.kmArt === a ? ' is-selected' : '') + '" data-kmart="' + a + '">' + a + '</button>').join('') +
          '</div>' +
          '<div class="km-col"><div class="kicker" style="margin-bottom:8px">2. Bestimmungswort</div>' +
            p1Opts.map(w => '<button type="button" class="opt-btn' + (ep.kmP1 === w ? ' is-selected' : '') + '" data-kmp1="' + esc(w) + '">' + esc(w) + '-</button>').join('') +
          '</div>' +
          '<div class="km-col"><div class="kicker" style="margin-bottom:8px">3. Grundwort (bestimmt Artikel!)</div>' +
            p2Opts.map(w => '<button type="button" class="opt-btn' + (ep.kmP2 === w ? ' is-selected' : '') + '" data-kmp2="' + esc(w) + '">-' + esc(w.toLowerCase()) + '</button>').join('') +
          '</div>' +
        '</div>' +
        (ep.kmGraded
          ? '<div class="feedback ' + (isOk ? 'is-good' : 'is-bad') + '" style="margin-top:14px">' +
              '<strong>' + (isOk ? 'Perfekt zusammengebaut!' : 'Nicht ganz:') + ' ' + esc(cur.art + ' ' + cur.word) + '</strong>' +
              '<div style="margin-top:4px;font-size:13.5px">Regel: ' + esc(cur.rule) + '</div>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnKmSpeak" style="margin-top:8px">🔊 Anhören</button>' +
            '</div>'
          : '') +
        '<div class="work-foot">' +
          '<button type="button" class="btn btn-sm" id="btnKmPrev"' + (idx === 0 ? ' disabled' : '') + '>← Zurück</button>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            (!ep.kmGraded
              ? '<button type="button" class="btn btn-primary" id="btnKmCheck"' + (!(ep.kmArt && ep.kmP1 && ep.kmP2) ? ' disabled' : '') + '>Prüfen</button>'
              : '<button type="button" class="btn btn-primary" id="btnKmNext">' + (idx < all.length - 1 ? 'Nächstes Kompositum →' : 'Neue Runde starten') + '</button>') +
          '</div>' +
        '</div>' +
      '</section>';

    app.querySelectorAll('[data-kmlv]').forEach(b => {
      b.onclick = () => { ep.kmLevel = b.dataset.kmlv; ep.kmIdx = 0; ep.kmArt = ''; ep.kmP1 = ''; ep.kmP2 = ''; ep.kmGraded = false; ep.kmChecked = {}; api.render(); };
    });
    app.querySelectorAll('[data-kmart]').forEach(b => { b.onclick = () => { if (!ep.kmGraded) { ep.kmArt = b.dataset.kmart; api.render(); } }; });
    app.querySelectorAll('[data-kmp1]').forEach(b => { b.onclick = () => { if (!ep.kmGraded) { ep.kmP1 = b.dataset.kmp1; api.render(); } }; });
    app.querySelectorAll('[data-kmp2]').forEach(b => { b.onclick = () => { if (!ep.kmGraded) { ep.kmP2 = b.dataset.kmp2; api.render(); } }; });
    const ck = document.getElementById('btnKmCheck');
    if (ck) ck.onclick = () => {
      ep.kmGraded = true;
      const ok = ep.kmArt === cur.art && ep.kmP1 === cur.p1 && ep.kmP2 === cur.p2;
      ep.kmChecked[cur.word] = ok;
      if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: ep.kmLevel, action: 'check', itemId: 'km-' + cur.word, title: 'Komposita · ' + cur.art + ' ' + cur.word, score: ok ? 1 : 0, total: 1 });
      api.render();
    };
    const sp = document.getElementById('btnKmSpeak');
    if (sp) sp.onclick = () => speakDe(cur.art + ' ' + cur.word);
    document.getElementById('btnKmPrev').onclick = () => { if (ep.kmIdx > 0) { ep.kmIdx--; ep.kmArt = ''; ep.kmP1 = ''; ep.kmP2 = ''; ep.kmGraded = false; api.render(); } };
    const nx = document.getElementById('btnKmNext');
    if (nx) nx.onclick = () => { ep.kmIdx = (idx + 1) % all.length; ep.kmArt = ''; ep.kmP1 = ''; ep.kmP2 = ''; ep.kmGraded = false; api.render(); };
  }

  /* ── RENDER 6: KUCKUCKSEI-LOGIK (WAS PASST NICHT?) ────────────────────── */
  function renderKuckucksei(api) {
    detachKeys();
    const { esc, app, addMerk } = api;
    const all = (denk().kuckucksei || []).filter(k => k.level === ep.kkLevel);
    if (!all.length) { api.go('raetsel'); return; }
    const idx = Math.min(ep.kkIdx, all.length - 1);
    const cur = all[idx];
    const key = ep.kkLevel + '_' + idx;
    const picked = ep.kkPicks[key];
    const graded = typeof picked === 'number';
    const ok = picked === cur.odd;

    let doneCnt = 0, goodCnt = 0;
    all.forEach((item, i) => {
      const p = ep.kkPicks[ep.kkLevel + '_' + i];
      if (typeof p === 'number') { doneCnt++; if (p === item.odd) goodCnt++; }
    });

    app.innerHTML =
      '<div class="page-head ' + levelCls(ep.kkLevel) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Denkspiel · Sprachlogik &amp; Muster erkennen</span><h1 class="page-title">Kuckucksei-Logik · ' + esc(ep.kkLevel) + '</h1></div>' +
        '<div class="pill-bar">' +
          ['A1–A2', 'B1', 'B2–C1'].map(lv => '<button type="button" class="' + (ep.kkLevel === lv ? 'is-active' : '') + '" data-kklv="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<section class="work-card">' +
        renderHowToVisual('kuckucksei', esc) +
        '<div class="work-top">' +
          '<span class="kicker">Rätsel ' + (idx + 1) + ' / ' + all.length + '</span>' +
          '<span class="badge tabular-nums">' + goodCnt + ' / ' + doneCnt + ' richtig</span>' +
        '</div>' +
        '<p style="margin:0 0 14px;font-size:15px;font-weight:700;color:#142b50">Welches Wort passt nicht in diese Reihe? Klicke das „Kuckucksei“ an:</p>' +
        '<div class="kk-grid">' +
          cur.words.map((w, wi) => {
            let cls = 'kk-card';
            if (graded) {
              if (wi === cur.odd) cls += ' is-good';
              else if (wi === picked && !ok) cls += ' is-bad';
            }
            return '<button type="button" class="' + cls + '" data-kkp="' + wi + '"' + (graded ? ' disabled' : '') + '>' + esc(w) + '</button>';
          }).join('') +
        '</div>' +
        (graded
          ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '" style="margin-top:14px">' +
              '<strong>' + (ok ? 'Treffer!' : 'Knapp daneben!') + ' Kategorie: ' + esc(cur.category) + '</strong>' +
              '<div style="margin-top:5px;font-size:14px;line-height:1.55">' + esc(cur.explain) + '</div>' +
            '</div>'
          : '') +
        '<div class="work-foot">' +
          '<button type="button" class="btn btn-sm" id="btnKkPrev"' + (idx === 0 ? ' disabled' : '') + '>← Vorheriges</button>' +
          (idx < all.length - 1
            ? '<button type="button" class="btn btn-primary" id="btnKkNext">Nächstes Rätsel →</button>'
            : '<button type="button" class="btn btn-primary" id="btnKkReset">Runde neu starten</button>') +
        '</div>' +
      '</section>';

    app.querySelectorAll('[data-kklv]').forEach(b => {
      b.onclick = () => { ep.kkLevel = b.dataset.kklv; ep.kkIdx = 0; api.render(); };
    });
    app.querySelectorAll('[data-kkp]').forEach(b => {
      b.onclick = () => {
        if (graded) return;
        const pick = Number(b.dataset.kkp);
        ep.kkPicks[key] = pick;
        const right = pick === cur.odd;
        if (!right) {
          addMerk({
            id: 'kk-' + key,
            level: ep.kkLevel,
            source: 'Kuckucksei · ' + cur.category,
            front: cur.words.join(' · '),
            back: 'Passt nicht: ' + cur.words[cur.odd],
            note: cur.explain
          });
        }
        if (window.DLTracking) window.DLTracking.log({ area: 'raetsel', level: ep.kkLevel, action: 'check', itemId: 'kk-' + key, title: 'Kuckucksei · ' + cur.category, score: right ? 1 : 0, total: 1 });
        api.render();
      };
    });
    document.getElementById('btnKkPrev').onclick = () => { if (ep.kkIdx > 0) { ep.kkIdx--; api.render(); } };
    const nx = document.getElementById('btnKkNext');
    if (nx) nx.onclick = () => { ep.kkIdx++; api.render(); };
    const rs = document.getElementById('btnKkReset');
    if (rs) rs.onclick = () => {
      all.forEach((_, i) => { delete ep.kkPicks[ep.kkLevel + '_' + i]; });
      ep.kkIdx = 0;
      api.render();
    };
  }

  return {
    detachKeys,

    resetStart() {
      detachKeys();
      ep.level = 'start';
      ep.kindFilter = 'Alle';
      ep.search = '';
    },

    count() {
      return allV1().length + 4;
    },

    getCrumb,

    search(q, api) {
      const hits = [];
      const denkItems = [
        { view: 'raetsel-wordle', title: 'Wort-Knacker (Deutsches Wordle)', sub: '5–6 Buchstaben · A1–C1' },
        { view: 'raetsel-conn', title: '4×4 Wort-Verbindung (Connections)', sub: '12 Logik-Boards · A1–C1' },
        { view: 'raetsel-komposita', title: 'Komposita-Labor (Wort-Baukasten)', sub: '36 zusammengesetzte Nomen · A1–C1' },
        { view: 'raetsel-kuckucksei', title: 'Kuckucksei-Logik (Was passt nicht?)', sub: '30 Sprachlogik-Rätsel · A1–C1' }
      ];
      for (const d of denkItems) {
        if ((d.title + ' ' + d.sub + ' rätsel raetsel wordle').toLowerCase().includes(q)) {
          hits.push({ kind: 'Denkspiel', level: 'A1–C1', title: d.title, sub: d.sub, action: () => openDenk(d.view, api) });
        }
      }
      for (const p of allV1()) {
        if ((p.title + ' ' + p.topic + ' ' + kindLabel(p.kind)).toLowerCase().includes(q)) {
          hits.push({ kind: 'Rätsel', level: p.level, title: p.title, sub: kindLabel(p.kind), action: () => openV1(p.id, api) });
        }
      }
      return hits;
    },

    render(view, api) {
      if (view === 'raetsel') renderOverview(api);
      else if (view === 'raetsel-item') renderV1Item(api);
      else if (view === 'raetsel-wordle') renderWordle(api);
      else if (view === 'raetsel-conn') renderConnections(api);
      else if (view === 'raetsel-komposita') renderKomposita(api);
      else if (view === 'raetsel-kuckucksei') renderKuckucksei(api);
      if (api && api.app) bindHowToToggle(api.app, api);
    }
  };
})();
