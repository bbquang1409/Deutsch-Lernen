/* Unified back button + Studio v2 iframe sync bridge */
(function () {
  'use strict';
  var isEmbedded = (window.parent && window.parent !== window);
  if (isEmbedded) {
    document.documentElement.classList.add('arena-embedded');
  }

  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var pageMap = {
    'index.html': 'hub',
    'wort-paar.html': 'wort-paar',
    'wort-jagd.html': 'wort-jagd',
    'wort-schnitt.html': 'wort-schnitt',
    'wort-rennen.html': 'wort-rennen'
  };
  var pageId = pageMap[file] || 'hub';

  if (isEmbedded) {
    try {
      window.parent.postMessage({ type: 'DL_SPIELE_PAGE', page: pageId, file: 'spiele/' + file }, '*');
    } catch (e) {}
  }

  // Only inject unified "← Arena" button on the 4 games (never on hub index.html)
  if (pageId === 'hub') return;

  function mountBackBtn() {
    if (document.getElementById('arenaUnifiedBack')) return;
    var btn = document.createElement('a');
    btn.id = 'arenaUnifiedBack';
    btn.className = 'arena-unified-back';
    btn.href = 'index.html';
    btn.setAttribute('aria-label', 'Zurück zur Deutschen Arena');
    btn.textContent = '← Arena';
    document.body.appendChild(btn);

    // Hide on active gameplay screens that have their own in-match HOME/Zurück button
    function syncVisibility() {
      var hide = false;
      var gameEl = document.getElementById('game');
      var screenGame = document.getElementById('screenGame');
      var soloGame = document.getElementById('soloGame');
      var engineHost = document.getElementById('engineHost');
      if (gameEl && gameEl.tagName === 'SECTION' && !gameEl.classList.contains('hidden')) hide = true;
      if (screenGame && !screenGame.classList.contains('hidden')) hide = true;
      if (soloGame && !soloGame.classList.contains('hidden')) hide = true;
      if (engineHost && engineHost.classList.contains('on')) hide = true;
      btn.style.display = hide ? 'none' : '';
    }
    syncVisibility();
    var obs = new MutationObserver(syncVisibility);
    obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBackBtn);
  else mountBackBtn();
})();
