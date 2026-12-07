/* ==========================================================================
   Deutsch-Lernen Studio v2 — An · Deine Lernassistentin
   - True Azure Frosted Glass UI + fly-back-to-corner close animation
   - 6 emotional expressions (neutral, surprised, happy, sad, thinking, thumbsup)
   - Onboarding asks user's preferred name + level + goal + focus skill
   - Bilingual DE / Vietnamese search directly inside An
   - Clear "Vietnamesisch einblenden / ausblenden" toggle (hidden by default)
   - German TTS voice pill with animated waveform
   ========================================================================== */
window.DLAssistant = (function () {
  'use strict';

  const VN_PREF_KEY = 'dl_coach_vn_v1';
  const DISMISS_ONBOARD_KEY = 'dl_coach_onboard_later_v1';
  const MOODS = {
    neutral: 'assets/brand/coach-an.jpg',
    surprised: 'assets/brand/coach-an-surprised.jpg',
    happy: 'assets/brand/coach-an-happy.jpg',
    sad: 'assets/brand/coach-an-sad.jpg',
    thinking: 'assets/brand/coach-an-thinking.jpg',
    thumbsup: 'assets/brand/coach-an-thumbsup.jpg'
  };

  const AREA_META = {
    hub: { de: 'Startseite', vi: 'Trang chủ', viTip: 'Chọn 1–2 kỹ năng để luyện 15–20 phút mỗi ngày thay vì làm dàn trải quá nhiều.' },
    grammatik: { de: 'Grammatik', vi: 'Ngữ pháp', viTip: 'Đi theo đúng 4 bước: 1. Xem hình minh họa (Verstehen) → 2. Làm bài tập ngắn → 3. Thực hành tình huống → 4. Làm Schnelltest không gợi ý.' },
    wortschatz: { de: 'Wortschatz', vi: 'Từ vựng', viTip: 'Luôn học danh từ kèm mạo từ (der/die/das), nghe phát âm và thử đoán nghĩa trước khi bấm hiện tiếng Việt. Đánh dấu ☆ cho từ khó để xem lại sau.' },
    lesen: { de: 'Lesen', vi: 'Đọc hiểu', viTip: 'Đọc lướt toàn bài để nắm ý chính trước, sau đó mới đọc câu hỏi bên phải và tìm đúng đoạn chứa thông tin bên trái.' },
    hoeren: { de: 'Hören', vi: 'Nghe hiểu', viTip: 'Đọc trước câu hỏi rồi mới bấm nghe. Bước 1 nghe ý chính, bước 2 nghe chi tiết (có thể dùng -5s hoặc tốc độ 0,9×), chỉ mở lời thoại ở bước cuối.' },
    diktat: { de: 'Diktat', vi: 'Nghe chép chính tả', viTip: 'Nghe trọn đoạn trước, sau đó nghe từng câu và chép lại; chú ý chữ viết hoa danh từ, dấu umlaut (ä/ö/ü) và ß.' },
    schreiben: { de: 'Schreiben', vi: 'Luyện viết', viTip: 'Đọc kỹ tất cả Leitpunkte của đề, giữ đúng ngôi xưng hô (du / Sie) và luyện từng câu trước khi đối chiếu với bài mẫu.' },
    sprechen: { de: 'Sprechen', vi: 'Luyện nói', viTip: 'Nghe câu mẫu rồi đọc to theo ngay lập tức (Shadowing), tập trung vào nhịp điệu và trọng âm câu thay vì chỉ đọc thầm.' },
    phonetik: { de: 'Phonetik', vi: 'Phát âm', viTip: 'Luyện từng cặp âm dễ nhầm (như ch/sch, ü/u, ö/o), nghe kỹ âm mẫu và tự ghi âm so sánh.' },
    shadowing: { de: 'Shadowing', vi: 'Nói đuổi theo mẫu', viTip: 'Bật 0,85× nếu câu dài, nói đuổi theo giọng mẫu từng cụm từ để cải thiện ngữ điệu tự nhiên.' },
    spiele: { de: 'Spiele', vi: 'Trò chơi từ vựng', viTip: 'Dùng trò chơi để ôn phản xạ nhanh từ vựng sau khi đã học xong phần bài chính.' },
    raetsel: { de: 'Rätsel', vi: 'Đố vui & Ô chữ', viTip: 'Đoán từ dựa trên gợi ý tiếng Đức trước khi xem đáp án để rèn tư duy trực tiếp bằng tiếng Đức.' },
    results: { de: 'Meine Ergebnisse', vi: 'Kết quả học tập', viTip: 'Xem biểu đồ tiến độ theo từng kỹ năng và chuyển sang tab „Gespeichert“ để ôn lại những câu từng làm sai.' },
    merkbox: { de: 'Gespeichert', vi: 'Đã lưu để xem lại', viTip: 'Tất cả từ bạn đánh dấu ☆ và câu làm sai được gom tại đây. Chuyển sang „Lernkarten“ để tự kiểm tra trí nhớ.' }
  };

  const GOAL_LABELS = {
    exam: { de: 'Prüfung (Goethe / telc / ÖSD)', vi: 'Luyện thi chứng chỉ (Goethe / telc / ÖSD)' },
    work: { de: 'Alltag & Beruf', vi: 'Giao tiếp hằng ngày & Công việc' },
    basics: { de: 'Grundlagen festigen', vi: 'Củng cố nền tảng vững chắc' }
  };

  const SKILL_OPTIONS = [
    { id: 'grammatik', de: 'Grammatik', vi: 'Ngữ pháp' },
    { id: 'wortschatz', de: 'Wortschatz', vi: 'Từ vựng' },
    { id: 'hoeren', de: 'Hören', vi: 'Nghe hiểu' },
    { id: 'lesen', de: 'Lesen', vi: 'Đọc hiểu' },
    { id: 'schreiben', de: 'Schreiben', vi: 'Luyện viết' },
    { id: 'sprechen', de: 'Sprechen', vi: 'Luyện nói' }
  ];

  // Vietnamese (with or without diacritics) -> German search expansion & direct shortcuts
  const VI_TO_DE_MAP = [
    ['ngu phap', ['grammatik'], 'grammatik', 'Grammatik · Regeln & Übungen'],
    ['tu vung', ['wortschatz'], 'wortschatz', 'Wortschatz · Themen & Übungen'],
    ['nghe hieu', ['hören'], 'hoeren', 'Hören · Training & Prüfungen'],
    ['nghe', ['hören'], 'hoeren', 'Hören · Training & Prüfungen'],
    ['doc hieu', ['lesen'], 'lesen', 'Lesen · Texte & Prüfung'],
    ['doc', ['lesen'], 'lesen', 'Lesen · Texte & Prüfung'],
    ['viet', ['schreiben'], 'schreiben', 'Schreiben · Prüfung & Werkstatt'],
    ['noi', ['sprechen', 'shadowing'], 'sprechen', 'Sprechen · Phonetik & Shadowing'],
    ['phat am', ['phonetik'], 'sprechen', 'Sprechen · Phonetik'],
    ['chinh ta', ['diktat'], 'hoeren', 'Hören · Diktat'],
    ['tro choi', ['spiele'], 'spiele', 'Spiele · Lernspiele'],
    ['do vui', ['rätsel'], 'raetsel', 'Rätsel & Denkspiele'],
    ['o chu', ['rätsel', 'kreuzwort'], 'raetsel', 'Rätsel & Kreuzwort'],
    ['qua khu', ['perfekt', 'präteritum'], null, null],
    ['hien tai', ['präsens'], null, null],
    ['tuong lai', ['futur'], null, null],
    ['bi dong', ['passiv'], null, null],
    ['gioi tu', ['präposition'], null, null],
    ['mao tu', ['artikel', 'nominativ', 'akkusativ'], null, null],
    ['cach 3', ['dativ'], null, null],
    ['cach 4', ['akkusativ'], null, null],
    ['cach 2', ['genitiv'], null, null],
    ['menh de', ['nebensatz', 'relativsatz', 'konnektor'], null, null],
    ['dong tu khuyet thieu', ['modalverb'], null, null],
    ['dong tu tach', ['trennbar', 'präfix'], null, null],
    ['dong tu', ['verb', 'konjugation'], null, null],
    ['tinh tu', ['adjektiv'], null, null],
    ['so sanh', ['komparativ', 'superlativ'], null, null],
    ['gia dinh', ['konjunktiv', 'familie'], null, null],
    ['thoi gian', ['zeit', 'uhrzeit'], null, null],
    ['du lich', ['reise', 'urlaub'], null, null],
    ['suc khoe', ['gesundheit', 'arzt'], null, null],
    ['cong viec', ['arbeit', 'beruf'], null, null],
    ['nha o', ['wohnung', 'wohnen'], null, null],
    ['thi thu', ['prüfung', 'modelltest', 'goethe', 'telc'], null, null],
    ['ket qua', ['ergebnisse'], 'results', 'Meine Ergebnisse'],
    ['da luu', ['gespeichert'], 'merkbox', 'Gespeichert zum Wiederholen']
  ];

  let apiRef = null;
  let customAvatarHtml = '';
  let fabMood = 'neutral';
  let moodResetTimer = null;
  let currentView = 'hub';
  let lastNudgedKey = '';
  let nudgeTimer = null;
  let panelOpen = false;
  let isClosing = false;
  let activeTab = 'plan'; // 'plan' | 'tip' | 'onboard'
  let showVi = false;
  let onboardStep = 0; // 0: name+level, 1: goal, 2: skill, 3: summary/login
  let draftProfile = { name: '', level: 'A2', goal: 'basics', skill: 'grammatik' };
  let searchQuery = '';
  let cachedRows = [];
  let rowsLoaded = false;
  let isSpeaking = false;

  const WAVE_SVG =
    '<span class="coach-wave" aria-hidden="true">' +
      '<i></i><i></i><i></i><i></i><i></i><i></i><i></i>' +
    '</span>';

  try {
    showVi = localStorage.getItem(VN_PREF_KEY) === '1';
  } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function stripVi(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function viLine(text) {
    if (!showVi || !text) return '';
    return '<span class="coach-vi">' + esc(text) + '</span>';
  }

  function renderAvatar(mood) {
    if (customAvatarHtml) return customAvatarHtml;
    const src = MOODS[mood] || MOODS.neutral;
    return '<img src="' + src + '" alt="An · Deine Lernassistentin" class="coach-av-img">';
  }

  function setMood(mood, temporaryMs) {
    fabMood = MOODS[mood] ? mood : 'neutral';
    const ico = document.getElementById('coachFabIco');
    if (ico) ico.innerHTML = renderAvatar(fabMood);
    clearTimeout(moodResetTimer);
    if (temporaryMs && fabMood !== 'neutral') {
      moodResetTimer = setTimeout(() => {
        fabMood = 'neutral';
        const el = document.getElementById('coachFabIco');
        if (el) el.innerHTML = renderAvatar('neutral');
      }, temporaryMs);
    }
  }

  function stopSpeak() {
    isSpeaking = false;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    const fab = document.getElementById('coachFab');
    if (fab) fab.classList.remove('is-speaking');
    const btn = document.getElementById('btnCoachSpeak');
    if (btn) btn.classList.remove('is-speaking');
  }

  function speakText(text) {
    if (!text || !window.speechSynthesis) return;
    if (isSpeaking) { stopSpeak(); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/\s+/g, ' ').trim());
      u.lang = 'de-DE';
      u.rate = 0.96;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const deVoice = voices.find(v => /de[-_]/i.test(v.lang) && /katja|anna|hedda|amala|google deutsch/i.test(v.name)) ||
        voices.find(v => /^de/i.test(v.lang));
      if (deVoice) u.voice = deVoice;
      u.onstart = () => {
        isSpeaking = true;
        const fab = document.getElementById('coachFab');
        if (fab) fab.classList.add('is-speaking');
        const btn = document.getElementById('btnCoachSpeak');
        if (btn) btn.classList.add('is-speaking');
      };
      u.onend = u.onerror = () => stopSpeak();
      window.speechSynthesis.speak(u);
    } catch (e) {
      stopSpeak();
    }
  }

  function voicePillHtml(speakStr, labelDe) {
    if (!window.speechSynthesis || !speakStr) return '';
    return (
      '<button type="button" class="coach-voice-pill' + (isSpeaking ? ' is-speaking' : '') + '" id="btnCoachSpeak" data-speak="' + esc(speakStr) + '">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>' +
        WAVE_SVG +
        '<span>' + esc(labelDe || 'Vorlesen') + '</span>' +
      '</button>'
    );
  }

  function resolveAreaKey(view) {
    if (window.DLTutorial && window.DLTutorial.resolveGuideKey) {
      return window.DLTutorial.resolveGuideKey(view);
    }
    const v = String(view || 'hub');
    if (v.startsWith('gram')) return 'grammatik';
    if (v.startsWith('wort')) return 'wortschatz';
    if (v.startsWith('schr')) return 'schreiben';
    if (v.startsWith('hoer')) return 'hoeren';
    if (v.startsWith('les')) return 'lesen';
    if (v.startsWith('sprech')) return 'sprechen';
    return AREA_META[v] ? v : 'hub';
  }

  function getProfile() {
    if (window.DLTracking && window.DLTracking.getProfile) {
      return window.DLTracking.getProfile();
    }
    try {
      return JSON.parse(localStorage.getItem('dl_studio_v2_profile_v1') || 'null');
    } catch (e) {
      return null;
    }
  }

  function getUser() {
    return (window.DLTracking && window.DLTracking.getUserInfo) ? window.DLTracking.getUserInfo() : null;
  }

  function getDisplayName() {
    const prof = getProfile();
    if (prof && prof.name && String(prof.name).trim()) return String(prof.name).trim();
    const u = getUser();
    if (u && u.name) return String(u.name).trim().split(/\s+/)[0];
    return '';
  }

  function getSavedCount() {
    return (apiRef && apiRef.st && Array.isArray(apiRef.st.merkbox)) ? apiRef.st.merkbox.length : 0;
  }

  function isStandalonePwa() {
    return !!(
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  }

  async function refreshActivity() {
    if (window.DLTracking && window.DLTracking.getRecentActivity) {
      try {
        cachedRows = await window.DLTracking.getRecentActivity(60);
        rowsLoaded = true;
      } catch (e) {
        cachedRows = [];
      }
    }
    if (panelOpen && !isClosing) renderPanel();
  }

  function analyzeProgress() {
    const rows = cachedRows || [];
    const last = rows.length ? rows[0] : null;
    const graded = rows.filter(r => typeof r.pct === 'number');
    const byArea = {};
    graded.forEach(r => {
      if (!r.area || r.area === 'merkbox') return;
      if (!byArea[r.area]) byArea[r.area] = { sum: 0, cnt: 0 };
      byArea[r.area].sum += r.pct;
      byArea[r.area].cnt += 1;
    });
    let weakest = null;
    Object.keys(byArea).forEach(k => {
      const avg = Math.round(byArea[k].sum / byArea[k].cnt);
      if (!weakest || avg < weakest.avg) weakest = { area: k, avg, cnt: byArea[k].cnt };
    });
    const avgAll = graded.length ? Math.round(graded.reduce((s, r) => s + r.pct, 0) / graded.length) : null;
    return { total: rows.length, gradedCnt: graded.length, avgAll, last, weakest, savedCnt: getSavedCount() };
  }

  function runCoachSearch(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) return [];
    const qNorm = stripVi(q);
    const hits = [];
    const seen = new Set();
    const pushUnique = item => {
      const k = (item.kind || '') + '|' + (item.title || '');
      if (seen.has(k)) return;
      seen.add(k);
      hits.push(item);
    };

    const expandedTerms = [q];
    for (const [viKey, deTerms, directArea, directLabel] of VI_TO_DE_MAP) {
      if (qNorm.includes(viKey) || viKey.includes(qNorm) && qNorm.length >= 3) {
        if (directArea && apiRef && apiRef.go) {
          pushUnique({
            kind: 'Bereich',
            level: 'A1–B2',
            title: directLabel,
            sub: 'Direkt öffnen',
            action: () => apiRef.go(directArea)
          });
        }
        deTerms.forEach(t => { if (!expandedTerms.includes(t)) expandedTerms.push(t); });
      }
    }

    if (apiRef && typeof apiRef.searchAll === 'function') {
      for (const term of expandedTerms) {
        const found = apiRef.searchAll(term) || [];
        found.forEach(pushUnique);
        if (hits.length >= 8) break;
      }
    }
    return hits.slice(0, 7);
  }

  function ensureShell() {
    let root = document.getElementById('coachRoot');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'coachRoot';
    root.className = 'coach-root';
    root.innerHTML =
      '<div class="coach-backdrop" id="coachBackdrop" hidden></div>' +
      '<div class="coach-panel" id="coachPanel" hidden role="dialog" aria-modal="true" aria-label="An · Deine Lernassistentin"></div>' +
      '<div class="coach-dock" id="coachDock">' +
        '<button type="button" class="coach-bubble" id="coachBubble" hidden></button>' +
        '<button type="button" class="coach-fab" id="coachFab" aria-label="An · Deine Lernassistentin öffnen" aria-expanded="false">' +
          '<span class="coach-fab-ico" id="coachFabIco">' + renderAvatar(fabMood) + '</span>' +
          '<span class="coach-fab-dot" id="coachFabDot" hidden></span>' +
        '</button>' +
      '</div>';
    document.body.appendChild(root);

    const fab = document.getElementById('coachFab');
    const bubble = document.getElementById('coachBubble');
    const backdrop = document.getElementById('coachBackdrop');
    fab.onclick = () => {
      if (panelOpen) closePanel();
      else openPanel(getProfile() ? activeTab : 'onboard');
    };
    bubble.onclick = () => {
      hideBubble();
      openPanel('tip');
    };
    backdrop.onclick = () => {
      if (activeTab === 'onboard') {
        try { sessionStorage.setItem(DISMISS_ONBOARD_KEY, '1'); } catch (e) {}
      }
      closePanel();
    };
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && panelOpen) closePanel();
    });
    return root;
  }

  function showBubble(text, viSub) {
    const bubble = document.getElementById('coachBubble');
    const dot = document.getElementById('coachFabDot');
    const fab = document.getElementById('coachFab');
    if (!bubble || panelOpen) return;
    bubble.innerHTML =
      '<span class="coach-bubble-name">An · Deine Lernassistentin</span>' +
      '<span class="coach-bubble-txt">' + esc(text) + '</span>' +
      (showVi && viSub ? '<small>' + esc(viSub) + '</small>' : '');
    bubble.hidden = false;
    if (dot) dot.hidden = false;
    if (fab) {
      fab.classList.remove('is-nudge');
      void fab.offsetWidth;
      fab.classList.add('is-nudge');
    }
    clearTimeout(nudgeTimer);
    nudgeTimer = setTimeout(() => {
      bubble.hidden = true;
      if (fab) fab.classList.remove('is-nudge');
    }, 5200);
  }

  function hideBubble() {
    clearTimeout(nudgeTimer);
    const bubble = document.getElementById('coachBubble');
    const dot = document.getElementById('coachFabDot');
    const fab = document.getElementById('coachFab');
    if (bubble) bubble.hidden = true;
    if (dot) dot.hidden = true;
    if (fab) fab.classList.remove('is-nudge');
  }

  function openPanel(tab) {
    ensureShell();
    hideBubble();
    isClosing = false;
    panelOpen = true;
    if (tab) activeTab = tab;
    if (activeTab === 'onboard' && !draftProfile.name) {
      draftProfile.name = getDisplayName();
    }
    const panel = document.getElementById('coachPanel');
    const backdrop = document.getElementById('coachBackdrop');
    const fab = document.getElementById('coachFab');
    if (panel) {
      panel.classList.remove('is-flying-out');
      panel.style.transform = '';
      panel.style.opacity = '';
      panel.hidden = false;
    }
    if (backdrop) {
      backdrop.style.opacity = '';
      backdrop.hidden = false;
    }
    if (fab) fab.setAttribute('aria-expanded', 'true');
    if (!rowsLoaded) refreshActivity();
    renderPanel();
  }

  function closePanel() {
    if (!panelOpen || isClosing) return;
    stopSpeak();
    isClosing = true;
    panelOpen = false;

    const panel = document.getElementById('coachPanel');
    const backdrop = document.getElementById('coachBackdrop');
    const fab = document.getElementById('coachFab');
    if (fab) fab.setAttribute('aria-expanded', 'false');

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!panel || !fab || reduceMotion) {
      if (panel) { panel.hidden = true; panel.classList.remove('is-welcome-modal'); }
      if (backdrop) { backdrop.hidden = true; backdrop.classList.remove('is-strong'); }
      isClosing = false;
      return;
    }

    // Fly smoothly from current position (center modal or popover) into An's corner avatar
    const pRect = panel.getBoundingClientRect();
    const fRect = fab.getBoundingClientRect();
    const dx = (fRect.left + fRect.width / 2) - (pRect.left + pRect.width / 2);
    const dy = (fRect.top + fRect.height / 2) - (pRect.top + pRect.height / 2);
    const isModal = panel.classList.contains('is-welcome-modal');

    panel.classList.add('is-flying-out');
    if (backdrop) backdrop.style.opacity = '0';
    requestAnimationFrame(() => {
      panel.style.transform = isModal
        ? 'translate(calc(-50% + ' + Math.round(dx) + 'px), calc(-50% + ' + Math.round(dy) + 'px)) scale(0.12)'
        : 'translate(' + Math.round(dx) + 'px, ' + Math.round(dy) + 'px) scale(0.12)';
      panel.style.opacity = '0';
    });

    setTimeout(() => {
      panel.hidden = true;
      panel.classList.remove('is-welcome-modal', 'is-flying-out');
      panel.style.transform = '';
      panel.style.opacity = '';
      if (backdrop) {
        backdrop.hidden = true;
        backdrop.style.opacity = '';
        backdrop.classList.remove('is-strong');
      }
      isClosing = false;
      if (fab) {
        fab.classList.remove('is-catch');
        void fab.offsetWidth;
        fab.classList.add('is-catch');
        setTimeout(() => fab.classList.remove('is-catch'), 400);
      }
    }, 320);
  }

  function navigateToSkill(areaKey, level) {
    if (!apiRef) return;
    const lv = ['A1', 'A2', 'B1', 'B2'].includes(level) ? level : 'A1';
    if (areaKey === 'grammatik') {
      apiRef.st.gramLevel = lv;
      apiRef.go('grammatik');
    } else if (areaKey === 'wortschatz') {
      apiRef.st.wortLevel = lv;
      apiRef.go('wortschatz');
    } else if (areaKey === 'hoeren') {
      apiRef.st.hoerLevel = lv;
      apiRef.go('hoeren');
    } else if (areaKey === 'schreiben') {
      apiRef.st.schrLevel = lv;
      apiRef.go('schreiben');
    } else if (areaKey === 'lesen') {
      if (window.DLLesenModule && window.DLLesenModule.openTab) window.DLLesenModule.openTab('texte', lv);
      apiRef.go('lesen');
    } else if (areaKey === 'sprechen') {
      apiRef.go('sprechen');
    } else if (areaKey === 'merkbox' || areaKey === 'results') {
      apiRef.go(areaKey);
    } else {
      apiRef.go('hub');
    }
    closePanel();
  }

  function speechRow(innerHtml, mood) {
    return (
      '<div class="coach-speech-row">' +
        '<span class="coach-speech-av">' + renderAvatar(mood || 'neutral') + '</span>' +
        '<div class="coach-speech-box">' + innerHtml + '</div>' +
      '</div>'
    );
  }

  function renderOnboardingBody() {
    const u = getUser();
    const stepDots =
      '<div class="coach-steps" aria-label="Fortschritt">' +
        [0, 1, 2].map(i =>
          '<span class="coach-step-dot' + (onboardStep >= i ? ' is-on' : '') + '"></span>'
        ).join('') +
      '</div>';

    if (onboardStep === 0) {
      return (
        '<div class="coach-ob-wrap">' +
          '<div class="coach-ob-hero">' +
            '<span class="coach-ob-av">' + renderAvatar('neutral') + '</span>' +
            '<h2>Hallo, ich bin An!</h2>' +
            '<p>Deine Lernassistentin bei Deutsch-Lernen. Wie darf ich dich nennen, und welches Niveau hast du aktuell?' +
              viLine('Xin chào, mình là An — trợ lý học tiếng Đức của bạn. Mình có thể gọi bạn là gì và trình độ hiện tại của bạn ở mức nào?') +
            '</p>' +
            stepDots +
          '</div>' +
          '<div class="coach-name-field">' +
            '<input type="text" class="coach-name-inp" id="coachNameInp" maxlength="32" value="' + esc(draftProfile.name || '') + '" placeholder="Wie darf ich dich nennen? (optional)">' +
          '</div>' +
          '<div class="coach-chips is-center">' +
            ['A1', 'A2', 'B1', 'B2', 'Unsicher'].map(lv =>
              '<button type="button" class="coach-chip' + (draftProfile.level === lv ? ' is-active' : '') + '" data-ob-lv="' + lv + '">' +
                (lv === 'Unsicher' ? 'Noch unsicher' : lv) +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnCoachSkip">Später</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachNext0">Weiter →</button>' +
          '</div>' +
        '</div>'
      );
    }
    if (onboardStep === 1) {
      const nm = draftProfile.name ? ', ' + esc(draftProfile.name) : '';
      return (
        '<div class="coach-ob-wrap">' +
          '<div class="coach-ob-hero">' +
            '<span class="coach-ob-av">' + renderAvatar('thinking') + '</span>' +
            '<h2>Was ist dein Hauptziel' + nm + '?</h2>' +
            '<p>So kann ich dir passende Übungen und Tipps vorschlagen.' +
              viLine('Mục tiêu chính khi học tiếng Đức của bạn là gì để An gợi ý bài tập phù hợp nhất?') +
            '</p>' +
            stepDots +
          '</div>' +
          '<div class="coach-stack">' +
            Object.keys(GOAL_LABELS).map(k =>
              '<button type="button" class="coach-choice' + (draftProfile.goal === k ? ' is-active' : '') + '" data-ob-goal="' + k + '">' +
                '<strong>' + esc(GOAL_LABELS[k].de) + '</strong>' +
                viLine(GOAL_LABELS[k].vi) +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnCoachBack1">← Zurück</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachNext1">Weiter →</button>' +
          '</div>' +
        '</div>'
      );
    }
    if (onboardStep === 2) {
      return (
        '<div class="coach-ob-wrap">' +
          '<div class="coach-ob-hero">' +
            '<span class="coach-ob-av">' + renderAvatar('thinking') + '</span>' +
            '<h2>Womit möchtest du starten?</h2>' +
            '<p>Wähle die Fähigkeit, die du zuerst stärken möchtest.' +
              viLine('Bạn muốn ưu tiên cải thiện kỹ năng nào trước tiên?') +
            '</p>' +
            stepDots +
          '</div>' +
          '<div class="coach-chips is-center">' +
            SKILL_OPTIONS.map(s =>
              '<button type="button" class="coach-chip' + (draftProfile.skill === s.id ? ' is-active' : '') + '" data-ob-skill="' + s.id + '">' +
                esc(s.de) + (showVi ? ' · ' + esc(s.vi) : '') +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnCoachBack2">← Zurück</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachFinish">Startplan erstellen ✓</button>' +
          '</div>' +
        '</div>'
      );
    }

    const lvShow = draftProfile.level === 'Unsicher' ? 'A1' : draftProfile.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === draftProfile.skill) || SKILL_OPTIONS[0];
    const nm = draftProfile.name ? ', ' + esc(draftProfile.name) : '';
    return (
      '<div class="coach-ob-wrap">' +
        '<div class="coach-ob-hero">' +
          '<span class="coach-ob-av">' + renderAvatar('thumbsup') + '</span>' +
          '<h2>Dein Startplan steht' + nm + '!</h2>' +
          '<p>Niveau <strong>' + esc(lvShow) + '</strong> · Fokus <strong>' + esc(skObj.de) + '</strong>' +
            viLine('Lộ trình của bạn đã sẵn sàng: Trình độ ' + lvShow + ' · Ưu tiên ' + skObj.vi + '.') +
          '</p>' +
        '</div>' +
        (!u
          ? '<div class="coach-login-box">' +
              '<p><strong>Mit Google anmelden (empfohlen)</strong> — damit ich mir beim nächsten Besuch deinen Lernstand auf allen Geräten merke. Ohne Konto bleiben deine Angaben nur lokal auf diesem Gerät gespeichert.' +
                viLine('Đăng nhập Google (khuyên dùng) để An nhớ tên, trình độ và lịch sử học trên mọi thiết bị. Nếu không đăng nhập, thông tin chỉ lưu tạm trên trình duyệt/thiết bị này.') +
              '</p>' +
              '<button type="button" class="btn btn-google btn-sm" id="btnCoachGoogle">Mit Google anmelden</button>' +
            '</div>'
          : '') +
        '<div class="coach-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnCoachStartNow">Jetzt mit ' + esc(skObj.de) + ' (' + esc(lvShow) + ') starten →</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnCoachToPlan">Erst die Übersicht ansehen</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPlanBody() {
    const prof = getProfile();
    const u = getUser();
    const stat = analyzeProgress();
    const firstName = getDisplayName();

    if (!prof) {
      return (
        '<div class="coach-msg">' +
          speechRow(
            '<p style="margin:0"><strong>Hallo, ich bin An!</strong> In 3 kurzen Klicks stelle ich deinen persönlichen Lernplan zusammen.' +
              viLine('Xin chào, mình là An! Chỉ cần 3 bước chọn nhanh để mình tạo lộ trình học phù hợp cho bạn.') +
            '</p>'
          ) +
          '<div class="coach-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachStartOb">Lernplan einrichten →</button>' +
          '</div>' +
        '</div>'
      );
    }

    const lvShow = prof.level === 'Unsicher' ? 'A1' : prof.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === prof.skill) || SKILL_OPTIONS[0];
    const goalObj = GOAL_LABELS[prof.goal] || GOAL_LABELS.basics;

    let greetingHtml =
      '<strong>' + (firstName ? 'Hallo, ' + esc(firstName) + '! Weiterlernen?' : 'Hallo! Bereit zum Weiterlernen?') + '</strong>' +
      '<div style="margin-top:4px"><span class="coach-prof-pill">' + esc(lvShow) + ' · ' + esc(goalObj.de) + '</span></div>' +
      viLine((firstName ? 'Chào ' + firstName + '! ' : 'Chào bạn! ') + 'Mục tiêu hiện tại: ' + goalObj.vi + ' (' + lvShow + ').');

    let statusHtml = '';
    if (stat.last) {
      const lastArea = (AREA_META[stat.last.area] && AREA_META[stat.last.area].de) || stat.last.area;
      const lastScore = typeof stat.last.pct === 'number' ? ' (' + stat.last.pct + ' %)' : '';
      statusHtml +=
        '<div class="coach-stat-card">' +
          '<div class="coach-stat-row"><span>Zuletzt geübt:</span><strong>' + esc(lastArea) + (stat.last.title ? ' · ' + esc(stat.last.title) : '') + esc(lastScore) + '</strong></div>' +
          (stat.avgAll !== null ? '<div class="coach-stat-row"><span>Ø Trefferquote:</span><strong class="tabular-nums">' + stat.avgAll + ' % (' + stat.gradedCnt + ' Übungen)</strong></div>' : '') +
          (stat.weakest && stat.weakest.avg < 75
            ? '<div class="coach-stat-row is-warn"><span>Zum Verbessern:</span><strong>' + esc((AREA_META[stat.weakest.area] && AREA_META[stat.weakest.area].de) || stat.weakest.area) + ' (Ø ' + stat.weakest.avg + ' %)</strong></div>'
            : '') +
          (stat.savedCnt > 0
            ? '<div class="coach-stat-row"><span>Gespeichert:</span><strong class="tabular-nums">' + stat.savedCnt + ' Einträge</strong></div>'
            : '') +
          viLine(
            'Lần trước bạn học: ' + lastArea + lastScore +
            (stat.weakest && stat.weakest.avg < 75 ? ' · Cần củng cố thêm: ' + ((AREA_META[stat.weakest.area] && AREA_META[stat.weakest.area].vi) || stat.weakest.area) + ' (' + stat.weakest.avg + '%).' : '') +
            (stat.savedCnt > 0 ? ' · Đang có ' + stat.savedCnt + ' mục đã lưu chờ ôn.' : '')
          ) +
        '</div>';
    } else {
      statusHtml +=
        '<div class="coach-stat-card">' +
          '<p style="margin:0;font-size:13px;color:var(--ink-secondary)">Noch keine Aktivitäten gespeichert. Starte heute mit 10 Minuten ' + esc(skObj.de) + ' auf ' + esc(lvShow) + '!' +
            viLine('Chưa có lịch sử luyện tập. Hãy bắt đầu hôm nay với 10 phút ' + skObj.vi + ' ở trình độ ' + lvShow + '!') +
          '</p>' +
        '</div>';
    }

    const suggestArea = (stat.weakest && stat.weakest.avg < 75) ? stat.weakest.area : prof.skill;
    const suggestMeta = AREA_META[suggestArea] || AREA_META.grammatik;

    const planMood = stat.savedCnt >= 10
      ? 'surprised'
      : (stat.weakest && stat.weakest.avg < 60)
        ? 'sad'
        : (stat.avgAll !== null && stat.avgAll >= 80)
          ? 'happy'
          : (stat.avgAll !== null && stat.avgAll >= 60)
            ? 'thumbsup'
            : 'neutral';

    const planSpeak = (firstName ? 'Hallo ' + firstName + '! ' : 'Hallo! ') +
      (stat.last
        ? 'Schön, dass du weiterlernst. Heute empfehle ich dir ' + suggestMeta.de + ' auf Niveau ' + lvShow + '.'
        : 'Starte heute am besten mit zehn Minuten ' + skObj.de + ' auf Niveau ' + lvShow + '.');

    return (
      '<div class="coach-msg">' +
        speechRow(greetingHtml, planMood) +
        voicePillHtml(planSpeak, 'An anhören') +
        statusHtml +
        '<div class="coach-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-coach-go="' + esc(suggestArea) + '" data-coach-lv="' + esc(lvShow) + '">' +
            'Empfohlen: ' + esc(suggestMeta.de) + ' (' + esc(lvShow) + ') →' +
          '</button>' +
          (stat.savedCnt > 0
            ? '<button type="button" class="btn btn-soft btn-sm" data-coach-go="merkbox">Gespeichert wiederholen (' + stat.savedCnt + ')</button>'
            : '<button type="button" class="btn btn-soft btn-sm" data-coach-go="results">Meine Ergebnisse</button>') +
        '</div>' +
        (!u
          ? '<div class="coach-login-box">' +
              '<p>Melde dich mit Google an, damit ich mir deinen Fortschritt dauerhaft merke (sonst nur lokal auf diesem Gerät).' +
                viLine('Đăng nhập Google để lưu tiến độ lâu dài (nếu không chỉ lưu tạm trên thiết bị này).') +
              '</p>' +
              '<button type="button" class="btn btn-google btn-sm" id="btnCoachGoogle">Mit Google anmelden</button>' +
            '</div>'
          : '') +
        '<div class="coach-mini-links">' +
          '<button type="button" class="coach-link-btn" id="btnCoachEditProf">Name, Ziel &amp; Niveau ändern</button>' +
          (!isStandalonePwa() ? '<button type="button" class="coach-link-btn" id="btnCoachInstall">Auf Startbildschirm speichern</button>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderTipBody() {
    const key = resolveAreaKey(currentView);
    const g = (window.DLTutorial && window.DLTutorial.getGuide) ? window.DLTutorial.getGuide(currentView) : null;
    const meta = AREA_META[key] || AREA_META.hub;

    if (!g) {
      return '<div class="coach-msg">' + speechRow('<p style="margin:0">Wähle einen Lernbereich, dann gebe ich dir passende Tipps!</p>') + '</div>';
    }

    const tipSpeak = g.title + '. ' + g.goal + (g.tip ? ' Tipp: ' + g.tip : '');

    return (
      '<div class="coach-msg">' +
        speechRow(
          '<span class="badge" style="margin-bottom:5px">' + esc(g.badge) + '</span>' +
          '<div style="font-weight:800;font-size:14px;color:#142b50;margin-bottom:3px">' + esc(g.title) + '</div>' +
          '<p style="margin:0;font-size:13px;color:#334e78">' + esc(g.goal) + '</p>' +
          viLine(meta.viTip),
          'thinking'
        ) +
        voicePillHtml(tipSpeak, 'Tipp anhören') +
        '<div class="coach-tip-sec">' +
          '<h4>✓ So gehst du vor</h4>' +
          '<ol>' + (g.dos || []).map(d => '<li>' + esc(d) + '</li>').join('') + '</ol>' +
        '</div>' +
        '<div class="coach-tip-sec is-avoid">' +
          '<h4>✕ Bitte vermeiden</h4>' +
          '<ul>' + (g.donts || []).map(d => '<li>' + esc(d) + '</li>').join('') + '</ul>' +
        '</div>' +
        (g.tip ? '<div class="coach-tip-note"><strong>An-Tipp:</strong> ' + esc(g.tip) + '</div>' : '') +
      '</div>'
    );
  }

  function renderSearchBlock() {
    const hits = runCoachSearch(searchQuery);
    return (
      '<div class="coach-search-wrap">' +
        '<div class="coach-search-box">' +
          '<span class="coach-search-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>' +
          '<input type="search" class="coach-search-inp" id="coachSearchInp" value="' + esc(searchQuery) + '" placeholder="' + (showVi ? 'Tìm bài bằng tiếng Đức hoặc tiếng Việt …' : 'Suchen (Deutsch oder Vietnamesisch) …') + '">' +
          (searchQuery ? '<button type="button" class="coach-search-clr" id="btnCoachSearchClr" aria-label="Löschen">✕</button>' : '') +
        '</div>' +
        (searchQuery.trim()
          ? '<div class="coach-search-res">' +
              (hits.length
                ? hits.map((h, i) =>
                    '<button type="button" class="coach-hit" data-chit="' + i + '">' +
                      '<div><span class="coach-hit-title">' + esc(h.title) + '</span><span class="coach-hit-sub">' + esc(h.sub || '') + '</span></div>' +
                      '<span class="badge">' + esc(h.level || h.kind || '') + '</span>' +
                    '</button>'
                  ).join('')
                : '<div class="coach-speech-box" style="font-size:12.5px">Keine Treffer für „' + esc(searchQuery) + '“.' + viLine('Không tìm thấy kết quả phù hợp — thử từ ngắn hơn (ví dụ: quá khứ, Dativ, nghe, gia đình).') + '</div>') +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderPanel() {
    const panel = document.getElementById('coachPanel');
    const backdrop = document.getElementById('coachBackdrop');
    if (!panel) return;
    const key = resolveAreaKey(currentView);
    const meta = AREA_META[key] || AREA_META.hub;
    const isOb = activeTab === 'onboard';

    panel.classList.toggle('is-welcome-modal', isOb);
    if (backdrop) backdrop.classList.toggle('is-strong', isOb);

    const headMood = activeTab === 'tip' ? 'thinking' : fabMood;

    panel.innerHTML =
      '<div class="coach-sheet-handle" aria-hidden="true"></div>' +
      '<div class="coach-head">' +
        '<div class="coach-head-id">' +
          (!isOb ? '<span class="coach-head-ico">' + renderAvatar(headMood) + '</span>' : '') +
          '<div><strong>An · Deine Lernassistentin</strong><small>' + esc(meta.de) + (showVi ? ' · ' + esc(meta.vi) : '') + '</small></div>' +
        '</div>' +
        '<div class="coach-head-acts">' +
          '<button type="button" class="coach-vn-btn' + (showVi ? ' is-on' : '') + '" id="btnCoachVn">' +
            (showVi ? 'Vietnamesisch ausblenden' : 'Vietnamesisch einblenden') +
          '</button>' +
          '<button type="button" class="coach-x-btn" id="btnCoachClose" aria-label="Schließen">✕</button>' +
        '</div>' +
      '</div>' +
      (!isOb
        ? '<div class="coach-tabs" role="tablist">' +
            '<button type="button" role="tab" aria-selected="' + (activeTab === 'plan') + '" class="' + (activeTab === 'plan' ? 'is-active' : '') + '" data-ctab="plan">Mein Plan</button>' +
            '<button type="button" role="tab" aria-selected="' + (activeTab === 'tip') + '" class="' + (activeTab === 'tip' ? 'is-active' : '') + '" data-ctab="tip">Tipp für hier</button>' +
          '</div>' +
          renderSearchBlock()
        : '') +
      '<div class="coach-body">' +
        (isOb ? renderOnboardingBody() : (searchQuery.trim() ? '' : (activeTab === 'tip' ? renderTipBody() : renderPlanBody()))) +
      '</div>';

    // Wire common buttons
    const bClose = document.getElementById('btnCoachClose');
    if (bClose) {
      bClose.onclick = () => {
        if (isOb) {
          try { sessionStorage.setItem(DISMISS_ONBOARD_KEY, '1'); } catch (e) {}
        }
        closePanel();
      };
    }
    const bVn = document.getElementById('btnCoachVn');
    if (bVn) {
      bVn.onclick = () => {
        showVi = !showVi;
        try { localStorage.setItem(VN_PREF_KEY, showVi ? '1' : '0'); } catch (e) {}
        renderPanel();
      };
    }
    panel.querySelectorAll('[data-ctab]').forEach(b => {
      b.onclick = () => { activeTab = b.dataset.ctab; searchQuery = ''; renderPanel(); };
    });

    // Wire search bar
    const sInp = document.getElementById('coachSearchInp');
    if (sInp) {
      sInp.oninput = e => {
        searchQuery = e.target.value;
        const pos = sInp.selectionStart;
        renderPanel();
        const fresh = document.getElementById('coachSearchInp');
        if (fresh) { fresh.focus(); try { fresh.setSelectionRange(pos, pos); } catch (er) {} }
      };
    }
    const sClr = document.getElementById('btnCoachSearchClr');
    if (sClr) sClr.onclick = () => { searchQuery = ''; renderPanel(); };
    const hits = searchQuery.trim() ? runCoachSearch(searchQuery) : [];
    panel.querySelectorAll('[data-chit]').forEach(b => {
      b.onclick = () => {
        const hit = hits[Number(b.dataset.chit)];
        if (hit && typeof hit.action === 'function') {
          searchQuery = '';
          hit.action();
          closePanel();
        }
      };
    });

    // Wire onboarding buttons & name input
    const nameInp = document.getElementById('coachNameInp');
    if (nameInp) {
      nameInp.oninput = e => { draftProfile.name = e.target.value.slice(0, 32); };
      nameInp.onkeydown = e => { if (e.key === 'Enter') { onboardStep = 1; renderPanel(); } };
    }
    panel.querySelectorAll('[data-ob-lv]').forEach(b => {
      b.onclick = () => { draftProfile.level = b.dataset.obLv; renderPanel(); };
    });
    panel.querySelectorAll('[data-ob-goal]').forEach(b => {
      b.onclick = () => { draftProfile.goal = b.dataset.obGoal; renderPanel(); };
    });
    panel.querySelectorAll('[data-ob-skill]').forEach(b => {
      b.onclick = () => { draftProfile.skill = b.dataset.obSkill; renderPanel(); };
    });
    const bSkip = document.getElementById('btnCoachSkip');
    if (bSkip) {
      bSkip.onclick = () => {
        try { sessionStorage.setItem(DISMISS_ONBOARD_KEY, '1'); } catch (e) {}
        closePanel();
      };
    }
    const bN0 = document.getElementById('btnCoachNext0');
    if (bN0) bN0.onclick = () => { onboardStep = 1; renderPanel(); };
    const bB1 = document.getElementById('btnCoachBack1');
    if (bB1) bB1.onclick = () => { onboardStep = 0; renderPanel(); };
    const bN1 = document.getElementById('btnCoachNext1');
    if (bN1) bN1.onclick = () => { onboardStep = 2; renderPanel(); };
    const bB2 = document.getElementById('btnCoachBack2');
    if (bB2) bB2.onclick = () => { onboardStep = 1; renderPanel(); };
    const bFin = document.getElementById('btnCoachFinish');
    if (bFin) {
      bFin.onclick = async () => {
        draftProfile.name = String(draftProfile.name || '').trim();
        if (window.DLTracking && window.DLTracking.saveProfile) {
          await window.DLTracking.saveProfile(draftProfile);
        }
        onboardStep = 3;
        renderPanel();
      };
    }
    const bStartNow = document.getElementById('btnCoachStartNow');
    if (bStartNow) {
      bStartNow.onclick = () => {
        const lv = draftProfile.level === 'Unsicher' ? 'A1' : draftProfile.level;
        navigateToSkill(draftProfile.skill, lv);
      };
    }
    const bToPlan = document.getElementById('btnCoachToPlan');
    if (bToPlan) bToPlan.onclick = () => { activeTab = 'plan'; renderPanel(); };

    // Wire plan buttons
    const bStartOb = document.getElementById('btnCoachStartOb');
    if (bStartOb) bStartOb.onclick = () => { onboardStep = 0; activeTab = 'onboard'; renderPanel(); };
    const bEditProf = document.getElementById('btnCoachEditProf');
    if (bEditProf) {
      bEditProf.onclick = () => {
        const cur = getProfile();
        if (cur) draftProfile = { name: cur.name || getDisplayName(), level: cur.level || 'A2', goal: cur.goal || 'basics', skill: cur.skill || 'grammatik' };
        onboardStep = 0;
        activeTab = 'onboard';
        renderPanel();
      };
    }
    const bGoogle = document.getElementById('btnCoachGoogle');
    if (bGoogle && window.DLTracking && window.DLTracking.signInGoogle) {
      bGoogle.onclick = () => window.DLTracking.signInGoogle(apiRef && apiRef.showToast);
    }
    const bInstall = document.getElementById('btnCoachInstall');
    if (bInstall && apiRef && apiRef.openQrAppModal) {
      bInstall.onclick = () => { closePanel(); setTimeout(() => apiRef.openQrAppModal(), 340); };
    }
    const bSpeak = document.getElementById('btnCoachSpeak');
    if (bSpeak) bSpeak.onclick = () => speakText(bSpeak.dataset.speak);
    panel.querySelectorAll('[data-coach-go]').forEach(b => {
      b.onclick = () => navigateToSkill(b.dataset.coachGo, b.dataset.coachLv);
    });
  }

  function onViewChange(view) {
    currentView = view || 'hub';
    const key = resolveAreaKey(currentView);
    if (panelOpen) {
      renderPanel();
      return;
    }
    if ((key === 'merkbox' || key === 'results') && getSavedCount() >= 10 && key !== lastNudgedKey) {
      lastNudgedKey = key;
      const cnt = getSavedCount();
      setMood('surprised', 5500);
      showBubble('Oh, schon ' + cnt + ' Einträge zum Wiederholen!', 'Ồ, đã có ' + cnt + ' mục lưu chờ ôn rồi đó!');
      return;
    }
    if (key !== 'hub' && key !== lastNudgedKey) {
      lastNudgedKey = key;
      const meta = AREA_META[key] || AREA_META.hub;
      if (['grammatik', 'raetsel', 'lesen', 'schreiben'].includes(key)) {
        setMood('thinking', 5200);
      }
      showBubble('Tipp für ' + meta.de + ' →', 'Mẹo học ' + meta.vi);
    }
  }

  function reactToActivity(row) {
    if (!row) return;
    cachedRows = [row].concat(cachedRows || []).slice(0, 60);
    rowsLoaded = true;
    if (typeof row.pct !== 'number') return;
    const pct = row.pct;
    if (pct >= 85) {
      setMood('happy', 6500);
      showBubble('Stark! ' + pct + ' % richtig — weiter so!', 'Xuất sắc! ' + pct + '% đúng — tiếp tục phát huy nhé!');
    } else if (pct >= 60) {
      setMood('thumbsup', 6000);
      showBubble('Gut gemacht! ' + pct + ' % richtig.', 'Làm tốt lắm! Đạt ' + pct + '%.');
    } else {
      setMood('sad', 6500);
      showBubble('Nicht schlimm (' + pct + ' %) — Fehler sind unter „Gespeichert“.', 'Đừng nản (' + pct + '%) — câu sai đã lưu vào mục „Gespeichert“ để ôn lại.');
    }
  }

  function setIcon(urlOrHtml) {
    if (!urlOrHtml) return;
    customAvatarHtml = String(urlOrHtml).trim().startsWith('<')
      ? urlOrHtml
      : '<img src="' + esc(urlOrHtml) + '" alt="An · Deine Lernassistentin" class="coach-av-img">';
    const ico = document.getElementById('coachFabIco');
    if (ico) ico.innerHTML = renderAvatar(fabMood);
    if (panelOpen) renderPanel();
  }

  function init(api) {
    apiRef = api;
    ensureShell();

    if (window.DLTracking && window.DLTracking.onAuthChange) {
      window.DLTracking.onAuthChange(() => {
        rowsLoaded = false;
        refreshActivity();
      });
    }

    setTimeout(() => {
      const prof = getProfile();
      let dismissed = false;
      try { dismissed = sessionStorage.getItem(DISMISS_ONBOARD_KEY) === '1'; } catch (e) {}
      if (!prof && !dismissed) {
        onboardStep = 0;
        openPanel('onboard');
      } else if (prof) {
        refreshActivity();
        const fname = getDisplayName();
        if (getUser() || fname) {
          showBubble(
            fname ? 'Hallo, ' + fname + '! Weiterlernen?' : 'Willkommen zurück! Weiterlernen?',
            'Xem tiến độ & gợi ý học hôm nay'
          );
        }
      }
    }, 650);
  }

  return {
    init,
    onViewChange,
    reactToActivity,
    setMood,
    open: openPanel,
    close: closePanel,
    setIcon
  };
})();
