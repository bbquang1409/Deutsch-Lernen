/* Deutsch-Arena · Shared Online-Duell Client (v1.0)
 * Powered by Cloudflare Worker https://deutsch-duell-core.baoquang.workers.dev (v05-multi)
 * Reusable across Wort-Jagd, Wort-Schnitt, and Wort-Rennen.
 */
(function (global) {
  'use strict';

  var API_BASE = 'https://deutsch-duell-core.baoquang.workers.dev';
  var NAME_KEY = 'arena.playerName';

  // Tiny MIT QR generator (Kazuhiko Arase, 2009) — zero external CDN
  var qrcode = (function () {
    var t = function (t, r) { var e = t, n = g[r], o = null, i = 0, a = null, u = [], f = {}, c = function (t, r) { o = function (t) { for (var r = new Array(t), e = 0; e < t; e += 1) { r[e] = new Array(t); for (var n = 0; n < t; n += 1)r[e][n] = null } return r }(i = 4 * e + 17), l(0, 0), l(i - 7, 0), l(0, i - 7), s(), h(), d(t, r), e >= 7 && v(t), null == a && (a = p(e, n, u)), w(a, r) }, l = function (t, r) { for (var e = -1; e <= 7; e += 1)if (!(t + e <= -1 || i <= t + e)) for (var n = -1; n <= 7; n += 1)r + n <= -1 || i <= r + n || (o[t + e][r + n] = 0 <= e && e <= 6 && (0 == n || 6 == n) || 0 <= n && n <= 6 && (0 == e || 6 == e) || 2 <= e && e <= 4 && 2 <= n && n <= 4) }, h = function () { for (var t = 8; t < i - 8; t += 1)null == o[t][6] && (o[t][6] = t % 2 == 0); for (var r = 8; r < i - 8; r += 1)null == o[6][r] && (o[6][r] = r % 2 == 0) }, s = function () { for (var t = B.getPatternPosition(e), r = 0; r < t.length; r += 1)for (var n = 0; n < t.length; n += 1) { var i = t[r], a = t[n]; if (null == o[i][a]) for (var u = -2; u <= 2; u += 1)for (var f = -2; f <= 2; f += 1)o[i + u][a + f] = -2 == u || 2 == u || -2 == f || 2 == f || 0 == u && 0 == f } }, v = function (t) { for (var r = B.getBCHTypeNumber(e), n = 0; n < 18; n += 1) { var a = !t && 1 == (r >> n & 1); o[Math.floor(n / 3)][n % 3 + i - 8 - 3] = a } for (n = 0; n < 18; n += 1) { a = !t && 1 == (r >> n & 1); o[n % 3 + i - 8 - 3][Math.floor(n / 3)] = a } }, d = function (t, r) { for (var e = n << 3 | r, a = B.getBCHTypeInfo(e), u = 0; u < 15; u += 1) { var f = !t && 1 == (a >> u & 1); u < 6 ? o[u][8] = f : u < 8 ? o[u + 1][8] = f : o[i - 15 + u][8] = f } for (u = 0; u < 15; u += 1) { f = !t && 1 == (a >> u & 1); u < 8 ? o[8][i - u - 1] = f : u < 9 ? o[8][15 - u - 1 + 1] = f : o[8][15 - u - 1] = f } o[i - 8][8] = !t }, w = function (t, r) { for (var e = -1, n = i - 1, a = 7, u = 0, f = B.getMaskFunction(r), c = i - 1; c > 0; c -= 2)for (6 == c && (c -= 1); ;) { for (var g = 0; g < 2; g += 1)if (null == o[n][c - g]) { var l = !1; u < t.length && (l = 1 == (t[u] >>> a & 1)), f(n, c - g) && (l = !l), o[n][c - g] = l, -1 == (a -= 1) && (u += 1, a = 7) } if ((n += e) < 0 || i <= n) { n -= e, e = -e; break } } }, p = function (t, r, e) { for (var n = A.getRSBlocks(t, r), o = b(), i = 0; i < e.length; i += 1) { var a = e[i]; o.put(a.getMode(), 4), o.put(a.getLength(), B.getLengthInBits(a.getMode(), t)), a.write(o) } var u = 0; for (i = 0; i < n.length; i += 1)u += n[i].dataCount; if (o.getLengthInBits() > 8 * u) throw "code length overflow"; for (o.getLengthInBits() + 4 <= 8 * u && o.put(0, 4); o.getLengthInBits() % 8 != 0;)o.putBit(!1); for (; !(o.getLengthInBits() >= 8 * u || (o.put(236, 8), o.getLengthInBits() >= 8 * u));)o.put(17, 8); return function (t, r) { for (var e = 0, n = 0, o = 0, i = new Array(r.length), a = new Array(r.length), u = 0; u < r.length; u += 1) { var f = r[u].dataCount, c = r[u].totalCount - f; n = Math.max(n, f), o = Math.max(o, c), i[u] = new Array(f); for (var g = 0; g < i[u].length; g += 1)i[u][g] = 255 & t.getBuffer()[g + e]; e += f; var l = B.getErrorCorrectPolynomial(c), h = k(i[u], l.getLength() - 1).mod(l); for (a[u] = new Array(l.getLength() - 1), g = 0; g < a[u].length; g += 1) { var s = g + h.getLength() - a[u].length; a[u][g] = s >= 0 ? h.getAt(s) : 0 } } var v = 0; for (g = 0; g < r.length; g += 1)v += r[g].totalCount; var d = new Array(v), w = 0; for (g = 0; g < n; g += 1)for (u = 0; u < r.length; u += 1)g < i[u].length && (d[w] = i[u][g], w += 1); for (g = 0; g < o; g += 1)for (u = 0; u < r.length; u += 1)g < a[u].length && (d[w] = a[u][g], w += 1); return d }(o, n) }; f.addData = function (t) { u.push(m(t)), a = null }, f.isDark = function (t, r) { return o[t][r] }, f.getModuleCount = function () { return i }, f.make = function () { if (e < 1) { for (var t = 1; t < 40; t++) { for (var r = A.getRSBlocks(t, n), o = b(), i = 0; i < u.length; i++) { var a = u[i]; o.put(a.getMode(), 4), o.put(a.getLength(), B.getLengthInBits(a.getMode(), t)), a.write(o) } var g = 0; for (i = 0; i < r.length; i++)g += r[i].dataCount; if (o.getLengthInBits() <= 8 * g) break } e = t } c(!1, function () { for (var t = 0, r = 0, e = 0; e < 8; e += 1) { c(!0, e); var n = B.getLostPoint(f); (0 == e || t > n) && (t = n, r = e) } return r }()) }; return f };
    t.stringToBytes = function (t) { for (var r = [], e = 0; e < t.length; e++) { var n = t.charCodeAt(e); n < 128 ? r.push(n) : n < 2048 ? r.push(192 | n >> 6, 128 | 63 & n) : r.push(224 | n >> 12, 128 | n >> 6 & 63, 128 | 63 & n) } return r };
    var r, e, n, o, i, f = 4, g = { L: 1, M: 0, Q: 3, H: 2 }, B = (r = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]], e = 1335, n = 7973, i = function (t) { for (var r = 0; 0 != t;)r += 1, t >>>= 1; return r }, (o = {}).getBCHTypeInfo = function (t) { for (var r = t << 10; i(r) - i(e) >= 0;)r ^= e << i(r) - i(e); return 21522 ^ (t << 10 | r) }, o.getBCHTypeNumber = function (t) { for (var r = t << 12; i(r) - i(n) >= 0;)r ^= n << i(r) - i(n); return t << 12 | r }, o.getPatternPosition = function (t) { return r[t - 1] || [] }, o.getMaskFunction = function (t) { return [function (a, b) { return (a + b) % 2 == 0 }, function (a) { return a % 2 == 0 }, function (a, b) { return b % 3 == 0 }, function (a, b) { return (a + b) % 3 == 0 }, function (a, b) { return (Math.floor(a / 2) + Math.floor(b / 3)) % 2 == 0 }, function (a, b) { return a * b % 2 + a * b % 3 == 0 }, function (a, b) { return (a * b % 2 + a * b % 3) % 2 == 0 }, function (a, b) { return (a * b % 3 + (a + b) % 2) % 2 == 0 }][t] }, o.getErrorCorrectPolynomial = function (t) { for (var r = k([1], 0), e = 0; e < t; e += 1)r = r.multiply(k([1, C.gexp(e)], 0)); return r }, o.getLengthInBits = function (t, r) { return r < 10 ? 8 : 16 }, o.getLostPoint = function (t) { for (var r = t.getModuleCount(), e = 0, n = 0; n < r; n += 1)for (var o = 0; o < r; o += 1) { for (var i = 0, a = t.isDark(n, o), u = -1; u <= 1; u += 1)if (!(n + u < 0 || r <= n + u)) for (var f = -1; f <= 1; f += 1)o + f < 0 || r <= o + f || 0 == u && 0 == f || a == t.isDark(n + u, o + f) && (i += 1); i > 5 && (e += 3 + i - 5) } return e }, o), C = function () { for (var t = new Array(256), r = new Array(256), e = 0; e < 8; e += 1)t[e] = 1 << e; for (e = 8; e < 256; e += 1)t[e] = t[e - 4] ^ t[e - 5] ^ t[e - 6] ^ t[e - 8]; for (e = 0; e < 255; e += 1)r[t[e]] = e; return { glog: function (t) { return r[t] }, gexp: function (r) { for (; r < 0;)r += 255; for (; r >= 256;)r -= 255; return t[r] } } }();
    function k(t, r) { for (var e = 0; e < t.length && 0 == t[e];)e += 1; for (var n = new Array(t.length - e + r), o = 0; o < t.length - e; o += 1)n[o] = t[o + e]; var a = { getAt: function (t) { return n[t] }, getLength: function () { return n.length }, multiply: function (t) { for (var r = new Array(a.getLength() + t.getLength() - 1), e = 0; e < a.getLength(); e += 1)for (var o = 0; o < t.getLength(); o += 1)r[e + o] ^= C.gexp(C.glog(a.getAt(e)) + C.glog(t.getAt(o))); return k(r, 0) }, mod: function (t) { if (a.getLength() - t.getLength() < 0) return a; for (var r = C.glog(a.getAt(0)) - C.glog(t.getAt(0)), e = new Array(a.getLength()), o = 0; o < a.getLength(); o += 1)e[o] = a.getAt(o); for (o = 0; o < t.getLength(); o += 1)e[o] ^= C.gexp(C.glog(t.getAt(o)) + r); return k(e, 0).mod(t) } }; return a }
    var A = function () { var t = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15]]; return { getRSBlocks: function (e, n) { var o = t[4 * (e - 1) + n]; for (var i = o.length / 3, a = [], u = 0; u < i; u += 1)for (var c = o[3 * u + 0], l = o[3 * u + 1], h = o[3 * u + 2], s = 0; s < c; s += 1)a.push({ totalCount: l, dataCount: h }); return a } } }(), b = function () { var t = [], r = 0, e = { getBuffer: function () { return t }, put: function (t, r) { for (var n = 0; n < r; n += 1)e.putBit(1 == (t >>> r - n - 1 & 1)) }, getLengthInBits: function () { return r }, putBit: function (e) { var n = Math.floor(r / 8); t.length <= n && t.push(0), e && (t[n] |= 128 >>> r % 8), r += 1 } }; return e }, m = function (r) { var n = t.stringToBytes(r); return { getMode: function () { return f }, getLength: function () { return n.length }, write: function (t) { for (var r = 0; r < n.length; r += 1)t.put(n[r], 8) } } };
    return t;
  })();

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function qrSvg(text) {
    try {
      var q = qrcode(0, 'M');
      q.addData(text);
      q.make();
      var n = q.getModuleCount(), m = 3, p = '', r, c;
      for (r = 0; r < n; r++) {
        for (c = 0; c < n; c++) {
          if (q.isDark(r, c)) p += 'M' + (c + m) + ' ' + (r + m) + 'h1v1h-1z';
        }
      }
      var sz = n + m * 2;
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + sz + ' ' + sz + '" shape-rendering="crispEdges"><rect width="' + sz + '" height="' + sz + '" fill="#fff"/><path d="' + p + '" fill="#10243a"/></svg>';
    } catch (e) {
      return '';
    }
  }

  // Deterministic seed & shuffle (FNV-1a + LCG) so both clients get identical questions
  function seed(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    }
    return h >>> 0;
  }

  function rng(s) {
    var x = (s >>> 0) || 1;
    return function () {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      return x / 4294967296;
    };
  }

  function shuffle(arr, s) {
    var a = arr.slice();
    var next = rng(s);
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(next() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function formatSec(ms) {
    var sec = Math.max(0, Math.round((ms || 0) / 1000));
    return sec + ' Sek.';
  }

  async function apiReq(path, data, keepalive) {
    var opts = {
      method: data === undefined ? 'GET' : 'POST',
      headers: data === undefined ? {} : { 'Content-Type': 'application/json' }
    };
    if (data !== undefined) opts.body = JSON.stringify(data);
    if (keepalive) opts.keepalive = true;
    var r = await fetch(API_BASE + path, opts);
    var j = await r.json();
    if (!r.ok || !j.ok) throw new Error(j.error || 'Verbindung fehlgeschlagen');
    return j;
  }

  function copyText(text, onOk) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk).catch(function () { fallbackCopy(text, onOk); });
    } else {
      fallbackCopy(text, onOk);
    }
  }
  function fallbackCopy(text, onOk) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); onOk(); } catch (e) {}
    ta.remove();
  }

  function init(opts) {
    var state = {
      playMode: 'solo', // 'solo' | 'online'
      active: false,
      matchStarted: false,
      matchEnded: false,
      myDone: false,
      room: null,
      token: '',
      myId: '',
      poller: null,
      pollGen: 0,
      failCount: 0,
      progressInFlight: false,
      queuedProgress: null
    };

    // Build persistent DOM elements
    var pill = document.createElement('button');
    pill.type = 'button';
    pill.id = 'adModePill';
    pill.className = 'ad-mode-pill';
    pill.setAttribute('aria-label', 'Spielmodus wechseln');
    document.body.appendChild(pill);

    var modeOverlay = document.createElement('div');
    modeOverlay.id = 'adModeOverlay';
    modeOverlay.className = 'ad-mode-overlay';
    modeOverlay.setAttribute('role', 'dialog');
    modeOverlay.setAttribute('aria-modal', 'true');
    modeOverlay.setAttribute('aria-label', 'Spielmodus wählen');
    modeOverlay.innerHTML =
      '<div class="ad-mode-shell">' +
        '<div class="ad-mode-artbox" id="adModeArtBox">' +
          '<img id="adModeImg" alt="Spielmodus wählen" src="assets/wort-paar/wp_361_199f98363826.png">' +
          '<button type="button" class="ad-mode-hit" id="adHitSolo" data-ad-pick="solo" aria-label="Alleine spielen"></button>' +
          '<button type="button" class="ad-mode-hit" id="adHitOnline" data-ad-pick="online" aria-label="Online mit Freund"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modeOverlay);

    function syncModeArt() {
      var isMob = window.matchMedia && window.matchMedia('(max-width:700px) and (orientation:portrait)').matches;
      var img = document.getElementById('adModeImg');
      var soloBtn = document.getElementById('adHitSolo');
      var onlineBtn = document.getElementById('adHitOnline');
      if (!img || !soloBtn || !onlineBtn) return;
      img.src = isMob ? 'assets/wort-paar/wp_360_61793339f53b.png' : 'assets/wort-paar/wp_361_199f98363826.png';
      if (isMob) {
        soloBtn.style.cssText = 'left:12%;top:0%;width:77%;height:44%';
        onlineBtn.style.cssText = 'left:12%;top:45%;width:77%;height:43%';
      } else {
        soloBtn.style.cssText = 'left:0%;top:0%;width:49.5%;height:74%';
        onlineBtn.style.cssText = 'left:50.5%;top:0%;width:49.5%;height:74%';
      }
    }
    syncModeArt();
    window.addEventListener('resize', syncModeArt, { passive: true });
    window.addEventListener('orientationchange', syncModeArt, { passive: true });

    var modal = document.createElement('div');
    modal.id = 'adDuellModal';
    modal.className = 'ad-modal ad-hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', (opts.title || 'Duell') + ' Online-Duell');
    modal.innerHTML =
      '<div class="ad-box">' +
        '<button type="button" class="ad-close" id="adClose" aria-label="Schließen">✕</button>' +
        '<div class="ad-title-badge">⚔️ ' + esc(opts.title || 'Duell') + '</div>' +
        '<div id="adBranch" class="ad-hidden">' +
          '<button type="button" class="ad-btn green ad-branch-btn" id="adBranchNew">' +
            '<span>➕ Neuen Raum erstellen</span>' +
            '<small>Niveau &amp; Modus wählen, dann Raumcode &amp; QR erhalten</small>' +
          '</button>' +
          '<div class="ad-divider">oder</div>' +
          '<div class="ad-join-lbl">🔑 Schon einen Raumcode?</div>' +
          '<div class="ad-branch-inputs">' +
            '<input id="adBName" maxlength="24" placeholder="Dein Name" aria-label="Dein Name" autocomplete="off">' +
            '<input id="adBCode" class="ad-code-input" maxlength="6" placeholder="Code" aria-label="Raumcode" autocomplete="off">' +
          '</div>' +
          '<button type="button" class="ad-btn blue" id="adBranchJoin" style="width:100%">Raum beitreten</button>' +
        '</div>' +
        '<div id="adEntry">' +
          '<div id="adEntryChips" class="ad-chips"></div>' +
          '<div class="ad-row">' +
            '<input id="adName" maxlength="24" placeholder="Dein Name" aria-label="Dein Name" autocomplete="off">' +
            '<button type="button" class="ad-btn green" id="adCreate">Raum erstellen</button>' +
          '</div>' +
          '<div class="ad-row">' +
            '<input id="adCode" class="ad-code-input" maxlength="6" placeholder="Raumcode" aria-label="Raumcode" autocomplete="off">' +
            '<button type="button" class="ad-btn blue" id="adJoin">Raum beitreten</button>' +
          '</div>' +
          '<p class="ad-hint">Beim Beitreten werden Niveau und Spielmodus automatisch vom Raum übernommen.</p>' +
        '</div>' +
        '<div id="adLobby" class="ad-hidden">' +
          '<div id="adLobbyChips" class="ad-chips"></div>' +
          '<div class="ad-code-lbl">Raumcode (antippen zum Kopieren)</div>' +
          '<button type="button" id="adRoomCode" class="ad-room-code" title="Raumcode kopieren"></button>' +
          '<div id="adShare" class="ad-share ad-hidden">' +
            '<div id="adQr" class="ad-qr" role="img" aria-label="QR-Code"></div>' +
            '<div class="ad-share-side">' +
              '<strong style="font-size:13px">Partner einladen</strong>' +
              '<button type="button" id="adCopyLink" class="ad-btn blue">🔗 Link kopieren</button>' +
              '<button type="button" id="adShareBtn" class="ad-btn subtle ad-hidden">📤 Teilen</button>' +
            '</div>' +
          '</div>' +
          '<div id="adFighters" class="ad-fighters"></div>' +
          '<div id="adWait" class="ad-wait">Warte auf den Gegner…</div>' +
          '<button type="button" id="adReady" class="ad-btn green" style="width:min(100%,260px)">✓ Ich bin bereit</button>' +
        '</div>' +
        '<div id="adMsg" class="ad-msg" role="status"></div>' +
      '</div>';
    document.body.appendChild(modal);

    var countdown = document.createElement('div');
    countdown.id = 'adCountdown';
    countdown.className = 'ad-countdown ad-hidden';
    countdown.innerHTML = '<div class="ad-countdown-sub">⚔️ Online-Duell startet…</div><div id="adCountNum" class="ad-countdown-num">3</div>';
    document.body.appendChild(countdown);

    var endOverlay = document.createElement('div');
    endOverlay.id = 'adEndOverlay';
    endOverlay.className = 'ad-end-overlay ad-hidden';
    endOverlay.setAttribute('role', 'dialog');
    endOverlay.setAttribute('aria-modal', 'true');
    endOverlay.innerHTML =
      '<div class="ad-end-card">' +
        '<div id="adEndBadge" class="ad-end-badge">⚔️ DUELL</div>' +
        '<h2 id="adEndTitle" class="ad-end-title">Ergebnis</h2>' +
        '<div id="adEndRows" class="ad-end-rows"></div>' +
        '<p id="adEndNote" class="ad-end-note"></p>' +
        '<div class="ad-end-actions">' +
          '<button type="button" id="adEndNew" class="ad-btn green">⚔️ Neues Duell</button>' +
          '<button type="button" id="adEndBack" class="ad-btn subtle">← Zurück</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(endOverlay);

    // Live HUD strip mounted inside the game screen
    var hudStrip = document.createElement('div');
    hudStrip.id = 'adHudStrip';
    hudStrip.className = 'ad-hud-strip ad-hidden' + (opts.hudOverlay ? ' floating' : '');
    hudStrip.innerHTML =
      '<div class="ad-hud-player me">' +
        '<div class="ad-hud-top"><span id="adHudMeName" class="ad-hud-name">Du</span><span id="adHudMeStat" class="ad-hud-stat">0/12 · ★ 0</span></div>' +
        '<div class="ad-hud-track"><div id="adHudMeBar" class="ad-hud-fill" style="width:4%"></div></div>' +
      '</div>' +
      '<div class="ad-hud-player opp">' +
        '<div class="ad-hud-top"><span id="adHudOppName" class="ad-hud-name">Gegner</span><span id="adHudOppStat" class="ad-hud-stat">0/12 · ★ 0</span></div>' +
        '<div class="ad-hud-track"><div id="adHudOppBar" class="ad-hud-fill" style="width:4%"></div></div>' +
      '</div>' +
      '<div id="adHudNet" class="ad-hud-net ad-hidden">⚠ Verbindung unterbrochen – neuer Versuch…</div>';

    var mountTarget = opts.hudMountSelector ? document.querySelector(opts.hudMountSelector) : null;
    if (mountTarget && mountTarget.parentNode) {
      mountTarget.parentNode.insertBefore(hudStrip, mountTarget.nextSibling);
    } else {
      document.body.appendChild(hudStrip);
    }

    var $ = function (id) { return document.getElementById(id); };

    function setMsg(txt, ok) {
      var el = $('adMsg');
      if (!el) return;
      el.textContent = txt || '';
      el.classList.toggle('ok', !!ok);
    }

    function updatePill() {
      var inGame = typeof opts.isInGame === 'function' ? opts.isInGame() : false;
      var modalOpen = !modal.classList.contains('ad-hidden') || !modeOverlay.classList.contains('ad-hidden') || !endOverlay.classList.contains('ad-hidden');
      pill.classList.toggle('ad-hidden', inGame || modalOpen);
      pill.classList.toggle('is-online', state.playMode === 'online');
      pill.textContent = state.playMode === 'online' ? '⚔️ Online · wechseln' : '🎮 Solo · wechseln';
    }

    function renderChips(el, cfg) {
      var list = typeof opts.formatConfigChips === 'function' ? opts.formatConfigChips(cfg || {}) : [];
      el.innerHTML = list.map(function (c) { return '<span class="ad-chip">' + esc(c) + '</span>'; }).join('');
    }

    function inviteUrl(code) {
      return location.href.split('#')[0].split('?')[0] + '?room=' + encodeURIComponent(code);
    }

    function renderShare() {
      var box = $('adShare');
      if (!box || !state.room) return;
      var two = state.room.players && state.room.players.length >= 2;
      if (!/^https?:$/.test(location.protocol) || two) {
        box.classList.add('ad-hidden');
        return;
      }
      var code = state.room.code;
      if (box.getAttribute('data-code') !== code) {
        $('adQr').innerHTML = qrSvg(inviteUrl(code));
        box.setAttribute('data-code', code);
        $('adShareBtn').classList.toggle('ad-hidden', !navigator.share);
      }
      box.classList.remove('ad-hidden');
    }

    function renderLobby() {
      if (!state.room) return;
      $('adBranch').classList.add('ad-hidden');
      $('adEntry').classList.add('ad-hidden');
      $('adLobby').classList.remove('ad-hidden');
      $('adRoomCode').textContent = state.room.code;
      renderChips($('adLobbyChips'), state.room.config);
      renderShare();
      var ps = state.room.players || [];
      $('adFighters').innerHTML = [0, 1].map(function (i) {
        var p = ps[i];
        var isMe = p && p.id === state.myId;
        return '<div class="ad-fighter' + (p && p.ready ? ' ready' : '') + '">' +
          '<strong>' + esc(p ? (p.name + (isMe ? ' (Du)' : '')) : 'Spieler ' + (i + 1)) + '</strong>' +
          '<span>' + (p ? (p.ready ? '✓ Bereit' : 'Noch nicht bereit') : 'Warten…') + '</span>' +
        '</div>';
      }).join('');
      var me = ps.find(function (p) { return p.id === state.myId; });
      var readyBtn = $('adReady');
      readyBtn.disabled = !!(me && me.ready);
      readyBtn.classList.toggle('ad-hidden', !!(me && me.ready));
      $('adWait').textContent = ps.length < 2
        ? 'Warte auf den Gegner…'
        : ps.every(function (p) { return p.ready; })
          ? 'Beide bereit! Das Duell startet gleich…'
          : 'Warte, bis beide auf „Bereit“ tippen…';
    }

    function updateHud() {
      if (!state.active || !state.room) return;
      var ps = state.room.players || [];
      var me = ps.find(function (p) { return p.id === state.myId; }) || ps[0];
      var opp = ps.find(function (p) { return p.id !== state.myId; });
      var isTimed = opts.scoreMode === 'timed';
      var total = (state.room.config && (state.room.config.rounds || state.room.config.dur)) || 12;
      var maxScore = Math.max(100, me ? (me.score || 0) : 0, opp ? (opp.score || 0) : 0);

      if (me) {
        var mTot = me.total || total;
        var mPct = isTimed
          ? Math.max(6, Math.min(100, Math.round(((me.score || 0) / maxScore) * 100)))
          : Math.max(4, Math.min(100, Math.round((me.progress / Math.max(1, mTot)) * 100)));
        $('adHudMeName').textContent = '👤 ' + me.name + ' (Du)';
        $('adHudMeStat').textContent = isTimed
          ? ((me.done ? '✓ ' : '') + '★ ' + me.score + (me.streak > 1 ? ' · 🔥' + me.streak : ''))
          : ((me.done ? '✓ ' : '') + me.progress + '/' + mTot + ' · ★ ' + me.score);
        $('adHudMeBar').style.width = mPct + '%';
      }
      if (opp) {
        var oTot = opp.total || total;
        var oPct = isTimed
          ? Math.max(6, Math.min(100, Math.round(((opp.score || 0) / maxScore) * 100)))
          : Math.max(4, Math.min(100, Math.round((opp.progress / Math.max(1, oTot)) * 100)));
        $('adHudOppName').textContent = '⚔️ ' + opp.name;
        $('adHudOppStat').textContent = isTimed
          ? ((opp.done ? '✓ ' : '') + '★ ' + opp.score + (opp.streak > 1 ? ' · 🔥' + opp.streak : ''))
          : ((opp.done ? '✓ ' : '') + opp.progress + '/' + oTot + ' · ★ ' + opp.score);
        $('adHudOppBar').style.width = oPct + '%';
      }
      $('adHudNet').classList.toggle('ad-hidden', state.failCount < 2);
    }

    function renderEndOverlay() {
      if (!state.room) return;
      var ps = state.room.players || [];
      var me = ps.find(function (p) { return p.id === state.myId; });
      var opp = ps.find(function (p) { return p.id !== state.myId; });
      var finished = state.room.status === 'finished';
      var leftEv = (state.room.events || []).find(function (e) { return e.type === 'leave'; });

      var sorted = ps.slice().sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        if (a.done && b.done && a.elapsedMs !== b.elapsedMs) return a.elapsedMs - b.elapsedMs;
        return (b.progress || 0) - (a.progress || 0);
      });
      var tie = finished && sorted.length === 2 && sorted[0].score === sorted[1].score && sorted[0].elapsedMs === sorted[1].elapsedMs;

      if (!finished) {
        var bothLocallyDone = !!(me && me.done && opp && opp.done);
        if (bothLocallyDone) {
          $('adEndBadge').textContent = '🏁 FERTIG';
          $('adEndTitle').textContent = 'Ergebnis wird geladen…';
          $('adEndNote').textContent = 'Beide sind fertig – Endergebnis wird synchronisiert…';
        } else {
          $('adEndBadge').textContent = '⏳ DU BIST FERTIG';
          $('adEndTitle').textContent = 'Warte auf ' + (opp ? opp.name : 'Gegner') + '…';
          $('adEndNote').textContent = opp
            ? (opts.scoreMode === 'timed'
                ? opp.name + ' spielt noch (aktuell ★ ' + opp.score + ')…'
                : opp.name + ' hat ' + (opp.progress || 0) + ' / ' + (opp.total || (state.room.config && state.room.config.rounds) || 12) + ' Aufgaben gelöst (★ ' + opp.score + ').')
            : 'Warte auf das Endergebnis…';
        }
      } else {
        $('adEndBadge').textContent = '🏆 DUELL BEENDET';
        if (leftEv && leftEv.playerId !== state.myId) {
          $('adEndTitle').textContent = (me ? me.name : 'Du') + ' gewinnt! 🎉';
          $('adEndNote').textContent = (opp ? opp.name : 'Der Gegner') + ' hat das Duell vorzeitig verlassen.';
        } else if (tie) {
          $('adEndTitle').textContent = 'Unentschieden! 🤝';
          $('adEndNote').textContent = 'Beide haben genau gleich stark gespielt!';
        } else {
          var win = sorted[0];
          $('adEndTitle').textContent = (win ? win.name : 'Spieler') + ' gewinnt! 🎉';
          $('adEndNote').textContent = sorted.length === 2 && sorted[0].score === sorted[1].score
            ? 'Gleiche Punktzahl – entschieden durch die schnellere Zeit!'
            : 'Stark gespielt! Bereit für eine Revanche?';
        }
      }

      $('adEndRows').innerHTML = sorted.map(function (p, i) {
        var isMe = p.id === state.myId;
        var isWinner = finished && !tie && i === 0;
        var medal = finished ? (tie ? '🤝 ' : (i === 0 ? '🥇 ' : '🥈 ')) : (p.done ? '✓ ' : '⏳ ');
        var tot = p.total || (state.room.config && state.room.config.rounds) || 12;
        var detail = opts.scoreMode === 'timed'
          ? ((p.progress || 0) + ' Treffer · ' + (p.wrong || 0) + ' Fehler' + (p.streak > 1 ? ' · 🔥 ' + p.streak : ''))
          : (p.progress + '/' + tot + ' · ' + (p.wrong || 0) + ' Fehler' + (p.done && p.elapsedMs ? ' · ' + formatSec(p.elapsedMs) : ''));
        return '<div class="ad-end-row' + (isWinner ? ' winner' : '') + '">' +
          '<div><strong>' + medal + esc(p.name) + (isMe ? ' (Du)' : '') + '</strong><small>' + esc(detail) + '</small></div>' +
          '<div class="ad-end-score">★ ' + p.score + '</div>' +
        '</div>';
      }).join('');

      endOverlay.classList.remove('ad-hidden');
      updatePill();

      if (finished && !state.matchEnded) {
        state.matchEnded = true;
        stopPolling();
        try {
          if (window.parent && window.parent !== window && me) {
            window.parent.postMessage({
              type: 'DL_SPIELE_RESULT',
              game: opts.game,
              level: String((state.room.config && state.room.config.level) || 'A1').toUpperCase(),
              score: me.score,
              total: me.total || 12,
              title: (opts.title || opts.game) + ' Online-Duell'
            }, '*');
          }
        } catch (e) {}
      }
    }

    function runCountdown(onDone) {
      modal.classList.add('ad-hidden');
      countdown.classList.remove('ad-hidden');
      var steps = ['3', '2', '1', 'LOS!'];
      var idx = 0;
      $('adCountNum').textContent = steps[0];
      var t = setInterval(function () {
        idx++;
        if (idx >= steps.length) {
          clearInterval(t);
          countdown.classList.add('ad-hidden');
          onDone();
        } else {
          $('adCountNum').textContent = steps[idx];
        }
      }, 550);
    }

    function startMatchIfReady() {
      if (state.matchStarted || !state.room || state.room.status !== 'playing') return;
      state.matchStarted = true;
      var roomSnap = state.room;
      var matchSeed = seed(roomSnap.code + '|' + roomSnap.game + '|' + JSON.stringify(roomSnap.config || {}));
      runCountdown(function () {
        if (!state.active) return;
        hudStrip.classList.remove('ad-hidden');
        updateHud();
        updatePill();
        if (typeof opts.onStartMatch === 'function') {
          opts.onStartMatch(roomSnap, state.myId, matchSeed);
        }
      });
    }

    function stopPolling() {
      if (state.poller) { clearInterval(state.poller); state.poller = null; }
    }

    async function poll() {
      if (!state.active || !state.room) return;
      var gen = state.pollGen;
      try {
        var j = await apiReq('/api/rooms/' + state.room.code + '/state');
        if (gen !== state.pollGen || !state.active) return;
        state.failCount = 0;
        state.room = j.room;

        if (state.room.status === 'waiting') {
          renderLobby();
          var ps = state.room.players || [];
          if (ps.length === 2 && ps.every(function (p) { return p.ready; }) && ps[0].id === state.myId) {
            try {
              var st = await apiReq('/api/rooms/' + state.room.code + '/start', { playerToken: state.token });
              if (gen === state.pollGen && state.active) state.room = st.room;
            } catch (e) {}
          }
        }

        if (state.room.status === 'playing') {
          startMatchIfReady();
          updateHud();
          if (state.myDone) renderEndOverlay();
        }

        if (state.room.status === 'finished') {
          updateHud();
          renderEndOverlay();
        }
      } catch (e) {
        state.failCount++;
        if (state.failCount >= 2) {
          if (!modal.classList.contains('ad-hidden')) {
            setMsg('Verbindung unterbrochen – neuer Versuch…', false);
          } else {
            updateHud();
          }
        }
      }
    }

    function enterRoom(j) {
      state.room = j.room;
      state.token = j.playerToken || state.token;
      var ps = j.room.players || [];
      state.myId = ps[ps.length - 1].id;
      state.active = true;
      state.matchStarted = false;
      state.matchEnded = false;
      state.myDone = false;
      state.failCount = 0;
      state.pollGen++;
      renderLobby();
      stopPolling();
      state.poller = setInterval(poll, 750);
    }

    async function doCreate() {
      var name = $('adName').value.trim();
      if (!name) return setMsg('Bitte gib deinen Namen ein.', false);
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
      var cfg = typeof opts.getConfig === 'function' ? opts.getConfig() : {};
      $('adCreate').disabled = true;
      setMsg('', false);
      try {
        var j = await apiReq('/api/rooms', { mode: 'duell', game: opts.game, name: name, config: cfg });
        enterRoom(j);
        // Host auto-ready
        var rj = await apiReq('/api/rooms/' + state.room.code + '/ready', { playerToken: state.token, ready: true });
        state.room = rj.room;
        renderLobby();
      } catch (e) {
        setMsg(e.message, false);
      } finally {
        $('adCreate').disabled = false;
      }
    }

    async function joinByInputs(nameEl, codeEl, btnEl) {
      var name = nameEl.value.trim();
      var code = codeEl.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (!name || code.length !== 6) return setMsg('Name und 6-stelligen Raumcode eingeben.', false);
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
      btnEl.disabled = true;
      setMsg('', false);
      try {
        var peek = await apiReq('/api/rooms/' + code + '/state');
        if (peek.room && peek.room.game && peek.room.game !== opts.game) {
          throw new Error('Dieser Raum gehört zu „' + peek.room.game + '“, nicht zu ' + (opts.title || opts.game) + '.');
        }
        var j = await apiReq('/api/rooms/' + code + '/join', { name: name });
        enterRoom(j);
      } catch (e) {
        setMsg(e.message, false);
      } finally {
        btnEl.disabled = false;
      }
    }

    async function doJoin() {
      return joinByInputs($('adName'), $('adCode'), $('adJoin'));
    }

    async function doReady() {
      if (!state.room || !state.token) return;
      $('adReady').disabled = true;
      try {
        var j = await apiReq('/api/rooms/' + state.room.code + '/ready', { playerToken: state.token, ready: true });
        state.room = j.room;
        renderLobby();
        poll();
      } catch (e) {
        setMsg(e.message, false);
        $('adReady').disabled = false;
      }
    }

    async function flushProgress() {
      if (state.progressInFlight || !state.queuedProgress || !state.active || !state.room) return;
      var payload = state.queuedProgress;
      state.queuedProgress = null;
      state.progressInFlight = true;
      var gen = state.pollGen;
      try {
        var body = Object.assign({ playerToken: state.token }, payload);
        var j = await apiReq('/api/rooms/' + state.room.code + '/progress', body);
        if (gen === state.pollGen && state.active) {
          state.room = j.room;
          updateHud();
          if (state.myDone || state.room.status === 'finished') {
            renderEndOverlay();
          }
        }
      } catch (e) {
        // Re-queue if this was a completion update so finish is never dropped
        if (payload.done && state.active) {
          state.queuedProgress = payload;
          setTimeout(flushProgress, 800);
        }
      } finally {
        state.progressInFlight = false;
        if (state.queuedProgress && state.active) flushProgress();
      }
    }

    function reportProgress(payload) {
      if (!state.active || !state.room) return;
      if (payload && payload.done) state.myDone = true;
      // Optimistically update local player snapshot so HUD responds immediately
      var me = (state.room.players || []).find(function (p) { return p.id === state.myId; });
      if (me && payload) {
        if (payload.score !== undefined) me.score = payload.score;
        if (payload.progress !== undefined) me.progress = payload.progress;
        if (payload.total !== undefined) me.total = payload.total;
        if (payload.wrong !== undefined) me.wrong = payload.wrong;
        if (payload.streak !== undefined) me.streak = payload.streak;
        if (payload.done) me.done = true;
        updateHud();
      }
      if (state.myDone) renderEndOverlay();
      state.queuedProgress = Object.assign({}, state.queuedProgress || {}, payload);
      flushProgress();
    }

    function exitDuell(notifyServer) {
      if (notifyServer && state.active && state.room && state.token && state.room.status !== 'finished') {
        try {
          apiReq('/api/rooms/' + state.room.code + '/leave', { playerToken: state.token }, true).catch(function () {});
        } catch (e) {}
      }
      stopPolling();
      state.pollGen++;
      state.active = false;
      state.matchStarted = false;
      state.matchEnded = false;
      state.myDone = false;
      state.room = null;
      state.token = '';
      state.myId = '';
      state.queuedProgress = null;
      modal.classList.add('ad-hidden');
      countdown.classList.add('ad-hidden');
      endOverlay.classList.add('ad-hidden');
      hudStrip.classList.add('ad-hidden');
      $('adBranch').classList.add('ad-hidden');
      $('adEntry').classList.remove('ad-hidden');
      $('adLobby').classList.add('ad-hidden');
      setMsg('', false);
      updatePill();
    }

    function openOnlineBranch() {
      modeOverlay.classList.add('ad-hidden');
      $('adBranch').classList.remove('ad-hidden');
      $('adEntry').classList.add('ad-hidden');
      $('adLobby').classList.add('ad-hidden');
      var nm = $('adBName');
      if (nm && !nm.value) {
        try { nm.value = localStorage.getItem(NAME_KEY) || ''; } catch (e) {}
      }
      setMsg('', false);
      modal.classList.remove('ad-hidden');
      updatePill();
    }

    function openLobby(prefillCode) {
      modeOverlay.classList.add('ad-hidden');
      $('adBranch').classList.add('ad-hidden');
      $('adEntry').classList.remove('ad-hidden');
      $('adLobby').classList.add('ad-hidden');
      var cfg = typeof opts.getConfig === 'function' ? opts.getConfig() : {};
      renderChips($('adEntryChips'), cfg);
      var nm = $('adName');
      if (nm && !nm.value) {
        try { nm.value = localStorage.getItem(NAME_KEY) || ''; } catch (e) {}
      }
      if (prefillCode) {
        $('adCode').value = prefillCode;
        setMsg('Einladung erkannt: Name eingeben und beitreten.', true);
      } else {
        setMsg('', false);
      }
      modal.classList.remove('ad-hidden');
      updatePill();
      setTimeout(function () {
        if (nm && !nm.value) nm.focus();
        else if (prefillCode) $('adJoin').focus();
      }, 60);
    }

    function openModePicker() {
      modeOverlay.classList.remove('ad-hidden');
      updatePill();
    }

    // Wire events
    modeOverlay.querySelectorAll('[data-ad-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.getAttribute('data-ad-pick') === 'online') {
          state.playMode = 'online';
          openOnlineBranch();
        } else {
          state.playMode = 'solo';
          modeOverlay.classList.add('ad-hidden');
          updatePill();
        }
      });
    });

    $('adBranchNew').addEventListener('click', function () {
      state.playMode = 'online';
      modal.classList.add('ad-hidden');
      $('adBranch').classList.add('ad-hidden');
      updatePill();
    });
    $('adBranchJoin').addEventListener('click', function () {
      joinByInputs($('adBName'), $('adBCode'), $('adBranchJoin'));
    });

    pill.addEventListener('click', openModePicker);
    $('adClose').addEventListener('click', function () {
      var wasBranch = !$('adBranch').classList.contains('ad-hidden');
      exitDuell(true);
      if (wasBranch) openModePicker();
    });
    $('adCreate').addEventListener('click', doCreate);
    $('adJoin').addEventListener('click', doJoin);
    $('adReady').addEventListener('click', doReady);
    $('adRoomCode').addEventListener('click', function () {
      if (!state.room) return;
      copyText(state.room.code, function () { setMsg('Raumcode kopiert!', true); });
    });
    $('adCopyLink').addEventListener('click', function () {
      if (!state.room) return;
      copyText(inviteUrl(state.room.code), function () { setMsg('Einladungslink kopiert!', true); });
    });
    $('adShareBtn').addEventListener('click', function () {
      if (!state.room || !navigator.share) return;
      navigator.share({
        title: (opts.title || 'Deutsch-Arena') + ' Online-Duell',
        text: 'Komm in meinen Raum! Code: ' + state.room.code,
        url: inviteUrl(state.room.code)
      }).catch(function () {});
    });

    $('adEndNew').addEventListener('click', function () {
      exitDuell(false);
      if (typeof opts.onReturnToSetup === 'function') opts.onReturnToSetup();
      openLobby('');
    });
    $('adEndBack').addEventListener('click', function () {
      exitDuell(true);
      if (typeof opts.onReturnToSetup === 'function') opts.onReturnToSetup();
    });

    // Keep pill visibility synced with game screen switches
    var obs = new MutationObserver(updatePill);
    obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });

    window.addEventListener('beforeunload', function () {
      if (state.active && state.room && state.token && state.room.status !== 'finished') {
        try {
          apiReq('/api/rooms/' + state.room.code + '/leave', { playerToken: state.token }, true);
        } catch (e) {}
      }
    });

    // Check deep-link ?room=XXXXXX
    var inv = '';
    try { inv = String(new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); } catch (e) {}
    if (inv.length === 6) {
      state.playMode = 'online';
      openLobby(inv);
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
    } else {
      updatePill();
    }

    return {
      isOnlineMode: function () { return state.playMode === 'online'; },
      isActiveMatch: function () { return state.active && state.matchStarted; },
      openLobby: openLobby,
      openModePicker: openModePicker,
      reportProgress: reportProgress,
      exit: exitDuell,
      getRoom: function () { return state.room; }
    };
  }

  global.ArenaDuell = {
    init: init,
    seed: seed,
    shuffle: shuffle,
    API_BASE: API_BASE
  };
})(window);
