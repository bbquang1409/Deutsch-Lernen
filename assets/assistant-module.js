/* ==========================================================================
   Deutsch-Lernen Studio v2 — Lern-Coach (Virtual Assistant)
   - Minimalist Azure icon synchronized with the Deutsch-Lernen logo
   - First-visit 3-step onboarding (Level, Goal, Skill) + Google Sign-In invite
   - Returning learner briefing (recent activity, weak spots, saved items, next steps)
   - Contextual area tips (replaces topbar "Anleitung") with subtle bubble nudge
   - Optional Vietnamese helper toggle (hidden by default: VN einblenden / ausblenden)
   ========================================================================== */
window.DLAssistant = (function () {
  'use strict';

  const VN_PREF_KEY = 'dl_coach_vn_v1';
  const DISMISS_ONBOARD_KEY = 'dl_coach_onboard_later_v1';

  const DEFAULT_ICON_SVG =
    '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">' +
      '<path d="M7.5 11.5C7.5 9.84 8.84 8.5 10.5 8.5H17V26.5H10.5C8.84 26.5 7.5 25.16 7.5 23.5V11.5Z" fill="#ffffff" fill-opacity="0.92"/>' +
      '<path d="M28.5 11.5C28.5 9.84 27.16 8.5 25.5 8.5H19V26.5H25.5C27.16 26.5 28.5 25.16 28.5 23.5V11.5Z" fill="#cfe2ff" fill-opacity="0.95"/>' +
      '<path d="M18 6L19.4 9.6L23 11L19.4 12.4L18 16L16.6 12.4L13 11L16.6 9.6L18 6Z" fill="#294e91"/>' +
    '</svg>';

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

  let apiRef = null;
  let customIconHtml = DEFAULT_ICON_SVG;
  let currentView = 'hub';
  let lastNudgedKey = '';
  let nudgeTimer = null;
  let panelOpen = false;
  let activeTab = 'plan'; // 'plan' | 'tip' | 'onboard'
  let showVi = false;
  let onboardStep = 0; // 0: level, 1: goal, 2: skill, 3: summary/login
  let draftProfile = { level: 'A2', goal: 'basics', skill: 'grammatik' };
  let cachedRows = [];
  let rowsLoaded = false;

  try {
    showVi = localStorage.getItem(VN_PREF_KEY) === '1';
  } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function viLine(text) {
    if (!showVi || !text) return '';
    return '<span class="coach-vi">' + esc(text) + '</span>';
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
    if (panelOpen) renderPanel();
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

  function ensureShell() {
    let root = document.getElementById('coachRoot');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'coachRoot';
    root.className = 'coach-root';
    root.innerHTML =
      '<div class="coach-panel" id="coachPanel" hidden role="dialog" aria-label="Lern-Coach"></div>' +
      '<div class="coach-dock">' +
        '<button type="button" class="coach-bubble" id="coachBubble" hidden></button>' +
        '<button type="button" class="coach-fab" id="coachFab" aria-label="Lern-Coach öffnen" aria-expanded="false">' +
          '<span class="coach-fab-ico" id="coachFabIco">' + customIconHtml + '</span>' +
          '<span class="coach-fab-dot" id="coachFabDot" hidden></span>' +
        '</button>' +
      '</div>';
    document.body.appendChild(root);

    const fab = document.getElementById('coachFab');
    const bubble = document.getElementById('coachBubble');
    fab.onclick = () => {
      if (panelOpen) closePanel();
      else openPanel(getProfile() ? activeTab : 'onboard');
    };
    bubble.onclick = () => {
      hideBubble();
      openPanel('tip');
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
    bubble.innerHTML = '<span>' + esc(text) + '</span>' + (showVi && viSub ? '<small>' + esc(viSub) + '</small>' : '');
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
    }, 4800);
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
    panelOpen = true;
    if (tab) activeTab = tab;
    const panel = document.getElementById('coachPanel');
    const fab = document.getElementById('coachFab');
    if (panel) panel.hidden = false;
    if (fab) fab.setAttribute('aria-expanded', 'true');
    if (!rowsLoaded) refreshActivity();
    renderPanel();
  }

  function closePanel() {
    panelOpen = false;
    const panel = document.getElementById('coachPanel');
    const fab = document.getElementById('coachFab');
    if (panel) panel.hidden = true;
    if (fab) fab.setAttribute('aria-expanded', 'false');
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

  function renderOnboardingBody() {
    const u = getUser();
    if (onboardStep === 0) {
      return (
        '<div class="coach-msg">' +
          '<p class="coach-q"><strong>Willkommen bei Deutsch-Lernen!</strong> Welches Niveau hast du aktuell?' +
            viLine('Chào mừng bạn đến với Deutsch-Lernen! Hiện tại trình độ tiếng Đức của bạn ở mức nào?') +
          '</p>' +
          '<div class="coach-chips">' +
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
      return (
        '<div class="coach-msg">' +
          '<p class="coach-q"><strong>Was ist dein Hauptziel?</strong>' +
            viLine('Mục tiêu chính khi học tiếng Đức của bạn là gì?') +
          '</p>' +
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
        '<div class="coach-msg">' +
          '<p class="coach-q"><strong>Welche Fähigkeit möchtest du zuerst verbessern?</strong>' +
            viLine('Bạn muốn cải thiện kỹ năng nào trước tiên?') +
          '</p>' +
          '<div class="coach-chips">' +
            SKILL_OPTIONS.map(s =>
              '<button type="button" class="coach-chip' + (draftProfile.skill === s.id ? ' is-active' : '') + '" data-ob-skill="' + s.id + '">' +
                esc(s.de) + (showVi ? ' · ' + esc(s.vi) : '') +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="btn btn-soft btn-sm" id="btnCoachBack2">← Zurück</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachFinish">Plan erstellen ✓</button>' +
          '</div>' +
        '</div>'
      );
    }

    const lvShow = draftProfile.level === 'Unsicher' ? 'A1' : draftProfile.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === draftProfile.skill) || SKILL_OPTIONS[0];
    return (
      '<div class="coach-msg">' +
        '<p class="coach-q"><strong>Perfekt! Dein Startplan steht:</strong> Niveau <b>' + esc(lvShow) + '</b> · Fokus <b>' + esc(skObj.de) + '</b>.' +
          viLine('Tuyệt vời! Lộ trình khởi đầu của bạn đã sẵn sàng: Trình độ ' + lvShow + ' · Ưu tiên ' + skObj.vi + '.') +
        '</p>' +
        (!u
          ? '<div class="coach-login-box">' +
              '<p><strong>Tipp: Mit Google anmelden</strong> — so merke ich mir beim nächsten Besuch deinen Lernstand und deine Fehler auf allen Geräten.' +
                viLine('Mẹo: Đăng nhập Google để lưu lại trình độ và lịch sử học — lần sau bạn quay lại, mình sẽ nhớ đúng chỗ bạn đã học và gợi ý bài tiếp theo.') +
              '</p>' +
              '<button type="button" class="btn btn-google btn-sm" id="btnCoachGoogle">Mit Google anmelden</button>' +
            '</div>'
          : '') +
        '<div class="coach-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnCoachStartNow">Jetzt mit ' + esc(skObj.de) + ' (' + esc(lvShow) + ') starten →</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnCoachToPlan">Zum Lernplan</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPlanBody() {
    const prof = getProfile();
    const u = getUser();
    const stat = analyzeProgress();
    const firstName = u && u.name ? String(u.name).split(/\s+/)[0] : '';

    if (!prof) {
      return (
        '<div class="coach-msg">' +
          '<p class="coach-q"><strong>Hallo! Ich bin dein Lern-Coach.</strong> In 3 kurzen Klicks erstelle ich deinen persönlichen Lernplan.' +
            viLine('Xin chào! Mình là trợ lý học tập của bạn. Chỉ cần 3 bước chọn nhanh để mình gợi ý đúng trình độ và kỹ năng cho bạn.') +
          '</p>' +
          '<div class="coach-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnCoachStartOb">Lernplan einrichten →</button>' +
          '</div>' +
        '</div>'
      );
    }

    const lvShow = prof.level === 'Unsicher' ? 'A1' : prof.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === prof.skill) || SKILL_OPTIONS[0];
    const goalObj = GOAL_LABELS[prof.goal] || GOAL_LABELS.basics;

    let statusHtml = '';
    if (stat.last) {
      const lastArea = (AREA_META[stat.last.area] && AREA_META[stat.last.area].de) || stat.last.area;
      const lastScore = typeof stat.last.pct === 'number' ? ' (' + stat.last.pct + ' %)' : '';
      statusHtml +=
        '<div class="coach-stat-card">' +
          '<div class="coach-stat-row"><span>Zuletzt geübt:</span><strong>' + esc(lastArea) + (stat.last.title ? ' · ' + esc(stat.last.title) : '') + esc(lastScore) + '</strong></div>' +
          (stat.avgAll !== null ? '<div class="coach-stat-row"><span>Ø Trefferquote:</span><strong class="tabular-nums">' + stat.avgAll + ' % (' + stat.gradedCnt + ' Übungen)</strong></div>' : '') +
          (stat.weakest && stat.weakest.avg < 75
            ? '<div class="coach-stat-row is-warn"><span>Verbesserungspotenzial:</span><strong>' + esc((AREA_META[stat.weakest.area] && AREA_META[stat.weakest.area].de) || stat.weakest.area) + ' (Ø ' + stat.weakest.avg + ' %)</strong></div>'
            : '') +
          (stat.savedCnt > 0
            ? '<div class="coach-stat-row"><span>Gespeichert zum Wiederholen:</span><strong class="tabular-nums">' + stat.savedCnt + ' Einträge</strong></div>'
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

    return (
      '<div class="coach-msg">' +
        '<p class="coach-q"><strong>' + (firstName ? 'Willkommen zurück, ' + esc(firstName) + '!' : 'Dein persönlicher Lernstand') + '</strong>' +
          '<span class="coach-prof-pill">' + esc(lvShow) + ' · ' + esc(goalObj.de) + '</span>' +
          viLine((firstName ? 'Chào mừng ' + firstName + ' quay lại! ' : '') + 'Mục tiêu: ' + goalObj.vi + ' (' + lvShow + ').') +
        '</p>' +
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
              '<p>Melde dich mit Google an, damit ich mir deinen Fortschritt für das nächste Mal dauerhaft merke.' +
                viLine('Đăng nhập Google để lưu lại tiến độ và gợi ý chính xác hơn ở lần học sau.') +
              '</p>' +
              '<button type="button" class="btn btn-google btn-sm" id="btnCoachGoogle">Mit Google anmelden</button>' +
            '</div>'
          : '') +
        '<div class="coach-mini-links">' +
          '<button type="button" class="coach-link-btn" id="btnCoachEditProf">Ziel &amp; Niveau ändern</button>' +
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
      return '<div class="coach-msg"><p>Wähle einen Lernbereich, um passende Tipps zu sehen.</p></div>';
    }

    return (
      '<div class="coach-msg">' +
        '<div class="coach-tip-head">' +
          '<span class="badge">' + esc(g.badge) + '</span>' +
          '<h3>' + esc(g.title) + '</h3>' +
          '<p>' + esc(g.goal) + '</p>' +
          viLine(meta.viTip) +
        '</div>' +
        '<div class="coach-tip-sec">' +
          '<h4>✓ So gehst du vor</h4>' +
          '<ol>' + (g.dos || []).map(d => '<li>' + esc(d) + '</li>').join('') + '</ol>' +
        '</div>' +
        '<div class="coach-tip-sec is-avoid">' +
          '<h4>✕ Bitte vermeiden</h4>' +
          '<ul>' + (g.donts || []).map(d => '<li>' + esc(d) + '</li>').join('') + '</ul>' +
        '</div>' +
        (g.tip ? '<div class="coach-tip-note"><strong>Profi-Tipp:</strong> ' + esc(g.tip) + '</div>' : '') +
      '</div>'
    );
  }

  function renderPanel() {
    const panel = document.getElementById('coachPanel');
    if (!panel) return;
    const key = resolveAreaKey(currentView);
    const meta = AREA_META[key] || AREA_META.hub;
    const isOb = activeTab === 'onboard';

    panel.innerHTML =
      '<div class="coach-head">' +
        '<div class="coach-head-id">' +
          '<span class="coach-head-ico">' + customIconHtml + '</span>' +
          '<div><strong>Lern-Coach</strong><small>' + esc(meta.de) + (showVi ? ' · ' + esc(meta.vi) : '') + '</small></div>' +
        '</div>' +
        '<div class="coach-head-acts">' +
          '<button type="button" class="coach-vn-btn' + (showVi ? ' is-on' : '') + '" id="btnCoachVn" title="Vietnamesisch ein-/ausblenden">' +
            (showVi ? 'VN ausblenden' : 'VN einblenden') +
          '</button>' +
          '<button type="button" class="coach-x-btn" id="btnCoachClose" aria-label="Schließen">✕</button>' +
        '</div>' +
      '</div>' +
      (!isOb
        ? '<div class="coach-tabs" role="tablist">' +
            '<button type="button" role="tab" aria-selected="' + (activeTab === 'plan') + '" class="' + (activeTab === 'plan' ? 'is-active' : '') + '" data-ctab="plan">Mein Plan</button>' +
            '<button type="button" role="tab" aria-selected="' + (activeTab === 'tip') + '" class="' + (activeTab === 'tip' ? 'is-active' : '') + '" data-ctab="tip">Tipp für hier</button>' +
          '</div>'
        : '') +
      '<div class="coach-body">' +
        (activeTab === 'onboard' ? renderOnboardingBody() : (activeTab === 'tip' ? renderTipBody() : renderPlanBody())) +
      '</div>';

    // Wire common buttons
    const bClose = document.getElementById('btnCoachClose');
    if (bClose) bClose.onclick = closePanel;
    const bVn = document.getElementById('btnCoachVn');
    if (bVn) {
      bVn.onclick = () => {
        showVi = !showVi;
        try { localStorage.setItem(VN_PREF_KEY, showVi ? '1' : '0'); } catch (e) {}
        renderPanel();
      };
    }
    panel.querySelectorAll('[data-ctab]').forEach(b => {
      b.onclick = () => { activeTab = b.dataset.ctab; renderPanel(); };
    });

    // Wire onboarding buttons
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
        if (cur) draftProfile = { level: cur.level || 'A2', goal: cur.goal || 'basics', skill: cur.skill || 'grammatik' };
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
      bInstall.onclick = () => { closePanel(); apiRef.openQrAppModal(); };
    }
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
    if (key !== 'hub' && key !== lastNudgedKey) {
      lastNudgedKey = key;
      const meta = AREA_META[key] || AREA_META.hub;
      showBubble('Tipp für ' + meta.de + ' →', 'Mẹo học ' + meta.vi);
    }
  }

  function setIcon(svgOrHtml) {
    if (!svgOrHtml) return;
    customIconHtml = svgOrHtml;
    const ico = document.getElementById('coachFabIco');
    if (ico) ico.innerHTML = customIconHtml;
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

    // First-visit onboarding or returning logged-in briefing
    setTimeout(() => {
      const prof = getProfile();
      let dismissed = false;
      try { dismissed = sessionStorage.getItem(DISMISS_ONBOARD_KEY) === '1'; } catch (e) {}
      if (!prof && !dismissed) {
        onboardStep = 0;
        openPanel('onboard');
      } else if (prof) {
        refreshActivity();
        const u = getUser();
        if (u) {
          showBubble('Willkommen zurück! Lernstand ansehen →', 'Xem tiến độ & gợi ý học hôm nay');
        }
      }
    }, 650);
  }

  return {
    init,
    onViewChange,
    open: openPanel,
    close: closePanel,
    setIcon
  };
})();
