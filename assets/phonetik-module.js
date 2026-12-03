/* ==========================================================================
   Deutsch-Lernen Studio v2 — Phonetik Module (5 Modules from v1, Strict Azure)
     1. Das Alphabet & Umlaute (REAL recorded M4A/MP3 audio + Play All + Buchstabieralphabet + Buchstabier-Trainer)
     2. Ausspracheregeln (Vokale, Diphthonge, Konsonanten)
     3. Betonung & Wortakzent
     4. A1-Problemlaute (s/z, ch, r, h, Umlaute mit Minimalpaaren)
     5. A1-Grundmuster (Auslautverhärtung, Knacklaut, Satzmelodie)
   ========================================================================== */
window.DLPhonetikModule = (function () {
  'use strict';

  const ep = {
    activeId: null,
    secIdx: 0,
    alphaTab: 'tafel', // tafel | buchstabieren
    spellIdx: 0,
    spellInput: '',
    spellGraded: false,
    playingKey: '',
    playAllOn: false,
    playAllIdx: 0
  };

  // Real Web Audio engine for the 30 Alphabet sounds (extracted from v1 Alphabet.html)
  let actx = null;
  let mainBuf = null;
  let xBuf = null;
  let currentSrc = null;
  let clipAudio = null;
  let stopTimer = null;
  let seqTimers = [];

  const CARD_META = [
    {
      id: 'phon-alphabet',
      title: 'Das Alphabet',
      desc: '26 Buchstaben + Umlaute (Ä Ö Ü ß) + Buchstabieralphabet. Jeden Buchstaben mit Original-Audio anhören.',
      badge: '30 Buchstaben · Original-Audio',
      level: 'A1'
    },
    {
      id: 'phon-regeln',
      title: 'Ausspracheregeln',
      desc: 'Wichtige Buchstabenkombinationen: ei, ie, eu, ch, sch, st/sp, ss/ß … Wörter anklicken zum Anhören.',
      badge: '10 Regelgruppen · Beispiele',
      level: 'A1–A2'
    },
    {
      id: 'phon-betonung',
      title: 'Betonung & Wortakzent',
      desc: 'Komposita, trennbare und untrennbare Verben, Fremdwörter-Endungen (-ieren, -tion, -tät …). Welche Silbe wird betont?',
      badge: '4 Regelgruppen · Beispiele',
      level: 'A1–B1'
    },
    {
      id: 'phon-problemlaute',
      title: 'A1-Problemlaute',
      desc: 'Die 5 Lautgruppen, die Anfängern am meisten Probleme machen: s/z, ch, r, h, Umlaute — mit Minimalpaaren zum Vergleichen.',
      badge: '5 Lautgruppen · Minimalpaare',
      level: 'A1–A2'
    },
    {
      id: 'phon-grundmuster',
      title: 'A1-Grundmuster',
      desc: 'Auslautverhärtung (b/d/g), Knacklaut zwischen Wörtern und Satzmelodie. Die Basis, die von Anfang an sitzen muss.',
      badge: '3 Grundmuster · Sätze & Beispiele',
      level: 'A1'
    },
    {
      id: 'phon-gesprochen',
      title: 'B1-Gesprochenes Deutsch',
      desc: 'Rhythmus & Reduktion (hab\', isses, haste, nix, aufm …), Assimilation und regionale Aussprache (D–A–CH) für das Hörverstehen.',
      badge: '41 Original-Clips · Muttersprachler',
      level: 'B1'
    }
  ];

  function clearSeqTimers() {
    seqTimers.forEach(t => clearTimeout(t));
    seqTimers = [];
  }

  function stopAudio() {
    ep.playAllOn = false;
    ep.playingKey = '';
    clearSeqTimers();
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    if (currentSrc) {
      try { currentSrc.stop(); } catch (e) {}
      currentSrc = null;
    }
    if (clipAudio) {
      try { clipAudio.pause(); clipAudio.currentTime = 0; } catch (e) {}
      clipAudio = null;
    }
  }

  function playClip(text, api, btnEl) {
    stopAudio();
    const map = window.DL_PHONETIK_CLIPS || {};
    const src = map[text];
    if (btnEl) {
      document.querySelectorAll('.is-clip-playing').forEach(x => x.classList.remove('is-clip-playing'));
      btnEl.classList.add('is-clip-playing');
    }
    if (src && typeof Audio !== 'undefined') {
      const a = new Audio(src);
      clipAudio = a;
      const done = () => { if (btnEl) btnEl.classList.remove('is-clip-playing'); if (clipAudio === a) clipAudio = null; };
      a.addEventListener('ended', done);
      a.addEventListener('error', () => { done(); if (api && api.speakDe) api.speakDe(text); });
      a.play().catch(() => { done(); if (api && api.speakDe) api.speakDe(text); });
      return;
    }
    if (api && api.speakDe) api.speakDe(text);
    if (btnEl) setTimeout(() => btnEl.classList.remove('is-clip-playing'), 900);
  }

  function decodeRealAudio(cb) {
    const A = window.DL_PHONETIK_AUDIO;
    if (!A) { cb(false); return; }
    if (mainBuf && xBuf) { cb(true); return; }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { cb(false); return; }
    if (!actx) actx = new AudioCtx();
    if (actx.state === 'suspended') {
      try { actx.resume(); } catch (e) {}
    }

    let done = 0;
    const finish = () => { if (++done === 2) cb(!!(mainBuf || xBuf)); };

    const decodeB64 = (b64, assign) => {
      try {
        const raw = atob(b64);
        const arr = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
        actx.decodeAudioData(arr.buffer, b => { assign(b); finish(); }, () => finish());
      } catch (e) { finish(); }
    };

    decodeB64(A.mainB64, b => { mainBuf = b; });
    decodeB64(A.xB64, b => { xBuf = b; });
  }

  function charToKey(ch) {
    const up = String(ch || '').toUpperCase();
    if (up === 'Ä') return 'AE';
    if (up === 'Ö') return 'OE';
    if (up === 'Ü') return 'UE';
    if (up === 'ß' || up === 'ẞ') return 'SZ';
    return up;
  }

  function playRealLetter(key, onDone) {
    const A = window.DL_PHONETIK_AUDIO;
    if (!A) { if (onDone) onDone(); return; }
    decodeRealAudio(ok => {
      if (!ok || !actx) { if (onDone) onDone(); return; }
      if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
      if (currentSrc) { try { currentSrc.stop(); } catch (e) {} currentSrc = null; }

      const idx = A.letters.indexOf(key);
      if (idx === -1) { if (onDone) onDone(); return; }

      if (key === 'X' && xBuf) {
        const src = actx.createBufferSource();
        src.buffer = xBuf;
        src.connect(actx.destination);
        src.start(0);
        currentSrc = src;
        stopTimer = setTimeout(() => { currentSrc = null; if (onDone) onDone(); }, Math.round(xBuf.duration * 1000) + 120);
        return;
      }

      if (mainBuf) {
        const start = A.starts[idx];
        const end = A.ends[idx];
        const dur = Math.max(0.25, end - start + 0.08);
        const src = actx.createBufferSource();
        src.buffer = mainBuf;
        src.connect(actx.destination);
        src.start(0, Math.max(0, start - 0.02), dur);
        currentSrc = src;
        stopTimer = setTimeout(() => { currentSrc = null; if (onDone) onDone(); }, Math.round(dur * 1000) + 80);
        return;
      }
      if (onDone) onDone();
    });
  }

  function spellOutReal(word) {
    stopAudio();
    const chars = String(word || '').split('');
    chars.forEach((ch, i) => {
      const t = setTimeout(() => {
        playRealLetter(charToKey(ch));
      }, i * 760);
      seqTimers.push(t);
    });
  }

  function togglePlayAll(api) {
    const A = window.DL_PHONETIK_AUDIO;
    if (!A) return;
    if (ep.playAllOn) {
      stopAudio();
      api.render();
      return;
    }
    stopAudio();
    ep.playAllOn = true;
    ep.playAllIdx = 0;

    function step(i) {
      if (!ep.playAllOn || i >= A.letters.length) {
        ep.playAllOn = false;
        ep.playingKey = '';
        api.render();
        return;
      }
      ep.playAllIdx = i;
      ep.playingKey = A.letters[i];
      api.render();
      playRealLetter(A.letters[i], () => {
        if (!ep.playAllOn) return;
        const t = setTimeout(() => step(i + 1), 1600);
        seqTimers.push(t);
      });
    }
    step(0);
  }

  function getModules() {
    return window.DL_PHONETIK || [];
  }

  function getCrumb(view) {
    if (view === 'phonetik') return 'Sprechen / Phonetik';
    const meta = CARD_META.find(x => x.id === ep.activeId);
    const m = getModules().find(x => x.id === ep.activeId);
    return 'Sprechen / Phonetik / ' + ((meta && meta.title) || (m && m.title) || '');
  }

  function search(q, api) {
    return CARD_META
      .filter(m => m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q))
      .map(m => ({
        kind: 'Phonetik',
        level: m.level,
        title: m.title,
        sub: m.desc,
        action: () => { ep.activeId = m.id; ep.secIdx = 0; api.go('phon-item'); }
      }));
  }

  function openAlphabet(api) {
    ep.activeId = 'phon-alphabet';
    ep.alphaTab = 'tafel';
    api.go('phon-item');
  }

  function renderHub(api) {
    stopAudio();
    const esc = api.esc;
    api.app.innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main"><span class="page-eyebrow">Deutsche Phonetik · Aussprache &amp; Laute</span><h1 class="page-title">Phonetik</h1></div>' +
        '<span class="badge">' + CARD_META.length + ' Lektionen · A1–B1</span>' +
      '</div>' +

      '<div class="context-box" style="margin-bottom:20px">' +
        '<div class="context-who">So trainierst du richtig</div>' +
        '<div>Gute Aussprache beginnt beim genauen Hinhören. Starte mit dem <strong>Alphabet (Original-Audio)</strong>, lerne danach die wichtigsten <strong>Ausspracheregeln</strong> und <strong>Wortbetonungen</strong> und vergleiche gezielt typische <strong>A1-Problemlaute</strong> und <strong>Grundmuster</strong>. Sprich jedes Beispiel laut nach!</div>' +
      '</div>' +

      '<div class="card-grid is-2col">' +
        CARD_META.map((m, idx) =>
          '<button type="button" class="topic-card" data-popen="' + m.id + '">' +
            '<div class="topic-card-top">' +
              '<span class="topic-tile">0' + (idx + 1) + '</span>' +
              '<div>' +
                '<div class="topic-card-title">' + esc(m.title) + '</div>' +
                '<div class="topic-card-sub">' + esc(m.desc) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="topic-card-foot">' +
              '<span class="badge">' + esc(m.badge) + '</span>' +
              '<span>Lektion öffnen →</span>' +
            '</div>' +
          '</button>'
        ).join('') +
      '</div>';

    document.querySelectorAll('[data-popen]').forEach(b => {
      b.onclick = () => {
        ep.activeId = b.dataset.popen;
        ep.secIdx = 0;
        const m = CARD_META.find(x => x.id === ep.activeId);
        if (window.DLTracking && m) window.DLTracking.log({ area: 'phonetik', level: m.level, action: 'open', itemId: m.id, title: m.title });
        api.go('phon-item');
      };
    });
  }

  function renderAlphabet(m, api) {
    const esc = api.esc;
    const A = window.DL_PHONETIK_AUDIO;
    const hasRealAudio = !!A;
    const alphaPairs = A ? A.alphaData : m.letters.slice(0, 26).map(x => [x.l + x.l.toLowerCase(), x.word]);
    const umlautPairs = A ? A.umlautData : [['Ää', 'Äpfel'], ['Öö', 'Öl'], ['Üü', 'Überfall'], ['ẞß', 'Straße']];
    const buchPairs = A ? A.buchData : [];

    let body = '';
    if (ep.alphaTab === 'tafel') {
      body =
        '<div class="focus-bar" style="margin-bottom:18px">' +
          '<div>' +
            '<div style="font-weight:700;font-size:14px">' + (hasRealAudio ? 'Original-Audio · Alle 30 Buchstaben' : '30 Buchstaben') + '</div>' +
            '<div style="font-size:12px;opacity:.88">Tippe einen Buchstaben an oder höre alle 30 automatisch nacheinander.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-sm" id="btnPlayAllAlpha" style="border-color:transparent">' +
            (ep.playAllOn ? '■ Stopp (' + (ep.playAllIdx + 1) + '/30)' : '▶ Alle abspielen') +
          '</button>' +
        '</div>' +

        '<div class="kicker" style="margin-bottom:8px">Grundbuchstaben A – Z</div>' +
        '<div class="alpha-grid" style="margin-bottom:20px">' +
          alphaPairs.map(([pair, word]) => {
            const key = charToKey(pair[0]);
            const isPlay = ep.playingKey === key;
            return '<button type="button" class="alpha-cell' + (isPlay ? ' is-playing' : '') + '" data-akey="' + key + '">' +
              '<b>' + esc(pair) + '</b>' +
              '<div style="font-size:11.5px;color:#3868b0;font-weight:700">' + esc(word) + '</div>' +
            '</button>';
          }).join('') +
        '</div>' +

        '<div class="kicker" style="margin-bottom:8px">Umlaute &amp; Eszett (Ä · Ö · Ü · ß)</div>' +
        '<div class="alpha-grid" style="margin-bottom:20px">' +
          umlautPairs.map(([pair, word]) => {
            const key = charToKey(pair[0]);
            const isPlay = ep.playingKey === key;
            return '<button type="button" class="alpha-cell is-umlaut' + (isPlay ? ' is-playing' : '') + '" data-akey="' + key + '">' +
              '<b>' + esc(pair) + '</b>' +
              '<div style="font-size:11.5px;opacity:.9;font-weight:700">' + esc(word) + '</div>' +
            '</button>';
          }).join('') +
        '</div>' +

        (buchPairs.length
          ? '<div class="kicker" style="margin-bottom:8px">Buchstabieralphabet (Deutschland)</div>' +
            '<div class="alpha-grid">' +
              buchPairs.map(([label, key]) => {
                const parts = label.split(' – ');
                const isPlay = ep.playingKey === key;
                return '<button type="button" class="alpha-cell' + (isPlay ? ' is-playing' : '') + '" data-akey="' + key + '">' +
                  '<b style="font-size:16px">' + esc(parts[0]) + '</b>' +
                  '<div style="font-size:11.5px;color:#526b91;font-weight:600">' + esc(parts[1] || '') + '</div>' +
                '</button>';
              }).join('') +
            '</div>'
          : '');
    } else {
      const target = m.spellWords[ep.spellIdx % m.spellWords.length];
      const ok = ep.spellGraded && ep.spellInput.trim().toUpperCase() === target;
      body =
        '<div class="work-top"><span class="kicker">Buchstabier-Trainer · Wort ' + (ep.spellIdx + 1) + ' / ' + m.spellWords.length + '</span><span class="badge">Original-Audio</span></div>' +
        '<div class="context-box">Höre genau zu, wie jeder Buchstabe mit Original-Audio buchstabiert wird, und schreibe das Wort auf.</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
          '<button type="button" class="btn btn-primary" id="btnSpellPlay">🔊 Buchstabieren anhören</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnSpellWord">🔊 Ganzes Wort</button>' +
        '</div>' +
        '<input type="text" id="spellInp" class="text-input' + (ep.spellGraded ? (ok ? ' is-good' : ' is-bad') : '') + '" value="' + esc(ep.spellInput) + '" placeholder="Gehörtes Wort tippen …">' +
        (ep.spellGraded
          ? '<div class="feedback ' + (ok ? 'is-good' : 'is-bad') + '"><strong>' + (ok ? 'Perfekt buchstabiert!' : 'Lösung: ' + target) + '</strong></div>'
          : '') +
        '<div class="work-foot">' +
          '<button type="button" class="btn btn-primary" id="btnSpellCheck">Prüfen</button>' +
          '<button type="button" class="btn btn-sm" id="btnSpellNext">Nächstes Wort →</button>' +
        '</div>';
    }

    api.app.innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main"><span class="page-eyebrow">Phonetik · A1 · Original-Audio</span><h1 class="page-title">Das Alphabet &amp; Umlaute</h1></div>' +
      '</div>' +
      '<div class="mode-tabs">' +
        '<button type="button" class="mode-tab' + (ep.alphaTab === 'tafel' ? ' is-active' : '') + '" data-atab="tafel">1 · Lauttafel &amp; Buchstabieralphabet</button>' +
        '<button type="button" class="mode-tab' + (ep.alphaTab === 'buchstabieren' ? ' is-active' : '') + '" data-atab="buchstabieren">2 · Buchstabier-Trainer</button>' +
      '</div>' +
      '<section class="work-card">' + body + '</section>';

    document.querySelectorAll('[data-atab]').forEach(b => {
      b.onclick = () => { stopAudio(); ep.alphaTab = b.dataset.atab; api.render(); };
    });

    if (ep.alphaTab === 'tafel') {
      const btnAll = document.getElementById('btnPlayAllAlpha');
      if (btnAll) btnAll.onclick = () => togglePlayAll(api);
      document.querySelectorAll('[data-akey]').forEach(b => {
        b.onclick = () => {
          stopAudio();
          const k = b.dataset.akey;
          ep.playingKey = k;
          api.render();
          playRealLetter(k, () => {
            if (ep.playingKey === k) { ep.playingKey = ''; api.render(); }
          });
        };
      });
    } else {
      const target = m.spellWords[ep.spellIdx % m.spellWords.length];
      document.getElementById('btnSpellPlay').onclick = () => {
        if (hasRealAudio) spellOutReal(target);
        else api.speakDe(target.split('').join(' . '));
      };
      document.getElementById('btnSpellWord').onclick = () => playClip(target, api, document.getElementById('btnSpellWord'));
      const inp = document.getElementById('spellInp');
      inp.oninput = () => { ep.spellInput = inp.value; ep.spellGraded = false; };
      document.getElementById('btnSpellCheck').onclick = () => { ep.spellGraded = true; api.render(); };
      document.getElementById('btnSpellNext').onclick = () => {
        stopAudio();
        ep.spellIdx = (ep.spellIdx + 1) % m.spellWords.length;
        ep.spellInput = '';
        ep.spellGraded = false;
        api.render();
      };
    }
  }

  function renderRuleModule(m, api) {
    stopAudio();
    const esc = api.esc;
    const secs = m.sections || [];
    const sec = secs[Math.min(ep.secIdx, Math.max(secs.length - 1, 0))];

    api.app.innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main"><span class="page-eyebrow">Phonetik · ' + esc(m.level) + ' · ' + (m.id === 'phon-gesprochen' ? 'Original-Muttersprachler' : 'Studio-Audio') + '</span><h1 class="page-title">' + esc(m.title) + '</h1></div>' +
        '<span class="badge">' + secs.length + ' Abschnitte</span>' +
      '</div>' +
      (m.intro ? '<div class="context-box">' + esc(m.intro) + '</div>' : '') +
      (secs.length > 1
        ? '<div class="pill-bar" style="margin-bottom:16px">' +
            secs.map((s, i) => '<button type="button" class="' + (i === ep.secIdx ? 'is-active' : '') + '" data-psec="' + i + '">' + esc(s.title) + '</button>').join('') +
          '</div>'
        : '') +
      (sec
        ? sec.blocks.map(bl =>
            '<section class="work-card" style="margin-bottom:16px">' +
              (bl.lead ? '<p style="margin:0 0 14px;font-size:14.5px;color:#365077">' + esc(bl.lead) + '</p>' : '') +
              bl.items.map(it =>
                '<div style="padding:12px 0;border-bottom:1px solid #e9eff8">' +
                  (it.combo || it.ipa
                    ? '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">' +
                        (it.combo ? '<strong style="font-family:var(--font-mono);font-size:16px;color:#142b50">' + esc(it.combo) + '</strong>' : '') +
                        (it.ipa ? '<span class="badge" style="font-family:var(--font-mono)">' + esc(it.ipa) + '</span>' : '') +
                      '</div>'
                    : '') +
                  (it.desc ? '<div style="font-size:13.5px;color:#526b91;margin-bottom:10px;line-height:1.5">' + esc(it.desc) + '</div>' : '') +
                  (it.prefixes && it.prefixes.length
                    ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' +
                        it.prefixes.map(pf => '<span class="badge" style="font-family:var(--font-mono)">' + esc(pf) + '</span>').join('') +
                      '</div>'
                    : '') +
                  (it.chips && it.chips.length
                    ? '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
                        it.chips.map(ch =>
                          '<button type="button" class="btn btn-soft btn-sm phon-chip" data-pspk="' + esc(ch.word) + '">' +
                            '<strong class="phon-word">' + (ch.html || esc(ch.word)) + '</strong>' +
                            (ch.ipa ? '<span style="opacity:.78;font-family:var(--font-mono);font-size:11px">' + esc(ch.ipa) + '</span>' : '') +
                            '<span>🔊</span>' +
                          '</button>'
                        ).join('') +
                      '</div>'
                    : '') +
                  (it.pairs && it.pairs.length
                    ? '<div style="display:grid;gap:8px;margin-top:6px">' +
                        it.pairs.map(pr => {
                          const isArr = Array.isArray(pr);
                          const a = isArr ? pr[0] : pr.a;
                          const aHtml = isArr ? esc(pr[0]) : (pr.aHtml || esc(pr.a));
                          const b = isArr ? pr[1] : pr.b;
                          const bHtml = isArr ? esc(pr[1]) : (pr.bHtml || esc(pr.b));
                          const vs = isArr ? '↔' : (pr.vs || '↔');
                          const bStatic = !isArr && !!pr.bStatic;
                          return '<div style="display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center">' +
                            '<button type="button" class="btn btn-soft phon-chip" data-pspk="' + esc(a) + '"><span class="phon-word">' + aHtml + '</span> 🔊</button>' +
                            '<span style="font-weight:800;color:#526b91">' + esc(vs) + '</span>' +
                            (bStatic
                              ? '<div class="btn phon-static-bad" style="cursor:default">' + bHtml + '</div>'
                              : '<button type="button" class="btn btn-soft phon-chip" data-pspk="' + esc(b) + '"><span class="phon-word">' + bHtml + '</span> 🔊</button>') +
                          '</div>';
                        }).join('') +
                      '</div>'
                    : '') +
                  (it.sentences && it.sentences.length
                    ? '<div style="display:grid;gap:8px;margin-top:6px">' +
                        it.sentences.map(sn =>
                          '<button type="button" class="opt-btn phon-chip" style="display:flex;justify-content:space-between;align-items:center" data-pspk="' + esc(sn.text) + '">' +
                            '<span>' + esc(sn.text) + '</span>' +
                            '<span class="badge">' + esc(sn.dir || '🔊') + '</span>' +
                          '</button>'
                        ).join('') +
                      '</div>'
                    : '') +
                '</div>'
              ).join('') +
              (bl.tip ? '<div class="trap-box" style="margin-top:12px">' + esc(bl.tip) + '</div>' : '') +
            '</section>'
          ).join('')
        : '');

    document.querySelectorAll('[data-psec]').forEach(b => {
      b.onclick = () => { ep.secIdx = Number(b.dataset.psec); api.render(); };
    });
    document.querySelectorAll('[data-pspk]').forEach(b => {
      b.onclick = () => playClip(b.dataset.pspk, api, b);
    });
  }

  function render(view, api) {
    if (view === 'phonetik') { renderHub(api); return; }
    const m = getModules().find(x => x.id === ep.activeId) || getModules()[0];
    if (!m) { renderHub(api); return; }
    if (m.kind === 'alphabet') renderAlphabet(m, api);
    else renderRuleModule(m, api);
  }

  function openById(id, api) {
    ep.activeId = id || 'phon-alphabet';
    ep.secIdx = 0;
    const m = CARD_META.find(x => x.id === ep.activeId);
    if (window.DLTracking && m) {
      window.DLTracking.log({ area: 'sprechen', level: m.level, action: 'open', itemId: m.id, title: 'Phonetik · ' + m.title });
    }
    api.go('phon-item');
  }

  return { render, getCrumb, search, openAlphabet, openById, stopAudio, count: () => CARD_META.length };
})();
