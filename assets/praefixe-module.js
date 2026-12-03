/* ==========================================================================
   Deutsch-Lernen Studio v2 — Trennbare Präfixe (10 Grundrichtungen)
   Visual spatial guide: Übersicht (10) + Detail-Ansichten + Vergleichstabelle
   100% German UI by default; Vietnamese meanings hidden behind explicit toggle.
   ========================================================================== */
window.DLPraefixe = (function () {
  'use strict';

  const pf = {
    tab: 'overview',
    showVn: false
  };

  const TABS = [
    { id: 'overview', label: 'Übersicht (10)' },
    { id: 'an', label: 'an-' },
    { id: 'ein', label: 'ein-' },
    { id: 'auf', label: 'auf-' },
    { id: 'ab', label: 'ab-' },
    { id: 'zu', label: 'zu-' },
    { id: 'aus', label: 'aus-' },
    { id: 'mit', label: 'mit-' },
    { id: 'vor', label: 'vor-' },
    { id: 'nach', label: 'nach-' },
    { id: 'um', label: 'um-' },
    { id: 'compare', label: 'Vergleich' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(api) {
    const data = window.DL_PRAEFIXE;
    if (!data || !data.overview) {
      api.app.innerHTML = '<div class="empty-state">Präfix-Daten werden geladen …</div>';
      return;
    }

    const headHtml =
      '<div class="page-head is-a1a2">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Grammatik · Visuelles Spezial-Modul · A2–B2</span>' +
          '<h1 class="page-title">Trennbare Präfixe (10 Grundrichtungen)</h1>' +
        '</div>' +
        '<button type="button" class="btn btn-sm" id="btnPfVn" style="border-color:transparent">' +
          (pf.showVn ? 'Übersetzungen ausblenden' : 'Übersetzungen einblenden') +
        '</button>' +
      '</div>' +
      '<div class="pill-bar pf-tab-bar" role="tablist" aria-label="Präfix wählen">' +
        TABS.map(t =>
          '<button type="button" role="tab" aria-selected="' + (pf.tab === t.id ? 'true' : 'false') + '" class="' + (pf.tab === t.id ? 'is-active' : '') + '" data-pftab="' + t.id + '">' + esc(t.label) + '</button>'
        ).join('') +
      '</div>';

    let bodyHtml = '';
    if (pf.tab === 'overview') {
      bodyHtml =
        '<section class="start-intro" style="margin-bottom:18px">' +
          '<p class="start-intro-lead">Jedes trennbare Präfix hat ein <strong>klares räumliches Grundbild</strong> (Richtung, Kontakt, Öffnen, Schließen, Wechsel). Wenn du das Grundbild kennst, verstehst du hunderte zusammengesetzte Verben intuitiv.</p>' +
        '</section>' +
        '<div class="pf-overview-list' + (pf.showVn ? ' pf-show-vi' : '') + '">' +
          data.overview.map((row, idx) =>
            '<article class="pf-row">' +
              '<button type="button" class="pf-row-img-btn" data-pftab="' + esc(row.key) + '" aria-label="Details zu ' + esc(row.label) + ' öffnen">' +
                '<img src="' + esc(row.img) + '" alt="Illustration für ' + esc(row.label) + '" loading="lazy">' +
              '</button>' +
              '<div class="pf-row-body">' +
                '<div class="pf-row-head">' +
                  '<span class="pf-prefix-chip">' + esc(row.label) + '</span>' +
                  '<h2 class="pf-row-title">' + esc(row.dirDe) + (pf.showVn && row.dirVi ? ' <span class="pf-dir-vi">· ' + esc(row.dirVi) + '</span>' : '') + '</h2>' +
                '</div>' +
                '<p class="pf-row-sum">' + esc(row.summaryDe) + '</p>' +
                (pf.showVn && row.summaryVi ? '<p class="pf-row-sum-vi">' + esc(row.summaryVi) + '</p>' : '') +
                '<div class="pf-ex-chips">' +
                  row.examples.map((ex, eIdx) =>
                    '<button type="button" class="pf-ex-chip" data-pfspk="' + idx + ':' + eIdx + '" title="Anhören">' +
                      '<span class="pf-ex-verb">' + esc(ex.split) + '</span>' +
                      (pf.showVn && ex.vi ? '<span class="pf-ex-vi">' + esc(ex.vi) + '</span>' : '') +
                    '</button>'
                  ).join('') +
                '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-soft btn-sm pf-row-open" data-pftab="' + esc(row.key) + '">Details →</button>' +
            '</article>'
          ).join('') +
        '</div>' +
        '<div class="pf-foot-cta">' +
          '<button type="button" class="btn btn-primary" data-pftab="compare">Alle 10 Präfixe im Direktvergleich ansehen →</button>' +
        '</div>';
    } else {
      const panelHtml = data.panels[pf.tab] || '<div class="empty-state">Inhalt nicht gefunden.</div>';
      const curIdx = TABS.findIndex(t => t.id === pf.tab);
      const prevTab = curIdx > 1 ? TABS[curIdx - 1] : null;
      const nextTab = curIdx >= 1 && curIdx < TABS.length - 1 ? TABS[curIdx + 1] : null;
      bodyHtml =
        '<div class="pf-detail-scope' + (pf.showVn ? ' pf-show-vi' : '') + '">' +
          '<div class="pf-detail-backbar">' +
            '<button type="button" class="btn btn-soft btn-sm" data-pftab="overview">← Zur Übersicht (10 Präfixe)</button>' +
            '<div class="pf-detail-pager">' +
              (prevTab ? '<button type="button" class="btn btn-soft btn-sm" data-pftab="' + prevTab.id + '">‹ ' + esc(prevTab.label) + '</button>' : '') +
              (nextTab ? '<button type="button" class="btn btn-soft btn-sm" data-pftab="' + nextTab.id + '">' + esc(nextTab.label) + ' ›</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="pf-detail-inner">' + panelHtml + '</div>' +
        '</div>';
    }

    api.app.innerHTML = headHtml + bodyHtml;

    const btnVn = document.getElementById('btnPfVn');
    if (btnVn) {
      btnVn.onclick = () => {
        pf.showVn = !pf.showVn;
        render(api);
      };
    }

    api.app.querySelectorAll('[data-pftab]').forEach(el => {
      el.onclick = () => {
        pf.tab = el.dataset.pftab;
        render(api);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    api.app.querySelectorAll('[data-pfspk]').forEach(el => {
      el.onclick = () => {
        const parts = el.dataset.pfspk.split(':');
        const row = data.overview[Number(parts[0])];
        const ex = row && row.examples[Number(parts[1])];
        if (ex && api.speakDe) api.speakDe(ex.verb);
      };
    });
  }

  return { render };
})();
