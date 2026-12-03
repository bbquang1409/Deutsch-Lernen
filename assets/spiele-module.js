/* ==========================================================================
   Deutsch-Lernen Studio v2 — Spiele Module (Original 3D Deutsche Arena)
   Preserves 100% of Deutsche Arena's illustrated game UI & artwork,
   auto-fits exact artwork aspect ratio (0 side bars), and syncs navigation.
   ========================================================================== */
window.DLSpieleModule = (function () {
  'use strict';

  const GAMES = [
    { id: 'hub', title: 'Deutsche Arena', shortTitle: 'Arena', file: 'spiele/index.html', ar: '16 / 9', arNum: 16 / 9 },
    { id: 'wort-paar', title: 'Wort-Paar', shortTitle: 'Wort-Paar', file: 'spiele/wort-paar.html', ar: '16 / 9', arNum: 16 / 9, hasOnline: true },
    { id: 'wort-jagd', title: 'Wort-Jagd', shortTitle: 'Wort-Jagd', file: 'spiele/wort-jagd.html', ar: '16 / 9', arNum: 16 / 9, hasOnline: true },
    { id: 'wort-schnitt', title: 'Wort-Schnitt', shortTitle: 'Wort-Schnitt', file: 'spiele/wort-schnitt.html', ar: '16 / 9', arNum: 16 / 9, hasOnline: true },
    { id: 'wort-rennen', title: 'Wort-Rennen', shortTitle: 'Wort-Rennen', file: 'spiele/wort-rennen.html', ar: '16 / 9', arNum: 16 / 9, hasOnline: true }
  ];

  let activeId = 'hub';
  let bridgeBound = false;
  let lastApi = null;

  function findItem(id) {
    return GAMES.find(g => g.id === id) || GAMES[0];
  }

  function applyStageMeta(item) {
    const wrap = document.getElementById('spieleFrameWrap');
    const link = document.getElementById('btnSpieleNewTab');
    if (wrap) {
      wrap.style.setProperty('--arena-ar', item.ar);
      wrap.style.setProperty('--arena-ar-num', String(item.arNum));
    }
    if (link) link.href = item.file;
    document.querySelectorAll('[data-sp-tab]').forEach(b => {
      const on = b.dataset.spTab === item.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const crumb = document.getElementById('crumb');
    if (crumb) {
      const label = item.id === 'hub' ? 'Spiele · Deutsche Arena' : ('Spiele / ' + item.title);
      crumb.innerHTML = '<span class="crumb-root">Deutsch-Lernen</span><span>/</span><strong>' + label + '</strong>';
    }
    const backBtn = document.getElementById('btnBack');
    const sbBack = document.getElementById('btnSbBack');
    const showBack = item.id !== 'hub';
    const onBack = () => {
      if (activeId !== 'hub') {
        activeId = 'hub';
        const hubItem = findItem('hub');
        const frame = document.getElementById('spieleFrame');
        if (frame) { frame.src = hubItem.file; frame.title = hubItem.title; }
        applyStageMeta(hubItem);
      } else if (lastApi) {
        lastApi.go('hub');
      }
    };
    if (backBtn) { backBtn.hidden = !showBack; backBtn.onclick = onBack; }
    if (sbBack) { sbBack.hidden = !showBack; sbBack.onclick = onBack; }
  }

  function bindBridge(api) {
    lastApi = api;
    if (bridgeBound) return;
    bridgeBound = true;
    window.addEventListener('message', function (ev) {
      if (window.location.origin !== 'null' && ev.origin !== window.location.origin) return;
      if (!ev.data || typeof ev.data !== 'object') return;
      if (ev.data.type === 'DL_SPIELE_PAGE' && ev.data.page) {
        const item = findItem(ev.data.page);
        activeId = item.id;
        applyStageMeta(item);
      } else if (ev.data.type === 'DL_SPIELE_RESULT' && window.DLTracking) {
        window.DLTracking.log({
          area: 'spiele',
          level: ev.data.level || 'A1',
          action: 'finish',
          itemId: ev.data.game || 'spiel',
          title: ev.data.title || ('Spiel · ' + (ev.data.game || '')),
          score: Number(ev.data.score) || 0,
          total: Math.max(1, Number(ev.data.total) || 1)
        });
      }
    });
  }

  function openGame(id, api) {
    activeId = findItem(id).id;
    bindBridge(api);
    if (id !== 'hub' && window.DLTracking) {
      const it = findItem(id);
      window.DLTracking.log({
        area: 'spiele',
        level: 'A1–B1',
        action: 'open',
        itemId: it.id,
        title: 'Spiel · ' + it.title
      });
    }
    api.go('spiele');
  }

  function render(view, api) {
    const esc = api.esc;
    bindBridge(api);
    const cur = findItem(activeId);

    api.app.innerHTML =
      '<div class="spiele-stage-wrap">' +
        '<div class="spiele-stage-shell">' +
          '<div class="spiele-frame-wrap is-arena" id="spieleFrameWrap" style="--arena-ar:' + esc(cur.ar) + ';--arena-ar-num:' + cur.arNum + '">' +
            '<iframe class="spiele-frame" id="spieleFrame" src="' + esc(cur.file) + '" title="' + esc(cur.title) + '" allow="autoplay; fullscreen"></iframe>' +
          '</div>' +
        '</div>' +
        '<div class="spiele-stage-foot">' +
          '<button type="button" class="spiele-util-btn" id="btnSpieleFull" title="Vollbild umschalten">⛶ Vollbild</button>' +
          '<a class="spiele-util-btn" id="btnSpieleNewTab" href="' + esc(cur.file) + '" target="_blank" rel="noopener" title="In neuem Tab öffnen">↗ Neuer Tab</a>' +
        '</div>' +
      '</div>';

    applyStageMeta(cur);

    const fullBtn = document.getElementById('btnSpieleFull');
    const wrap = document.getElementById('spieleFrameWrap');
    if (fullBtn && wrap) {
      fullBtn.onclick = () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => {});
      };
    }
  }

  function getCrumb() {
    const cur = findItem(activeId);
    return cur.id === 'hub' ? 'Spiele · Deutsche Arena' : ('Spiele / ' + cur.title);
  }

  function search(q, api) {
    const out = [];
    for (const g of GAMES.slice(1)) {
      const hay = (g.title + ' spiele arena ' + (g.hasOnline ? 'online duell' : '')).toLowerCase();
      if (hay.includes(q)) {
        out.push({
          kind: 'Spiele',
          level: 'A1–B1',
          title: g.title,
          sub: (g.hasOnline ? 'Solo & Online-Duell' : 'Solo') + ' · Deutsche Arena',
          action: () => openGame(g.id, api)
        });
      }
    }
    return out;
  }

  function resetStart() {
    activeId = 'hub';
  }

  function count() {
    return 4;
  }

  return { render, getCrumb, search, resetStart, count, openGame };
})();
