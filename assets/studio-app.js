/* ==========================================================================
   Deutsch-Lernen Studio v2 — SZM Azure Workspace & Anti-Rote Trainer Engine
   Areas:
     - Startseite (Asymmetric SZM Hero + Instant Global Search + 6 Skill Cards)
     - Grammatik (A1–C1, all 63 Topics): 1 · Verstehen · 2 · Nach Regel · 3 · Praxis · 4 · Schnelltest
       + Interactive Analog Clock in Zeitangaben (VIERTEL NACH / HALB / VIERTEL VOR)
     - Wortschatz (A1–C1, 57 Themen + 4 Spezial-Module):
       Wortkarten · Verstehen · Lückentext · Zuordnung · Kreuzwort · Schnelltest
     - Lesen (35 Texte Split-Pane + 3 Prüfung Lesen)
     - Hören (A1 Training 100 Clips + 11 Themen + 42 Diktate + 9 Hörtexte + Prüfungen)
     - Schreiben (74 Aufgaben A1–B1 + Tipps & Checkliste + Fokus-Modus)
     - Phonetik (5 Module A1–B1)
     - Merkbox (Active Recall)
   ========================================================================== */
(function () {
  'use strict';

  const GRAM = window.DL_GRAMMATIK || [];
  const WORT = window.DL_WORTSCHATZ || {};
  const SCHR = window.DL_SCHREIBEN || {};

  const STORAGE_KEY = 'dl_studio_v2_hub_state';
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  function shuffledEntries(opts, seed) {
    const arr = (opts || []).map((opt, oi) => ({ opt, oi }));
    if (arr.length < 3 || arr.some(x => /^[a-dA-D]\)\s/.test(String(x.opt || '')))) return arr;
    let h = 2166136261;
    const s = String(seed || '') + '|' + arr.map(x => x.opt).join('|');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    let x = h >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      const j = x % (i + 1);
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  window.DLShuffledEntries = shuffledEntries;

  function canSeeC1() {
    return !!(window.DLTracking && window.DLTracking.canAccessC1 && window.DLTracking.canAccessC1());
  }

  /* ── STATE ────────────────────────────────────────────────────────────── */
  function loadState() {
    const def = {
      view: 'hub',
      hubQuery: '',
      gramLevel: 'start',
      gramFilter: '',
      gramId: null,
      gramTab: 'verstehen',
      wortLevel: 'start',
      wortFilter: '',
      wortId: null,
      wortTab: 'cards',      // cards | drill | luecke | match | kreuzwort | test
      wortMode: 'focus',
      wortCardIdx: 0,
      wortListFilter: '',
      schrLevel: 'start',
      schrPartIdx: 0,
      schrTaskIdx: 0,
      schrStep: 'aufgabe',
      schrIdeaIdx: 0,
      hoerLevel: 'start',
      hoerTab: 'training',
      passedGram: [],
      passedWort: [],
      passedLesen: [],
      writeIdeas: {},
      writeIdeaOk: {},
      writeDrafts: {},
      formVals: {},
      merkbox: []
    };
    try {
      return Object.assign(def, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return def;
    }
  }

  const st = loadState();

  // Ephemeral session state
  let gramContrastIdx = 0;
  let gramRegelIdx = 0;
  let gramRegelPick = {};
  let gramUebSub = ''; // '' (auto) | 'basis' | 'b0' | 'b1' ...
  let gramUebPick = {};
  let gramUebFill = {};
  let gramUebGraded = {};
  let gramUebRevealed = {};
  let gramPraxisIdx = 0;
  let gramPraxisMode = 'satzbau';
  let gramPraxisPick = {};
  let gramTestSet = [];
  let gramTestPick = {};
  let gramTestGraded = false;
  let clockPresetIdx = 2; // defaults to 14:15 (Viertel nach zwei)

  let wortVnOpen = false;
  let wortListShowVn = false;
  let wortDrillSet = [];
  let wortDrillIdx = 0;
  let wortDrillPick = {};
  let wortTestSet = [];
  let wortTestPick = {};
  let wortTestGraded = false;

  let schrKwOpen = false;
  let schrRmOpen = false;
  let schrMusterOpen = false;
  let schrGuideOpen = false;
  let formGraded = false;
  let focusMode = false;
  let timerSec = 0;
  let timerInt = null;
  let slotAnimInt = null;
  let aboutLang = 'de'; // 'de' | 'vi'

  let merkIdx = 0;
  let merkRevealed = false;
  let toastToken = 0;

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
  }

  /* ── HELPERS ──────────────────────────────────────────────────────────── */
  function showToast(msg) {
    const el = $('statusToast');
    if (!el) return;
    const tok = ++toastToken;
    el.textContent = msg;
    el.hidden = false;
    setTimeout(() => { if (toastToken === tok) el.hidden = true; }, 3200);
  }

  let activeNativeAudio = null;

  function _lookupNativeAudioUrl(text) {
    const map = window.DL_NATIVE_AUDIO;
    if (!map) return null;
    const raw = String(text || '').trim();
    if (!raw) return null;
    // Strip parenthetical notes, plural suffix after comma, and leading German article
    const cleaned = raw
      .replace(/\([^)]*\)/g, '')
      .split(',')[0]
      .replace(/^(der\/die|die\/der|der|die|das|ein|eine|sich)\s+/i, '')
      .replace(/^[„“"'’.\s]+|[„“"'’.,!?;:\s]+$/g, '')
      .trim();
    if (!cleaned) return null;
    // Direct exact match or first option before slash ("gut / schlecht" -> "gut")
    const candidates = [cleaned];
    if (cleaned.includes('/')) {
      candidates.push(cleaned.split('/')[0].trim());
    }
    const base = window.DL_NATIVE_AUDIO_BASE || 'assets/audio/wortschatz/';
    for (const c of candidates) {
      const file = map[c.toLowerCase()];
      if (file) return base + file;
    }
    return null;
  }

  function _speakViaTts(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Sprachausgabe wird in diesem Browser nicht unterstützt.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || '').replace(/,\s*[¨"-]+.*/, ''));
      u.lang = 'de-DE';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speakDe(text) {
    if (activeNativeAudio) {
      try { activeNativeAudio.pause(); activeNativeAudio.currentTime = 0; } catch (e) {}
      activeNativeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    const nativeUrl = _lookupNativeAudioUrl(text);
    if (nativeUrl) {
      try {
        const audio = new Audio(nativeUrl);
        activeNativeAudio = audio;
        let fellBack = false;
        const fallback = () => {
          if (fellBack) return;
          fellBack = true;
          if (activeNativeAudio === audio) activeNativeAudio = null;
          _speakViaTts(text);
        };
        audio.addEventListener('error', fallback, { once: true });
        audio.addEventListener('ended', () => { if (activeNativeAudio === audio) activeNativeAudio = null; }, { once: true });
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(fallback);
        return;
      } catch (e) {}
    }
    _speakViaTts(text);
  }

  function normDe(s) {
    return String(s || '')
      .normalize('NFC')
      .toLocaleLowerCase('de')
      .replace(/[„“”"'’.,!?;:()–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/ß/g, 'ss')
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fullWord(w) {
    return (w.art ? w.art + ' ' : '') + w.word;
  }

  function totalWortStats() {
    let topics = 0, words = 0;
    const lvs = canSeeC1() ? Object.keys(WORT) : Object.keys(WORT).filter(k => k !== 'C1');
    lvs.forEach(k => {
      const arr = WORT[k] || [];
      topics += arr.length;
      arr.forEach(t => { words += t.words.length; });
    });
    return { topics, words };
  }

  function totalSchrTasks() {
    let n = 0;
    Object.values(SCHR).forEach(cfg => {
      (cfg.parts || []).forEach(p => { n += p.items.length; });
    });
    return n;
  }

  function levelCls(lv) {
    const k = String(lv || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (k === 'a1') return 'lvl-a1';
    if (k === 'a1a2') return 'lvl-a1a2';
    if (k === 'a2') return 'lvl-a2';
    if (k === 'b1') return 'lvl-b1';
    if (k === 'b2') return 'lvl-b2';
    if (k === 'c1') return 'lvl-c1';
    if (k === 'exam' || k === 'pruefung') return 'lvl-exam';
    return 'is-start';
  }

  function levelBarsHtml(lv) {
    const map = { 'A1': 1, 'A1+': 1, 'A1-A2': 2, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5 };
    const n = map[lv] || 2;
    let s = '<span class="level-bars" aria-hidden="true">';
    for (let i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="is-on"' : '') + '></i>';
    return s + '</span>';
  }

  /* ── MERKBOX ──────────────────────────────────────────────────────────── */
  function isInMerk(id) { return st.merkbox.some(m => m.id === id); }

  function addMerk(item) {
    if (!item || isInMerk(item.id)) return false;
    st.merkbox.unshift(item);
    save();
    syncChrome();
    return true;
  }

  function removeMerk(id) {
    st.merkbox = st.merkbox.filter(m => m.id !== id);
    save();
    syncChrome();
  }

  /* ── TIMER / FOCUS MODE ───────────────────────────────────────────────── */
  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function stopTimer() {
    if (timerInt) clearInterval(timerInt);
    timerInt = null;
  }

  function setFocusMode(on, minutes) {
    focusMode = !!on;
    if (focusMode) {
      document.documentElement.setAttribute('data-mode', 'exam-focus');
      timerSec = (minutes || 20) * 60;
      stopTimer();
      timerInt = setInterval(() => {
        if (timerSec > 0) timerSec--;
        const el = $('focusTimerVal');
        if (el) {
          el.textContent = fmtTime(timerSec);
          el.classList.toggle('is-low', timerSec <= 300);
        }
        if (timerSec <= 0) stopTimer();
      }, 1000);
    } else {
      document.documentElement.removeAttribute('data-mode');
      stopTimer();
      timerSec = 0;
    }
    render();
  }

  /* ── NAVIGATION ───────────────────────────────────────────────────────── */
  function go(view) {
    if (view !== 'schr-task' && focusMode) {
      focusMode = false;
      document.documentElement.removeAttribute('data-mode');
      stopTimer();
    }
    st.view = view;
    save();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function buildGramTestSet(g) {
    const base = (g.test || []).slice();
    const v1Blocks = (window.DL_GRAMMATIK_V1_UEB && window.DL_GRAMMATIK_V1_UEB[g.id]) || [];
    const extraMc = [];
    v1Blocks.forEach(bl => {
      (bl.items || []).forEach(it => {
        if (it.kind === 'mc' && it.options && it.options.length >= 2) {
          extraMc.push({ prompt: it.prompt, options: it.options, answer: it.answer });
        }
      });
    });
    const combined = base.concat(shuffle(extraMc));
    const seen = new Set();
    const uniq = [];
    for (const q of combined) {
      if (seen.has(q.prompt)) continue;
      seen.add(q.prompt);
      uniq.push(q);
      if (uniq.length >= 10) break;
    }
    return shuffle(uniq);
  }

  function track(ev) {
    if (window.DLTracking) window.DLTracking.log(ev);
  }

  function openGramTopic(id) {
    const found = GRAM.find(x => x.id === id);
    if (found) st.gramLevel = found.level;
    st.gramId = id;
    st.gramTab = 'verstehen';
    gramContrastIdx = 0;
    gramRegelIdx = 0;
    gramRegelPick = {};
    const v1Blocks = (window.DL_GRAMMATIK_V1_UEB && window.DL_GRAMMATIK_V1_UEB[id]) || [];
    gramUebSub = v1Blocks.length ? 'b0' : 'basis';
    gramUebPick = {};
    gramUebFill = {};
    gramUebGraded = {};
    gramUebRevealed = {};
    gramPraxisIdx = 0;
    gramPraxisPick = {};
    gramTestSet = found ? buildGramTestSet(found) : [];
    gramTestPick = {};
    gramTestGraded = false;
    if (found) track({ area: 'grammatik', level: found.level, action: 'open', itemId: found.id, title: found.title });
    go('gram-topic');
  }

  function findWortTopic(id) {
    for (const lv of Object.keys(WORT)) {
      const found = WORT[lv].find(t => t.id === id);
      if (found) return found;
    }
    return null;
  }

  function buildWortQuestions(topic, count) {
    const usable = topic.words.filter(w => w.def || w.vn);
    const chosen = shuffle(usable).slice(0, Math.min(count, usable.length));
    return chosen.map(target => {
      const distractors = shuffle(usable.filter(w => w !== target)).slice(0, 3);
      const opts = shuffle([target, ...distractors]).map(w => fullWord(w));
      const answer = opts.indexOf(fullWord(target));
      return {
        target,
        prompt: target.def ? target.def : ('Bedeutung: ' + target.vn),
        isDeDef: !!target.def,
        options: opts,
        answer
      };
    });
  }

  function openWortTopic(id, wordIndex, initialTab) {
    const t = findWortTopic(id);
    if (!t) return;
    st.wortLevel = t.level;
    st.wortId = id;
    st.wortTab = initialTab || 'cards';
    st.wortCardIdx = typeof wordIndex === 'number' ? wordIndex : 0;
    st.wortListFilter = '';
    wortVnOpen = false;
    wortListShowVn = false;
    wortDrillSet = buildWortQuestions(t, 8);
    wortDrillIdx = 0;
    wortDrillPick = {};
    wortTestSet = buildWortQuestions(t, 5);
    wortTestPick = {};
    wortTestGraded = false;
    track({ area: 'wortschatz', level: t.level, action: 'open', itemId: t.id, title: t.title });
    go('wort-topic');
  }

  function openSchrTask(level, partIdx, taskIdx) {
    st.schrLevel = level;
    st.schrPartIdx = partIdx;
    st.schrTaskIdx = taskIdx;
    st.schrStep = 'aufgabe';
    st.schrIdeaIdx = 0;
    schrKwOpen = false;
    schrRmOpen = false;
    schrMusterOpen = false;
    formGraded = false;
    const cfg = SCHR[level];
    const p = cfg && cfg.parts && cfg.parts[partIdx];
    const it = p && p.items && p.items[taskIdx];
    track({ area: 'schreiben', level, action: 'open', itemId: level + '_' + partIdx + '_' + taskIdx, title: it ? it.title : ('Schreiben ' + level) });
    go('schr-task');
  }

  /* ── SIDEBAR & TOPBAR CHROME SYNC ─────────────────────────────────────── */
  function activeAreaForView(view) {
    if (view === 'hub') return 'hub';
    if (view.startsWith('gram')) return 'grammatik';
    if (view.startsWith('wort')) return 'wortschatz';
    if (view.startsWith('lesen')) return 'lesen';
    if (/^hoer|^diktat/.test(view)) return 'hoeren';
    if (view.startsWith('schr') || view === 'schreiben-werkstatt') return 'schreiben';
    if (view.startsWith('phon') || view === 'sprechen' || view.startsWith('shadowing')) return 'sprechen';
    if (view.startsWith('spiele')) return 'spiele';
    if (view.startsWith('raetsel')) return 'raetsel';
    if (view === 'merkbox') return 'merkbox';
    if (view === 'results') return 'results';
    if (view === 'about') return 'about';
    if (view === 'admin') return 'admin';
    return 'hub';
  }

  function syncAuthBar() {
    const slot = $('authSlot');
    const admNav = $('sbNavAdmin');
    if (!window.DLTracking) return;
    const u = window.DLTracking.getUserInfo();
    if (admNav) admNav.hidden = !window.DLTracking.isAdmin();
    if (!slot) return;

    if (u) {
      const initial = (u.name || u.email || 'U').trim().charAt(0).toUpperCase();
      slot.innerHTML =
        '<button type="button" class="auth-user-pill" id="btnAuthProfile" title="' + esc(u.email) + '">' +
          (u.avatar
            ? '<img class="auth-avatar" src="' + esc(u.avatar) + '" alt="" referrerpolicy="no-referrer">'
            : '<span class="auth-avatar">' + esc(initial) + '</span>') +
          '<span>' + esc(u.name.split(' ')[0]) + (u.isAdmin ? ' · Admin' : '') + '</span>' +
        '</button>' +
        '<button type="button" class="btn btn-sm" id="btnAuthOut">Abmelden</button>';
      const bp = $('btnAuthProfile');
      if (bp) bp.onclick = () => go(u.isAdmin ? 'admin' : 'results');
      const bo = $('btnAuthOut');
      if (bo) bo.onclick = () => window.DLTracking.signOut(showToast);
    } else {
      const GOOGLE_G_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
      slot.innerHTML =
        '<button type="button" class="btn btn-google btn-sm" id="btnAuthIn" aria-label="Mit Google anmelden" title="Mit Google anmelden">' + GOOGLE_G_SVG + '<span>Mit Google anmelden</span></button>';
      const bi = $('btnAuthIn');
      if (bi) bi.onclick = () => window.DLTracking.signInGoogle(showToast);
    }
  }

  let sbKontoUserPref = null; // null = auto (open when no submenu is expanded, folded when any submenu is open)

  function syncChrome() {
    const area = activeAreaForView(st.view);
    document.querySelectorAll('[data-nav]').forEach(btn => {
      if (btn.classList.contains('sb-sub-item')) return;
      const isActive = btn.dataset.nav === area ||
        (btn.dataset.nav === 'wortschatz' && area === 'raetsel') ||
        (btn.dataset.nav === 'results' && area === 'merkbox');
      btn.classList.toggle('is-active', isActive);
    });

    // Collapsible sidebar submenus
    const subGram = $('sbSubGram');
    const subWort = $('sbSubWort');
    const subLesen = $('sbSubLesen');
    const subHoer = $('sbSubHoeren');
    const subSchr = $('sbSubSchreiben');
    const subSpr = $('sbSubSprechen');
    if (subGram) subGram.hidden = area !== 'grammatik';
    if (subWort) subWort.hidden = !(area === 'wortschatz' || area === 'raetsel');
    if (subLesen) subLesen.hidden = area !== 'lesen';
    if (subHoer) subHoer.hidden = area !== 'hoeren';
    if (subSchr) subSchr.hidden = area !== 'schreiben';
    if (subSpr) subSpr.hidden = area !== 'sprechen';

    const anySubOpen = ['grammatik', 'wortschatz', 'raetsel', 'lesen', 'hoeren', 'schreiben', 'sprechen'].includes(area);

    const isGramInteraktiv = st.view === 'gram-praefixe' || st.view === 'gram-lab' || (st.view === 'grammatik' && st.gramLevel === 'interaktiv');
    const lesenTab = (window.DLLesenModule && window.DLLesenModule.getTab) ? window.DLLesenModule.getTab() : 'texte';
    const hoerTab = st.hoerTab || 'training';
    const sprTab = (window.DLSprechenModule && window.DLSprechenModule.getTab) ? window.DLSprechenModule.getTab() : 'start';
    const isSprPhon = st.view.startsWith('phon') || (st.view === 'sprechen' && sprTab === 'phonetik');
    const isSprSh = (st.view === 'sprechen' && sprTab === 'shadowing') || (st.view === 'shadowing-lesson' && sprTab !== 'aufnehmen');
    const isSprAuf = (st.view === 'sprechen' && sprTab === 'aufnehmen') || (st.view === 'shadowing-lesson' && sprTab === 'aufnehmen');

    document.querySelectorAll('[data-sub]').forEach(btn => {
      const k = btn.dataset.sub;
      const on = (k === 'gram-interaktiv' && isGramInteraktiv) ||
        (k === 'gram-rules' && area === 'grammatik' && !isGramInteraktiv) ||
        (k === 'wort-raetsel' && area === 'raetsel') ||
        (k === 'wort-themen' && area === 'wortschatz') ||
        (k === 'lesen-texte' && area === 'lesen' && lesenTab !== 'pruefung') ||
        (k === 'lesen-pruefung' && area === 'lesen' && lesenTab === 'pruefung') ||
        (k === 'hoeren-training' && area === 'hoeren' && (st.view === 'hoer-stage' || st.view === 'hoer-unit' || st.view === 'hoer-story' || (st.view === 'hoeren' && hoerTab === 'training'))) ||
        (k === 'hoeren-diktat' && area === 'hoeren' && (st.view === 'diktat-lesson' || (st.view === 'hoeren' && hoerTab === 'diktat'))) ||
        (k === 'hoeren-pruefung' && area === 'hoeren' && (st.view === 'hoer-exam' || st.view === 'hoer-exam-a2b1' || (st.view === 'hoeren' && hoerTab === 'pruefung'))) ||
        (k === 'schreiben-werkstatt' && st.view === 'schreiben-werkstatt') ||
        (k === 'schreiben-pruefung' && area === 'schreiben' && st.view !== 'schreiben-werkstatt') ||
        (k === 'sprechen-phon' && isSprPhon) ||
        (k === 'sprechen-shadow' && isSprSh) ||
        (k === 'sprechen-aufnehmen' && isSprAuf);
      btn.classList.toggle('is-active', on);
    });

    // Smart Fortschritt & Konto: expanded when no submenu is open, auto-folded when any submenu opens
    const kontoNav = $('sbKontoNav');
    const kontoTgl = $('sbKontoToggle');
    const inKonto = ['merkbox', 'results', 'admin'].includes(area);
    const showKonto = inKonto ? true : (sbKontoUserPref !== null ? sbKontoUserPref : !anySubOpen);
    if (kontoNav) kontoNav.hidden = !showKonto;
    if (kontoTgl) {
      kontoTgl.classList.toggle('is-open', showKonto);
      kontoTgl.setAttribute('aria-expanded', showKonto ? 'true' : 'false');
    }

    const setTxt = (id, val) => { const el = $(id); if (el) el.textContent = String(val); };
    const ws = totalWortStats();
    const ls = window.DLLesenModule ? window.DLLesenModule.getStats() : { total: 0 };
    const hs = window.DLHoerenModule ? window.DLHoerenModule.getHubStats() : { unitCount: 0, diktatCount: 0 };
    const spSprCnt = window.DLSprechenModule
      ? window.DLSprechenModule.count()
      : ((window.DLPhonetikModule ? window.DLPhonetikModule.count() : 6) + (window.DLShadowingModule ? window.DLShadowingModule.count() : 12));
    const shCnt = (window.DL_SHADOWING || []).filter(l => canSeeC1() || l.level !== 'C1').length;
    const spCnt = window.DLSpieleModule ? window.DLSpieleModule.count() : 4;
    const rtCnt = window.DLRaetselModule ? window.DLRaetselModule.count() : 40;

    setTxt('sbCountGram', canSeeC1() ? GRAM.length : GRAM.filter(g => g.level !== 'C1').length);
    setTxt('sbCountWort', ws.topics + 4);
    setTxt('sbCountLesen', ls.total);
    setTxt('sbCountHoer', hs.unitCount + hs.diktatCount + 9);
    setTxt('sbCountSchr', totalSchrTasks());
    setTxt('sbCountSprechen', spSprCnt);
    setTxt('sbCountShadow', shCnt);
    setTxt('sbCountAufnehmen', shCnt);
    setTxt('sbCountPhon', spSprCnt);
    setTxt('sbCountSpiele', spCnt);
    setTxt('sbCountRaetsel', rtCnt);
    const merkSb = $('merkCountSb');
    if (merkSb) {
      merkSb.textContent = String(st.merkbox.length);
      merkSb.hidden = st.merkbox.length === 0;
    }
    setTxt('merkCountTop', st.merkbox.length);
    const merkMob = $('merkCountMob');
    if (merkMob) {
      merkMob.textContent = String(st.merkbox.length);
      merkMob.hidden = st.merkbox.length === 0;
    }
    document.querySelectorAll('[data-mbnav]').forEach(btn => {
      const k = btn.dataset.mbnav;
      const on = k === area || (k === 'wortschatz' && area === 'raetsel') || (k === 'results' && area === 'merkbox');
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-current', on ? 'page' : 'false');
    });

    let label = '';
    if (st.view === 'hub') label = 'Startseite';
    else if (st.view === 'grammatik') label = 'Grammatik';
    else if (st.view === 'gram-topic') {
      const g = GRAM.find(x => x.id === st.gramId);
      label = 'Grammatik / ' + (g ? g.title : '');
    } else if (st.view === 'gram-praefixe') label = 'Grammatik / Trennbare Präfixe';
    else if (st.view === 'gram-lab') {
      const lab = GRAM_LABS.find(x => x.id === st.gramLabId);
      label = 'Grammatik / ' + (lab ? lab.title : 'Interaktives Labor');
    } else if (st.view === 'wortschatz') label = 'Wortschatz';
    else if (st.view === 'wort-topic') {
      const t = findWortTopic(st.wortId);
      label = 'Wortschatz ' + (t ? t.level + ' / ' + t.title : '');
    } else if (st.view === 'wort-a2test') label = 'Wortschatz / Testtraining A2';
    else if (st.view === 'wort-redemittel') label = 'Wortschatz / Redemittel B2–C1';
    else if (st.view === 'wort-umgang') label = 'Wortschatz / Umgangssprache vs. Gehoben';
    else if (st.view === 'wort-leiter') label = 'Wortschatz / Wortschatz-Leiter';
    else if (st.view === 'wort-redewendungen') label = 'Wortschatz / Redewendungen & Ausdrücke';
    else if (st.view === 'schreiben') label = 'Schreiben';
    else if (st.view === 'schr-task') label = 'Schreiben ' + st.schrLevel;
    else if (st.view === 'schreiben-werkstatt') {
      label = (window.DLSchreibwerkstattModule && window.DLSchreibwerkstattModule.getCrumb)
        ? window.DLSchreibwerkstattModule.getCrumb()
        : 'Schreiben / Schreibwerkstatt';
    }
    else if (st.view === 'sonstiges') label = 'Sonstiges & Extras';
    else if (st.view === 'merkbox') label = 'Meine Ergebnisse / Gespeichert';
    else if (st.view === 'results') label = 'Meine Ergebnisse';
    else if (st.view === 'about') label = aboutLang === 'vi' ? 'Về tôi · Bùi Bảo Quang' : 'Über mich · Bùi Bảo Quang';
    else if (st.view === 'admin') label = 'Lehrer-Dashboard';
    else if (st.view === 'sprechen' && window.DLSprechenModule) {
      label = window.DLSprechenModule.getCrumb(st.view);
    } else if (window.DLShadowingModule && st.view.startsWith('shadowing')) {
      label = window.DLShadowingModule.getCrumb(st.view);
    } else if (window.DLPhonetikModule && st.view.startsWith('phon')) {
      label = window.DLPhonetikModule.getCrumb(st.view);
    } else if (window.DLHoerenModule && /^hoer|^diktat/.test(st.view)) {
      label = window.DLHoerenModule.getCrumb(st.view);
    } else if (window.DLLesenModule && /^lesen/.test(st.view)) {
      label = window.DLLesenModule.getCrumb(st.view);
    } else if (window.DLSpieleModule && st.view.startsWith('spiele')) {
      label = window.DLSpieleModule.getCrumb(st.view);
    } else if (window.DLRaetselModule && st.view.startsWith('raetsel')) {
      label = window.DLRaetselModule.getCrumb(st.view);
    }

    const crumb = $('crumb');
    if (crumb) {
      const parts = String(label || '').split(' / ').filter(Boolean);
      const htmlParts = [];
      if (st.view === 'hub') {
        htmlParts.push('<span class="crumb-root">Deutsch-Lernen</span>');
      } else {
        htmlParts.push('<button type="button" class="crumb-btn crumb-root" data-crumb-go="hub">Deutsch-Lernen</button>');
      }
      parts.forEach((seg, idx) => {
        htmlParts.push('<span class="crumb-sep">/</span>');
        if (idx < parts.length - 1) {
          htmlParts.push('<button type="button" class="crumb-btn" data-crumb-idx="' + idx + '">' + esc(seg) + '</button>');
        } else {
          htmlParts.push('<strong>' + esc(seg) + '</strong>');
        }
      });
      crumb.innerHTML = htmlParts.join('');
      const rootBtn = crumb.querySelector('[data-crumb-go="hub"]');
      if (rootBtn) rootBtn.onclick = () => go('hub');
      crumb.querySelectorAll('[data-crumb-idx]').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.crumbIdx);
          if (st.view === 'schreiben-werkstatt' && idx === 1 && window.DLSchreibwerkstattModule) {
            window.DLSchreibwerkstattModule.closeUnit(moduleApi());
            return;
          }
          if (idx === 0) {
            if (st.view === 'merkbox') { go('results'); return; }
            const areaTarget = activeAreaForView(st.view);
            if (areaTarget && areaTarget !== 'hub') {
              openAreaStart(areaTarget);
              return;
            }
          }
          goBackAction();
        };
      });
    }

    const back = $('btnBack');
    const sbBack = $('btnSbBack');
    const floatRail = $('floatingRail');
    const floatBack = $('btnFloatBack');
    const floatTop = $('btnFloatTop');
    const isDetail = ['gram-topic', 'gram-praefixe', 'gram-lab', 'wort-topic', 'wort-a2test', 'wort-redemittel', 'wort-umgang', 'wort-leiter', 'wort-redewendungen', 'schr-task', 'schreiben-werkstatt', 'lesen-item', 'phon-item', 'shadowing-lesson', 'spiele-play', 'raetsel-item', 'raetsel-wordle', 'raetsel-conn', 'raetsel-komposita', 'raetsel-kuckucksei', 'hoer-stage', 'hoer-unit', 'hoer-story', 'diktat-lesson', 'hoer-exam', 'hoer-exam-a2b1'].includes(st.view);
    const goBackAction = () => {
      if (st.view === 'gram-topic' || st.view === 'gram-praefixe' || st.view === 'gram-lab') go('grammatik');
      else if (st.view.startsWith('wort-')) go('wortschatz');
      else if (st.view === 'schr-task') go('schreiben');
      else if (st.view === 'schreiben-werkstatt') {
        if (window.DLSchreibwerkstattModule && window.DLSchreibwerkstattModule.inUnit()) {
          window.DLSchreibwerkstattModule.closeUnit(moduleApi());
        } else {
          go('schreiben');
        }
      }
      else if (st.view === 'lesen-item') go('lesen');
      else if (st.view === 'phon-item' || st.view === 'shadowing-lesson') go('sprechen');
      else if (st.view === 'spiele-play') go('spiele');
      else if (st.view.startsWith('raetsel-')) go('raetsel');
      else if (/^hoer-|^diktat-/.test(st.view)) go('hoeren');
      else go('hub');
    };
    if (back) {
      back.hidden = !isDetail;
      back.onclick = goBackAction;
    }
    if (sbBack) {
      sbBack.hidden = true;
    }
    if (floatTop) floatTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    if (floatRail) floatRail.hidden = (window.scrollY || 0) < 240;
    const appEl = $('app');
    if (appEl) appEl.classList.remove('has-float-rail');
    syncAuthBar();
  }

  window.addEventListener('scroll', () => {
    const floatRail = $('floatingRail');
    if (floatRail) floatRail.hidden = (window.scrollY || 0) < 240;
  }, { passive: true });

  /* ── GLOBAL SEARCH ────────────────────────────────────────────────────── */
  function searchAll(rawQ) {
    const q = rawQ.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    if ('trennbare präfixe praefixe an ein auf ab zu aus mit vor nach um'.includes(q) || q.includes('präfix') || q.includes('praefix')) {
      results.push({ kind: 'Grammatik', level: 'A2–B2', title: 'Trennbare Präfixe (10 Grundrichtungen)', sub: 'Visuelle Übersicht, Raum-Diagramme & Vergleich', action: () => go('gram-praefixe') });
    }
    if ('redewendungen ausdrücke umgangssprache idiome'.includes(q) || q.includes('redewendung')) {
      const rwList = window.DL_REDEWENDUNGEN || [];
      const rwCnt = canSeeC1() ? rwList.length : rwList.filter(it => it.level !== 'C1').length;
      results.push({ kind: 'Wortschatz', level: canSeeC1() ? 'B1–C1' : 'B1–B2', title: 'Redewendungen & Ausdrücke', sub: rwCnt + ' Redewendungen in 9 Themen mit Lernkarten', action: () => go('wort-redewendungen') });
    }
    const gramVisible = canSeeC1() ? GRAM : GRAM.filter(g => g.level !== 'C1');
    for (const g of gramVisible) {
      if (g.title.toLowerCase().includes(q) || g.sub.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)) {
        results.push({ kind: 'Grammatik', level: g.level, title: g.title, sub: g.sub, action: () => openGramTopic(g.id) });
      }
    }
    for (const lv of (canSeeC1() ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['A1', 'A2', 'B1', 'B2'])) {
      for (const t of (WORT[lv] || [])) {
        if (t.title.toLowerCase().includes(q)) {
          results.push({ kind: 'Wortschatz', level: lv, title: t.title, sub: t.words.length + ' Wörter', action: () => openWortTopic(t.id) });
        }
      }
    }
    for (const lv of ['A1', 'A2', 'B1', 'B2']) {
      const cfg = SCHR[lv];
      if (!cfg) continue;
      cfg.parts.forEach((p, pi) => {
        p.items.forEach((it, ti) => {
          if (it.title.toLowerCase().includes(q) || (it.theme || '').toLowerCase().includes(q)) {
            results.push({ kind: 'Schreiben', level: lv, title: it.title, sub: p.shortLabel, action: () => openSchrTask(lv, pi, ti) });
          }
        });
      });
    }
    if (window.DLHoerenModule) results.push(...window.DLHoerenModule.search(q, moduleApi()));
    if (window.DLLesenModule) results.push(...window.DLLesenModule.search(q, moduleApi()));
    if (window.DLPhonetikModule) results.push(...window.DLPhonetikModule.search(q, moduleApi()));
    if (window.DLShadowingModule) results.push(...window.DLShadowingModule.search(q, moduleApi()));
    if (window.DLSpieleModule) results.push(...window.DLSpieleModule.search(q, moduleApi()));
    if (window.DLRaetselModule) results.push(...window.DLRaetselModule.search(q, moduleApi()));

    if (q.length >= 2) {
      let wordHits = 0;
      outer:
      for (const lv of (canSeeC1() ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['A1', 'A2', 'B1', 'B2'])) {
        for (const t of (WORT[lv] || [])) {
          for (let wi = 0; wi < t.words.length; wi++) {
            const w = t.words[wi];
            if (w.word.toLowerCase().includes(q) || (w.def && w.def.toLowerCase().includes(q)) || (w.vi && w.vi.toLowerCase().includes(q))) {
              results.push({ kind: 'Wort', level: lv, title: fullWord(w), sub: t.title, action: () => openWortTopic(t.id, wi) });
              if (++wordHits >= 5) break outer;
            }
          }
        }
      }
    }
    return results.slice(0, 10);
  }

  const ICONS = {
    gram: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#d3d3d3\" d=\"m23.623 21.425l.995.996a1.37 1.37 0 0 0 1.94 0l3.143-3.147a1.01 1.01 0 0 0 0-1.434l-5.83-5.837a.445.445 0 0 1 0-.637c.11-.11.26-.15.399-.12c.945.16 1.95-.12 2.676-.846a3.07 3.07 0 0 0-.03-4.362l-.856-.867l-.388.13a3.05 3.05 0 0 0-3.89 3.406c.02.15-.02.289-.129.398l-.02.02a.444.444 0 0 1-.636 0L15.167 3.3a1.01 1.01 0 0 0-1.433 0l-3.113 3.117c-.08.08-.14.17-.2.259l-.208-.21l-.737.738l1.144 1.145l.02.02c.279.279.657.428 1.045.408a3.06 3.06 0 0 1 2.457 1.056a3.07 3.07 0 0 1 0 4.004a3.06 3.06 0 0 1-4.477.17a3.01 3.01 0 0 1-.885-2.351c.02-.389-.12-.767-.398-1.046a.1.1 0 0 0-.03-.04l-.975-.976l-.427.438l.189.19a1.34 1.34 0 0 0-.697.378l-3.144 3.147a1.01 1.01 0 0 0 0 1.434l5.84 5.847c.18.179.18.458 0 .637a.43.43 0 0 1-.398.12a3.06 3.06 0 0 0-2.815.995a3.07 3.07 0 0 0-.01 4.014a3.05 3.05 0 0 0 4.477.16a3.06 3.06 0 0 0 .855-2.64a.46.46 0 0 1 .13-.398l.02-.02a.444.444 0 0 1 .636 0l5.8 5.806a1.01 1.01 0 0 0 1.433 0l3.114-3.117a1.37 1.37 0 0 0 0-1.942l-.02-.02l-.886-.887l-.388.389l.11.11a3.07 3.07 0 0 1-2.328-1.056a3.07 3.07 0 0 1 0-4.004a3.06 3.06 0 0 1 4.477-.17c.517.519.815 1.186.875 1.863l-.02-.02z\"/><path fill=\"#c3ef3c\" d=\"M21.77 4.91a3.05 3.05 0 0 0-1.014 2.789c.02.15-.02.289-.13.398l-.02.02a.444.444 0 0 1-.636 0L14.153 2.3a1.007 1.007 0 0 0-1.433 0L9.608 5.417a1.373 1.373 0 0 0 0 1.943l.03.02c.268.27.646.419 1.034.399a3.05 3.05 0 0 1 2.456 1.056a3.07 3.07 0 0 1 0 4.005a3.06 3.06 0 0 1-4.475.17a3.12 3.12 0 0 1-.885-2.362c.03-.389-.12-.777-.398-1.046a1.367 1.367 0 0 0-1.94 0L2.299 12.74a1.01 1.01 0 0 0 0 1.435l5.838 5.848a.446.446 0 0 1 0 .638a.43.43 0 0 1-.398.12a3.06 3.06 0 0 0-2.814.996a3.075 3.075 0 0 0-.01 4.015a3.05 3.05 0 0 0 4.475.16a3.06 3.06 0 0 0 .855-2.64a.46.46 0 0 1 .13-.4l.02-.02a.444.444 0 0 1 .636 0l5.798 5.81a1.007 1.007 0 0 0 1.432 0l3.112-3.12a1.373 1.373 0 0 0 0-1.942l-.02-.02a1.37 1.37 0 0 0-1.034-.399a3.05 3.05 0 0 1-2.456-1.056a3.07 3.07 0 0 1 0-4.005a3.06 3.06 0 0 1 4.475-.17c.646.648.945 1.505.885 2.352c-.02.389.12.767.398 1.046a1.367 1.367 0 0 0 1.94 0l3.142-3.148a1.01 1.01 0 0 0 0-1.435l-5.828-5.838a.446.446 0 0 1 0-.638c.11-.11.259-.15.398-.12a3.05 3.05 0 0 0 2.675-.846a3.063 3.063 0 0 0-.17-4.484c-1.153-.956-2.873-.956-4.007.03\"/></g></svg>",
    wort: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#00d26a\" d=\"M18 4.5A1.5 1.5 0 0 1 19.5 3h4A1.5 1.5 0 0 1 25 4.5V5l-3.5.5L18 5z\"/><path fill=\"#ffb02e\" d=\"M2 8a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v4H2z\"/><path fill=\"#00a6ed\" d=\"M13 8.5A1.5 1.5 0 0 1 14.5 7h4A1.5 1.5 0 0 1 20 8.5V9l-3.5 1L13 9z\"/><path fill=\"#f9c23c\" d=\"M2 12a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v5H2z\"/><path fill=\"#f8312f\" d=\"M7 12.5A1.5 1.5 0 0 1 8.5 11h4a1.5 1.5 0 0 1 1.5 1.5v.5l-3.5 1L7 13z\"/><path fill=\"#fcd53f\" d=\"M2 16a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z\"/></g></svg>",
    lesen: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#b4acbc\" fill-rule=\"evenodd\" d=\"M16 8.05A3.5 3.5 0 0 1 18.5 7h8c.743 0 1.39.404 1.734 1.003c.07.121.096.26.096.4v2.294L29 25.5a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 25.5l.67-14.803V8.403c0-.14.026-.279.096-.4A2 2 0 0 1 5.5 7h8c.98 0 1.865.402 2.5 1.05\" clip-rule=\"evenodd\"/><path fill=\"#0074ba\" d=\"M17.732 30H28.5c.83 0 1.501-.678 1.501-1.505V27.44c0-.827-.67-2.441-1.501-2.441h-25C2.671 25 2 26.614 2 27.441v1.064C2 29.332 2.67 30 3.501 30h10.767a2 2 0 0 0 3.464 0\"/><path fill=\"#00a6ed\" fill-rule=\"evenodd\" d=\"M3.501 10H14v1h4v-1h10.499c.83 0 1.501.668 1.501 1.495v16c0 .827-.67 1.505-1.501 1.505H17.732a2 2 0 0 1-3.464 0H3.5c-.829 0-1.5-.668-1.5-1.495v-16.01C2 10.668 2.67 10 3.501 10M17.5 27.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\" clip-rule=\"evenodd\"/><path fill=\"#b4acbc\" d=\"M13 8H5.803a1.5 1.5 0 0 0-1.248.668L3 11v14.5A1.5 1.5 0 0 0 4.5 27h23a1.5 1.5 0 0 0 1.5-1.5V11l-1.555-2.332A1.5 1.5 0 0 0 26.197 8H19v3h-6z\"/><path fill=\"#f3eef8\" d=\"M5.5 8h8a2.5 2.5 0 0 1 2.5 2.5V27l-.447-.894A2 2 0 0 0 13.763 25H5.5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1m13 0h8a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-8.264a2 2 0 0 0-1.736 1.007V9c.456-.607 1.182-1 2-1\"/></g></svg>",
    hoeren: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#998ea4\" d=\"m5.99 29.145l-1.94-6.18c-.16-.53.07-1.11.57-1.39l2.52-1.37l2.95 9.43l-2.85.32c-.56.07-1.08-.27-1.25-.81m20.58 0l1.94-6.18c.17-.53-.06-1.11-.57-1.39l-2.52-1.37l-2.95 9.43l2.85.32c.56.07 1.08-.27 1.25-.81\"/><path fill=\"#cdc4d6\" d=\"M26.72 16.11c-.1.3.03.63.3.78c1.04.55 1.44 1.82.92 2.89l-.56 1.13c-.13.27-.4.42-.68.42c-.14 0-.29-.05-.43-.14c-.32-.21-.41-.65-.24-.99l.55-1.1c.16-.32.02-.69-.29-.86c-.91-.5-1.34-1.59-1.02-2.59c.29-.91.44-1.87.44-2.84v-.02c0-1.11-.3-2.2-.86-3.15a9.9 9.9 0 0 0-8.55-4.89c-3.65 0-6.83 1.96-8.56 4.89c-.56.95-.86 2.04-.86 3.15v.02c0 .97.15 1.93.44 2.84c.33 1.01-.1 2.09-1.02 2.59c-.31.17-.45.54-.29.86l.55 1.1c.17.34.08.77-.24.99c-.13.1-.28.14-.43.14c-.28 0-.55-.15-.68-.42l-.56-1.13c-.53-1.06-.12-2.32.92-2.88c.27-.14.4-.47.3-.78A10.81 10.81 0 0 1 8.5 5.18c2.07-2.09 4.84-3.21 7.78-3.18h.02c2.92-.03 5.65 1.07 7.72 3.11c2.08 2.04 3.22 4.78 3.22 7.69c0 1.13-.18 2.24-.52 3.31\"/><path fill=\"#cdc4d6\" d=\"m9.58 18.375l-1.93.6c-.53.17-.82.73-.66 1.26l2.93 9.37c.17.53.73.82 1.26.66l1.93-.6c.53-.17.82-.73.66-1.26l-2.93-9.37c-.16-.53-.73-.82-1.26-.66m13.4 0l1.93.6c.53.17.82.73.66 1.26l-2.93 9.37c-.17.53-.73.82-1.26.66l-1.93-.6c-.53-.17-.82-.73-.66-1.26l2.93-9.37c.17-.53.73-.82 1.26-.66\"/></g></svg>",
    schreiben: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#0074ba\" d=\"M24.485 3.272a3 3 0 1 1 4.243 4.243L10.697 25.546a.5.5 0 0 1-.607.078c-.072-.043-.143-.09-.223-.114l-2.711-.796l-.668-2.572c-.022-.086-.072-.162-.116-.24a.5.5 0 0 1 .082-.599z\"/><path fill=\"#d3d3d3\" d=\"M23.427 3.627a1 1 0 0 1 1.414 0l4.594 4.595a1 1 0 0 1 0 1.414l-4.95 4.95a1 1 0 0 1-1.414-1.414l4.243-4.243l-3.887-3.887a1 1 0 0 1 0-1.415m-9.547 9.546a.5.5 0 0 1 .708 0l4.242 4.243a.5.5 0 0 1 0 .707l-.707.707a.5.5 0 0 1-.707 0l-4.243-4.242a.5.5 0 0 1 0-.707zM6.454 22.01l3.536 3.536l-2.005 2.004a3 3 0 0 1-1.096.698l-4.087 1.486a.417.417 0 0 1-.534-.534l1.484-4.088a3 3 0 0 1 .699-1.098z\"/><path fill=\"#636363\" d=\"M6.808 26.607a1 1 0 1 1-1.415-1.415a1 1 0 0 1 1.415 1.415\"/></g></svg>",
    phonetik: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#998ea4\" d=\"M18.209 25.01h-4.39v1.24h4.39z\"/><path fill=\"#b4acbc\" d=\"M17.289 2h-2.56c-2.55 0-4.63 2.07-4.63 4.63v10.74c0 2.56 2.07 4.63 4.63 4.63h2.56c2.56 0 4.63-2.07 4.63-4.63V6.63c0-2.56-2.08-4.63-4.63-4.63m6.63 10.88a1 1 0 0 1 1 1v4.29A6.83 6.83 0 0 1 18.09 25h-.001l-4.258.01h-.002c-3.764 0-6.82-3.059-6.82-6.83v-4.29a1 1 0 1 1 2 0v4.29a4.83 4.83 0 0 0 4.819 4.83l4.258-.01h.003a4.83 4.83 0 0 0 4.83-4.83v-4.29a1 1 0 0 1 1-1M11.289 26h9.44c.93 0 1.78.51 2.21 1.32l.99 1.82c.21.39-.07.86-.51.86H8.589c-.44 0-.72-.47-.51-.86l.99-1.82c.44-.81 1.3-1.32 2.22-1.32\"/><path fill=\"#212121\" d=\"M10.099 8.12h4.76a.749.749 0 1 1 0 1.5h-4.76zm7.06 0h4.76v1.5h-4.76a.749.749 0 1 1 0-1.5m-7.06 3.19h4.76c.42 0 .75.33.75.75c0 .41-.33.75-.75.75h-4.76zm0 3.18h4.76a.749.749 0 1 1 0 1.5h-4.76zm11.82-3.18h-4.76c-.42 0-.75.33-.75.75c0 .41.33.75.75.75h4.76zm-4.76 3.18h4.76v1.5h-4.76a.749.749 0 1 1 0-1.5\"/></g></svg>",
    spiele: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#000\" d=\"m4.434 14.79l9.13-4.67L11.634 8c-7.2 0-7.2 6.79-7.2 6.79m22.696 0L18 10.12L19.93 8c7.2 0 7.2 6.79 7.2 6.79\"/><path fill=\"#604f9e\" d=\"M27.178 12.511C26.668 10.371 24.82 9 22.601 9H9.369c-2.209 0-4.067 1.371-4.577 3.511c0 0-3.638 11.655-2.609 15.208c.33 1.142 1.41 1.807 2.2 2.16a1.44 1.44 0 0 0 1.488-.207s4.632-3.966 5.002-4.246s.82-.426 1.28-.426h7.695c.46 0 .91.156 1.279.426l5.012 4.246c.42.343 1.126.367 1.489.207c.78-.342 1.859-1.018 2.199-2.16c.999-3.553-2.649-15.208-2.649-15.208\"/><path fill=\"#fcd53f\" d=\"M22.714 13.59a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#86d72f\" d=\"M22.714 18.11a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#00a6ed\" d=\"M20.454 15.85a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#f8312f\" d=\"M24.974 15.85a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#a4aeeb\" d=\"M9.674 17.04a2.15 2.15 0 1 0 0-4.3a2.15 2.15 0 0 0 0 4.3m10 5.82a2.15 2.15 0 1 0 0-4.3a2.15 2.15 0 0 0 0 4.3m-5.38-2.8h.4c.28 0 .55.19.58.47c.07.36-.21.68-.56.68h-.43a.58.58 0 0 0-.58.58v.43c0 .35-.32.63-.68.56c-.28-.05-.47-.32-.47-.6v-.4a.58.58 0 0 0-.58-.58h-.43c-.35 0-.63-.32-.56-.68c.05-.28.32-.47.6-.47h.4c.32 0 .58-.26.58-.58v-.43c0-.35.32-.63.68-.56c.28.05.47.32.47.6v.4c0 .32.26.58.58.58\"/></g></svg>",
    raetsel: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"22\" height=\"22\"><g fill=\"none\"><path fill=\"#fcd53f\" d=\"M16 2.5c-5.52 0-10 4.39-10 9.8c0 3.43 1.8 6.45 4.53 8.21c.6.38.97 1.04.97 1.75v.74h9v-.74c0-.71.37-1.37.97-1.75A9.79 9.79 0 0 0 26 12.3c0-5.41-4.48-9.8-10-9.8\"/><path fill=\"#fff4b8\" d=\"M12.2 8.2a5.5 5.5 0 0 1 4.2-2.2a1 1 0 0 1 0 2a3.5 3.5 0 0 0-2.66 1.4a1 1 0 0 1-1.54-1.2\"/><path fill=\"#ff8c00\" d=\"M14.5 14.5a1.5 1.5 0 1 1 3 0v7.5h-3z\"/><path fill=\"#b4acbc\" d=\"M11.5 22.5h9a1 1 0 0 1 1 1V25a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-1.5a1 1 0 0 1 1-1\"/><path fill=\"#7c7388\" d=\"M13 27h6v1.2A1.8 1.8 0 0 1 17.2 30h-2.4A1.8 1.8 0 0 1 13 28.2z\"/></g></svg>"
  };

  /* ── VIEW 1: SZM WORKSPACE STARTSEITE ─────────────────────────────────── */
  function renderHub() {
    const ws = totalWortStats();
    const schrCount = totalSchrTasks();
    const hs = window.DLHoerenModule ? window.DLHoerenModule.getHubStats() : { trainCount: 0, unitCount: 0, diktatCount: 0 };
    const ls = window.DLLesenModule ? window.DLLesenModule.getStats() : { total: 0, texts: 0, exams: 0 };
    const spSprCnt = window.DLSprechenModule
      ? window.DLSprechenModule.count()
      : ((window.DLPhonetikModule ? window.DLPhonetikModule.count() : 6) + (window.DLShadowingModule ? window.DLShadowingModule.count() : 15));
    const spCnt = window.DLSpieleModule ? window.DLSpieleModule.count() : 4;
    const rtCnt = window.DLRaetselModule ? window.DLRaetselModule.count() : 40;
    const hits = searchAll(st.hubQuery);

    $('app').innerHTML =
      '<div class="hub-overview">' +
        '<section class="hub-banner">' +
          '<svg class="hub-banner-svg" viewBox="0 0 260 210" fill="none" aria-hidden="true">' +
            '<g stroke="#b5d7ff" stroke-opacity="0.26" stroke-width="1.4">' +
              '<circle cx="205" cy="95" r="96"/>' +
              '<circle cx="205" cy="95" r="68"/>' +
              '<circle cx="205" cy="95" r="42"/>' +
              '<path d="M25 190 L245 10"/>' +
            '</g>' +
          '</svg>' +
          '<div>' +
            '<div class="hub-eyebrow">Gezieltes Training · A1 – B2</div>' +
            '<div class="hub-banner-top">' +
              '<h1>Was möchtest du heute trainieren?</h1>' +
              '<span class="badge">A1 – B2</span>' +
            '</div>' +
          '</div>' +
          '<div class="search-wrap">' +
            '<span class="search-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
            '<input id="hubSearch" class="search-input" type="search" value="' + esc(st.hubQuery) + '" placeholder="Thema, Grammatik, Text, Diktat oder Wort suchen …">' +
          '</div>' +
        '</section>' +

        '<div class="hub-stats-col">' +
          '<div class="stat-tile">' +
            '<span>Grammatik-Module</span>' +
            '<b>' + GRAM.length + '</b>' +
            '<small>4 Schritte · Verstehen bis Test</small>' +
          '</div>' +
          '<div class="stat-tile">' +
            '<span>Wortschatz-Einträge</span>' +
            '<b>' + ws.words.toLocaleString('de-DE') + '</b>' +
            '<small>' + ws.topics + ' Themen · Lücke &amp; Kreuzwort</small>' +
          '</div>' +
          '<button type="button" class="stat-tile is-wide" data-open-area="merkbox">' +
            '<div><span>Gespeichert · Fehler &amp; gemerkte Wörter</span><br><small>In Meine Ergebnisse wiederholen →</small></div>' +
            '<b>' + String(st.merkbox.length).padStart(2, '0') + '</b>' +
          '</button>' +
        '</div>' +
      '</div>' +

      (st.hubQuery.trim()
        ? '<div class="search-dropdown" style="margin:-8px 0 20px">' +
            (hits.length
              ? hits.map((h, i) =>
                  '<button type="button" class="topic-row" data-hit="' + i + '">' +
                    '<div class="topic-row-main"><span class="topic-name">' + esc(h.title) + '</span><span class="topic-sub">' + esc(h.sub) + '</span></div>' +
                    '<div class="topic-meta"><span class="badge">' + esc(h.kind) + ' · ' + esc(h.level) + '</span><span>→</span></div>' +
                  '</button>'
                ).join('')
              : '<div style="padding:16px 18px;font-size:13.5px;color:#526b91">Keine Treffer für „' + esc(st.hubQuery) + '“.</div>') +
          '</div>'
        : '') +

      '<div class="section-kicker"><h2>Lernbereiche</h2><span>Direkt einsteigen</span></div>' +
      '<div class="hub-grid">' +
        '<button type="button" class="hub-card" data-open-area="grammatik">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.gram + '</span><span class="hub-title">Grammatik</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Verstehen · Übungen · Echte Praxis · Schnelltest</div>' +
            '<div class="hub-foot"><span>' + (canSeeC1() ? GRAM.length : GRAM.filter(g => g.level !== 'C1').length) + ' Module</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="wortschatz">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.wort + '</span><span class="hub-title">Wortschatz</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Karten · Lückentext · Zuordnung · Kreuzworträtsel · Redemittel</div>' +
            '<div class="hub-foot"><span>' + ws.topics + ' Themen + 5 Extras</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="lesen">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.lesen + '</span><span class="hub-title">Lesen</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Split-Pane Lesetexte · Richtig/Falsch · Reihenfolge · Prüfung</div>' +
            '<div class="hub-foot"><span>' + ls.texts + ' Texte · ' + ls.exams + ' Prüfungen</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="hoeren">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.hoeren + '</span><span class="hub-title">Hören</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Hör-Training · 42 Diktate · Hörtexte · Prüfungen A2–B2</div>' +
            '<div class="hub-foot"><span>' + hs.trainCount + ' Clips · ' + hs.diktatCount + ' Diktate</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="schreiben">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.schreiben + '</span><span class="hub-title">Schreiben</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Goethe / ÖSD &amp; telc · Formulare · Ideen-Stepper · Fokus-Timer</div>' +
            '<div class="hub-foot"><span>' + schrCount + ' Aufgaben</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="sprechen">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.phonetik + '</span><span class="hub-title">Sprechen</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Phonetik &amp; Aussprache · Shadowing-Studio (Echo · Synchron · Rollen · Aufnahme)</div>' +
            '<div class="hub-foot"><span>' + spSprCnt + ' Module &amp; Lektionen</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="spiele">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.spiele + '</span><span class="hub-title">Spiele</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Wort-Paar (Solo &amp; Online-Duell) · Wort-Jagd · Wort-Schnitt · Wort-Rennen 3D</div>' +
            '<div class="hub-foot"><span>' + spCnt + ' Lernspiele</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="hub-card" data-open-area="raetsel">' +
          '<div class="hub-card-band"><span class="hub-card-lead"><span class="hub-ico">' + ICONS.raetsel + '</span><span class="hub-title">Rätsel</span></span><span class="badge">A1 – B2</span></div>' +
          '<div class="hub-card-body">' +
            '<div class="hub-sub">Kreuzwort · Wortsuche · Silben · Wort-Knacker · 4×4 Logik · Komposita</div>' +
            '<div class="hub-foot"><span>' + rtCnt + ' Rätsel &amp; Denkspiele</span><span>Öffnen →</span></div>' +
          '</div>' +
        '</button>' +
      '</div>';

    const inp = $('hubSearch');
    inp.oninput = e => {
      st.hubQuery = e.target.value;
      renderHub();
      const fresh = $('hubSearch');
      fresh.focus();
      fresh.setSelectionRange(fresh.value.length, fresh.value.length);
    };
    document.querySelectorAll('[data-hit]').forEach(b => {
      b.onclick = () => hits[Number(b.dataset.hit)].action();
    });
    document.querySelectorAll('[data-open-area]').forEach(b => {
      b.onclick = () => openAreaStart(b.dataset.openArea);
    });
  }

  /* ── INTERACTIVE ANALOG CLOCK WIDGET FOR ZEITANGABEN ──────────────────── */
  const CLOCK_PRESETS = [
    { h: 14, m: 0,  official: 'vierzehn Uhr', spoken: 'zwei Uhr', label: 'UM (punkt)' },
    { h: 14, m: 10, official: 'vierzehn Uhr zehn', spoken: 'zehn nach zwei', label: 'NACH' },
    { h: 14, m: 15, official: 'vierzehn Uhr fünfzehn', spoken: 'Viertel nach zwei', label: 'VIERTEL NACH' },
    { h: 14, m: 25, official: 'vierzehn Uhr fünfundzwanzig', spoken: 'fünf vor halb drei', label: 'VOR HALB' },
    { h: 14, m: 30, official: 'vierzehn Uhr dreißig', spoken: 'halb drei', label: 'HALB (+1 Std.!)' },
    { h: 14, m: 45, official: 'vierzehn Uhr fünfundvierzig', spoken: 'Viertel vor drei', label: 'VIERTEL VOR' }
  ];

  function renderClockWidget() {
    const p = CLOCK_PRESETS[clockPresetIdx % CLOCK_PRESETS.length];
    const minAng = p.m * 6;
    const hrAng = ((p.h % 12) + p.m / 60) * 30;
    const digital = String(p.h).padStart(2, '0') + ':' + String(p.m).padStart(2, '0');

    return (
      '<div class="clock-widget">' +
        '<svg class="clock-face" viewBox="0 0 220 220" role="img" aria-label="Uhrzeit ' + digital + '">' +
          '<circle cx="110" cy="110" r="98" fill="#ffffff" stroke="#3b6dbb" stroke-width="4"/>' +
          '<circle cx="110" cy="110" r="90" fill="none" stroke="#dce7f7" stroke-width="1"/>' +
          // 12 hour ticks
          Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 - 90) * Math.PI / 180;
            const x1 = 110 + Math.cos(a) * 78, y1 = 110 + Math.sin(a) * 78;
            const x2 = 110 + Math.cos(a) * 88, y2 = 110 + Math.sin(a) * 88;
            return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#294e91" stroke-width="' + (i % 3 === 0 ? 3 : 1.5) + '" stroke-linecap="round"/>';
          }).join('') +
          '<text x="110" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#294e91">12</text>' +
          '<text x="190" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#294e91">3</text>' +
          '<text x="110" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#294e91">6</text>' +
          '<text x="30" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#294e91">9</text>' +
          // VIERTEL NACH / VIERTEL VOR clear horizontal labels
          '<rect x="130" y="99" width="54" height="20" rx="5" fill="' + (p.m === 15 ? '#294e91' : '#e9f1ff') + '"/>' +
          '<text x="157" y="112" text-anchor="middle" font-size="7.2" font-weight="800" fill="' + (p.m === 15 ? '#fff' : '#2456a4') + '">VIERTEL NACH</text>' +
          '<rect x="36" y="99" width="54" height="20" rx="5" fill="' + (p.m === 45 ? '#294e91' : '#e9f1ff') + '"/>' +
          '<text x="63" y="112" text-anchor="middle" font-size="7.2" font-weight="800" fill="' + (p.m === 45 ? '#fff' : '#2456a4') + '">VIERTEL VOR</text>' +
          // Hour hand
          '<line x1="110" y1="110" x2="110" y2="62" stroke="#142b50" stroke-width="5.5" stroke-linecap="round" transform="rotate(' + hrAng + ' 110 110)"/>' +
          // Minute hand
          '<line x1="110" y1="110" x2="110" y2="38" stroke="#3b6dbb" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + minAng + ' 110 110)"/>' +
          '<circle cx="110" cy="110" r="5.5" fill="#294e91"/>' +
        '</svg>' +
        '<div class="clock-readout">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
            '<span class="clock-digital">' + digital + '</span>' +
            '<span class="badge badge-dark">' + esc(p.label) + '</span>' +
          '</div>' +
          '<div style="font-size:14px"><strong>Alltag:</strong> Es ist <strong style="color:#2456a4">' + esc(p.spoken) + '</strong>.</div>' +
          '<div style="font-size:13.5px;color:#526b91"><strong>Offiziell:</strong> Es ist ' + esc(p.official) + '.</div>' +
          '<div class="clock-presets">' +
            CLOCK_PRESETS.map((pr, i) =>
              '<button type="button" class="btn btn-sm' + (i === clockPresetIdx ? ' btn-primary' : ' btn-soft') + '" data-clk="' + i + '">' +
                String(pr.h).padStart(2, '0') + ':' + String(pr.m).padStart(2, '0') +
              '</button>'
            ).join('') +
            '<button type="button" class="btn btn-sm" id="btnClockSpeak">🔊</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ── VIEW 2: GRAMMATIK LIST (STARTPAGE + DIMENSIONAL CARDS) & TRAINER ── */
  const GRAM_LABS = [
    {
      id: 'adjektiv-ice',
      tile: 'ICE',
      levels: ['A2', 'B1', 'B2'],
      badge: 'A2–B2 · Interaktiv',
      title: 'Adjektivdeklination · ICE',
      sub: '„Die Endung fährt mit.“ — Interaktive Zug-Metapher für bestimmte, unbestimmte & Nullartikel.',
      src: 'assets/labs/adjektivdeklination-ice.html'
    },
    {
      id: 'zeitangaben',
      tile: '⏰',
      levels: ['A1', 'A2'],
      badge: 'A1–A2 · Interaktiv + Audio',
      title: 'Zeitangaben & Uhrzeit Interaktiv',
      sub: 'Interaktive Uhr (Viertel vor/nach, halb), Tageszeiten, Präpositionen am/um/im & Übungen.',
      src: 'assets/labs/zeitangaben.html'
    },
    {
      id: 'personalpronomen',
      tile: 'du',
      levels: ['A1', 'A2'],
      badge: 'A1–A2 · 7 Rollen-Stimmen',
      title: 'Personalpronomen (Nom. · Akk. · Dat.)',
      sub: 'du → dich → dir: Interaktive Bildgeschichte (Lukas & Mia) mit 40 deutschen Rollen-Audios & Übungen.',
      src: 'assets/labs/personalpronomen.html'
    }
  ];

  function openGramLab(id) {
    st.gramLabId = id;
    go('gram-lab');
  }

  function renderGramLab() {
    const lab = GRAM_LABS.find(x => x.id === st.gramLabId) || GRAM_LABS[0];
    $('app').innerHTML =
      '<div class="page-head is-start">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Grammatik · Interaktives Labor · ' + esc(lab.badge) + '</span>' +
          '<h1 class="page-title">' + esc(lab.title) + '</h1>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="btn btn-sm" href="' + esc(lab.src) + '" target="_blank" rel="noopener" style="border-color:transparent">↗ Im neuen Tab</a>' +
        '</div>' +
      '</div>' +
      '<div class="gram-lab-shell">' +
        '<iframe class="gram-lab-frame" src="' + esc(lab.src) + '" title="' + esc(lab.title) + '" loading="eager"></iframe>' +
      '</div>';
  }

  function renderGramList() {
    const showC1 = canSeeC1();
    const levels = showC1 ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['A1', 'A2', 'B1', 'B2'];
    const visibleGram = showC1 ? GRAM : GRAM.filter(x => x.level !== 'C1');
    const isInteraktiv = st.gramLevel === 'interaktiv';
    const isStart = !isInteraktiv && !levels.includes(st.gramLevel);
    const v1Map = window.DL_GRAMMATIK_V1_UEB || {};
    const totalV1All = visibleGram.reduce((s, m) => s + (v1Map[m.id] || []).reduce((bs, b) => bs + b.items.length, 0), 0);

    const headHtml =
      '<div class="page-head ' + ((isStart || isInteraktiv) ? 'is-start' : levelCls(st.gramLevel)) + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">' + (isInteraktiv ? 'Grammatik · Interaktive Labore · A1–B2' : 'Grammatik · Verstehen → Übungen → Praxis → Schnelltest') + '</span>' +
          '<h1 class="page-title">' + (isInteraktiv ? 'Interaktive Grammatik-Labore (4)' : (isStart ? 'Grammatik-Studio (' + visibleGram.length + ' Module)' : 'Grammatik ' + st.gramLevel.replace('-', '–'))) + '</h1>' +
        '</div>' +
        '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
          '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-glv="start">Übersicht</button>' +
          levels.map(lv => {
            const cnt = GRAM.filter(x => x.level === lv).length;
            const privCls = lv === 'C1' ? ' is-c1-private' : '';
            return '<button type="button" class="' + (st.gramLevel === lv ? 'is-active' : '') + privCls + '" data-glv="' + lv + '">' + lv.replace('-', '–') + (lv === 'C1' ? ' 🔒' : '') + ' (' + cnt + ')</button>';
          }).join('') +
          '<button type="button" class="' + (isInteraktiv ? 'is-active' : '') + '" data-glv="interaktiv">Interaktiv (4)</button>' +
        '</div>' +
      '</div>';

    const interaktivSectionHtml =
      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Interaktive Grammatik-Labore</h2><span>4 Labore · A1 – B2</span></div>' +
        '<div class="card-grid is-2col">' +
          '<button type="button" class="topic-card" id="btnGramPraefixe">' +
            '<div class="topic-card-top">' +
              '<span class="topic-tile">10</span>' +
              '<div>' +
                '<div class="topic-card-title">Trennbare Präfixe (10 Grundrichtungen)</div>' +
                '<div class="topic-card-sub">an-, ein-, auf-, ab-, zu-, aus-, mit-, vor-, nach-, um- mit Illustrationen, Raum-Diagrammen &amp; Vergleich</div>' +
              '</div>' +
            '</div>' +
            '<div class="topic-card-foot">' +
              '<span class="badge">A2–B2 · 10 Präfixe + Vergleich</span>' +
              '<span>Öffnen →</span>' +
            '</div>' +
          '</button>' +
          GRAM_LABS.map(lab =>
            '<button type="button" class="topic-card" data-glab="' + lab.id + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + lab.tile + '</span>' +
                '<div>' +
                  '<div class="topic-card-title">' + esc(lab.title) + '</div>' +
                  '<div class="topic-card-sub">' + esc(lab.sub) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot">' +
                '<span class="badge">' + esc(lab.badge) + '</span>' +
                '<span>Öffnen →</span>' +
              '</div>' +
            '</button>'
          ).join('') +
        '</div>' +
      '</section>';

    if (isInteraktiv) {
      $('app').innerHTML = headHtml +
        '<section class="start-intro" style="margin-bottom:18px">' +
          '<p class="start-intro-lead">Schwierige Grammatik-Themen <strong>interaktiv erleben statt auswendig lernen</strong>: mit Bildern, Zug-Metapher, interaktiver Uhr und echten deutschen Rollen-Stimmen.</p>' +
        '</section>' +
        interaktivSectionHtml;
      document.querySelectorAll('[data-glv]').forEach(b => {
        b.onclick = () => { st.gramLevel = b.dataset.glv; st.gramFilter = ''; save(); render(); };
      });
      const btnPf = $('btnGramPraefixe');
      if (btnPf) btnPf.onclick = () => go('gram-praefixe');
      document.querySelectorAll('[data-glab]').forEach(b => {
        b.onclick = () => openGramLab(b.dataset.glab);
      });
      return;
    }

    if (isStart) {
      const levelDescs = {
        'A1': 'Grundlagen von Anfang an: Artikel, Nominativ/Akkusativ, Negation, Verbposition, Modalverben, Pronomen & Zeitangaben.',
        'A2': 'Sicher im Alltag & Beruf: Kasus-Training (Dativ), Perfekt & Zeitformen, Verben mit Akk./Dat., Reflexivpronomen & Wechselpräpositionen.',
        'B1': 'Komplexer Satzbau für Alltag & Beruf: Nebensätze, Relativsätze, Passiv, Konjunktiv II, Adjektivdeklination & TeKaMoLo.',
        'B2': 'Präziser Ausdruck & Prüfungssprache: Indirekte Rede, zweiteilige Konnektoren, Partizipialattribute & Nominalisierung.',
        'C1': 'Akademisches & gehobenes Deutsch: Subjektive Modalverben, Funktionsverbgefüge, modales Partizip & Modalpartikeln.'
      };
      $('app').innerHTML = headHtml +
        '<section class="start-intro">' +
          '<p class="start-intro-lead">Hier lernst du deutsche Grammatik <strong>visuell und strukturiert</strong> statt durch trockenes Auswendiglernen: Jedes der <strong>' + visibleGram.length + ' Module</strong> (plus über <strong>' + totalV1All.toLocaleString('de-DE') + ' Übungsaufgaben</strong>) folgt dem 4-Schritte-Prinzip.</p>' +
          '<div class="start-steps">' +
            '<div class="start-step"><span class="start-step-num">Schritt 1 · Verstehen</span><strong>Visuelle Szenen &amp; Kernregeln</strong><span>Echte Alltagssituationen mit Bild, interaktiven Markierungen, kompakten Tabellen &amp; typischen Fehlern.</span></div>' +
            '<div class="start-step"><span class="start-step-num">Schritt 2 &amp; 3 · Üben &amp; Praxis</span><strong>Übungsblöcke &amp; Satzbau-Praxis</strong><span>Intensive Aufgabensets pro Thema plus freies Satzbilden im Alltagskontext mit Analyse-Hilfe.</span></div>' +
            '<div class="start-step"><span class="start-step-num">Schritt 4 · Schnelltest</span><strong>10 gemischte Fragen</strong><span>Ohne Hilfe prüfen — Fehler landen automatisch in deiner Merkbox zum gezielten Wiederholen.</span></div>' +
          '</div>' +
        '</section>' +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>Niveau wählen</h2><span>' + (showC1 ? 'A1 – B2 (+ C1 privat)' : 'A1 – B2') + '</span></div>' +
          '<div class="card-grid is-2col">' +
            levels.map(lv => {
              const mods = GRAM.filter(x => x.level === lv);
              const done = mods.filter(x => st.passedGram.includes(x.id)).length;
              const v1Cnt = mods.reduce((s, m) => s + (v1Map[m.id] || []).reduce((bs, b) => bs + b.items.length, 0), 0);
              const lbl = lv.replace('-', '–');
              const isPriv = lv === 'C1';
              return '<button type="button" class="level-card ' + levelCls(lv) + (isPriv ? ' is-c1-private' : '') + '" data-glv="' + lv + '">' +
                '<div class="level-card-band">' +
                  '<div class="level-card-band-left">' +
                    '<span class="level-chip">' + lbl + '</span>' +
                    '<span class="level-card-heading">Grammatik Niveau ' + lbl + '</span>' +
                  '</div>' +
                  (isPriv ? '<span class="c1-priv-tag">🔒 Privat</span>' : levelBarsHtml(lv)) +
                '</div>' +
                '<div class="level-card-body">' +
                  '<div class="level-card-sub">' + esc(levelDescs[lv]) + '</div>' +
                  '<div class="level-card-foot">' +
                    '<span class="badge tabular-nums">' + mods.length + ' Module' + (v1Cnt ? ' · ' + v1Cnt + ' Aufg.' : '') + (done ? ' · ' + done + ' ✓' : '') + '</span>' +
                    '<span>Öffnen →</span>' +
                  '</div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>' +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>Interaktive Grammatik-Labore</h2><span>4 Labore · A1 – B2</span></div>' +
          '<div class="card-grid is-2col">' +
            '<button type="button" class="topic-card" id="btnGramPraefixe">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">10</span>' +
                '<div>' +
                  '<div class="topic-card-title">Trennbare Präfixe (10 Grundrichtungen)</div>' +
                  '<div class="topic-card-sub">an-, ein-, auf-, ab-, zu-, aus-, mit-, vor-, nach-, um- mit Illustrationen, Raum-Diagrammen &amp; Vergleich</div>' +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot">' +
                '<span class="badge">A2–B2 · 10 Präfixe + Vergleich</span>' +
                '<span>Öffnen →</span>' +
              '</div>' +
            '</button>' +
            GRAM_LABS.map(lab =>
              '<button type="button" class="topic-card" data-glab="' + lab.id + '">' +
                '<div class="topic-card-top">' +
                  '<span class="topic-tile">' + lab.tile + '</span>' +
                  '<div>' +
                    '<div class="topic-card-title">' + esc(lab.title) + '</div>' +
                    '<div class="topic-card-sub">' + esc(lab.sub) + '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="topic-card-foot">' +
                  '<span class="badge">' + esc(lab.badge) + '</span>' +
                  '<span>Öffnen →</span>' +
                '</div>' +
              '</button>'
            ).join('') +
          '</div>' +
        '</section>';

      document.querySelectorAll('[data-glv]').forEach(b => {
        b.onclick = () => { st.gramLevel = b.dataset.glv; st.gramFilter = ''; save(); render(); };
      });
      const btnPf = $('btnGramPraefixe');
      if (btnPf) btnPf.onclick = () => go('gram-praefixe');
      document.querySelectorAll('[data-glab]').forEach(b => {
        b.onclick = () => openGramLab(b.dataset.glab);
      });
      return;
    }

    const allInLevel = GRAM.filter(g => g.level === st.gramLevel);
    const q = st.gramFilter.trim().toLowerCase();
    const items = q
      ? allInLevel.filter(g => g.title.toLowerCase().includes(q) || g.sub.toLowerCase().includes(q) || g.group.toLowerCase().includes(q))
      : allInLevel;
    const groups = [...new Set(items.map(g => g.group))];

    $('app').innerHTML = headHtml +

      '<div class="search-wrap">' +
        '<span class="search-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
        '<input id="gramFilterInp" class="search-input" type="search" value="' + esc(st.gramFilter) + '" placeholder="Grammatik-Thema auf Niveau ' + st.gramLevel.replace('-', '–') + ' filtern …">' +
      '</div>' +

      (groups.length
        ? groups.map(gr => {
            const rows = items.filter(x => x.group === gr);
            return '<section class="group-block">' +
              '<div class="group-block-head"><h2>' + esc(gr) + '</h2><span>' + rows.length + ' ' + (rows.length === 1 ? 'Modul' : 'Module') + '</span></div>' +
              '<div class="card-grid">' +
                rows.map((r, idx) => {
                  const passed = st.passedGram.includes(r.id);
                  return '<button type="button" class="topic-card' + (passed ? ' is-passed' : '') + '" data-gopen="' + r.id + '">' +
                    '<div class="topic-card-top">' +
                      '<span class="topic-tile">' + String(idx + 1).padStart(2, '0') + '</span>' +
                      '<div>' +
                        '<div class="topic-card-title">' + esc(r.title) + '</div>' +
                        '<div class="topic-card-sub">' + esc(r.sub) + '</div>' +
                      '</div>' +
                    '</div>' +
                    '<div class="topic-card-foot">' +
                      (passed
                        ? '<span class="badge badge-good">✓ Bestanden</span>'
                        : (function () {
                            const bl = (window.DL_GRAMMATIK_V1_UEB && window.DL_GRAMMATIK_V1_UEB[r.id]) || [];
                            const cnt = bl.reduce((s, b) => s + b.items.length, 0);
                            return '<span class="badge">' + (cnt ? (bl.length + ' Übungen · ' + cnt + ' Aufg.') : '4 Schritte') + '</span>';
                          })()) +
                      '<span>Starten →</span>' +
                    '</div>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</section>';
          }).join('')
        : '<div class="empty-box"><p style="color:#526b91;margin:0">Kein passendes Grammatik-Thema gefunden.</p></div>') +
      ((!q && ['A2', 'B1', 'B2'].includes(st.gramLevel))
        ? '<section class="group-block">' +
            '<div class="group-block-head"><h2>Visuelles Spezial-Modul</h2><span>A2 – B2</span></div>' +
            '<div class="card-grid is-2col">' +
              '<button type="button" class="topic-card" id="btnGramPraefixeLv">' +
                '<div class="topic-card-top">' +
                  '<span class="topic-tile">10</span>' +
                  '<div>' +
                    '<div class="topic-card-title">Trennbare Präfixe (10 Grundrichtungen)</div>' +
                    '<div class="topic-card-sub">an-, ein-, auf-, ab-, zu-, aus-, mit-, vor-, nach-, um- mit Illustrationen &amp; Raum-Diagrammen</div>' +
                  '</div>' +
                '</div>' +
                '<div class="topic-card-foot">' +
                  '<span class="badge">Visuell · 10 Präfixe + Vergleich</span>' +
                  '<span>Öffnen →</span>' +
                '</div>' +
              '</button>' +
            '</div>' +
          '</section>'
        : '');

    document.querySelectorAll('[data-glv]').forEach(b => {
      b.onclick = () => { st.gramLevel = b.dataset.glv; st.gramFilter = ''; save(); render(); };
    });
    const btnPfLv = $('btnGramPraefixeLv');
    if (btnPfLv) btnPfLv.onclick = () => go('gram-praefixe');
    const gf = $('gramFilterInp');
    gf.oninput = e => {
      st.gramFilter = e.target.value;
      renderGramList();
      const fresh = $('gramFilterInp');
      fresh.focus();
      fresh.setSelectionRange(fresh.value.length, fresh.value.length);
    };
    document.querySelectorAll('[data-gopen]').forEach(b => {
      b.onclick = () => openGramTopic(b.dataset.gopen);
    });
  }

  function renderGramTopic() {
    const g = GRAM.find(x => x.id === st.gramId) || GRAM[0];
    if (!g) { go('grammatik'); return; }

    const v1Blocks = (window.DL_GRAMMATIK_V1_UEB && window.DL_GRAMMATIK_V1_UEB[g.id]) || [];
    const totalV1Items = v1Blocks.reduce((s, b) => s + b.items.length, 0);
    if (!gramUebSub) gramUebSub = v1Blocks.length ? 'b0' : 'basis';
    if (!gramTestSet.length) gramTestSet = buildGramTestSet(g);

    let body = '';

    if (st.gramTab === 'verstehen') {
      const praxisCount = window.DLSatzbauPraxis ? window.DLSatzbauPraxis.countForTopic(g.id) : 0;
      if (window.DLGramDidaktik && window.DLGramDidaktik.hasTopic(g.id)) {
        body = window.DLGramDidaktik.render(g, esc, { totalUeb: totalV1Items + g.regel.length });
      } else if (window.DLGramVisual && window.DLGramVisual.hasTopic(g.id)) {
        const isSpatialVisual = g.id === 'a2-wechselpraep' || g.id === 'a2-positions-direktional';
        body = window.DLGramVisual.render(g, esc, {
          totalUeb: totalV1Items + g.regel.length,
          praxisCount
        }) +
          (isSpatialVisual && window.DLGramLab ? window.DLGramLab.render(g, esc) : '') +
          (g.id === 'a1-zeitangaben' ? renderClockWidget() : '');
      } else {
      const modes = g.verstehen.modes;
      const mIdx = Math.min(gramContrastIdx, modes.length - 1);
      const m = modes[mIdx];

      const slotTag = (sl, si, all) => {
        if (sl.role === 'verb') {
          const isEnd = si === all.length - 1 && (all.some(x => x.role === 'conj') || all.filter(x => x.role === 'verb').length >= 2);
          return isEnd ? 'Verb · Satzende' : 'Verb';
        }
        if (sl.role === 'mark') return 'Fokus';
        if (sl.role === 'conj') return 'Konjunktion';
        if (sl.t && /,\s*$/.test(sl.t) && sl.t.trim().split(/\s+/).length >= 2) return 'Hauptsatz';
        if (si === 0) return 'Position 1';
        if (si === 1) return 'Position 2';
        return si === all.length - 1 ? 'Satzende' : 'Mittelfeld';
      };
      const hasVerb = m.slots.some(s => s.role === 'verb');
      const hasMark = m.slots.some(s => s.role === 'mark');
      const hasConj = m.slots.some(s => s.role === 'conj');
      const verbSlots = m.slots.filter(s => s.role === 'verb');
      const verbIdx = m.slots.reduce((acc, s, i) => { if (s.role === 'verb') acc.push(i); return acc; }, []);
      const betweenVerbs = verbIdx.length >= 2 ? m.slots.slice(verbIdx[0], verbIdx[verbIdx.length - 1] + 1) : [];
      const crossesClause = betweenVerbs.some((s, bi) =>
        (bi < betweenVerbs.length - 1 && /,/.test(s.t || '')) ||
        (bi > 0 && bi < betweenVerbs.length - 1 && (s.role === 'conj' || /\b(und|oder|aber|denn|sondern)\b/i.test(s.t || '')))
      );
      const hasKlammer = verbSlots.length >= 2 && !crossesClause;

      const legendParts = [];
      if (hasVerb) legendParts.push('<span class="role-dot is-verb"><i></i>Verb</span>');
      if (hasMark) legendParts.push('<span class="role-dot is-mark"><i></i>' + esc(g.verstehen.legend.replace(/^[^=]+=\s*/i, '') || 'Grammatik-Fokus') + '</span>');
      if (hasConj) legendParts.push('<span class="role-dot is-conj"><i></i>Konjunktion</span>');

      const compareHtml = modes.length > 1
        ? '<div class="compare-head">Direktvergleich · Alle Muster auf einen Blick</div>' +
          '<div class="compare-grid">' +
            modes.map((md, mi) =>
              '<button type="button" class="compare-card' + (mi === mIdx ? ' is-active' : '') + '" data-gmode="' + mi + '">' +
                '<div class="compare-card-title"><span>' + esc(md.label) + '</span>' + (mi === mIdx ? '<span class="badge badge-dark">Aktiv</span>' : '') + '</div>' +
                '<div class="compare-card-sent">' +
                  md.slots.map(sl =>
                    sl.role
                      ? '<span class="mini-tok is-' + sl.role + '">' + esc(sl.t) + '</span>'
                      : esc(sl.t)
                  ).join(' ') +
                '</div>' +
                '<div class="compare-card-rule">' + esc(md.rule) + '</div>' +
              '</button>'
            ).join('') +
          '</div>'
        : '';

      body =
        '<div class="work-top">' +
          '<span class="kicker">Kernregel &amp; Struktur · ' + esc(g.level) + '</span>' +
          '<span class="badge">' + (mIdx + 1) + ' / ' + modes.length + ' Muster</span>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:12px">' +
          '<div class="pill-bar" role="tablist">' +
            modes.map((md, i) =>
              '<button type="button" class="' + (i === mIdx ? 'is-active' : '') + '" data-gmode="' + i + '">' + esc(md.label) + '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        '<div class="gvp-b1-rule-strip">' +
          '<strong>' + esc(m.label) + ':</strong> ' + esc(m.rule) +
        '</div>' +
        '<div class="verstehen-stage">' +
          '<div class="sentence-strip">' +
            m.slots.map((sl, si) => {
              const tg = slotTag(sl, si, m.slots);
              return '<span class="slot' + (sl.role ? ' is-' + sl.role : '') + '" data-slotidx="' + si + '" style="animation-delay:' + (si * 60) + 'ms">' +
                '<span class="slot-tag">' + esc(tg) + '</span>' +
                '<span class="slot-txt">' + esc(sl.t) + '</span>' +
              '</span>';
            }).join('') +
          '</div>' +
          (hasKlammer
            ? '<div class="klammer-arch">' +
                '<span>Satzklammer:</span>' +
                '<span class="kl-pill">' + esc(verbSlots[0].t) + '</span>' +
                '<span>─── Mittelfeld ───</span>' +
                '<span class="kl-pill">' + esc(verbSlots[verbSlots.length - 1].t) + '</span>' +
              '</div>'
            : '') +
          (legendParts.length ? '<div class="role-legend">' + legendParts.join('') + '</div>' : '') +
        '</div>' +
        (g.id === 'a1-zeitangaben' ? renderClockWidget() : '') +
        (window.DLGramLab ? window.DLGramLab.render(g, esc) : '') +
        compareHtml +
        '<div class="trap-box"><strong>⚠ Typische Falle:</strong> ' + esc(g.verstehen.trap.replace(/^Häufige Falle:\s*/i, '')) + '</div>' +
        '<div class="work-foot">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnSpeakEx">🔊 Satz anhören</button>' +
            '<button type="button" class="btn btn-sm" id="btnAnimSlots">▶ Satzbau animieren</button>' +
            (praxisCount ? '<button type="button" class="btn btn-soft btn-sm" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ')</button>' : '') +
          '</div>' +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + (totalV1Items + g.regel.length) + ') →</button>' +
        '</div>';
      }
    } else if (st.gramTab === 'regel') {
      const subBar = v1Blocks.length
        ? '<div class="pill-bar" style="margin-bottom:16px">' +
            v1Blocks.map((bl, bi) =>
              '<button type="button" class="' + (gramUebSub === 'b' + bi ? 'is-active' : '') + '" data-usub="b' + bi + '">' + esc(bl.title) + ' (' + bl.items.length + ')</button>'
            ).join('') +
            '<button type="button" class="' + (gramUebSub === 'basis' ? 'is-active' : '') + '" data-usub="basis">Regel-Check (' + g.regel.length + ')</button>' +
          '</div>'
        : '';

      if (gramUebSub !== 'basis' && v1Blocks.length) {
        const bi = Math.min(Number(gramUebSub.slice(1)) || 0, v1Blocks.length - 1);
        const blk = v1Blocks[bi];
        const bk = g.id + '_b' + bi;
        const graded = !!gramUebGraded[bk];
        const revealed = !!gramUebRevealed[bk];
        const showSol = graded || revealed;
        let okCnt = 0;

        const itemsHtml = blk.items.map((it, ii) => {
          const ik = bk + '_' + ii;
          if (it.kind === 'mc') {
            const picked = gramUebPick[ik];
            const isOk = picked === it.answer;
            if (graded && isOk) okCnt++;
            return '<div class="luecke-item">' +
              '<div class="luecke-prompt">' + (ii + 1) + '. ' + esc(it.prompt) + '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:7px">' +
                shuffledEntries(it.options, ik + it.prompt).map(({ opt, oi }) => {
                  let cls = 'btn btn-sm';
                  if (showSol) {
                    if (oi === it.answer) cls += ' is-good';
                    else if (graded && oi === picked && oi !== it.answer) cls += ' is-bad';
                  } else if (oi === picked) cls += ' btn-primary';
                  return '<button type="button" class="' + cls + '" data-umc="' + ik + '" data-uoi="' + oi + '" style="' +
                    (showSol && oi === it.answer ? 'background:var(--status-good-bg);border-color:var(--status-good-border);color:var(--status-good-ink)' :
                     graded && oi === picked && oi !== it.answer ? 'background:var(--status-bad-bg);border-color:var(--status-bad-border);color:var(--status-bad-ink)' : '') +
                  '">' + esc(opt) + '</button>';
                }).join('') +
              '</div>' +
              (showSol && it.explain ? '<div style="margin-top:7px;font-size:12px;color:#365077">' + esc(it.explain) + '</div>' : '') +
            '</div>';
          }
          if (Array.isArray(it.blanks) && it.blanks.length > 1) {
            const partsOk = it.blanks.map((b, bj) => normDe(gramUebFill[ik + '_b' + bj] || '') === normDe(b));
            const allOk = partsOk.every(Boolean);
            if (graded && allOk) okCnt++;
            return '<div class="luecke-item">' +
              '<div class="luecke-prompt">' + (ii + 1) + '. ' + esc(it.prompt) + '</div>' +
              '<div class="luecke-row" style="flex-wrap:wrap;gap:8px">' +
                it.blanks.map((b, bj) => {
                  const bVal = gramUebFill[ik + '_b' + bj] || '';
                  return '<input type="text" class="text-input' + (graded ? (partsOk[bj] ? ' is-good' : ' is-bad') : '') + '" style="flex:1 1 130px;max-width:210px" data-ufill="' + ik + '_b' + bj + '" value="' + esc(bVal) + '" placeholder="Lücke ' + (bj + 1) + ' …">';
                }).join('') +
                (showSol && !allOk ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">Lösung: ' + esc(it.blanks.join(' … ')) + '</span>' : '') +
              '</div>' +
              (showSol && it.explain ? '<div style="margin-top:6px;font-size:12px;color:#365077">' + esc(it.explain) + '</div>' : '') +
            '</div>';
          }
          const val = gramUebFill[ik] || '';
          const matchFill = String(it.answer).split('|').some(alt => normDe(val) === normDe(alt));
          if (graded && matchFill) okCnt++;
          return '<div class="luecke-item">' +
            '<div class="luecke-prompt">' + (ii + 1) + '. ' + esc(it.prompt) + '</div>' +
            '<div class="luecke-row">' +
              '<input type="text" class="text-input' + (graded ? (matchFill ? ' is-good' : ' is-bad') : '') + '" data-ufill="' + ik + '" value="' + esc(val) + '" placeholder="Antwort eingeben …">' +
              (showSol && !matchFill ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">Lösung: ' + esc(it.answer.split('|')[0]) + '</span>' : '') +
            '</div>' +
            (showSol && it.explain ? '<div style="margin-top:6px;font-size:12px;color:#365077">' + esc(it.explain) + '</div>' : '') +
          '</div>';
        }).join('');

        const scoreBanner = graded && !revealed
          ? '<div class="feedback ' + (okCnt >= Math.ceil(blk.items.length * 0.8) ? 'is-good' : 'is-bad') + '"><strong>Ergebnis: ' + okCnt + ' / ' + blk.items.length + ' richtig.</strong></div>'
          : graded && revealed
            ? '<div class="feedback"><strong>Selbst beantwortet: ' + okCnt + ' / ' + blk.items.length + ' richtig · Lösungen angezeigt.</strong></div>'
            : revealed
              ? '<div class="feedback"><strong>Lösungen angezeigt · noch nicht selbst beantwortet.</strong></div>'
              : '';

        body =
          '<div class="work-top">' +
            '<span class="kicker">' + esc(blk.title) + ' · ' + blk.items.length + ' Aufgaben</span>' +
            '<span class="badge">' + v1Blocks.length + (v1Blocks.length === 1 ? ' Übungsblock' : ' Übungsblöcke') + ' · ' + totalV1Items + ' Aufgaben gesamt</span>' +
          '</div>' +
          subBar +
          (blk.desc ? '<p style="margin:0 0 12px;font-size:13.5px;color:#526b91">' + esc(blk.desc) + '</p>' : '') +
          itemsHtml +
          scoreBanner +
          '<div class="work-foot">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-primary" id="btnCheckUeb">Alle prüfen</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnSolveUeb">Lösungen zeigen</button>' +
              '<button type="button" class="btn btn-sm" id="btnResetUeb">Zurücksetzen</button>' +
            '</div>' +
            (bi < v1Blocks.length - 1
              ? '<button type="button" class="btn btn-soft btn-sm" id="btnNextUebBlk">Nächste Übung →</button>'
              : '<button type="button" class="btn btn-primary btn-sm" id="btnToPraxis">Weiter: Echte Praxis →</button>') +
          '</div>';
      } else {
        const item = g.regel[gramRegelIdx];
        const picked = gramRegelPick[gramRegelIdx];
        const graded = typeof picked === 'number';
        const ok = picked === item.answer;

        body =
          '<div class="work-top">' +
            '<span class="kicker">Regel-Check · Frage ' + (gramRegelIdx + 1) + ' / ' + g.regel.length + '</span>' +
          '</div>' +
          subBar +
          '<p class="q-prompt">' + esc(item.prompt) + '</p>' +
          '<div class="opt-stack">' +
            shuffledEntries(item.options, g.id + '_r_' + gramRegelIdx + item.prompt).map(({ opt, oi: i }) => {
              let cls = 'opt-btn';
              if (graded) {
                if (i === item.answer) cls += ' is-good';
                else if (i === picked && !ok) cls += ' is-bad';
              }
              return '<button type="button" class="' + cls + '" data-rpick="' + i + '">' + esc(opt) + '</button>';
            }).join('') +
          '</div>' +
          (graded
            ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '"><strong>' + (ok ? 'Richtig! ' : 'Nicht ganz. ') + '</strong>' + esc(item.explain) + (!ok ? ' <em>(In Merkbox gespeichert.)</em>' : '') + '</div>'
            : '') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-sm" id="btnPrevR"' + (gramRegelIdx === 0 ? ' disabled' : '') + '>← Zurück</button>' +
            (gramRegelIdx < g.regel.length - 1
              ? '<button type="button" class="btn btn-primary" id="btnNextR">Nächste Frage →</button>'
              : '<button type="button" class="btn btn-primary" id="btnToPraxis">Weiter: Echte Praxis →</button>') +
          '</div>';
      }
    } else if (st.gramTab === 'praxis') {
      const hasSbp = window.DLSatzbauPraxis && window.DLSatzbauPraxis.hasTopic(g.id);
      const sbpCount = hasSbp ? window.DLSatzbauPraxis.countForTopic(g.id) : 0;
      const pSubBar = hasSbp
        ? '<div class="pill-bar" style="margin-bottom:16px">' +
            '<button type="button" class="' + (gramPraxisMode === 'satzbau' ? 'is-active' : '') + '" data-pmode="satzbau">✍ Satzbau-Praxis (' + sbpCount + ')</button>' +
            '<button type="button" class="' + (gramPraxisMode === 'kontext' ? 'is-active' : '') + '" data-pmode="kontext">Kontext-Check (' + g.praxis.length + ')</button>' +
          '</div>'
        : '';

      if (hasSbp && gramPraxisMode === 'satzbau') {
        body =
          pSubBar +
          window.DLSatzbauPraxis.render(g, esc) +
          '<div class="work-foot" style="margin-top:16px">' +
            '<button type="button" class="btn btn-soft btn-sm" data-pmode="kontext">Kontext-Check (' + g.praxis.length + ') →</button>' +
            '<button type="button" class="btn btn-primary" id="btnToTest">Zum Schnelltest →</button>' +
          '</div>';
      } else {
      const item = g.praxis[gramPraxisIdx];
      const picked = gramPraxisPick[gramPraxisIdx];
      const graded = typeof picked === 'number';
      const ok = picked === item.answer;

      body =
        pSubBar +
        '<div class="work-top">' +
          '<span class="kicker">Echte Praxis · Situation ' + (gramPraxisIdx + 1) + ' / ' + g.praxis.length + '</span>' +
          '<span class="badge">Kontext &amp; Logik</span>' +
        '</div>' +
        '<div class="context-box">' +
          '<div class="context-who">' + esc(item.who) + '</div>' +
          '<div>' + esc(item.context) + '</div>' +
        '</div>' +
        '<p class="q-prompt">' + esc(item.prompt) + '</p>' +
        '<div class="opt-stack">' +
          shuffledEntries(item.options, g.id + '_p_' + gramPraxisIdx + item.prompt).map(({ opt, oi: i }) => {
            let cls = 'opt-btn';
            if (graded) {
              if (i === item.answer) cls += ' is-good';
              else if (i === picked && !ok) cls += ' is-bad';
            }
            return '<button type="button" class="' + cls + '" data-ppick="' + i + '">' + esc(opt) + '</button>';
          }).join('') +
        '</div>' +
        (graded
          ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '"><strong>' + (ok ? 'Genau! ' : 'Achtung! ') + '</strong>' + esc(item.explain) + (!ok ? ' <em>(In Merkbox gespeichert.)</em>' : '') + '</div>'
          : '') +
        '<div class="work-foot">' +
          '<button type="button" class="btn btn-sm" id="btnPrevP"' + (gramPraxisIdx === 0 ? ' disabled' : '') + '>← Zurück</button>' +
          (gramPraxisIdx < g.praxis.length - 1
            ? '<button type="button" class="btn btn-primary" id="btnNextP">Nächste Situation →</button>'
            : '<button type="button" class="btn btn-primary" id="btnToTest">Zum Schnelltest →</button>') +
        '</div>';
      }
    } else {
      let score = 0;
      gramTestSet.forEach((q, qi) => { if (gramTestPick[qi] === q.answer) score++; });

      body =
        '<div class="work-top">' +
          '<span class="kicker">Schnelltest · ' + gramTestSet.length + ' Fragen ohne Hilfe</span>' +
          '<span class="badge">Zufällige Auswahl</span>' +
        '</div>' +
        gramTestSet.map((q, qi) => {
          const picked = gramTestPick[qi];
          return '<div class="test-item">' +
            '<p class="q-prompt" style="font-size:15.5px;margin-bottom:10px">' + (qi + 1) + '. ' + esc(q.prompt) + '</p>' +
            '<div class="opt-stack">' +
              shuffledEntries(q.options, g.id + '_t_' + qi + q.prompt).map(({ opt, oi }) => {
                let cls = 'opt-btn';
                if (gramTestGraded) {
                  if (oi === q.answer) cls += ' is-good';
                  else if (oi === picked && oi !== q.answer) cls += ' is-bad';
                } else if (oi === picked) cls += ' is-selected';
                return '<button type="button" class="' + cls + '" data-tq="' + qi + '" data-to="' + oi + '">' + esc(opt) + '</button>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
        (gramTestGraded
          ? '<div class="feedback ' + (score >= Math.ceil(gramTestSet.length * 0.8) ? 'is-good' : 'is-bad') + '" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Ergebnis: ' + score + ' / ' + gramTestSet.length + ' richtig' + (score === gramTestSet.length ? ' — sicher verstanden!' : ' — Fehler wurden in deiner Merkbox gespeichert.') + '</strong>' +
              '<button type="button" class="btn btn-sm" id="btnRetryGTest">Neue Runde mischen</button>' +
            '</div>'
          : '<div class="work-foot">' +
              '<span style="font-size:12.5px;color:#526b91">Erst alle Fragen wählen, dann auswerten.</span>' +
              '<button type="button" class="btn btn-primary" id="btnGradeGTest">Test auswerten</button>' +
            '</div>');
    }

    $('app').innerHTML =
      '<div class="page-head ' + levelCls(g.level) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Grammatik · ' + esc(g.level.replace('-', '–')) + ' · ' + esc(g.group) + '</span><h1 class="page-title">' + esc(g.title) + '</h1></div>' +
        '<span class="badge">' + esc(g.sub) + '</span>' +
      '</div>' +
      '<div class="mode-tabs" role="tablist">' +
        '<button type="button" class="mode-tab' + (st.gramTab === 'verstehen' ? ' is-active' : '') + '" data-gtab="verstehen">1 · Verstehen</button>' +
        '<button type="button" class="mode-tab' + (st.gramTab === 'regel' ? ' is-active' : '') + '" data-gtab="regel">2 · Übungen (' + (totalV1Items + g.regel.length) + ')</button>' +
        '<button type="button" class="mode-tab' + (st.gramTab === 'praxis' ? ' is-active' : '') + '" data-gtab="praxis">3 · Praxis' + (window.DLSatzbauPraxis && window.DLSatzbauPraxis.hasTopic(g.id) ? ' (' + (window.DLSatzbauPraxis.countForTopic(g.id) + g.praxis.length) + ')' : '') + '</button>' +
        '<button type="button" class="mode-tab' + (st.gramTab === 'test' ? ' is-active' : '') + '" data-gtab="test">4 · Schnelltest (' + gramTestSet.length + ')</button>' +
      '</div>' +
      '<section class="work-card">' + body + '</section>';

    document.querySelectorAll('[data-gtab]').forEach(b => {
      b.onclick = () => { st.gramTab = b.dataset.gtab; save(); render(); };
    });

    if (st.gramTab === 'verstehen') {
      if (slotAnimInt) { clearInterval(slotAnimInt); slotAnimInt = null; }
      if (window.DLGramDidaktik && window.DLGramDidaktik.hasTopic(g.id)) {
        window.DLGramDidaktik.bind($('app'), render, () => {
          st.gramTab = 'regel';
          save();
          render();
        });
      } else if (window.DLGramVisual && window.DLGramVisual.hasTopic(g.id)) {
        window.DLGramVisual.wire($('app'), g, render, speakDe, () => {
          st.gramTab = 'praxis';
          gramPraxisMode = 'satzbau';
          save();
          render();
        });
        if ((g.id === 'a2-wechselpraep' || g.id === 'a2-positions-direktional') && window.DLGramLab) window.DLGramLab.bind($('app'), render, speakDe);
        const btnTR = $('btnToRegel');
        if (btnTR) btnTR.onclick = () => { st.gramTab = 'regel'; save(); render(); };
        document.querySelectorAll('[data-clk]').forEach(b => {
          b.onclick = () => { clockPresetIdx = Number(b.dataset.clk); render(); };
        });
        const clkSpkV = $('btnClockSpeak');
        if (clkSpkV) {
          clkSpkV.onclick = () => {
            const pr = CLOCK_PRESETS[clockPresetIdx % CLOCK_PRESETS.length];
            speakDe('Es ist ' + pr.spoken + '. Offiziell: Es ist ' + pr.official + '.');
          };
        }
      } else {
      const runSlotSpotlight = () => {
        if (slotAnimInt) { clearInterval(slotAnimInt); slotAnimInt = null; }
        const els = Array.from(document.querySelectorAll('[data-slotidx]'));
        if (!els.length) return;
        let cur = 0;
        const step = () => {
          els.forEach((el, idx) => el.classList.toggle('is-spot', idx === cur));
          cur++;
          if (cur > els.length) {
            clearInterval(slotAnimInt);
            slotAnimInt = null;
            els.forEach(el => el.classList.remove('is-spot'));
          }
        };
        step();
        slotAnimInt = setInterval(step, 520);
      };
      document.querySelectorAll('[data-gmode]').forEach(b => {
        b.onclick = () => { gramContrastIdx = Number(b.dataset.gmode); render(); };
      });
      document.querySelectorAll('[data-clk]').forEach(b => {
        b.onclick = () => { clockPresetIdx = Number(b.dataset.clk); render(); };
      });
      const clkSpk = $('btnClockSpeak');
      if (clkSpk) {
        clkSpk.onclick = () => {
          const pr = CLOCK_PRESETS[clockPresetIdx % CLOCK_PRESETS.length];
          speakDe('Es ist ' + pr.spoken + '. Offiziell: Es ist ' + pr.official + '.');
        };
      }
      const animBtn = $('btnAnimSlots');
      if (animBtn) animBtn.onclick = runSlotSpotlight;
      if (window.DLGramLab) window.DLGramLab.bind($('app'), render, speakDe);
      $('btnSpeakEx').onclick = () => {
        const m = g.verstehen.modes[Math.min(gramContrastIdx, g.verstehen.modes.length - 1)];
        runSlotSpotlight();
        speakDe(m.slots.map(s => s.t).join(' '));
      };
      const btnPraxis = $('btnToSatzbauPraxis');
      if (btnPraxis) {
        btnPraxis.onclick = () => {
          st.gramTab = 'praxis';
          gramPraxisMode = 'satzbau';
          save();
          render();
        };
      }
      $('btnToRegel').onclick = () => { st.gramTab = 'regel'; save(); render(); };
      }
    } else if (st.gramTab === 'regel') {
      document.querySelectorAll('[data-usub]').forEach(b => {
        b.onclick = () => { gramUebSub = b.dataset.usub; render(); };
      });
      if (gramUebSub !== 'basis' && v1Blocks.length) {
        const bi = Math.min(Number(gramUebSub.slice(1)) || 0, v1Blocks.length - 1);
        const blk = v1Blocks[bi];
        const bk = g.id + '_b' + bi;

        document.querySelectorAll('[data-umc]').forEach(b => {
          b.onclick = () => {
            if (gramUebGraded[bk]) return;
            gramUebPick[b.dataset.umc] = Number(b.dataset.uoi);
            render();
          };
        });
        document.querySelectorAll('[data-ufill]').forEach(inp => {
          inp.oninput = () => { gramUebFill[inp.dataset.ufill] = inp.value; };
        });
        const chk = $('btnCheckUeb');
        if (chk) {
          chk.onclick = () => {
            gramUebGraded[bk] = true;
            let okCnt = 0;
            blk.items.forEach((it, ii) => {
              const ik = bk + '_' + ii;
              let isOk = false;
              let solText = '';
              if (it.kind === 'mc') {
                isOk = gramUebPick[ik] === it.answer;
                solText = it.options[it.answer] || '';
              } else if (Array.isArray(it.blanks) && it.blanks.length > 1) {
                isOk = it.blanks.every((b, bj) => normDe(gramUebFill[ik + '_b' + bj] || '') === normDe(b));
                solText = it.blanks.join(' … ');
              } else {
                const val = gramUebFill[ik] || '';
                isOk = String(it.answer).split('|').some(alt => normDe(val) === normDe(alt));
                solText = String(it.answer).split('|')[0];
              }
              if (isOk) okCnt++;
              else {
                addMerk({
                  id: 'gram-' + ik,
                  level: g.level,
                  source: 'Grammatik · ' + g.title + ' (' + blk.title + ')',
                  front: it.prompt,
                  back: 'Lösung: ' + solText,
                  note: it.explain || g.verstehen.trap
                });
              }
            });
            track({ area: 'grammatik', level: g.level, action: 'check', itemId: bk, title: g.title + ' · ' + blk.title, score: okCnt, total: blk.items.length });
            render();
          };
        }
        const slv = $('btnSolveUeb');
        if (slv) {
          slv.onclick = () => {
            gramUebRevealed[bk] = true;
            render();
          };
        }
        const rst = $('btnResetUeb');
        if (rst) {
          rst.onclick = () => {
            blk.items.forEach((it, ii) => {
              const ik = bk + '_' + ii;
              delete gramUebPick[ik];
              delete gramUebFill[ik];
              if (Array.isArray(it.blanks)) it.blanks.forEach((_, bj) => delete gramUebFill[ik + '_b' + bj]);
            });
            delete gramUebGraded[bk];
            delete gramUebRevealed[bk];
            render();
          };
        }
        const nxt = $('btnNextUebBlk');
        if (nxt) nxt.onclick = () => { gramUebSub = 'b' + (bi + 1); render(); };
      } else {
        document.querySelectorAll('[data-rpick]').forEach(b => {
          b.onclick = () => {
            const idx = Number(b.dataset.rpick);
            const item = g.regel[gramRegelIdx];
            gramRegelPick[gramRegelIdx] = idx;
            if (idx !== item.answer) {
              addMerk({ id: g.id + '-r-' + gramRegelIdx, level: g.level, source: 'Grammatik · ' + g.title, front: item.prompt, back: 'Lösung: ' + item.options[item.answer], note: item.explain });
            }
            render();
          };
        });
        const pr = $('btnPrevR'); if (pr) pr.onclick = () => { if (gramRegelIdx > 0) { gramRegelIdx--; render(); } };
        const nr = $('btnNextR'); if (nr) nr.onclick = () => { gramRegelIdx++; render(); };
      }
      const tp = $('btnToPraxis'); if (tp) tp.onclick = () => { st.gramTab = 'praxis'; save(); render(); };
    } else if (st.gramTab === 'praxis') {
      document.querySelectorAll('[data-pmode]').forEach(b => {
        b.onclick = () => { gramPraxisMode = b.dataset.pmode; render(); };
      });
      const hasSbp = window.DLSatzbauPraxis && window.DLSatzbauPraxis.hasTopic(g.id);
      if (hasSbp && gramPraxisMode === 'satzbau') {
        window.DLSatzbauPraxis.wire($('app'), g, render);
      } else {
      document.querySelectorAll('[data-ppick]').forEach(b => {
        b.onclick = () => {
          const idx = Number(b.dataset.ppick);
          const item = g.praxis[gramPraxisIdx];
          gramPraxisPick[gramPraxisIdx] = idx;
          if (idx !== item.answer) {
            addMerk({ id: g.id + '-p-' + gramPraxisIdx, level: g.level, source: 'Grammatik Praxis · ' + g.title, front: item.context, back: item.options[item.answer], note: item.explain });
          }
          render();
        };
      });
      const pp = $('btnPrevP'); if (pp) pp.onclick = () => { if (gramPraxisIdx > 0) { gramPraxisIdx--; render(); } };
      const np = $('btnNextP'); if (np) np.onclick = () => { gramPraxisIdx++; render(); };
      }
      const tt = $('btnToTest'); if (tt) tt.onclick = () => { st.gramTab = 'test'; save(); render(); };
    } else {
      document.querySelectorAll('[data-tq]').forEach(b => {
        b.onclick = () => { if (!gramTestGraded) { gramTestPick[Number(b.dataset.tq)] = Number(b.dataset.to); render(); } };
      });
      const gt = $('btnGradeGTest');
      if (gt) {
        gt.onclick = () => {
          gramTestGraded = true;
          let score = 0;
          gramTestSet.forEach((q, qi) => {
            if (gramTestPick[qi] === q.answer) score++;
            else addMerk({ id: g.id + '-t-' + qi + '-' + q.prompt.slice(0, 18), level: g.level, source: 'Schnelltest · ' + g.title, front: q.prompt, back: 'Lösung: ' + q.options[q.answer], note: g.verstehen.trap });
          });
          if (score >= Math.ceil(gramTestSet.length * 0.8) && !st.passedGram.includes(g.id)) { st.passedGram.push(g.id); save(); }
          track({ area: 'grammatik', level: g.level, action: 'test', itemId: g.id, title: g.title + ' (Schnelltest)', score, total: gramTestSet.length });
          render();
        };
      }
      const rt = $('btnRetryGTest');
      if (rt) rt.onclick = () => { gramTestSet = buildGramTestSet(g); gramTestPick = {}; gramTestGraded = false; render(); };
    }
  }

  /* ── VIEW 3: WORTSCHATZ LIST (STARTPAGE + 57 THEMEN + 4 SPEZIAL) ────── */
  function renderWortList() {
    const showC1 = canSeeC1();
    const levels = showC1 ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['A1', 'A2', 'B1', 'B2'];
    const isStart = !levels.includes(st.wortLevel);
    const ws = totalWortStats();

    const headHtml =
      '<div class="page-head ' + (isStart ? 'is-start' : levelCls(st.wortLevel)) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Wortschatz · Karten · Lückentext · Zuordnung · Kreuzwort</span><h1 class="page-title">' + (isStart ? 'Wortschatz-Studio (' + ws.words.toLocaleString('de-DE') + ' Wörter)' : 'Wortschatz ' + st.wortLevel + ' (' + (WORT[st.wortLevel] || []).reduce((s, t) => s + t.words.length, 0).toLocaleString('de-DE') + ' Wörter)') + '</h1></div>' +
        '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
          '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-wlv="start">Übersicht</button>' +
          levels.map(lv => '<button type="button" class="' + (st.wortLevel === lv ? 'is-active' : '') + (lv === 'C1' ? ' is-c1-private' : '') + '" data-wlv="' + lv + '">' + lv + (lv === 'C1' ? ' 🔒' : '') + '</button>').join('') +
        '</div>' +
      '</div>';

    if (isStart) {
      const lvSub = {
        A1: 'Alltag, Familie, Beruf, Essen, Einkaufen & Orientierung — Basiswortschatz mit Artikel & Beispiel.',
        A2: 'Reisen, Gesundheit, Wohnung, Medien & Feste + kapitelübergreifendes A2-Testtraining.',
        B1: 'Ausbildung, Umwelt, Unternehmen, Politik & Gesellschaft + Einstieg in die Wortschatz-Leiter.',
        B2: 'Argumentation, Fachsprache, Studium & Karriere + Redemittel & Umgangssprache vs. Gehoben.',
        C1: 'Akademischer & gehobener Wortschatz, präzise Nuancen, Diskussionen & Stil-Steigerung.'
      };
      $('app').innerHTML = headHtml +
        '<section class="start-intro">' +
          '<p class="start-intro-lead">Wörter lernt man am besten im <strong>Kontext</strong> statt aus isolierten Vokabellisten. Jedes der <strong>' + ws.topics + ' Themen</strong> bietet 6 abwechslungsreiche Trainingsphasen — von der Wortkarte bis zum Kreuzworträtsel.</p>' +
          '<div class="start-steps">' +
            '<div class="start-step"><span class="start-step-num">1 · Karten &amp; Verstehen</span><strong>Bedeutung zuerst auf Deutsch</strong><span>Mit Aussprache, Artikel-Training und einblendbarer Übersetzung nur bei Bedarf.</span></div>' +
            '<div class="start-step"><span class="start-step-num">2 · Lücke · Zuordnung · Kreuzwort</span><strong>Aktiv anwenden</strong><span>Echte Lückentexte, Wortpaare und automatisch verknüpfte Kreuzworträtsel zu jedem Thema.</span></div>' +
            '<div class="start-step"><span class="start-step-num">3 · Schnelltest &amp; Spezial</span><strong>Nachhaltig sichern</strong><span>Fehler landen in deiner Merkbox; ab A2 warten gezielte Spezial-Module pro Niveau.</span></div>' +
          '</div>' +
        '</section>' +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>Niveau wählen</h2><span>' + (showC1 ? 'A1 – B2 (+ C1 privat)' : 'A1 – B2') + '</span></div>' +
          '<div class="card-grid">' +
            levels.map(lv => {
              const list = WORT[lv] || [];
              const wCnt = list.reduce((s, t) => s + t.words.length, 0);
              const done = list.filter(t => st.passedWort.includes(t.id)).length;
              const isPriv = lv === 'C1';
              return '<button type="button" class="level-card ' + levelCls(lv) + (isPriv ? ' is-c1-private' : '') + '" data-wlv="' + lv + '">' +
                '<div class="level-card-band">' +
                  '<div class="level-card-band-left">' +
                    '<span class="level-chip">' + lv + '</span>' +
                    '<span class="level-card-heading">Wortschatz ' + lv + '</span>' +
                  '</div>' +
                  (isPriv ? '<span class="c1-priv-tag">🔒 Privat</span>' : levelBarsHtml(lv)) +
                '</div>' +
                '<div class="level-card-body">' +
                  '<div class="level-card-sub">' + esc(lvSub[lv]) + '</div>' +
                  '<div class="level-card-foot">' +
                    '<span class="badge tabular-nums">' + list.length + ' Themen · ' + wCnt.toLocaleString('de-DE') + ' Wörter' + (done ? ' · ' + done + ' ✓' : '') + '</span>' +
                    '<span>Öffnen →</span>' +
                  '</div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>';

      document.querySelectorAll('[data-wlv]').forEach(b => {
        b.onclick = () => { st.wortLevel = b.dataset.wlv; st.wortFilter = ''; save(); render(); };
      });
      return;
    }

    const allTopics = WORT[st.wortLevel] || [];
    const q = st.wortFilter.trim().toLowerCase();
    const shown = q ? allTopics.filter(t => t.title.toLowerCase().includes(q)) : allTopics;

    const extras = [
      { view: 'wort-a2test', levels: ['A2'], badge: 'A2 · 7 Bereiche', title: 'Testtraining Wortschatz A2', sub: 'Kapitelübergreifende Lückentext-Prüfung (Familie, Wohnen, Arbeit, Alltag)' },
      { view: 'gram-praefixe', levels: ['A2', 'B1'], badge: 'A2–B1 · 10 Präfixe', title: 'Trennbare Präfixe (visuell)', sub: 'an-, ein-, auf-, ab-, zu-, aus-, mit-, vor-, nach-, um- mit Raum-Diagrammen' },
      { view: 'wort-redemittel', levels: ['B2', 'C1'], badge: 'B2–C1 · 64 Sätze', title: 'Redemittel für Diskussionen', sub: 'Meinung äußern, zustimmen, widersprechen, begründen' },
      { view: 'wort-umgang', levels: ['B2', 'C1'], badge: 'B2–C1 · 64 Paare', title: 'Umgangssprache vs. Gehoben', sub: 'Alltagssprache direkt neben Beruf & Prüfungssprache' },
      { view: 'wort-leiter', levels: ['B1', 'B2', 'C1'], badge: 'B1→B2→C1 · 129 Stufen', title: 'Wortschatz-Leiter', sub: 'Ausdruck systematisch von B1 über B2 bis C1 steigern' },
      { view: 'wort-redewendungen', levels: ['B1', 'B2', 'C1'], badge: (canSeeC1() ? 'B1–C1' : 'B1–B2') + ' · ' + (canSeeC1() ? (window.DL_REDEWENDUNGEN || []).length : (window.DL_REDEWENDUNGEN || []).filter(it => it.level !== 'C1').length) + ' Ausdrücke', title: 'Redewendungen & Ausdrücke', sub: '9 Themen mit De–De-Lernkarten, Beispielen & Quiz' }
    ];
    const shownExtras = extras.filter(ex => ex.levels.includes(st.wortLevel));

    $('app').innerHTML = headHtml +

      '<div class="search-wrap">' +
        '<span class="search-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
        '<input id="wortFilterInp" class="search-input" type="search" value="' + esc(st.wortFilter) + '" placeholder="' + allTopics.length + ' Themen auf Niveau ' + st.wortLevel + ' filtern …">' +
      '</div>' +

      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Themen · Niveau ' + st.wortLevel + '</h2><span>' + shown.length + ' Themen</span></div>' +
        (shown.length
          ? '<div class="card-grid">' +
              shown.map((t, idx) => {
                const passed = st.passedWort.includes(t.id);
                const exInfo = window.DL_WORTSCHATZ_EX && window.DL_WORTSCHATZ_EX.byTopic[t.id];
                const hasEx = exInfo && (exInfo.luecken.length || exInfo.clozeLessons.length);
                return '<button type="button" class="topic-card' + (passed ? ' is-passed' : '') + '" data-wopen="' + t.id + '">' +
                  '<div class="topic-card-top">' +
                    '<span class="topic-tile">' + String(idx + 1).padStart(2, '0') + '</span>' +
                    '<div>' +
                      '<div class="topic-card-title">' + esc(t.title) + '</div>' +
                      '<div class="topic-card-sub">' + t.words.length + ' Wörter' + (hasEx ? ' · Lückentext &amp; Kreuzwort' : ' · Karten &amp; Kreuzwort') + '</div>' +
                    '</div>' +
                  '</div>' +
                  '<div class="topic-card-foot">' +
                    (passed ? '<span class="badge badge-good">✓ Bestanden</span>' : '<span class="badge">' + t.words.length + ' Wörter</span>') +
                    '<span>Üben →</span>' +
                  '</div>' +
                '</button>';
              }).join('') +
            '</div>'
          : '<div class="empty-box"><p style="margin:0;color:#526b91">Kein passendes Thema auf Niveau ' + st.wortLevel + '.</p></div>') +
      '</section>' +

      (shownExtras.length
        ? '<section class="group-block">' +
            '<div class="group-block-head"><h2>Spezial-Module · Niveau ' + st.wortLevel + '</h2><span>' + shownExtras.length + (shownExtras.length === 1 ? ' Modul' : ' Module') + '</span></div>' +
            '<div class="card-grid is-2col">' +
              shownExtras.map((ex, i) =>
                '<button type="button" class="topic-card" data-wextra="' + ex.view + '">' +
                  '<div class="topic-card-top">' +
                    '<span class="topic-tile">S' + (i + 1) + '</span>' +
                    '<div>' +
                      '<div class="topic-card-title">' + esc(ex.title) + '</div>' +
                      '<div class="topic-card-sub">' + esc(ex.sub) + '</div>' +
                    '</div>' +
                  '</div>' +
                  '<div class="topic-card-foot"><span class="badge">' + esc(ex.badge) + '</span><span>Öffnen →</span></div>' +
                '</button>'
              ).join('') +
            '</div>' +
          '</section>'
        : '');

    document.querySelectorAll('[data-wlv]').forEach(b => {
      b.onclick = () => { st.wortLevel = b.dataset.wlv; st.wortFilter = ''; save(); render(); };
    });
    const wf = $('wortFilterInp');
    wf.oninput = e => {
      st.wortFilter = e.target.value;
      renderWortList();
      const fresh = $('wortFilterInp');
      fresh.focus();
      fresh.setSelectionRange(fresh.value.length, fresh.value.length);
    };
    document.querySelectorAll('[data-wopen]').forEach(b => {
      b.onclick = () => openWortTopic(b.dataset.wopen);
    });
    document.querySelectorAll('[data-wextra]').forEach(b => {
      b.onclick = () => go(b.dataset.wextra);
    });
  }

  function renderWortTopic() {
    const t = findWortTopic(st.wortId);
    if (!t) { go('wortschatz'); return; }
    const api = moduleApi();
    let body = '';

    if (st.wortTab === 'cards') {
      if (st.wortMode === 'focus') {
        const idx = Math.max(0, Math.min(st.wortCardIdx, t.words.length - 1));
        const w = t.words[idx];
        const mId = t.id + '-w-' + idx;
        const pinned = isInMerk(mId);

        body =
          '<div class="work-top">' +
            '<span class="kicker tabular-nums">Karte ' + (idx + 1) + ' / ' + t.words.length + '</span>' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnToList">Listenansicht</button>' +
          '</div>' +
          '<div class="fc-deck">' +
            '<button type="button" class="fc-nav-rail" id="btnPrevW" aria-label="Vorherige Karte"' + (idx === 0 ? ' disabled' : '') + '>' +
              '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
            '</button>' +
            '<article class="fc-card">' +
              '<div class="fc-card-top">' +
                '<span class="fc-meta-plain tabular-nums">' + esc(t.level) + ' · ' + (idx + 1) + ' / ' + t.words.length + '</span>' +
                '<div class="fc-card-tools">' +
                  '<button type="button" class="fc-icon-btn" id="btnSpeakW" aria-label="Anhören" title="Anhören">🔊</button>' +
                  '<button type="button" class="fc-icon-btn' + (pinned ? ' is-pinned' : '') + '" id="btnPinW">' + (pinned ? '★ Gemerkt' : '☆ Merken') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="fc-card-body">' +
                (w.art ? '<div class="fc-art">' + esc(w.art) + '</div>' : '') +
                '<h2 class="fc-term">' + esc(w.word) + '</h2>' +
                (w.def ? '<p class="fc-def-plain">' + esc(w.def) + '</p>' : '') +
                (w.vn && wortVnOpen ? '<div class="fc-vn-plain"><div class="fc-vn-main">' + esc(w.vn) + '</div></div>' : '') +
              '</div>' +
              '<div class="fc-card-foot">' +
                (w.vn ? '<button type="button" class="fc-link-btn" id="btnToggleVn">' + (wortVnOpen ? 'Bedeutung ausblenden' : 'Bedeutung einblenden') + '</button>' : '<span></span>') +
                (idx === t.words.length - 1 ? '<button type="button" class="btn btn-primary btn-sm" id="btnToWDrill">Weiter: Verstehen →</button>' : '<span></span>') +
              '</div>' +
            '</article>' +
            '<button type="button" class="fc-nav-rail" id="btnNextW" aria-label="Nächste Karte"' + (idx >= t.words.length - 1 ? ' disabled' : '') + '>' +
              '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
            '</button>' +
          '</div>';
      } else {
        const q = st.wortListFilter.trim().toLowerCase();
        const filtered = t.words.map((w, i) => ({ w, i })).filter(({ w }) =>
          !q || fullWord(w).toLowerCase().includes(q) || (w.def || '').toLowerCase().includes(q)
        );
        body =
          '<div class="work-top">' +
            '<span class="kicker">Liste · ' + filtered.length + ' / ' + t.words.length + ' Wörter</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnListVn">' + (wortListShowVn ? 'Bedeutungen ausblenden' : 'Bedeutungen einblenden') + '</button>' +
              '<button type="button" class="btn btn-sm" id="btnToFocus">Einzelkarte</button>' +
            '</div>' +
          '</div>' +
          '<input id="wListSearch" class="text-input" style="margin-bottom:12px" type="search" value="' + esc(st.wortListFilter) + '" placeholder="Wort in diesem Thema suchen …">' +
          filtered.map(({ w, i }) => {
            const mId = t.id + '-w-' + i;
            const pinned = isInMerk(mId);
            return '<div class="vocab-list-row">' +
              '<div style="min-width:0">' +
                '<div style="font-weight:700;font-size:15px">' + esc(fullWord(w)) + '</div>' +
                (w.def ? '<div style="font-size:12.5px;color:#526b91;margin-top:2px">' + esc(w.def) + '</div>' : '') +
                (wortListShowVn && w.vn ? '<div style="font-size:12.5px;color:#244e91;font-weight:700;margin-top:3px">' + esc(w.vn) + '</div>' : '') +
              '</div>' +
              '<div style="display:flex;gap:6px;flex:none">' +
                '<button type="button" class="btn btn-soft btn-sm" data-wspeak="' + i + '" aria-label="Anhören">🔊</button>' +
                '<button type="button" class="btn btn-sm' + (pinned ? ' is-pinned' : '') + '" data-wpin="' + i + '" aria-label="Merken">' + (pinned ? '★' : '☆') + '</button>' +
              '</div>' +
            '</div>';
          }).join('');
      }
    } else if (st.wortTab === 'drill') {
      if (!wortDrillSet.length) wortDrillSet = buildWortQuestions(t, 8);
      const q = wortDrillSet[wortDrillIdx];
      const picked = wortDrillPick[wortDrillIdx];
      const graded = typeof picked === 'number';
      const ok = picked === q.answer;
      body =
        '<div class="work-top"><span class="kicker">Verstehen-Training · Frage ' + (wortDrillIdx + 1) + ' / ' + wortDrillSet.length + '</span><span class="badge">' + (q.isDeDef ? 'Erklärung → Wort' : 'Bedeutung → Wort') + '</span></div>' +
        '<div class="context-box"><div class="context-who">Welches Wort passt zu dieser Erklärung?</div><div>' + esc(q.prompt) + '</div></div>' +
        '<div class="opt-stack">' +
          q.options.map((opt, i) => {
            let cls = 'opt-btn';
            if (graded) { if (i === q.answer) cls += ' is-good'; else if (i === picked && !ok) cls += ' is-bad'; }
            return '<button type="button" class="' + cls + '" data-wdpick="' + i + '">' + esc(opt) + '</button>';
          }).join('') +
        '</div>' +
        (graded ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '"><strong>' + (ok ? 'Richtig!' : 'Nicht ganz.') + '</strong> ' + esc(q.options[q.answer]) + (q.target.vn ? ' (' + esc(q.target.vn) + ')' : '') + (!ok ? ' <em>— in Merkbox gespeichert.</em>' : '') + '</div>' : '') +
        '<div class="work-foot"><button type="button" class="btn btn-sm" id="btnNewWDrill">Neue Runde</button>' +
          (wortDrillIdx < wortDrillSet.length - 1 ? '<button type="button" class="btn btn-primary" id="btnNextWD">Nächste Frage →</button>' : '<button type="button" class="btn btn-primary" id="btnToWLuecke">Weiter: Lückentext →</button>') +
        '</div>';
    } else if (st.wortTab === 'luecke' && window.DLWortExtra) {
      body = window.DLWortExtra.renderLueckentext(t, api);
    } else if (st.wortTab === 'match' && window.DLWortExtra) {
      body = window.DLWortExtra.renderZuordnung(t, api);
    } else if (st.wortTab === 'kreuzwort' && window.DLWortExtra) {
      body = window.DLWortExtra.renderKreuzwort(t, api);
    } else {
      if (!wortTestSet.length) wortTestSet = buildWortQuestions(t, 5);
      let score = 0;
      wortTestSet.forEach((q, qi) => { if (wortTestPick[qi] === q.answer) score++; });
      body =
        '<div class="work-top"><span class="kicker">Schnelltest · ' + wortTestSet.length + ' zufällige Wörter</span><span class="badge">Ohne Hilfe</span></div>' +
        wortTestSet.map((q, qi) => {
          const picked = wortTestPick[qi];
          return '<div class="test-item">' +
            '<p class="q-prompt" style="font-size:15.5px;margin-bottom:10px">' + (qi + 1) + '. ' + esc(q.prompt) + '</p>' +
            '<div class="opt-stack">' +
              shuffledEntries(q.options, t.id + '_wt_' + qi + q.prompt).map(({ opt, oi }) => {
                let cls = 'opt-btn';
                if (wortTestGraded) { if (oi === q.answer) cls += ' is-good'; else if (oi === picked && oi !== q.answer) cls += ' is-bad'; }
                else if (oi === picked) cls += ' is-selected';
                return '<button type="button" class="' + cls + '" data-wtq="' + qi + '" data-wto="' + oi + '">' + esc(opt) + '</button>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
        (wortTestGraded
          ? '<div class="feedback ' + (score >= Math.ceil(wortTestSet.length * 0.8) ? 'is-good' : 'is-bad') + '" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Ergebnis: ' + score + ' / ' + wortTestSet.length + ' richtig' + (score === wortTestSet.length ? ' — sitzt perfekt!' : ' — Fehler sind in deiner Merkbox.') + '</strong>' +
              '<button type="button" class="btn btn-sm" id="btnRetryWTest">Neue 5 Wörter</button></div>'
          : '<div class="work-foot"><span style="font-size:12.5px;color:#526b91">Alle 5 Fragen wählen, dann auswerten.</span><button type="button" class="btn btn-primary" id="btnGradeWTest">Test auswerten</button></div>');
    }

    $('app').innerHTML =
      '<div class="page-head ' + levelCls(t.level) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Wortschatz · Niveau ' + esc(t.level) + '</span><h1 class="page-title">' + esc(t.title) + '</h1></div>' +
        '<span class="badge tabular-nums">' + t.words.length + ' Wörter</span>' +
      '</div>' +
      '<div class="mode-tabs" role="tablist">' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'cards' ? ' is-active' : '') + '" data-wtab="cards">1 · Karten</button>' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'drill' ? ' is-active' : '') + '" data-wtab="drill">2 · Verstehen</button>' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'luecke' ? ' is-active' : '') + '" data-wtab="luecke">3 · Lückentext</button>' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'match' ? ' is-active' : '') + '" data-wtab="match">4 · Zuordnung</button>' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'kreuzwort' ? ' is-active' : '') + '" data-wtab="kreuzwort">5 · Kreuzwort</button>' +
        '<button type="button" class="mode-tab' + (st.wortTab === 'test' ? ' is-active' : '') + '" data-wtab="test">6 · Schnelltest</button>' +
      '</div>' +
      '<section class="work-card">' + body + '</section>';

    document.querySelectorAll('[data-wtab]').forEach(b => {
      b.onclick = () => { st.wortTab = b.dataset.wtab; save(); render(); };
    });

    if (st.wortTab === 'cards') {
      if (st.wortMode === 'focus') {
        const idx = Math.max(0, Math.min(st.wortCardIdx, t.words.length - 1));
        const w = t.words[idx];
        const mId = t.id + '-w-' + idx;
        $('btnPinW').onclick = () => {
          if (isInMerk(mId)) removeMerk(mId);
          else addMerk({ id: mId, level: t.level, source: 'Wortschatz · ' + t.title, front: fullWord(w), back: w.def || w.vn, note: w.vn ? 'Bedeutung: ' + w.vn : '' });
          render();
        };
        $('btnToList').onclick = () => { st.wortMode = 'list'; save(); render(); };
        $('btnSpeakW').onclick = () => speakDe(fullWord(w));
        const tvn = $('btnToggleVn'); if (tvn) tvn.onclick = () => { wortVnOpen = !wortVnOpen; render(); };
        $('btnPrevW').onclick = () => { if (st.wortCardIdx > 0) { st.wortCardIdx--; wortVnOpen = false; save(); render(); } };
        const nw = $('btnNextW'); if (nw) nw.onclick = () => { if (st.wortCardIdx < t.words.length - 1) { st.wortCardIdx++; wortVnOpen = false; save(); render(); } };
        const wd = $('btnToWDrill'); if (wd) wd.onclick = () => { st.wortTab = 'drill'; save(); render(); };
      } else {
        $('btnListVn').onclick = () => { wortListShowVn = !wortListShowVn; render(); };
        $('btnToFocus').onclick = () => { st.wortMode = 'focus'; save(); render(); };
        const ls = $('wListSearch');
        ls.oninput = e => {
          st.wortListFilter = e.target.value;
          renderWortTopic();
          const fresh = $('wListSearch');
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        };
        document.querySelectorAll('[data-wspeak]').forEach(b => { b.onclick = () => speakDe(fullWord(t.words[Number(b.dataset.wspeak)])); });
        document.querySelectorAll('[data-wpin]').forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.wpin); const w = t.words[i]; const mId = t.id + '-w-' + i;
            if (isInMerk(mId)) removeMerk(mId);
            else addMerk({ id: mId, level: t.level, source: 'Wortschatz · ' + t.title, front: fullWord(w), back: w.def || w.vn, note: w.vn ? 'Bedeutung: ' + w.vn : '' });
            render();
          };
        });
      }
    } else if (st.wortTab === 'drill') {
      document.querySelectorAll('[data-wdpick]').forEach(b => {
        b.onclick = () => {
          const oi = Number(b.dataset.wdpick); const q = wortDrillSet[wortDrillIdx];
          wortDrillPick[wortDrillIdx] = oi;
          if (oi !== q.answer) addMerk({ id: t.id + '-d-' + q.target.word, level: t.level, source: 'Wortschatz · ' + t.title, front: fullWord(q.target), back: q.target.def || q.target.vn, note: q.target.vn ? 'Bedeutung: ' + q.target.vn : '' });
          render();
        };
      });
      $('btnNewWDrill').onclick = () => { wortDrillSet = buildWortQuestions(t, 8); wortDrillIdx = 0; wortDrillPick = {}; render(); };
      const nd = $('btnNextWD'); if (nd) nd.onclick = () => { wortDrillIdx++; render(); };
      const wl = $('btnToWLuecke'); if (wl) wl.onclick = () => { st.wortTab = 'luecke'; save(); render(); };
    } else if (st.wortTab === 'luecke' && window.DLWortExtra) {
      window.DLWortExtra.bindLueckentext(t, api);
    } else if (st.wortTab === 'match' && window.DLWortExtra) {
      window.DLWortExtra.bindZuordnung(t, api);
    } else if (st.wortTab === 'kreuzwort' && window.DLWortExtra) {
      window.DLWortExtra.bindKreuzwort(t, api);
    } else {
      document.querySelectorAll('[data-wtq]').forEach(b => {
        b.onclick = () => { if (!wortTestGraded) { wortTestPick[Number(b.dataset.wtq)] = Number(b.dataset.wto); render(); } };
      });
      const gw = $('btnGradeWTest');
      if (gw) {
        gw.onclick = () => {
          wortTestGraded = true;
          let score = 0;
          wortTestSet.forEach((q, qi) => {
            if (wortTestPick[qi] === q.answer) score++;
            else addMerk({ id: t.id + '-t-' + q.target.word, level: t.level, source: 'Wortschatz-Test · ' + t.title, front: fullWord(q.target), back: q.target.def || q.target.vn, note: q.target.vn ? 'Bedeutung: ' + q.target.vn : '' });
          });
          if (score >= Math.ceil(wortTestSet.length * 0.8) && !st.passedWort.includes(t.id)) { st.passedWort.push(t.id); save(); }
          track({ area: 'wortschatz', level: t.level, action: 'test', itemId: t.id, title: t.title + ' (Schnelltest)', score, total: wortTestSet.length });
          render();
        };
      }
      const rw = $('btnRetryWTest');
      if (rw) rw.onclick = () => { wortTestSet = buildWortQuestions(t, 5); wortTestPick = {}; wortTestGraded = false; render(); };
    }
  }

  /* ── VIEW 4: SCHREIBEN (74 TASKS + GUIDES + 3-STEP STEPPER) ───────────── */
  const SUBS = ['weil', 'da', 'dass', 'obwohl', 'wenn', 'ob', 'damit'];
  const FINITE = ['bin','bist','ist','sind','war','waren','habe','hast','hat','haben','hatte','kann','kannst','konnen','konnte','muss','musst','mussen','musste','will','wollen','mochte','soll','sollte','darf','werde','wird','werden','komme','kommt','steht','geht'];

  function checkNebensatz(raw) {
    for (const cl of String(raw || '').split(/[,;.!?]/)) {
      const ws = normDe(cl).split(' ').filter(Boolean);
      const si = ws.findIndex(w => SUBS.includes(w));
      if (si === -1 || si >= ws.length - 2) continue;
      const tail = ws.slice(si + 1);
      if (FINITE.includes(tail[0])) return 'Nebensatz prüfen: Nach „' + ws[si] + '“ steht das Verb am Ende, nicht direkt danach.';
      if (tail.length >= 4 && FINITE.includes(tail[1]) && !FINITE.includes(tail[tail.length - 1])) return 'Nebensatz prüfen: Schiebe das konjugierte Verb nach „' + ws[si] + '“ bis ans Ende.';
    }
    return '';
  }

  function evaluateIdea(userText, answers) {
    const u = normDe(userText);
    if (!u || u.split(' ').length < 3) return { ok: false, cls: 'is-warn', msg: 'Bitte schreibe zuerst einen vollständigen deutschen Satz.' };
    const neb = checkNebensatz(userText);
    if (neb) return { ok: false, cls: 'is-bad', msg: neb };
    const uWords = u.split(' ');
    for (const ans of answers) {
      const a = normDe(ans);
      if (u === a) return { ok: true, cls: 'is-good', msg: 'Richtig! Satzbau und Inhalt passen perfekt.' };
      const aWords = a.split(' ');
      const hits = aWords.filter(w => uWords.includes(w)).length;
      if (hits / Math.max(aWords.length, 1) >= 0.7 && uWords.length >= Math.max(3, aWords.length - 3)) {
        return { ok: true, cls: 'is-good', msg: 'Gut gelöst! Deine Formulierung trifft den Inhalt klar und korrekt.' };
      }
    }
    return { ok: false, cls: 'is-bad', msg: 'Noch nicht ganz passend. Prüfe Verbposition und Schlüsselwörter (🔑 Wort-Hilfe).' };
  }

  function renderSchrList() {
    const levels = ['A1', 'A2', 'B1', 'B2'];
    const isStart = !levels.includes(st.schrLevel);

    const headHtml =
      '<div class="page-head ' + (isStart ? 'is-start' : levelCls(st.schrLevel)) + '">' +
        '<div class="page-head-main"><span class="page-eyebrow">Prüfungstraining · Goethe / ÖSD &amp; telc</span><h1 class="page-title">' + (isStart ? 'Schreiben-Studio (' + totalSchrTasks() + ' Aufgaben)' : 'Schreiben ' + st.schrLevel) + '</h1></div>' +
        '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
          '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-slv="start">Übersicht</button>' +
          levels.map(lv => '<button type="button" class="' + (st.schrLevel === lv ? 'is-active' : '') + '" data-slv="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>';

    if (isStart) {
      const sDescs = {
        A1: 'Formulare ausfüllen (Teil 1) und kurze persönliche / halbformelle Nachrichten schreiben (Teil 2).',
        A2: 'SMS / kurze Mitteilungen an Freunde und halbformelle E-Mails mit klaren Leitpunkten (Goethe & telc A2).',
        B1: 'Persönliche & formelle E-Mails, Forumsbeiträge mit Meinung und strukturierte Prüfungsbriefe (Goethe / ÖSD / telc B1).',
        B2: 'Argumentative Forumsbeiträge, formelle Beschwerden & Anfragen mit Redemitteln und Mustertexten (Goethe · telc · ÖSD B2).'
      };
      $('app').innerHTML = headHtml +
        '<section class="start-intro">' +
          '<p class="start-intro-lead">Kein leeres Blatt mehr: Jede Schreibaufgabe führt dich in <strong>3 klaren Schritten</strong> vom Aufgabenverständnis über Satz-Bausteine bis zum eigenen Text im <strong>Prüfungs-Fokus-Modus</strong>.</p>' +
          '<div class="start-steps">' +
            '<div class="start-step"><span class="start-step-num">Schritt 1 · Aufgabe</span><strong>Leitpunkte &amp; Register</strong><span>Situation, Anrede (du/Sie) und alle Pflichtpunkte vor dem Schreiben klar erfassen.</span></div>' +
            '<div class="start-step"><span class="start-step-num">Schritt 2 · Ideen-Stepper</span><strong>Satz für Satz vorüben</strong><span>Einzelne Sätze mit Wort-Hilfe, Verbpositions-Check und Musterlösung trainieren.</span></div>' +
            '<div class="start-step"><span class="start-step-num">Schritt 3 · Frei schreiben</span><strong>Redemittel &amp; Fokus-Timer</strong><span>Vollständigen Text schreiben, Wörter zählen, mit Mustertext vergleichen oder KI-Prompt kopieren.</span></div>' +
          '</div>' +
        '</section>' +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>Niveau wählen</h2><span>A1 – B2</span></div>' +
          '<div class="card-grid">' +
            levels.map(lv => {
              const c = SCHR[lv];
              const cnt = c ? c.parts.reduce((s, p) => s + p.items.length, 0) : 0;
              return '<button type="button" class="level-card ' + levelCls(lv) + '" data-slv="' + lv + '">' +
                '<div class="level-card-band">' +
                  '<div class="level-card-band-left">' +
                    '<span class="level-chip">' + lv + '</span>' +
                    '<span class="level-card-heading">Schreiben ' + lv + '</span>' +
                  '</div>' +
                  levelBarsHtml(lv) +
                '</div>' +
                '<div class="level-card-body">' +
                  '<div class="level-card-sub">' + esc(sDescs[lv]) + '</div>' +
                  '<div class="level-card-foot">' +
                    '<span class="badge tabular-nums">' + (c ? c.parts.length : 0) + ' Prüfungsteile · ' + cnt + ' Aufgaben</span>' +
                    '<span>Öffnen →</span>' +
                  '</div>' +
                '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>';

      document.querySelectorAll('[data-slv]').forEach(b => {
        b.onclick = () => { st.schrLevel = b.dataset.slv; st.schrPartIdx = 0; schrGuideOpen = false; save(); render(); };
      });
      return;
    }

    const cfg = SCHR[st.schrLevel] || SCHR.A1;
    const pIdx = Math.min(st.schrPartIdx, cfg.parts.length - 1);
    const part = cfg.parts[pIdx];
    const guides = cfg.guides || [];

    $('app').innerHTML = headHtml +

      '<div class="mode-tabs" role="tablist">' +
        cfg.parts.map((p, i) => '<button type="button" class="mode-tab' + (i === pIdx ? ' is-active' : '') + '" data-spart="' + i + '">' + esc(p.shortLabel) + ' (' + p.items.length + ')</button>').join('') +
      '</div>' +

      (guides.length
        ? '<div style="margin-bottom:16px">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnSchrGuide">' + (schrGuideOpen ? 'Prüfungs-Tipps ausblenden' : 'Prüfungs-Tipps &amp; Checkliste (' + guides.length + ')') + '</button>' +
            (schrGuideOpen
              ? '<div class="card-grid is-2col" style="margin-top:12px">' +
                  guides.map(gd =>
                    '<div class="work-card" style="padding:16px">' +
                      '<div class="kicker" style="margin-bottom:6px">' + esc(gd.title || gd.label || 'Tipp') + '</div>' +
                      '<div style="font-size:13.5px;color:#365077;line-height:1.55">' + esc(gd.body || gd.text || (Array.isArray(gd.items) ? gd.items.join(' · ') : '')) + '</div>' +
                    '</div>'
                  ).join('') +
                '</div>'
              : '') +
          '</div>'
        : '') +

      '<section class="group-block">' +
        '<div class="group-block-head"><h2>' + esc(part.examBadge) + ' · ' + esc(part.label) + '</h2><span>' + part.items.length + ' Aufgaben' + (part.wordTarget ? ' · ' + esc(part.wordTarget) : '') + '</span></div>' +
        '<div class="card-grid is-2col">' +
          part.items.map((it, idx) =>
            '<button type="button" class="topic-card" data-sopen="' + idx + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + String(idx + 1).padStart(2, '0') + '</span>' +
                '<div>' +
                  '<div class="topic-card-title">' + esc(it.title) + '</div>' +
                  (it.theme ? '<div class="topic-card-sub">' + esc(it.theme) + (it.register ? ' · ' + esc(it.register) : '') + '</div>' : '') +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot"><span class="badge">' + esc(part.shortLabel) + '</span><span>Aufgabe öffnen →</span></div>' +
            '</button>'
          ).join('') +
        '</div>' +
      '</section>';

    document.querySelectorAll('[data-slv]').forEach(b => {
      b.onclick = () => { st.schrLevel = b.dataset.slv; st.schrPartIdx = 0; schrGuideOpen = false; save(); render(); };
    });
    document.querySelectorAll('[data-spart]').forEach(b => {
      b.onclick = () => { st.schrPartIdx = Number(b.dataset.spart); save(); render(); };
    });
    const gb = $('btnSchrGuide');
    if (gb) gb.onclick = () => { schrGuideOpen = !schrGuideOpen; render(); };
    document.querySelectorAll('[data-sopen]').forEach(b => {
      b.onclick = () => openSchrTask(st.schrLevel, pIdx, Number(b.dataset.sopen));
    });
  }

  function renderSchrTask() {
    const cfg = SCHR[st.schrLevel] || SCHR.A1;
    const part = cfg.parts[Math.min(st.schrPartIdx, cfg.parts.length - 1)];
    const task = part.items[Math.min(st.schrTaskIdx, part.items.length - 1)];
    const taskKey = st.schrLevel + '_' + part.id + '_' + st.schrTaskIdx;

    if (part.type === 'form') {
      let okCount = 0;
      if (formGraded) {
        task.fields.forEach((f, fi) => { if (normDe(st.formVals[taskKey + '_' + fi] || '') === normDe(f.value)) okCount++; });
      }
      $('app').innerHTML =
        '<div class="page-head ' + levelCls(st.schrLevel) + '"><div class="page-head-main"><span class="page-eyebrow">' + esc(part.examBadge) + ' · Formular</span><h1 class="page-title">' + esc(task.title) + '</h1></div></div>' +
        '<section class="work-card">' +
          '<div class="doc-card"><div class="doc-head"><strong>' + esc(task.brand || task.doctitle) + '</strong><span class="badge">' + esc(task.doctitle || '') + '</span></div>' +
          '<p class="doc-body">' + esc(task.narrative) + (task.extra ? '<br><span style="color:#526b91;font-size:13.5px">' + esc(task.extra) + '</span>' : '') + '</p></div>' +
          '<div class="form-grid">' +
            task.fields.map((f, fi) => {
              const fKey = taskKey + '_' + fi; const val = st.formVals[fKey] || '';
              const match = normDe(val) === normDe(f.value);
              const cls = 'text-input' + (formGraded ? (match ? ' is-good' : ' is-bad') : '');
              return '<label class="form-field"><span class="form-label">' + esc(f.key) + '</span><input type="text" class="' + cls + '" data-finp="' + fi + '" value="' + esc(val) + '" placeholder="' + esc(f.key) + ' …"></label>';
            }).join('') +
          '</div>' +
          (formGraded ? '<div class="feedback ' + (okCount === task.fields.length ? 'is-good' : 'is-bad') + '"><strong>' + okCount + ' / ' + task.fields.length + ' Felder richtig.</strong></div>' : '') +
          '<div class="work-foot"><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-primary" id="btnCheckForm">Formular prüfen</button><button type="button" class="btn btn-soft btn-sm" id="btnSolveForm">Lösung eintragen</button></div><button type="button" class="btn btn-sm" id="btnNextForm">Nächstes Formular →</button></div>' +
        '</section>';

      document.querySelectorAll('[data-finp]').forEach(inp => {
        inp.oninput = () => { st.formVals[taskKey + '_' + inp.dataset.finp] = inp.value; formGraded = false; save(); };
      });
      $('btnCheckForm').onclick = () => {
        formGraded = true;
        let okF = 0;
        task.fields.forEach((f, fi) => { if (normDe(st.formVals[taskKey + '_' + fi] || '') === normDe(f.value)) okF++; });
        track({ area: 'schreiben', level: st.schrLevel, action: 'check', itemId: taskKey, title: task.title + ' (Formular)', score: okF, total: task.fields.length });
        render();
      };
      $('btnSolveForm').onclick = () => { task.fields.forEach((f, fi) => { st.formVals[taskKey + '_' + fi] = f.value; }); formGraded = true; save(); render(); };
      $('btnNextForm').onclick = () => openSchrTask(st.schrLevel, st.schrPartIdx, (st.schrTaskIdx + 1) % part.items.length);
      return;
    }

    const sentences = task.sentences || [];
    const examMins = task.examMinutes || part.examMinutes || 20;
    const wordTarget = task.wordTarget || part.wordTarget || '';
    let stepHtml = '';

    if (st.schrStep === 'aufgabe') {
      stepHtml =
        '<div class="work-top"><span class="kicker">Aufgabe verstehen</span><span class="badge">' + esc(task.register || '') + (wordTarget ? ' · ' + esc(wordTarget) : '') + '</span></div>' +
        '<p style="margin:0 0 16px;font-size:15.5px;line-height:1.6">' + esc(task.scenario) + '</p>' +
        (task.inputEmail ? '<div class="doc-card"><div class="doc-head"><strong>Von: ' + esc(task.inputEmail.from) + '</strong><span class="badge">' + esc(task.inputEmail.subject || '') + '</span></div><p class="doc-body" style="white-space:pre-wrap">' + esc(task.inputEmail.body) + '</p></div>' : '') +
        '<div style="font-weight:700;margin-bottom:8px">' + esc(task.pointsHeader || 'Bearbeite diese Punkte:') + '</div>' +
        '<ol style="margin:0;padding-left:20px;display:grid;gap:6px;font-size:15px;line-height:1.55">' + (task.points || []).map(pt => '<li>' + esc(pt) + '</li>').join('') + '</ol>' +
        '<div class="work-foot"><button type="button" class="btn btn-soft btn-sm" id="btnJumpFree">Direkt frei schreiben</button><button type="button" class="btn btn-primary" id="btnToIdeas">Weiter: Ideen üben (' + sentences.length + ') →</button></div>';
    } else if (st.schrStep === 'ideen') {
      const iIdx = Math.min(st.schrIdeaIdx, Math.max(sentences.length - 1, 0));
      const idea = sentences[iIdx];
      const iKey = taskKey + '_i_' + iIdx;
      const val = st.writeIdeas[iKey] || '';
      const solved = st.writeIdeaOk[iKey] === 'good';
      stepHtml =
        '<div class="work-top"><span class="kicker">Idee ' + (iIdx + 1) + ' / ' + sentences.length + ' · ' + esc(idea.pointTag || '') + '</span>' + (idea.hint ? '<span class="badge">Tipp: ' + esc(idea.hint) + '</span>' : '') + '</div>' +
        '<div class="context-box" lang="vi" style="font-weight:600">' + esc(idea.vi) + '</div>' +
        '<div class="kw-strip' + (schrKwOpen ? ' is-open' : '') + '"><strong style="font-size:12px">Schlüsselwörter:</strong>' + (idea.keywords || []).map(k => '<span class="kw-pill">' + esc(k) + '</span>').join('') + '</div>' +
        '<textarea id="ideaTa" class="write-ta" lang="de" placeholder="Schreibe deinen deutschen Satz …">' + esc(val) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn btn-primary btn-sm" id="btnCheckIdea">Prüfen</button><button type="button" class="btn btn-soft btn-sm" id="btnKwToggle">🔑 Wort-Hilfe</button><button type="button" class="btn btn-sm" id="btnShowIdeaSol">Musterlösung</button></div>' +
        '<div id="ideaFeedback">' + (solved ? '<div class="feedback is-good"><strong>Richtig gelöst!</strong></div>' : '') + '</div>' +
        '<div class="work-foot"><button type="button" class="btn btn-sm" id="btnPrevIdea"' + (iIdx === 0 ? ' disabled' : '') + '>← Vorherige</button>' +
          (iIdx < sentences.length - 1 ? '<button type="button" class="btn btn-primary" id="btnNextIdea">Nächste Idee →</button>' : '<button type="button" class="btn btn-primary" id="btnToFree">Weiter: Text schreiben →</button>') +
        '</div>';
    } else {
      const draft = st.writeDrafts[taskKey] || '';
      const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
      const rmObj = (cfg.redemittel && (cfg.redemittel[part.id] || Object.values(cfg.redemittel)[0])) || {};
      stepHtml =
        '<div class="focus-bar"><div><div style="font-weight:700;font-size:14px">' + (focusMode ? 'Prüfungs-Fokus aktiv' : 'Freies Schreiben · ' + esc(wordTarget)) + '</div><div style="font-size:12px;opacity:.85">' + (focusMode ? 'Hilfen ausgeblendet — schreibe frei innerhalb der Zeit.' : 'Nutze bei Bedarf Redemittel oder starte den Timer.') + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:8px"><span class="exam-timer' + (focusMode && timerSec <= 300 ? ' is-low' : '') + '" id="focusTimerVal">' + fmtTime(focusMode ? timerSec : examMins * 60) + '</span><button type="button" class="btn btn-sm" id="btnToggleFocus" style="border-color:transparent">' + (focusMode ? 'Beenden' : 'Fokus-Modus') + '</button></div></div>' +
        '<div class="work-top"><span class="kicker">Dein vollständiger Text</span><span class="badge tabular-nums" id="wcBadge">' + wc + ' Wörter</span></div>' +
        '<textarea id="freeTa" class="write-ta is-tall" lang="de" placeholder="' + esc((task.anrede || '') + '\n\nSchreibe hier deinen Text …\n\n' + (task.gruss || '')) + '">' + esc(draft) + '</textarea>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
          (!focusMode ? '<button type="button" class="btn btn-soft btn-sm" id="btnRmToggle">' + (schrRmOpen ? 'Redemittel schließen' : 'Redemittel öffnen') + '</button>' : '') +
          (!focusMode && task.muster ? '<button type="button" class="btn btn-soft btn-sm" id="btnMusterToggle">' + (schrMusterOpen ? 'Mustertext ausblenden' : 'Mustertext') + '</button>' : '') +
          '<button type="button" class="btn btn-sm" id="btnCopyDraft">Kopieren</button><button type="button" class="btn btn-sm" id="btnCopyKi">KI-Korrektur-Prompt</button>' +
        '</div>' +
        (!focusMode ? '<div class="rm-drawer' + (schrRmOpen ? ' is-open' : '') + '">' + Object.entries(rmObj).map(([grp, phrases]) => '<div><div class="kicker" style="margin-bottom:6px">' + esc(grp) + '</div><div style="display:flex;flex-wrap:wrap;gap:6px">' + phrases.map(ph => '<button type="button" class="rm-chip" data-rm="' + esc(ph) + '">' + esc(ph) + '</button>').join('') + '</div></div>').join('') + '</div>' : '') +
        (!focusMode && schrMusterOpen && task.muster ? '<div class="muster-box"><strong style="display:block;margin-bottom:6px;color:#244e91">Mustertext zum Vergleichen</strong>' + esc(task.muster) + '</div>' : '');
    }

    $('app').innerHTML =
      '<div class="page-head ' + levelCls(st.schrLevel) + '"><div class="page-head-main"><span class="page-eyebrow">' + esc(part.examBadge) + ' · ' + esc(part.shortLabel) + '</span><h1 class="page-title">' + esc(task.title) + '</h1></div></div>' +
      (!focusMode ? '<div class="mode-tabs" role="tablist"><button type="button" class="mode-tab' + (st.schrStep === 'aufgabe' ? ' is-active' : '') + '" data-sstep="aufgabe">1 · Aufgabe</button><button type="button" class="mode-tab' + (st.schrStep === 'ideen' ? ' is-active' : '') + '" data-sstep="ideen">2 · Ideen (' + sentences.length + ')</button><button type="button" class="mode-tab' + (st.schrStep === 'text' ? ' is-active' : '') + '" data-sstep="text">3 · Schreiben</button></div>' : '') +
      '<section class="work-card">' + stepHtml + '</section>';

    document.querySelectorAll('[data-sstep]').forEach(b => { b.onclick = () => { st.schrStep = b.dataset.sstep; save(); render(); }; });
    if (st.schrStep === 'aufgabe') {
      $('btnJumpFree').onclick = () => { st.schrStep = 'text'; save(); render(); };
      $('btnToIdeas').onclick = () => { st.schrStep = 'ideen'; schrKwOpen = false; save(); render(); };
    } else if (st.schrStep === 'ideen') {
      const iIdx = Math.min(st.schrIdeaIdx, Math.max(sentences.length - 1, 0));
      const idea = sentences[iIdx]; const iKey = taskKey + '_i_' + iIdx; const ta = $('ideaTa');
      ta.oninput = () => { st.writeIdeas[iKey] = ta.value; save(); };
      $('btnKwToggle').onclick = () => { schrKwOpen = !schrKwOpen; render(); };
      $('btnCheckIdea').onclick = () => {
        const res = evaluateIdea(ta.value, idea.answers || []);
        st.writeIdeaOk[iKey] = res.ok ? 'good' : 'bad';
        save();
        track({ area: 'schreiben', level: st.schrLevel, action: 'check', itemId: iKey, title: task.title + ' · Idee ' + (iIdx + 1), score: res.ok ? 1 : 0, total: 1 });
        $('ideaFeedback').innerHTML = '<div class="feedback ' + res.cls + '">' + esc(res.msg) + '</div>';
      };
      $('btnShowIdeaSol').onclick = () => { $('ideaFeedback').innerHTML = '<div class="feedback is-good"><strong>Musterlösung:</strong> ' + esc((idea.answers || [''])[0]) + '</div>'; };
      $('btnPrevIdea').onclick = () => { if (st.schrIdeaIdx > 0) { st.schrIdeaIdx--; schrKwOpen = false; save(); render(); } };
      const ni = $('btnNextIdea'); if (ni) ni.onclick = () => { st.schrIdeaIdx++; schrKwOpen = false; save(); render(); };
      const tf = $('btnToFree'); if (tf) tf.onclick = () => { st.schrStep = 'text'; save(); render(); };
    } else {
      const ta = $('freeTa');
      ta.oninput = () => { st.writeDrafts[taskKey] = ta.value; const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $('wcBadge').textContent = n + ' Wörter'; save(); };
      $('btnToggleFocus').onclick = () => setFocusMode(!focusMode, examMins);
      const rmBtn = $('btnRmToggle'); if (rmBtn) rmBtn.onclick = () => { schrRmOpen = !schrRmOpen; render(); };
      const muBtn = $('btnMusterToggle'); if (muBtn) muBtn.onclick = () => { schrMusterOpen = !schrMusterOpen; render(); };
      document.querySelectorAll('[data-rm]').forEach(b => {
        b.onclick = () => { const v = ta.value; ta.value = (v ? v.replace(/\s*$/, ' ') : '') + b.dataset.rm + ' '; ta.dispatchEvent(new Event('input')); ta.focus(); };
      });
      $('btnCopyDraft').onclick = () => { if (!ta.value.trim()) { showToast('Bitte schreibe zuerst deinen Text.'); return; } navigator.clipboard?.writeText(ta.value).then(() => showToast('Text kopiert.')); };
      $('btnCopyKi').onclick = () => { const prompt = 'Bitte korrigiere meinen deutschen ' + st.schrLevel + '-Text (' + part.examBadge + ' · ' + task.title + ') nach Inhalt, Grammatik, Wortschatz und Register:\n\n' + (ta.value || '[Noch kein Text]'); navigator.clipboard?.writeText(prompt).then(() => showToast('KI-Korrektur-Prompt kopiert.')); };
    }
  }

  /* ── VIEW 5: GESPEICHERT ZUM WIEDERHOLEN (TAB IN MEINE ERGEBNISSE) ────── */
  let merkFilter = 'all'; // 'all' | 'fehler' | 'gemerkt'
  let merkMode = 'list';  // 'list' | 'cards'

  function isFehlerItem(it) {
    const src = String(it && it.source || '').toLowerCase();
    return src.includes('fehler') || src.includes('test') || src.includes('prüfung') || src.includes('diktat') || src.includes('übung');
  }

  function renderMerkbox() {
    const allItems = st.merkbox;
    const fehlerCnt = allItems.filter(isFehlerItem).length;
    const gemerktCnt = allItems.length - fehlerCnt;
    const items = merkFilter === 'fehler'
      ? allItems.filter(isFehlerItem)
      : (merkFilter === 'gemerkt' ? allItems.filter(it => !isFehlerItem(it)) : allItems);

    const headHtml =
      '<div class="page-head">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Meine Ergebnisse · Zum späteren Wiederholen</span>' +
          '<h1 class="page-title">Gespeichert (' + allItems.length + ')</h1>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
          '<div class="pill-bar" role="tablist" aria-label="Fortschritt wählen">' +
            '<button type="button" role="tab" aria-selected="false" data-merktab="results">Verlauf</button>' +
            '<button type="button" role="tab" aria-selected="true" class="is-active" data-merktab="merkbox">Gespeichert (' + allItems.length + ')</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (!allItems.length) {
      $('app').innerHTML = headHtml +
        '<section class="empty-box"><h2 style="margin:0 0 8px;font-size:18px">Noch nichts gespeichert</h2><p style="margin:0 auto 20px;max-width:46ch;color:#526b91">Wörter, die du mit „☆ Merken“ speicherst, sowie Fehler aus Tests und Übungen werden automatisch hier gesammelt, damit du sie später gezielt wiederholen kannst.</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn btn-primary" id="btnMToGram">Zur Grammatik →</button><button type="button" class="btn btn-soft" id="btnMToWort">Zum Wortschatz</button></div></section>';
      $('btnMToGram').onclick = () => go('grammatik');
      $('btnMToWort').onclick = () => go('wortschatz');
      document.querySelectorAll('[data-merktab="results"]').forEach(b => { b.onclick = () => go('results'); });
      return;
    }

    const toolbarHtml =
      '<div class="saved-toolbar">' +
        '<div class="pill-bar" role="group" aria-label="Gespeicherte Einträge filtern">' +
          '<button type="button" class="' + (merkFilter === 'all' ? 'is-active' : '') + '" data-mflt="all">Alle (' + allItems.length + ')</button>' +
          '<button type="button" class="' + (merkFilter === 'fehler' ? 'is-active' : '') + '" data-mflt="fehler">Fehler (' + fehlerCnt + ')</button>' +
          '<button type="button" class="' + (merkFilter === 'gemerkt' ? 'is-active' : '') + '" data-mflt="gemerkt">Gemerkt (' + gemerktCnt + ')</button>' +
        '</div>' +
        '<div class="pill-bar" role="group" aria-label="Ansicht wechseln">' +
          '<button type="button" class="' + (merkMode === 'list' ? 'is-active' : '') + '" data-mmode="list">Übersicht</button>' +
          '<button type="button" class="' + (merkMode === 'cards' ? 'is-active' : '') + '" data-mmode="cards">Lernkarten</button>' +
        '</div>' +
      '</div>';

    let bodyHtml = '';
    if (!items.length) {
      bodyHtml = '<section class="empty-box"><p style="margin:0;color:#526b91">In diesem Filter gibt es aktuell keine Einträge.</p></section>';
    } else if (merkMode === 'list') {
      bodyHtml =
        '<div class="saved-list">' +
          items.map(it =>
            '<article class="saved-row">' +
              '<div class="saved-row-main">' +
                '<div class="saved-row-meta"><span class="badge">' + esc(it.level || 'A1–B2') + '</span><span class="saved-row-src">' + esc(it.source || 'Gespeichert') + '</span></div>' +
                '<div class="saved-row-front">' + esc(it.front) + '</div>' +
                '<div class="saved-row-back">' + esc(it.back) + (it.note ? ' <span class="saved-row-note">— ' + esc(it.note) + '</span>' : '') + '</div>' +
              '</div>' +
              '<div class="saved-row-acts">' +
                '<button type="button" class="btn btn-soft btn-sm" data-mspeak="' + esc(it.id) + '" aria-label="Anhören">🔊</button>' +
                '<button type="button" class="btn btn-soft btn-sm" data-mdel="' + esc(it.id) + '">✓ Erledigt</button>' +
              '</div>' +
            '</article>'
          ).join('') +
        '</div>';
    } else {
      merkIdx = merkIdx % items.length;
      const card = items[merkIdx];
      bodyHtml =
        '<section class="work-card">' +
          '<div class="work-top"><span class="kicker">' + esc(card.source) + '</span><span class="badge tabular-nums">' + esc(card.level) + ' · Karte ' + (merkIdx + 1) + ' / ' + items.length + '</span></div>' +
          '<div class="word-stage"><h2 class="word-main" style="font-size:clamp(1.25rem,3vw,1.65rem)">' + esc(card.front) + '</h2><div class="inline-actions"><button type="button" class="btn btn-soft btn-sm" id="btnMerkSpeak">🔊 Anhören</button></div>' +
            (merkRevealed ? '<div class="word-def" style="margin-top:16px"><strong>' + esc(card.back) + '</strong>' + (card.note ? '<div style="margin-top:6px;font-size:12.5px;color:#526b91">' + esc(card.note) + '</div>' : '') + '</div>' : '') +
          '</div>' +
          '<div class="work-foot" style="justify-content:center">' +
            (!merkRevealed ? '<button type="button" class="btn btn-primary" id="btnMerkReveal">Lösung aufdecken</button>' : '<button type="button" class="btn btn-soft" id="btnMerkAgain">Später noch einmal</button><button type="button" class="btn btn-primary" id="btnMerkDone">✓ Sicher gewusst (entfernen)</button>') +
          '</div>' +
        '</section>';
    }

    $('app').innerHTML = headHtml + toolbarHtml + bodyHtml;

    document.querySelectorAll('[data-merktab="results"]').forEach(b => { b.onclick = () => go('results'); });
    document.querySelectorAll('[data-mflt]').forEach(b => {
      b.onclick = () => { merkFilter = b.dataset.mflt; merkIdx = 0; merkRevealed = false; render(); };
    });
    document.querySelectorAll('[data-mmode]').forEach(b => {
      b.onclick = () => { merkMode = b.dataset.mmode; merkRevealed = false; render(); };
    });
    document.querySelectorAll('[data-mspeak]').forEach(b => {
      b.onclick = () => {
        const it = allItems.find(x => x.id === b.dataset.mspeak);
        if (it) speakDe(it.front);
      };
    });
    document.querySelectorAll('[data-mdel]').forEach(b => {
      b.onclick = () => { removeMerk(b.dataset.mdel); render(); };
    });
    const spk = $('btnMerkSpeak');
    if (spk && items[merkIdx]) spk.onclick = () => speakDe(items[merkIdx].front);
    const rev = $('btnMerkReveal'); if (rev) rev.onclick = () => { merkRevealed = true; render(); };
    const ag = $('btnMerkAgain'); if (ag) ag.onclick = () => { merkIdx = (merkIdx + 1) % items.length; merkRevealed = false; render(); };
    const dn = $('btnMerkDone'); if (dn && items[merkIdx]) dn.onclick = () => { removeMerk(items[merkIdx].id); merkRevealed = false; merkIdx = 0; render(); };
  }

  /* ── VIEW 6: ÜBER MICH (KURSLEITER PROFIL · DE / VI) ──────────────────── */
  function renderAbout() {
    const isVi = aboutLang === 'vi';
    const t = isVi
      ? {
          eyebrow: 'Giảng viên & Người xây dựng · TP. Hồ Chí Minh',
          title: 'Về tôi',
          role: 'Giảng viên tiếng Đức (DaF · A1 – B2)',
          lead: 'Hơn 3,5 năm qua, mình đồng hành cùng học viên tại TP. Hồ Chí Minh từ lớp vỡ lòng A1 cho tới luyện thi Goethe-B1. Niềm vui lớn nhất của mình là hơn 20 học viên đã và đang học nghề (Ausbildung) tại Đức. Mình xây dựng Deutsch-Lernen để biến chiếc điện thoại thành công cụ luyện tập thực chất mỗi ngày.',
          kpis: [
            ['6 năm', 'Sống & học tập tại Đức (TU Dresden)'],
            ['3,5+ năm', 'Giảng dạy DaF A1–B1 & luyện thi B1'],
            ['20+', 'Học viên đang học nghề tại Đức'],
            ['3 ngôn ngữ', 'Đức · Anh · Việt']
          ],
          p1Kicker: 'Triết lý giảng dạy',
          p1Title: 'Hơn cả sách giáo khoa',
          p1Body: '6 năm tự trải nghiệm tại Đức (từ Studienkolleg đến giảng đường đại học và cuộc sống hằng ngày) giúp mình thấy rõ tiếng Đức ngoài đời thật khác sách vở ra sao. Vì vậy, ngoài ngữ pháp và từ vựng, mình luôn chia sẻ thêm văn hóa Đức: tính kỷ luật, đúng giờ, cách ứng xử và đặc biệt là <strong>tinh thần tự học (Selbstständigkeit)</strong> — học để thật sự hiểu cho bản thân, chứ không học đối phó cho qua kỳ thi.',
          p2Kicker: 'Vì sao có Deutsch-Lernen?',
          p2Title: 'Học chủ động, không nhàm chán',
          p2Body: 'Mỗi lớp có tốc độ và điểm yếu khác nhau. Thay vì chỉ làm bài trên giấy hay lướt mạng xã hội thụ động, ứng dụng này giúp học viên rèn Ngữ pháp trực quan, Từ vựng, Đọc, Nghe &amp; Diktat, Viết và chơi trò chơi từ vựng như <em>Wort-Paar</em> (có thể đấu online cùng bạn học), kèm lưu tiến độ để tự theo dõi kết quả.',
          qKicker: 'Nền tảng & Chuyên môn',
          qTitle: 'Kinh nghiệm & Chứng chỉ chính',
          timeline: [
            ['2023 – nay', '<strong>Giảng viên tiếng Đức (DaF):</strong> Dạy A1–B1, lớp ôn tập và luyện thi Goethe-B1; hơn 20 học viên đã sang Đức học nghề.'],
            ['2023', '<strong>Chứng chỉ Sư phạm Giáo dục nghề nghiệp</strong> (Pädagogisches Zertifikat).'],
            ['2019', '<strong>Chứng chỉ Goethe-Zertifikat B2.</strong>'],
            ['2009 – 2023', '<strong>Kinh nghiệm thực tế thị trường Đức:</strong> Hướng dẫn viên du lịch tiếng Đức, tư vấn du lịch &amp; quản lý dự án với doanh nghiệp Đức.'],
            ['2001 – 2007', '<strong>6 năm sống &amp; học tập tại Đức</strong> (Studienkolleg TUDIAS &amp; TU Dresden) · Cử nhân Biên – Phiên dịch tiếng Anh (ĐH Mở TP.HCM).']
          ],
          hobbyTitle: 'Ngoài giờ lên lớp',
          hobbyBody: 'Nhiếp ảnh · Du lịch (đã đi qua 40 tỉnh thành Việt Nam và 12 quốc gia) · Cầu lông.',
          contactTitle: 'Liên hệ & Trao đổi học tập',
          btnMail: '✉ baoquang@gmail.com',
          btnWa: '💬 Nhắn qua WhatsApp',
          btnZalo: '💬 Nhắn qua Zalo'
        }
      : {
          eyebrow: 'Über den Kursleiter · Ho-Chi-Minh-Stadt',
          title: 'Über mich',
          role: 'Lehrkraft für Deutsch als Fremdsprache (DaF · A1 – B2)',
          lead: 'Seit über dreieinhalb Jahren unterrichte ich in Ho-Chi-Minh-Stadt Deutsch als Fremdsprache – vom A1-Anfängerkurs bis zur gezielten Vorbereitung auf die Goethe-B1-Prüfung. Besonders freut mich, dass inzwischen über 20 meiner Lernenden eine Ausbildung in Deutschland machen.',
          kpis: [
            ['6 Jahre', 'Leben & Studium in Deutschland (TU Dresden)'],
            ['3,5+ Jahre', 'DaF-Unterricht A1–B1 & Prüfungstraining'],
            ['20+', 'Lernende in Ausbildung in Deutschland'],
            ['3 Sprachen', 'Deutsch · Englisch · Vietnamesisch']
          ],
          p1Kicker: 'Mein Unterrichtsprinzip',
          p1Title: 'Mehr als nur Lehrbuch',
          p1Body: 'Sechs Jahre zwischen Studienkolleg, Universität und Alltag in Deutschland haben mir gezeigt, wie die Sprache im echten Leben funktioniert. Deshalb vermittle ich nicht nur Deutsch, sondern auch das, was in keinem Lehrbuch steht: Pünktlichkeit, Umgangsformen, kulturelle Gewohnheiten und vor allem <strong>Selbstständigkeit</strong> – lernen, um wirklich zu verstehen, nicht nur um irgendwie durch die Prüfung zu kommen.',
          p2Kicker: 'Warum diese Plattform?',
          p2Title: 'Handyzeit sinnvoll nutzen',
          p2Body: 'Jede Lerngruppe lernt anders. Neben Lehrbuch und Arbeitsblättern entwickle ich diese interaktive Lern-App, damit Lernende auch unterwegs gezielt Grammatik, Wortschatz, Lesen, Hören &amp; Diktat sowie Schreiben trainieren können – inklusive Lernspielen wie <em>Wort-Paar</em> (auch im Online-Duell) und persönlicher Ergebnisübersicht.',
          qKicker: 'Werdegang & Qualifikationen',
          qTitle: 'Erfahrung & Hintergrund',
          timeline: [
            ['Seit 2023', '<strong>Lehrkraft für Deutsch als Fremdsprache:</strong> A1–B1-Kurse, Wiederholungskurse &amp; Goethe-B1-Prüfungsvorbereitung (über 20 Lernende in Ausbildung in Deutschland).'],
            ['2023', '<strong>Pädagogisches Zertifikat</strong> für den Unterricht in der beruflichen Bildung.'],
            ['2019', '<strong>Goethe-Zertifikat B2.</strong>'],
            ['2009 – 2023', '<strong>Langjährige Praxis im deutschsprachigen Markt:</strong> Freiberuflicher deutschsprachiger Reiseleiter, Reiseberatung &amp; Projektarbeit mit deutschen Unternehmen.'],
            ['2001 – 2007', '<strong>Sechs Jahre Leben &amp; Studium in Deutschland</strong> (Studienkolleg TUDIAS &amp; TU Dresden) · B.A. Übersetzen/Dolmetschen (Englisch).']
          ],
          hobbyTitle: 'Abseits des Unterrichts',
          hobbyBody: 'Fotografie · Reisen (bisher 40 Provinzen in Vietnam und 12 Länder weltweit) · Badminton.',
          contactTitle: 'Kontakt & Fragen zum Kurs',
          btnMail: '✉ baoquang@gmail.com',
          btnWa: '💬 Über WhatsApp schreiben',
          btnZalo: '💬 Über Zalo schreiben'
        };

    $('app').innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">' + esc(t.eyebrow) + '</span>' +
          '<h1 class="page-title">' + esc(t.title) + '</h1>' +
        '</div>' +
        '<div class="pill-bar" role="group" aria-label="Sprache wählen">' +
          '<button type="button" class="' + (!isVi ? 'is-active' : '') + '" data-ablang="de">Deutsch</button>' +
          '<button type="button" class="' + (isVi ? 'is-active' : '') + '" data-ablang="vi">Tiếng Việt</button>' +
        '</div>' +
      '</div>' +

      '<section class="about-hero">' +
        '<div class="about-photo-col">' +
          '<img class="about-photo" src="assets/brand/portrait-quang.png" alt="Bùi Bảo Quang">' +
          '<div class="about-contact-stack">' +
            '<a class="btn btn-primary btn-sm" href="mailto:baoquang@gmail.com">' + esc(t.btnMail) + '</a>' +
            '<a class="btn btn-soft btn-sm" href="https://wa.me/84903190838" target="_blank" rel="noopener">' + esc(t.btnWa) + '</a>' +
            '<a class="btn btn-soft btn-sm" href="https://zalo.me/0903190838" target="_blank" rel="noopener">' + esc(t.btnZalo) + '</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h2 class="about-name">Bùi Bảo Quang</h2>' +
          '<div class="about-role">' + esc(t.role) + '</div>' +
          '<p class="about-lead">' + esc(t.lead) + '</p>' +
          '<div class="about-kpis">' +
            t.kpis.map(k => '<div class="about-kpi"><strong>' + esc(k[0]) + '</strong><span>' + esc(k[1]) + '</span></div>').join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="card-grid is-2col" style="margin-bottom:18px">' +
        '<section class="work-card">' +
          '<div class="work-top"><span class="kicker">' + esc(t.p1Kicker) + '</span></div>' +
          '<h3 style="margin:0 0 8px;font-size:16.5px;color:#142b50">' + esc(t.p1Title) + '</h3>' +
          '<p style="margin:0;font-size:14px;line-height:1.68;color:#365077">' + t.p1Body + '</p>' +
        '</section>' +
        '<section class="work-card">' +
          '<div class="work-top"><span class="kicker">' + esc(t.p2Kicker) + '</span></div>' +
          '<h3 style="margin:0 0 8px;font-size:16.5px;color:#142b50">' + esc(t.p2Title) + '</h3>' +
          '<p style="margin:0;font-size:14px;line-height:1.68;color:#365077">' + t.p2Body + '</p>' +
        '</section>' +
      '</div>' +

      '<section class="work-card" style="margin-bottom:18px">' +
        '<div class="work-top"><span class="kicker">' + esc(t.qKicker) + '</span><span class="badge">' + esc(t.qTitle) + '</span></div>' +
        '<div class="about-timeline">' +
          t.timeline.map(r => '<div class="about-tl-row"><span class="about-tl-year">' + esc(r[0]) + '</span><div>' + r[1] + '</div></div>').join('') +
        '</div>' +
      '</section>' +

      '<section class="work-card" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">' +
        '<div><div class="kicker" style="margin-bottom:4px">' + esc(t.hobbyTitle) + '</div><div style="font-size:14px;color:#365077">' + esc(t.hobbyBody) + '</div></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="btn btn-soft btn-sm" href="mailto:baoquang@gmail.com">' + esc(t.contactTitle) + ' →</a>' +
        '</div>' +
      '</section>';

    document.querySelectorAll('[data-ablang]').forEach(b => {
      b.onclick = () => { aboutLang = b.dataset.ablang; render(); };
    });
  }

  /* ── DISPATCH ─────────────────────────────────────────────────────────── */
  function moduleApi() {
    return { st, esc, app: $('app'), save, go, render, syncChrome, addMerk, removeMerk, isInMerk, speakDe, showToast, openWortCrossword: id => openWortTopic(id, 0, 'kreuzwort') };
  }

  function openAreaStart(area) {
    if (area === 'grammatik') st.gramLevel = 'start';
    else if (area === 'wortschatz') st.wortLevel = 'start';
    else if (area === 'schreiben') st.schrLevel = 'start';
    else if (area === 'hoeren') st.hoerLevel = 'start';
    else if (area === 'lesen' && window.DLLesenModule && window.DLLesenModule.resetStart) {
      window.DLLesenModule.resetStart();
    } else if (area === 'sprechen') {
      if (window.DLSprechenModule && window.DLSprechenModule.resetStart) window.DLSprechenModule.resetStart();
      else if (window.DLShadowingModule && window.DLShadowingModule.resetStart) window.DLShadowingModule.resetStart();
    } else if (area === 'spiele' && window.DLSpieleModule && window.DLSpieleModule.resetStart) {
      window.DLSpieleModule.resetStart();
    } else if (area === 'raetsel' && window.DLRaetselModule && window.DLRaetselModule.resetStart) {
      window.DLRaetselModule.resetStart();
    }
    go(area);
  }

  function renderSchrWerkstatt() {
    if (window.DLSchreibwerkstattModule) {
      window.DLSchreibwerkstattModule.render(moduleApi());
    } else {
      $('app').innerHTML = '<div class="empty-box"><p>Schreibwerkstatt wird geladen …</p></div>';
    }
  }

  function renderSonstiges() {
    const items = [
      { view: 'wort-redewendungen', tile: 'RW', badge: (canSeeC1() ? 'B1–C1' : 'B1–B2') + ' · ' + (canSeeC1() ? (window.DL_REDEWENDUNGEN || []).length : (window.DL_REDEWENDUNGEN || []).filter(it => it.level !== 'C1').length) + ' Ausdrücke', title: 'Redewendungen & Ausdrücke', sub: '9 Themen mit De–De-Lernkarten, Kontextbeispielen, Quiz & Übersetzung auf Klick.' },
      { view: 'wort-leiter', tile: '↑', badge: 'B1–B2 · 129 Stufen', title: 'Wortschatz-Leiter', sub: 'Ausdruck systematisch von der Grundform zu gehobenen Synonymen steigern.' },
      { view: 'wort-umgang', tile: '⇄', badge: 'B2 · 64 Satzpaare', title: 'Umgangssprache vs. Gehoben', sub: 'Alltagssprache direkt im Vergleich zu Beruf & Prüfungssprache mit Audio.' },
      { view: 'wort-redemittel', tile: '💬', badge: 'B2 · 64 Sätze', title: 'Redemittel für Diskussionen', sub: 'Meinung äußern, zustimmen, widersprechen, begründen — sortiert nach Sprechfunktion.' }
    ];
    $('app').innerHTML =
      '<div class="page-head is-start">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Sonstiges · Extras &amp; Ausdruckstraining</span>' +
          '<h1 class="page-title">Sonstiges &amp; Werkzeuge</h1>' +
        '</div>' +
      '</div>' +
      '<section class="start-intro" style="margin-bottom:18px">' +
        '<p class="start-intro-lead">Niveauübergreifende <strong>Spezial-Sammlungen &amp; Nachschlagewerke</strong> für natürlichen Ausdruck in Alltag, Beruf und Prüfung.</p>' +
      '</section>' +
      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Spezial-Module</h2><span>' + items.length + ' Werkzeuge</span></div>' +
        '<div class="card-grid is-2col">' +
          items.map(it =>
            '<button type="button" class="topic-card" data-sopen="' + it.view + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + it.tile + '</span>' +
                '<div><div class="topic-card-title">' + esc(it.title) + '</div><div class="topic-card-sub">' + esc(it.sub) + '</div></div>' +
              '</div>' +
              '<div class="topic-card-foot"><span class="badge">' + esc(it.badge) + '</span><span>Öffnen →</span></div>' +
            '</button>'
          ).join('') +
        '</div>' +
      '</section>';
    document.querySelectorAll('[data-sopen]').forEach(b => {
      b.onclick = () => go(b.dataset.sopen);
    });
  }

  function render() {
    if (slotAnimInt) { clearInterval(slotAnimInt); slotAnimInt = null; }
    if (window.DLHoerenModule && !/^hoer|^diktat/.test(st.view)) window.DLHoerenModule.stopAudio();
    if (window.DLLesenModule && st.view !== 'lesen-item') window.DLLesenModule.stopTimer();
    if (window.DLPhonetikModule && !st.view.startsWith('phon')) window.DLPhonetikModule.stopAudio();
    if (window.DLShadowingModule && st.view !== 'shadowing-lesson') window.DLShadowingModule.stopAll();
    if (window.DLRaetselModule && st.view !== 'raetsel-wordle') window.DLRaetselModule.detachKeys();
    if (window.DLWortExtra && window.DLWortExtra.detachKeys && st.view !== 'wort-redewendungen') window.DLWortExtra.detachKeys();
    if (window.DLRWModule && window.DLRWModule.detachKeys && st.view !== 'wort-redewendungen') window.DLRWModule.detachKeys();

    const isFocusTask = ['gram-topic', 'wort-topic', 'schr-task', 'merkbox', 'shadowing-lesson', 'raetsel-item', 'raetsel-wordle', 'raetsel-conn', 'raetsel-komposita', 'raetsel-kuckucksei', 'hoer-stage', 'hoer-unit', 'hoer-story', 'diktat-lesson', 'hoer-exam', 'hoer-exam-a2b1'].includes(st.view);
    $('app').classList.toggle('is-focus-task', isFocusTask);
    $('app').classList.toggle('is-wide', st.view === 'lesen-item' || st.view === 'gram-lab' || st.view.startsWith('spiele'));

    syncChrome();

    if (st.view === 'hub') renderHub();
    else if (st.view === 'grammatik') renderGramList();
    else if (st.view === 'gram-topic') renderGramTopic();
    else if (st.view === 'gram-praefixe' && window.DLPraefixe) window.DLPraefixe.render(moduleApi());
    else if (st.view === 'gram-lab') renderGramLab();
    else if (st.view === 'wortschatz') renderWortList();
    else if (st.view === 'wort-topic') renderWortTopic();
    else if (st.view === 'wort-redewendungen' && window.DLRWModule) {
      window.DLRWModule.render(moduleApi());
    } else if (['wort-a2test', 'wort-redemittel', 'wort-umgang', 'wort-leiter', 'wort-redewendungen'].includes(st.view) && window.DLWortExtra) {
      window.DLWortExtra.renderStandalone(st.view, moduleApi());
    } else if (st.view === 'schreiben') renderSchrList();
    else if (st.view === 'schr-task') renderSchrTask();
    else if (st.view === 'schreiben-werkstatt') renderSchrWerkstatt();
    else if (st.view === 'sonstiges') renderSonstiges();
    else if (st.view === 'merkbox') renderMerkbox();
    else if (st.view === 'results' && window.DLTracking) window.DLTracking.renderResults(moduleApi());
    else if (st.view === 'about') renderAbout();
    else if (st.view === 'admin' && window.DLTracking) window.DLTracking.renderAdmin(moduleApi());
    else if (st.view === 'sprechen' && window.DLSprechenModule) {
      window.DLSprechenModule.render(st.view, moduleApi());
    } else if (window.DLShadowingModule && st.view.startsWith('shadowing')) {
      window.DLShadowingModule.render(st.view, moduleApi());
    } else if (window.DLPhonetikModule && st.view.startsWith('phon')) {
      window.DLPhonetikModule.render(st.view, moduleApi());
    } else if (window.DLHoerenModule && /^hoer|^diktat/.test(st.view)) {
      window.DLHoerenModule.render(st.view, moduleApi());
    } else if (window.DLLesenModule && /^lesen/.test(st.view)) {
      window.DLLesenModule.render(st.view, moduleApi());
    } else if (window.DLSpieleModule && st.view.startsWith('spiele')) {
      window.DLSpieleModule.render(st.view, moduleApi());
    } else if (window.DLRaetselModule && st.view.startsWith('raetsel')) {
      window.DLRaetselModule.render(st.view, moduleApi());
    }
    if (window.DLAssistant && window.DLAssistant.onViewChange) {
      window.DLAssistant.onViewChange(st.view);
    }
  }

  // Mobile slide-over drawer + customizable 4-slot bottom tab bar
  const MOB_BAR_KEY = 'dl_mobile_bar_v1';
  const MOB_BAR_DEFAULT = ['grammatik', 'wortschatz', 'sprechen', 'results'];
  const MOB_BAR_CATALOG = [
    { id: 'hub', label: 'Start', full: 'Startseite', svg: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
    { id: 'grammatik', label: 'Grammatik', full: 'Grammatik', svg: '<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/>' },
    { id: 'wortschatz', label: 'Wortschatz', full: 'Wortschatz', svg: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' },
    { id: 'lesen', label: 'Lesen', full: 'Lesen', svg: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
    { id: 'hoeren', label: 'Hören', full: 'Hören', svg: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>' },
    { id: 'schreiben', label: 'Schreiben', full: 'Schreiben', svg: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>' },
    { id: 'sprechen', label: 'Sprechen', full: 'Sprechen', svg: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>' },
    { id: 'spiele', label: 'Spiele', full: 'Spiele', svg: '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>' },
    { id: 'sonstiges', label: 'Sonstiges', full: 'Sonstiges', svg: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>' },
    { id: 'results', label: 'Ergebnisse', full: 'Ergebnisse & Gespeichert', svg: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>' }
  ];

  function loadMobBarSlots() {
    try {
      const saved = JSON.parse(localStorage.getItem(MOB_BAR_KEY) || 'null');
      if (Array.isArray(saved) && saved.length === 4 && saved.every(id => MOB_BAR_CATALOG.some(c => c.id === id))) {
        return saved;
      }
    } catch (e) {}
    return MOB_BAR_DEFAULT.slice();
  }
  function saveMobBarSlots(slots) {
    try { localStorage.setItem(MOB_BAR_KEY, JSON.stringify(slots)); } catch (e) {}
  }

  let mobBarSlots = loadMobBarSlots();

  function renderMobileBottomNav() {
    const nav = $('mobileBottomNav');
    if (!nav) return;
    const gearSvg = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>';
    nav.innerHTML =
      mobBarSlots.map(id => {
        const it = MOB_BAR_CATALOG.find(c => c.id === id) || MOB_BAR_CATALOG[0];
        const dot = id === 'results' ? '<span class="mbn-dot" id="merkCountMob" hidden>0</span>' : '';
        return (
          '<button type="button" class="mbn-item" data-mbnav="' + it.id + '">' +
            '<span class="mbn-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + it.svg + '</svg>' + dot + '</span>' +
            '<span>' + esc(it.label) + '</span>' +
          '</button>'
        );
      }).join('') +
      '<button type="button" class="mbn-gear" id="btnMbnGear" aria-label="Schnellleiste anpassen" title="Schnellleiste anpassen">' + gearSvg + '</button>';

    nav.querySelectorAll('[data-mbnav]').forEach(btn => {
      btn.onclick = () => {
        setMobileDrawer(false);
        sbKontoUserPref = null;
        const k = btn.dataset.mbnav;
        if (k === 'hub' || k === 'merkbox' || k === 'results' || k === 'sonstiges') go(k);
        else openAreaStart(k);
      };
    });
    const gear = $('btnMbnGear');
    if (gear) gear.onclick = () => openMobileBarSheet();
  }

  function closeMobileBarSheet() {
    const sh = $('mbnSheet');
    const bd = $('mbnSheetBackdrop');
    if (sh) sh.hidden = true;
    if (bd) bd.hidden = true;
  }

  function openMobileBarSheet() {
    const sh = $('mbnSheet');
    const bd = $('mbnSheetBackdrop');
    if (!sh || !bd) return;
    setMobileDrawer(false);
    let draft = mobBarSlots.slice();

    function drawSheet() {
      sh.innerHTML =
        '<div class="mbn-sheet-handle" aria-hidden="true"></div>' +
        '<div class="mbn-sheet-head">' +
          '<h3>Schnellleiste anpassen</h3>' +
          '<span class="badge">' + draft.length + ' / 4 gewählt</span>' +
        '</div>' +
        '<p class="mbn-sheet-sub">Wähle genau 4 Bereiche für deine untere Leiste aus:</p>' +
        '<div class="mbn-sheet-grid">' +
          MOB_BAR_CATALOG.map(it => {
            const pos = draft.indexOf(it.id);
            const picked = pos >= 0;
            return (
              '<button type="button" class="mbn-pick' + (picked ? ' is-picked' : '') + '" data-mbpick="' + it.id + '" aria-pressed="' + picked + '">' +
                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">' + it.svg + '</svg>' +
                '<span>' + esc(it.full) + '</span>' +
                (picked ? '<span class="mbn-pick-ord">' + (pos + 1) + '</span>' : '') +
              '</button>'
            );
          }).join('') +
        '</div>' +
        '<div class="mbn-sheet-foot">' +
          '<button type="button" class="btn btn-sm btn-soft" id="mbnResetDef">Standard</button>' +
          '<button type="button" class="btn btn-sm" id="mbnCancel">Abbrechen</button>' +
          '<button type="button" class="btn btn-sm btn-primary" id="mbnSave"' + (draft.length !== 4 ? ' disabled' : '') + '>Speichern</button>' +
        '</div>';

      sh.querySelectorAll('[data-mbpick]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.mbpick;
          const idx = draft.indexOf(id);
          if (idx >= 0) {
            draft.splice(idx, 1);
          } else {
            if (draft.length >= 4) {
              showToast('Maximal 4 Plätze — zuerst einen Bereich abwählen.');
              return;
            }
            draft.push(id);
          }
          drawSheet();
        };
      });
      const bRst = $('mbnResetDef');
      if (bRst) bRst.onclick = () => { draft = MOB_BAR_DEFAULT.slice(); drawSheet(); };
      const bCan = $('mbnCancel');
      if (bCan) bCan.onclick = closeMobileBarSheet;
      const bSav = $('mbnSave');
      if (bSav) bSav.onclick = () => {
        if (draft.length !== 4) return;
        mobBarSlots = draft.slice();
        saveMobBarSlots(mobBarSlots);
        renderMobileBottomNav();
        syncChrome();
        closeMobileBarSheet();
        showToast('Schnellleiste gespeichert.');
      };
    }

    drawSheet();
    bd.hidden = false;
    sh.hidden = false;
    bd.onclick = closeMobileBarSheet;
  }

  function setMobileDrawer(open) {
    if (document.body && document.body.classList) {
      document.body.classList.toggle('drawer-open', !!open);
    }
    const bd = $('mobileDrawerBackdrop');
    if (bd) bd.hidden = !open;
    const mb = $('btnMobileMenu');
    if (mb) mb.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  const mobMenuBtn = $('btnMobileMenu');
  if (mobMenuBtn) mobMenuBtn.onclick = () => setMobileDrawer(!document.body.classList.contains('drawer-open'));
  const mobBackdrop = $('mobileDrawerBackdrop');
  if (mobBackdrop) mobBackdrop.onclick = () => setMobileDrawer(false);
  if (document.addEventListener) {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (document.body && document.body.classList.contains('drawer-open')) setMobileDrawer(false);
        closeMobileBarSheet();
        closeQrAppModal();
      }
    });
  }
  renderMobileBottomNav();

  // Corner QR code + bilingual (DE / VI) iOS & Android save-to-phone guide modal
  let qrLang = 'de';
  let deferredInstallPrompt = null;
  if (window.addEventListener) {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
  }

  function closeQrAppModal() {
    const m = $('qrAppModal');
    if (m) m.hidden = true;
  }

  function renderQrAppModal() {
    const body = $('qrAppModalBody');
    if (!body) return;
    const isVi = qrLang === 'vi';
    const appUrl = 'https://bbquang1409.github.io/Deutsch-Lernen/';
    const t = isVi ? {
      title: 'Lưu lên Màn hình chính & Mã QR',
      leadTip: 'Đây là ứng dụng web không cần tải từ kho ứng dụng. Bạn chỉ cần lưu biểu tượng lên Màn hình chính điện thoại — lần sau chạm là vào thẳng ứng dụng, không cần mở trình duyệt.',
      scanSub: 'Hoặc dùng camera điện thoại quét mã QR để mở ngay Deutsch-Lernen:',
      copyBtn: 'Sao chép link',
      copied: 'Đã sao chép đường dẫn.',
      installNow: 'Lưu lên Màn hình chính ngay',
      iosTitle: 'iPhone / iPad (Safari)',
      iosSteps: [
        'Mở trang này bằng trình duyệt <strong>Safari</strong>.',
        'Bấm nút <strong>Chia sẻ (↑)</strong> ở thanh công cụ phía dưới.',
        'Kéo xuống và chọn <strong>„Thêm vào Màn hình chính“</strong> (<em>Zum Home-Bildschirm</em>).',
        'Bấm <strong>„Thêm“</strong> ở góc trên bên phải — biểu tượng ứng dụng sẽ hiện ngay trên Màn hình chính.'
      ],
      andTitle: 'Android (Chrome)',
      andSteps: [
        'Mở trang này bằng trình duyệt <strong>Google Chrome</strong>.',
        'Bấm dấu <strong>3 chấm (⋮)</strong> ở góc trên bên phải.',
        'Chọn <strong>„Thêm vào Màn hình chính“</strong> hoặc <strong>„Cài đặt ứng dụng“</strong>.',
        'Bấm <strong>„Thêm / Cài đặt“</strong> — lần sau chạm biểu tượng ngoài Màn hình chính là vào thẳng ứng dụng.'
      ],
      note: 'Mẹo: Khi mở từ Màn hình chính, ứng dụng hiển thị toàn màn hình gọn gàng, không cần mở trình duyệt.'
    } : {
      title: 'Zum Startbildschirm hinzufügen & QR-Code',
      leadTip: 'Diese Web-App braucht keinen App-Store: Speichere einfach das Symbol auf deinem Startbildschirm — danach öffnest du Deutsch-Lernen direkt wie eine App, ohne erst den Browser zu öffnen.',
      scanSub: 'Oder scanne den QR-Code mit deiner Handykamera, um Deutsch-Lernen sofort zu öffnen:',
      copyBtn: 'Link kopieren',
      copied: 'Link kopiert.',
      installNow: 'Direkt auf Startbildschirm speichern',
      iosTitle: 'iPhone / iPad (Safari)',
      iosSteps: [
        'Öffne diese Seite im Browser <strong>Safari</strong>.',
        'Tippe unten in der Leiste auf das <strong>Teilen-Symbol (↑)</strong>.',
        'Scrolle nach unten und wähle <strong>„Zum Home-Bildschirm“</strong>.',
        'Tippe oben rechts auf <strong>„Hinzufügen“</strong> — das App-Symbol erscheint direkt auf deinem Startbildschirm.'
      ],
      andTitle: 'Android (Chrome)',
      andSteps: [
        'Öffne diese Seite im Browser <strong>Google Chrome</strong>.',
        'Tippe oben rechts auf das <strong>Menü (⋮)</strong>.',
        'Wähle <strong>„Zum Startbildschirm hinzufügen“</strong> oder <strong>„App installieren“</strong>.',
        'Bestätige mit <strong>„Hinzufügen / Installieren“</strong> — danach startest du direkt vom Startbildschirm.'
      ],
      note: 'Tipp: Über das Symbol auf dem Startbildschirm öffnet sich Deutsch-Lernen im Vollbild wie eine echte App.'
    };

    body.innerHTML =
      '<div class="qr-modal-head">' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<div class="qr-head-actions">' +
          '<div class="qr-lang-toggle" role="group" aria-label="Sprache wählen">' +
            '<button type="button" class="' + (!isVi ? 'is-active' : '') + '" data-qrlang="de">Deutsch</button>' +
            '<button type="button" class="' + (isVi ? 'is-active' : '') + '" data-qrlang="vi">Tiếng Việt</button>' +
          '</div>' +
          '<button type="button" class="btn btn-sm btn-soft" id="btnQrClose" aria-label="Schließen">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="qr-lead-tip">' + esc(t.leadTip) + '</div>' +
      '<div class="qr-hero">' +
        '<p style="margin:0 0 12px;font-size:13.5px;color:#415b85">' + esc(t.scanSub) + '</p>' +
        '<div class="qr-frame"><img src="assets/brand/qr-deutsch-lernen.svg" alt="QR-Code für Deutsch-Lernen" width="210" height="210"></div>' +
        '<div class="qr-url-row">' +
          '<span class="qr-url-code">bbquang1409.github.io/Deutsch-Lernen</span>' +
          '<button type="button" class="btn btn-sm btn-soft" id="btnQrCopy">' + esc(t.copyBtn) + '</button>' +
          (deferredInstallPrompt ? '<button type="button" class="btn btn-sm btn-primary" id="btnQrInstall">' + esc(t.installNow) + '</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="qr-guide-grid">' +
        '<section class="qr-os-card">' +
          '<div class="qr-os-head"><span class="qr-os-badge">iOS</span><strong>' + esc(t.iosTitle) + '</strong></div>' +
          '<ol class="qr-os-steps">' + t.iosSteps.map(s => '<li>' + s + '</li>').join('') + '</ol>' +
        '</section>' +
        '<section class="qr-os-card">' +
          '<div class="qr-os-head"><span class="qr-os-badge">Android</span><strong>' + esc(t.andTitle) + '</strong></div>' +
          '<ol class="qr-os-steps">' + t.andSteps.map(s => '<li>' + s + '</li>').join('') + '</ol>' +
        '</section>' +
      '</div>' +
      '<p class="qr-note">' + esc(t.note) + '</p>';

    body.querySelectorAll('[data-qrlang]').forEach(btn => {
      btn.onclick = () => { qrLang = btn.dataset.qrlang; renderQrAppModal(); };
    });
    const bClose = $('btnQrClose');
    if (bClose) bClose.onclick = closeQrAppModal;
    const bCopy = $('btnQrCopy');
    if (bCopy) {
      bCopy.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(appUrl).then(() => showToast(t.copied)).catch(() => showToast(appUrl));
        } else {
          showToast(appUrl);
        }
      };
    }
    const bInst = $('btnQrInstall');
    if (bInst && deferredInstallPrompt) {
      bInst.onclick = async () => {
        try {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice;
        } catch (e) {}
        deferredInstallPrompt = null;
        renderQrAppModal();
      };
    }
  }

  function openQrAppModal() {
    const m = $('qrAppModal');
    if (!m) return;
    setMobileDrawer(false);
    closeMobileBarSheet();
    renderQrAppModal();
    m.hidden = false;
  }

  const cornerQrBtn = $('btnCornerQr');
  if (cornerQrBtn) cornerQrBtn.onclick = openQrAppModal;
  const qrBackdrop = $('qrAppModal');
  if (qrBackdrop) {
    qrBackdrop.onclick = e => { if (e.target === qrBackdrop) closeQrAppModal(); };
  }

  // Bind persistent sidebar & topbar navigation
  $('btnHome').onclick = () => { setMobileDrawer(false); go('hub'); };
  const btnTopMerk = $('btnTopMerk');
  if (btnTopMerk) btnTopMerk.onclick = () => go('merkbox');
  const tutBtn = $('btnTopTutorial');
  if (tutBtn) tutBtn.onclick = () => { if (window.DLTutorial) window.DLTutorial.open(st.view); };
  document.querySelectorAll('[data-nav]').forEach(btn => {
    if (btn.classList.contains('sb-sub-item')) return;
    btn.onclick = () => { setMobileDrawer(false); sbKontoUserPref = null; openAreaStart(btn.dataset.nav); };
  });
  document.querySelectorAll('[data-sub]').forEach(btn => {
    btn.onclick = () => {
      setMobileDrawer(false);
      sbKontoUserPref = null;
      const k = btn.dataset.sub;
      if (k === 'gram-rules') { st.gramLevel = 'start'; st.gramFilter = ''; save(); go('grammatik'); }
      else if (k === 'gram-interaktiv') { st.gramLevel = 'interaktiv'; st.gramFilter = ''; save(); go('grammatik'); }
      else if (k === 'wort-themen') { st.wortLevel = 'start'; st.wortFilter = ''; save(); go('wortschatz'); }
      else if (k === 'wort-raetsel') { openAreaStart('raetsel'); }
      else if (k === 'lesen-texte') {
        if (window.DLLesenModule && window.DLLesenModule.openTab) window.DLLesenModule.openTab('texte', 'Alle');
        go('lesen');
      } else if (k === 'lesen-pruefung') {
        if (window.DLLesenModule && window.DLLesenModule.openTab) window.DLLesenModule.openTab('pruefung', 'Alle');
        go('lesen');
      } else if (k === 'hoeren-training') {
        if (!['A1', 'A2', 'B1', 'B2'].includes(st.hoerLevel)) st.hoerLevel = 'A1';
        st.hoerTab = 'training'; save(); go('hoeren');
      } else if (k === 'hoeren-diktat') {
        if (!['A1', 'A2', 'B1', 'B2'].includes(st.hoerLevel)) st.hoerLevel = 'A1';
        st.hoerTab = 'diktat'; save(); go('hoeren');
      } else if (k === 'hoeren-pruefung') {
        if (!['A1', 'A2', 'B1', 'B2'].includes(st.hoerLevel)) st.hoerLevel = 'B1';
        st.hoerTab = 'pruefung'; save(); go('hoeren');
      } else if (k === 'schreiben-pruefung') {
        st.schrLevel = 'start'; save(); go('schreiben');
      } else if (k === 'schreiben-werkstatt') {
        go('schreiben-werkstatt');
      } else if (k === 'sprechen-phon') {
        if (window.DLSprechenModule) window.DLSprechenModule.openTab('phonetik');
        go('sprechen');
      } else if (k === 'sprechen-shadow') {
        if (window.DLSprechenModule) window.DLSprechenModule.openTab('shadowing');
        go('sprechen');
      } else if (k === 'sprechen-aufnehmen') {
        if (window.DLSprechenModule) window.DLSprechenModule.openTab('aufnehmen');
        go('sprechen');
      }
    };
  });
  const kontoTglBtn = $('sbKontoToggle');
  if (kontoTglBtn) {
    kontoTglBtn.onclick = () => {
      const kontoNav = $('sbKontoNav');
      sbKontoUserPref = kontoNav ? kontoNav.hidden : true;
      syncChrome();
    };
  }

  if (window.DLTracking) {
    window.DLTracking.init(() => {
      syncAuthBar();
      if (st.view === 'results' || st.view === 'admin') render();
    });
  }

  render();

  if (window.DLAssistant && window.DLAssistant.init) {
    window.DLAssistant.init({ st, go, showToast, openQrAppModal, searchAll });
  }
})();
