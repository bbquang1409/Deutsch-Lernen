/* ==========================================================================
   Deutsch-Lernen Studio v2 — Sprechen & Shadowing-Studio (A1–C1)
   Unifies:
     1. Phonetik & Aussprache (preserves 100% of DLPhonetikModule's 5 lessons)
     2. Shadowing-Studio (15 Studio D–A–CH MP3s, A1–C1, WordBoundary Karaoke):
        - Ergonomic 2-Tab Workspace:
          * Tab 1: "1 · Mitsprechen" — Slim 1-row sticky player (Mit Pause /
            Ohne Pause / Rollenspiel + compact Tempo) + Text card with
            "Text ein-/ausblenden" header toggle & per-sentence loop.
          * Tab 2: "2 · Aufnehmen & Vergleichen" — Speechling-style 1-sentence
            focused studio (Anhören -> Aufnehmen -> Modell -> Ich) with
            per-sentence recordings, live level meter & keyboard shortcuts.
   ========================================================================== */
window.DLShadowingModule = (function () {
  'use strict';

  const ep = {
    tab: 'start',          // start | phonetik | shadowing
    shLevel: 'Alle',       // Alle | A1 | A2 | B1 | B2 | C1
    activeId: null,
    lessonTab: 'practice', // practice (1 · Mitsprechen) | studio (2 · Aufnehmen & Vergleichen)
    flow: 'pause',         // pause (Mit Pause / Echo) | flow (Ohne Pause / Synchron) | role (Rollenspiel)
    loopLine: false,       // repeat active sentence continuously
    rate: 1.0,             // 0.8 | 0.9 | 1.0 | 1.1
    hideText: false,
    myRole: 'B',           // A | B (for Rollenspiel)
    lineIdx: 0,
    isPlaying: false,
    echoWaitSec: 0,
    echoTotalSec: 0,

    // Speechling-style Recorder state (cached per sentence index during session)
    recState: 'idle',      // idle | recording
    recSec: 0,
    recsByLine: {},        // { [lineIdx]: objectUrl }
    recErr: '',
    comparePlaying: ''     // '' | 'model' | 'mine' | 'both'
  };

  let audio = null;
  let rafId = null;
  let echoTimer = null;
  let echoTick = null;
  let recStream = null;
  let mediaRec = null;
  let recChunks = [];
  let recTimer = null;
  let meterCtx = null;
  let meterRaf = null;
  let playbackAudio = null;
  let playbackRaf = null;
  let compareTimer = null;
  let keyHandler = null;

  const EYE_OPEN_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.73 10.73 0 0 1 12 5c6.5 0 10 7 10 7a21.8 21.8 0 0 1-3.17 4.26"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';

  function levelCls(lv) {
    const k = String(lv || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (k === 'a1') return 'lvl-a1';
    if (k === 'a2') return 'lvl-a2';
    if (k === 'b1') return 'lvl-b1';
    if (k === 'b2') return 'lvl-b2';
    if (k === 'c1') return 'lvl-c1';
    return 'is-start';
  }

  function levelBarsHtml(lv) {
    const map = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
    const n = map[lv] || 2;
    let s = '<span class="level-bars" aria-hidden="true">';
    for (let i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="is-on"' : '') + '></i>';
    return s + '</span>';
  }

  function fmtSec(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }

  function allLessons() { return window.DL_SHADOWING || []; }

  function normWordTok(s) {
    return String(s || '').toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
  }

  // Preserves 100% of original German punctuation from ln.text while aligning
  // every display token to its exact WordBoundary [start, end] timestamps.
  function renderKaraokeLine(ln, esc) {
    const rawTokens = String(ln.text || '').trim().split(/\s+/).filter(Boolean);
    const wb = Array.isArray(ln.words) ? ln.words : [];
    if (!rawTokens.length || !wb.length) return esc(ln.text || '');

    let wi = 0;
    const out = [];
    for (let ti = 0; ti < rawTokens.length; ti++) {
      const disp = rawTokens[ti];
      const cleanDisp = normWordTok(disp);
      if (!cleanDisp) {
        out.push('<span class="sh-punct">' + esc(disp) + '</span>');
        continue;
      }
      let s = null, e = null, acc = '';
      const startWi = wi;
      while (wi < wb.length) {
        const piece = normWordTok(wb[wi][0]);
        if (!piece) { wi++; continue; }
        if (s === null) s = wb[wi][1];
        e = wb[wi][2];
        acc += piece;
        wi++;
        if (acc === cleanDisp || acc.length >= cleanDisp.length) break;
        if (wi < wb.length && !cleanDisp.includes(normWordTok(wb[wi][0]))) break;
      }
      if (s === null) {
        const fallbackIdx = Math.min(startWi, wb.length - 1);
        s = wb[fallbackIdx][1];
        e = wb[fallbackIdx][2];
      }
      out.push('<span class="sh-w" data-shw data-ws="' + s + '" data-we="' + e + '">' + esc(disp) + '</span>');
    }
    return out.join(' ');
  }

  function applyRate(a, rate) {
    if (!a) return;
    a.playbackRate = rate;
    if ('preservesPitch' in a) a.preservesPitch = true;
    if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = true;
  }

  function clearEchoTimers() {
    if (echoTimer) { clearTimeout(echoTimer); echoTimer = null; }
    if (echoTick) { clearInterval(echoTick); echoTick = null; }
    ep.echoWaitSec = 0;
    ep.echoTotalSec = 0;
  }

  function detachKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function stopComparePlayback() {
    if (compareTimer) { clearTimeout(compareTimer); compareTimer = null; }
    if (playbackRaf) { cancelAnimationFrame(playbackRaf); playbackRaf = null; }
    if (playbackAudio) {
      try { playbackAudio.pause(); } catch (e) {}
      playbackAudio = null;
    }
    ep.comparePlaying = '';
    clearWordHighlights();
  }

  function clearWordHighlights() {
    document.querySelectorAll('[data-shw]').forEach(wEl => {
      wEl.classList.remove('is-now', 'is-past');
    });
  }

  function revokeAllRecs() {
    Object.values(ep.recsByLine).forEach(u => {
      try { URL.revokeObjectURL(u); } catch (e) {}
    });
    ep.recsByLine = {};
  }

  function stopRecorderStream() {
    if (recTimer) { clearInterval(recTimer); recTimer = null; }
    if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; }
    if (meterCtx) { try { meterCtx.close(); } catch (e) {} meterCtx = null; }
    if (mediaRec && mediaRec.state !== 'inactive') {
      try { mediaRec.stop(); } catch (e) {}
    }
    mediaRec = null;
    if (recStream) {
      try { recStream.getTracks().forEach(t => t.stop()); } catch (e) {}
      recStream = null;
    }
  }

  function stopAudio() {
    clearEchoTimers();
    stopComparePlayback();
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (audio) {
      try { audio.pause(); } catch (e) {}
      audio = null;
    }
    ep.isPlaying = false;
  }

  function stopAll() {
    detachKeys();
    stopAudio();
    stopRecorderStream();
    if (ep.recState === 'recording') ep.recState = 'idle';
    if (window.DLPhonetikModule && window.DLPhonetikModule.stopAudio) {
      window.DLPhonetikModule.stopAudio();
    }
  }

  function openLesson(id, api, initialTab) {
    stopAll();
    const L = allLessons().find(x => x.id === id);
    if (!L) return;
    revokeAllRecs();
    ep.activeId = id;
    ep.lessonTab = initialTab === 'studio' ? 'studio' : 'practice';
    ep.lineIdx = 0;
    ep.flow = (L.level === 'A1' || L.level === 'A2') ? 'pause' : 'flow';
    ep.loopLine = false;
    ep.rate = 1.0;
    ep.hideText = false;
    ep.myRole = 'B';
    ep.recState = 'idle';
    ep.recSec = 0;
    ep.recErr = '';
    if (window.DLTracking) {
      window.DLTracking.log({ area: 'sprechen', level: L.level, action: 'open', itemId: L.id, title: 'Shadowing · ' + L.title });
    }
    api.go('shadowing-lesson');
  }

  /* ── LIVE DOM SYNC (NO FULL RE-RENDER ON EVERY FRAME) ─────────────────── */
  function syncWordHighlights(curTime) {
    document.querySelectorAll('[data-shw]').forEach(wEl => {
      const ws = Number(wEl.dataset.ws);
      const we = Number(wEl.dataset.we);
      wEl.classList.toggle('is-now', curTime >= ws - 0.04 && curTime <= we + 0.06);
      wEl.classList.toggle('is-past', curTime > we + 0.06);
    });
  }

  function syncKaraokeDom(L, curTime) {
    const lines = L.lines || [];
    let activeLine = ep.lineIdx;
    for (let i = 0; i < lines.length; i++) {
      if (curTime >= lines[i].start - 0.08 && curTime <= lines[i].end + 0.12) {
        activeLine = i;
        break;
      }
    }
    ep.lineIdx = activeLine;

    document.querySelectorAll('[data-shline]').forEach(el => {
      const idx = Number(el.dataset.shline);
      const isCur = idx === activeLine;
      const isMyTurn = ep.flow === 'role' && L.kind === 'dialog' && lines[idx] && lines[idx].role === ep.myRole;
      el.classList.toggle('is-active', isCur);
      el.classList.toggle('is-my-turn', isCur && isMyTurn && ep.isPlaying);
    });

    syncWordHighlights(curTime);

    const tEl = document.getElementById('shTimeLabel');
    if (tEl && audio) tEl.textContent = fmtSec(curTime) + ' / ' + fmtSec(audio.duration || L.duration);
    const fillEl = document.getElementById('shProgressFill');
    if (fillEl && audio) {
      const pct = Math.min(100, Math.max(0, (curTime / Math.max(1, audio.duration || L.duration)) * 100));
      fillEl.style.width = pct.toFixed(1) + '%';
    }
  }

  function updateEchoBar(leftSec, totalSec) {
    const wrap = document.getElementById('shEchoBanner');
    const txt = document.getElementById('shEchoText');
    const bar = document.getElementById('shEchoFill');
    if (!wrap) return;
    if (leftSec <= 0 || totalSec <= 0) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    if (txt) txt.textContent = 'Jetzt laut nachsprechen … ' + leftSec.toFixed(1).replace('.', ',') + ' s';
    if (bar) bar.style.width = Math.max(0, Math.min(100, (leftSec / totalSec) * 100)).toFixed(1) + '%';
  }

  function startPlaybackFromLine(L, startLineIdx, api) {
    stopAudio();
    const lines = L.lines || [];
    if (!lines.length || typeof Audio === 'undefined') return;
    ep.lineIdx = Math.max(0, Math.min(startLineIdx, lines.length - 1));

    const a = new Audio(L.audio);
    audio = a;
    applyRate(a, ep.rate);
    ep.isPlaying = true;

    const btnPlay = document.getElementById('btnShPlay');
    if (btnPlay) btnPlay.textContent = '⏸ Pause';

    const seekAndPlay = () => {
      const ln = lines[ep.lineIdx];
      try { a.currentTime = Math.max(0, ln.start - 0.03); } catch (e) {}
      applyRate(a, ep.rate);
      if (ep.flow === 'role' && L.kind === 'dialog' && ln.role === ep.myRole) a.volume = 0.07;
      else a.volume = 1;
      a.play().catch(() => {
        ep.isPlaying = false;
        if (btnPlay) btnPlay.textContent = '▶ Abspielen';
      });
    };

    const tick = () => {
      if (!audio || audio !== a || !ep.isPlaying) return;
      const t = a.currentTime;
      const curLine = lines[ep.lineIdx];

      if (ep.flow === 'role' && L.kind === 'dialog') {
        const active = lines.find(x => t >= x.start - 0.1 && t <= x.end + 0.15);
        if (active) a.volume = active.role === ep.myRole ? 0.07 : 1;
      } else {
        a.volume = 1;
      }

      syncKaraokeDom(L, t);

      if (ep.loopLine && curLine && t >= curLine.end + 0.05) {
        a.currentTime = Math.max(0, curLine.start - 0.02);
      } else if (ep.flow === 'pause' && curLine && t >= curLine.end + 0.05) {
        a.pause();
        const lineDur = Math.max(1.5, (curLine.end - curLine.start) / ep.rate);
        const waitTotal = Math.min(9, Math.max(2.2, lineDur * 1.2));
        let remain = waitTotal;
        updateEchoBar(remain, waitTotal);
        clearEchoTimers();
        echoTick = setInterval(() => {
          remain = Math.max(0, remain - 0.1);
          updateEchoBar(remain, waitTotal);
        }, 100);
        echoTimer = setTimeout(() => {
          clearEchoTimers();
          updateEchoBar(0, 0);
          if (!ep.isPlaying || audio !== a) return;
          if (ep.lineIdx < lines.length - 1) {
            ep.lineIdx++;
            seekAndPlay();
            rafId = requestAnimationFrame(tick);
          } else {
            stopAudio();
            if (btnPlay) btnPlay.textContent = '▶ Abspielen';
            if (window.DLTracking) {
              window.DLTracking.log({ area: 'sprechen', level: L.level, action: 'finish', itemId: L.id, title: 'Shadowing · ' + L.title, score: lines.length, total: lines.length });
            }
          }
        }, Math.round(waitTotal * 1000));
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    a.addEventListener('ended', () => {
      if (ep.loopLine) {
        seekAndPlay();
        return;
      }
      stopAudio();
      if (btnPlay) btnPlay.textContent = '▶ Abspielen';
      if (window.DLTracking) {
        window.DLTracking.log({ area: 'sprechen', level: L.level, action: 'finish', itemId: L.id, title: 'Shadowing · ' + L.title, score: lines.length, total: lines.length });
      }
    });

    if (a.readyState >= 1) {
      seekAndPlay();
      rafId = requestAnimationFrame(tick);
    } else {
      a.addEventListener('loadedmetadata', () => {
        if (audio !== a || !ep.isPlaying) return;
        seekAndPlay();
        rafId = requestAnimationFrame(tick);
      }, { once: true });
    }
  }

  /* ── TAB 2 STUDIO: SPEECHLING RECORDER + KARAOKE MODEL -> ICH ─────────── */
  async function startRecording(api) {
    stopComparePlayback();
    ep.recErr = '';
    const targetIdx = ep.lineIdx;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      ep.recErr = 'Aufnahme wird in diesem Browser leider nicht unterstützt. Bitte Chrome, Edge oder Safari nutzen.';
      api.render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      recStream = stream;
      recChunks = [];
      let mime = '';
      if (MediaRecorder.isTypeSupported) {
        if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) mime = 'audio/webm;codecs=opus';
        else if (MediaRecorder.isTypeSupported('audio/mp4')) mime = 'audio/mp4';
      }
      const mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      mediaRec = mr;
      mr.ondataavailable = e => { if (e.data && e.data.size > 0) recChunks.push(e.data); };
      mr.onstop = () => {
        if (recChunks.length) {
          if (ep.recsByLine[targetIdx]) {
            try { URL.revokeObjectURL(ep.recsByLine[targetIdx]); } catch (e) {}
          }
          const blob = new Blob(recChunks, { type: mime || 'audio/webm' });
          ep.recsByLine[targetIdx] = URL.createObjectURL(blob);
        }
        ep.recState = 'idle';
        stopRecorderStream();
        api.render();
      };
      mr.start();
      ep.recState = 'recording';
      ep.recSec = 0;
      api.render();

      recTimer = setInterval(() => {
        ep.recSec++;
        const el = document.getElementById('shRecTimer');
        if (el) el.textContent = fmtSec(ep.recSec);
        if (ep.recSec >= 60) stopRecordingNow();
      }, 1000);

      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        meterCtx = new AC();
        const src = meterCtx.createMediaStreamSource(stream);
        const an = meterCtx.createAnalyser();
        an.fftSize = 64;
        src.connect(an);
        const data = new Uint8Array(an.frequencyBinCount);
        const drawMeter = () => {
          if (ep.recState !== 'recording') return;
          an.getByteFrequencyData(data);
          document.querySelectorAll('#shMeter i').forEach((b, i) => {
            const v = data[(i * 2) % data.length] || 0;
            b.style.height = Math.max(4, Math.round((v / 255) * 26)) + 'px';
          });
          meterRaf = requestAnimationFrame(drawMeter);
        };
        meterRaf = requestAnimationFrame(drawMeter);
      }
    } catch (err) {
      ep.recErr = 'Mikrofon-Zugriff wurde blockiert oder nicht gefunden. Bitte erlaube das Mikrofon im Browser.';
      ep.recState = 'idle';
      stopRecorderStream();
      api.render();
    }
  }

  function stopRecordingNow() {
    if (mediaRec && mediaRec.state === 'recording') {
      try { mediaRec.stop(); } catch (e) {}
    } else {
      ep.recState = 'idle';
      stopRecorderStream();
    }
  }

  function playModelLineSlice(L, idx, onDone) {
    stopComparePlayback();
    const ln = L.lines[Math.max(0, Math.min(idx, L.lines.length - 1))];
    if (!ln || typeof Audio === 'undefined') { if (onDone) onDone(); return; }
    const a = new Audio(L.audio);
    playbackAudio = a;
    ep.comparePlaying = 'model';
    applyRate(a, ep.rate);

    const tickSlice = () => {
      if (playbackAudio !== a) return;
      syncWordHighlights(a.currentTime);
      if (a.currentTime >= ln.end + 0.04 || a.paused || a.ended) {
        a.pause();
        if (playbackAudio === a) playbackAudio = null;
        playbackRaf = null;
        ep.comparePlaying = '';
        clearWordHighlights();
        if (onDone) onDone();
        return;
      }
      playbackRaf = requestAnimationFrame(tickSlice);
    };

    const startSlice = () => {
      try { a.currentTime = Math.max(0, ln.start - 0.02); } catch (e) {}
      a.play().then(() => {
        playbackRaf = requestAnimationFrame(tickSlice);
      }).catch(() => {
        if (playbackAudio === a) playbackAudio = null;
        ep.comparePlaying = '';
        if (onDone) onDone();
      });
    };

    if (a.readyState >= 1) startSlice();
    else a.addEventListener('loadedmetadata', startSlice, { once: true });
  }

  function playMyRecording(idx, onDone) {
    stopComparePlayback();
    const url = ep.recsByLine[idx];
    if (!url || typeof Audio === 'undefined') { if (onDone) onDone(); return; }
    const a = new Audio(url);
    playbackAudio = a;
    ep.comparePlaying = 'mine';
    a.addEventListener('ended', () => {
      if (playbackAudio === a) playbackAudio = null;
      ep.comparePlaying = '';
      if (onDone) onDone();
    }, { once: true });
    a.play().catch(() => {
      if (playbackAudio === a) playbackAudio = null;
      ep.comparePlaying = '';
      if (onDone) onDone();
    });
  }

  function canSeeC1() {
    return !!(window.DLTracking && window.DLTracking.canAccessC1 && window.DLTracking.canAccessC1());
  }

  /* ── RENDER 1: SHADOWING / AUFNEHMEN BRANCH LIST ──────────────────────── */
  function renderList(headHtml, api, onHeaderBound, opts) {
    stopAll();
    const { esc, app } = api;
    const isStudioMode = !!(opts && opts.mode === 'studio');
    const showC1 = canSeeC1();
    const lessons = showC1 ? allLessons() : allLessons().filter(l => l.level !== 'C1');
    const levels = showC1 ? ['Alle', 'A1', 'A2', 'B1', 'B2', 'C1'] : ['Alle', 'A1', 'A2', 'B1', 'B2'];
    if (!levels.includes(ep.shLevel)) ep.shLevel = 'Alle';
    const shown = ep.shLevel === 'Alle' ? lessons : lessons.filter(l => l.level === ep.shLevel);

    const introBox = isStudioMode
      ? '<div class="context-box" style="margin-bottom:16px">' +
          '<div class="context-who">Allein üben ohne Hemmungen · Modell → Ich</div>' +
          '<div>Wähle eine Lektion aus und starte direkt im <strong>Aufnahmestudio</strong>: Zuerst den Satz im Original anhören, dann selbst ins Mikrofon sprechen und beide Aufnahmen sofort nacheinander vergleichen.</div>' +
        '</div>'
      : '';

    app.innerHTML = (headHtml || '') +
      introBox +
      '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px">' +
        '<div class="pill-bar">' +
          levels.map(lv => '<button type="button" class="' + (ep.shLevel === lv ? 'is-active' : '') + (lv === 'C1' ? ' is-c1-private' : '') + '" data-shlv="' + lv + '">' + lv + (lv === 'C1' ? ' 🔒' : '') + '</button>').join('') +
        '</div>' +
        '<span class="badge tabular-nums">' + shown.length + (isStudioMode ? ' Aufnahme-Lektionen' : ' Studio-Lektionen') + '</span>' +
      '</div>' +
      '<div class="card-grid is-2col">' +
        shown.map(L =>
          '<button type="button" class="level-card ' + levelCls(L.level) + (L.level === 'C1' ? ' is-c1-private' : '') + '" data-shopen="' + L.id + '">' +
            '<div class="level-card-band">' +
              '<div class="level-card-band-left"><span class="level-chip">' + esc(L.level) + '</span><span class="level-card-heading">' + esc(L.title) + '</span></div>' +
              (L.level === 'C1' ? '<span class="c1-priv-tag">🔒 Privat</span>' : levelBarsHtml(L.level)) +
            '</div>' +
            '<div class="level-card-body">' +
              '<div class="level-card-sub">' + esc(L.focus) + '</div>' +
              '<div class="level-card-foot">' +
                '<span class="badge">' + (L.kind === 'dialog' ? 'Dialog · Rollenspiel' : 'Monolog / Vortrag') + ' · ' + L.lines.length + ' Sätze · ~' + L.duration + 's</span>' +
                '<span>' + (isStudioMode ? 'Aufnehmen →' : 'Starten →') + '</span>' +
              '</div>' +
            '</div>' +
          '</button>'
        ).join('') +
      '</div>';

    if (typeof onHeaderBound === 'function') onHeaderBound();
    app.querySelectorAll('[data-shlv]').forEach(b => {
      b.onclick = () => {
        ep.shLevel = b.dataset.shlv;
        renderList(headHtml, api, onHeaderBound, opts);
      };
    });
    app.querySelectorAll('[data-shopen]').forEach(b => {
      b.onclick = () => openLesson(b.dataset.shopen, api, isStudioMode ? 'studio' : 'practice');
    });
  }

  /* ── RENDER 2: ERGONOMIC TWO-TAB SHADOWING STUDIO ─────────────────────── */
  function renderLesson(api) {
    detachKeys();
    const { esc, app } = api;
    const L = allLessons().find(x => x.id === ep.activeId);
    if (!L) { api.go('sprechen'); return; }
    const isDialog = L.kind === 'dialog';
    if (ep.flow === 'role' && !isDialog) ep.flow = 'flow';
    const isPractice = ep.lessonTab === 'practice';
    const recCount = Object.keys(ep.recsByLine).length;

    const headHtml =
      '<div class="page-head ' + levelCls(L.level) + '">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Sprechen · Shadowing · ' + esc(L.level) + ' · ' + esc(L.topic) + '</span>' +
          '<h1 class="page-title">' + esc(L.title) + '</h1>' +
        '</div>' +
        '<span class="badge">' + (isDialog ? 'Dialog' : 'Monolog') + ' · ' + L.lines.length + ' Sätze · ~' + L.duration + 's</span>' +
      '</div>' +

      '<div class="mode-tabs sh-main-tabs" role="tablist" aria-label="Trainingsbereich wählen">' +
        '<button type="button" role="tab" class="mode-tab' + (isPractice ? ' is-active' : '') + '" data-shltab="practice">1 · Mitsprechen</button>' +
        '<button type="button" role="tab" class="mode-tab' + (!isPractice ? ' is-active' : '') + '" data-shltab="studio">2 · Aufnehmen &amp; Vergleichen' + (recCount ? ' (' + recCount + '/' + L.lines.length + ')' : '') + '</button>' +
      '</div>';

    const textToggleBtn =
      '<button type="button" class="sh-eye-btn' + (ep.hideText ? ' is-hidden' : '') + '" id="btnShToggleText">' +
        (ep.hideText ? EYE_OPEN_SVG + '<span>Text einblenden</span>' : EYE_OFF_SVG + '<span>Text ausblenden</span>') +
      '</button>';

    if (isPractice) {
      /* ── TAB 1: 1 · MITSPRECHEN (SLIM 1-ROW PLAYER + TEXT CARD) ───────── */
      const flowOpts = [
        { id: 'pause', label: 'Mit Pause' },
        { id: 'flow', label: 'Ohne Pause' }
      ];
      if (isDialog) flowOpts.push({ id: 'role', label: 'Rollenspiel' });

      const flowExplain = {
        pause: 'Hör erst den Satz und sprich ihn in der automatischen Pause laut nach.',
        flow: 'Sprich gleichzeitig mit der Stimme mit — ideal für Rhythmus und Tempo.',
        role: 'Deine gewählte Rolle wird leise geschaltet — sprich genau im Dialog-Takt.'
      }[ep.flow] || '';

      const rateLabel = String(ep.rate).replace('.', ',') + '×';

      app.innerHTML = headHtml +
        '<section class="sh-bar" aria-label="Audio-Steuerung">' +
          '<div class="sh-bar-main">' +
            '<div class="sh-bar-transport">' +
              '<button type="button" class="btn btn-primary btn-sm" id="btnShPlay">' + (ep.isPlaying ? '⏸ Pause' : '▶ Abspielen') + '</button>' +
              '<button type="button" class="btn btn-sm" id="btnShPrev" title="Vorheriger Satz" aria-label="Vorheriger Satz">⏮</button>' +
              '<button type="button" class="btn btn-sm" id="btnShNext" title="Nächster Satz" aria-label="Nächster Satz">⏭</button>' +
              '<span class="sh-time tabular-nums" id="shTimeLabel">0:00 / ' + fmtSec(L.duration) + '</span>' +
            '</div>' +

            '<div class="sh-bar-right">' +
              '<div class="pill-bar" role="group" aria-label="Sprech-Rhythmus">' +
                flowOpts.map(f => '<button type="button" class="' + (ep.flow === f.id ? 'is-active' : '') + '" data-shflow="' + f.id + '">' + f.label + '</button>').join('') +
              '</div>' +
              '<select class="sh-rate-sel" id="selShRate" aria-label="Sprechtempo">' +
                [0.8, 0.9, 1.0, 1.1].map(r =>
                  '<option value="' + r + '"' + (Math.abs(ep.rate - r) < 0.01 ? ' selected' : '') + '>Tempo ' + String(r).replace('.', ',') + '×</option>'
                ).join('') +
              '</select>' +
            '</div>' +
          '</div>' +

          (ep.flow === 'role' && isDialog
            ? '<div class="sh-role-bar">' +
                '<span>Ich spreche:</span>' +
                '<div class="pill-bar">' +
                  '<button type="button" class="' + (ep.myRole === 'A' ? 'is-active' : '') + '" data-shrole="A">A · ' + esc(L.roles[0] || 'Rolle A') + '</button>' +
                  '<button type="button" class="' + (ep.myRole === 'B' ? 'is-active' : '') + '" data-shrole="B">B · ' + esc(L.roles[1] || 'Rolle B') + '</button>' +
                '</div>' +
              '</div>'
            : '') +

          '<div class="sh-bar-foot">' +
            '<span class="sh-flow-hint">' + esc(flowExplain) + (ep.loopLine ? ' <strong>(Satz-Wiederholung aktiv)</strong>' : '') + '</span>' +
          '</div>' +

          '<div class="sh-progress"><div class="sh-progress-fill" id="shProgressFill"></div></div>' +
          '<div class="sh-echo-banner" id="shEchoBanner" hidden>' +
            '<div id="shEchoText">Jetzt laut nachsprechen …</div>' +
            '<div class="sh-echo-track"><div class="sh-echo-fill" id="shEchoFill"></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="work-card">' +
          '<div class="sh-text-head">' +
            '<div>' +
              '<span class="sh-text-eyebrow">TEXT · ' + L.lines.length + ' SÄTZE</span>' +
              '<span class="sh-text-sub">Klicke auf einen Satz, um direkt dort zu starten</span>' +
            '</div>' +
            textToggleBtn +
          '</div>' +

          '<div class="sh-focus-note"><strong>Fokus:</strong> ' + esc(L.focus) + '</div>' +

          '<div class="sh-transcript' + (ep.hideText ? ' is-blind' : '') + '">' +
            L.lines.map((ln, idx) => {
              const isActive = idx === ep.lineIdx;
              const isMine = ep.flow === 'role' && isDialog && ln.role === ep.myRole;
              return '<div class="sh-line' + (isActive ? ' is-active' : '') + (isMine ? ' is-role-mine' : '') + '" data-shline="' + idx + '">' +
                '<div class="sh-line-head">' +
                  '<span class="sh-spk">' + (idx + 1) + '. ' + esc(ln.speaker) + (isMine ? ' · Du sprichst' : '') + '</span>' +
                  '<div class="sh-line-meta">' +
                    '<button type="button" class="sh-line-loop' + (isActive && ep.loopLine ? ' is-on' : '') + '" data-shloop="' + idx + '" title="Diesen Satz endlos wiederholen">↺ Endlos</button>' +
                    '<span class="sh-line-time tabular-nums">' + fmtSec(ln.start) + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="sh-line-text">' + renderKaraokeLine(ln, esc) + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</section>';

      // Bind Tab 1 controls
      app.querySelectorAll('[data-shflow]').forEach(b => {
        b.onclick = () => { stopAudio(); ep.flow = b.dataset.shflow; api.render(); };
      });
      app.querySelectorAll('[data-shrole]').forEach(b => {
        b.onclick = () => { ep.myRole = b.dataset.shrole; api.render(); };
      });
      const selRate = document.getElementById('selShRate');
      if (selRate) {
        selRate.onchange = () => {
          ep.rate = Number(selRate.value) || 1;
          if (audio) applyRate(audio, ep.rate);
        };
      }
      document.getElementById('btnShPlay').onclick = () => {
        if (ep.isPlaying) {
          stopAudio();
          document.getElementById('btnShPlay').textContent = '▶ Abspielen';
        } else {
          startPlaybackFromLine(L, ep.lineIdx, api);
        }
      };
      document.getElementById('btnShPrev').onclick = () => {
        const nextIdx = Math.max(0, ep.lineIdx - 1);
        if (ep.isPlaying) startPlaybackFromLine(L, nextIdx, api);
        else { ep.lineIdx = nextIdx; api.render(); }
      };
      document.getElementById('btnShNext').onclick = () => {
        const nextIdx = Math.min(L.lines.length - 1, ep.lineIdx + 1);
        if (ep.isPlaying) startPlaybackFromLine(L, nextIdx, api);
        else { ep.lineIdx = nextIdx; api.render(); }
      };
      app.querySelectorAll('[data-shloop]').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const idx = Number(btn.dataset.shloop);
          if (ep.lineIdx === idx && ep.loopLine) {
            ep.loopLine = false;
            api.render();
          } else {
            ep.lineIdx = idx;
            ep.loopLine = true;
            api.render();
            startPlaybackFromLine(L, idx, api);
          }
        };
      });
      app.querySelectorAll('[data-shline]').forEach(el => {
        el.onclick = () => {
          const idx = Number(el.dataset.shline);
          if (idx !== ep.lineIdx) ep.loopLine = false;
          startPlaybackFromLine(L, idx, api);
        };
      });
    } else {
      /* ── TAB 2: 2 · AUFNEHMEN & VERGLEICHEN (SPEECHLING 1-SENTENCE STUDIO) ─ */
      const ln = L.lines[Math.max(0, Math.min(ep.lineIdx, L.lines.length - 1))];
      const hasRec = Boolean(ep.recsByLine[ep.lineIdx]);
      const meterBars = Array.from({ length: 14 }, () => '<i></i>').join('');

      app.innerHTML = headHtml +
        '<section class="work-card sh-studio-card">' +
          '<div class="sh-studio-head">' +
            '<div class="sh-studio-nav">' +
              '<button type="button" class="btn btn-sm" id="btnStPrev"' + (ep.lineIdx <= 0 ? ' disabled' : '') + '>← Zurück</button>' +
              '<span class="sh-studio-pos tabular-nums">Satz <strong>' + (ep.lineIdx + 1) + '</strong> / ' + L.lines.length + ' · ' + esc(ln.speaker) + '</span>' +
              '<button type="button" class="btn btn-sm" id="btnStNext"' + (ep.lineIdx >= L.lines.length - 1 ? ' disabled' : '') + '>Weiter →</button>' +
            '</div>' +
            textToggleBtn +
          '</div>' +

          '<div class="sh-dots" role="navigation" aria-label="Satz auswählen">' +
            L.lines.map((_, idx) => {
              const cur = idx === ep.lineIdx;
              const done = Boolean(ep.recsByLine[idx]);
              return '<button type="button" class="sh-dot' + (cur ? ' is-active' : '') + (done ? ' is-rec' : '') + '" data-stjump="' + idx + '">' +
                (idx + 1) + (done ? ' ✓' : '') +
              '</button>';
            }).join('') +
          '</div>' +

          '<div class="sh-stage' + (ep.hideText ? ' is-blind' : '') + '">' +
            '<div class="sh-stage-spk">' + esc(ln.speaker) + '</div>' +
            '<div class="sh-stage-text">' + renderKaraokeLine(ln, esc) + '</div>' +
          '</div>' +

          '<div class="sh-studio-deck">' +
            '<div class="sh-step-col">' +
              '<span class="sh-step-tag">1 · Anhören</span>' +
              '<div class="sh-step-btns">' +
                '<button type="button" class="btn btn-soft" id="btnCmpModel">▶ Original hören</button>' +
                '<select class="sh-rate-sel" id="selStRate" aria-label="Tempo">' +
                  [0.8, 0.9, 1.0, 1.1].map(r =>
                    '<option value="' + r + '"' + (Math.abs(ep.rate - r) < 0.01 ? ' selected' : '') + '>' + String(r).replace('.', ',') + '×</option>'
                  ).join('') +
                '</select>' +
              '</div>' +
            '</div>' +

            '<div class="sh-step-col is-center">' +
              '<span class="sh-step-tag">2 · Selbst sprechen</span>' +
              (ep.recState === 'recording'
                ? '<div class="sh-step-btns">' +
                    '<button type="button" class="btn btn-primary is-rec-live" id="btnRecStop">■ Stopp · <span id="shRecTimer" class="tabular-nums">' + fmtSec(ep.recSec) + '</span></button>' +
                    '<div class="sh-meter" id="shMeter" aria-hidden="true">' + meterBars + '</div>' +
                  '</div>'
                : '<button type="button" class="btn btn-primary" id="btnRecStart">' + (hasRec ? '🎙 Neu aufnehmen' : '🎙 Aufnehmen') + '</button>') +
            '</div>' +

            '<div class="sh-step-col">' +
              '<span class="sh-step-tag">3 · Vergleichen</span>' +
              (hasRec && ep.recState !== 'recording'
                ? '<div class="sh-step-btns">' +
                    '<button type="button" class="btn btn-primary" id="btnCmpBoth">▶ Modell → Ich</button>' +
                    '<button type="button" class="btn btn-soft btn-sm" id="btnCmpMine">▶ Nur ich</button>' +
                  '</div>'
                : '<span class="sh-step-wait">Nimm zuerst diesen Satz auf.</span>') +
            '</div>' +
          '</div>' +

          (ep.recErr ? '<div class="audio-err" style="margin-top:12px">' + esc(ep.recErr) + '</div>' : '') +

          '<div class="sh-studio-foot">' +
            '<span>Tastatur: <kbd>Leertaste</kbd> Original · <kbd>R</kbd> Aufnehmen · <kbd>V</kbd> Vergleichen · <kbd>←</kbd>/<kbd>→</kbd> Satz</span>' +
            '<span>100 % privat im Browser · mit Kopfhörern am klarsten</span>' +
          '</div>' +
        '</section>';

      // Bind Tab 2 Speechling Studio controls
      const jumpTo = idx => {
        stopAudio();
        stopRecordingNow();
        ep.lineIdx = Math.max(0, Math.min(L.lines.length - 1, idx));
        api.render();
      };
      const bPrev = document.getElementById('btnStPrev');
      if (bPrev) bPrev.onclick = () => jumpTo(ep.lineIdx - 1);
      const bNext = document.getElementById('btnStNext');
      if (bNext) bNext.onclick = () => jumpTo(ep.lineIdx + 1);
      app.querySelectorAll('[data-stjump]').forEach(b => {
        b.onclick = () => jumpTo(Number(b.dataset.stjump));
      });
      const selStRate = document.getElementById('selStRate');
      if (selStRate) {
        selStRate.onchange = () => { ep.rate = Number(selStRate.value) || 1; };
      }
      const rs = document.getElementById('btnRecStart');
      if (rs) rs.onclick = () => { stopAudio(); startRecording(api); };
      const rstop = document.getElementById('btnRecStop');
      if (rstop) rstop.onclick = () => stopRecordingNow();
      const cm = document.getElementById('btnCmpModel');
      if (cm) cm.onclick = () => { stopAudio(); playModelLineSlice(L, ep.lineIdx); };
      const ci = document.getElementById('btnCmpMine');
      if (ci) ci.onclick = () => { stopAudio(); playMyRecording(ep.lineIdx); };
      const cb = document.getElementById('btnCmpBoth');
      if (cb) cb.onclick = () => {
        stopAudio();
        playModelLineSlice(L, ep.lineIdx, () => {
          compareTimer = setTimeout(() => { playMyRecording(ep.lineIdx); }, 420);
        });
      };

      // Ergonomic keyboard shortcuts (Speechling / EchoTalk pattern)
      keyHandler = e => {
        const tag = (e.target && e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        const modal = document.getElementById('tutorialModal');
        if (modal && !modal.hidden) return;
        if (e.code === 'Space') {
          e.preventDefault();
          stopAudio();
          playModelLineSlice(L, ep.lineIdx);
        } else if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          if (ep.recState === 'recording') stopRecordingNow();
          else { stopAudio(); startRecording(api); }
        } else if ((e.key === 'v' || e.key === 'V') && ep.recsByLine[ep.lineIdx] && ep.recState !== 'recording') {
          e.preventDefault();
          stopAudio();
          playModelLineSlice(L, ep.lineIdx, () => {
            compareTimer = setTimeout(() => { playMyRecording(ep.lineIdx); }, 420);
          });
        } else if (e.key === 'ArrowLeft' && ep.lineIdx > 0) {
          e.preventDefault();
          jumpTo(ep.lineIdx - 1);
        } else if (e.key === 'ArrowRight' && ep.lineIdx < L.lines.length - 1) {
          e.preventDefault();
          jumpTo(ep.lineIdx + 1);
        }
      };
      window.addEventListener('keydown', keyHandler);
    }

    // Bind shared Top Workspace Tabs & Text Visibility Toggle
    app.querySelectorAll('[data-shltab]').forEach(b => {
      b.onclick = () => {
        if (ep.lessonTab === b.dataset.shltab) return;
        stopAudio();
        stopRecordingNow();
        ep.lessonTab = b.dataset.shltab;
        api.render();
      };
    });
    const bEye = document.getElementById('btnShToggleText');
    if (bEye) bEye.onclick = () => { ep.hideText = !ep.hideText; api.render(); };
  }

  return {
    stopAll,
    detachKeys,

    resetFilter() {
      stopAll();
      ep.shLevel = 'Alle';
    },

    resetStart() {
      stopAll();
      ep.shLevel = 'Alle';
    },

    setLevel(lv) {
      ep.shLevel = lv || 'Alle';
    },

    lessonCount() {
      return allLessons().length;
    },

    count() {
      return allLessons().length;
    },

    getCrumb(view) {
      if (view === 'shadowing-lesson') {
        const L = allLessons().find(x => x.id === ep.activeId);
        return 'Sprechen / Shadowing / ' + (L ? L.title : '');
      }
      return 'Sprechen / Shadowing';
    },

    search(q, api) {
      const hits = [];
      const list = canSeeC1() ? allLessons() : allLessons().filter(l => l.level !== 'C1');
      for (const L of list) {
        if ((L.title + ' ' + L.topic + ' ' + L.level + ' shadowing sprechen').toLowerCase().includes(q)) {
          hits.push({
            kind: 'Shadowing',
            level: L.level,
            title: L.title,
            sub: (L.kind === 'dialog' ? 'Dialog · Rollenspiel' : 'Monolog') + ' · ' + L.lines.length + ' Sätze',
            action: () => openLesson(L.id, api)
          });
        }
      }
      return hits;
    },

    renderList,

    render(view, api) {
      if (view === 'sprechen') {
        if (window.DLSprechenModule) return window.DLSprechenModule.render('sprechen', api);
        return renderList('', api);
      }
      if (view === 'shadowing-lesson') return renderLesson(api);
    }
  };
})();
