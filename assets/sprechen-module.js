/* ==========================================================================
   Deutsch-Lernen Studio v2 — Sprechen-Studio Hub (A1–C1)
   Top-level coordinator for the Sprechen area, uniting equal child branches:
     1. Phonetik & Aussprache (DLPhonetikModule — 6 modules A1–B1, incl.
        06 · B1-Gesprochenes Deutsch with 41 native speaker clips)
     2. Shadowing-Studio (DLShadowingModule — 15 Studio D–A–CH lessons A1–C1
        with WordBoundary Karaoke, Echo/Flow/Rollenspiel & Speechling Recorder)
     3. Future branch slot: Dialog & Prüfungstraining Sprechen (A1–B2)
   ========================================================================== */
window.DLSprechenModule = (function () {
  'use strict';

  const sp = {
    tab: 'start' // start | phonetik | shadowing
  };

  const PHON_CARDS = [
    { id: 'phon-alphabet', title: 'Das Alphabet', desc: '26 Buchstaben + Umlaute (Ä Ö Ü ß) + Buchstabieralphabet mit Original-Audio.', badge: '30 Buchstaben · Original-Audio', level: 'A1' },
    { id: 'phon-regeln', title: 'Ausspracheregeln', desc: 'Wichtige Buchstabenkombinationen: ei, ie, eu, ch, sch, st/sp, ss/ß …', badge: '10 Regelgruppen · Beispiele', level: 'A1–A2' },
    { id: 'phon-betonung', title: 'Betonung & Wortakzent', desc: 'Komposita, trennbare & untrennbare Verben, Fremdwörter-Endungen (-ieren, -tion …).', badge: '4 Regelgruppen · Beispiele', level: 'A1–B1' },
    { id: 'phon-problemlaute', title: 'A1-Problemlaute', desc: 's/z, ch, r, h, Umlaute — gezielt mit Minimalpaaren vergleichen und nachsprechen.', badge: '5 Lautgruppen · Minimalpaare', level: 'A1–A2' },
    { id: 'phon-grundmuster', title: 'A1-Grundmuster', desc: 'Auslautverhärtung (b/d/g), Knacklaut zwischen Wörtern und Satzmelodie.', badge: '3 Grundmuster · Sätze', level: 'A1' },
    { id: 'phon-gesprochen', title: 'B1-Gesprochenes Deutsch', desc: 'Rhythmus & Reduktion (hab\', isses, haste, nix …), Assimilation & regionale Aussprache (D–A–CH) für das Hörverstehen.', badge: '41 Original-Clips · Muttersprachler', level: 'B1' }
  ];

  function phonCount() {
    return window.DLPhonetikModule ? window.DLPhonetikModule.count() : PHON_CARDS.length;
  }

  function canSeeC1() {
    return !!(window.DLTracking && window.DLTracking.canAccessC1 && window.DLTracking.canAccessC1());
  }

  function shadowCount() {
    const all = window.DL_SHADOWING || [];
    return canSeeC1() ? all.length : all.filter(x => x.level !== 'C1').length;
  }

  function buildHeader(esc) {
    const isStart = sp.tab === 'start';
    const isPhon = sp.tab === 'phonetik';
    const isSh = sp.tab === 'shadowing';
    const isAuf = sp.tab === 'aufnehmen';
    const pCnt = phonCount();
    const sCnt = shadowCount();

    const eyebrow = isPhon
      ? 'Sprechen · Phonetik & Aussprache · A1–B1'
      : isSh
        ? 'Sprechen · Shadowing-Studio · ' + (canSeeC1() ? 'A1–B2 (+ C1 privat)' : 'A1–B2')
        : isAuf
          ? 'Sprechen · Aufnehmen & Vergleichen · Modell → Ich'
          : 'Sprechen · Phonetik · Shadowing · Aufnahmestudio';

    const title = isPhon
      ? 'Phonetik &amp; Aussprache (' + pCnt + ' Module)'
      : isSh
        ? 'Shadowing-Studio (' + sCnt + ' Lektionen)'
        : isAuf
          ? 'Aufnehmen &amp; Vergleichen (' + sCnt + ' Lektionen)'
          : 'Sprechen-Studio';

    return (
      '<div class="page-head ' + (isStart ? 'is-start' : (isPhon ? 'lvl-a1' : (isAuf ? 'lvl-a2' : 'lvl-b1'))) + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">' + eyebrow + '</span>' +
          '<h1 class="page-title">' + title + '</h1>' +
        '</div>' +
        '<div class="pill-bar" role="tablist" aria-label="Sprechen-Bereich wählen">' +
          '<button type="button" role="tab" aria-selected="' + isStart + '" class="' + (isStart ? 'is-active' : '') + '" data-sptab="start">Übersicht</button>' +
          '<button type="button" role="tab" aria-selected="' + isPhon + '" class="' + (isPhon ? 'is-active' : '') + '" data-sptab="phonetik">1 · Phonetik (' + pCnt + ')</button>' +
          '<button type="button" role="tab" aria-selected="' + isSh + '" class="' + (isSh ? 'is-active' : '') + '" data-sptab="shadowing">2 · Shadowing (' + sCnt + ')</button>' +
          '<button type="button" role="tab" aria-selected="' + isAuf + '" class="' + (isAuf ? 'is-active' : '') + '" data-sptab="aufnehmen">3 · Aufnehmen (' + sCnt + ')</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindHeaderTabs(app, api) {
    app.querySelectorAll('[data-sptab]').forEach(b => {
      b.onclick = () => {
        sp.tab = b.dataset.sptab;
        render('sprechen', api);
      };
    });
  }

  function renderStart(headHtml, api) {
    const { app, esc } = api;
    const pCnt = phonCount();
    const sCnt = shadowCount();

    app.innerHTML = headHtml +
      '<section class="start-intro">' +
        '<p class="start-intro-lead">Sicher und natürlich Deutsch sprechen besteht aus mehreren Bausteinen: klare <strong>Phonetik &amp; Aussprache</strong>, flüssiger Rhythmus im <strong>Shadowing-Studio</strong> und freies Sprechen im Alltag.</p>' +
        '<div class="start-steps">' +
          '<div class="start-step"><span class="start-step-num">1 · Phonetik &amp; Laute</span><strong>Klar aussprechen &amp; verstehen</strong><span>Alphabet mit Original-Audio, Ausspracheregeln, Betonung, Problemlaute &amp; 41 echte B1-Clips.</span></div>' +
          '<div class="start-step"><span class="start-step-num">2 · Shadowing-Studio</span><strong>Flüssig mitsprechen (A1–B2)</strong><span>Studio-Lektionen mit Wort-Karaoke, Echo-Pause, Rollenspiel &amp; eigenem Aufnahmestudio.</span></div>' +
          '<div class="start-step"><span class="start-step-num">3 · Dialog &amp; Prüfung</span><strong>Frei sprechen (Ausbau)</strong><span>Prüfungstraining Sprechen (A1–B2), Redemittel-Dialoge &amp; Kurzvorträge als nächster Baustein.</span></div>' +
        '</div>' +
      '</section>' +

      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Trainingsbereich wählen</h2><span>3 aktive Bereiche · A1 – B2</span></div>' +
        '<div class="card-grid">' +

          '<div class="level-card lvl-a1" style="cursor:default">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left">' +
                '<span class="level-chip">A1–B1</span>' +
                '<span class="level-card-heading">1 · Phonetik &amp; Aussprache</span>' +
              '</div>' +
              '<span class="badge" style="background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.28)">' + pCnt + ' Module</span>' +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Alphabet (Original-Audio), Ausspracheregeln, Betonung, A1-Problemlaute &amp; <strong>06 · B1-Gesprochenes Deutsch (41 Original-Clips)</strong>.</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
                '<button type="button" class="btn btn-primary btn-sm" data-sptab="phonetik">Phonetik öffnen →</button>' +
                '<button type="button" class="btn btn-soft btn-sm" data-spphon="phon-gesprochen">41 B1-Clips</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="level-card lvl-b1" style="cursor:default">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left">' +
                '<span class="level-chip">A1–B2</span>' +
                '<span class="level-card-heading">2 · Shadowing-Studio</span>' +
              '</div>' +
              '<span class="badge" style="background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.28)">' + sCnt + ' Lektionen</span>' +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Aktives Mitsprechen mit <strong>D–A–CH-Studioaufnahmen</strong>: Wort-Karaoke, Sprechpause (Echo), Tempo-Wahl &amp; Rollenspiel.</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">' +
                '<button type="button" class="btn btn-primary btn-sm" data-shjump="Alle">Shadowing öffnen →</button>' +
                (canSeeC1() ? ['A1', 'A2', 'B1', 'B2', 'C1'] : ['A1', 'A2', 'B1', 'B2']).map(lv =>
                  '<button type="button" class="btn btn-soft btn-sm' + (lv === 'C1' ? ' is-c1-private' : '') + '" data-shjump="' + lv + '">' + lv + (lv === 'C1' ? ' 🔒' : '') + '</button>'
                ).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="level-card lvl-a2" style="cursor:default">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left">' +
                '<span class="level-chip">A1–B2</span>' +
                '<span class="level-card-heading">3 · Aufnehmen &amp; Vergleichen</span>' +
              '</div>' +
              '<span class="badge" style="background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.28)">' + sCnt + ' Lektionen</span>' +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">Sicher und ohne Druck allein sprechen: Original hören, selbst aufnehmen und <strong>„Modell → Ich“</strong> direkt vergleichen.</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
                '<button type="button" class="btn btn-primary btn-sm" data-sptab="aufnehmen">Aufnahmestudio öffnen →</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

        '</div>' +
      '</section>' +

      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Direktzugriff · Beliebte Module</h2><span>Phonetik</span></div>' +
        '<div class="card-grid is-2col">' +
          '<button type="button" class="topic-card" data-spphon="phon-gesprochen">' +
            '<div class="topic-card-top">' +
              '<span class="topic-tile">06</span>' +
              '<div><div class="topic-card-title">B1-Gesprochenes Deutsch</div><div class="topic-card-sub">Rhythmus, Reduktion (hab\', isses, haste, nix …), Assimilation &amp; D–A–CH-Aussprache.</div></div>' +
            '</div>' +
            '<div class="topic-card-foot"><span class="badge">41 Original-Clips · Muttersprachler</span><span>Öffnen →</span></div>' +
          '</button>' +
          '<button type="button" class="topic-card" data-spphon="phon-alphabet">' +
            '<div class="topic-card-top">' +
              '<span class="topic-tile">01</span>' +
              '<div><div class="topic-card-title">Das Alphabet &amp; Buchstabier-Trainer</div><div class="topic-card-sub">Alle 30 Buchstaben (inkl. Ä, Ö, Ü, ß) mit Studio-Audio anhören und buchstabieren üben.</div></div>' +
            '</div>' +
            '<div class="topic-card-foot"><span class="badge">30 Buchstaben · Original-Audio</span><span>Öffnen →</span></div>' +
          '</button>' +
        '</div>' +
      '</section>';

    bindHeaderTabs(app, api);
    app.querySelectorAll('[data-spphon]').forEach(b => {
      b.onclick = () => {
        if (window.DLPhonetikModule && window.DLPhonetikModule.openById) {
          window.DLPhonetikModule.openById(b.dataset.spphon, api);
        }
      };
    });
    app.querySelectorAll('[data-shjump]').forEach(b => {
      b.onclick = () => {
        sp.tab = 'shadowing';
        if (window.DLShadowingModule && window.DLShadowingModule.setLevel) {
          window.DLShadowingModule.setLevel(b.dataset.shjump);
        }
        render('sprechen', api);
      };
    });
  }

  function renderPhonetikTab(headHtml, api) {
    const { app, esc } = api;
    app.innerHTML = headHtml +
      '<div class="context-box" style="margin-bottom:20px">' +
        '<div class="context-who">So trainierst du Phonetik</div>' +
        '<div>Gute Aussprache beginnt beim genauen Hinhören. Starte mit dem <strong>Alphabet (Original-Audio)</strong>, übe <strong>Ausspracheregeln</strong>, <strong>Betonung</strong> &amp; <strong>Problemlaute</strong> und höre dir in <strong>06 · B1-Gesprochenes Deutsch</strong> 41 echte Muttersprachler-Clips an.</div>' +
      '</div>' +
      '<div class="card-grid is-2col">' +
        PHON_CARDS.map((m, idx) =>
          '<button type="button" class="topic-card" data-spphon="' + m.id + '">' +
            '<div class="topic-card-top">' +
              '<span class="topic-tile">0' + (idx + 1) + '</span>' +
              '<div><div class="topic-card-title">' + esc(m.title) + '</div><div class="topic-card-sub">' + esc(m.desc) + '</div></div>' +
            '</div>' +
            '<div class="topic-card-foot"><span class="badge">' + esc(m.badge) + '</span><span>Lektion öffnen →</span></div>' +
          '</button>'
        ).join('') +
      '</div>';

    bindHeaderTabs(app, api);
    app.querySelectorAll('[data-spphon]').forEach(b => {
      b.onclick = () => {
        if (window.DLPhonetikModule && window.DLPhonetikModule.openById) {
          window.DLPhonetikModule.openById(b.dataset.spphon, api);
        }
      };
    });
  }

  function render(view, api) {
    if (window.DLShadowingModule && window.DLShadowingModule.stopAll) {
      window.DLShadowingModule.stopAll();
    }
    const headHtml = buildHeader(api.esc);
    if (sp.tab === 'phonetik') {
      renderPhonetikTab(headHtml, api);
      return;
    }
    if (sp.tab === 'shadowing' && window.DLShadowingModule && window.DLShadowingModule.renderList) {
      window.DLShadowingModule.renderList(headHtml, api, () => bindHeaderTabs(api.app, api), { mode: 'practice' });
      return;
    }
    if (sp.tab === 'aufnehmen' && window.DLShadowingModule && window.DLShadowingModule.renderList) {
      window.DLShadowingModule.renderList(headHtml, api, () => bindHeaderTabs(api.app, api), { mode: 'studio' });
      return;
    }
    renderStart(headHtml, api);
  }

  return {
    resetStart() {
      sp.tab = 'start';
      if (window.DLShadowingModule && window.DLShadowingModule.resetFilter) {
        window.DLShadowingModule.resetFilter();
      }
    },

    openTab(tab, opts) {
      sp.tab = tab || 'start';
      if (tab === 'shadowing' && opts && opts.level && window.DLShadowingModule && window.DLShadowingModule.setLevel) {
        window.DLShadowingModule.setLevel(opts.level);
      }
    },

    getTab() {
      return sp.tab;
    },

    count() {
      return phonCount() + shadowCount();
    },

    getCrumb(view) {
      if (view === 'sprechen') {
        if (sp.tab === 'phonetik') return 'Sprechen / Phonetik';
        if (sp.tab === 'shadowing') return 'Sprechen / Shadowing';
        if (sp.tab === 'aufnehmen') return 'Sprechen / Aufnehmen & Vergleichen';
        return 'Sprechen';
      }
      if (view === 'shadowing-lesson' && window.DLShadowingModule) {
        return window.DLShadowingModule.getCrumb(view);
      }
      return 'Sprechen';
    },

    render
  };
})();
