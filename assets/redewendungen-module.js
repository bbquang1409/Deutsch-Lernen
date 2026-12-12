/* ==========================================================================
   Deutsch-Lernen Studio v2 — Redewendungen Learning System (539 · 9 Themen)
   Course-style Architecture (Babbel + Quizlet + Das A und O):
     View 1: 9 Themen Hub (with instant dictionary search across 539 items)
     View 2: Topic -> Einheiten (~10 idioms per lesson) + Topic List
     View 3: Einheit Learning Studio (5 progressive steps):
       1 · Karten      (Clean Flip Flashcard: Front = Image + Term; Back = De-De + Examples + VN)
       2 · Zuordnen    (Collocation split matching + Meaning matching, 2 rounds x 5 pairs)
       3 · Lückentext  (Context sentences with keyword gap + clickable Wortbank / typing)
       4 · Bild-Quiz   (4:3 illustration + context situation -> 4-choice same-topic quiz)
       5 · Anwenden    (Paraphrase upgrade: normal German explanation -> produce the idiom)
   ========================================================================== */
window.DLRWModule = (function () {
  'use strict';

  const PROG_KEY = 'dl_rw_units_v2';
  const MASTERED_KEY = 'dl_rw_mastered_v1';

  // Representative hero image ID per topic (verified crisp v2 images)
  const TOPIC_COVER_ID = {
    arbeiten: 61,
    freizeit: 137,
    familie: 172,
    charakter: 252,
    alltag: 278,
    geld: 367,
    menschen: 400,
    kommunikation: 449,
    tierisches: 497
  };

  function loadJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || '') || fallback; }
    catch (e) { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  const st = {
    screen: 'hub',          // hub | topic | unit | search
    topicId: null,
    unitIdx: 0,
    step: 'cards',          // cards | match | luecke | quiz | apply
    topicShowList: false,
    searchQ: '',
    listShowVn: false,
    listOpenVn: {},
    listLimit: 40,

    // Step 1: Flip Flashcard
    cardIdx: 0,
    cardFlipped: false,
    cardShowVn: false,
    cardImgOnly: false,

    // Step 2: Zuordnen (round 0 = collocation/split, round 1 = meaning)
    matchRound: 0,
    matchKey: '',
    matchPairs: [],
    matchRightOrder: [],
    matchSelLeft: null,
    matchDone: {},
    matchBad: null,

    // Step 3: Lückentext
    lueckeKey: '',
    lueckeItems: [],
    lueckeBank: [],
    lueckeVals: {},
    lueckeActive: null,
    lueckeGraded: false,

    // Step 4: Bild-Quiz
    quizKey: '',
    quizItems: [],
    quizIdx: 0,
    quizPick: {},

    // Step 5: Anwenden (Paraphrase -> Idiom)
    applyKey: '',
    applyItems: [],
    applyVals: {},
    applyHints: {},
    applyGraded: false,

    progress: loadJson(PROG_KEY, {}),
    mastered: loadJson(MASTERED_KEY, {})
  };

  let keyHandler = null;
  function detachKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function normDe(s) {
    return String(s || '')
      .normalize('NFC')
      .toLocaleLowerCase('de')
      .replace(/[„“”"'’.,!?;:()–—]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function canSeeC1() {
    return !!(window.DLTracking && window.DLTracking.canAccessC1 && window.DLTracking.canAccessC1());
  }
  function isUgsRegister(reg) {
    return /\bugs\.?\b|umgangssprachlich/i.test(String(reg || ''));
  }
  function renderUgsHint(it) {
    if (!isUgsRegister(it && it.register)) return '';
    return '<div class="rw-ugs-hint">⚠ Umgangssprache (ugs.) — nicht für formelle Briefe oder Prüfungsaufsätze verwenden.</div>';
  }

  function getTopics() { return window.DL_REDEWENDUNGEN_TOPICS || []; }
  function getAllItems() {
    const all = window.DL_REDEWENDUNGEN || [];
    return canSeeC1() ? all : all.filter(it => it.level !== 'C1');
  }

  function getTopicItems(topicId) {
    return getAllItems().filter(it => it.topic === topicId);
  }

  // Split a topic's items into clean ~10-item Einheiten (avoid tiny 1-3 item trailing units)
  function getUnits(topicId) {
    const list = getTopicItems(topicId);
    const units = [];
    const chunk = 10;
    for (let i = 0; i < list.length; i += chunk) {
      units.push(list.slice(i, i + chunk));
    }
    if (units.length > 1 && units[units.length - 1].length <= 4) {
      const tail = units.pop();
      units[units.length - 1] = units[units.length - 1].concat(tail);
    }
    return units;
  }

  function unitId(topicId, unitIdx) { return topicId + '_u' + unitIdx; }

  function markStepDone(topicId, unitIdx, stepName) {
    const uid = unitId(topicId, unitIdx);
    if (!st.progress[uid]) st.progress[uid] = {};
    st.progress[uid][stepName] = 1;
    saveJson(PROG_KEY, st.progress);
  }

  function countTopicDoneUnits(topicId) {
    const units = getUnits(topicId);
    let done = 0;
    units.forEach((_, idx) => {
      const p = st.progress[unitId(topicId, idx)] || {};
      const stepsDone = ['cards', 'match', 'luecke', 'quiz', 'apply'].filter(s => p[s]).length;
      if (stepsDone >= 3) done++;
    });
    return done;
  }

  function openLightbox(src, caption) {
    if (!src || typeof document === 'undefined' || !document.body) return;
    const old = document.getElementById('rwLightbox');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'rwLightbox';
    wrap.className = 'rw-lightbox';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML =
      '<button type="button" class="rw-lightbox-close" aria-label="Schließen">×</button>' +
      '<img src="' + src + '" alt="Vergrößerte Illustration">' +
      (caption ? '<div class="rw-lightbox-cap">' + caption + '</div>' : '');
    const close = () => { wrap.remove(); window.removeEventListener('keydown', onEsc); };
    const onEsc = e => { if (e.key === 'Escape') close(); };
    wrap.onclick = e => { if (e.target === wrap || e.target.classList.contains('rw-lightbox-close')) close(); };
    window.addEventListener('keydown', onEsc);
    document.body.appendChild(wrap);
  }

  /* ── EXERCISE BUILDERS (100% DYNAMIC FROM VERIFIED 539 DATASET) ──────── */

  // Split an idiom into 2 natural collocation halves (e.g. "die Ärmel" + "hochkrempeln")
  function splitIdiom(term) {
    const clean = String(term || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    const words = clean.split(' ');
    if (words.length >= 3) {
      const cut = words.length <= 4 ? words.length - 1 : Math.ceil(words.length * 0.55);
      return {
        left: words.slice(0, cut).join(' ') + ' …',
        right: '… ' + words.slice(cut).join(' ')
      };
    }
    return null;
  }

  function initMatch(unitItems, key, round) {
    st.matchKey = key + '_r' + round;
    st.matchRound = round;
    st.matchSelLeft = null;
    st.matchDone = {};
    st.matchBad = null;

    if (round === 0) {
      // Round 1: Collocation split (2 halves of fixed expressions) if >=4 multi-word idioms exist
      const splitCandidates = unitItems.map(it => ({ it, sp: splitIdiom(it.term) })).filter(x => x.sp);
      if (splitCandidates.length >= 4) {
        const chosen = shuffle(splitCandidates).slice(0, 5);
        st.matchPairs = chosen.map(x => ({
          id: x.it.id,
          left: x.sp.left,
          right: x.sp.right,
          item: x.it,
          kind: 'colloc'
        }));
      } else {
        const chosen = shuffle(unitItems).slice(0, Math.min(5, unitItems.length));
        st.matchPairs = chosen.map(it => ({ id: it.id, left: it.term, right: it.defDe, item: it, kind: 'def' }));
      }
    } else {
      // Round 2: Idiom <-> German explanation (De-De)
      const chosen = shuffle(unitItems).slice(0, Math.min(5, unitItems.length));
      st.matchPairs = chosen.map(it => ({ id: it.id, left: it.term, right: it.defDe, item: it, kind: 'def' }));
    }
    st.matchRightOrder = shuffle(st.matchPairs.map((_, i) => i));
  }

  // Extract a meaningful keyword from an idiom that actually appears in its example sentence
  const STOP_WORDS = new Set([
    'der','die','das','den','dem','des','ein','eine','einen','einem','einer','eines',
    'und','oder','aber','als','wie','mit','von','aus','auf','für','über','unter','vor','nach',
    'bei','zum','zur','ins','ans','ums','vom','beim','sich','sein','haben','werden','machen',
    'etwas','jemandem','jemanden','jemandes','jemand','nicht','kein','keine','keinen','man',
    'alle','alles','noch','sehr','viel','mehr','schon','auch','nur','mal','so','zu','in','an','um'
  ]);

  function buildLueckeEntry(it) {
    const exs = it.examples || [];
    if (!exs.length) return null;
    // Candidate keywords from term: prefer capitalized nouns first, then content words >=4 chars
    const rawTokens = it.term.replace(/[()\/.,!?:;„“"']/g, ' ').split(/\s+/).filter(Boolean);
    const nouns = rawTokens.filter(w => /^[A-ZÄÖÜ][a-zäöüß]{2,}$/.test(w) && !STOP_WORDS.has(w.toLowerCase()));
    const others = rawTokens.filter(w => w.length >= 4 && !STOP_WORDS.has(w.toLowerCase()) && !nouns.includes(w));
    const candidates = nouns.concat(others);

    for (const ex of exs) {
      const sent = ex.de;
      for (const kw of candidates) {
        // Match exact token or inflected prefix (stem >=4 chars) inside example sentence
        const stem = kw.length >= 6 ? kw.slice(0, -1) : kw;
        const re = new RegExp('(^|[^A-Za-zÄÖÜäöüß])(' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-zäöüß]{0,4})(?=[^A-Za-zÄÖÜäöüß]|$)', 'i');
        const m = sent.match(re);
        if (m) {
          const foundWord = m[2];
          const idx = m.index + m[1].length;
          const before = sent.slice(0, idx);
          const after = sent.slice(idx + foundWord.length);
          return {
            item: it,
            before,
            after,
            answer: foundWord,
            fullDe: sent,
            fullVi: ex.vi || ''
          };
        }
      }
    }
    return null;
  }

  function initLuecke(unitItems, key) {
    st.lueckeKey = key;
    st.lueckeVals = {};
    st.lueckeActive = null;
    st.lueckeGraded = false;
    const built = unitItems.map(buildLueckeEntry).filter(Boolean).slice(0, 7);
    st.lueckeItems = built;
    st.lueckeBank = shuffle(built.map(x => x.answer));
  }

  function initQuiz(unitItems, topicItems, key) {
    st.quizKey = key;
    st.quizIdx = 0;
    st.quizPick = {};
    const pool = topicItems.length >= 4 ? topicItems : getAllItems();
    const chosen = shuffle(unitItems).slice(0, Math.min(6, unitItems.length));
    st.quizItems = chosen.map(target => {
      const distractors = shuffle(pool.filter(x => x.id !== target.id)).slice(0, 3);
      const opts = shuffle([target].concat(distractors));
      return {
        target,
        opts,
        answer: opts.findIndex(o => o.id === target.id)
      };
    });
  }

  function initApply(unitItems, key) {
    st.applyKey = key;
    st.applyVals = {};
    st.applyHints = {};
    st.applyGraded = false;
    const built = unitItems.map(buildLueckeEntry).filter(Boolean);
    st.applyItems = shuffle(built).slice(0, Math.min(6, built.length));
  }

  /* ── RENDERERS ────────────────────────────────────────────────────────── */

  function render(api) {
    detachKeys();
    const esc = api.esc;
    const topics = getTopics();
    const allItems = getAllItems();

    if (!allItems.length) {
      api.app.innerHTML = '<div class="empty-state">Redewendungen werden geladen …</div>';
      return;
    }

    if (st.screen === 'hub') {
      renderHub(api, topics, allItems, esc);
    } else if (st.screen === 'topic') {
      renderTopic(api, topics, esc);
    } else if (st.screen === 'unit') {
      renderUnit(api, topics, esc);
    } else {
      renderHub(api, topics, allItems, esc);
    }
  }

  function renderHub(api, topics, allItems, esc) {
    const q = st.searchQ.trim().toLowerCase();
    const byId = {};
    allItems.forEach(it => { byId[it.id] = it; });

    let searchResultsHtml = '';
    if (q) {
      const hits = allItems.filter(it =>
        (it.term + ' ' + it.defDe + ' ' + it.meaningVi + ' ' + (it.note || '')).toLowerCase().includes(q)
      );
      const shown = hits.slice(0, st.listLimit);
      searchResultsHtml =
        '<div class="rw-search-bar-info">' +
          '<span class="tabular-nums">' + hits.length + ' Treffer für „' + esc(st.searchQ) + '“</span>' +
          '<button type="button" class="fc-link-btn" id="btnRwSearchVn">' + (st.listShowVn ? 'Übersetzungen ausblenden' : 'Übersetzungen einblenden') + '</button>' +
        '</div>' +
        (shown.length
          ? '<div class="card-grid is-2col">' + shown.map(it => renderDictionaryCard(it, topics, api, esc)).join('') + '</div>'
          : '<div class="empty-state">Keine Redewendung gefunden.</div>');
    }

    const totalUnits = topics.reduce((sum, t) => sum + getUnits(t.id).length, 0);
    const totalDoneUnits = topics.reduce((sum, t) => sum + countTopicDoneUnits(t.id), 0);

    api.app.innerHTML =
      '<div class="rw-course-head">' +
        '<div>' +
          '<h1 class="rw-course-title">Redewendungen &amp; Ausdrücke</h1>' +
          '<p class="rw-course-sub tabular-nums">' + allItems.length + ' Ausdrücke in 9 Themen · ' + totalUnits + ' Einheiten · ' + totalDoneUnits + ' abgeschlossen</p>' +
        '</div>' +
        '<div class="rw-search-inline" style="max-width:320px">' +
          '<span class="search-ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
          '<input id="rwHubSearch" class="search-input" type="search" value="' + esc(st.searchQ) + '" placeholder="Alle ' + allItems.length + ' durchsuchen …">' +
        '</div>' +
      '</div>' +
      (q
        ? searchResultsHtml
        : '<div class="rw-topic-grid">' +
            topics.map(t => {
              const tItems = getTopicItems(t.id);
              const units = getUnits(t.id);
              const doneU = countTopicDoneUnits(t.id);
              const coverIt = byId[TOPIC_COVER_ID[t.id]] || tItems[0];
              const pct = units.length ? Math.round((doneU / units.length) * 100) : 0;
              return '<button type="button" class="rw-topic-card" data-open-topic="' + esc(t.id) + '">' +
                '<div class="rw-topic-cover">' +
                  (coverIt && coverIt.img ? '<img src="' + esc(coverIt.img) + '" width="960" height="720" alt="' + esc(t.title) + '" loading="lazy" decoding="async">' : '') +
                  '<span class="rw-topic-num">' + t.num + '</span>' +
                '</div>' +
                '<div class="rw-topic-body">' +
                  '<div class="rw-topic-name">' + esc(t.title) + '</div>' +
                  '<div class="rw-topic-meta tabular-nums">' + units.length + ' Einheiten · ' + tItems.length + ' Ausdrücke</div>' +
                  '<div class="rw-topic-bar"><div style="width:' + pct + '%"></div></div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>');

    const hs = document.getElementById('rwHubSearch');
    if (hs) {
      hs.oninput = e => {
        st.searchQ = e.target.value;
        api.render();
        const fresh = document.getElementById('rwHubSearch');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      };
    }
    const bVn = document.getElementById('btnRwSearchVn');
    if (bVn) bVn.onclick = () => { st.listShowVn = !st.listShowVn; if (!st.listShowVn) st.listOpenVn = {}; api.render(); };

    document.querySelectorAll('[data-open-topic]').forEach(b => {
      b.onclick = () => {
        st.topicId = b.dataset.openTopic;
        st.topicShowList = false;
        st.screen = 'topic';
        api.render();
      };
    });
    bindDictionaryActions(api, allItems, topics);
  }

  function renderTopic(api, topics, esc) {
    const topic = topics.find(t => t.id === st.topicId);
    if (!topic) { st.screen = 'hub'; api.render(); return; }
    const tItems = getTopicItems(topic.id);
    const units = getUnits(topic.id);

    api.app.innerHTML =
      '<div class="rw-nav-top">' +
        '<button type="button" class="fc-link-btn" id="btnRwBackHub">← Alle 9 Themen</button>' +
        '<div class="rw-tabs-clean">' +
          '<button type="button" class="' + (!st.topicShowList ? 'is-active' : '') + '" id="btnRwTopicUnits">Einheiten (' + units.length + ')</button>' +
          '<button type="button" class="' + (st.topicShowList ? 'is-active' : '') + '" id="btnRwTopicList">Alle ' + tItems.length + ' Ausdrücke</button>' +
        '</div>' +
      '</div>' +
      '<div class="rw-course-head" style="margin-bottom:16px">' +
        '<div>' +
          '<h1 class="rw-course-title">' + topic.num + ' · ' + esc(topic.title) + '</h1>' +
          '<p class="rw-course-sub">Wähle eine Einheit (ca. 10 Redewendungen) und trainiere in 5 Schritten: Karten → Zuordnen → Lückentext → Bild-Quiz → Anwenden.</p>' +
        '</div>' +
        (st.topicShowList
          ? '<button type="button" class="rw-ghost-btn' + (st.listShowVn ? ' is-on' : '') + '" id="btnRwTopicVn">' + (st.listShowVn ? 'VN ausblenden' : 'VN einblenden') + '</button>'
          : '') +
      '</div>' +
      (!st.topicShowList
        ? '<div class="rw-unit-grid">' +
            units.map((uItems, uIdx) => {
              const p = st.progress[unitId(topic.id, uIdx)] || {};
              const doneSteps = ['cards', 'match', 'luecke', 'quiz', 'apply'].filter(s => p[s]).length;
              const preview = uItems.slice(0, 6).map(x => x.term).join(' · ') + (uItems.length > 6 ? ' …' : '');
              const thumb = uItems.find(x => x.img);
              return '<button type="button" class="rw-unit-card' + (doneSteps >= 3 ? ' is-done' : '') + '" data-open-unit="' + uIdx + '">' +
                '<div class="rw-unit-thumb">' +
                  (thumb ? '<img src="' + esc(thumb.img) + '" width="960" height="720" alt="" loading="lazy" decoding="async">' : '') +
                '</div>' +
                '<div class="rw-unit-info">' +
                  '<div class="rw-unit-top">' +
                    '<strong>Einheit ' + (uIdx + 1) + '</strong>' +
                    '<span class="tabular-nums">' + uItems.length + ' Ausdrücke · ' + doneSteps + '/5</span>' +
                  '</div>' +
                  '<div class="rw-unit-preview">' + esc(preview) + '</div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>'
        : '<div class="card-grid is-2col">' + tItems.map(it => renderDictionaryCard(it, topics, api, esc)).join('') + '</div>');

    document.getElementById('btnRwBackHub').onclick = () => { st.screen = 'hub'; api.render(); };
    document.getElementById('btnRwTopicUnits').onclick = () => { st.topicShowList = false; api.render(); };
    document.getElementById('btnRwTopicList').onclick = () => { st.topicShowList = true; api.render(); };
    const bVn = document.getElementById('btnRwTopicVn');
    if (bVn) bVn.onclick = () => { st.listShowVn = !st.listShowVn; if (!st.listShowVn) st.listOpenVn = {}; api.render(); };

    document.querySelectorAll('[data-open-unit]').forEach(b => {
      b.onclick = () => {
        st.unitIdx = Number(b.dataset.openUnit);
        st.step = 'cards';
        st.cardIdx = 0;
        st.cardFlipped = false;
        st.cardShowVn = false;
        st.screen = 'unit';
        api.render();
      };
    });
    if (st.topicShowList) bindDictionaryActions(api, tItems, topics);
  }

  function renderUnit(api, topics, esc) {
    const topic = topics.find(t => t.id === st.topicId);
    if (!topic) { st.screen = 'hub'; api.render(); return; }
    const tItems = getTopicItems(topic.id);
    const units = getUnits(topic.id);
    const uItems = units[st.unitIdx] || units[0];
    if (!uItems || !uItems.length) { st.screen = 'topic'; api.render(); return; }

    const uKey = unitId(topic.id, st.unitIdx);
    const prog = st.progress[uKey] || {};
    const steps = [
      { id: 'cards', label: '1 · Karten' },
      { id: 'match', label: '2 · Zuordnen' },
      { id: 'luecke', label: '3 · Lückentext' },
      { id: 'quiz', label: '4 · Bild-Quiz' },
      { id: 'apply', label: '5 · Anwenden' }
    ];

    const navBar =
      '<div class="rw-nav-top">' +
        '<button type="button" class="fc-link-btn" id="btnRwBackTopic">← ' + esc(topic.short) + ' · Einheit ' + (st.unitIdx + 1) + '</button>' +
        '<div class="rw-tabs-clean" role="tablist">' +
          steps.map(s =>
            '<button type="button" role="tab" aria-selected="' + (st.step === s.id ? 'true' : 'false') + '" class="' + (st.step === s.id ? 'is-active' : '') + '" data-ustep="' + s.id + '">' +
              s.label + (prog[s.id] ? ' ✓' : '') +
            '</button>'
          ).join('') +
        '</div>' +
      '</div>';

    let bodyHtml = '';
    if (st.step === 'cards') bodyHtml = renderStepCards(uItems, topic, api, esc);
    else if (st.step === 'match') bodyHtml = renderStepMatch(uItems, uKey, esc);
    else if (st.step === 'luecke') bodyHtml = renderStepLuecke(uItems, uKey, esc);
    else if (st.step === 'quiz') bodyHtml = renderStepQuiz(uItems, tItems, uKey, esc);
    else bodyHtml = renderStepApply(uItems, uKey, esc);

    api.app.innerHTML = '<div class="rw-shell">' + navBar + bodyHtml + '</div>';

    document.getElementById('btnRwBackTopic').onclick = () => { st.screen = 'topic'; api.render(); };
    document.querySelectorAll('[data-ustep]').forEach(b => {
      b.onclick = () => {
        st.step = b.dataset.ustep;
        api.render();
      };
    });

    if (st.step === 'cards') bindStepCards(uItems, topic, api);
    else if (st.step === 'match') bindStepMatch(uItems, topic, uKey, api);
    else if (st.step === 'luecke') bindStepLuecke(uItems, topic, uKey, api);
    else if (st.step === 'quiz') bindStepQuiz(uItems, tItems, topic, uKey, api);
    else bindStepApply(uItems, topic, uKey, api);

    document.querySelectorAll('[data-rwzoom]').forEach(el => {
      el.onclick = e => {
        e.stopPropagation();
        openLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      };
    });
  }

  /* ── STEP 1: CLEAN QUIZLET-STYLE FLIP FLASHCARD ──────────────────────── */
  function renderStepCards(uItems, topic, api, esc) {
    if (st.cardIdx >= uItems.length) st.cardIdx = 0;
    if (st.cardIdx < 0) st.cardIdx = uItems.length - 1;
    const it = uItems[st.cardIdx];
    const mId = 'rw-' + it.id;
    const pinned = api.isInMerk ? api.isInMerk(mId) : false;
    const metaParts = [it.level || 'B2', (it.register && it.register !== 'neutral') ? it.register : ''].filter(Boolean).join(' · ');

    return (
      '<div class="fc-deck">' +
        '<button type="button" class="fc-nav-rail" id="btnUcPrev" aria-label="Vorherige Karte">' +
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
        '</button>' +
        '<article class="fc-card' + (st.cardFlipped ? ' is-back' : ' is-front') + '" id="ucCardSurface">' +
          (it.img
            ? '<div class="fc-media-top">' +
                '<div class="fc-media-frame">' +
                  '<img src="' + esc(it.img) + '" width="960" height="720" alt="Illustration zur Redewendung" decoding="async" fetchpriority="high">' +
                  '<button type="button" class="fc-zoom-corner" data-rwzoom="' + esc(it.img) + '" data-rwcap="' + (st.cardFlipped ? esc(it.term) : '') + '" title="Bild vergrößern" aria-label="Bild vergrößern">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>' +
                  '</button>' +
                '</div>' +
              '</div>'
            : '') +
          '<div class="fc-content-col">' +
            '<div class="fc-card-top">' +
              '<span class="fc-meta-plain tabular-nums">' + (st.cardIdx + 1) + ' / ' + uItems.length + (metaParts ? ' · ' + esc(metaParts) : '') + '</span>' +
              '<div class="fc-card-tools">' +
                '<button type="button" class="fc-icon-btn" id="btnUcSpeak" title="Anhören" aria-label="Anhören">🔊</button>' +
                '<button type="button" class="fc-icon-btn' + (pinned ? ' is-pinned' : '') + '" id="btnUcPin" title="Merken">' + (pinned ? '★ Gemerkt' : '☆ Merken') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="fc-card-body">' +
              '<h2 class="fc-term">' + esc(it.term) + '</h2>' +
              (st.cardFlipped
                ? '<p class="fc-def-plain">' + esc(it.defDe) + '</p>' +
                  renderUgsHint(it) +
                  (it.examples && it.examples.length
                    ? '<div class="fc-ex-list">' +
                        it.examples.map((ex, ei) =>
                          '<div class="fc-ex-line" data-ucexspk="' + ei + '" title="Klicken zum Anhören">' +
                            esc(ex.de) +
                            (st.cardShowVn && ex.vi ? '<div class="fc-ex-vi-plain">' + esc(ex.vi) + '</div>' : '') +
                          '</div>'
                        ).join('') +
                      '</div>'
                    : '') +
                  (st.cardShowVn
                    ? '<div class="fc-vn-plain">' +
                        '<div class="fc-vn-main">' + esc(it.meaningVi) + '</div>' +
                        (it.note ? '<div class="fc-vn-note">' + esc(it.note) + '</div>' : '') +
                      '</div>'
                    : '')
                : '') +
            '</div>' +
            (st.cardFlipped
              ? '<div class="fc-card-foot">' +
                  '<button type="button" class="fc-link-btn" id="btnUcVn">' + (st.cardShowVn ? 'VN ausblenden' : 'Übersetzung (VN)') + '</button>' +
                  '<div class="fc-foot-right">' +
                    '<button type="button" class="fc-link-btn" id="btnUcAgain">Nochmal</button>' +
                    '<button type="button" class="btn btn-primary btn-sm" id="btnUcNextDone">' + (st.cardIdx === uItems.length - 1 ? 'Weiter: Zuordnen →' : 'Gewusst ✓') + '</button>' +
                  '</div>' +
                '</div>'
              : '<div class="fc-flip-foot">↻ Umdrehen</div>') +
          '</div>' +
        '</article>' +
        '<button type="button" class="fc-nav-rail" id="btnUcNext" aria-label="Nächste Karte">' +
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        '</button>' +
      '</div>'
    );
  }

  function bindStepCards(uItems, topic, api) {
    const it = uItems[st.cardIdx];
    const mId = 'rw-' + it.id;

    // Preload next card's image
    if (uItems.length > 1 && typeof Image === 'function') {
      const nxt = uItems[(st.cardIdx + 1) % uItems.length];
      if (nxt && nxt.img) { const pre = new Image(); pre.src = nxt.img; }
    }

    const goPrev = () => {
      st.cardIdx = (st.cardIdx - 1 + uItems.length) % uItems.length;
      st.cardFlipped = false;
      st.cardShowVn = false;
      api.render();
    };
    const goNext = () => {
      if (st.cardIdx === uItems.length - 1) markStepDone(topic.id, st.unitIdx, 'cards');
      st.cardIdx = (st.cardIdx + 1) % uItems.length;
      st.cardFlipped = false;
      st.cardShowVn = false;
      api.render();
    };
    const togglePin = () => {
      if (api.isInMerk && api.isInMerk(mId) && api.removeMerk) api.removeMerk(mId);
      else api.addMerk({ id: mId, level: it.level || 'B2', source: 'Redewendungen · ' + topic.short, front: it.term, back: it.defDe, note: it.meaningVi ? 'Bedeutung: ' + it.meaningVi : '' });
      api.render();
    };

    document.getElementById('btnUcPrev').onclick = goPrev;
    document.getElementById('btnUcNext').onclick = goNext;
    document.getElementById('btnUcSpeak').onclick = e => { e.stopPropagation(); api.speakDe(it.term); };
    document.getElementById('btnUcPin').onclick = e => { e.stopPropagation(); togglePin(); };

    const surf = document.getElementById('ucCardSurface');
    if (surf) {
      surf.onclick = e => {
        if (e.target.closest('button') || e.target.closest('[data-rwzoom]') || e.target.closest('[data-ucexspk]')) return;
        st.cardFlipped = !st.cardFlipped;
        api.render();
      };
    }

    document.querySelectorAll('[data-ucexspk]').forEach(el => {
      el.onclick = e => {
        e.stopPropagation();
        const ex = it.examples && it.examples[Number(el.dataset.ucexspk)];
        if (ex) api.speakDe(ex.de);
      };
    });

    const bVn = document.getElementById('btnUcVn');
    if (bVn) bVn.onclick = e => { e.stopPropagation(); st.cardShowVn = !st.cardShowVn; api.render(); };
    const bAg = document.getElementById('btnUcAgain');
    if (bAg) bAg.onclick = e => {
      e.stopPropagation();
      if (api.isInMerk && !api.isInMerk(mId)) togglePin();
      goNext();
    };
    const bDn = document.getElementById('btnUcNextDone');
    if (bDn) bDn.onclick = e => {
      e.stopPropagation();
      st.mastered[it.id] = 1;
      saveJson(MASTERED_KEY, st.mastered);
      if (st.cardIdx === uItems.length - 1) {
        markStepDone(topic.id, st.unitIdx, 'cards');
        st.step = 'match';
        api.render();
      } else {
        goNext();
      }
    };

    keyHandler = e => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
      else if (e.key === ' ') { e.preventDefault(); st.cardFlipped = !st.cardFlipped; api.render(); }
      else if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey) { e.preventDefault(); togglePin(); }
    };
    window.addEventListener('keydown', keyHandler);
  }

  /* ── STEP 2: ZUORDNEN (BAUSTEINE + BEDEUTUNG) ────────────────────────── */
  function renderStepMatch(uItems, uKey, esc) {
    if (!st.matchKey.startsWith(uKey + '_r')) initMatch(uItems, uKey, 0);
    const doneCnt = Object.keys(st.matchDone).length;
    const allDone = doneCnt === st.matchPairs.length && st.matchPairs.length > 0;
    const isColloc = st.matchPairs[0] && st.matchPairs[0].kind === 'colloc';

    return (
      '<section class="rw-ex-card">' +
        '<div class="rw-ex-head">' +
          '<div>' +
            '<h2>' + (isColloc ? 'Was passt zusammen? (Bausteine verbinden)' : 'Redewendung &amp; Bedeutung verbinden') + '</h2>' +
            '<p>Wähle links einen Ausdruck und tippe rechts das passende Gegenstück an.</p>' +
          '</div>' +
          '<div class="rw-tabs-clean">' +
            '<button type="button" class="' + (st.matchRound === 0 ? 'is-active' : '') + '" data-mround="0">Runde 1 · Bausteine</button>' +
            '<button type="button" class="' + (st.matchRound === 1 ? 'is-active' : '') + '" data-mround="1">Runde 2 · Bedeutung</button>' +
          '</div>' +
        '</div>' +
        '<div class="rw-match-grid">' +
          '<div class="rw-match-col">' +
            st.matchPairs.map((p, i) => {
              const cls = 'rw-match-tile' + (st.matchDone[i] ? ' is-done' : (st.matchSelLeft === i ? ' is-selected' : ''));
              return '<button type="button" class="' + cls + '" data-ml="' + i + '"' + (st.matchDone[i] ? ' disabled' : '') + '>' + (st.matchDone[i] ? '✓ ' : '') + esc(p.left) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="rw-match-col">' +
            st.matchRightOrder.map(ri => {
              const p = st.matchPairs[ri];
              const cls = 'rw-match-tile' + (st.matchDone[ri] ? ' is-done' : (st.matchBad === ri ? ' is-bad' : ''));
              return '<button type="button" class="' + cls + '" data-mr="' + ri + '"' + (st.matchDone[ri] ? ' disabled' : '') + '>' + (st.matchDone[ri] ? '✓ ' : '') + esc(p.right) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        (allDone
          ? '<div class="feedback is-good" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Perfekt! Alle ' + st.matchPairs.length + ' Paare verbunden.</strong>' +
              (st.matchRound === 0
                ? '<button type="button" class="btn btn-primary btn-sm" id="btnMatchNextRound">Runde 2: Bedeutung →</button>'
                : '<button type="button" class="btn btn-primary btn-sm" id="btnMatchToLuecke">Weiter: Lückentext →</button>') +
            '</div>'
          : '') +
      '</section>'
    );
  }

  function bindStepMatch(uItems, topic, uKey, api) {
    document.querySelectorAll('[data-mround]').forEach(b => {
      b.onclick = () => { initMatch(uItems, uKey, Number(b.dataset.mround)); api.render(); };
    });
    document.querySelectorAll('[data-ml]').forEach(b => {
      b.onclick = () => { st.matchSelLeft = Number(b.dataset.ml); st.matchBad = null; api.render(); };
    });
    document.querySelectorAll('[data-mr]').forEach(b => {
      b.onclick = () => {
        if (st.matchSelLeft === null) return;
        const ri = Number(b.dataset.mr);
        if (ri === st.matchSelLeft) {
          st.matchDone[ri] = true;
          st.matchSelLeft = null;
          st.matchBad = null;
          if (Object.keys(st.matchDone).length === st.matchPairs.length && st.matchRound === 1) {
            markStepDone(topic.id, st.unitIdx, 'match');
          }
        } else {
          st.matchBad = ri;
          const wrongIt = st.matchPairs[st.matchSelLeft].item;
          if (wrongIt) api.addMerk({ id: 'rw-' + wrongIt.id, level: wrongIt.level || 'B2', source: 'Redewendungen · ' + topic.short, front: wrongIt.term, back: wrongIt.defDe, note: wrongIt.meaningVi ? 'Bedeutung: ' + wrongIt.meaningVi : '' });
        }
        api.render();
      };
    });
    const bNr = document.getElementById('btnMatchNextRound');
    if (bNr) bNr.onclick = () => { initMatch(uItems, uKey, 1); api.render(); };
    const bTl = document.getElementById('btnMatchToLuecke');
    if (bTl) bTl.onclick = () => { markStepDone(topic.id, st.unitIdx, 'match'); st.step = 'luecke'; api.render(); };
  }

  /* ── STEP 3: LÜCKENTEXT (SCHLÜSSELWÖRTER IM KONTEXT + WORTBANK) ──────── */
  function renderStepLuecke(uItems, uKey, esc) {
    if (st.lueckeKey !== uKey) initLuecke(uItems, uKey);
    const list = st.lueckeItems;
    if (!list.length) {
      return '<section class="rw-ex-card"><div class="empty-state">Für diese Einheit gibt es keinen Lückentext. <button type="button" class="btn btn-primary btn-sm" id="btnLkSkip">Weiter zum Bild-Quiz →</button></div></section>';
    }
    let score = 0;
    if (st.lueckeGraded) {
      list.forEach((x, i) => { if (normDe(st.lueckeVals[i]) === normDe(x.answer)) score++; });
    }
    const usedWords = new Set(Object.values(st.lueckeVals).map(v => normDe(v)).filter(Boolean));

    return (
      '<section class="rw-ex-card">' +
        '<div class="rw-ex-head">' +
          '<div>' +
            '<h2>Lückentext · Schlüsselwörter ergänzen</h2>' +
            '<p>Klicke auf eine Lücke und wähle das passende Wort aus der Wortbank — oder tippe es selbst ein.</p>' +
          '</div>' +
        '</div>' +
        '<div class="rw-wordbank">' +
          st.lueckeBank.map((w, bi) =>
            '<button type="button" class="rw-bank-chip' + (usedWords.has(normDe(w)) ? ' is-used' : '') + '" data-lkbank="' + bi + '">' + esc(w) + '</button>'
          ).join('') +
        '</div>' +
        '<div class="rw-lk-list">' +
          list.map((x, i) => {
            const val = st.lueckeVals[i] || '';
            const ok = st.lueckeGraded && normDe(val) === normDe(x.answer);
            const bad = st.lueckeGraded && !ok;
            return '<div class="rw-lk-row">' +
              '<span class="rw-lk-num tabular-nums">' + (i + 1) + '.</span>' +
              '<div class="rw-lk-sent">' +
                esc(x.before) +
                '<input type="text" class="rw-lk-inp' + (st.lueckeActive === i ? ' is-focus' : '') + (ok ? ' is-good' : '') + (bad ? ' is-bad' : '') + '" id="rwLkInp' + i + '" data-lkinp="' + i + '" value="' + esc(val) + '" autocomplete="off" spellcheck="false">' +
                esc(x.after) +
                (bad ? '<div class="rw-lk-sol">Lösung: <strong>' + esc(x.answer) + '</strong> (' + esc(x.item.term) + ')</div>' : '') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        (st.lueckeGraded
          ? '<div class="feedback ' + (score >= Math.ceil(list.length * 0.75) ? 'is-good' : 'is-bad') + '" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Ergebnis: ' + score + ' / ' + list.length + ' richtig.</strong>' +
              '<div style="display:flex;gap:8px">' +
                '<button type="button" class="btn btn-soft btn-sm" id="btnLkRetry">Nochmal</button>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnLkToQuiz">Weiter: Bild-Quiz →</button>' +
              '</div>' +
            '</div>'
          : '<div class="rw-ex-foot">' +
              '<button type="button" class="fc-link-btn" id="btnLkSolve">Lösungen zeigen</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnLkCheck">Prüfen</button>' +
            '</div>') +
      '</section>'
    );
  }

  function bindStepLuecke(uItems, topic, uKey, api) {
    const bSkip = document.getElementById('btnLkSkip');
    if (bSkip) { bSkip.onclick = () => { st.step = 'quiz'; api.render(); }; return; }

    document.querySelectorAll('[data-lkinp]').forEach(inp => {
      const idx = Number(inp.dataset.lkinp);
      inp.onfocus = () => { st.lueckeActive = idx; };
      inp.oninput = e => { st.lueckeVals[idx] = e.target.value; };
    });
    document.querySelectorAll('[data-lkbank]').forEach(b => {
      b.onclick = () => {
        const word = st.lueckeBank[Number(b.dataset.lkbank)];
        let targetIdx = st.lueckeActive;
        if (targetIdx === null || targetIdx === undefined) {
          targetIdx = st.lueckeItems.findIndex((_, i) => !String(st.lueckeVals[i] || '').trim());
          if (targetIdx < 0) targetIdx = 0;
        }
        st.lueckeVals[targetIdx] = word;
        const nextEmpty = st.lueckeItems.findIndex((_, i) => i > targetIdx && !String(st.lueckeVals[i] || '').trim());
        st.lueckeActive = nextEmpty >= 0 ? nextEmpty : null;
        api.render();
      };
    });
    const bCheck = document.getElementById('btnLkCheck');
    if (bCheck) bCheck.onclick = () => {
      st.lueckeGraded = true;
      let score = 0;
      st.lueckeItems.forEach((x, i) => {
        if (normDe(st.lueckeVals[i]) === normDe(x.answer)) score++;
        else api.addMerk({ id: 'rw-' + x.item.id, level: x.item.level || 'B2', source: 'Redewendungen · ' + topic.short, front: x.item.term, back: x.item.defDe, note: x.item.meaningVi ? 'Bedeutung: ' + x.item.meaningVi : '' });
      });
      if (score >= Math.ceil(st.lueckeItems.length * 0.75)) markStepDone(topic.id, st.unitIdx, 'luecke');
      api.render();
    };
    const bSolve = document.getElementById('btnLkSolve');
    if (bSolve) bSolve.onclick = () => {
      st.lueckeItems.forEach((x, i) => { st.lueckeVals[i] = x.answer; });
      st.lueckeGraded = true;
      api.render();
    };
    const bRetry = document.getElementById('btnLkRetry');
    if (bRetry) bRetry.onclick = () => { initLuecke(uItems, uKey); api.render(); };
    const bNext = document.getElementById('btnLkToQuiz');
    if (bNext) bNext.onclick = () => { st.step = 'quiz'; api.render(); };
  }

  /* ── STEP 4: BILD- & KONTEXT-QUIZ ────────────────────────────────────── */
  function renderStepQuiz(uItems, tItems, uKey, esc) {
    if (st.quizKey !== uKey) initQuiz(uItems, tItems, uKey);
    const q = st.quizItems[st.quizIdx];
    const picked = st.quizPick[st.quizIdx];
    const graded = typeof picked === 'number';
    const ok = graded && picked === q.answer;
    let score = 0;
    Object.keys(st.quizPick).forEach(k => {
      const qi = Number(k);
      if (st.quizItems[qi] && st.quizPick[k] === st.quizItems[qi].answer) score++;
    });

    return (
      '<section class="rw-ex-card">' +
        '<div class="rw-ex-head">' +
          '<div>' +
            '<h2>Bild- &amp; Kontext-Quiz</h2>' +
            '<p>Welche Redewendung passt zum Bild und zur Erklärung?</p>' +
          '</div>' +
          '<span class="fc-meta-plain tabular-nums">Frage ' + (st.quizIdx + 1) + ' / ' + st.quizItems.length + ' · ' + score + ' richtig</span>' +
        '</div>' +
        '<div class="rw-quiz-prompt">' +
          (q.target.img
            ? '<div class="rw-quiz-img" data-rwzoom="' + esc(q.target.img) + '" data-rwcap=""><img src="' + esc(q.target.img) + '" width="960" height="720" alt="Illustration zur Aufgabe" decoding="async"></div>'
            : '') +
          '<div class="rw-quiz-def">' + esc(q.target.defDe) + '</div>' +
        '</div>' +
        '<div class="opt-stack">' +
          q.opts.map((opt, oi) => {
            let cls = 'opt-btn';
            if (graded) {
              if (oi === q.answer) cls += ' is-good';
              else if (oi === picked && !ok) cls += ' is-bad';
            }
            return '<button type="button" class="' + cls + '" data-uqopt="' + oi + '">' + esc(opt.term) + '</button>';
          }).join('') +
        '</div>' +
        (graded
          ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '" style="margin-top:12px">' +
              '<strong>' + (ok ? 'Richtig!' : 'Nicht ganz.') + '</strong> ' + esc(q.target.term) +
              (q.target.examples && q.target.examples[0] ? '<div style="margin-top:4px;font-weight:400">' + esc(q.target.examples[0].de) + '</div>' : '') +
            '</div>'
          : '') +
        '<div class="rw-ex-foot">' +
          '<button type="button" class="fc-link-btn" id="btnUqRestart">Neue Runde</button>' +
          (st.quizIdx < st.quizItems.length - 1
            ? '<button type="button" class="btn btn-primary btn-sm" id="btnUqNext"' + (!graded ? ' disabled' : '') + '>Nächste Frage →</button>'
            : '<button type="button" class="btn btn-primary btn-sm" id="btnUqToApply"' + (!graded ? ' disabled' : '') + '>Weiter: Anwenden →</button>') +
        '</div>' +
      '</section>'
    );
  }

  function bindStepQuiz(uItems, tItems, topic, uKey, api) {
    document.querySelectorAll('[data-uqopt]').forEach(b => {
      b.onclick = () => {
        if (typeof st.quizPick[st.quizIdx] === 'number') return;
        const oi = Number(b.dataset.uqopt);
        const q = st.quizItems[st.quizIdx];
        st.quizPick[st.quizIdx] = oi;
        if (oi !== q.answer) {
          api.addMerk({ id: 'rw-' + q.target.id, level: q.target.level || 'B2', source: 'Redewendungen · ' + topic.short, front: q.target.term, back: q.target.defDe, note: q.target.meaningVi ? 'Bedeutung: ' + q.target.meaningVi : '' });
        }
        if (st.quizIdx === st.quizItems.length - 1) {
          let score = 0;
          Object.keys(st.quizPick).forEach(k => { if (st.quizPick[k] === st.quizItems[Number(k)].answer) score++; });
          if (score >= Math.ceil(st.quizItems.length * 0.7)) markStepDone(topic.id, st.unitIdx, 'quiz');
        }
        api.render();
      };
    });
    const bNext = document.getElementById('btnUqNext');
    if (bNext) bNext.onclick = () => { st.quizIdx++; api.render(); };
    const bApp = document.getElementById('btnUqToApply');
    if (bApp) bApp.onclick = () => { markStepDone(topic.id, st.unitIdx, 'quiz'); st.step = 'apply'; api.render(); };
    const bRe = document.getElementById('btnUqRestart');
    if (bRe) bRe.onclick = () => { initQuiz(uItems, tItems, uKey); api.render(); };
  }

  /* ── STEP 5: ANWENDEN (SAGEN SIE ES MIT EINER REDEWENDUNG!) ──────────── */
  function renderStepApply(uItems, uKey, esc) {
    if (st.applyKey !== uKey) initApply(uItems, uKey);
    const list = st.applyItems;
    let score = 0;
    if (st.applyGraded) {
      list.forEach((x, i) => { if (normDe(st.applyVals[i]) === normDe(x.answer)) score++; });
    }

    return (
      '<section class="rw-ex-card">' +
        '<div class="rw-ex-head">' +
          '<div>' +
            '<h2>Anwenden · Sag es mit einer Redewendung!</h2>' +
            '<p>Lies die Bedeutung und ergänze das fehlende Schlüsselwort frei aus dem Kopf (ohne Wortbank).</p>' +
          '</div>' +
        '</div>' +
        '<div class="rw-lk-list">' +
          list.map((x, i) => {
            const val = st.applyVals[i] || '';
            const ok = st.applyGraded && normDe(val) === normDe(x.answer);
            const bad = st.applyGraded && !ok;
            const hint = st.applyHints[i] ? x.answer.slice(0, 2) + '… (' + x.answer.length + ' Buchstaben)' : '';
            return '<div class="rw-apply-item">' +
              '<div class="rw-apply-cue">' + (i + 1) + '. <em>' + esc(x.item.defDe) + '</em></div>' +
              '<div class="rw-lk-sent">' +
                esc(x.before) +
                '<input type="text" class="rw-lk-inp' + (ok ? ' is-good' : '') + (bad ? ' is-bad' : '') + '" data-apinp="' + i + '" value="' + esc(val) + '" placeholder="' + (hint || '…') + '" autocomplete="off">' +
                esc(x.after) +
                (!st.applyGraded && !hint ? ' <button type="button" class="fc-link-btn" data-aphint="' + i + '" style="font-size:12px">Tipp</button>' : '') +
                (bad ? '<div class="rw-lk-sol">Lösung: <strong>' + esc(x.answer) + '</strong> — ' + esc(x.item.term) + '</div>' : '') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        (st.applyGraded
          ? '<div class="feedback ' + (score >= Math.ceil(list.length * 0.7) ? 'is-good' : 'is-bad') + '" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Einheit ausgewertet: ' + score + ' / ' + list.length + ' richtig!' + (score >= Math.ceil(list.length * 0.7) ? ' Einheit abgeschlossen ✓' : '') + '</strong>' +
              '<div style="display:flex;gap:8px">' +
                '<button type="button" class="btn btn-soft btn-sm" id="btnApRetry">Nochmal</button>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnApNextUnit">Zur Übersicht →</button>' +
              '</div>' +
            '</div>'
          : '<div class="rw-ex-foot">' +
              '<span></span>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnApCheck">Auswerten</button>' +
            '</div>') +
      '</section>'
    );
  }

  function bindStepApply(uItems, topic, uKey, api) {
    document.querySelectorAll('[data-apinp]').forEach(inp => {
      inp.oninput = e => { st.applyVals[Number(inp.dataset.apinp)] = e.target.value; };
    });
    document.querySelectorAll('[data-aphint]').forEach(b => {
      b.onclick = () => { st.applyHints[Number(b.dataset.aphint)] = true; api.render(); };
    });
    const bChk = document.getElementById('btnApCheck');
    if (bChk) bChk.onclick = () => {
      st.applyGraded = true;
      let score = 0;
      st.applyItems.forEach((x, i) => {
        if (normDe(st.applyVals[i]) === normDe(x.answer)) score++;
        else api.addMerk({ id: 'rw-' + x.item.id, level: x.item.level || 'B2', source: 'Redewendungen · ' + topic.short, front: x.item.term, back: x.item.defDe, note: x.item.meaningVi ? 'Bedeutung: ' + x.item.meaningVi : '' });
      });
      if (score >= Math.ceil(st.applyItems.length * 0.7)) markStepDone(topic.id, st.unitIdx, 'apply');
      api.render();
    };
    const bRe = document.getElementById('btnApRetry');
    if (bRe) bRe.onclick = () => { initApply(uItems, uKey); api.render(); };
    const bNx = document.getElementById('btnApNextUnit');
    if (bNx) bNx.onclick = () => { st.screen = 'topic'; api.render(); };
  }

  /* ── DICTIONARY CARD (FOR SEARCH & TOPIC LIST) ───────────────────────── */
  function renderDictionaryCard(it, topics, api, esc) {
    const showVn = st.listShowVn || !!st.listOpenVn[it.id];
    const tObj = topics.find(t => t.id === it.topic);
    const mId = 'rw-' + it.id;
    const pinned = api.isInMerk ? api.isInMerk(mId) : false;
    return '<article class="rw-card">' +
      (it.img ? '<img class="rw-card-img" src="' + esc(it.img) + '" width="960" height="720" alt="Illustration" loading="lazy" decoding="async" data-rwzoom="' + esc(it.img) + '" data-rwcap="' + esc(it.term) + '">' : '') +
      '<div class="rw-card-top">' +
        '<div>' +
          '<div class="fc-meta-plain">' + (tObj ? esc(tObj.short) + ' · ' : '') + esc(it.level || 'B2') + (it.register && it.register !== 'neutral' ? ' · ' + esc(it.register) : '') + '</div>' +
          '<h3 class="rw-term">' + esc(it.term) + '</h3>' +
        '</div>' +
        '<div class="rw-actions">' +
          '<button type="button" class="fc-icon-btn" data-dspk="' + it.id + '" title="Anhören">🔊</button>' +
          '<button type="button" class="fc-icon-btn' + (pinned ? ' is-pinned' : '') + '" data-dpin="' + it.id + '" title="Merken">' + (pinned ? '★' : '☆') + '</button>' +
          '<button type="button" class="fc-link-btn" data-dvn="' + it.id + '">' + (showVn ? 'VN ✓' : 'VN') + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="rw-def">' + esc(it.defDe) + '</p>' +
      renderUgsHint(it) +
      (showVn && it.meaningVi ? '<div class="fc-vn-main">' + esc(it.meaningVi) + '</div>' : '') +
      (it.examples && it.examples.length
        ? '<div class="rw-examples">' +
            it.examples.map(ex => '<div class="rw-ex"><div class="rw-ex-de">' + esc(ex.de) + '</div>' + (showVn && ex.vi ? '<div class="rw-ex-vi">' + esc(ex.vi) + '</div>' : '') + '</div>').join('') +
          '</div>'
        : '') +
      (showVn && it.note ? '<div class="fc-vn-note">' + esc(it.note) + '</div>' : '') +
    '</article>';
  }

  function bindDictionaryActions(api, items, topics) {
    document.querySelectorAll('[data-dspk]').forEach(b => {
      b.onclick = () => {
        const it = items.find(x => x.id === Number(b.dataset.dspk));
        if (it) api.speakDe(it.term + (it.examples && it.examples[0] ? '. ' + it.examples[0].de : ''));
      };
    });
    document.querySelectorAll('[data-dpin]').forEach(b => {
      b.onclick = () => {
        const it = items.find(x => x.id === Number(b.dataset.dpin));
        if (!it) return;
        const mId = 'rw-' + it.id;
        const tObj = topics.find(t => t.id === it.topic);
        if (api.isInMerk && api.isInMerk(mId) && api.removeMerk) api.removeMerk(mId);
        else api.addMerk({ id: mId, level: it.level || 'B2', source: 'Redewendungen · ' + (tObj ? tObj.short : 'Alltag'), front: it.term, back: it.defDe, note: it.meaningVi ? 'Bedeutung: ' + it.meaningVi : '' });
        api.render();
      };
    });
    document.querySelectorAll('[data-dvn]').forEach(b => {
      b.onclick = () => { const id = Number(b.dataset.dvn); st.listOpenVn[id] = !st.listOpenVn[id]; api.render(); };
    });
    document.querySelectorAll('[data-rwzoom]').forEach(el => {
      el.onclick = () => openLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
    });
  }

  return { render, detachKeys };
})();
