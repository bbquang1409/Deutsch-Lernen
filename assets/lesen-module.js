/* ==========================================================================
   Deutsch-Lernen Studio v2 — Lesen Module (35 Texts + 3 Prüfung Lesen)
   Follows quang-ui-design v2.2 Split-Pane Reading & Exam Focus Standard:
     - Desktop: Split-Pane (Lesetext 16px/1.7/66ch left | Aufgaben right)
     - Mobile: Calm Text <-> Aufgaben switcher
     - Supports all 3 question types: mc, tf (Richtig/Falsch), order (Reihenfolge)
   ========================================================================== */
window.DLLesenModule = (function () {
  'use strict';

  const ep = {
    level: 'start',     // start | Alle | A1 | A2 | B1
    tab: 'texte',       // texte | pruefung
    search: '',
    activeId: null,
    qIdx: 0,
    mobilePane: 'text', // text | tasks
    picks: {},          // { qIdx: number | boolean | string[] }
    graded: {},         // { qIdx: true } (practice mode)
    examGraded: false,
    timerSec: 0,
    timerInt: null
  };

  function stopTimer() {
    if (ep.timerInt) clearInterval(ep.timerInt);
    ep.timerInt = null;
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }

  function startTimer(minutes) {
    stopTimer();
    ep.timerSec = (minutes || 10) * 60;
    ep.timerInt = setInterval(() => {
      if (ep.timerSec > 0) ep.timerSec--;
      const el = document.getElementById('lesenTimer');
      if (el) {
        el.textContent = fmtTime(ep.timerSec);
        el.classList.toggle('is-low', ep.timerSec <= 120);
      }
      if (ep.timerSec <= 0) stopTimer();
    }, 1000);
  }

  function matchesLevel(itemLevel, filter) {
    if (filter === 'Alle') return true;
    if (filter === 'A1') return itemLevel === 'A1' || itemLevel === 'A1+';
    return itemLevel === filter;
  }

  function levelCls(lv, isExam) {
    if (isExam) return 'lvl-exam';
    const k = String(lv || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (k === 'a1' || k === 'a1plus') return 'lvl-a1';
    if (k === 'a1a2') return 'lvl-a1a2';
    if (k === 'a2') return 'lvl-a2';
    if (k === 'b1') return 'lvl-b1';
    if (k === 'b2') return 'lvl-b2';
    if (k === 'c1') return 'lvl-c1';
    return 'is-start';
  }

  function levelBarsHtml(lv, isExam) {
    const map = { 'A1': 1, 'A1+': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5 };
    const n = isExam ? 4 : (map[lv] || 2);
    let s = '<span class="level-bars" aria-hidden="true">';
    for (let i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="is-on"' : '') + '></i>';
    return s + '</span>';
  }

  function isCorrect(q, pick) {
    if (q.type === 'mc') return pick === q.answer;
    if (q.type === 'tf') return pick === q.answer;
    if (q.type === 'order') {
      if (!Array.isArray(pick) || pick.length !== q.answer.length) return false;
      return q.answer.every((val, i) => pick[i] === val);
    }
    return false;
  }

  function isAnswered(q, pick) {
    if (q.type === 'mc') return typeof pick === 'number';
    if (q.type === 'tf') return typeof pick === 'boolean';
    if (q.type === 'order') return Array.isArray(pick) && pick.length === q.answer.length;
    return false;
  }

  function openLesson(id, api) {
    const L = (window.DL_LESEN || []).find(x => x.id === id);
    if (!L) return;
    stopTimer();
    ep.activeId = id;
    ep.qIdx = 0;
    ep.mobilePane = 'text';
    ep.picks = {};
    ep.graded = {};
    ep.examGraded = false;
    if (L.exam) startTimer(L.minutes || 10);
    if (window.DLTracking) window.DLTracking.log({ area: 'lesen', level: L.level, action: 'open', itemId: L.id, title: L.title });
    api.go('lesen-item');
  }

  function renderQuestionBody(q, qi, pick, isGraded, esc) {
    if (q.type === 'mc') {
      const list = window.DLShuffledEntries ? window.DLShuffledEntries(q.options || [], (q.q || q.prompt || '') + '_' + qi) : (q.options || []).map((opt, oi) => ({ opt, oi }));
      return '<div class="opt-stack">' +
        list.map(({ opt, oi }, di) => {
          let cls = 'opt-btn';
          if (isGraded) {
            if (oi === q.answer) cls += ' is-good';
            else if (oi === pick && oi !== q.answer) cls += ' is-bad';
          } else if (oi === pick) cls += ' is-selected';
          return '<button type="button" class="' + cls + '" data-lmc="' + oi + '">' +
            '<strong>' + 'ABCD'[di] + ') </strong>' + esc(opt) +
          '</button>';
        }).join('') +
      '</div>';
    }

    if (q.type === 'tf') {
      return '<div class="opt-stack">' +
        [true, false].map(val => {
          let cls = 'opt-btn';
          if (isGraded) {
            if (val === q.answer) cls += ' is-good';
            else if (val === pick && val !== q.answer) cls += ' is-bad';
          } else if (val === pick) cls += ' is-selected';
          return '<button type="button" class="' + cls + '" data-ltf="' + (val ? '1' : '0') + '">' +
            (val ? 'Richtig' : 'Falsch') +
          '</button>';
        }).join('') +
      '</div>';
    }

    // type === 'order'
    const chosen = Array.isArray(pick) ? pick : [];
    const remaining = (q.options || []).filter(o => !chosen.includes(o));
    return '<div style="margin-bottom:10px;font-size:var(--text-xs);color:var(--ink-secondary);font-weight:600">Tippe die Ereignisse in der richtigen Reihenfolge an (1 → ' + q.answer.length + '):</div>' +
      '<div class="order-slots">' +
        (chosen.length
          ? chosen.map((txt, pos) => {
              let cls = 'order-chip is-picked';
              if (isGraded) cls = 'order-chip ' + (txt === q.answer[pos] ? 'is-good' : 'is-bad');
              return '<button type="button" class="' + cls + '" data-lorm="' + pos + '"><span>' + (pos + 1) + '.</span> ' + esc(txt) + (isGraded ? '' : ' ×') + '</button>';
            }).join('')
          : '<div style="font-size:var(--text-xs);color:var(--ink-subtle);padding:6px 2px">Noch keine Reihenfolge gewählt …</div>') +
      '</div>' +
      (!isGraded && remaining.length
        ? '<div class="order-bank">' +
            remaining.map(txt =>
              '<button type="button" class="order-chip" data-loadd="' + esc(txt) + '">' + esc(txt) + '</button>'
            ).join('') +
          '</div>'
        : '') +
      (isGraded && !isCorrect(q, chosen)
        ? '<div class="feedback is-bad" style="margin-top:10px"><strong>Richtige Reihenfolge:</strong><ol style="margin:6px 0 0;padding-left:18px">' +
            q.answer.map(a => '<li>' + esc(a) + '</li>').join('') +
          '</ol></div>'
        : '');
  }

  return {
    stopTimer,

    resetStart() {
      ep.level = 'start';
      ep.tab = 'texte';
      ep.search = '';
    },

    openTab(tab, level) {
      ep.tab = tab || 'texte';
      ep.level = level || (tab === 'pruefung' ? 'Alle' : 'Alle');
      ep.search = '';
    },

    getTab() {
      return ep.tab;
    },

    getStats() {
      const list = window.DL_LESEN || [];
      return {
        total: list.length,
        texts: list.filter(x => !x.exam).length,
        exams: list.filter(x => x.exam).length
      };
    },

    search(q, api) {
      const list = window.DL_LESEN || [];
      const hits = [];
      for (const item of list) {
        if (item.title.toLowerCase().includes(q) || (item.level || '').toLowerCase().includes(q)) {
          hits.push({
            kind: item.exam ? 'Lesen-Prüfung' : 'Lesen',
            level: item.level,
            title: item.title,
            sub: item.questions.length + ' Fragen',
            action: () => openLesson(item.id, api)
          });
        }
      }
      return hits;
    },

    getCrumb(view) {
      if (view === 'lesen') return 'Lesen';
      if (view === 'lesen-item') {
        const L = (window.DL_LESEN || []).find(x => x.id === ep.activeId);
        return 'Lesen / ' + (L ? L.title : '');
      }
      return '';
    },

    render(view, api) {
      if (view !== 'lesen-item') stopTimer();
      if (view === 'lesen') return this.renderList(api);
      if (view === 'lesen-item') return this.renderLesson(api);
    },

    renderList(api) {
      const { st, esc, app } = api;
      const all = window.DL_LESEN || [];
      const passed = st.passedLesen || [];
      const isStart = ep.level === 'start';

      const headCls = isStart ? 'is-start' : levelCls(ep.level, ep.tab === 'pruefung');
      const headHtml =
        '<div class="page-head ' + headCls + '">' +
          '<div class="page-head-main">' +
            '<span class="page-eyebrow">Lesen · Split-Pane · Detailverstehen · Prüfung</span>' +
            '<h1 class="page-title">' + (isStart ? 'Lesen-Studio (' + all.length + ' Texte &amp; Prüfungen)' : 'Lesen' + (ep.level === 'Alle' ? ' (Alle Niveaus)' : ' · ' + ep.level)) + '</h1>' +
          '</div>' +
          '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
            '<button type="button" class="' + (isStart ? 'is-active' : '') + '" data-llv="start">Übersicht</button>' +
            ['Alle', 'A1', 'A2', 'B1', 'B2'].map(lv =>
              '<button type="button" class="' + (ep.level === lv ? 'is-active' : '') + '" data-llv="' + lv + '">' + (lv === 'A1' ? 'A1 / A1+' : lv) + '</button>'
            ).join('') +
          '</div>' +
        '</div>';

      if (isStart) {
        const cntFor = lv => all.filter(x => !x.exam && matchesLevel(x.level, lv)).length;
        const b2Cnt = all.filter(x => x.level === 'B2').length;
        const examCnt = all.filter(x => x.exam).length;
        const lvCards = [
          { lv: 'A1', tab: 'texte', title: 'Lesetexte A1 / A1+', sub: 'Kurze Alltagstexte, E-Mails, Schilder und Geschichten mit 10 gezielten Aufgaben pro Text.', badge: cntFor('A1') + ' Texte' },
          { lv: 'A2', tab: 'texte', title: 'Lesetexte A2', sub: 'Längere Berichte, Briefe, Erfahrungsberichte und Alltagssituationen für sicheres Leseverstehen.', badge: cntFor('A2') + ' Texte' },
          { lv: 'B1', tab: 'texte', title: 'Lesetexte B1', sub: 'Anspruchsvollere Artikel und Sachtexte zu Arbeit, Gesellschaft, Gesundheit und Digitalisierung.', badge: cntFor('B1') + ' Texte' },
          { lv: 'B2', tab: 'pruefung', title: 'Prüfungstraining B2 (Goethe · telc · ÖSD)', sub: 'Originalnahe B2-Lesemodule (Forum, Satzlücken, Presse, Sprachbausteine & Anzeigen) mit Timer.', badge: b2Cnt + ' B2-Module' },
          { lv: 'Alle', tab: 'pruefung', title: 'Alle Leseprüfungen (mit Timer)', sub: 'Zeitbegrenzte Leseprüfungen im Prüfungsformat — alle Aufgaben lösen und gemeinsam auswerten.', badge: examCnt + ' Prüfungen' }
        ];
        app.innerHTML = headHtml +
          '<section class="start-intro">' +
            '<p class="start-intro-lead">Jeder Lesetext öffnet sich im ruhigen <strong>Split-Pane-Lesemodus</strong>: links bleibt der Text immer im Blick, rechts beantwortest du Multiple-Choice-, Richtig/Falsch- und Reihenfolge-Aufgaben.</p>' +
            '<div class="start-steps">' +
              '<div class="start-step"><span class="start-step-num">1 · Global lesen</span><strong>Erst den Zusammenhang erfassen</strong><span>Text in angenehmer Breite lesen, ohne zwischen Text und Fragen hin- und herzuscrollen.</span></div>' +
              '<div class="start-step"><span class="start-step-num">2 · Gezielt prüfen</span><strong>3 Aufgabenformate pro Text</strong><span>Multiple Choice, Richtig/Falsch und Ereignis-Reihenfolge trainieren echtes Textverständnis.</span></div>' +
              '<div class="start-step"><span class="start-step-num">3 · Prüfungssimulation</span><strong>Zeitmanagement üben</strong><span>Prüfungstexte mit laufendem Timer lösen — Fehler landen direkt in deiner Merkbox.</span></div>' +
            '</div>' +
          '</section>' +
          '<section class="group-block">' +
            '<div class="group-block-head"><h2>Niveau oder Prüfung wählen</h2><span>' + all.length + ' Einheiten</span></div>' +
            '<div class="card-grid is-2col">' +
              lvCards.map(c => {
                const isEx = c.tab === 'pruefung';
                return '<button type="button" class="level-card ' + levelCls(c.lv, isEx) + '" data-lstart="' + c.lv + '" data-lstab="' + c.tab + '">' +
                  '<div class="level-card-band">' +
                    '<div class="level-card-band-left">' +
                      '<span class="level-chip">' + (isEx ? 'PR' : c.lv) + '</span>' +
                      '<span class="level-card-heading">' + esc(c.title) + '</span>' +
                    '</div>' +
                    levelBarsHtml(c.lv, isEx) +
                  '</div>' +
                  '<div class="level-card-body">' +
                    '<div class="level-card-sub">' + esc(c.sub) + '</div>' +
                    '<div class="level-card-foot"><span class="badge">' + esc(c.badge) + '</span><span>Öffnen →</span></div>' +
                  '</div>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</section>';

        app.querySelectorAll('[data-llv]').forEach(b => {
          b.onclick = () => { ep.level = b.dataset.llv; api.render(); };
        });
        app.querySelectorAll('[data-lstart]').forEach(b => {
          b.onclick = () => { ep.level = b.dataset.lstart; ep.tab = b.dataset.lstab; api.render(); };
        });
        return;
      }

      if (ep.level === 'B2' && ep.tab === 'texte' && !all.some(x => !x.exam && x.level === 'B2')) ep.tab = 'pruefung';
      const byTab = all.filter(x => (ep.tab === 'pruefung' ? x.exam : !x.exam));
      const q = ep.search.trim().toLowerCase();
      const shown = byTab.filter(x =>
        matchesLevel(x.level, ep.level) &&
        (!q || x.title.toLowerCase().includes(q))
      );

      app.innerHTML =
        headHtml +

        '<div class="mode-tabs" role="tablist">' +
          '<button type="button" class="mode-tab' + (ep.tab === 'texte' ? ' is-active' : '') + '" data-ltab="texte">1 · Lesetexte (' + all.filter(x => !x.exam).length + ')</button>' +
          '<button type="button" class="mode-tab' + (ep.tab === 'pruefung' ? ' is-active' : '') + '" data-ltab="pruefung">2 · Prüfung Lesen (' + all.filter(x => x.exam).length + ')</button>' +
        '</div>' +

        (ep.tab === 'texte'
          ? '<input id="lesenSearch" class="text-input" style="margin-bottom:var(--space-3);font-size:var(--text-sm)" type="search" value="' + esc(ep.search) + '" placeholder="Lesetext suchen …">'
          : '') +

        '<section class="topic-group">' +
          '<div class="topic-group-head">' + (ep.tab === 'pruefung' ? 'Zeitbegrenzte Leseprüfungen' : 'Leseverstehen · ' + shown.length + ' Texte') + '</div>' +
          (shown.length
            ? shown.map((item, idx) => {
                const ok = passed.includes(item.id);
                return '<button type="button" class="topic-row" data-lopen="' + item.id + '">' +
                  '<div class="topic-row-main"><span class="topic-name">' + (idx + 1) + '. ' + esc(item.title) + '</span>' +
                    '<span class="topic-sub">' + (item.exam ? (item.minutes || 10) + ' Min. · Prüfungssimulation' : 'Multiple Choice · Richtig/Falsch · Reihenfolge') + '</span>' +
                  '</div>' +
                  '<div class="topic-meta">' +
                    (ok ? '<span class="badge badge-dark">✓</span>' : '') +
                    '<span class="badge">' + esc(item.level) + '</span>' +
                    '<span class="badge tabular-nums">' + item.questions.length + ' Fr.</span>' +
                    '<span>→</span>' +
                  '</div>' +
                '</button>';
              }).join('')
            : '<div style="padding:18px;font-size:var(--text-sm);color:var(--ink-subtle)">Keine passenden Texte auf diesem Niveau.</div>') +
        '</section>';

      app.querySelectorAll('[data-llv]').forEach(b => {
        b.onclick = () => { ep.level = b.dataset.llv; api.render(); };
      });
      app.querySelectorAll('[data-ltab]').forEach(b => {
        b.onclick = () => { ep.tab = b.dataset.ltab; api.render(); };
      });
      const ls = document.getElementById('lesenSearch');
      if (ls) {
        ls.oninput = e => {
          ep.search = e.target.value;
          api.render();
          const f = document.getElementById('lesenSearch');
          if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
        };
      }
      app.querySelectorAll('[data-lopen]').forEach(b => {
        b.onclick = () => openLesson(b.dataset.lopen, api);
      });
    },

    renderLesson(api) {
      const { st, esc, app, save, speakDe, addMerk } = api;
      const L = (window.DL_LESEN || []).find(x => x.id === ep.activeId);
      if (!L) { api.go('lesen'); return; }

      const qs = L.questions || [];
      const qi = Math.max(0, Math.min(ep.qIdx, qs.length - 1));
      const q = qs[qi];
      const pick = ep.picks[qi];
      const gradedNow = L.exam ? ep.examGraded : !!ep.graded[qi];
      const okNow = gradedNow && isCorrect(q, pick);

      let totalRight = 0;
      if (ep.examGraded || Object.keys(ep.graded).length === qs.length) {
        qs.forEach((item, i) => { if (isCorrect(item, ep.picks[i])) totalRight++; });
      }

      const paragraphs = String(L.text || '').split(/\n\s*\n/).filter(Boolean);
      const typeLabel = q.type === 'mc' ? 'Auswahl' : q.type === 'tf' ? 'Richtig / Falsch' : 'Reihenfolge';

      const navDots = qs.map((item, i) => {
        let cls = 'q-dot';
        const g = L.exam ? ep.examGraded : !!ep.graded[i];
        if (g) cls += isCorrect(item, ep.picks[i]) ? ' is-good' : ' is-bad';
        else if (isAnswered(item, ep.picks[i])) cls += ' is-answered';
        if (i === qi) cls += ' is-current';
        return '<button type="button" class="' + cls + '" data-lqjump="' + i + '">' + (i + 1) + '</button>';
      }).join('');

      app.innerHTML =
        '<div class="lesen-shell">' +
          '<div class="page-head ' + levelCls(L.level, !!L.exam) + '">' +
            '<h1 class="page-title">' + esc(L.title) + '</h1>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
              '<span class="badge">' + esc(L.level) + (L.exam ? ' · Prüfung' : ' · Lesen') + '</span>' +
              (L.exam ? '<span class="exam-timer' + (ep.timerSec <= 120 ? ' is-low' : '') + '" id="lesenTimer" style="background:var(--brand-deep);color:#fff">' + fmtTime(ep.timerSec) + '</span>' : '') +
            '</div>' +
          '</div>' +

          '<div class="mobile-split-toggle">' +
            '<div class="mode-tabs" style="margin-bottom:var(--space-3)">' +
              '<button type="button" class="mode-tab' + (ep.mobilePane === 'text' ? ' is-active' : '') + '" data-mpane="text">Lesetext</button>' +
              '<button type="button" class="mode-tab' + (ep.mobilePane === 'tasks' ? ' is-active' : '') + '" data-mpane="tasks">Aufgaben (' + (qi + 1) + '/' + qs.length + ')</button>' +
            '</div>' +
          '</div>' +

          '<div class="lesen-split">' +
            '<article class="work-card reading-pane' + (ep.mobilePane === 'tasks' ? ' is-mobile-hidden' : '') + '">' +
              '<div class="work-top">' +
                '<span class="kicker">Lesetext</span>' +
                (!L.exam ? '<button type="button" class="btn btn-soft btn-sm" id="btnReadAloud">🔊 Vorlesen</button>' : '<span class="badge">Prüfungsmodus</span>') +
              '</div>' +
              '<div class="reading-passage">' +
                paragraphs.map(p => '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('') +
              '</div>' +
            '</article>' +

            '<section class="work-card task-pane' + (ep.mobilePane === 'text' ? ' is-mobile-hidden' : '') + '">' +
              '<div class="work-top">' +
                '<span class="kicker">Frage ' + (qi + 1) + ' / ' + qs.length + '</span>' +
                '<span class="badge">' + typeLabel + '</span>' +
              '</div>' +

              '<div class="q-dots" aria-label="Fragenauswahl">' + navDots + '</div>' +

              '<p class="q-prompt" style="margin-top:var(--space-3)">' + esc(q.q) + '</p>' +

              renderQuestionBody(q, qi, pick, gradedNow, esc) +

              (gradedNow && q.type !== 'order'
                ? '<div class="feedback ' + (okNow ? 'is-good' : 'is-bad') + '"><strong>' +
                    (okNow ? 'Richtig!' : 'Nicht ganz.') + '</strong>' +
                    (!okNow ? ' Lösung: ' + esc(q.type === 'tf' ? (q.answer ? 'Richtig' : 'Falsch') : q.options[q.answer]) : '') +
                  '</div>'
                : '') +

              (gradedNow && q.type === 'order' && okNow
                ? '<div class="feedback is-good"><strong>Richtige Reihenfolge!</strong></div>'
                : '') +

              (L.exam && ep.examGraded
                ? '<div class="feedback ' + (totalRight >= Math.ceil(qs.length * 0.6) ? 'is-good' : 'is-bad') + '" style="margin-top:var(--space-3)"><strong>Gesamtergebnis: ' + totalRight + ' / ' + qs.length + ' richtig.</strong></div>'
                : '') +

              '<div class="work-foot">' +
                '<button type="button" class="btn btn-sm" id="btnLPrev"' + (qi === 0 ? ' disabled' : '') + '>← Zurück</button>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
                  (!L.exam && !gradedNow && isAnswered(q, pick)
                    ? '<button type="button" class="btn btn-soft btn-sm" id="btnLCheck">Prüfen</button>'
                    : '') +
                  (L.exam && !ep.examGraded
                    ? '<button type="button" class="btn btn-soft btn-sm" id="btnLExamGrade">Prüfung abgeben</button>'
                    : '') +
                  (qi < qs.length - 1
                    ? '<button type="button" class="btn btn-primary btn-sm" id="btnLNext">Weiter →</button>'
                    : (!L.exam
                        ? '<button type="button" class="btn btn-primary btn-sm" id="btnLDone">Zur Übersicht</button>'
                        : '<button type="button" class="btn btn-primary btn-sm" id="btnLRetry">Neu starten</button>')) +
                '</div>' +
              '</div>' +
            '</section>' +
          '</div>' +
        '</div>';

      app.querySelectorAll('[data-mpane]').forEach(b => {
        b.onclick = () => { ep.mobilePane = b.dataset.mpane; api.render(); };
      });
      const ra = document.getElementById('btnReadAloud');
      if (ra) ra.onclick = () => speakDe(L.text);

      app.querySelectorAll('[data-lqjump]').forEach(b => {
        b.onclick = () => { ep.qIdx = Number(b.dataset.lqjump); api.render(); };
      });

      const handleAnswer = val => {
        if (gradedNow) return;
        ep.picks[qi] = val;
        if (!L.exam && q.type !== 'order') {
          ep.graded[qi] = true;
          if (!isCorrect(q, val)) {
            addMerk({
              id: 'lesen-' + L.id + '-' + qi,
              level: L.level,
              source: 'Lesen · ' + L.title,
              front: q.q,
              back: q.type === 'tf' ? (q.answer ? 'Richtig' : 'Falsch') : q.options[q.answer],
              note: L.title
            });
          }
          if (Object.keys(ep.graded).length === qs.length) {
            st.passedLesen = st.passedLesen || [];
            if (!st.passedLesen.includes(L.id)) { st.passedLesen.push(L.id); save(); }
            if (window.DLTracking) {
              const okAll = qs.filter((q2, i2) => isCorrect(q2, ep.picks[i2])).length;
              window.DLTracking.log({ area: 'lesen', level: L.level, action: 'check', itemId: L.id, title: L.title, score: okAll, total: qs.length });
            }
          }
        }
        api.render();
      };

      app.querySelectorAll('[data-lmc]').forEach(b => {
        b.onclick = () => handleAnswer(Number(b.dataset.lmc));
      });
      app.querySelectorAll('[data-ltf]').forEach(b => {
        b.onclick = () => handleAnswer(b.dataset.ltf === '1');
      });
      app.querySelectorAll('[data-loadd]').forEach(b => {
        b.onclick = () => {
          if (gradedNow) return;
          const cur = Array.isArray(ep.picks[qi]) ? ep.picks[qi].slice() : [];
          cur.push(b.dataset.loadd);
          ep.picks[qi] = cur;
          api.render();
        };
      });
      app.querySelectorAll('[data-lorm]').forEach(b => {
        b.onclick = () => {
          if (gradedNow) return;
          const cur = Array.isArray(ep.picks[qi]) ? ep.picks[qi].slice() : [];
          cur.splice(Number(b.dataset.lorm), 1);
          ep.picks[qi] = cur;
          api.render();
        };
      });

      const chk = document.getElementById('btnLCheck');
      if (chk) {
        chk.onclick = () => {
          ep.graded[qi] = true;
          if (Object.keys(ep.graded).length === qs.length) {
            st.passedLesen = st.passedLesen || [];
            if (!st.passedLesen.includes(L.id)) { st.passedLesen.push(L.id); save(); }
            if (window.DLTracking) {
              const okAll = qs.filter((q2, i2) => isCorrect(q2, ep.picks[i2])).length;
              window.DLTracking.log({ area: 'lesen', level: L.level, action: 'check', itemId: L.id, title: L.title, score: okAll, total: qs.length });
            }
          }
          api.render();
        };
      }
      const eg = document.getElementById('btnLExamGrade');
      if (eg) {
        eg.onclick = () => {
          ep.examGraded = true;
          stopTimer();
          st.passedLesen = st.passedLesen || [];
          if (!st.passedLesen.includes(L.id)) { st.passedLesen.push(L.id); save(); }
          if (window.DLTracking) {
            const okEx = qs.filter((q2, i2) => isCorrect(q2, ep.picks[i2])).length;
            window.DLTracking.log({ area: 'lesen', level: L.level, action: 'exam', itemId: L.id, title: L.title, score: okEx, total: qs.length });
          }
          api.render();
        };
      }
      document.getElementById('btnLPrev').onclick = () => { if (ep.qIdx > 0) { ep.qIdx--; api.render(); } };
      const nx = document.getElementById('btnLNext');
      if (nx) nx.onclick = () => { ep.qIdx++; api.render(); };
      const dn = document.getElementById('btnLDone');
      if (dn) dn.onclick = () => api.go('lesen');
      const rt = document.getElementById('btnLRetry');
      if (rt) rt.onclick = () => openLesson(L.id, api);
    }
  };
})();
