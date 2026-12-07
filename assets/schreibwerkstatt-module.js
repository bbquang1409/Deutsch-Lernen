/* Schreibwerkstatt A1–B1 — Native Azure Workspace Module (Satzbau, Übersetzen VN→DE & Schreibstrategien) */
(function () {
  'use strict';

  const STORE_KEY = 'dl_schreibwerkstatt_v1';
  const sw = {
    tab: 'A1',       // 'A1' | 'A2' | 'B1' | 'strategien'
    a1Group: 'all',  // 'all' | 'thema' | 'wortstellung' | 'mischung'
    stratLv: 'A1',
    unitId: null,
    activeInput: null
  };

  let store = { a: {}, r: {}, o: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (raw && typeof raw === 'object') {
      store.a = raw.a || {};
      store.r = raw.r || {};
      store.o = raw.o || {};
    }
  } catch (e) {}

  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function norm(x) {
    return String(x || '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/[„“”"'’.,!?;:()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function toks(x) {
    return norm(x).split(' ').filter(Boolean);
  }

  function lcs(a, b) {
    const n = a.length, m = b.length;
    const d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
      }
    }
    const ia = new Set(), ib = new Set();
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { ia.add(i); ib.add(j); i++; j++; }
      else if (d[i + 1][j] >= d[i][j + 1]) i++;
      else j++;
    }
    return { len: d[0][0], ia, ib };
  }

  function parseTagged(deStr) {
    const re = /\{(te|mo|lo):([^}]+)\}/g;
    const hasTags = re.test(deStr);
    const plain = deStr.replace(/\{(te|mo|lo):([^}]+)\}/g, '$2');
    const html = hasTags
      ? esc(deStr).replace(/\{(te|mo|lo):([^}]+)\}/g, '<span class="sw-tg sw-tg-$1">$2</span>')
      : esc(plain);
    return { plain, html, hasTags };
  }

  function checkSentence(s, text) {
    const parsed = parseTagged(s.de);
    const vars = [parsed.plain, ...(s.alt || [])];
    const t = toks(text);
    if (!t.length) return null;
    let best = null;
    const tSorted = [...t].sort().join(' ');
    vars.forEach(v => {
      const vt = toks(v);
      const r = lcs(t, vt);
      const miss = vt.length - r.len;
      const wrong = t.length - r.len;
      const cost = miss + wrong;
      const sameBag = [...vt].sort().join(' ') === tSorted;
      if (!best || cost < best.cost || (cost === best.cost && sameBag && !best.sameBag)) {
        best = { v, vt, r, miss, wrong, cost, sameBag };
      }
    });
    const exact = best.cost === 0;
    const sameBag = !!best.sameBag;
    const maxLen = Math.max(best.vt.length, t.length);
    const lcsRatio = maxLen ? (best.r.len / maxLen) : 0;
    const longPartial = best.vt.length >= 8 && lcsRatio >= 0.75;
    const p = exact ? 1 : ((sameBag || best.cost <= 2 || longPartial) ? 0.5 : 0);
    const orig = String(text).trim().replace(/[„“”"'’.,!?;:()]/g, ' ').split(/\s+/).filter(Boolean);
    const mv = best.v.replace(/[„“”"'’.,!?;:()]/g, ' ').split(/\s+/).filter(Boolean);
    const caseNote = exact && orig.join(' ') !== mv.join(' ');
    return { p, best, exact, sameBag, caseNote, t, orig, parsed };
  }

  function getData() {
    return window.DL_SCHREIBWERKSTATT || null;
  }

  function findUnit(id) {
    const D = getData();
    if (!D) return null;
    for (const lv of ['A1', 'A2', 'B1']) {
      const idx = (D[lv]?.units || []).findIndex(u => u.id === id);
      if (idx >= 0) return { level: lv, unit: D[lv].units[idx], idx, total: D[lv].units.length, list: D[lv].units };
    }
    return null;
  }

  function unitScore(unit) {
    let sc = 0, attempted = 0;
    unit.sentences.forEach((_, j) => {
      const k = unit.id + '.' + j;
      if (store.r[k] !== undefined) {
        attempted++;
        sc += Number(store.r[k]) || 0;
      }
    });
    return { sc, attempted, total: unit.sentences.length };
  }

  function totalUnitsCount() {
    const D = getData();
    if (!D) return 40;
    return ['A1', 'A2', 'B1'].reduce((s, lv) => s + (D[lv]?.units?.length || 0), 0);
  }

  function renderFeedbackHtml(unitId, j, s, res, showSolutionOnly) {
    const k = unitId + '.' + j;
    const parsed = parseTagged(s.de);
    if (showSolutionOnly) {
      return (
        '<div class="sw-fb sw-fb-info">' +
          '<div class="sw-fb-head">Musterlösung</div>' +
          '<div class="sw-fb-de">' + parsed.html + '</div>' +
          ((s.alt && s.alt.length) ? '<div class="sw-fb-alt">Auch richtig: ' + s.alt.map(esc).join(' · ') + '</div>' : '') +
          '<div class="sw-fb-why">' + s.e + '</div>' +
        '</div>'
      );
    }
    if (!res) {
      return (
        '<div class="sw-fb sw-fb-bad">' +
          '<div class="sw-fb-head">Bitte schreibe zuerst einen deutschen Satz.</div>' +
        '</div>'
      );
    }
    const ov = !!store.o[k];
    const p = ov ? 1 : res.p;
    const cls = p >= 1 ? 'sw-fb-ok' : (p > 0 ? 'sw-fb-part' : 'sw-fb-bad');
    const sameBag = typeof res.sameBag === 'boolean' ? res.sameBag : ([...res.best.vt].sort().join(' ') === [...res.t].sort().join(' '));
    const head = ov
      ? 'Deine Variante: als richtig markiert ✓'
      : (!res.exact && sameBag)
        ? 'Richtige Wörter, aber falsche Reihenfolge (½ Punkt) — prüfe Verbposition & Te · Mo · Lo'
        : res.exact
          ? (res.caseNote ? 'Richtig ✓ (achte auf Groß-/Kleinschreibung und Umlaute)' : 'Richtig ✓')
          : p > 0
            ? 'Fast richtig (½ Punkt)'
            : 'Noch nicht richtig';
    const shown = res.orig.map((w, idx) => res.best.r.ia.has(idx) ? esc(w) : '<span class="sw-wrong-w">' + esc(w) + '</span>').join(' ');
    const miss = res.best.vt.filter((_, idx) => !res.best.r.ib.has(idx));
    const solHtml = (res.best.v === parsed.plain && parsed.hasTags) ? parsed.html : esc(res.best.v);

    return (
      '<div class="sw-fb ' + cls + '">' +
        '<div class="sw-fb-head">' + head + '</div>' +
        (!res.exact ? '<div class="sw-fb-yours">Dein Satz: ' + shown + '</div>' : '') +
        (!res.exact && miss.length ? '<div class="sw-fb-miss">Fehlt oder anders: <strong>' + esc(miss.join(' · ')) + '</strong></div>' : '') +
        '<div class="sw-fb-de">' + solHtml + '</div>' +
        ((s.alt && s.alt.length) ? '<div class="sw-fb-alt">Auch richtig: ' + s.alt.map(esc).join(' · ') + '</div>' : '') +
        '<div class="sw-fb-why">' + s.e + '</div>' +
        ((p < 1 && !ov) ? '<div class="sw-fb-acts"><button type="button" class="btn btn-sm btn-soft" data-sw-ov="' + esc(k) + '">Meine Variante ist richtig</button></div>' : '') +
      '</div>'
    );
  }

  function renderHub(api) {
    const D = getData();
    if (!D) {
      api.app.innerHTML = '<div class="empty-box"><p>Schreibwerkstatt-Daten werden geladen …</p></div>';
      return;
    }

    const a1Cnt = D.A1.units.length;
    const a2Cnt = D.A2.units.length;
    const b1Cnt = D.B1.units.length;
    const isStrat = sw.tab === 'strategien';
    const lvCls = isStrat ? 'is-start' : ('is-lv-' + sw.tab.toLowerCase());

    const headHtml =
      '<div class="page-head ' + lvCls + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Schreiben · Schreibwerkstatt · Satzbau &amp; Übersetzen (VN → DE)</span>' +
          '<h1 class="page-title">' + (isStrat ? 'Ideen &amp; Schreib-Strategien (A1–B1)' : 'Schreibwerkstatt ' + sw.tab + ' (' + D[sw.tab].units.length + ' Übungen)') + '</h1>' +
        '</div>' +
        '<div class="pill-bar" role="group" aria-label="Niveau wählen">' +
          '<button type="button" class="' + (sw.tab === 'A1' ? 'is-active' : '') + '" data-swtab="A1">A1 (' + a1Cnt + ')</button>' +
          '<button type="button" class="' + (sw.tab === 'A2' ? 'is-active' : '') + '" data-swtab="A2">A2 (' + a2Cnt + ')</button>' +
          '<button type="button" class="' + (sw.tab === 'B1' ? 'is-active' : '') + '" data-swtab="B1">B1 (' + b1Cnt + ')</button>' +
          '<button type="button" class="' + (isStrat ? 'is-active' : '') + '" data-swtab="strategien">Ideen &amp; Strategien</button>' +
        '</div>' +
      '</div>';

    let bodyHtml = '';

    if (isStrat) {
      const stData = D.strategien[sw.stratLv] || D.strategien.A1;
      bodyHtml =
        '<div class="sw-subbar">' +
          '<div class="pill-bar" role="group" aria-label="Strategie-Niveau">' +
            ['A1', 'A2', 'B1'].map(lv =>
              '<button type="button" class="' + (sw.stratLv === lv ? 'is-active' : '') + '" data-swstrat="' + lv + '">Strategien ' + lv + '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        '<section class="start-intro" style="margin-bottom:18px">' +
          '<h2 style="margin:0 0 6px;font-size:19px;color:var(--ink-primary)">' + esc(stData.heading) + '</h2>' +
          '<p class="start-intro-lead" style="margin:0">' + esc(stData.lead) + '</p>' +
        '</section>' +
        '<div class="card-grid is-2col" style="margin-bottom:20px">' +
          stData.cards.map(c =>
            '<article class="sw-strat-card">' +
              '<h3>' + esc(c.title) + '</h3>' +
              '<p>' + c.text + '</p>' +
            '</article>'
          ).join('') +
        '</div>' +
        '<div class="sw-cta-row">' +
          '<button type="button" class="btn btn-primary" id="swGoPruefung">Weiter zu Prüfung &amp; Ideen (' + sw.stratLv + ') →</button>' +
          '<button type="button" class="btn btn-soft" id="swGoDrills">Satz-Übungen ' + sw.stratLv + ' starten →</button>' +
        '</div>';
    } else {
      const lvObj = D[sw.tab];
      let units = lvObj.units;
      let filterHtml = '';
      if (sw.tab === 'A1') {
        const cT = units.filter(u => u.group === 'thema').length;
        const cW = units.filter(u => u.group === 'wortstellung').length;
        const cM = units.filter(u => u.group === 'mischung').length;
        filterHtml =
          '<div class="sw-subbar">' +
            '<div class="pill-bar" role="group" aria-label="Bereich filtern">' +
              '<button type="button" class="' + (sw.a1Group === 'all' ? 'is-active' : '') + '" data-swgrp="all">Alle (' + units.length + ')</button>' +
              '<button type="button" class="' + (sw.a1Group === 'thema' ? 'is-active' : '') + '" data-swgrp="thema">Nach Thema (' + cT + ')</button>' +
              '<button type="button" class="' + (sw.a1Group === 'wortstellung' ? 'is-active' : '') + '" data-swgrp="wortstellung">Wortstellung Te·Mo·Lo (' + cW + ')</button>' +
              '<button type="button" class="' + (sw.a1Group === 'mischung' ? 'is-active' : '') + '" data-swgrp="mischung">Mischung (' + cM + ')</button>' +
            '</div>' +
          '</div>';
        if (sw.a1Group !== 'all') {
          units = units.filter(u => u.group === sw.a1Group);
        }
      }

      const solvedTotal = lvObj.units.reduce((acc, u) => acc + unitScore(u).sc, 0);
      const maxTotal = lvObj.units.reduce((acc, u) => acc + u.sentences.length, 0);

      bodyHtml =
        '<section class="start-intro" style="margin-bottom:16px">' +
          '<p class="start-intro-lead" style="margin:0">Übersetze Alltagssätze gezielt vom <strong>Vietnamesischen ins Deutsche</strong>, trainiere Wortstellung &amp; Konnektoren und prüfe sofort Wort für Wort. ' +
          '<span class="badge" style="margin-left:6px">' + String(solvedTotal).replace('.', ',') + ' / ' + maxTotal + ' Punkte</span></p>' +
        '</section>' +
        filterHtml +
        '<section class="group-block">' +
          '<div class="group-block-head"><h2>' + esc(lvObj.label) + '</h2><span>' + units.length + ' Übungen · ' + (units.length * 5) + ' Sätze</span></div>' +
          '<div class="card-grid is-2col">' +
            units.map(u => {
              const st = unitScore(u);
              const passed = st.sc >= st.total && st.total > 0;
              const badgeTxt = st.attempted > 0
                ? (String(st.sc).replace('.', ',') + ' / ' + st.total + ' Pkt.')
                : (st.total + ' Sätze');
              return (
                '<button type="button" class="topic-card' + (passed ? ' is-passed' : '') + '" data-swopen="' + esc(u.id) + '">' +
                  '<div class="topic-card-top">' +
                    '<span class="topic-tile">' + esc(u.no) + '</span>' +
                    '<div>' +
                      '<div class="topic-card-title">' + esc(u.title) + '</div>' +
                      '<div class="topic-card-sub">' + esc(u.focus || '') + '</div>' +
                    '</div>' +
                  '</div>' +
                  '<div class="topic-card-foot">' +
                    '<span class="badge' + (passed ? ' badge-good' : '') + '">' + (passed ? '✓ ' : '') + badgeTxt + '</span>' +
                    '<span>Üben →</span>' +
                  '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</section>';
    }

    api.app.innerHTML = headHtml + bodyHtml;

    api.app.querySelectorAll('[data-swtab]').forEach(b => {
      b.onclick = () => { sw.tab = b.dataset.swtab; sw.unitId = null; renderHub(api); };
    });
    api.app.querySelectorAll('[data-swgrp]').forEach(b => {
      b.onclick = () => { sw.a1Group = b.dataset.swgrp; renderHub(api); };
    });
    api.app.querySelectorAll('[data-swstrat]').forEach(b => {
      b.onclick = () => { sw.stratLv = b.dataset.swstrat; renderHub(api); };
    });
    api.app.querySelectorAll('[data-swopen]').forEach(b => {
      b.onclick = () => {
        sw.unitId = b.dataset.swopen;
        renderUnit(api);
        if (api.syncChrome) api.syncChrome();
        window.scrollTo({ top: 0, behavior: 'instant' });
      };
    });
    const goP = document.getElementById('swGoPruefung');
    if (goP) goP.onclick = () => api.go('schreiben');
    const goD = document.getElementById('swGoDrills');
    if (goD) goD.onclick = () => { sw.tab = sw.stratLv; sw.unitId = null; renderHub(api); };
  }

  function renderUnit(api) {
    const found = findUnit(sw.unitId);
    if (!found) { sw.unitId = null; renderHub(api); return; }
    const { level, unit, idx, total, list } = found;
    const st = unitScore(unit);

    const html =
      '<div class="page-head is-lv-' + level.toLowerCase() + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Schreibwerkstatt · ' + level + ' · Übung ' + (idx + 1) + ' / ' + total + '</span>' +
          '<h1 class="page-title">' + esc(unit.title) + '</h1>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-sm" id="swBackList">← Alle ' + level + '-Übungen</button>' +
        '</div>' +
      '</div>' +

      (unit.rule
        ? '<div class="sw-rule-box"><strong>Merke · ' + esc(unit.focus || level) + '</strong><p>' + unit.rule + '</p></div>'
        : '') +

      '<div class="sw-umlaut-bar" role="group" aria-label="Sonderzeichen einfügen">' +
        '<span class="sw-umlaut-lbl">Sonderzeichen:</span>' +
        ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
          '<button type="button" class="btn btn-sm btn-soft sw-um-btn" data-um="' + ch + '">' + ch + '</button>'
        ).join('') +
        '<span class="sw-score-pill" id="swUnitScore">' + String(st.sc).replace('.', ',') + ' / ' + st.total + ' Punkte</span>' +
      '</div>' +

      '<div class="sw-sent-list">' +
        unit.sentences.map((s, j) => {
          const k = unit.id + '.' + j;
          const val = store.a[k] || '';
          const prevScore = store.r[k];
          const isOk = prevScore >= 1;
          let fbHtml = '';
          if (prevScore !== undefined) {
            const res = checkSentence(s, val);
            fbHtml = renderFeedbackHtml(unit.id, j, s, res, false);
          }
          return (
            '<section class="sw-sent-card' + (isOk ? ' is-done' : '') + '" id="swCard-' + j + '">' +
              '<div class="sw-sent-head">' +
                '<span class="sw-sent-num">' + esc(unit.no) + '.' + (j + 1) + '</span>' +
                '<span class="sw-sent-hint">Vietnamesisch → Deutsch</span>' +
              '</div>' +
              '<p class="sw-sent-vn" lang="vi">' + esc(s.vn) + '</p>' +
              '<textarea class="sw-sent-inp" id="swInp-' + j + '" data-j="' + j + '" rows="2" lang="de" spellcheck="false" autocomplete="off" placeholder="Schreibe den deutschen Satz hier …">' + esc(val) + '</textarea>' +
              '<div class="sw-sent-acts">' +
                '<button type="button" class="btn btn-sm btn-primary" data-swchk="' + j + '">Prüfen</button>' +
                '<button type="button" class="btn btn-sm btn-soft" data-swsol="' + j + '">Lösung anzeigen</button>' +
              '</div>' +
              '<div id="swFb-' + j + '">' + fbHtml + '</div>' +
            '</section>'
          );
        }).join('') +
      '</div>' +

      '<div class="sw-unit-foot">' +
        '<button type="button" class="btn btn-primary" id="swCheckAll">Alle 5 Sätze prüfen</button>' +
        '<button type="button" class="btn btn-soft" id="swResetUnit">Zurücksetzen</button>' +
        '<div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">' +
          (idx > 0 ? '<button type="button" class="btn btn-soft" id="swPrevUnit">← Vorherige</button>' : '') +
          (idx < total - 1 ? '<button type="button" class="btn btn-primary" id="swNextUnit">Nächste Übung →</button>' : '') +
        '</div>' +
      '</div>';

    api.app.innerHTML = html;
    sw.activeInput = document.getElementById('swInp-0');

    function updateUnitScore() {
      const cur = unitScore(unit);
      const el = document.getElementById('swUnitScore');
      if (el) el.textContent = String(cur.sc).replace('.', ',') + ' / ' + cur.total + ' Punkte';
    }

    function bindOverrides(container) {
      container.querySelectorAll('[data-sw-ov]').forEach(btn => {
        btn.onclick = () => {
          const k = btn.dataset.swOv;
          const j = Number(k.split('.').pop());
          store.o[k] = 1;
          store.r[k] = 1;
          saveStore();
          runCheck(j);
        };
      });
    }

    function runCheck(j) {
      const s = unit.sentences[j];
      const k = unit.id + '.' + j;
      const inp = document.getElementById('swInp-' + j);
      const val = inp ? inp.value : '';
      store.a[k] = val;
      const res = checkSentence(s, val);
      const p = !res ? 0 : (store.o[k] ? 1 : res.p);
      store.r[k] = p;
      saveStore();
      const fbEl = document.getElementById('swFb-' + j);
      if (fbEl) {
        fbEl.innerHTML = renderFeedbackHtml(unit.id, j, s, res, false);
        bindOverrides(fbEl);
      }
      const card = document.getElementById('swCard-' + j);
      if (card) card.classList.toggle('is-done', p >= 1);
      updateUnitScore();
    }

    api.app.querySelectorAll('.sw-sent-inp').forEach(ta => {
      ta.onfocus = () => { sw.activeInput = ta; };
      ta.oninput = () => {
        const j = Number(ta.dataset.j);
        const k = unit.id + '.' + j;
        store.a[k] = ta.value;
        delete store.o[k];
        saveStore();
      };
    });

    api.app.querySelectorAll('.sw-um-btn').forEach(btn => {
      btn.onpointerdown = e => e.preventDefault();
      btn.onclick = () => {
        const ta = sw.activeInput || document.getElementById('swInp-0');
        if (!ta) return;
        ta.focus();
        const start = ta.selectionStart || 0;
        const end = ta.selectionEnd || 0;
        ta.setRangeText(btn.dataset.um, start, end, 'end');
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      };
    });

    api.app.querySelectorAll('[data-swchk]').forEach(btn => {
      btn.onclick = () => runCheck(Number(btn.dataset.swchk));
    });

    api.app.querySelectorAll('[data-swsol]').forEach(btn => {
      btn.onclick = () => {
        const j = Number(btn.dataset.swsol);
        const fbEl = document.getElementById('swFb-' + j);
        if (fbEl) fbEl.innerHTML = renderFeedbackHtml(unit.id, j, unit.sentences[j], null, true);
      };
    });

    bindOverrides(api.app);

    const btnAll = document.getElementById('swCheckAll');
    if (btnAll) btnAll.onclick = () => { unit.sentences.forEach((_, j) => runCheck(j)); };

    const btnRst = document.getElementById('swResetUnit');
    if (btnRst) btnRst.onclick = () => {
      unit.sentences.forEach((_, j) => {
        const k = unit.id + '.' + j;
        delete store.a[k];
        delete store.r[k];
        delete store.o[k];
      });
      saveStore();
      renderUnit(api);
    };

    const btnBack = document.getElementById('swBackList');
    if (btnBack) btnBack.onclick = () => { sw.unitId = null; renderHub(api); if (api.syncChrome) api.syncChrome(); };

    const btnPrev = document.getElementById('swPrevUnit');
    if (btnPrev) btnPrev.onclick = () => { sw.unitId = list[idx - 1].id; renderUnit(api); if (api.syncChrome) api.syncChrome(); window.scrollTo({ top: 0, behavior: 'instant' }); };

    const btnNext = document.getElementById('swNextUnit');
    if (btnNext) btnNext.onclick = () => { sw.unitId = list[idx + 1].id; renderUnit(api); if (api.syncChrome) api.syncChrome(); window.scrollTo({ top: 0, behavior: 'instant' }); };
  }

  window.DLSchreibwerkstattModule = {
    count: totalUnitsCount,
    inUnit() {
      return Boolean(sw.unitId);
    },
    closeUnit(api) {
      sw.unitId = null;
      if (api) {
        renderHub(api);
        if (api.syncChrome) api.syncChrome();
      }
    },
    getCrumb() {
      if (sw.unitId) {
        const found = findUnit(sw.unitId);
        if (found) return 'Schreiben / Schreibwerkstatt / ' + found.unit.title;
      }
      return 'Schreiben / Schreibwerkstatt';
    },
    openLevel(lv) {
      sw.tab = lv || 'A1';
      sw.unitId = null;
    },
    render(api) {
      if (sw.unitId) renderUnit(api);
      else renderHub(api);
    }
  };
})();
