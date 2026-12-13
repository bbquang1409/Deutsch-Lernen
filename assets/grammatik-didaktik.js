/* ==========================================================================
   Deutsch-Lernen Studio v2 — Clean Animated DaF Theory Lesson (1 · Verstehen)
   - No nested sub-tabs; no duplicate exercises (links directly to 2 · Übungen)
   - Hero animated stage (Replay, 0.5x/1x/2x, Skip) -> Compact contrast table
     -> 3 Merksätze -> Compact Fallen -> Collapsible Regeln & Begriffe
   - 100% Deutsch UI by default; Vietnamese opt-in toggle
   ========================================================================== */
window.DLGramDidaktik = (function () {
  'use strict';

  const st = {
    topicId: '',
    sceneIdx: 0,
    speed: 1,
    skipped: false,
    playKey: 0,
    showVi: false
  };

  const CHOREO = {
    'b1-konnektoren': {
      s1: {
        arc: null,
        tokens: [
          { t: 'Es regnet heute stark.', role: 'block', tag: 'Grund', anim: 'fade' },
          { t: 'Wir bleiben zu Hause.', role: 'block', tag: 'Folge', anim: 'fade' }
        ]
      },
      s2: {
        arc: null,
        tokens: [
          { t: 'Wir bleiben zu Hause,' },
          { t: 'denn', role: 'conj', tag: 'Pos. 0', anim: 'drop' },
          { t: 'es', role: 'subj', tag: 'Pos. 1' },
          { t: 'regnet', role: 'verb', tag: 'Pos. 2 (bleibt)', anim: 'stay' },
          { t: 'heute stark.' }
        ]
      },
      s3: {
        tokens: [
          { t: 'Es regnet heute stark.' },
          { t: 'Deshalb', role: 'conj', tag: 'Pos. 1', anim: 'drop' },
          { t: 'bleiben', role: 'verb', tag: 'Pos. 2 (vor Subjekt)', anim: 'jump-before' },
          { t: 'wir', role: 'subj', anim: 'slide-right' },
          { t: 'zu Hause.' }
        ]
      },
      s4: {
        tokens: [
          { t: 'Wir bleiben zu Hause,' },
          { t: 'weil', role: 'conj', tag: 'Nebensatz', anim: 'drop' },
          { t: 'es', role: 'subj' },
          { t: 'heute stark', anim: 'slide-left' },
          { t: 'regnet.', role: 'verb', tag: 'Verb → Ende', anim: 'fly-end' }
        ]
      },
      s5: {
        tokens: [
          { t: 'Weil es heute stark regnet,', role: 'block', tag: 'Pos. 1 (Nebensatz)', anim: 'slide-front' },
          { t: 'bleiben', role: 'verb', tag: 'Pos. 2', anim: 'stay' },
          { t: 'wir', role: 'subj' },
          { t: 'zu Hause.' }
        ]
      }
    },
    'a1-nom-akk': {
      s1: {
        arc: null,
        tokens: [
          { t: 'Der Kellner', role: 'subj', tag: 'Wer? · Nominativ', anim: 'stay' },
          { t: 'bringt', role: 'verb', tag: 'Pos. 2' },
          { t: 'das Wasser.' }
        ]
      },
      s2: {
        arc: null,
        tokens: [
          { t: 'Ich', role: 'subj', tag: 'Wer?' },
          { t: 'sehe', role: 'verb', tag: 'Pos. 2' },
          { t: 'den', from: 'der', role: 'morph', tag: 'maskulin · Akkusativ', anim: 'morph-in' },
          { t: 'Kellner.' }
        ]
      },
      s3: {
        arc: null,
        tokens: [
          { t: 'Ich kaufe' },
          { t: 'einen', from: 'ein', role: 'morph', tag: '+ -en', anim: 'morph-in' },
          { t: 'Kaffee und habe' },
          { t: 'keinen', from: 'kein', role: 'morph', tag: '+ -en', anim: 'morph-in' },
          { t: 'Zucker.' }
        ]
      },
      s4: {
        arc: null,
        tokens: [
          { t: 'Ich trinke' },
          { t: 'die Milch', role: 'block', tag: 'feminin · bleibt gleich', anim: 'stay' },
          { t: 'und' },
          { t: 'das Wasser.', role: 'block', tag: 'neutral · bleibt gleich', anim: 'stay' }
        ]
      }
    },
    'a2-perfekt': {
      s1: {
        arc: null,
        tokens: [
          { t: 'Ich', role: 'subj', tag: 'Pos. 1' },
          { t: 'koche', role: 'verb', tag: 'Pos. 2 (Präsens)', anim: 'stay' },
          { t: 'am Sonntag Suppe.' }
        ]
      },
      s2: {
        tokens: [
          { t: 'Ich', role: 'subj' },
          { t: 'habe', role: 'verb', tag: 'Pos. 2 (Hilfsverb)', anim: 'drop' },
          { t: 'am Sonntag Suppe' },
          { t: 'gekocht.', role: 'verb', tag: 'Ende (Partizip II)', anim: 'fly-end' }
        ]
      },
      s3: {
        tokens: [
          { t: 'Ich', role: 'subj' },
          { t: 'bin', role: 'verb', tag: 'Pos. 2 (sein · A → B)', anim: 'drop' },
          { t: 'am Sonntag nach Da Lat' },
          { t: 'gefahren.', role: 'verb', tag: 'Ende (Partizip II)', anim: 'fly-end' }
        ]
      },
      s4: {
        tokens: [
          { t: 'Am Sonntag', role: 'block', tag: 'Pos. 1', anim: 'slide-front' },
          { t: 'habe', role: 'verb', tag: 'Pos. 2', anim: 'stay' },
          { t: 'ich', role: 'subj', anim: 'slide-right' },
          { t: 'Suppe' },
          { t: 'gekocht.', role: 'verb', tag: 'Ende', anim: 'stay' }
        ]
      }
    }
  };

  function getLesson(topicId) {
    const map = window.DL_GRAMMATIK_LESSONS || {};
    return map[topicId] || null;
  }

  function hasTopic(topicId) {
    return !!getLesson(topicId);
  }

  function ensureTopic(topicId) {
    if (st.topicId !== topicId) {
      st.topicId = topicId;
      st.sceneIdx = 0;
      st.skipped = false;
      st.playKey += 1;
    }
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function viLine(obj, esc) {
    if (!st.showVi || !obj || !obj.vi) return '';
    return '<div class="gd-vi">' + esc(obj.vi) + '</div>';
  }

  function renderStage(topicId, sc, esc) {
    const c = (CHOREO[topicId] && CHOREO[topicId][sc.id]) || null;
    const durMs = Math.round(900 / st.speed);
    const cls = 'gd-stage' + (st.skipped ? ' is-final' : '');

    if (!c) {
      return '<div class="' + cls + '" style="--gd-dur:' + durMs + 'ms"><div class="gd-tok-word">' + esc(sc.sentence) + '</div></div>';
    }

    const arcHtml = c.arc
      ? '<div class="gd-arc is-' + c.arc.dir + '" aria-hidden="true">' +
          '<svg viewBox="0 0 220 26" width="220" height="26" fill="none">' +
            (c.arc.dir === 'right'
              ? '<path d="M12 22 Q110 2 204 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" /><path d="M198 14 L206 20 L197 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />'
              : '<path d="M208 22 Q110 2 16 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" /><path d="M22 14 L14 20 L23 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />') +
          '</svg>' +
          '<span>' + esc(c.arc.label) + '</span>' +
        '</div>'
      : '';

    const tokensHtml = c.tokens.map((tok, i) => {
      const rCls = tok.role ? ' is-' + tok.role : '';
      const aCls = tok.anim ? ' anim-' + tok.anim : '';
      const morphHtml = tok.from
        ? '<span class="gd-morph-from">' + esc(tok.from) + '</span><span class="gd-morph-arrow">→</span>'
        : '';
      const tagHtml = tok.tag ? '<span class="gd-tok-tag">' + esc(tok.tag) + '</span>' : '';
      return (
        '<span class="gd-tok' + rCls + aCls + '" style="--gd-delay:' + (i * 90) + 'ms">' +
          '<span class="gd-tok-word">' + morphHtml + esc(tok.t) + '</span>' +
          tagHtml +
        '</span>'
      );
    }).join(' ');

    return (
      '<div class="' + cls + '" data-play-key="' + st.playKey + '" style="--gd-dur:' + durMs + 'ms">' +
        arcHtml +
        '<div class="gd-tok-line' + (c.klammer ? ' has-klammer' : '') + '">' + tokensHtml + '</div>' +
      '</div>'
    );
  }

  function render(g, esc, opts) {
    esc = esc || escHtml;
    opts = opts || {};
    const L = getLesson(g.id);
    if (!L) return '';
    ensureTopic(g.id);

    const sIdx = Math.max(0, Math.min(st.sceneIdx, L.scenes.length - 1));
    const sc = L.scenes[sIdx];
    const totalUeb = opts.totalUeb || 0;

    return (
      '<article class="gd-sheet" data-gd-topic="' + esc(g.id) + '">' +

        /* 1. COMPACT GOAL + OPT-IN VIETNAMESE TOGGLE (NO NESTED TABS!) */
        '<div class="gd-top-row">' +
          '<p class="gd-goal-line"><strong>Ziel:</strong> ' + esc(L.goal.de) + viLine(L.goal, esc) + '</p>' +
          '<button type="button" class="gd-vi-toggle' + (st.showVi ? ' is-on' : '') + '" data-gd-action="toggle-vi">' +
            (st.showVi ? 'VI: An' : 'Vietnamesisch') +
          '</button>' +
        '</div>' +

        /* 2. HERO ANIMATED STAGE */
        renderStage(g.id, sc, esc) +
        '<p class="gd-stage-cap">' + esc(sc.caption.de) + '</p>' +
        viLine(sc.caption, esc) +

        '<div class="gd-controls">' +
          '<div class="gd-scene-bar">' +
            '<button type="button" class="btn btn-soft btn-sm" data-gd-action="prev-scene"' + (sIdx === 0 ? ' disabled' : '') + '>← Zurück</button>' +
            '<div class="gd-scene-pills" role="tablist">' +
              L.scenes.map((_, i) =>
                '<button type="button" class="gd-pill' + (i === sIdx ? ' is-active' : '') + '" data-gd-scene="' + i + '">' + (i + 1) + '</button>'
              ).join('') +
            '</div>' +
            '<button type="button" class="btn btn-sm" data-gd-action="next-scene"' + (sIdx === L.scenes.length - 1 ? ' disabled' : '') + '>Weiter →</button>' +
          '</div>' +
          '<div class="gd-anim-bar">' +
            '<button type="button" class="gd-ctl-btn" data-gd-action="replay">↻ Nochmal</button>' +
            '<div class="gd-speed-grp" role="group" aria-label="Geschwindigkeit">' +
              [0.5, 1, 2].map(sp =>
                '<button type="button" class="gd-spd' + (st.speed === sp ? ' is-active' : '') + '" data-gd-speed="' + sp + '">' + String(sp).replace('.', ',') + '×</button>'
              ).join('') +
            '</div>' +
            '<button type="button" class="gd-ctl-btn" data-gd-action="skip">⏭ Überspringen</button>' +
          '</div>' +
        '</div>' +

        /* 3. COMPACT CONTRAST TABLE */
        '<div class="gd-divider"></div>' +
        '<div class="gd-sec-label">' + esc(L.contrast.headline.de) + '</div>' +
        viLine(L.contrast.headline, esc) +
        '<div class="gd-table-wrap">' +
          '<table class="gd-table">' +
            '<thead><tr>' + L.contrast.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead>' +
            '<tbody>' +
              L.contrast.rows.map(row =>
                '<tr>' + row.map((cell, ci) => '<td' + (ci === 0 ? ' class="is-key"' : '') + '>' + esc(cell) + '</td>').join('') + '</tr>'
              ).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +

        /* 4. ULTRA-SHORT 3 MERKSÄTZE */
        '<div class="gd-divider"></div>' +
        '<div class="gd-sec-label">Kurz merken</div>' +
        '<ul class="gd-summary">' + L.summary.map(line => '<li>' + esc(line) + '</li>').join('') + '</ul>' +

        /* 5. COMPACT FALLEN (FALSCH / RICHTIG) */
        '<div class="gd-divider"></div>' +
        '<div class="gd-sec-label">Typische Fallen</div>' +
        '<div class="gd-traps">' +
          L.traps.map(t =>
            '<div class="gd-trap-row">' +
              '<div class="gd-trap-bad"><span class="gd-badge-bad">Falsch</span> ' + esc(t.bad) + '</div>' +
              '<div class="gd-trap-good"><span class="gd-badge-good">Richtig</span> ' + esc(t.good) + '</div>' +
              viLine(t.why, esc) +
            '</div>'
          ).join('') +
        '</div>' +

        /* 6. OPTIONAL DETAILS (COLLAPSED BY DEFAULT — NO TEXT WALL!) */
        '<div class="gd-divider"></div>' +
        '<details class="gd-gloss-det">' +
          '<summary>Regeln &amp; Signale im Detail (' + L.rules.length + ')</summary>' +
          '<ol class="gd-rules" style="margin-top:10px">' +
            L.rules.map(r =>
              '<li class="gd-rule-item">' +
                '<div class="gd-rule-main">' + esc(r.rule.de) + '</div>' +
                viLine(r.rule, esc) +
                '<div class="gd-rule-meta"><strong>Signal:</strong> ' + esc(r.signal.de) + ' · <span class="gd-rule-ex">' + esc(r.example) + '</span></div>' +
                '<div class="gd-rule-meta">' + esc(r.why.de) + '</div>' +
              '</li>'
            ).join('') +
          '</ol>' +
        '</details>' +

        '<details class="gd-gloss-det">' +
          '<summary>Begriffe einfach erklärt</summary>' +
          '<dl class="gd-glossary">' +
            Object.entries(L.glossary).map(([term, info]) =>
              '<div class="gd-gloss-item"><dt>' + esc(term) + '</dt><dd>' + esc(info.de) + ' <span class="gd-gloss-ex">(' + esc(info.example) + ')</span></dd></div>'
            ).join('') +
          '</dl>' +
        '</details>' +

        /* 7. DIRECT LINK TO EXISTING 2 · ÜBUNGEN TAB */
        '<div class="gd-step-foot">' +
          '<span class="gd-foot-hint">Verstanden? Jetzt direkt anwenden:</span>' +
          '<button type="button" class="btn btn-sm" data-gd-action="go-ueben">Zu den Übungen' + (totalUeb ? ' (' + totalUeb + ')' : '') + ' →</button>' +
        '</div>' +

      '</article>'
    );
  }

  function bind(container, rerender, onGoUeben) {
    if (!container) return;
    const sheet = container.querySelector('.gd-sheet');
    if (!sheet) return;
    const topicId = sheet.dataset.gdTopic;
    const L = getLesson(topicId);
    if (!L) return;
    ensureTopic(topicId);

    sheet.addEventListener('click', function (ev) {
      const btn = ev.target.closest('button');
      if (!btn) return;

      const act = btn.dataset.gdAction;
      if (act === 'toggle-vi') { st.showVi = !st.showVi; rerender(); return; }
      if (act === 'replay') { st.skipped = false; st.playKey += 1; rerender(); return; }
      if (act === 'skip') { st.skipped = true; rerender(); return; }
      if (act === 'prev-scene') { st.sceneIdx = Math.max(0, st.sceneIdx - 1); st.skipped = false; st.playKey += 1; rerender(); return; }
      if (act === 'next-scene') { st.sceneIdx = Math.min(L.scenes.length - 1, st.sceneIdx + 1); st.skipped = false; st.playKey += 1; rerender(); return; }
      if (act === 'go-ueben' && typeof onGoUeben === 'function') { onGoUeben(); return; }

      if (btn.dataset.gdSpeed != null) {
        st.speed = Number(btn.dataset.gdSpeed) || 1;
        st.skipped = false;
        st.playKey += 1;
        rerender();
        return;
      }
      if (btn.dataset.gdScene != null) {
        st.sceneIdx = Number(btn.dataset.gdScene) || 0;
        st.skipped = false;
        st.playKey += 1;
        rerender();
      }
    });
  }

  return {
    hasTopic: hasTopic,
    render: render,
    bind: bind
  };
})();
