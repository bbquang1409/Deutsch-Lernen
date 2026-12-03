/* ==========================================================================
   Deutsch-Lernen Studio v2 — Hören & Diktat Module (A1–B1 Ready)
   3 Clear Tabs inside Hören:
     1. Hör-Training (A1: Stufen A-E 100 clips + 11 Themen 3-step)
     2. Hören & Diktat (42 A1-A2 lessons · Normal/Langsam cue slices · 4 steps)
     3. Prüfung (Goethe A1 Simulation 2x/1x + Prüfungstraining 1)
   ========================================================================== */
window.DLHoerenModule = (function () {
  'use strict';

  const ALPHA = 'A ah|B be|C tse|D de|E eh|F eff|G ge|H ha|I ih|J jott|K ka|L ell|M emm|N enn|O oh|P pe|Q ku|R err|S ess|T te|U uh|V fau|W we|X iks|Y üpsilon|Z zett|Ä ä|Ö ö|Ü ü|ß Eszett'.split('|');

  let activeAudio = null;
  let activeTimeHandler = null;
  let storyQueue = null;
  let storyGapTimer = null;

  // Ephemeral session state
  const ep = {
    stageId: 'A',
    stageIdx: 0,
    stageVals: {},
    stageGraded: false,
    stageScriptOpen: false,

    unitId: null,
    unitTab: 'global',
    unitGistPick: {},
    unitItemVals: {},
    unitItemPicks: {},
    unitGistGraded: false,
    unitDetailGraded: false,

    diktatId: null,
    diktatTab: 'hoeren',
    diktatTag: 'Alle',
    diktatSearch: '',
    diktatIdx: 0,
    diktatQPick: {},
    diktatQGraded: false,
    diktatInputs: {},
    diktatResults: {},
    diktatRate: 0.85,
    diktatEmptyHint: false,
    diktatAudioErr: '',
    diktatStoryPos: -1,

    examType: 'fit', // 'fit' | 'pt1'
    examTab: 't1',   // 't1' | 't2' | 't3' | 'res'
    examPicks: {},
    examInputs: {},
    examPlaysLeft: {},
    examGraded: false,
    examOpenScripts: {},

    storyId: null,
    storyIdx: 0,
    storyPicks: {},
    storyGraded: {},

    a2b1ExamId: null,
    a2b1PartIdx: 0,
    a2b1Picks: {},
    a2b1Graded: false,
    a2b1OpenScripts: {}
  };

  function stopAudio() {
    storyQueue = null;
    if (storyGapTimer) { clearTimeout(storyGapTimer); storyGapTimer = null; }
    ep.diktatStoryPos = -1;
    if (activeAudio) {
      try {
        if (activeTimeHandler) activeAudio.removeEventListener('timeupdate', activeTimeHandler);
        activeAudio.pause();
      } catch (e) {}
      activeAudio = null;
      activeTimeHandler = null;
    }
  }

  function fmtSec(s) {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
      .replace(/[.,!?:;–—„“"'…\-()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function lev(x, y) {
    const m = [];
    for (let i = 0; i <= x.length; i++) {
      m[i] = [i];
      for (let j = 1; j <= y.length; j++) m[i][j] = i ? 0 : j;
    }
    for (let i = 1; i <= x.length; i++) {
      for (let j = 1; j <= y.length; j++) {
        m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
      }
    }
    return m[x.length][y.length];
  }

  function tol(w) { return w.length <= 3 ? 0 : w.length <= 6 ? 1 : 2; }
  function nums(s) { return (String(s || '').match(/\d+/g) || []).map(Number); }

  function matchWords(expected, actual) {
    const tk = norm(expected).split(' ').filter(Boolean);
    const ik = norm(actual).split(' ').filter(Boolean);
    const used = [];
    const ok = tk.map(w => {
      let best = -1, bd = 9;
      ik.forEach((x, j) => {
        if (used[j]) return;
        const d = lev(w, x);
        if (d <= tol(w) && d < bd) { bd = d; best = j; }
      });
      if (best >= 0) { used[best] = 1; return true; }
      return false;
    });
    return {
      rawTokens: String(expected || '').trim().split(/\s+/).filter(Boolean),
      ok,
      ratio: tk.length ? ok.filter(Boolean).length / tk.length : 1
    };
  }

  function checkField(field, val) {
    const v = String(val || '').trim();
    if (!v) return false;
    const m = field.mode || 'text';
    if (m === 'letters') {
      const L = x => String(x || '').toUpperCase().replace(/ß/g, 'SS').replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/[^A-Z]/g, '');
      return L(v) === L(field.ans);
    }
    if (m === 'num') {
      const n = nums(v);
      return n.length > 0 && n[0] === Number(field.ans);
    }
    if (m === 'digits') {
      return v.replace(/\D/g, '') === String(field.ans).replace(/\D/g, '');
    }
    if (m === 'time') {
      const a = nums(field.ans), n = nums(v);
      if (!n.length) return false;
      return ((n[0] % 12) * 60 + (n[1] || 0)) === ((a[0] % 12) * 60 + (a[1] || 0));
    }
    if (m === 'price') {
      const s = v.toLowerCase(), n = nums(s);
      if (!n.length) return false;
      const c = /cent/.test(s) ? n[0] : (n.length > 1 ? n[0] * 100 + n[1] : n[0] * 100);
      return c === Number(field.ans);
    }
    return matchWords(field.ans, v).ratio >= 0.75;
  }

  function ansDisplay(f) {
    if (f.mode === 'price') return (Number(f.ans) / 100).toFixed(2).replace('.', ',') + ' €';
    return f.ans;
  }

  function levelCls(lv) {
    const k = String(lv || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (k === 'a1' || k === 'a1plus') return 'lvl-a1';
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

  function allUnits() {
    const H = window.DL_HOEREN || { units: [] };
    return (H.units || []).concat(window.DL_HOEREN_B1_UNITS || []);
  }

  function allDiktate() {
    return (window.DL_DIKTAT || []).concat(window.DL_DIKTAT_B1 || []);
  }

  function diktateForLevel(lvl) {
    return lvl === 'B1' ? (window.DL_DIKTAT_B1 || []) : (window.DL_DIKTAT || []);
  }

  /* ── COMPACT AZURE AUDIO PLAYER ───────────────────────────────────────── */
  function mountAudioPlayer(containerId, src, opts) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const limit = (opts && opts.limit) || 0;
    const playKey = (opts && opts.playKey) || '';
    if (limit && playKey && ep.examPlaysLeft[playKey] == null) {
      ep.examPlaysLeft[playKey] = limit;
    }

    const audio = typeof Audio !== 'undefined' ? new Audio(src) : null;
    if (audio) audio.preload = 'metadata';

    const leftNow = () => (limit && playKey ? ep.examPlaysLeft[playKey] : 99);

    wrap.innerHTML =
      '<div class="audio-bar">' +
        '<button type="button" class="audio-play" data-aplay aria-label="Abspielen"' + (limit && leftNow() <= 0 ? ' disabled' : '') + '>▶</button>' +
        '<div class="audio-track' + (limit ? ' is-locked' : '') + '" data-atrack><div class="audio-fill" data-afill></div></div>' +
        '<div class="audio-meta">' +
          '<span class="tabular-nums" data-atime>0:00 / 0:00</span>' +
          (limit ? '<span class="badge tabular-nums" data-aleft>Noch ' + leftNow() + '× abspielen</span>' : '<span class="badge">Hörtext</span>') +
        '</div>' +
        (!limit
          ? '<div class="audio-controls">' +
              '<button type="button" class="btn btn-soft btn-sm" data-arw>−5s</button>' +
              '<button type="button" class="btn btn-sm" data-aspd="0.75">0,75×</button>' +
              '<button type="button" class="btn btn-sm" data-aspd="0.9">0,9×</button>' +
              '<button type="button" class="btn btn-sm is-pinned" data-aspd="1">1×</button>' +
            '</div>'
          : '') +
        '<div class="audio-err" data-aerr hidden></div>' +
      '</div>';

    if (!audio) return;
    const btn = wrap.querySelector('[data-aplay]');
    const track = wrap.querySelector('[data-atrack]');
    const fill = wrap.querySelector('[data-afill]');
    const timeEl = wrap.querySelector('[data-atime]');
    const leftEl = wrap.querySelector('[data-aleft]');
    const errEl = wrap.querySelector('[data-aerr]');

    const syncUi = () => {
      const playing = !audio.paused;
      btn.textContent = playing ? (limit ? '♪' : '❚❚') : '▶';
      if (limit && leftEl) {
        const l = leftNow();
        leftEl.textContent = l > 0 ? ('Noch ' + l + '× abspielen') : 'Hörlimit erreicht';
        btn.disabled = !playing && l <= 0;
      }
    };

    audio.addEventListener('play', syncUi);
    audio.addEventListener('pause', syncUi);
    audio.addEventListener('ended', () => {
      audio.currentTime = 0;
      fill.style.width = '0%';
      syncUi();
    });
    audio.addEventListener('loadedmetadata', () => {
      timeEl.textContent = '0:00 / ' + fmtSec(audio.duration);
      errEl.hidden = true;
    });
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        fill.style.width = (100 * audio.currentTime / audio.duration) + '%';
        timeEl.textContent = fmtSec(audio.currentTime) + ' / ' + fmtSec(audio.duration);
      }
    });
    audio.addEventListener('error', () => {
      errEl.textContent = 'Audio-Datei konnte nicht geladen werden (' + src + ').';
      errEl.hidden = false;
    });

    btn.onclick = () => {
      if (!audio.paused) {
        if (!limit) audio.pause();
        return;
      }
      if (limit && playKey) {
        if (ep.examPlaysLeft[playKey] <= 0) return;
        ep.examPlaysLeft[playKey]--;
      }
      if (activeAudio && activeAudio !== audio) stopAudio();
      activeAudio = audio;
      audio.play().catch(() => {
        errEl.textContent = 'Audio konnte nicht gestartet werden. Bitte Datei in ' + src + ' prüfen.';
        errEl.hidden = false;
      });
      syncUi();
    };

    if (!limit) {
      track.onclick = e => {
        if (!audio.duration) return;
        const r = track.getBoundingClientRect();
        audio.currentTime = audio.duration * Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      };
      const rw = wrap.querySelector('[data-arw]');
      if (rw) rw.onclick = () => { audio.currentTime = Math.max(0, audio.currentTime - 5); };
      wrap.querySelectorAll('[data-aspd]').forEach(sb => {
        sb.onclick = () => {
          audio.playbackRate = Number(sb.dataset.aspd);
          wrap.querySelectorAll('[data-aspd]').forEach(x => x.classList.toggle('is-pinned', x === sb));
        };
      });
    }
  }

  function playSimpleClip(src, rate, errTargetId) {
    stopAudio();
    if (typeof Audio === 'undefined') return;
    const a = new Audio(src);
    a.playbackRate = rate || 1;
    activeAudio = a;
    a.onerror = () => {
      const el = errTargetId && document.getElementById(errTargetId);
      if (el) { el.textContent = 'Audio-Datei fehlt: ' + src; el.hidden = false; }
    };
    a.play().catch(() => {
      const el = errTargetId && document.getElementById(errTargetId);
      if (el) { el.textContent = 'Audio konnte nicht abgespielt werden: ' + src; el.hidden = false; }
    });
  }

  function applyRate(a, rate) {
    const r = Number(rate) || 0.85;
    a.playbackRate = r;
    if ('preservesPitch' in a) a.preservesPitch = true;
    if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = true;
  }

  function playDiktatSlice(src, startSec, endSec, rate, onErr) {
    stopAudio();
    if (typeof Audio === 'undefined') return;
    const a = new Audio(src);
    applyRate(a, rate);
    activeAudio = a;
    a.onerror = () => onErr && onErr('Audio-Datei „' + src.split('/').pop() + '“ liegt noch nicht in ' + (window.DL_DIKTAT_AUDIO_BASE || 'assets/audio/diktat/') + '.');
    const startPlay = () => {
      try { a.currentTime = Math.max(0, startSec || 0); } catch (e) {}
      applyRate(a, rate);
      a.play().catch(() => onErr && onErr('Audio-Datei „' + src.split('/').pop() + '“ konnte nicht abgespielt werden.'));
    };
    activeTimeHandler = () => {
      if (endSec && a.currentTime >= endSec) {
        a.pause();
      }
    };
    a.addEventListener('timeupdate', activeTimeHandler);
    if (a.readyState >= 1) startPlay();
    else a.addEventListener('loadedmetadata', startPlay, { once: true });
  }

  function playDiktatNormalStory(src, units, rate, onStep, onErr) {
    stopAudio();
    if (typeof Audio === 'undefined' || !units.length) return;
    const a = new Audio(src);
    applyRate(a, rate);
    activeAudio = a;
    storyQueue = { idx: 0, waiting: false };
    a.onerror = () => onErr && onErr('Audio-Datei „' + src.split('/').pop() + '“ liegt noch nicht in ' + (window.DL_DIKTAT_AUDIO_BASE || 'assets/audio/diktat/') + '.');

    const jumpTo = i => {
      if (!storyQueue || i >= units.length) {
        stopAudio();
        onStep && onStep(-1);
        return;
      }
      storyQueue.idx = i;
      storyQueue.waiting = false;
      onStep && onStep(i);
      const cue = units[i].cue || [0, 0];
      try { a.currentTime = Math.max(0, cue[0] || 0); } catch (e) {}
      applyRate(a, ep.diktatRate);
      a.play().catch(() => onErr && onErr('Audio-Datei „' + src.split('/').pop() + '“ konnte nicht abgespielt werden.'));
    };

    activeTimeHandler = () => {
      if (!storyQueue || storyQueue.waiting) return;
      const u = units[storyQueue.idx];
      const end = (u && u.cue && u.cue[1]) || 0;
      if (end && a.currentTime >= end) {
        storyQueue.waiting = true;
        a.pause();
        const nextIdx = storyQueue.idx + 1;
        storyGapTimer = setTimeout(() => {
          storyGapTimer = null;
          jumpTo(nextIdx);
        }, 800);
      }
    };
    a.addEventListener('timeupdate', activeTimeHandler);
    a.addEventListener('loadedmetadata', () => {
      jumpTo(0);
    }, { once: true });
  }

  /* ── MODULE API MOUNTED BY STUDIO-APP ─────────────────────────────────── */
  return {
    stopAudio,

    getHubStats() {
      const H = window.DL_HOEREN || { train: [], units: [] };
      const HS = window.DL_HOEREN_STORIES || [];
      return {
        trainCount: (H.train || []).length,
        unitCount: allUnits().length + HS.length,
        diktatCount: allDiktate().length
      };
    },

    search(q, api) {
      const HS = window.DL_HOEREN_STORIES || [];
      const DK = allDiktate();
      const hits = [];
      for (const u of allUnits()) {
        if (u.title.toLowerCase().includes(q) || u.group.toLowerCase().includes(q)) {
          hits.push({
            kind: 'Hören', level: u.level, title: u.title, sub: u.type,
            action: () => {
              ep.unitId = u.id;
              ep.unitTab = 'global';
              ep.unitGistPick = {};
              ep.unitItemVals = {};
              ep.unitItemPicks = {};
              ep.unitGistGraded = false;
              ep.unitDetailGraded = false;
              api.go('hoer-unit');
            }
          });
        }
      }
      for (const s of HS) {
        if (s.title.toLowerCase().includes(q)) {
          hits.push({
            kind: 'Hörgeschichte', level: s.level, title: s.title, sub: s.questions.length + ' Fragen · MP3',
            action: () => {
              ep.storyId = s.id;
              ep.storyIdx = 0;
              ep.storyPicks = {};
              ep.storyGraded = {};
              api.go('hoer-story');
            }
          });
        }
      }
      for (const d of DK) {
        if (d.title.toLowerCase().includes(q) || (d.tag || '').toLowerCase().includes(q)) {
          hits.push({
            kind: 'Diktat', level: d.level, title: d.title, sub: d.tag + ' · ' + d.units.length + ' Sätze',
            action: () => {
              ep.diktatId = d.id;
              ep.diktatTab = 'hoeren';
              ep.diktatIdx = 0;
              ep.diktatQPick = {};
              ep.diktatQGraded = false;
              ep.diktatInputs = {};
              ep.diktatResults = {};
              ep.diktatEmptyHint = false;
              ep.diktatAudioErr = '';
              api.go('diktat-lesson');
            }
          });
        }
      }
      for (const ex of (window.DL_HOEREN_EXAMS_A2B1 || [])) {
        if (ex.title.toLowerCase().includes(q) || (ex.summary || '').toLowerCase().includes(q) || ex.level.toLowerCase() === q) {
          const itemCnt = ex.parts.reduce((s, p) => s + p.blocks.reduce((bs, b) => bs + b.items.length, 0), 0);
          hits.push({
            kind: 'Hören Prüfung', level: ex.level, title: ex.title, sub: ex.parts.length + ' Teile · ' + itemCnt + ' Aufgaben · Studio-MP3',
            action: () => {
              ep.a2b1ExamId = ex.id;
              ep.a2b1PartIdx = 0;
              ep.a2b1Picks = {};
              ep.a2b1Graded = false;
              ep.a2b1OpenScripts = {};
              ep.examPlaysLeft = {};
              api.go('hoer-exam-a2b1');
            }
          });
        }
      }
      return hits;
    },

    getCrumb(view) {
      if (view === 'hoeren') return 'Hören';
      if (view === 'hoer-stage') return 'Hören / Stufe ' + ep.stageId;
      if (view === 'hoer-unit') {
        const u = allUnits().find(x => x.id === ep.unitId);
        return 'Hören / ' + (u ? u.title : 'Einheit');
      }
      if (view === 'hoer-story') {
        const s = (window.DL_HOEREN_STORIES || []).find(x => x.id === ep.storyId);
        return 'Hören / ' + (s ? s.title : 'Hörgeschichte');
      }
      if (view === 'diktat-lesson') {
        const d = allDiktate().find(x => x.id === ep.diktatId);
        return 'Hören & Diktat / ' + (d ? d.title : '');
      }
      if (view === 'hoer-exam') return 'Hören / Prüfung A1';
      if (view === 'hoer-exam-a2b1') {
        const ex = (window.DL_HOEREN_EXAMS_A2B1 || []).find(x => x.id === ep.a2b1ExamId);
        return 'Hören / ' + (ex ? ex.title : 'Prüfung');
      }
      return '';
    },

    render(view, api) {
      stopAudio();
      if (view === 'hoeren') return this.renderOverview(api);
      if (view === 'hoer-stage') return this.renderStage(api);
      if (view === 'hoer-unit') return this.renderUnit(api);
      if (view === 'hoer-story') return this.renderStory(api);
      if (view === 'diktat-lesson') return this.renderDiktat(api);
      if (view === 'hoer-exam') return this.renderExam(api);
      if (view === 'hoer-exam-a2b1') return this.renderExamA2B1(api);
    },

    /* ── 1. HÖREN OVERVIEW (STARTPAGE + 3 TABS: TRAINING · DIKTAT · PRÜFUNG) */
    renderOverview(api) {
      const { st, esc, app, save, go } = api;
      const H = window.DL_HOEREN || { stages: {}, train: [], units: [] };
      const DK = window.DL_DIKTAT || [];
      const EX_A2B1 = window.DL_HOEREN_EXAMS_A2B1 || [];
      const lvl = st.hoerLevel || 'start';
      const isStart = !['A1', 'A2', 'B1', 'B2'].includes(lvl);

      const headHtml =
        '<div class="page-head ' + (isStart ? 'is-start' : levelCls(lvl)) + '">' +
          '<div class="page-head-main">' +
            '<span class="page-eyebrow">Hören · Training · Diktat · Prüfungstraining</span>' +
            '<h1 class="page-title">' + (isStart ? 'Hören-Studio (A1 – B2)' : 'Hören · Niveau ' + lvl) + '</h1>' +
          '</div>' +
          '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
            '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-hlv="start">Übersicht</button>' +
            ['A1', 'A2', 'B1', 'B2'].map(l =>
              '<button type="button" class="' + (lvl === l ? 'is-active' : '') + '" data-hlv="' + l + '">' + l + '</button>'
            ).join('') +
          '</div>' +
        '</div>';

      if (isStart) {
        const a2Ex = EX_A2B1.filter(e => e.level === 'A2');
        const b1Ex = EX_A2B1.filter(e => e.level === 'B1');
        const b2Ex = EX_A2B1.filter(e => e.level === 'B2');
        const b1Units = window.DL_HOEREN_B1_UNITS || [];
        const b1Dk = window.DL_DIKTAT_B1 || [];
        const hsCnt = (window.DL_HOEREN_STORIES || []).length;
        const lvCards = [
          { lv: 'A1', title: 'Hören A1 · Basis & Start Deutsch 1', sub: 'Stufen A–E (100 Clips), 11 Themen-Hören, ' + hsCnt + ' Hörgeschichten, ' + DK.length + ' Diktate & 2 A1-Prüfungen.', badge: 'Training · Diktat · Prüfung' },
          { lv: 'A2', title: 'Hören A2 · Alltag, Diktat & Goethe A2', sub: hsCnt + ' Hörgeschichten, ' + DK.length + ' Diktat-Lektionen (Tempo einstellbar) & Goethe-Zertifikat A2 Modelltest.', badge: 'Training · Diktat · ' + a2Ex.length + ' Prüfung' },
          { lv: 'B1', title: 'Hören B1 · Training, Diktat & Prüfungen', sub: b1Units.length + ' Studio-Höreinheiten (DE/AT/CH), ' + b1Dk.length + ' B1-Diktate (Tempo einstellbar) & ' + b1Ex.length + ' komplette B1-Modelltests (Goethe/ÖSD & telc).', badge: 'Training · Diktat · ' + b1Ex.length + ' Prüfungen' },
          { lv: 'B2', title: 'Hören B2 · Goethe, telc & ÖSD Modelltests', sub: b2Ex.length + ' vollständige B2-Hörprüfungen (Goethe B2 · telc B2 · ÖSD B2) mit 13 Studio-MP3s, Transkripten & Erklärungen.', badge: b2Ex.length + ' B2-Prüfungen · 13 MP3s' }
        ];
        app.innerHTML = headHtml +
          '<section class="start-intro">' +
            '<p class="start-intro-lead">Trainiere dein Hörverstehen Schritt für Schritt mit <strong>echten Audiodateien</strong> — vom einzelnen Wort über Satz-Diktate (ohne Spoiler-Text) bis zur realitätsnahen Prüfungssimulation.</p>' +
            '<div class="start-steps">' +
              '<div class="start-step"><span class="start-step-num">1 · Hör-Training</span><strong>Global &amp; Detail verstehen</strong><span>Kurze Clips, Alltagsszenen und Hörgeschichten mit gezielten Verständnisfragen.</span></div>' +
              '<div class="start-step"><span class="start-step-num">2 · Hören &amp; Diktat</span><strong>Genau hinhören &amp; mitschreiben</strong><span>Tempo wählbar (0,7× / 0,85× / 1,0×); Transkript schaltet sich erst nach deiner eigenen Eingabe frei.</span></div>' +
              '<div class="start-step"><span class="start-step-num">3 · Prüfungstraining</span><strong>Echte A1–B1 Modelltests</strong><span>Originale Hörlimits (1× / 2×), automatische Auswertung, Erklärungen &amp; Merkbox.</span></div>' +
            '</div>' +
          '</section>' +
          '<section class="group-block">' +
            '<div class="group-block-head"><h2>Niveau wählen</h2><span>A1 – B2</span></div>' +
            '<div class="card-grid">' +
              lvCards.map(c =>
                '<button type="button" class="level-card ' + levelCls(c.lv) + '" data-hlv="' + c.lv + '">' +
                  '<div class="level-card-band">' +
                    '<div class="level-card-band-left">' +
                      '<span class="level-chip">' + c.lv + '</span>' +
                      '<span class="level-card-heading">' + esc(c.title) + '</span>' +
                    '</div>' +
                    levelBarsHtml(c.lv) +
                  '</div>' +
                  '<div class="level-card-body">' +
                    '<div class="level-card-sub">' + esc(c.sub) + '</div>' +
                    '<div class="level-card-foot"><span class="badge">' + esc(c.badge) + '</span><span>Öffnen →</span></div>' +
                  '</div>' +
                '</button>'
              ).join('') +
            '</div>' +
          '</section>';

        app.querySelectorAll('[data-hlv]').forEach(b => {
          b.onclick = () => { st.hoerLevel = b.dataset.hlv; save(); api.render(); };
        });
        return;
      }

      const b1Units = window.DL_HOEREN_B1_UNITS || [];
      const lvlDiktate = diktateForLevel(lvl);
      const hasTraining = lvl === 'A1' || lvl === 'A2' || (lvl === 'B1' && b1Units.length > 0);
      const hasDiktat = lvlDiktate.length > 0;
      const lvlExams = EX_A2B1.filter(e => e.level === lvl);
      const hasExam = lvl === 'A1' || lvlExams.length > 0;

      let tab = st.hoerTab || 'training';
      if (tab === 'training' && !hasTraining) tab = hasExam ? 'exam' : 'diktat';
      if (tab === 'diktat' && !hasDiktat) tab = hasExam ? 'exam' : 'training';
      if (tab === 'exam' && !hasExam) tab = hasTraining ? 'training' : 'diktat';
      if (st.hoerTab !== tab) { st.hoerTab = tab; save(); }

      let body = '';

      if (tab === 'training') {
        const HS = window.DL_HOEREN_STORIES || [];
        const storiesHtml = HS.length
          ? '<section class="topic-group">' +
              '<div class="topic-group-head">Hörgeschichten (A1–A2 · ' + HS.length + ' MP3-Geschichten · 90 Fragen)</div>' +
              HS.map((s, si) =>
                '<button type="button" class="topic-row" data-hstory="' + s.id + '">' +
                  '<div class="topic-row-main"><span class="topic-name">' + (si + 1) + '. ' + esc(s.title) + '</span><span class="topic-sub">Auswahl · Richtig/Falsch · Reihenfolge</span></div>' +
                  '<div class="topic-meta"><span class="badge">' + esc(s.level) + '</span><span class="badge tabular-nums">' + s.questions.length + ' Fr.</span><span>→</span></div>' +
                '</button>'
              ).join('') +
            '</section>'
          : '';

        if (lvl === 'A1') {
          const stagesHtml = Object.entries(H.stages || {}).map(([k, s]) => {
            const cnt = (H.train || []).filter(x => x.stage === k).length;
            return '<button type="button" class="topic-row" data-hstage="' + k + '">' +
              '<div class="topic-row-main"><span class="topic-name">Stufe ' + k + ' · ' + esc(s.title) + '</span><span class="topic-sub">' + esc(s.sub) + '</span></div>' +
              '<div class="topic-meta"><span class="badge tabular-nums">' + cnt + ' Clips</span><span>→</span></div>' +
            '</button>';
          }).join('');

          const groups = [...new Set((H.units || []).map(u => u.group))];
          const unitsHtml = groups.map(gr => {
            const list = H.units.filter(u => u.group === gr);
            return '<section class="topic-group">' +
              '<div class="topic-group-head">Themen-Hören · ' + esc(gr) + '</div>' +
              list.map(u =>
                '<button type="button" class="topic-row" data-hunit="' + u.id + '">' +
                  '<div class="topic-row-main"><span class="topic-name">' + esc(u.title) + '</span><span class="topic-sub">' + esc(u.type) + ' · Global · Detail · Transkript</span></div>' +
                  '<div class="topic-meta"><span>→</span></div>' +
                '</button>'
              ).join('') +
            '</section>';
          }).join('');

          body =
            '<section class="topic-group">' +
              '<div class="topic-group-head">Basis-Training (A → E · 100 echte Audio-Clips)</div>' +
              stagesHtml +
            '</section>' +
            unitsHtml +
            storiesHtml;
        } else if (lvl === 'B1') {
          const b1Groups = [...new Set(b1Units.map(u => u.group))];
          body = b1Groups.map(gr => {
            const list = b1Units.filter(u => u.group === gr);
            return '<section class="topic-group">' +
              '<div class="topic-group-head">Themen-Hören B1 · ' + esc(gr) + '</div>' +
              list.map(u => {
                const dur = u.duration ? ('~' + Math.max(1, Math.round(u.duration / 60)) + ' Min.') : 'Studio-MP3';
                return '<button type="button" class="topic-row" data-hunit="' + u.id + '">' +
                  '<div class="topic-row-main"><span class="topic-name">' + esc(u.title) + '</span><span class="topic-sub">' + esc(u.type) + ' · Global · Detail · Transkript &amp; Hörtipp</span></div>' +
                  '<div class="topic-meta"><span class="badge">' + esc(dur) + '</span><span>→</span></div>' +
                '</button>';
              }).join('') +
            '</section>';
          }).join('') +
          (lvlDiktate.length
            ? '<div style="text-align:center;margin-top:var(--space-4)">' +
                '<button type="button" class="btn btn-soft btn-sm" id="btnJumpDiktat">Weiter trainieren: ' + lvlDiktate.length + ' „Hören &amp; Diktat“-Lektionen (Niveau B1) →</button>' +
              '</div>'
            : '');
        } else {
          body = storiesHtml +
            '<div style="text-align:center;margin-top:var(--space-4)">' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnJumpDiktat">Außerdem verfügbar: ' + DK.length + ' „Hören &amp; Diktat“-Lektionen (A1–A2) →</button>' +
            '</div>';
        }
      } else if (tab === 'diktat') {
        const tags = ['Alle', ...new Set(lvlDiktate.map(d => d.tag))];
        if (!tags.includes(ep.diktatTag)) ep.diktatTag = 'Alle';
        const q = ep.diktatSearch.trim().toLowerCase();
        const list = lvlDiktate.filter(d =>
          (ep.diktatTag === 'Alle' || d.tag === ep.diktatTag) &&
          (!q || d.title.toLowerCase().includes(q))
        );

        body =
          '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:var(--space-3)">' +
            '<div class="pill-bar">' +
              tags.map(tg =>
                '<button type="button" class="' + (ep.diktatTag === tg ? 'is-active' : '') + '" data-dktag="' + esc(tg) + '">' + esc(tg) + '</button>'
              ).join('') +
            '</div>' +
            '<span class="badge tabular-nums">' + list.length + ' Lektionen</span>' +
          '</div>' +
          '<input id="dkSearch" class="text-input" style="margin-bottom:var(--space-3);font-size:var(--text-sm)" type="search" value="' + esc(ep.diktatSearch) + '" placeholder="Diktat-Titel suchen …">' +
          '<section class="topic-group">' +
            '<div class="topic-group-head">Hören · Fragen · Satz-Diktat · Niveau ' + (lvl === 'B1' ? 'B1 (DE / AT / CH)' : 'A1–A2') + '</div>' +
            (list.length
              ? list.map(d => {
                  const mins = Math.max(1, Math.round((d.duration || 240) / 60));
                  return '<button type="button" class="topic-row" data-dkopen="' + d.id + '">' +
                    '<div class="topic-row-main"><span class="topic-name">' + esc(d.title) + '</span><span class="topic-sub">' + esc(d.tag) + ' · ' + esc(d.level) + '</span></div>' +
                    '<div class="topic-meta"><span class="badge tabular-nums">' + d.units.length + ' Sätze · ~' + mins + ' Min.</span><span>→</span></div>' +
                  '</button>';
                }).join('')
              : '<div style="padding:16px;font-size:var(--text-sm);color:var(--ink-subtle)">Keine passende Diktat-Lektion gefunden.</div>') +
          '</section>';
      } else {
        if (lvl === 'A1') {
          body =
            '<section class="topic-group">' +
              '<div class="topic-group-head">Prüfungssimulation · Niveau A1</div>' +
              '<button type="button" class="topic-row" data-hexam="fit">' +
                '<div class="topic-row-main"><span class="topic-name">Goethe-Zertifikat A1 · Simulation (Start Deutsch 1)</span><span class="topic-sub">15 Aufgaben · Teil 1 (2×, mit Bildern) · Teil 2 (1×) · Teil 3 (2×)</span></div>' +
                '<div class="topic-meta"><span class="badge badge-dark">Starten →</span></div>' +
              '</button>' +
              '<button type="button" class="topic-row" data-hexam="pt1">' +
                '<div class="topic-row-main"><span class="topic-name">Prüfungstraining 1 (3 Teile)</span><span class="topic-sub">Teil 1 Tabelle (2×) · Teil 2 a/b/c mit Bildern (2×) · Teil 3 Richtig/Falsch (1×)</span></div>' +
                '<div class="topic-meta"><span class="badge">Öffnen →</span></div>' +
              '</button>' +
            '</section>';
        } else {
          body =
            '<section class="topic-group">' +
              '<div class="topic-group-head">Prüfungstraining · Niveau ' + lvl + ' (' + lvlExams.length + (lvlExams.length === 1 ? ' Modelltest' : ' Modelltests') + ' · Studio-MP3)</div>' +
              lvlExams.map(ex => {
                const itemCnt = ex.parts.reduce((s, p) => s + p.blocks.reduce((bs, b) => bs + b.items.length, 0), 0);
                const mp3Cnt = ex.parts.reduce((s, p) => s + p.blocks.length, 0);
                return '<button type="button" class="topic-row" data-ha2b1="' + ex.id + '">' +
                  '<div class="topic-row-main">' +
                    '<span class="topic-name">' + esc(ex.title) + '</span>' +
                    '<span class="topic-sub">' + esc(ex.summary) + '</span>' +
                  '</div>' +
                  '<div class="topic-meta">' +
                    '<span class="badge tabular-nums">' + ex.parts.length + ' Teile · ' + itemCnt + ' Aufg. · ' + mp3Cnt + ' MP3</span>' +
                    '<span class="badge badge-dark">Starten →</span>' +
                  '</div>' +
                '</button>';
              }).join('') +
            '</section>';
        }
      }

      app.innerHTML =
        headHtml +
        '<div class="mode-tabs" role="tablist">' +
          (hasTraining
            ? '<button type="button" class="mode-tab' + (tab === 'training' ? ' is-active' : '') + '" data-htab="training">1 · Hör-Training</button>'
            : '<button type="button" class="mode-tab is-bald" disabled aria-disabled="true">1 · Hör-Training · Bald</button>') +
          (hasDiktat
            ? '<button type="button" class="mode-tab' + (tab === 'diktat' ? ' is-active' : '') + '" data-htab="diktat">2 · Hören &amp; Diktat (' + lvlDiktate.length + ')</button>'
            : '<button type="button" class="mode-tab is-bald" disabled aria-disabled="true">2 · Hören &amp; Diktat · Bald</button>') +
          (hasExam
            ? '<button type="button" class="mode-tab' + (tab === 'exam' ? ' is-active' : '') + '" data-htab="exam">3 · Prüfung' + (lvl === 'A1' ? ' (2)' : ' (' + lvlExams.length + ')') + '</button>'
            : '<button type="button" class="mode-tab is-bald" disabled aria-disabled="true">3 · Prüfung · Bald</button>') +
        '</div>' +
        body;

      app.querySelectorAll('[data-hlv]').forEach(b => {
        b.onclick = () => { st.hoerLevel = b.dataset.hlv; save(); api.render(); };
      });
      app.querySelectorAll('[data-htab]').forEach(b => {
        b.onclick = () => { st.hoerTab = b.dataset.htab; save(); api.render(); };
      });
      app.querySelectorAll('[data-hstage]').forEach(b => {
        b.onclick = () => {
          ep.stageId = b.dataset.hstage;
          ep.stageIdx = 0;
          ep.stageVals = {};
          ep.stageGraded = false;
          ep.stageScriptOpen = false;
          go('hoer-stage');
        };
      });
      app.querySelectorAll('[data-hunit]').forEach(b => {
        b.onclick = () => {
          ep.unitId = b.dataset.hunit;
          ep.unitTab = 'global';
          ep.unitGistPick = {};
          ep.unitItemVals = {};
          ep.unitItemPicks = {};
          ep.unitGistGraded = false;
          ep.unitDetailGraded = false;
          go('hoer-unit');
        };
      });
      app.querySelectorAll('[data-hstory]').forEach(b => {
        b.onclick = () => {
          ep.storyId = b.dataset.hstory;
          ep.storyIdx = 0;
          ep.storyPicks = {};
          ep.storyGraded = {};
          go('hoer-story');
        };
      });
      app.querySelectorAll('[data-dktag]').forEach(b => {
        b.onclick = () => { ep.diktatTag = b.dataset.dktag; api.render(); };
      });
      const dks = document.getElementById('dkSearch');
      if (dks) {
        dks.oninput = e => {
          ep.diktatSearch = e.target.value;
          api.render();
          const f = document.getElementById('dkSearch');
          if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
        };
      }
      app.querySelectorAll('[data-dkopen]').forEach(b => {
        b.onclick = () => {
          ep.diktatId = b.dataset.dkopen;
          ep.diktatTab = 'hoeren';
          ep.diktatIdx = 0;
          ep.diktatQPick = {};
          ep.diktatQGraded = false;
          ep.diktatInputs = {};
          ep.diktatResults = {};
          ep.diktatEmptyHint = false;
          ep.diktatAudioErr = '';
          go('diktat-lesson');
        };
      });
      app.querySelectorAll('[data-hexam]').forEach(b => {
        b.onclick = () => {
          ep.examType = b.dataset.hexam;
          ep.examTab = 't1';
          ep.examPicks = {};
          ep.examInputs = {};
          ep.examPlaysLeft = {};
          ep.examGraded = false;
          ep.examOpenScripts = {};
          go('hoer-exam');
        };
      });
      app.querySelectorAll('[data-ha2b1]').forEach(b => {
        b.onclick = () => {
          ep.a2b1ExamId = b.dataset.ha2b1;
          ep.a2b1PartIdx = 0;
          ep.a2b1Picks = {};
          ep.a2b1Graded = false;
          ep.a2b1OpenScripts = {};
          ep.examPlaysLeft = {};
          go('hoer-exam-a2b1');
        };
      });
      const jd = document.getElementById('btnJumpDiktat');
      if (jd) jd.onclick = () => { st.hoerTab = 'diktat'; save(); api.render(); };
    },

    /* ── 2. STUFE A–E (ONE ITEM AT A TIME — ZERO 39-INPUT OVERLOAD) ───── */
    renderStage(api) {
      const { esc, app, addMerk } = api;
      const H = window.DL_HOEREN;
      const meta = H.stages[ep.stageId];
      const items = H.train.filter(x => x.stage === ep.stageId);
      const idx = Math.max(0, Math.min(ep.stageIdx, items.length - 1));
      const it = items[idx];

      let okCount = 0;
      if (ep.stageGraded) {
        it.fields.forEach((f, fi) => {
          if (checkField(f, ep.stageVals[it.id + '_' + fi] || '')) okCount++;
        });
      }

      app.innerHTML =
        '<div class="page-head lvl-a1">' +
          '<h1 class="page-title">Stufe ' + esc(ep.stageId) + ' · ' + esc(meta.title) + '</h1>' +
          '<span class="badge tabular-nums">' + (idx + 1) + ' / ' + items.length + '</span>' +
        '</div>' +

        '<section class="work-card">' +
          '<div class="work-top">' +
            '<span class="kicker">' + esc(it.sub) + ' · ' + esc(it.label) + '</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnStPlay">▶ Hören</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnStSlow">🐢 0,7×</button>' +
              '<button type="button" class="btn btn-sm" id="btnStHint">💡 Tipp</button>' +
            '</div>' +
          '</div>' +

          '<div class="audio-err" id="stageAudioErr" hidden style="margin-bottom:var(--space-3)"></div>' +

          (it.hint ? '<div class="trap-box" style="margin-bottom:var(--space-3)"><strong>Hinweis:</strong> ' + esc(it.hint) + '</div>' : '') +

          '<div class="form-grid">' +
            it.fields.map((f, fi) => {
              const key = it.id + '_' + fi;
              const val = ep.stageVals[key] || '';
              const ok = checkField(f, val);
              const cls = 'text-input' + (ep.stageGraded ? (ok ? ' is-good' : ' is-bad') : '');
              return '<label class="form-field">' +
                '<span class="form-label">' + esc(f.lab) + '</span>' +
                '<div>' +
                  '<input type="text" class="' + cls + '" data-stf="' + fi + '" value="' + esc(val) + '" autocomplete="off" spellcheck="false">' +
                  (ep.stageGraded && !ok ? '<div style="font-size:var(--text-xs);color:var(--brand-deep);font-weight:700;margin-top:4px">→ ' + esc(ansDisplay(f)) + '</div>' : '') +
                '</div>' +
              '</label>';
            }).join('') +
          '</div>' +

          (ep.stageGraded
            ? '<div class="feedback ' + (okCount === it.fields.length ? 'is-good' : 'is-bad') + '"><strong>' +
                (okCount === it.fields.length ? 'Richtig!' : okCount + ' von ' + it.fields.length + ' richtig.') +
              '</strong></div>'
            : '') +

          (ep.stageScriptOpen && it.script
            ? '<div class="script-box"><div><b>Transkript:</b> ' + esc(it.script) + '</div></div>'
            : '') +

          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:var(--space-4)">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnStCheck">Prüfen</button>' +
            (it.script ? '<button type="button" class="btn btn-soft btn-sm" id="btnStScript">' + (ep.stageScriptOpen ? 'Transkript ausblenden' : 'Transkript') + '</button>' : '') +
          '</div>' +

          '<details style="margin-top:var(--space-4);border-top:1px solid var(--border-subtle);padding-top:var(--space-3)">' +
            '<summary style="cursor:pointer;font-size:var(--text-xs);font-weight:700;color:var(--brand-mid)">Hör-Tipps' + (meta.alpha ? ' &amp; Alphabet-Hilfe' : '') + '</summary>' +
            '<ul style="margin:8px 0 0;padding-left:18px;font-size:var(--text-xs);color:var(--ink-secondary);display:grid;gap:4px">' +
              meta.tips.map(t => '<li>' + esc(t) + '</li>').join('') +
            '</ul>' +
            (meta.alpha
              ? '<div style="margin-top:10px"><button type="button" class="btn btn-soft btn-sm" id="btnJumpAlpha">🔤 Alphabet mit Original-Audio öffnen (Phonetik) →</button></div>'
              : '') +
          '</details>' +

          '<div class="work-foot">' +
            '<button type="button" class="btn btn-sm" id="btnStPrev"' + (idx === 0 ? ' disabled' : '') + '>← Zurück</button>' +
            '<button type="button" class="btn btn-primary" id="btnStNext">' + (idx < items.length - 1 ? 'Nächste Aufgabe →' : 'Zurück zu Hören') + '</button>' +
          '</div>' +
        '</section>';

      document.getElementById('btnStPlay').onclick = () => playSimpleClip(it.audio, 1, 'stageAudioErr');
      document.getElementById('btnStSlow').onclick = () => playSimpleClip(it.audio, 0.7, 'stageAudioErr');
      const jAlpha = document.getElementById('btnJumpAlpha');
      if (jAlpha && window.DLPhonetikModule) {
        jAlpha.onclick = () => window.DLPhonetikModule.openAlphabet(api);
      }
      document.getElementById('btnStHint').onclick = () => {
        const inputs = app.querySelectorAll('[data-stf]');
        for (let i = 0; i < it.fields.length; i++) {
          if (!(ep.stageVals[it.id + '_' + i] || '').trim()) {
            const a = ansDisplay(it.fields[i]);
            inputs[i].placeholder = 'Anfang: ' + a.slice(0, 2) + ' …';
            inputs[i].focus();
            break;
          }
        }
      };
      app.querySelectorAll('[data-stf]').forEach(inp => {
        inp.oninput = () => {
          ep.stageVals[it.id + '_' + inp.dataset.stf] = inp.value;
          ep.stageGraded = false;
        };
        inp.onkeydown = e => {
          if (e.key === 'Enter') { document.getElementById('btnStCheck').click(); }
        };
      });
      document.getElementById('btnStCheck').onclick = () => {
        ep.stageGraded = true;
        it.fields.forEach((f, fi) => {
          if (!checkField(f, ep.stageVals[it.id + '_' + fi] || '')) {
            addMerk({
              id: 'hoer-' + it.id + '-' + fi,
              level: 'A1',
              source: 'Hör-Training · Stufe ' + ep.stageId,
              front: it.label + ' — ' + f.lab,
              back: 'Lösung: ' + ansDisplay(f),
              note: it.script || ''
            });
          }
        });
        api.render();
      };
      const scBtn = document.getElementById('btnStScript');
      if (scBtn) scBtn.onclick = () => { ep.stageScriptOpen = !ep.stageScriptOpen; api.render(); };
      document.getElementById('btnStPrev').onclick = () => {
        if (ep.stageIdx > 0) { ep.stageIdx--; ep.stageGraded = false; ep.stageScriptOpen = false; api.render(); }
      };
      document.getElementById('btnStNext').onclick = () => {
        if (idx < items.length - 1) { ep.stageIdx++; ep.stageGraded = false; ep.stageScriptOpen = false; api.render(); }
        else api.go('hoeren');
      };
    },

    /* ── 3. THEMEN-HÖREN (3 STEPS: GLOBAL · DETAIL · TRANSKRIPT) ──────── */
    renderUnit(api) {
      const { esc, app } = api;
      const u = allUnits().find(x => x.id === ep.unitId);
      if (!u) { api.go('hoeren'); return; }

      let tabBody = '';

      if (ep.unitTab === 'global') {
        tabBody =
          '<div class="work-top"><span class="kicker">1 · Globalverstehen</span><span class="badge">Erst einmal hören</span></div>' +
          u.gist.map((g, gi) => {
            const picked = ep.unitGistPick[gi];
            return '<div class="test-item">' +
              '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + esc(g.q) + '</p>' +
              '<div class="opt-stack">' +
                (window.DLShuffledEntries ? window.DLShuffledEntries(g.opts, u.id + '_g_' + gi + g.q) : g.opts.map((opt, oi) => ({ opt, oi }))).map(({ opt, oi }) => {
                  let cls = 'opt-btn';
                  if (ep.unitGistGraded) {
                    if (oi === g.a) cls += ' is-good';
                    else if (oi === picked && oi !== g.a) cls += ' is-bad';
                  } else if (oi === picked) cls += ' is-selected';
                  return '<button type="button" class="' + cls + '" data-ugq="' + gi + '" data-ugo="' + oi + '">' + esc(opt) + '</button>';
                }).join('') +
              '</div>' +
            '</div>';
          }).join('') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnCheckGist">Prüfen</button>' +
            '<button type="button" class="btn btn-primary" id="btnToDetail">Weiter: Detail-Aufgaben →</button>' +
          '</div>';
      } else if (ep.unitTab === 'detail') {
        let total = 0, okTotal = 0;
        const blocks = u.items.map((it, ii) => {
          if (it.t === 'data') {
            return '<div class="test-item">' +
              '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + esc(it.title) + '</p>' +
              '<div class="form-grid">' +
                it.fields.map((f, fi) => {
                  total++;
                  const k = ii + '_' + fi;
                  const val = ep.unitItemVals[k] || '';
                  const ok = checkField(f, val);
                  if (ep.unitDetailGraded && ok) okTotal++;
                  const cls = 'text-input' + (ep.unitDetailGraded ? (ok ? ' is-good' : ' is-bad') : '');
                  return '<label class="form-field">' +
                    '<span class="form-label">' + esc(f.lab) + '</span>' +
                    '<div><input type="text" class="' + cls + '" data-udata="' + k + '" value="' + esc(val) + '">' +
                    (ep.unitDetailGraded && !ok ? '<div style="font-size:var(--text-xs);color:var(--brand-deep);font-weight:700;margin-top:3px">→ ' + esc(ansDisplay(f)) + '</div>' : '') +
                    '</div></label>';
                }).join('') +
              '</div>' +
            '</div>';
          }
          total++;
          const opts = it.t === 'rf' ? ['Richtig', 'Falsch'] : it.opts;
          const ans = it.t === 'rf' ? (it.a ? 0 : 1) : it.a;
          const picked = ep.unitItemPicks[ii];
          if (ep.unitDetailGraded && picked === ans) okTotal++;
          return '<div class="test-item">' +
            '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + esc(it.q) + '</p>' +
            '<div class="opt-stack">' +
              opts.map((o, oi) => {
                let cls = 'opt-btn';
                if (ep.unitDetailGraded) {
                  if (oi === ans) cls += ' is-good';
                  else if (oi === picked && oi !== ans) cls += ' is-bad';
                } else if (oi === picked) cls += ' is-selected';
                return '<button type="button" class="' + cls + '" data-uiq="' + ii + '" data-uio="' + oi + '">' + esc(o) + '</button>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('');

        tabBody =
          '<div class="work-top"><span class="kicker">2 · Detailverstehen</span><span class="badge">Noch einmal gezielt hören</span></div>' +
          blocks +
          (ep.unitDetailGraded
            ? '<div class="feedback ' + (okTotal === total ? 'is-good' : 'is-bad') + '"><strong>' + okTotal + ' / ' + total + ' richtig.</strong></div>'
            : '') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-primary" id="btnCheckDetail">Alle prüfen</button>' +
            '<button type="button" class="btn btn-soft" id="btnToScript">Zum Transkript →</button>' +
          '</div>';
      } else {
        tabBody =
          '<div class="work-top"><span class="kicker">3 · Mitlesen &amp; Vergleichen</span><span class="badge">Transkript</span></div>' +
          (u.tip ? '<div class="trap-box" style="margin-bottom:14px"><strong>Hörtipp · ' + esc(u.level) + ':</strong> ' + esc(u.tip) + '</div>' : '') +
          '<div class="script-box">' +
            u.script.map(line =>
              '<div>' + (line[0] ? '<b>' + esc(line[0]) + ':</b> ' : '') + esc(line[1]) + '</div>'
            ).join('') +
          '</div>' +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnBackDetail">← Zu den Aufgaben</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnDoneUnit">Zurück zu Hören</button>' +
          '</div>';
      }

      app.innerHTML =
        '<div class="page-head ' + levelCls(u.level) + '">' +
          '<h1 class="page-title">' + esc(u.title) + '</h1>' +
          '<span class="badge">' + esc(u.level) + ' · ' + esc(u.type) + '</span>' +
        '</div>' +
        '<div id="unitAudioMount"></div>' +
        '<div class="mode-tabs" role="tablist">' +
          '<button type="button" class="mode-tab' + (ep.unitTab === 'global' ? ' is-active' : '') + '" data-utab="global">1 · Global</button>' +
          '<button type="button" class="mode-tab' + (ep.unitTab === 'detail' ? ' is-active' : '') + '" data-utab="detail">2 · Detail</button>' +
          '<button type="button" class="mode-tab' + (ep.unitTab === 'script' ? ' is-active' : '') + '" data-utab="script">3 · Transkript</button>' +
        '</div>' +
        '<section class="work-card">' + tabBody + '</section>';

      mountAudioPlayer('unitAudioMount', u.audio, { limit: 0 });

      app.querySelectorAll('[data-utab]').forEach(b => {
        b.onclick = () => { ep.unitTab = b.dataset.utab; api.render(); };
      });
      if (ep.unitTab === 'global') {
        app.querySelectorAll('[data-ugq]').forEach(b => {
          b.onclick = () => { ep.unitGistPick[Number(b.dataset.ugq)] = Number(b.dataset.ugo); api.render(); };
        });
        document.getElementById('btnCheckGist').onclick = () => { ep.unitGistGraded = true; api.render(); };
        document.getElementById('btnToDetail').onclick = () => { ep.unitTab = 'detail'; api.render(); };
      } else if (ep.unitTab === 'detail') {
        app.querySelectorAll('[data-udata]').forEach(inp => {
          inp.oninput = () => { ep.unitItemVals[inp.dataset.udata] = inp.value; ep.unitDetailGraded = false; };
        });
        app.querySelectorAll('[data-uiq]').forEach(b => {
          b.onclick = () => { ep.unitItemPicks[Number(b.dataset.uiq)] = Number(b.dataset.uio); ep.unitDetailGraded = false; api.render(); };
        });
        document.getElementById('btnCheckDetail').onclick = () => {
          ep.unitDetailGraded = true;
          if (window.DLTracking) {
            let tot = 0, okT = 0;
            (u.items || []).forEach((it, ii) => {
              if (it.t === 'data') {
                (it.fields || []).forEach((f, fi) => {
                  tot++;
                  if (checkField(f, ep.unitItemVals[ii + '_' + fi] || '')) okT++;
                });
              } else {
                tot++;
                const ans = it.t === 'rf' ? (it.a ? 0 : 1) : it.a;
                if (ep.unitItemPicks[ii] === ans) okT++;
              }
            });
            window.DLTracking.log({ area: 'hoeren', level: u.level, action: 'check', itemId: u.id, title: u.title, score: okT, total: tot });
          }
          api.render();
        };
        document.getElementById('btnToScript').onclick = () => { ep.unitTab = 'script'; api.render(); };
      } else {
        document.getElementById('btnBackDetail').onclick = () => { ep.unitTab = 'detail'; api.render(); };
        document.getElementById('btnDoneUnit').onclick = () => api.go('hoeren');
      }
    },

    /* ── 4. HÖREN & DIKTAT (A1–B1 LESSONS · 4 STEPS · EXACT CUE SLICES) ── */
    renderDiktat(api) {
      const { esc, app, addMerk } = api;
      const d = allDiktate().find(x => x.id === ep.diktatId);
      if (!d) { api.go('hoeren'); return; }
      const audioSrc = d.audio ? d.audio : ((window.DL_DIKTAT_AUDIO_BASE || 'assets/audio/diktat/') + d.audioFile);
      const rates = [
        { v: 0.7, lbl: '0,7×' },
        { v: 0.85, lbl: '0,85×' },
        { v: 1, lbl: '1,0×' }
      ];
      const tempoBar =
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
          '<span style="font-size:12px;font-weight:700;color:#526b91">Tempo:</span>' +
          '<div class="pill-bar" role="group" aria-label="Abspieltempo">' +
            rates.map(r =>
              '<button type="button" class="' + (Math.abs((ep.diktatRate || 0.85) - r.v) < 0.01 ? 'is-active' : '') + '" data-dkrate="' + r.v + '">' + r.lbl + '</button>'
            ).join('') +
          '</div>' +
        '</div>';

      let body = '';

      if (ep.diktatTab === 'hoeren') {
        body =
          '<div class="work-top">' +
            '<span class="kicker">1 · Text zuerst anhören</span>' +
            '<span class="badge tabular-nums">' + d.units.length + ' Sätze</span>' +
          '</div>' +
          '<p style="margin:0 0 var(--space-4);font-size:var(--text-base);color:var(--ink-secondary)">Höre dir die Geschichte zuerst komplett an (mit kurzer Pause nach jedem Satz). Bei Bedarf Tempo auf 0,7× stellen.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
              '<button type="button" class="btn btn-primary" id="btnDkStoryPlay">▶ Geschichte abspielen</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnDkStoryStop">■ Stopp</button>' +
              '<span class="badge tabular-nums" id="dkStoryStatus">' + (ep.diktatStoryPos >= 0 ? ('Satz ' + (ep.diktatStoryPos + 1) + ' / ' + d.units.length) : 'Bereit') + '</span>' +
            '</div>' +
            tempoBar +
          '</div>' +
          (ep.diktatAudioErr ? '<div class="audio-err" style="margin-top:var(--space-3)">' + esc(ep.diktatAudioErr) + '</div>' : '') +
          '<div class="work-foot">' +
            '<span style="font-size:var(--text-xs);color:var(--ink-subtle)">Erst hören &amp; verstehen — der Text bleibt beim Diktat verborgen.</span>' +
            '<button type="button" class="btn btn-primary" id="btnDkToQ">Weiter: Verständnisfragen →</button>' +
          '</div>';
      } else if (ep.diktatTab === 'fragen') {
        let qScore = 0;
        (d.questions || []).forEach((q, qi) => { if (ep.diktatQPick[qi] === q.a) qScore++; });

        body =
          '<div class="work-top">' +
            '<span class="kicker">2 · Verständnisfragen</span>' +
            '<span class="badge tabular-nums">' + (d.questions || []).length + ' Fragen</span>' +
          '</div>' +
          (d.questions || []).map((q, qi) => {
            const picked = ep.diktatQPick[qi];
            return '<div class="test-item">' +
              '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
              '<div class="opt-stack">' +
                (q.o || q.opts || []).map((opt, oi) => {
                  let cls = 'opt-btn';
                  if (ep.diktatQGraded) {
                    if (oi === q.a) cls += ' is-good';
                    else if (oi === picked && oi !== q.a) cls += ' is-bad';
                  } else if (oi === picked) cls += ' is-selected';
                  return '<button type="button" class="' + cls + '" data-dkq="' + qi + '" data-dko="' + oi + '">' + esc(opt) + '</button>';
                }).join('') +
              '</div>' +
            '</div>';
          }).join('') +
          (ep.diktatQGraded
            ? '<div class="feedback ' + (qScore === d.questions.length ? 'is-good' : 'is-bad') + '"><strong>' + qScore + ' / ' + d.questions.length + ' richtig.</strong></div>'
            : '') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnDkGradeQ">Prüfen</button>' +
            '<button type="button" class="btn btn-primary" id="btnDkToWrite">Weiter: Satz-Diktat →</button>' +
          '</div>';
      } else if (ep.diktatTab === 'diktat') {
        const idx = Math.max(0, Math.min(ep.diktatIdx, d.units.length - 1));
        const u = d.units[idx];
        const wordCnt = String(u.text || '').trim().split(/\s+/).filter(Boolean).length;
        const val = ep.diktatInputs[idx] || '';
        const res = ep.diktatResults[idx];

        body =
          '<div class="work-top">' +
            '<span class="kicker">3 · Diktat · Satz ' + (idx + 1) + ' / ' + d.units.length + '</span>' +
            '<span class="badge tabular-nums">' + wordCnt + (wordCnt === 1 ? ' Wort' : ' Wörter') + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:var(--space-3)">' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnDkNorm">▶ Satz hören</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnDkSlow">🐢 Diktat-Pause ×2</button>' +
              '<button type="button" class="btn btn-sm" id="btnDkStop">■ Stopp</button>' +
            '</div>' +
            tempoBar +
          '</div>' +
          (ep.diktatAudioErr ? '<div class="audio-err" style="margin-bottom:var(--space-3)">' + esc(ep.diktatAudioErr) + '</div>' : '') +
          '<textarea id="dkTa" class="write-ta" lang="de" placeholder="Schreibe auf, was du hörst – auch einzelne Wörter zählen …">' + esc(val) + '</textarea>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:var(--space-3)">' +
            (!res
              ? '<button type="button" class="btn btn-primary btn-sm" id="btnDkCheck">Satz prüfen</button>'
              : '<button type="button" class="btn btn-soft btn-sm" id="btnDkRetry">Noch einmal hören &amp; verbessern</button>') +
            (ep.diktatEmptyHint && !res
              ? '<span style="font-size:12.5px;color:#526b91">Schreibe zuerst auf, was du verstanden hast!</span>' +
                '<button type="button" class="btn btn-sm" id="btnDkSkip">Satz überspringen (0 %)</button>'
              : '') +
          '</div>' +
          (res
            ? '<div class="feedback ' + (res.pct >= 80 ? 'is-good' : 'is-bad') + '">' +
                '<strong>' + res.pct + ' % Treffer</strong>' +
                '<div class="diff-wrap">' +
                  res.rawTokens.map((tk, ti) => '<span class="diff-tok ' + (res.ok[ti] ? 'is-ok' : 'is-miss') + '">' + esc(tk) + '</span>').join('') +
                '</div>' +
              '</div>'
            : '') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-sm" id="btnDkPrev"' + (idx === 0 ? ' disabled' : '') + '>← Vorheriger Satz</button>' +
            (idx < d.units.length - 1
              ? '<button type="button" class="btn btn-primary" id="btnDkNext">Nächster Satz →</button>'
              : '<button type="button" class="btn btn-primary" id="btnDkToRes">Ergebnis ansehen →</button>') +
          '</div>';
      } else {
        let qOk = 0;
        (d.questions || []).forEach((q, qi) => { if (ep.diktatQPick[qi] === q.a) qOk++; });
        const gradedSent = Object.keys(ep.diktatResults).length;
        const allDone = gradedSent >= d.units.length;
        const avgPct = gradedSent
          ? Math.round(Object.values(ep.diktatResults).reduce((s, r) => s + r.pct, 0) / gradedSent)
          : 0;

        body =
          '<div class="work-top"><span class="kicker">4 · Auswertung</span><span class="badge">' + esc(d.level) + '</span></div>' +
          '<div class="hub-grid" style="margin-bottom:var(--space-4)">' +
            '<div class="doc-card" style="margin:0"><div class="kicker">Verständnisfragen</div><div style="font-size:var(--text-xl);font-weight:800;margin-top:4px" class="tabular-nums">' + qOk + ' / ' + (d.questions || []).length + '</div></div>' +
            '<div class="doc-card" style="margin:0"><div class="kicker">Diktat-Genauigkeit</div><div style="font-size:var(--text-xl);font-weight:800;margin-top:4px" class="tabular-nums">' + (gradedSent ? avgPct + ' %' : '—') + ' (' + gradedSent + '/' + d.units.length + ')</div></div>' +
          '</div>' +
          (allDone
            ? '<div class="script-box">' +
                '<b>Kompletter Text zum Nachlesen (freigeschaltet):</b>' +
                d.units.map((u, i) => '<div><b>' + (i + 1) + '.</b> ' + esc(u.text) + '</div>').join('') +
              '</div>'
            : '<div class="empty-box" style="margin:0 0 var(--space-4);padding:20px">' +
                '<div style="font-weight:700;margin-bottom:6px">Kompletter Text noch gesperrt</div>' +
                '<p style="margin:0 auto 14px;max-width:46ch;font-size:13.5px;color:#526b91">Der vollständige Hörtext wird erst sichtbar, wenn du alle Sätze im Diktat geprüft hast (' + gradedSent + ' / ' + d.units.length + ' fertig).</p>' +
                '<button type="button" class="btn btn-primary btn-sm" id="btnDkContinue">Weiter im Diktat →</button>' +
              '</div>') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnDkAgain">Diktat wiederholen</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnDkDone">Weitere Lektion wählen</button>' +
          '</div>';
      }

      app.innerHTML =
        '<div class="page-head ' + levelCls(d.level) + '">' +
          '<h1 class="page-title">' + esc(d.title) + '</h1>' +
          '<span class="badge">' + esc(d.level) + ' · ' + esc(d.tag) + '</span>' +
        '</div>' +
        '<div class="mode-tabs" role="tablist">' +
          '<button type="button" class="mode-tab' + (ep.diktatTab === 'hoeren' ? ' is-active' : '') + '" data-dktab="hoeren">1 · Hören</button>' +
          '<button type="button" class="mode-tab' + (ep.diktatTab === 'fragen' ? ' is-active' : '') + '" data-dktab="fragen">2 · Fragen</button>' +
          '<button type="button" class="mode-tab' + (ep.diktatTab === 'diktat' ? ' is-active' : '') + '" data-dktab="diktat">3 · Diktat</button>' +
          '<button type="button" class="mode-tab' + (ep.diktatTab === 'ergebnis' ? ' is-active' : '') + '" data-dktab="ergebnis">4 · Ergebnis</button>' +
        '</div>' +
        '<section class="work-card">' + body + '</section>';

      app.querySelectorAll('[data-dktab]').forEach(b => {
        b.onclick = () => { ep.diktatTab = b.dataset.dktab; ep.diktatAudioErr = ''; ep.diktatEmptyHint = false; api.render(); };
      });
      app.querySelectorAll('[data-dkrate]').forEach(b => {
        b.onclick = () => {
          ep.diktatRate = Number(b.dataset.dkrate) || 0.85;
          if (activeAudio) applyRate(activeAudio, ep.diktatRate);
          app.querySelectorAll('[data-dkrate]').forEach(x => x.classList.toggle('is-active', x === b));
        };
      });

      if (ep.diktatTab === 'hoeren') {
        document.getElementById('btnDkStoryPlay').onclick = () => {
          ep.diktatAudioErr = '';
          playDiktatNormalStory(
            audioSrc,
            d.units,
            ep.diktatRate,
            pos => {
              ep.diktatStoryPos = pos;
              const stEl = document.getElementById('dkStoryStatus');
              if (stEl) stEl.textContent = pos >= 0 ? ('Satz ' + (pos + 1) + ' / ' + d.units.length) : 'Fertig';
            },
            err => { ep.diktatAudioErr = err; api.render(); }
          );
        };
        document.getElementById('btnDkStoryStop').onclick = () => {
          stopAudio();
          const stEl = document.getElementById('dkStoryStatus');
          if (stEl) stEl.textContent = 'Gestoppt';
        };
        document.getElementById('btnDkToQ').onclick = () => { ep.diktatTab = 'fragen'; api.render(); };
      } else if (ep.diktatTab === 'fragen') {
        app.querySelectorAll('[data-dkq]').forEach(b => {
          b.onclick = () => { ep.diktatQPick[Number(b.dataset.dkq)] = Number(b.dataset.dko); api.render(); };
        });
        document.getElementById('btnDkGradeQ').onclick = () => {
          ep.diktatQGraded = true;
          if (window.DLTracking) {
            let sc = 0;
            (d.questions || []).forEach((q, qi) => { if (ep.diktatQPick[qi] === q.a) sc++; });
            window.DLTracking.log({ area: 'hoeren', level: d.level, action: 'diktat', itemId: d.id + '_q', title: 'Diktat Fragen · ' + d.title, score: sc, total: (d.questions || []).length });
          }
          api.render();
        };
        document.getElementById('btnDkToWrite').onclick = () => { ep.diktatTab = 'diktat'; api.render(); };
      } else if (ep.diktatTab === 'diktat') {
        const idx = Math.max(0, Math.min(ep.diktatIdx, d.units.length - 1));
        const u = d.units[idx];
        const cue = u.cue || [0, 0, 0];
        const ta = document.getElementById('dkTa');
        ta.oninput = () => { ep.diktatInputs[idx] = ta.value; if (ep.diktatEmptyHint && ta.value.trim()) ep.diktatEmptyHint = false; };
        document.getElementById('btnDkNorm').onclick = () => {
          ep.diktatAudioErr = '';
          playDiktatSlice(audioSrc, cue[0], cue[1], ep.diktatRate, err => { ep.diktatAudioErr = err; api.render(); });
        };
        document.getElementById('btnDkSlow').onclick = () => {
          ep.diktatAudioErr = '';
          playDiktatSlice(audioSrc, cue[1], cue[2], ep.diktatRate, err => { ep.diktatAudioErr = err; api.render(); });
        };
        const stp = document.getElementById('btnDkStop');
        if (stp) stp.onclick = () => stopAudio();

        const gradeCurrent = allowEmpty => {
          const txt = (ta.value || '').trim();
          if (!txt && !allowEmpty) {
            ep.diktatEmptyHint = true;
            api.render();
            return;
          }
          ep.diktatEmptyHint = false;
          const m = matchWords(u.text, txt);
          const pct = Math.round(m.ratio * 100);
          ep.diktatResults[idx] = { rawTokens: m.rawTokens, ok: m.ok, pct };
          if (window.DLTracking) {
            window.DLTracking.log({ area: 'hoeren', level: d.level, action: 'diktat', itemId: d.id + '_s' + idx, title: 'Diktat · ' + d.title + ' (Satz ' + (idx + 1) + ')', pct });
          }
          if (pct < 70) {
            addMerk({
              id: 'dk-' + d.id + '-' + idx,
              level: d.level,
              source: 'Diktat · ' + d.title,
              front: 'Satz ' + (idx + 1) + ' (' + d.title + ')',
              back: u.text,
              note: 'Trefferquote: ' + pct + ' %'
            });
          }
          api.render();
        };

        const chkBtn = document.getElementById('btnDkCheck');
        if (chkBtn) chkBtn.onclick = () => gradeCurrent(false);
        const skipBtn = document.getElementById('btnDkSkip');
        if (skipBtn) skipBtn.onclick = () => gradeCurrent(true);
        const retryBtn = document.getElementById('btnDkRetry');
        if (retryBtn) retryBtn.onclick = () => { delete ep.diktatResults[idx]; ep.diktatEmptyHint = false; api.render(); };
        document.getElementById('btnDkPrev').onclick = () => { if (ep.diktatIdx > 0) { ep.diktatIdx--; ep.diktatEmptyHint = false; api.render(); } };
        const nx = document.getElementById('btnDkNext');
        if (nx) nx.onclick = () => { ep.diktatIdx++; ep.diktatEmptyHint = false; api.render(); };
        const tr = document.getElementById('btnDkToRes');
        if (tr) tr.onclick = () => { ep.diktatTab = 'ergebnis'; ep.diktatEmptyHint = false; api.render(); };
      } else {
        const contBtn = document.getElementById('btnDkContinue');
        if (contBtn) {
          contBtn.onclick = () => {
            const firstTodo = d.units.findIndex((_, i) => !ep.diktatResults[i]);
            ep.diktatIdx = firstTodo >= 0 ? firstTodo : 0;
            ep.diktatTab = 'diktat';
            api.render();
          };
        }
        document.getElementById('btnDkAgain').onclick = () => { ep.diktatTab = 'diktat'; ep.diktatIdx = 0; ep.diktatResults = {}; ep.diktatEmptyHint = false; api.render(); };
        document.getElementById('btnDkDone').onclick = () => api.go('hoeren');
      }
    },

    /* ── 5. PRÜFUNG A1 (GOETHE SIMULATION & PT 1 WITH PLAY LIMITS) ────── */
    renderExam(api) {
      const { esc, app } = api;
      const H = window.DL_HOEREN;
      const isFit = ep.examType === 'fit';
      const title = isFit ? 'Goethe-Zertifikat A1 · Simulation' : (H.pt[0] ? H.pt[0].title : 'Prüfungstraining 1');

      const audioMounts = [];
      let body = '';

      if (isFit) {
        const itemsByTeil = t => (H.fit || []).filter(f => f.teil === t);
        if (ep.examTab === 't1' || ep.examTab === 't2' || ep.examTab === 't3') {
          const tNum = Number(ep.examTab.slice(1));
          const list = itemsByTeil(tNum);
          body =
            '<div class="work-top">' +
              '<span class="kicker">Teil ' + tNum + ' · ' + (tNum === 2 ? 'Richtig / Falsch (1× hören)' : 'a, b oder c (2× hören)') + '</span>' +
              '<span class="badge">' + list.filter(x => x.n !== 'Beispiel').length + ' Aufgaben</span>' +
            '</div>' +
            list.map((f, fi) => {
              const isEx = f.n === 'Beispiel';
              const key = 'fit_' + tNum + '_' + fi;
              const picked = isEx ? f.a : ep.examPicks[key];
              const mountId = 'aud_' + key;
              audioMounts.push({ id: mountId, src: f.audio, limit: f.plays, playKey: key });

              const optsHtml = f.pics
                ? '<div class="pic-opts">' +
                    f.opts.map((o, oi) => {
                      let cls = 'pic-opt';
                      if (ep.examGraded || isEx) {
                        if (oi === f.a) cls += ' is-good';
                        else if (oi === picked && oi !== f.a) cls += ' is-bad';
                      } else if (oi === picked) cls += ' is-selected';
                      return '<button type="button" class="' + cls + '"' + (isEx ? ' disabled' : ' data-epick="' + key + '" data-eo="' + oi + '"') + '>' +
                        '<img src="' + esc(f.pics[oi]) + '" alt="' + esc(o) + '">' +
                        '<span>' + 'abc'[oi] + ') ' + esc(o) + '</span>' +
                      '</button>';
                    }).join('') +
                  '</div>'
                : '<div class="opt-stack">' +
                    f.opts.map((o, oi) => {
                      let cls = 'opt-btn';
                      if (ep.examGraded || isEx) {
                        if (oi === f.a) cls += ' is-good';
                        else if (oi === picked && oi !== f.a) cls += ' is-bad';
                      } else if (oi === picked) cls += ' is-selected';
                      return '<button type="button" class="' + cls + '"' + (isEx ? ' disabled' : ' data-epick="' + key + '" data-eo="' + oi + '"') + '>' +
                        (tNum === 2 ? '' : '<strong>' + 'abc'[oi] + ') </strong>') + esc(o) +
                      '</button>';
                    }).join('') +
                  '</div>';

              return '<div class="test-item">' +
                '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + (isEx ? 'Beispiel: ' : f.n + '. ') + esc(f.q) + '</p>' +
                '<div id="' + mountId + '"></div>' +
                optsHtml +
                (ep.examGraded && !isEx
                  ? '<div style="margin-top:10px"><button type="button" class="btn btn-soft btn-sm" data-esc="' + key + '">' + (ep.examOpenScripts[key] ? 'Transkript ausblenden' : 'Transkript') + '</button>' +
                    (ep.examOpenScripts[key] ? '<div class="script-box">' + esc(f.script) + '</div>' : '') + '</div>'
                  : '') +
              '</div>';
            }).join('') +
            '<div class="work-foot">' +
              '<span style="font-size:var(--text-xs);color:var(--ink-subtle)">Prüfungs-Hörlimit aktiv.</span>' +
              (tNum < 3
                ? '<button type="button" class="btn btn-primary" id="btnExamNext">Weiter zu Teil ' + (tNum + 1) + ' →</button>'
                : '<button type="button" class="btn btn-primary" id="btnExamGrade">Abgeben &amp; Auswerten</button>') +
            '</div>';
        } else {
          let pts = 0, tot = 0;
          [1, 2, 3].forEach(tNum => {
            itemsByTeil(tNum).forEach((f, fi) => {
              if (f.n === 'Beispiel') return;
              tot++;
              if (ep.examPicks['fit_' + tNum + '_' + fi] === f.a) pts++;
            });
          });
          body =
            '<div class="work-top"><span class="kicker">Auswertung · Start Deutsch 1</span><span class="badge">' + (pts >= 9 ? 'Bestanden' : 'Weiter üben') + '</span></div>' +
            '<div class="feedback ' + (pts >= 9 ? 'is-good' : 'is-bad') + '" style="font-size:var(--text-base)"><strong>' + pts + ' von ' + tot + ' Punkten</strong> (ab 9 Punkten bestanden).</div>' +
            '<div class="work-foot">' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnExamReview">Antworten &amp; Transkripte ansehen</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnExamReset">Neu starten</button>' +
            '</div>';
        }
      } else {
        // Prüfungstraining 1 (t1 table, t2 pics, t3 rf)
        const P = H.pt[0];
        if (ep.examTab === 't1') {
          body =
            '<div class="work-top"><span class="kicker">Teil 1 · Tabelle ausfüllen (2× hören)</span></div>' +
            P.t1.map((r, ri) => {
              const mountId = 'aud_pt1_' + ri;
              audioMounts.push({ id: mountId, src: r.audio, limit: 2, playKey: 'pt1_' + ri });
              return '<div class="test-item">' +
                '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + esc(r.label) + '</p>' +
                '<div id="' + mountId + '"></div>' +
                '<div class="form-grid">' +
                  r.fields.map((f, fi) => {
                    const k = 'pt1_' + ri + '_' + fi;
                    const val = ep.examInputs[k] || '';
                    const ok = !f.na && checkField(f, val);
                    const cls = 'text-input' + (ep.examGraded && !f.na ? (ok ? ' is-good' : ' is-bad') : '');
                    return '<label class="form-field"><span class="form-label">' + esc(f.lab) + '</span>' +
                      '<div><input type="text" class="' + cls + '"' + (f.na ? ' disabled placeholder="—"' : ' data-einp="' + k + '" value="' + esc(val) + '"') + '>' +
                      (ep.examGraded && !f.na && !ok ? '<div style="font-size:var(--text-xs);color:var(--brand-deep);font-weight:700;margin-top:3px">→ ' + esc(ansDisplay(f)) + '</div>' : '') +
                      '</div></label>';
                  }).join('') +
                '</div>' +
              '</div>';
            }).join('') +
            '<div class="work-foot"><span></span><button type="button" class="btn btn-primary" id="btnExamNext">Weiter zu Teil 2 →</button></div>';
        } else if (ep.examTab === 't2') {
          body =
            '<div class="work-top"><span class="kicker">Teil 2 · a, b oder c (2× hören)</span></div>' +
            P.t2.map((f, fi) => {
              const key = 'pt2_' + fi;
              const picked = ep.examPicks[key];
              const mountId = 'aud_' + key;
              audioMounts.push({ id: mountId, src: f.audio, limit: 2, playKey: key });
              return '<div class="test-item">' +
                '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:10px">' + f.n + '. ' + esc(f.q) + '</p>' +
                '<div id="' + mountId + '"></div>' +
                '<div class="pic-opts">' +
                  f.opts.map((o, oi) => {
                    let cls = 'pic-opt';
                    if (ep.examGraded) {
                      if (oi === f.a) cls += ' is-good';
                      else if (oi === picked && oi !== f.a) cls += ' is-bad';
                    } else if (oi === picked) cls += ' is-selected';
                    return '<button type="button" class="' + cls + '" data-epick="' + key + '" data-eo="' + oi + '">' +
                      (f.pics ? '<img src="' + esc(f.pics[oi]) + '" alt="' + esc(o) + '">' : '') +
                      '<span>' + 'abc'[oi] + ') ' + esc(o) + '</span>' +
                    '</button>';
                  }).join('') +
                '</div>' +
              '</div>';
            }).join('') +
            '<div class="work-foot"><span></span><button type="button" class="btn btn-primary" id="btnExamNext">Weiter zu Teil 3 →</button></div>';
        } else if (ep.examTab === 't3') {
          body =
            '<div class="work-top"><span class="kicker">Teil 3 · Richtig oder Falsch (1× hören)</span></div>' +
            P.t3.map((f, fi) => {
              const mountId = 'aud_pt3_' + fi;
              audioMounts.push({ id: mountId, src: f.audio, limit: 1, playKey: 'pt3_' + fi });
              const stms = f.group ? f.stm : [{ q: f.q, a: f.a }];
              return '<div class="test-item">' +
                '<div id="' + mountId + '"></div>' +
                stms.map((s, si) => {
                  const key = 'pt3_' + fi + '_' + si;
                  const picked = ep.examPicks[key];
                  return '<div style="margin-top:10px">' +
                    '<p class="q-prompt" style="font-size:var(--text-base);margin-bottom:8px">' + esc(s.q) + '</p>' +
                    '<div class="opt-stack">' +
                      ['Richtig', 'Falsch'].map((o, oi) => {
                        let cls = 'opt-btn';
                        if (ep.examGraded) {
                          if (oi === s.a) cls += ' is-good';
                          else if (oi === picked && oi !== s.a) cls += ' is-bad';
                        } else if (oi === picked) cls += ' is-selected';
                        return '<button type="button" class="' + cls + '" data-epick="' + key + '" data-eo="' + oi + '">' + o + '</button>';
                      }).join('') +
                    '</div>' +
                  '</div>';
                }).join('') +
              '</div>';
            }).join('') +
            '<div class="work-foot"><span></span><button type="button" class="btn btn-primary" id="btnExamGrade">Abgeben &amp; Auswerten</button></div>';
        } else {
          let pts = 0, tot = 0;
          P.t1.forEach((r, ri) => r.fields.forEach((f, fi) => { if (!f.na) { tot++; if (checkField(f, ep.examInputs['pt1_' + ri + '_' + fi] || '')) pts++; } }));
          P.t2.forEach((f, fi) => { tot++; if (ep.examPicks['pt2_' + fi] === f.a) pts++; });
          P.t3.forEach((f, fi) => { const stms = f.group ? f.stm : [{ q: f.q, a: f.a }]; stms.forEach((s, si) => { tot++; if (ep.examPicks['pt3_' + fi + '_' + si] === s.a) pts++; }); });
          const pct = Math.round((pts / Math.max(tot, 1)) * 100);
          body =
            '<div class="work-top"><span class="kicker">Auswertung · Prüfungstraining 1</span><span class="badge">' + pct + ' %</span></div>' +
            '<div class="feedback ' + (pct >= 60 ? 'is-good' : 'is-bad') + '" style="font-size:var(--text-base)"><strong>' + pts + ' von ' + tot + ' Punkten (' + pct + ' %)</strong> — ' + (pct >= 60 ? 'bestanden!' : 'noch weiter üben.') + '</div>' +
            '<div class="work-foot">' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnExamReview">Antworten prüfen</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnExamReset">Neu starten</button>' +
            '</div>';
        }
      }

      app.innerHTML =
        '<div class="page-head lvl-a1">' +
          '<h1 class="page-title">' + esc(title) + '</h1>' +
          '<span class="badge">A1 · 3 Teile</span>' +
        '</div>' +
        '<div class="mode-tabs" role="tablist">' +
          '<button type="button" class="mode-tab' + (ep.examTab === 't1' ? ' is-active' : '') + '" data-etab="t1">Teil 1</button>' +
          '<button type="button" class="mode-tab' + (ep.examTab === 't2' ? ' is-active' : '') + '" data-etab="t2">Teil 2</button>' +
          '<button type="button" class="mode-tab' + (ep.examTab === 't3' ? ' is-active' : '') + '" data-etab="t3">Teil 3</button>' +
          '<button type="button" class="mode-tab' + (ep.examTab === 'res' ? ' is-active' : '') + '" data-etab="res">Auswertung</button>' +
        '</div>' +
        '<section class="work-card">' + body + '</section>';

      audioMounts.forEach(m => mountAudioPlayer(m.id, m.src, { limit: m.limit, playKey: m.playKey }));

      app.querySelectorAll('[data-etab]').forEach(b => {
        b.onclick = () => { ep.examTab = b.dataset.etab; api.render(); };
      });
      app.querySelectorAll('[data-epick]').forEach(b => {
        b.onclick = () => {
          if (ep.examGraded) return;
          ep.examPicks[b.dataset.epick] = Number(b.dataset.eo);
          api.render();
        };
      });
      app.querySelectorAll('[data-einp]').forEach(inp => {
        inp.oninput = () => { ep.examInputs[inp.dataset.einp] = inp.value; };
      });
      app.querySelectorAll('[data-esc]').forEach(b => {
        b.onclick = () => { ep.examOpenScripts[b.dataset.esc] = !ep.examOpenScripts[b.dataset.esc]; api.render(); };
      });
      const nx = document.getElementById('btnExamNext');
      if (nx) nx.onclick = () => { ep.examTab = ep.examTab === 't1' ? 't2' : 't3'; api.render(); };
      const gr = document.getElementById('btnExamGrade');
      if (gr) gr.onclick = () => { ep.examGraded = true; ep.examTab = 'res'; api.render(); };
      const rv = document.getElementById('btnExamReview');
      if (rv) rv.onclick = () => { ep.examTab = 't1'; api.render(); };
      const rs = document.getElementById('btnExamReset');
      if (rs) rs.onclick = () => {
        ep.examPicks = {}; ep.examInputs = {}; ep.examPlaysLeft = {}; ep.examGraded = false; ep.examOpenScripts = {}; ep.examTab = 't1';
        api.render();
      };
    },

    /* ── 6. HÖRGESCHICHTEN (9 REAL-MP3 STORIES · MC / TF / ORDER) ─────── */
    renderStory(api) {
      const { esc, app, addMerk } = api;
      const S = (window.DL_HOEREN_STORIES || []).find(x => x.id === ep.storyId);
      if (!S) { api.go('hoeren'); return; }

      const qs = S.questions || [];
      const qi = Math.max(0, Math.min(ep.storyIdx, qs.length - 1));
      const q = qs[qi];
      const pick = ep.storyPicks[qi];
      const graded = !!ep.storyGraded[qi];

      const checkStoryQ = (item, p) => {
        if (item.type === 'mc' || item.type === 'tf') return p === item.answer;
        if (item.type === 'order') return Array.isArray(p) && p.length === item.answer.length && item.answer.every((v, i) => p[i] === v);
        return false;
      };
      const okNow = graded && checkStoryQ(q, pick);
      const typeLabel = q.type === 'mc' ? 'Auswahl' : q.type === 'tf' ? 'Richtig / Falsch' : 'Reihenfolge';

      let qBody = '';
      if (q.type === 'mc') {
        const sList = window.DLShuffledEntries ? window.DLShuffledEntries(q.options, (q.q || q.prompt || '') + '_st') : q.options.map((opt, oi) => ({ opt, oi }));
        qBody = '<div class="opt-stack">' +
          sList.map(({ opt, oi }, di) => {
            let cls = 'opt-btn';
            if (graded) {
              if (oi === q.answer) cls += ' is-good';
              else if (oi === pick && oi !== q.answer) cls += ' is-bad';
            } else if (oi === pick) cls += ' is-selected';
            return '<button type="button" class="' + cls + '" data-stmc="' + oi + '"><strong>' + 'ABCD'[di] + ') </strong>' + esc(opt) + '</button>';
          }).join('') +
        '</div>';
      } else if (q.type === 'tf') {
        qBody = '<div class="opt-stack">' +
          [true, false].map(val => {
            let cls = 'opt-btn';
            if (graded) {
              if (val === q.answer) cls += ' is-good';
              else if (val === pick && val !== q.answer) cls += ' is-bad';
            } else if (val === pick) cls += ' is-selected';
            return '<button type="button" class="' + cls + '" data-sttf="' + (val ? '1' : '0') + '">' + (val ? 'Richtig' : 'Falsch') + '</button>';
          }).join('') +
        '</div>';
      } else {
        const chosen = Array.isArray(pick) ? pick : [];
        const rem = (q.options || []).filter(o => !chosen.includes(o));
        qBody =
          '<div style="margin-bottom:10px;font-size:var(--text-xs);color:var(--ink-secondary);font-weight:600">Tippe die Ereignisse in der richtigen Reihenfolge an (1 → ' + q.answer.length + '):</div>' +
          '<div class="order-slots">' +
            (chosen.length
              ? chosen.map((txt, pos) => {
                  let cls = 'order-chip is-picked';
                  if (graded) cls = 'order-chip ' + (txt === q.answer[pos] ? 'is-good' : 'is-bad');
                  return '<button type="button" class="' + cls + '" data-storm="' + pos + '"><span>' + (pos + 1) + '.</span> ' + esc(txt) + (graded ? '' : ' ×') + '</button>';
                }).join('')
              : '<div style="font-size:var(--text-xs);color:var(--ink-subtle);padding:6px 2px">Noch keine Reihenfolge gewählt …</div>') +
          '</div>' +
          (!graded && rem.length
            ? '<div class="order-bank">' + rem.map(txt => '<button type="button" class="order-chip" data-stoadd="' + esc(txt) + '">' + esc(txt) + '</button>').join('') + '</div>'
            : '') +
          (graded && !okNow
            ? '<div class="feedback is-bad" style="margin-top:10px"><strong>Richtige Reihenfolge:</strong><ol style="margin:6px 0 0;padding-left:18px">' + q.answer.map(a => '<li>' + esc(a) + '</li>').join('') + '</ol></div>'
            : '');
      }

      const dots = qs.map((item, i) => {
        let cls = 'q-dot';
        if (ep.storyGraded[i]) cls += checkStoryQ(item, ep.storyPicks[i]) ? ' is-good' : ' is-bad';
        if (i === qi) cls += ' is-current';
        return '<button type="button" class="' + cls + '" data-stjump="' + i + '">' + (i + 1) + '</button>';
      }).join('');

      app.innerHTML =
        '<div class="page-head ' + levelCls(S.level) + '">' +
          '<h1 class="page-title">' + esc(S.title) + '</h1>' +
          '<span class="badge">' + esc(S.level) + ' · Hörgeschichte</span>' +
        '</div>' +
        '<div id="storyAudioMount"></div>' +
        '<section class="work-card">' +
          '<div class="work-top">' +
            '<span class="kicker">Frage ' + (qi + 1) + ' / ' + qs.length + '</span>' +
            '<span class="badge">' + typeLabel + '</span>' +
          '</div>' +
          '<div class="q-dots">' + dots + '</div>' +
          '<p class="q-prompt" style="margin-top:var(--space-3)">' + esc(q.q) + '</p>' +
          qBody +
          (graded && q.type !== 'order'
            ? '<div class="feedback ' + (okNow ? 'is-good' : 'is-bad') + '"><strong>' + (okNow ? 'Richtig!' : 'Nicht ganz.') + '</strong>' + (!okNow ? ' Lösung: ' + esc(q.type === 'tf' ? (q.answer ? 'Richtig' : 'Falsch') : q.options[q.answer]) : '') + '</div>'
            : '') +
          (graded && q.type === 'order' && okNow ? '<div class="feedback is-good"><strong>Richtige Reihenfolge!</strong></div>' : '') +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-sm" id="btnStQPrev"' + (qi === 0 ? ' disabled' : '') + '>← Zurück</button>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              (q.type === 'order' && !graded && Array.isArray(pick) && pick.length === q.answer.length
                ? '<button type="button" class="btn btn-soft btn-sm" id="btnStOrderCheck">Prüfen</button>'
                : '') +
              (qi < qs.length - 1
                ? '<button type="button" class="btn btn-primary btn-sm" id="btnStQNext">Nächste Frage →</button>'
                : '<button type="button" class="btn btn-primary btn-sm" id="btnStQDone">Zurück zu Hören</button>') +
            '</div>' +
          '</div>' +
        '</section>';

      mountAudioPlayer('storyAudioMount', S.audio, { limit: 0 });

      app.querySelectorAll('[data-stjump]').forEach(b => {
        b.onclick = () => { ep.storyIdx = Number(b.dataset.stjump); api.render(); };
      });
      const answerSimple = val => {
        if (graded) return;
        ep.storyPicks[qi] = val;
        ep.storyGraded[qi] = true;
        if (!checkStoryQ(q, val)) {
          addMerk({
            id: 'hstory-' + S.id + '-' + qi,
            level: S.level,
            source: 'Hörgeschichte · ' + S.title,
            front: q.q,
            back: q.type === 'tf' ? (q.answer ? 'Richtig' : 'Falsch') : q.options[q.answer],
            note: S.title
          });
        }
        api.render();
      };
      app.querySelectorAll('[data-stmc]').forEach(b => { b.onclick = () => answerSimple(Number(b.dataset.stmc)); });
      app.querySelectorAll('[data-sttf]').forEach(b => { b.onclick = () => answerSimple(b.dataset.sttf === '1'); });
      app.querySelectorAll('[data-stoadd]').forEach(b => {
        b.onclick = () => {
          if (graded) return;
          const arr = Array.isArray(ep.storyPicks[qi]) ? ep.storyPicks[qi].slice() : [];
          arr.push(b.dataset.stoadd);
          ep.storyPicks[qi] = arr;
          api.render();
        };
      });
      app.querySelectorAll('[data-storm]').forEach(b => {
        b.onclick = () => {
          if (graded) return;
          const arr = Array.isArray(ep.storyPicks[qi]) ? ep.storyPicks[qi].slice() : [];
          arr.splice(Number(b.dataset.storm), 1);
          ep.storyPicks[qi] = arr;
          api.render();
        };
      });
      const oc = document.getElementById('btnStOrderCheck');
      if (oc) oc.onclick = () => { ep.storyGraded[qi] = true; api.render(); };
      document.getElementById('btnStQPrev').onclick = () => { if (ep.storyIdx > 0) { ep.storyIdx--; api.render(); } };
      const snx = document.getElementById('btnStQNext');
      if (snx) snx.onclick = () => { ep.storyIdx++; api.render(); };
      const sdn = document.getElementById('btnStQDone');
      if (sdn) sdn.onclick = () => api.go('hoeren');
    },

    /* ── 7. PRÜFUNGSTRAINING A2 & B1 (GOETHE A2 · GOETHE/ÖSD B1 · TELC B1) ─ */
    renderExamA2B1(api) {
      const { esc, app, addMerk } = api;
      const EX_LIST = window.DL_HOEREN_EXAMS_A2B1 || [];
      const ex = EX_LIST.find(x => x.id === ep.a2b1ExamId) || EX_LIST[0];
      if (!ex) { api.go('hoeren'); return; }

      const parts = ex.parts || [];
      const pIdx = Math.max(0, Math.min(ep.a2b1PartIdx, parts.length - 1));
      const part = parts[pIdx];

      // Compute total items & answered/correct stats across all parts
      let totalItems = 0, answeredItems = 0, correctItems = 0;
      parts.forEach(p => {
        (p.blocks || []).forEach(bl => {
          (bl.items || []).forEach(it => {
            totalItems++;
            if (typeof ep.a2b1Picks[it.id] === 'number') {
              answeredItems++;
              if (ep.a2b1Picks[it.id] === it.answer) correctItems++;
            }
          });
        });
      });

      const pct = totalItems ? Math.round((correctItems / totalItems) * 100) : 0;
      const passed = pct >= 60;

      const blocksHtml = (part.blocks || []).map((bl, bi) => {
        const scriptOpen = !!ep.a2b1OpenScripts[bl.id];
        const itemsHtml = (bl.items || []).map(it => {
          const picked = ep.a2b1Picks[it.id];
          const isOk = picked === it.answer;
          return '<div class="test-item" style="margin-bottom:14px">' +
            '<p class="q-prompt" style="font-size:15px;margin-bottom:8px">' + esc(it.prompt) + '</p>' +
            '<div class="opt-stack">' +
              (window.DLShuffledEntries ? window.DLShuffledEntries(it.options || [], it.id + it.prompt) : (it.options || []).map((opt, oi) => ({ opt, oi }))).map(({ opt, oi }) => {
                let cls = 'opt-btn';
                if (ep.a2b1Graded) {
                  if (oi === it.answer) cls += ' is-good';
                  else if (oi === picked && oi !== it.answer) cls += ' is-bad';
                } else if (oi === picked) cls += ' is-selected';
                return '<button type="button" class="' + cls + '" data-a2b1q="' + esc(it.id) + '" data-a2b1o="' + oi + '">' + esc(opt) + '</button>';
              }).join('') +
            '</div>' +
            (ep.a2b1Graded && it.explanation
              ? '<div class="feedback ' + (isOk ? 'is-good' : 'is-bad') + '" style="margin-top:8px;padding:10px 12px;font-size:13px"><strong>' + (isOk ? 'Richtig: ' : 'Lösung: ' + esc((it.options || [])[it.answer] || '') + ' — ') + '</strong>' + esc(it.explanation) + '</div>'
              : '') +
          '</div>';
        }).join('');

        return '<div class="doc-card" style="margin-bottom:18px">' +
          (part.blocks.length > 1
            ? '<div class="doc-head"><strong>' + esc(bl.title) + '</strong><span class="badge">' + (part.plays === 1 ? 'NUR 1× hören' : part.plays + '× hören') + '</span></div>'
            : '') +
          '<div id="ha2b1Audio_' + bi + '" style="margin-bottom:14px"></div>' +
          itemsHtml +
          (ep.a2b1Graded
            ? '<div style="margin-top:10px;display:flex;justify-content:flex-end">' +
                '<button type="button" class="btn btn-soft btn-sm" data-a2b1sc="' + esc(bl.id) + '">' + (scriptOpen ? 'Hörtext ausblenden' : 'Hörtext anzeigen') + '</button>' +
              '</div>' +
              (scriptOpen && bl.transcript
                ? '<div class="muster-box" style="margin-top:10px;white-space:pre-wrap;font-size:13.5px;line-height:1.6">' + esc(bl.transcript) + '</div>'
                : '')
            : '') +
        '</div>';
      }).join('');

      app.innerHTML =
        '<div class="page-head ' + levelCls(ex.level) + '">' +
          '<div class="page-head-main">' +
            '<span class="page-eyebrow">Hören · Prüfungstraining ' + esc(ex.level) + ' · ~' + ex.durationMinutes + ' Min.</span>' +
            '<h1 class="page-title">' + esc(ex.title) + '</h1>' +
          '</div>' +
          '<span class="badge tabular-nums">' + answeredItems + ' / ' + totalItems + ' beantwortet</span>' +
        '</div>' +
        '<div class="mode-tabs" role="tablist">' +
          parts.map((p, i) => {
            const pCnt = (p.blocks || []).reduce((s, b) => s + (b.items || []).length, 0);
            return '<button type="button" class="mode-tab' + (i === pIdx ? ' is-active' : '') + '" data-a2b1p="' + i + '">Teil ' + (i + 1) + ' (' + pCnt + ')</button>';
          }).join('') +
        '</div>' +
        (ep.a2b1Graded
          ? '<div class="feedback ' + (passed ? 'is-good' : 'is-bad') + '" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
              '<strong>Gesamtergebnis: ' + correctItems + ' / ' + totalItems + ' richtig (' + pct + ' %)' + (passed ? ' — Bestanden!' : ' — unter 60 % (Fehler in Merkbox gespeichert)') + '</strong>' +
              '<button type="button" class="btn btn-sm" id="btnA2B1Reset">Prüfung neu starten</button>' +
            '</div>'
          : '') +
        '<section class="work-card">' +
          '<div class="work-top">' +
            '<span class="kicker">' + esc(part.title) + '</span>' +
            '<span class="badge">' + (ep.a2b1Graded ? 'Übungsmodus (frei)' : (part.plays === 1 ? 'NUR 1× hören' : part.plays + '× hören')) + '</span>' +
          '</div>' +
          '<p style="margin:0 0 16px;font-size:14.5px;color:#365077;line-height:1.55">' + esc(part.instruction) + '</p>' +
          blocksHtml +
          '<div class="work-foot">' +
            '<button type="button" class="btn btn-sm" id="btnA2B1Prev"' + (pIdx === 0 ? ' disabled' : '') + '>← Vorheriger Teil</button>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              (!ep.a2b1Graded
                ? '<button type="button" class="btn btn-primary" id="btnA2B1Grade">Prüfung auswerten (' + answeredItems + '/' + totalItems + ')</button>'
                : '') +
              (pIdx < parts.length - 1
                ? '<button type="button" class="btn btn-soft" id="btnA2B1Next">Weiter: Teil ' + (pIdx + 2) + ' →</button>'
                : '') +
            '</div>' +
          '</div>' +
        '</section>';

      (part.blocks || []).forEach((bl, bi) => {
        mountAudioPlayer('ha2b1Audio_' + bi, bl.audio, {
          limit: ep.a2b1Graded ? 0 : (part.plays || 2),
          playKey: ex.id + '_' + part.id + '_' + bl.id
        });
      });

      app.querySelectorAll('[data-a2b1p]').forEach(b => {
        b.onclick = () => { ep.a2b1PartIdx = Number(b.dataset.a2b1p); api.render(); };
      });
      app.querySelectorAll('[data-a2b1q]').forEach(b => {
        b.onclick = () => {
          if (ep.a2b1Graded) return;
          ep.a2b1Picks[b.dataset.a2b1q] = Number(b.dataset.a2b1o);
          api.render();
        };
      });
      app.querySelectorAll('[data-a2b1sc]').forEach(b => {
        b.onclick = () => {
          const id = b.dataset.a2b1sc;
          ep.a2b1OpenScripts[id] = !ep.a2b1OpenScripts[id];
          api.render();
        };
      });
      const prevBtn = document.getElementById('btnA2B1Prev');
      if (prevBtn) prevBtn.onclick = () => { if (ep.a2b1PartIdx > 0) { ep.a2b1PartIdx--; api.render(); } };
      const nextBtn = document.getElementById('btnA2B1Next');
      if (nextBtn) nextBtn.onclick = () => { if (ep.a2b1PartIdx < parts.length - 1) { ep.a2b1PartIdx++; api.render(); } };
      const gradeBtn = document.getElementById('btnA2B1Grade');
      if (gradeBtn) {
        gradeBtn.onclick = () => {
          ep.a2b1Graded = true;
          let okAll = 0, totAll = 0;
          parts.forEach(p => {
            (p.blocks || []).forEach(bl => {
              (bl.items || []).forEach(it => {
                totAll++;
                if (ep.a2b1Picks[it.id] === it.answer) okAll++;
                else {
                  addMerk({
                    id: 'ha2b1-' + it.id,
                    level: ex.level,
                    source: 'Hören Prüfung · ' + ex.title,
                    front: it.prompt,
                    back: 'Lösung: ' + ((it.options || [])[it.answer] || ''),
                    note: it.explanation || p.title
                  });
                }
              });
            });
          });
          if (window.DLTracking) {
            window.DLTracking.log({ area: 'hoeren', level: ex.level, action: 'exam', itemId: ex.id, title: ex.title, score: okAll, total: totAll });
          }
          api.render();
        };
      }
      const rstBtn = document.getElementById('btnA2B1Reset');
      if (rstBtn) {
        rstBtn.onclick = () => {
          ep.a2b1Picks = {};
          ep.a2b1Graded = false;
          ep.a2b1OpenScripts = {};
          ep.examPlaysLeft = {};
          ep.a2b1PartIdx = 0;
          api.render();
        };
      }
    }
  };
})();
