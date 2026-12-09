/* ==========================================================================
   Deutsch-Lernen Studio v2 — Wortschatz Extended Trainer & 4 Standalone Views
   Provides inside every Wortschatz topic (57 topics A1–C1):
     - Lückentext (v1 extracted questions + B2/C1 cloze lessons + word bank)
     - Zuordnung (v1 pairs + Wort ↔ Erklärung matching rounds)
     - Kreuzworträtsel (real intersecting German crossword grid + clues)
   And 4 Standalone Wortschatz Modules from v1:
     - Test-Wortschatz A2 (7 Themen-Tests)
     - Redemittel B2–C1 (64 Redemittel in 8 Funktionen)
     - Umgangssprache vs. Gehobenes Deutsch (64 Satzpaare)
     - Wortschatz-Leiter B1 → B2 → C1 (129 Stufen)
   ========================================================================== */
window.DLWortExtra = (function () {
  'use strict';

  const ep = {
    // Lückentext state
    lueckeTopicId: null,
    lueckeLessonIdx: 0,
    lueckeVals: {},
    lueckeGraded: false,
    lueckeActiveInp: null,

    // Zuordnung state
    matchTopicId: null,
    matchPairs: [],
    matchRightOrder: [],
    matchSelLeft: null,
    matchDone: {},
    matchBad: null,

    // Kreuzwort state
    cwTopicId: null,
    cwSeed: 0,
    cwData: null,
    cwVals: {},
    cwGraded: false,
    cwActiveCell: null,

    // Standalone views state
    a2SecIdx: 0,
    a2Vals: {},
    a2Graded: false,
    rmFunc: 'Alle',
    rmShowVn: false,
    umgTheme: 'Alle',
    leiterSearch: '',
    leiterShowVn: false,
    rwMode: 'cards',         // cards | list | quiz
    rwTopic: 'Alle',
    rwLevel: 'Alle',         // Alle | B2C1 | B1
    rwSearch: '',
    rwShowVn: false,
    rwOpenVn: {},
    rwCardIdx: 0,
    rwCardVn: false,
    rwCardRevealMode: 'show', // show (De-De direkt) | hide (Aufdecken)
    rwImgFirst: false,        // Bild zuerst (Illustration raten -> aufdecken)
    rwOptsOpen: false,        // collapsible extra options strip
    rwCardRevealed: false,
    rwOnlyOpen: false,
    rwShuffledOrder: null,
    rwListLimit: 40,
    rwQuizSet: [],
    rwQuizIdx: 0,
    rwQuizPick: {},
    rwMastered: (function () {
      try { return JSON.parse(localStorage.getItem('dl_rw_mastered_v1') || '{}') || {}; }
      catch (e) { return {}; }
    })()
  };

  let rwKeyHandler = null;
  function detachKeys() {
    if (rwKeyHandler) {
      window.removeEventListener('keydown', rwKeyHandler);
      rwKeyHandler = null;
    }
  }
  function saveRwMastered() {
    try { localStorage.setItem('dl_rw_mastered_v1', JSON.stringify(ep.rwMastered)); } catch (e) {}
  }
  function openRwLightbox(src, caption) {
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
    const close = () => {
      wrap.remove();
      window.removeEventListener('keydown', onEsc);
    };
    const onEsc = e => { if (e.key === 'Escape') close(); };
    wrap.onclick = e => { if (e.target === wrap || e.target.classList.contains('rw-lightbox-close')) close(); };
    window.addEventListener('keydown', onEsc);
    document.body.appendChild(wrap);
  }

  function normAns(s) {
    return String(s || '')
      .normalize('NFC')
      .toLocaleLowerCase('de')
      .replace(/[.,!?;:„“"'()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function matchAnswer(input, expectedPipe) {
    const u = normAns(input);
    if (!u) return false;
    return String(expectedPipe || '').split('|').some(alt => {
      const a = normAns(alt);
      if (!a) return false;
      if (u === a) return true;
      // Also allow without leading article if user typed bare noun
      const bareA = a.replace(/^(der|die|das|ein|eine|einen)\s+/, '');
      const bareU = u.replace(/^(der|die|das|ein|eine|einen)\s+/, '');
      return bareU === bareA;
    });
  }

  function insertUmlaut(ch) {
    const el = ep.lueckeActiveInp && document.getElementById(ep.lueckeActiveInp);
    if (!el) return;
    const start = el.selectionStart || el.value.length;
    const end = el.selectionEnd || el.value.length;
    el.value = el.value.slice(0, start) + ch + el.value.slice(end);
    el.dispatchEvent(new Event('input'));
    el.focus();
    el.setSelectionRange(start + ch.length, start + ch.length);
  }

  function cleanSingleWord(raw) {
    let w = String(raw || '').split(',')[0].split('/')[0].split('(')[0].trim();
    w = w.replace(/^(der|die|das|sich|etwas|jemandem|jemanden)\s+/i, '').trim();
    if (/\s/.test(w)) return '';
    w = w.replace(/[^A-Za-zÄÖÜäöüß]/g, '').toUpperCase();
    return (w.length >= 4 && w.length <= 12) ? w : '';
  }

  /* ── DETERMINISTIC INTERSECTING CROSSWORD GENERATOR ───────────────────── */
  function buildCrossword(topic, seed) {
    const exData = (window.DL_WORTSCHATZ_EX && window.DL_WORTSCHATZ_EX.byTopic[topic.id]) || null;
    const candidates = [];
    const seen = new Set();

    // Prefer v1 luecken answers + prompts first (best clues!)
    if (exData && exData.luecken) {
      for (const item of exData.luecken) {
        const w = cleanSingleWord(item.a.split('|')[0]);
        if (w && !seen.has(w)) {
          seen.add(w);
          candidates.push({ word: w, clue: item.q });
        }
      }
    }
    // Fill from topic words with German definitions or VN
    for (const wObj of (topic.words || [])) {
      const w = cleanSingleWord(wObj.word);
      const clue = wObj.def || (wObj.art ? '(' + wObj.art + ') ' + (wObj.vn || '') : (wObj.vn || ''));
      if (w && clue && !seen.has(w)) {
        seen.add(w);
        candidates.push({ word: w, clue });
      }
    }

    // Rotate deterministically by seed
    const pool = candidates.slice();
    if (pool.length > 1) {
      const shift = (seed * 5) % pool.length;
      pool.push(...pool.splice(0, shift));
    }

    const GRID_N = 15;
    const grid = Array.from({ length: GRID_N }, () => Array(GRID_N).fill(''));
    const placed = [];

    function canPlace(word, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      if (r < 0 || c < 0 || r + dr * (word.length - 1) >= GRID_N || c + dc * (word.length - 1) >= GRID_N) return -1;
      // Check cell before and after word
      const br = r - dr, bc = c - dc;
      if (br >= 0 && bc >= 0 && grid[br][bc]) return -1;
      const ar = r + dr * word.length, ac = c + dc * word.length;
      if (ar < GRID_N && ac < GRID_N && grid[ar][ac]) return -1;

      let crosses = 0;
      for (let i = 0; i < word.length; i++) {
        const rr = r + dr * i, cc = c + dc * i;
        const cur = grid[rr][cc];
        if (cur) {
          if (cur !== word[i]) return -1;
          crosses++;
        } else {
          // Ensure no parallel adjacent touch
          if (dir === 'H') {
            if ((rr > 0 && grid[rr - 1][cc]) || (rr + 1 < GRID_N && grid[rr + 1][cc])) return -1;
          } else {
            if ((cc > 0 && grid[rr][cc - 1]) || (cc + 1 < GRID_N && grid[rr][cc + 1])) return -1;
          }
        }
      }
      return crosses;
    }

    function place(entry, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      for (let i = 0; i < entry.word.length; i++) {
        grid[r + dr * i][c + dc * i] = entry.word[i];
      }
      placed.push({ word: entry.word, clue: entry.clue, r, c, dir });
    }

    // Place longest good seed word in center horizontally
    const firstIdx = pool.findIndex(x => x.word.length >= 6 && x.word.length <= 11);
    const first = pool.splice(firstIdx >= 0 ? firstIdx : 0, 1)[0];
    if (!first) return null;
    place(first, Math.floor(GRID_N / 2), Math.max(1, Math.floor((GRID_N - first.word.length) / 2)), 'H');

    // Place up to 8 more intersecting words
    for (const cand of pool) {
      if (placed.length >= 9) break;
      let best = null;
      for (const p of placed) {
        const targetDir = p.dir === 'H' ? 'V' : 'H';
        for (let i = 0; i < p.word.length; i++) {
          for (let j = 0; j < cand.word.length; j++) {
            if (p.word[i] !== cand.word[j]) continue;
            const r = p.dir === 'H' ? p.r - j : p.r + i;
            const c = p.dir === 'H' ? p.c + i : p.c - j;
            const crosses = canPlace(cand.word, r, c, targetDir);
            if (crosses > 0 && (!best || crosses > best.crosses)) {
              best = { r, c, dir: targetDir, crosses };
            }
          }
        }
      }
      if (best) place(cand, best.r, best.c, best.dir);
    }

    // Crop bounding box
    let minR = GRID_N, maxR = 0, minC = GRID_N, maxC = 0;
    for (let r = 0; r < GRID_N; r++) {
      for (let c = 0; c < GRID_N; c++) {
        if (grid[r][c]) {
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
          if (c < minC) minC = c;
          if (c > maxC) maxC = c;
        }
      }
    }
    const rows = maxR - minR + 1;
    const cols = maxC - minC + 1;
    const cells = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => ({ ch: grid[minR + r][minC + c], num: 0 }))
    );

    const words = placed.map(p => ({ ...p, r: p.r - minR, c: p.c - minC }));
    words.sort((a, b) => a.r - b.r || a.c - b.c);

    let num = 0;
    const coordNum = {};
    for (const w of words) {
      const k = w.r + ',' + w.c;
      if (!coordNum[k]) {
        coordNum[k] = ++num;
        cells[w.r][w.c].num = num;
      }
      w.num = coordNum[k];
    }

    return { rows, cols, cells, words };
  }

  /* ── 1. LÜCKENTEXT RENDER & BIND ──────────────────────────────────────── */
  function getLueckenSet(topic) {
    const ex = (window.DL_WORTSCHATZ_EX && window.DL_WORTSCHATZ_EX.byTopic[topic.id]) || null;
    if (ex && ex.clozeLessons && ex.clozeLessons.length) {
      return { mode: 'cloze', lessons: ex.clozeLessons };
    }
    if (ex && ex.luecken && ex.luecken.length) {
      return { mode: 'items', items: ex.luecken };
    }
    // Fallback: build Lückentext from topic definitions
    const fallback = (topic.words || [])
      .filter(w => w.def)
      .slice(0, 12)
      .map(w => ({
        q: w.def + (w.art ? ' (' + w.art + ' ___)' : ' (___)'),
        a: w.word.split(',')[0].trim()
      }));
    return { mode: 'items', items: fallback };
  }

  function renderLueckentext(topic, api) {
    if (ep.lueckeTopicId !== topic.id) {
      ep.lueckeTopicId = topic.id;
      ep.lueckeLessonIdx = 0;
      ep.lueckeVals = {};
      ep.lueckeGraded = false;
    }
    const esc = api.esc;
    const data = getLueckenSet(topic);

    const umlautHtml =
      '<div class="umlaut-bar">' +
        '<span style="font-size:11.5px;font-weight:700;color:#526b91;margin-right:4px">Sonderzeichen:</span>' +
        ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
          '<button type="button" class="umlaut-btn" data-uml="' + ch + '">' + ch + '</button>'
        ).join('') +
      '</div>';

    if (data.mode === 'cloze') {
      const L = data.lessons[Math.min(ep.lueckeLessonIdx, data.lessons.length - 1)];
      let okCount = 0;
      if (ep.lueckeGraded) {
        L.items.forEach((it, i) => {
          if (matchAnswer(ep.lueckeVals[L.id + '_' + i], it.ans)) okCount++;
        });
      }

      return (
        '<div class="work-top">' +
          '<span class="kicker">Lückentext · ' + esc(L.title) + '</span>' +
          '<span class="badge">' + L.items.length + ' Lücken</span>' +
        '</div>' +
        (data.lessons.length > 1
          ? '<div class="pill-bar" style="margin-bottom:14px">' +
              data.lessons.map((les, idx) =>
                '<button type="button" class="' + (idx === ep.lueckeLessonIdx ? 'is-active' : '') + '" data-clidx="' + idx + '">' + esc(les.id) + '</button>'
              ).join('') +
            '</div>'
          : '') +
        (L.bank && L.bank.length
          ? '<div class="word-bank">' +
              '<span style="width:100%;font-size:11px;font-weight:800;text-transform:uppercase;color:#244e91">Wortliste (zum Einfügen anklicken)</span>' +
              L.bank.map((w, bi) => '<button type="button" class="bank-chip" data-bank="' + esc(w) + '">' + esc(w) + '</button>').join('') +
            '</div>'
          : '') +
        umlautHtml +
        L.items.map((it, i) => {
          const k = L.id + '_' + i;
          const val = ep.lueckeVals[k] || '';
          const ok = ep.lueckeGraded && matchAnswer(val, it.ans);
          const bad = ep.lueckeGraded && !ok;
          return '<div class="luecke-item">' +
            '<div class="luecke-prompt"><strong>Lücke ' + it.n + ':</strong> ' + esc(it.ex ? it.ex.replace(new RegExp(it.ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____') : (it.reason || 'Passendes Wort ergänzen')) +
              (it.hint ? ' <span class="badge" style="margin-left:6px">' + esc(it.hint) + '</span>' : '') +
            '</div>' +
            '<div class="luecke-row">' +
              '<input type="text" id="linp_' + i + '" class="text-input' + (ok ? ' is-good' : (bad ? ' is-bad' : '')) + '" data-linp="' + k + '" value="' + esc(val) + '" placeholder="Wort eingeben …">' +
              (bad ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">Lösung: ' + esc(it.ans) + '</span>' : '') +
            '</div>' +
            (ep.lueckeGraded && it.reason ? '<div style="margin-top:6px;font-size:12px;color:#526b91">' + esc(it.reason) + '</div>' : '') +
          '</div>';
        }).join('') +
        (ep.lueckeGraded
          ? '<div class="feedback ' + (okCount === L.items.length ? 'is-good' : 'is-bad') + '"><strong>' + okCount + ' / ' + L.items.length + ' Lücken richtig.</strong></div>'
          : '') +
        '<div class="work-foot">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="btn btn-primary" id="btnCheckLuecke">Prüfen</button>' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnSolveLuecke">Lösungen zeigen</button>' +
            '<button type="button" class="btn btn-sm" id="btnResetLuecke">Zurücksetzen</button>' +
          '</div>' +
        '</div>'
      );
    }

    // Standard items mode (A1, A2, B1 extracted questions)
    const items = data.items || [];
    let okCount = 0;
    if (ep.lueckeGraded) {
      items.forEach((it, i) => {
        if (matchAnswer(ep.lueckeVals['q_' + i], it.a)) okCount++;
      });
    }
    const wordBank = items.map(it => it.a.split('|')[0]).sort((a, b) => a.localeCompare(b, 'de'));

    return (
      '<div class="work-top">' +
        '<span class="kicker">Lückentext · ' + items.length + ' Sätze</span>' +
        '<span class="badge">Aktiv schreiben</span>' +
      '</div>' +
      '<div class="word-bank">' +
        '<span style="width:100%;font-size:11px;font-weight:800;text-transform:uppercase;color:#244e91">Wort-Hilfe (zum Einfügen anklicken)</span>' +
        wordBank.map(w => '<button type="button" class="bank-chip" data-bank="' + esc(w) + '">' + esc(w) + '</button>').join('') +
      '</div>' +
      umlautHtml +
      items.map((it, i) => {
        const k = 'q_' + i;
        const val = ep.lueckeVals[k] || '';
        const ok = ep.lueckeGraded && matchAnswer(val, it.a);
        const bad = ep.lueckeGraded && !ok;
        return '<div class="luecke-item">' +
          '<div class="luecke-prompt">' + (i + 1) + '. ' + esc(it.q) + '</div>' +
          '<div class="luecke-row">' +
            '<input type="text" id="linp_' + i + '" class="text-input' + (ok ? ' is-good' : (bad ? ' is-bad' : '')) + '" data-linp="' + k + '" value="' + esc(val) + '" placeholder="Antwort eingeben …">' +
            (bad ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">Lösung: ' + esc(it.a.split('|')[0]) + '</span>' : '') +
          '</div>' +
        '</div>';
      }).join('') +
      (ep.lueckeGraded
        ? '<div class="feedback ' + (okCount >= Math.ceil(items.length * 0.8) ? 'is-good' : 'is-bad') + '"><strong>Ergebnis: ' + okCount + ' / ' + items.length + ' richtig.</strong>' + (okCount < items.length ? ' Fehler wurden in der Merkbox gespeichert.' : '') + '</div>'
        : '') +
      '<div class="work-foot">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" id="btnCheckLuecke">Alle prüfen</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnSolveLuecke">Lösungen zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnResetLuecke">Neu starten</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindLueckentext(topic, api) {
    const data = getLueckenSet(topic);
    document.querySelectorAll('[data-clidx]').forEach(b => {
      b.onclick = () => { ep.lueckeLessonIdx = Number(b.dataset.clidx); ep.lueckeGraded = false; api.render(); };
    });
    document.querySelectorAll('[data-linp]').forEach(inp => {
      inp.onfocus = () => { ep.lueckeActiveInp = inp.id; };
      inp.oninput = () => { ep.lueckeVals[inp.dataset.linp] = inp.value; };
    });
    document.querySelectorAll('[data-uml]').forEach(b => {
      b.onclick = () => insertUmlaut(b.dataset.uml);
    });
    document.querySelectorAll('[data-bank]').forEach(b => {
      b.onclick = () => {
        let target = ep.lueckeActiveInp && document.getElementById(ep.lueckeActiveInp);
        if (!target) target = [...document.querySelectorAll('[data-linp]')].find(el => !el.value.trim()) || document.querySelector('[data-linp]');
        if (target) {
          target.value = b.dataset.bank;
          ep.lueckeVals[target.dataset.linp] = target.value;
          target.focus();
        }
      };
    });
    const chk = document.getElementById('btnCheckLuecke');
    if (chk) {
      chk.onclick = () => {
        ep.lueckeGraded = true;
        if (data.mode === 'items') {
          (data.items || []).forEach((it, i) => {
            if (!matchAnswer(ep.lueckeVals['q_' + i], it.a)) {
              api.addMerk({
                id: topic.id + '-l-' + i,
                level: topic.level,
                source: 'Wortschatz Lückentext · ' + topic.title,
                front: it.q,
                back: it.a.split('|')[0],
                note: ''
              });
            }
          });
        }
        api.render();
      };
    }
    const sol = document.getElementById('btnSolveLuecke');
    if (sol) {
      sol.onclick = () => {
        if (data.mode === 'cloze') {
          const L = data.lessons[Math.min(ep.lueckeLessonIdx, data.lessons.length - 1)];
          L.items.forEach((it, i) => { ep.lueckeVals[L.id + '_' + i] = it.ans; });
        } else {
          (data.items || []).forEach((it, i) => { ep.lueckeVals['q_' + i] = it.a.split('|')[0]; });
        }
        ep.lueckeGraded = true;
        api.render();
      };
    }
    const rst = document.getElementById('btnResetLuecke');
    if (rst) {
      rst.onclick = () => { ep.lueckeVals = {}; ep.lueckeGraded = false; api.render(); };
    }
  }

  /* ── 2. ZUORDNUNG RENDER & BIND ───────────────────────────────────────── */
  function initMatch(topic) {
    const ex = (window.DL_WORTSCHATZ_EX && window.DL_WORTSCHATZ_EX.byTopic[topic.id]) || null;
    let pairs = [];
    if (ex && ex.pairs && ex.pairs.length >= 4) {
      pairs = ex.pairs.slice(0, 8).map(([l, r]) => ({ l, r }));
    } else {
      const usable = (topic.words || []).filter(w => w.def || w.vn);
      const copy = usable.slice().sort(() => Math.random() - 0.5).slice(0, 6);
      pairs = copy.map(w => ({
        l: (w.art ? w.art + ' ' : '') + w.word,
        r: w.def || w.vn
      }));
    }
    ep.matchTopicId = topic.id;
    ep.matchPairs = pairs;
    ep.matchRightOrder = pairs.map((_, i) => i).sort(() => Math.random() - 0.5);
    ep.matchSelLeft = null;
    ep.matchDone = {};
    ep.matchBad = null;
  }

  function renderZuordnung(topic, api) {
    if (ep.matchTopicId !== topic.id || !ep.matchPairs.length) initMatch(topic);
    const esc = api.esc;
    const doneCnt = Object.keys(ep.matchDone).length;
    const allDone = doneCnt === ep.matchPairs.length && ep.matchPairs.length > 0;

    return (
      '<div class="work-top">' +
        '<span class="kicker">Zuordnung · ' + doneCnt + ' / ' + ep.matchPairs.length + ' Paare</span>' +
        '<span class="badge">Wort ↔ Bedeutung / Partner</span>' +
      '</div>' +
      '<p style="margin:0 0 14px;font-size:13.5px;color:#526b91">Klicke zuerst links ein Wort an und dann rechts die passende Erklärung oder das Gegenteil.</p>' +
      '<div class="match-grid">' +
        '<div class="match-col">' +
          ep.matchPairs.map((p, i) => {
            const done = !!ep.matchDone[i];
            const cls = 'match-card' + (done ? ' is-good' : (ep.matchSelLeft === i ? ' is-selected' : ''));
            return '<button type="button" class="' + cls + '" data-mleft="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(p.l) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="match-col">' +
          ep.matchRightOrder.map(origIdx => {
            const p = ep.matchPairs[origIdx];
            const done = !!ep.matchDone[origIdx];
            const bad = ep.matchBad === origIdx;
            const cls = 'match-card' + (done ? ' is-good' : (bad ? ' is-bad' : ''));
            return '<button type="button" class="' + cls + '" data-mright="' + origIdx + '"' + (done ? ' disabled' : '') + '>' + esc(p.r) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      (allDone ? '<div class="feedback is-good"><strong>Alle Paare richtig zugeordnet!</strong></div>' : '') +
      '<div class="work-foot">' +
        '<button type="button" class="btn btn-soft btn-sm" id="btnNewMatch">Neue Runde mischen</button>' +
      '</div>'
    );
  }

  function bindZuordnung(topic, api) {
    document.querySelectorAll('[data-mleft]').forEach(b => {
      b.onclick = () => {
        ep.matchSelLeft = Number(b.dataset.mleft);
        ep.matchBad = null;
        api.render();
      };
    });
    document.querySelectorAll('[data-mright]').forEach(b => {
      b.onclick = () => {
        if (ep.matchSelLeft === null) return;
        const rIdx = Number(b.dataset.mright);
        if (rIdx === ep.matchSelLeft) {
          ep.matchDone[rIdx] = true;
          ep.matchSelLeft = null;
          ep.matchBad = null;
        } else {
          ep.matchBad = rIdx;
        }
        api.render();
      };
    });
    const nm = document.getElementById('btnNewMatch');
    if (nm) nm.onclick = () => { initMatch(topic); api.render(); };
  }

  /* ── 3. KREUZWORTRÄTSEL RENDER & BIND ─────────────────────────────────── */
  function ensureCrossword(topic) {
    if (ep.cwTopicId !== topic.id || !ep.cwData) {
      ep.cwTopicId = topic.id;
      ep.cwData = buildCrossword(topic, ep.cwSeed);
      ep.cwVals = {};
      ep.cwGraded = false;
    }
  }

  function renderKreuzwort(topic, api) {
    ensureCrossword(topic);
    const esc = api.esc;
    const cw = ep.cwData;
    if (!cw || !cw.words.length) {
      return '<p style="color:#526b91">Für dieses Thema sind keine Einzelwörter für das Kreuzworträtsel verfügbar.</p>';
    }

    const across = cw.words.filter(w => w.dir === 'H');
    const down = cw.words.filter(w => w.dir === 'V');
    let totalLetters = 0, goodLetters = 0;

    let gridHtml = '<div class="cw-grid" style="grid-template-columns:repeat(' + cw.cols + ', 34px)">';
    for (let r = 0; r < cw.rows; r++) {
      for (let c = 0; c < cw.cols; c++) {
        const cell = cw.cells[r][c];
        if (!cell.ch) {
          gridHtml += '<div class="cw-cell is-block"></div>';
        } else {
          totalLetters++;
          const k = r + '_' + c;
          const v = (ep.cwVals[k] || '').toUpperCase();
          const ok = v === cell.ch;
          if (ep.cwGraded && ok) goodLetters++;
          const cls = 'cw-cell is-open' + (ep.cwGraded ? (ok ? ' is-good' : ' is-bad') : '');
          gridHtml +=
            '<div class="' + cls + '">' +
              (cell.num ? '<span class="cw-num">' + cell.num + '</span>' : '') +
              '<input type="text" maxlength="1" class="cw-inp" id="cw_' + k + '" data-cw="' + k + '" value="' + esc(v) + '" aria-label="Zeile ' + (r + 1) + ' Spalte ' + (c + 1) + '">' +
            '</div>';
        }
      }
    }
    gridHtml += '</div>';

    return (
      '<div class="work-top">' +
        '<span class="kicker">Kreuzworträtsel · ' + cw.words.length + ' Wörter</span>' +
        '<span class="badge">Umlaute direkt eintippen (Ä Ö Ü ß)</span>' +
      '</div>' +
      '<div class="umlaut-bar">' +
        '<span style="font-size:11.5px;font-weight:700;color:#526b91;margin-right:4px">Sonderzeichen:</span>' +
        ['Ä', 'Ö', 'Ü', 'ß'].map(ch => '<button type="button" class="umlaut-btn" data-cwuml="' + ch + '">' + ch + '</button>').join('') +
      '</div>' +
      '<div class="cw-layout">' +
        '<div class="cw-grid-wrap">' + gridHtml + '</div>' +
        '<div class="cw-clues">' +
          '<div class="cw-clue-box"><h3>Waagerecht →</h3>' +
            across.map(w => '<div class="cw-clue-item"><b>' + w.num + '.</b> ' + esc(w.clue) + ' <span style="color:#526b91">(' + w.word.length + ')</span></div>').join('') +
          '</div>' +
          '<div class="cw-clue-box"><h3>Senkrecht ↓</h3>' +
            down.map(w => '<div class="cw-clue-item"><b>' + w.num + '.</b> ' + esc(w.clue) + ' <span style="color:#526b91">(' + w.word.length + ')</span></div>').join('') +
          '</div>' +
        '</div>' +
      '</div>' +
      (ep.cwGraded
        ? '<div class="feedback ' + (goodLetters === totalLetters ? 'is-good' : 'is-bad') + '"><strong>' + goodLetters + ' / ' + totalLetters + ' Buchstaben richtig.</strong></div>'
        : '') +
      '<div class="work-foot">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" id="btnCheckCw">Prüfen</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnSolveCw">Lösung zeigen</button>' +
          '<button type="button" class="btn btn-sm" id="btnNewCw">Neues Rätsel</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindKreuzwort(topic, api) {
    const cw = ep.cwData;
    document.querySelectorAll('[data-cw]').forEach(inp => {
      inp.onfocus = () => { ep.cwActiveCell = inp.id; inp.select(); };
      inp.oninput = () => {
        const ch = (inp.value || '').slice(-1).toUpperCase();
        inp.value = ch;
        ep.cwVals[inp.dataset.cw] = ch;
        ep.cwGraded = false;
        if (ch) {
          const [r, c] = inp.dataset.cw.split('_').map(Number);
          const nextRight = document.getElementById('cw_' + r + '_' + (c + 1));
          const nextDown = document.getElementById('cw_' + (r + 1) + '_' + c);
          if (nextRight) nextRight.focus();
          else if (nextDown) nextDown.focus();
        }
      };
    });
    document.querySelectorAll('[data-cwuml]').forEach(b => {
      b.onclick = () => {
        const el = ep.cwActiveCell && document.getElementById(ep.cwActiveCell);
        if (el) { el.value = b.dataset.cwuml; el.dispatchEvent(new Event('input')); }
      };
    });
    const chk = document.getElementById('btnCheckCw');
    if (chk) chk.onclick = () => { ep.cwGraded = true; api.render(); };
    const sol = document.getElementById('btnSolveCw');
    if (sol) sol.onclick = () => {
      for (let r = 0; r < cw.rows; r++) {
        for (let c = 0; c < cw.cols; c++) {
          if (cw.cells[r][c].ch) ep.cwVals[r + '_' + c] = cw.cells[r][c].ch;
        }
      }
      ep.cwGraded = true;
      api.render();
    };
    const nw = document.getElementById('btnNewCw');
    if (nw) nw.onclick = () => { ep.cwSeed++; ep.cwData = null; api.render(); };
  }

  /* ── 4. STANDALONE WORTSCHATZ VIEWS (A2 TEST, REDEMITTEL, UMGANG, LEITER) ─ */
  function renderStandalone(view, api) {
    const stData = (window.DL_WORTSCHATZ_EX && window.DL_WORTSCHATZ_EX.standalones) || {};
    const esc = api.esc;

    if (view === 'wort-a2test') {
      const secs = stData.a2Test || [];
      const sec = secs[Math.min(ep.a2SecIdx, Math.max(secs.length - 1, 0))];
      if (!sec) { api.go('wortschatz'); return; }

      let total = 0, good = 0;
      sec.exercises.forEach(ex => ex.items.forEach((it, idx) => {
        total++;
        if (ep.a2Graded && matchAnswer(ep.a2Vals[ex.id + '_' + idx], it.a)) good++;
      }));

      api.app.innerHTML =
        '<div class="page-head">' +
          '<div class="page-head-main"><span class="page-eyebrow">Wortschatz · Spezial-Training</span><h1 class="page-title">Testtraining Wortschatz A2</h1></div>' +
          '<span class="badge">' + secs.length + ' Themenbereiche</span>' +
        '</div>' +
        '<div class="mode-tabs">' +
          secs.map((s, i) => '<button type="button" class="mode-tab' + (i === ep.a2SecIdx ? ' is-active' : '') + '" data-a2s="' + i + '">' + esc(s.label) + '</button>').join('') +
        '</div>' +
        '<section class="work-card">' +
          sec.exercises.map(ex =>
            '<div style="margin-bottom:22px">' +
              '<div class="work-top"><span class="kicker">' + esc(ex.title) + '</span></div>' +
              (ex.instr ? '<p style="margin:0 0 12px;font-size:13px;color:#526b91">' + esc(ex.instr) + '</p>' : '') +
              ex.items.map((it, idx) => {
                const k = ex.id + '_' + idx;
                const val = ep.a2Vals[k] || '';
                const ok = ep.a2Graded && matchAnswer(val, it.a);
                const bad = ep.a2Graded && !ok;
                return '<div class="luecke-item">' +
                  '<div class="luecke-prompt">' + (idx + 1) + '. ' + esc(it.q) + '</div>' +
                  '<div class="luecke-row">' +
                    '<input type="text" class="text-input' + (ok ? ' is-good' : (bad ? ' is-bad' : '')) + '" data-a2inp="' + k + '" value="' + esc(val) + '" placeholder="Wort eingeben …">' +
                    (bad ? '<span style="font-size:12.5px;font-weight:700;color:var(--status-bad-ink)">Lösung: ' + esc(it.a.split('|')[0]) + '</span>' : '') +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>'
          ).join('') +
          (ep.a2Graded ? '<div class="feedback ' + (good >= Math.ceil(total * 0.8) ? 'is-good' : 'is-bad') + '"><strong>Ergebnis: ' + good + ' / ' + total + ' richtig.</strong></div>' : '') +
          '<div class="work-foot">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-primary" id="btnA2Check">Prüfen</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="btnA2Solve">Lösungen zeigen</button>' +
              '<button type="button" class="btn btn-sm" id="btnA2Reset">Zurücksetzen</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      document.querySelectorAll('[data-a2s]').forEach(b => {
        b.onclick = () => { ep.a2SecIdx = Number(b.dataset.a2s); ep.a2Graded = false; api.render(); };
      });
      document.querySelectorAll('[data-a2inp]').forEach(inp => {
        inp.oninput = () => { ep.a2Vals[inp.dataset.a2inp] = inp.value; };
      });
      document.getElementById('btnA2Check').onclick = () => { ep.a2Graded = true; api.render(); };
      document.getElementById('btnA2Solve').onclick = () => {
        sec.exercises.forEach(ex => ex.items.forEach((it, idx) => { ep.a2Vals[ex.id + '_' + idx] = it.a.split('|')[0]; }));
        ep.a2Graded = true; api.render();
      };
      document.getElementById('btnA2Reset').onclick = () => { ep.a2Vals = {}; ep.a2Graded = false; api.render(); };
      document.querySelectorAll('[data-rwzoom]').forEach(el => {
        el.onclick = () => openRwLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      });
      return;
    }

    if (view === 'wort-redemittel') {
      const items = stData.redemittel || [];
      const funcs = ['Alle', ...new Set(items.map(i => i.func).filter(Boolean))];
      const shown = ep.rmFunc === 'Alle' ? items : items.filter(i => i.func === ep.rmFunc);

      api.app.innerHTML =
        '<div class="page-head">' +
          '<div class="page-head-main"><span class="page-eyebrow">Wortschatz · B2–C1</span><h1 class="page-title">Redemittel für Diskussionen</h1></div>' +
          '<button type="button" class="btn btn-sm" id="btnRmVn" style="border-color:transparent">' + (ep.rmShowVn ? 'Bedeutungen ausblenden' : 'Bedeutungen einblenden') + '</button>' +
        '</div>' +
        '<div class="pill-bar" style="margin-bottom:16px">' +
          funcs.map(f => '<button type="button" class="' + (ep.rmFunc === f ? 'is-active' : '') + '" data-rmf="' + esc(f) + '">' + esc(f) + '</button>').join('') +
        '</div>' +
        '<div class="card-grid is-2col">' +
          shown.map((it, idx) =>
            '<div class="topic-card" style="cursor:default">' +
              '<div class="work-top" style="margin-bottom:4px"><span class="badge">' + esc(it.func || '') + '</span><button type="button" class="btn btn-soft btn-sm" data-rmspk="' + idx + '">🔊</button></div>' +
              '<div class="topic-card-title" style="font-size:15px">' + esc(it.phrase || it.de || '') + '</div>' +
              (it.example ? '<div class="topic-card-sub">' + esc(it.example) + '</div>' : '') +
              (ep.rmShowVn && it.vn ? '<div style="font-size:12.5px;color:#244e91;font-weight:700;padding-top:4px">' + esc(it.vn) + '</div>' : '') +
            '</div>'
          ).join('') +
        '</div>';

      document.getElementById('btnRmVn').onclick = () => { ep.rmShowVn = !ep.rmShowVn; api.render(); };
      document.querySelectorAll('[data-rmf]').forEach(b => {
        b.onclick = () => { ep.rmFunc = b.dataset.rmf; api.render(); };
      });
      document.querySelectorAll('[data-rmspk]').forEach(b => {
        b.onclick = () => api.speakDe(shown[Number(b.dataset.rmspk)].phrase || shown[Number(b.dataset.rmspk)].de);
      });
      document.querySelectorAll('[data-rwzoom]').forEach(el => {
        el.onclick = () => openRwLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      });
      return;
    }

    if (view === 'wort-umgang') {
      const items = stData.umgangssprache || [];
      const themes = ['Alle', ...new Set(items.map(i => i.theme).filter(Boolean))];
      const shown = ep.umgTheme === 'Alle' ? items : items.filter(i => i.theme === ep.umgTheme);

      api.app.innerHTML =
        '<div class="page-head">' +
          '<div class="page-head-main"><span class="page-eyebrow">Register-Wechsel · B2–C1</span><h1 class="page-title">Umgangssprache vs. Gehobenes Deutsch</h1></div>' +
          '<span class="badge">' + items.length + ' Satzpaare</span>' +
        '</div>' +
        '<div class="pill-bar" style="margin-bottom:16px">' +
          themes.map(t => '<button type="button" class="' + (ep.umgTheme === t ? 'is-active' : '') + '" data-umgt="' + esc(t) + '">' + esc(t) + '</button>').join('') +
        '</div>' +
        '<div class="data-table-wrap"><table class="data-table">' +
          '<thead><tr><th>Thema</th><th>Umgangssprache (Alltag)</th><th>Gehobenes Deutsch (Beruf / Prüfung)</th><th>Audio</th></tr></thead>' +
          '<tbody>' +
            shown.map((it, idx) =>
              '<tr>' +
                '<td><span class="badge">' + esc(it.theme || '') + '</span></td>' +
                '<td>' + esc(it.colloquial || it.umgang || it.casual || '') + '</td>' +
                '<td><strong>' + esc(it.formal || it.gehoben || '') + '</strong></td>' +
                '<td><button type="button" class="btn btn-soft btn-sm" data-umgspk="' + idx + '">🔊</button></td>' +
              '</tr>'
            ).join('') +
          '</tbody>' +
        '</table></div>';

      document.querySelectorAll('[data-umgt]').forEach(b => {
        b.onclick = () => { ep.umgTheme = b.dataset.umgt; api.render(); };
      });
      document.querySelectorAll('[data-umgspk]').forEach(b => {
        b.onclick = () => {
          const it = shown[Number(b.dataset.umgspk)];
          api.speakDe((it.colloquial || it.umgang || it.casual || '') + '. ' + (it.formal || it.gehoben || ''));
        };
      });
      document.querySelectorAll('[data-rwzoom]').forEach(el => {
        el.onclick = () => openRwLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      });
      return;
    }

    if (view === 'wort-leiter') {
      const items = stData.leiter || [];
      const q = ep.leiterSearch.trim().toLowerCase();
      const shown = q
        ? items.filter(it => (it.b1 + ' ' + it.b2 + ' ' + it.c1 + ' ' + (it.def || '')).toLowerCase().includes(q))
        : items;

      api.app.innerHTML =
        '<div class="page-head">' +
          '<div class="page-head-main"><span class="page-eyebrow">Ausdruck steigern · B1 → B2 → C1</span><h1 class="page-title">Wortschatz-Leiter</h1></div>' +
          '<button type="button" class="btn btn-sm" id="btnLeiVn" style="border-color:transparent">' + (ep.leiterShowVn ? 'Bedeutungen ausblenden' : 'Bedeutungen einblenden') + '</button>' +
        '</div>' +
        '<div class="search-wrap">' +
          '<span class="search-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
          '<input id="leiSearch" class="search-input" type="search" value="' + esc(ep.leiterSearch) + '" placeholder="' + items.length + ' Wortstufen durchsuchen (z. B. fragen, anfangen, denken) …">' +
        '</div>' +
        '<div class="data-table-wrap"><table class="data-table">' +
          '<thead><tr><th>B1 Grundform</th><th>B2 Synonym</th><th>C1 Gehoben &amp; Beispiele</th><th>Audio</th></tr></thead>' +
          '<tbody>' +
            shown.map((it, idx) =>
              '<tr>' +
                '<td><strong>' + esc(it.b1) + '</strong></td>' +
                '<td><span class="badge">' + esc(it.b2) + '</span></td>' +
                '<td>' +
                  '<strong style="color:#244e91">' + esc(it.c1) + '</strong>' +
                  (it.def ? '<div style="font-size:12.5px;color:#526b91;margin-top:2px">' + esc(it.def) + '</div>' : '') +
                  (it.examples && it.examples.length ? '<div style="font-size:12.5px;margin-top:4px">' + esc(it.examples[0]) + '</div>' : '') +
                  (ep.leiterShowVn && it.vn ? '<div style="font-size:12px;color:#244e91;font-weight:700;margin-top:4px">' + esc(it.vn) + '</div>' : '') +
                '</td>' +
                '<td><button type="button" class="btn btn-soft btn-sm" data-leispk="' + idx + '">🔊</button></td>' +
              '</tr>'
            ).join('') +
          '</tbody>' +
        '</table></div>';

      document.getElementById('btnLeiVn').onclick = () => { ep.leiterShowVn = !ep.leiterShowVn; api.render(); };
      const ls = document.getElementById('leiSearch');
      ls.oninput = e => {
        ep.leiterSearch = e.target.value;
        api.render();
        const fresh = document.getElementById('leiSearch');
        fresh.focus();
        fresh.setSelectionRange(fresh.value.length, fresh.value.length);
      };
      document.querySelectorAll('[data-leispk]').forEach(b => {
        b.onclick = () => {
          const it = shown[Number(b.dataset.leispk)];
          api.speakDe(it.b1 + ', ' + it.b2 + ', ' + it.c1);
        };
      });
      document.querySelectorAll('[data-rwzoom]').forEach(el => {
        el.onclick = () => openRwLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      });
      return;
    }

    if (view === 'wort-redewendungen') {
      detachKeys();
      const items = window.DL_REDEWENDUNGEN || [];
      const topics = window.DL_REDEWENDUNGEN_TOPICS || [];
      const topicMap = {};
      topics.forEach(t => { topicMap[t.id] = t; });

      const q = ep.rwSearch.trim().toLowerCase();
      const baseFiltered = items.filter(it => {
        if (ep.rwTopic !== 'Alle' && it.topic !== ep.rwTopic) return false;
        if (ep.rwLevel === 'B2C1' && it.level !== 'B2' && it.level !== 'C1') return false;
        if (ep.rwLevel === 'B1' && it.level !== 'B1') return false;
        if (q) {
          const hay = (it.term + ' ' + it.defDe + ' ' + it.meaningVi + ' ' + (it.note || '') + ' ' + (it.examples || []).map(e => e.de + ' ' + e.vi).join(' ')).toLowerCase();
          return hay.includes(q);
        }
        return true;
      });

      const masteredCount = baseFiltered.filter(it => !!ep.rwMastered[it.id]).length;
      const b2c1Count = items.filter(it => it.level === 'B2' || it.level === 'C1').length;

      const headStripHtml =
        '<div class="rw-head-strip">' +
          '<div class="rw-tabs-clean" role="tablist" aria-label="Lernmodus">' +
            '<button type="button" role="tab" aria-selected="' + (ep.rwMode === 'cards' ? 'true' : 'false') + '" class="' + (ep.rwMode === 'cards' ? 'is-active' : '') + '" data-rwmode="cards">Lernkarten</button>' +
            '<button type="button" role="tab" aria-selected="' + (ep.rwMode === 'list' ? 'true' : 'false') + '" class="' + (ep.rwMode === 'list' ? 'is-active' : '') + '" data-rwmode="list">Übersicht (' + baseFiltered.length + ')</button>' +
            '<button type="button" role="tab" aria-selected="' + (ep.rwMode === 'quiz' ? 'true' : 'false') + '" class="' + (ep.rwMode === 'quiz' ? 'is-active' : '') + '" data-rwmode="quiz">Quiz</button>' +
          '</div>' +
          '<div class="rw-head-controls">' +
            '<select id="rwTopicSel" class="rw-select" aria-label="Thema wählen">' +
              '<option value="Alle"' + (ep.rwTopic === 'Alle' ? ' selected' : '') + '>Alle Themen (' + items.length + ')</option>' +
              topics.map(t => {
                const cnt = items.filter(it => it.topic === t.id).length;
                return '<option value="' + esc(t.id) + '"' + (ep.rwTopic === t.id ? ' selected' : '') + '>' + t.num + ' · ' + esc(t.short) + ' (' + cnt + ')</option>';
              }).join('') +
            '</select>' +
            (ep.rwMode === 'cards'
              ? '<button type="button" class="rw-gear-btn' + (ep.rwOptsOpen ? ' is-on' : '') + '" id="btnRwOpts" title="Optionen &amp; Filter" aria-label="Optionen">⚙</button>'
              : '<select id="rwLvSel" class="rw-select" aria-label="Niveau wählen">' +
                  '<option value="Alle"' + (ep.rwLevel === 'Alle' ? ' selected' : '') + '>Alle Stufen</option>' +
                  '<option value="B2C1"' + (ep.rwLevel === 'B2C1' ? ' selected' : '') + '>B2–C1 (' + b2c1Count + ')</option>' +
                  '<option value="B1"' + (ep.rwLevel === 'B1' ? ' selected' : '') + '>B1 Basis</option>' +
                '</select>') +
          '</div>' +
        '</div>' +
        (ep.rwMode === 'cards' && ep.rwOptsOpen
          ? '<div class="rw-opts-strip">' +
              '<select id="rwLvSel" class="rw-select" aria-label="Niveau wählen">' +
                '<option value="Alle"' + (ep.rwLevel === 'Alle' ? ' selected' : '') + '>Alle Stufen</option>' +
                '<option value="B2C1"' + (ep.rwLevel === 'B2C1' ? ' selected' : '') + '>B2–C1 (' + b2c1Count + ')</option>' +
                '<option value="B1"' + (ep.rwLevel === 'B1' ? ' selected' : '') + '>B1 Basis</option>' +
              '</select>' +
              '<button type="button" class="rw-ghost-btn' + (ep.rwImgFirst ? ' is-on' : '') + '" id="btnRwImgFirst">Bild zuerst</button>' +
              '<button type="button" class="rw-ghost-btn' + (ep.rwCardRevealMode === 'hide' ? ' is-on' : '') + '" id="btnRwRevealMode">Aufdecken</button>' +
              '<button type="button" class="rw-ghost-btn' + (ep.rwOnlyOpen ? ' is-on' : '') + '" id="btnRwOnlyOpen">Nur offene</button>' +
              '<button type="button" class="rw-ghost-btn" id="btnRwShuffle">Mischen</button>' +
              '<div class="rw-search-inline">' +
                '<span class="search-ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
                '<input id="rwSearch" class="search-input" type="search" value="' + esc(ep.rwSearch) + '" placeholder="Redewendung suchen …">' +
              '</div>' +
              (masteredCount > 0 ? '<button type="button" class="fc-link-btn" id="btnRwClearProg">Zurücksetzen</button>' : '') +
            '</div>'
          : (ep.rwMode === 'list'
            ? '<div class="rw-opts-strip">' +
                '<div class="rw-search-inline" style="max-width:420px">' +
                  '<span class="search-ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
                  '<input id="rwSearch" class="search-input" type="search" value="' + esc(ep.rwSearch) + '" placeholder="' + items.length + ' Redewendungen durchsuchen …">' +
                '</div>' +
                '<button type="button" class="rw-ghost-btn' + (ep.rwShowVn ? ' is-on' : '') + '" id="btnRwVn">' + (ep.rwShowVn ? 'Übersetzungen ausblenden' : 'Übersetzungen einblenden') + '</button>' +
              '</div>'
            : ''));

      let bodyHtml = '';

      if (ep.rwMode === 'cards') {
        let deck = ep.rwOnlyOpen ? baseFiltered.filter(it => !ep.rwMastered[it.id]) : baseFiltered.slice();
        if (ep.rwShuffledOrder && ep.rwShuffledOrder.length) {
          const orderIdx = {};
          ep.rwShuffledOrder.forEach((id, i) => { orderIdx[id] = i; });
          deck.sort((a, b) => (orderIdx[a.id] ?? 99999) - (orderIdx[b.id] ?? 99999));
        }

        if (!deck.length) {
          bodyHtml =
            '<section class="work-card">' +
              '<div class="empty-state">' +
                (ep.rwOnlyOpen && baseFiltered.length
                  ? 'Alle ' + baseFiltered.length + ' Redewendungen in diesem Filter sind bereits als „Sicher gewusst“ markiert!'
                  : 'Keine Redewendung für diesen Filter gefunden.') +
                '<div style="margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
                  (ep.rwOnlyOpen ? '<button type="button" class="btn btn-primary btn-sm" id="btnRwShowAllDeck">Alle Karten anzeigen</button>' : '') +
                  '<button type="button" class="btn btn-soft btn-sm" id="btnRwResetFilter">Filter zurücksetzen</button>' +
                '</div>' +
              '</div>' +
            '</section>';
        } else {
          if (ep.rwCardIdx >= deck.length) ep.rwCardIdx = 0;
          if (ep.rwCardIdx < 0) ep.rwCardIdx = deck.length - 1;
          const it = deck[ep.rwCardIdx];
          const tObj = topicMap[it.topic];
          const mId = 'rw-' + it.id;
          const pinned = api.isInMerk ? api.isInMerk(mId) : false;
          const isMastered = !!ep.rwMastered[it.id];
          const showDef = ep.rwCardRevealMode === 'show' || ep.rwCardRevealed;
          const imgFirstActive = !!(ep.rwImgFirst && it.img && !ep.rwCardRevealed);
          const pct = baseFiltered.length ? Math.round((masteredCount / baseFiltered.length) * 100) : 0;

          const hasImg = !!it.img;
          const metaParts = [tObj ? tObj.short : '', it.level || 'B2', (it.register && it.register !== 'neutral') ? it.register : ''].filter(Boolean).join(' · ');
          bodyHtml =
            '<div class="fc-deck">' +
              '<button type="button" class="fc-nav-rail" id="btnRwPrev" aria-label="Vorherige Karte"' + (deck.length <= 1 ? ' disabled' : '') + '>' +
                '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
              '</button>' +
              '<article class="fc-card">' +
                (hasImg
                  ? '<div class="fc-media-top' + (imgFirstActive ? ' is-hero' : '') + '" data-rwzoom="' + esc(it.img) + '" data-rwcap="' + (imgFirstActive ? '' : esc(it.term)) + '">' +
                      '<img src="' + esc(it.img) + '" width="960" height="720" alt="Illustration zur Redewendung" decoding="async" fetchpriority="high" onerror="this.parentElement.style.display=\'none\'">' +
                    '</div>'
                  : '') +
                '<div class="fc-content-col">' +
                  '<div class="fc-card-top">' +
                    '<span class="fc-meta-plain">' + esc(metaParts) + (isMastered ? ' · <span class="fc-meta-done">✓ Gewusst</span>' : '') + '</span>' +
                    '<div class="fc-card-tools">' +
                      (!imgFirstActive ? '<button type="button" class="fc-icon-btn" id="btnRwSpeakCard" aria-label="Anhören" title="Anhören">🔊</button>' : '') +
                      '<button type="button" class="fc-icon-btn' + (pinned ? ' is-pinned' : '') + '" id="btnRwPinCard" title="In Merkbox speichern">' + (pinned ? '★ Gemerkt' : '☆ Merken') + '</button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="fc-card-body">' +
                    (imgFirstActive
                      ? '<button type="button" class="fc-reveal-btn" id="btnRwRevealCard">Welche Redewendung passt zu diesem Bild?<br><span style="font-size:12.5px;font-weight:500">Klicken oder Leertaste zum Aufdecken</span></button>'
                      : '<h2 class="fc-term">' + esc(it.term) + '</h2>' +
                        (showDef
                          ? '<p class="fc-def-plain">' + esc(it.defDe) + '</p>' +
                            (it.examples && it.examples.length
                              ? '<div class="fc-ex-list">' +
                                  it.examples.map((ex, ei) =>
                                    '<div class="fc-ex-line" data-rwexspk="' + ei + '" title="Klicken zum Anhören">' +
                                      esc(ex.de) +
                                      (ep.rwCardVn && ex.vi ? '<div class="fc-ex-vi-plain">' + esc(ex.vi) + '</div>' : '') +
                                    '</div>'
                                  ).join('') +
                                '</div>'
                              : '') +
                            (ep.rwCardVn
                              ? '<div class="fc-vn-plain">' +
                                  '<div class="fc-vn-main">' + esc(it.meaningVi) + '</div>' +
                                  (it.note ? '<div class="fc-vn-note">' + esc(it.note) + '</div>' : '') +
                                '</div>'
                              : '')
                          : '<button type="button" class="fc-reveal-btn" id="btnRwRevealCard">Erklärung (De–De) &amp; Beispiele aufdecken</button>')) +
                  '</div>' +
                  '<div class="fc-card-foot">' +
                    (!imgFirstActive && showDef
                      ? '<button type="button" class="fc-link-btn" id="btnRwCardVn">' + (ep.rwCardVn ? 'Übersetzung ausblenden' : 'Übersetzung (VN)') + '</button>'
                      : '<span></span>') +
                    '<div class="fc-foot-right">' +
                      '<button type="button" class="fc-link-btn" id="btnRwUnsure">Nochmal</button>' +
                      '<button type="button" class="btn btn-primary btn-sm" id="btnRwKnow">' + (isMastered ? 'Weiter →' : 'Gewusst ✓') + '</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</article>' +
              '<button type="button" class="fc-nav-rail" id="btnRwNext" aria-label="Nächste Karte"' + (deck.length <= 1 ? ' disabled' : '') + '>' +
                '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
              '</button>' +
            '</div>' +
            '<div class="fc-foot-meta tabular-nums">' +
              '<span>' + (ep.rwCardIdx + 1) + ' / ' + deck.length + '</span>' +
              '<span>·</span>' +
              '<span>' + masteredCount + ' gemeistert (' + pct + '%)</span>' +
            '</div>';
        }
      } else if (ep.rwMode === 'list') {
        const visible = baseFiltered.slice(0, ep.rwListLimit);
        bodyHtml =
          (visible.length
            ? '<div class="card-grid is-2col">' +
                visible.map((it, idx) => {
                  const showVn = ep.rwShowVn || !!ep.rwOpenVn[it.id];
                  const tObj = topicMap[it.topic];
                  const mId = 'rw-' + it.id;
                  const pinned = api.isInMerk ? api.isInMerk(mId) : false;
                  return '<article class="rw-card">' +
                    '<div class="rw-card-top">' +
                      '<div class="rw-card-head">' +
                        '<div class="rw-meta-row">' +
                          (tObj ? '<span class="badge">' + tObj.num + ' · ' + esc(tObj.short) + '</span>' : '') +
                          '<span class="rw-chip-sub">' + esc(it.level || 'B2') + '</span>' +
                          (it.register && it.register !== 'neutral' ? '<span class="rw-chip-sub">' + esc(it.register) + '</span>' : '') +
                        '</div>' +
                        '<h3 class="rw-term" style="width:100%">' + esc(it.term) + '</h3>' +
                      '</div>' +
                      '<div class="rw-actions">' +
                        '<button type="button" class="btn btn-soft btn-sm" data-rwspk="' + idx + '" title="Anhören" aria-label="Anhören">🔊</button>' +
                        '<button type="button" class="btn btn-sm' + (pinned ? ' is-pinned' : ' btn-soft') + '" data-rwpin="' + it.id + '" title="Merken" aria-label="Merken">' + (pinned ? '★' : '☆') + '</button>' +
                        '<button type="button" class="btn btn-sm' + (showVn ? ' btn-primary' : ' btn-soft') + '" data-rwvn="' + it.id + '">' + (showVn ? 'VN ✓' : 'VN') + '</button>' +
                      '</div>' +
                    '</div>' +
                    (it.img ? '<img class="rw-card-img" src="' + esc(it.img) + '" width="960" height="720" alt="Illustration zur Redewendung" loading="lazy" decoding="async" data-rwzoom="' + esc(it.img) + '" data-rwcap="' + esc(it.term) + '" onerror="this.style.display=\'none\'">' : '') +
                    '<p class="rw-def">' + esc(it.defDe) + '</p>' +
                    (showVn && it.meaningVi ? '<div class="rw-vi-mean">' + esc(it.meaningVi) + '</div>' : '') +
                    (it.examples && it.examples.length
                      ? '<div class="rw-examples">' +
                          it.examples.map(ex =>
                            '<div class="rw-ex">' +
                              '<div class="rw-ex-de">' + esc(ex.de) + '</div>' +
                              (showVn && ex.vi ? '<div class="rw-ex-vi">' + esc(ex.vi) + '</div>' : '') +
                            '</div>'
                          ).join('') +
                        '</div>'
                      : '') +
                    (showVn && it.note ? '<div class="rw-note">' + esc(it.note) + '</div>' : '') +
                  '</article>';
                }).join('') +
              '</div>' +
              (visible.length < baseFiltered.length
                ? '<div class="rw-more-wrap"><button type="button" class="btn btn-soft" id="btnRwLoadMore">Weitere anzeigen (' + Math.min(40, baseFiltered.length - visible.length) + ' von ' + (baseFiltered.length - visible.length) + ' verbleibend)</button></div>'
                : '')
            : '<div class="empty-state">Kein Ausdruck gefunden. Versuche ein anderes Suchwort oder Thema.</div>');
      } else {
        // 3 · Kurz-Quiz (6 Fragen aus aktuellem Filter)
        const pool = baseFiltered.length >= 4 ? baseFiltered : items;
        if (!ep.rwQuizSet.length) {
          const picked = pool.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(6, pool.length));
          ep.rwQuizSet = picked.map(target => {
            const distractors = pool.filter(x => x.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
            const opts = [target].concat(distractors).sort(() => Math.random() - 0.5);
            return { target, opts, answer: opts.findIndex(o => o.id === target.id) };
          });
          ep.rwQuizIdx = 0;
          ep.rwQuizPick = {};
        }
        const qItem = ep.rwQuizSet[ep.rwQuizIdx];
        const picked = ep.rwQuizPick[ep.rwQuizIdx];
        const graded = typeof picked === 'number';
        const ok = graded && picked === qItem.answer;
        let correctSoFar = 0;
        Object.keys(ep.rwQuizPick).forEach(k => {
          const qi = Number(k);
          if (ep.rwQuizSet[qi] && ep.rwQuizPick[k] === ep.rwQuizSet[qi].answer) correctSoFar++;
        });
        bodyHtml =
          '<section class="work-card">' +
            '<div class="work-top">' +
              '<span class="kicker tabular-nums">Kurz-Quiz · Frage ' + (ep.rwQuizIdx + 1) + ' / ' + ep.rwQuizSet.length + '</span>' +
              '<span class="badge tabular-nums">' + correctSoFar + ' richtig</span>' +
            '</div>' +
            '<div class="context-box">' +
              '<div class="context-who">Welche Redewendung passt zu dieser Erklärung?</div>' +
              '<div style="font-size:15.5px;font-weight:600;color:#142b50">' + esc(qItem.target.defDe) + '</div>' +
            '</div>' +
            '<div class="opt-stack">' +
              qItem.opts.map((opt, oi) => {
                let cls = 'opt-btn';
                if (graded) {
                  if (oi === qItem.answer) cls += ' is-good';
                  else if (oi === picked && !ok) cls += ' is-bad';
                }
                return '<button type="button" class="' + cls + '" data-rwqopt="' + oi + '">' + esc(opt.term) + '</button>';
              }).join('') +
            '</div>' +
            (graded
              ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '">' +
                  '<strong>' + (ok ? 'Richtig!' : 'Nicht ganz.') + '</strong> ' +
                  esc(qItem.target.term) +
                  (qItem.target.examples && qItem.target.examples[0] ? '<div style="margin-top:4px;font-weight:400">' + esc(qItem.target.examples[0].de) + '</div>' : '') +
                  (!ok ? ' <em style="display:block;margin-top:4px">— automatisch in deiner Merkbox gespeichert.</em>' : '') +
                '</div>'
              : '') +
            '<div class="work-foot">' +
              '<button type="button" class="btn btn-sm" id="btnRwNewQuiz">Neue Runde</button>' +
              (ep.rwQuizIdx < ep.rwQuizSet.length - 1
                ? '<button type="button" class="btn btn-primary" id="btnRwNextQ">Nächste Frage →</button>'
                : '<button type="button" class="btn btn-primary" id="btnRwNewQuiz2">Noch eine Runde →</button>') +
            '</div>' +
          '</section>';
      }

      api.app.innerHTML =
        (ep.rwMode === 'cards' ? '<div class="rw-shell">' + headStripHtml + bodyHtml + '</div>' : headStripHtml + bodyHtml);

      const bOpts = document.getElementById('btnRwOpts');
      if (bOpts) bOpts.onclick = () => { ep.rwOptsOpen = !ep.rwOptsOpen; api.render(); };

      // Mode tab switching
      document.querySelectorAll('[data-rwmode]').forEach(b => {
        b.onclick = () => {
          ep.rwMode = b.dataset.rwmode;
          if (ep.rwMode === 'quiz') ep.rwQuizSet = [];
          api.render();
        };
      });
      // Topic select
      const ts = document.getElementById('rwTopicSel');
      if (ts) ts.onchange = e => {
        ep.rwTopic = e.target.value;
        ep.rwCardIdx = 0;
        ep.rwCardVn = false;
        ep.rwCardRevealed = false;
        ep.rwListLimit = 40;
        ep.rwQuizSet = [];
        api.render();
      };
      // Level select
      const lvs = document.getElementById('rwLvSel');
      if (lvs) lvs.onchange = e => {
        ep.rwLevel = e.target.value;
        ep.rwCardIdx = 0;
        ep.rwCardVn = false;
        ep.rwCardRevealed = false;
        ep.rwListLimit = 40;
        ep.rwQuizSet = [];
        api.render();
      };
      // Search input
      const rs = document.getElementById('rwSearch');
      if (rs) {
        rs.oninput = e => {
          ep.rwSearch = e.target.value;
          ep.rwCardIdx = 0;
          ep.rwCardVn = false;
          ep.rwCardRevealed = false;
          ep.rwListLimit = 40;
          ep.rwQuizSet = [];
          api.render();
          const fresh = document.getElementById('rwSearch');
          if (fresh) {
            fresh.focus();
            fresh.setSelectionRange(fresh.value.length, fresh.value.length);
          }
        };
      }

      if (ep.rwMode === 'cards') {
        let deck = ep.rwOnlyOpen ? baseFiltered.filter(it => !ep.rwMastered[it.id]) : baseFiltered.slice();
        if (ep.rwShuffledOrder && ep.rwShuffledOrder.length) {
          const orderIdx = {};
          ep.rwShuffledOrder.forEach((id, i) => { orderIdx[id] = i; });
          deck.sort((a, b) => (orderIdx[a.id] ?? 99999) - (orderIdx[b.id] ?? 99999));
        }

        const btnAllDeck = document.getElementById('btnRwShowAllDeck');
        if (btnAllDeck) btnAllDeck.onclick = () => { ep.rwOnlyOpen = false; ep.rwCardIdx = 0; api.render(); };
        const btnReset = document.getElementById('btnRwResetFilter');
        if (btnReset) btnReset.onclick = () => { ep.rwTopic = 'Alle'; ep.rwLevel = 'Alle'; ep.rwSearch = ''; ep.rwOnlyOpen = false; ep.rwCardIdx = 0; api.render(); };

        if (deck.length) {
          const it = deck[Math.min(ep.rwCardIdx, deck.length - 1)];
          const tObj = topicMap[it.topic];
          const mId = 'rw-' + it.id;

          const goPrev = () => {
            ep.rwCardIdx = (ep.rwCardIdx - 1 + deck.length) % deck.length;
            ep.rwCardVn = false;
            ep.rwCardRevealed = false;
            api.render();
          };
          const goNext = () => {
            ep.rwCardIdx = (ep.rwCardIdx + 1) % deck.length;
            ep.rwCardVn = false;
            ep.rwCardRevealed = false;
            api.render();
          };
          const togglePin = () => {
            if (api.isInMerk && api.isInMerk(mId) && api.removeMerk) {
              api.removeMerk(mId);
            } else {
              api.addMerk({
                id: mId,
                level: it.level || 'B2',
                source: 'Redewendungen · ' + (tObj ? tObj.short : 'Alltag'),
                front: it.term,
                back: it.defDe,
                note: it.meaningVi ? 'Bedeutung: ' + it.meaningVi : ''
              });
            }
            api.render();
          };

          const bPrev = document.getElementById('btnRwPrev');
          const bNext = document.getElementById('btnRwNext');
          if (bPrev) bPrev.onclick = goPrev;
          if (bNext) bNext.onclick = goNext;

          const bSpk = document.getElementById('btnRwSpeakCard');
          if (bSpk) bSpk.onclick = () => api.speakDe(it.term);

          const bPin = document.getElementById('btnRwPinCard');
          if (bPin) bPin.onclick = togglePin;

          const bRev = document.getElementById('btnRwRevealCard');
          if (bRev) bRev.onclick = () => { ep.rwCardRevealed = true; api.render(); };

          const bVn = document.getElementById('btnRwCardVn');
          if (bVn) bVn.onclick = () => { ep.rwCardVn = !ep.rwCardVn; api.render(); };

          document.querySelectorAll('[data-rwexspk]').forEach(b => {
            b.onclick = () => {
              const ex = it.examples && it.examples[Number(b.dataset.rwexspk)];
              if (ex) api.speakDe(ex.de);
            };
          });

          const bImgFirst = document.getElementById('btnRwImgFirst');
          if (bImgFirst) bImgFirst.onclick = () => {
            ep.rwImgFirst = !ep.rwImgFirst;
            ep.rwCardRevealed = false;
            api.render();
          };

          const bRevMode = document.getElementById('btnRwRevealMode');
          if (bRevMode) bRevMode.onclick = () => {
            ep.rwCardRevealMode = ep.rwCardRevealMode === 'show' ? 'hide' : 'show';
            ep.rwCardRevealed = false;
            api.render();
          };

          // Preload next card's image (1-step ahead) for instant slide transition
          if (deck.length > 1 && typeof Image === 'function') {
            const nxt = deck[(ep.rwCardIdx + 1) % deck.length];
            if (nxt && nxt.img) {
              const pre = new Image();
              pre.src = nxt.img;
            }
          }

          const bOnly = document.getElementById('btnRwOnlyOpen');
          if (bOnly) bOnly.onclick = () => { ep.rwOnlyOpen = !ep.rwOnlyOpen; ep.rwCardIdx = 0; ep.rwCardVn = false; ep.rwCardRevealed = false; api.render(); };

          const bShuf = document.getElementById('btnRwShuffle');
          if (bShuf) bShuf.onclick = () => {
            ep.rwShuffledOrder = items.map(x => x.id).sort(() => Math.random() - 0.5);
            ep.rwCardIdx = 0;
            ep.rwCardVn = false;
            ep.rwCardRevealed = false;
            api.render();
          };

          const bUnsure = document.getElementById('btnRwUnsure');
          if (bUnsure) bUnsure.onclick = () => {
            delete ep.rwMastered[it.id];
            saveRwMastered();
            if (api.isInMerk && !api.isInMerk(mId)) {
              api.addMerk({
                id: mId,
                level: it.level || 'B2',
                source: 'Redewendungen · ' + (tObj ? tObj.short : 'Alltag'),
                front: it.term,
                back: it.defDe,
                note: it.meaningVi ? 'Bedeutung: ' + it.meaningVi : ''
              });
            }
            goNext();
          };

          const bKnow = document.getElementById('btnRwKnow');
          if (bKnow) bKnow.onclick = () => {
            ep.rwMastered[it.id] = 1;
            saveRwMastered();
            if (ep.rwOnlyOpen) {
              ep.rwCardVn = false;
              ep.rwCardRevealed = false;
              api.render();
            } else {
              goNext();
            }
          };

          const bClear = document.getElementById('btnRwClearProg');
          if (bClear) bClear.onclick = () => {
            baseFiltered.forEach(x => { delete ep.rwMastered[x.id]; });
            saveRwMastered();
            ep.rwCardIdx = 0;
            api.render();
          };

          rwKeyHandler = e => {
            const tag = (e.target && e.target.tagName) || '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
            else if (e.key === ' ' && (ep.rwCardRevealMode === 'hide' || ep.rwImgFirst) && !ep.rwCardRevealed) {
              e.preventDefault(); ep.rwCardRevealed = true; api.render();
            } else if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey) {
              e.preventDefault(); togglePin();
            }
          };
          window.addEventListener('keydown', rwKeyHandler);
        }
      } else if (ep.rwMode === 'list') {
        const visible = baseFiltered.slice(0, ep.rwListLimit);
        const btnVn = document.getElementById('btnRwVn');
        if (btnVn) btnVn.onclick = () => {
          ep.rwShowVn = !ep.rwShowVn;
          if (!ep.rwShowVn) ep.rwOpenVn = {};
          api.render();
        };
        document.querySelectorAll('[data-rwvn]').forEach(b => {
          b.onclick = () => {
            const id = Number(b.dataset.rwvn);
            ep.rwOpenVn[id] = !ep.rwOpenVn[id];
            api.render();
          };
        });
        document.querySelectorAll('[data-rwspk]').forEach(b => {
          b.onclick = () => {
            const it = visible[Number(b.dataset.rwspk)];
            if (!it) return;
            const ex = it.examples && it.examples[0] ? '. ' + it.examples[0].de : '';
            api.speakDe(it.term + ex);
          };
        });
        document.querySelectorAll('[data-rwpin]').forEach(b => {
          b.onclick = () => {
            const id = Number(b.dataset.rwpin);
            const it = items.find(x => x.id === id);
            if (!it) return;
            const mId = 'rw-' + it.id;
            const tObj = topicMap[it.topic];
            if (api.isInMerk && api.isInMerk(mId) && api.removeMerk) api.removeMerk(mId);
            else api.addMerk({ id: mId, level: it.level || 'B2', source: 'Redewendungen · ' + (tObj ? tObj.short : 'Alltag'), front: it.term, back: it.defDe, note: it.meaningVi ? 'Bedeutung: ' + it.meaningVi : '' });
            api.render();
          };
        });
        const btnMore = document.getElementById('btnRwLoadMore');
        if (btnMore) btnMore.onclick = () => { ep.rwListLimit += 40; api.render(); };
      } else {
        document.querySelectorAll('[data-rwqopt]').forEach(b => {
          b.onclick = () => {
            if (typeof ep.rwQuizPick[ep.rwQuizIdx] === 'number') return;
            const oi = Number(b.dataset.rwqopt);
            const qItem = ep.rwQuizSet[ep.rwQuizIdx];
            ep.rwQuizPick[ep.rwQuizIdx] = oi;
            if (oi !== qItem.answer) {
              const tObj = topicMap[qItem.target.topic];
              api.addMerk({
                id: 'rw-' + qItem.target.id,
                level: qItem.target.level || 'B2',
                source: 'Redewendungen-Quiz · ' + (tObj ? tObj.short : 'Alltag'),
                front: qItem.target.term,
                back: qItem.target.defDe,
                note: qItem.target.meaningVi ? 'Bedeutung: ' + qItem.target.meaningVi : ''
              });
            }
            api.render();
          };
        });
        const bNextQ = document.getElementById('btnRwNextQ');
        if (bNextQ) bNextQ.onclick = () => { ep.rwQuizIdx++; api.render(); };
        const resetQ = () => { ep.rwQuizSet = []; ep.rwQuizIdx = 0; ep.rwQuizPick = {}; api.render(); };
        const bNew1 = document.getElementById('btnRwNewQuiz');
        const bNew2 = document.getElementById('btnRwNewQuiz2');
        if (bNew1) bNew1.onclick = resetQ;
        if (bNew2) bNew2.onclick = resetQ;
      }
      document.querySelectorAll('[data-rwzoom]').forEach(el => {
        el.onclick = () => openRwLightbox(el.dataset.rwzoom, el.dataset.rwcap || '');
      });
      return;
    }
  }

  return {
    renderLueckentext,
    bindLueckentext,
    renderZuordnung,
    bindZuordnung,
    renderKreuzwort,
    bindKreuzwort,
    renderStandalone,
    detachKeys
  };
})();
