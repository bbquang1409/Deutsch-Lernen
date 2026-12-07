/* ==========================================================================
   Deutsch-Lernen Studio v2 — An · Deine Lernassistentin
   - Deep Luminous Azure Glassmorphism UI + fly-back-to-corner close animation
   - Compact, zero-clutter layout (direct action buttons to jump to full pages)
   - 6 emotional expressions (neutral, surprised, happy, sad, thinking, thumbsup)
   - Onboarding asks user's preferred name (never falls back to raw email)
   - Bilingual DE / Vietnamese search directly inside An
   - Clear "Vietnamesisch einblenden / ausblenden" toggle (hidden by default)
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
    hub: { de: 'Startseite', vi: 'Trang chủ', viTip: 'Chọn 1–2 kỹ năng để luyện 15–20 phút mỗi ngày thay vì làm dàn trải.' },
    grammatik: { de: 'Grammatik · Regeln & Übungen', vi: 'Ngữ pháp · Quy tắc & Bài tập', viTip: 'Chọn trình độ A1–B2 rồi đi đúng 4 bước: Verstehen → Übungen → Praxis → Schnelltest.' },
    'gram-topic': { de: 'Grammatik · Übung', vi: 'Ngữ pháp · Luyện tập', viTip: 'Xem minh họa màu sắc trước, làm từng khối bài tập rồi chốt bằng Schnelltest không gợi ý.' },
    'gram-interaktiv': { de: 'Grammatik · Interaktiv', vi: 'Ngữ pháp · Tương tác trực quan', viTip: 'Khám phá 4 phòng thí nghiệm trực quan (tiền tố tách, đuôi tính từ ICE, đồng hồ, đại từ) — bấm tương tác và nghe giọng đọc Đức.' },
    wortschatz: { de: 'Wortschatz · Themen & Übungen', vi: 'Từ vựng · Chủ đề & Bài tập', viTip: 'Học danh từ kèm mạo từ (der/die/das), đoán nghĩa trước khi hiện tiếng Việt, đánh dấu ☆ từ khó.' },
    'wort-topic': { de: 'Wortschatz · Übung', vi: 'Từ vựng · Luyện tập', viTip: 'Đi từ thẻ từ → điền khuyết → nối cặp → ô chữ để nhớ sâu từ vựng trong ngữ cảnh.' },
    lesen: { de: 'Lesen · Texte', vi: 'Đọc hiểu · Bài đọc', viTip: 'Đọc lướt nắm ý chính trước, sau đó đọc câu hỏi bên phải rồi tìm đúng đoạn chứa thông tin bên trái.' },
    'lesen-pruefung': { de: 'Lesen · Prüfungssimulator', vi: 'Đọc hiểu · Thi thử', viTip: 'Làm trọn đề theo đồng hồ đếm ngược, chỉ kiểm tra lời giải sau khi nộp bài.' },
    hoeren: { de: 'Hören · Training', vi: 'Nghe hiểu · Luyện nghe', viTip: 'Đọc trước câu hỏi rồi mới bấm nghe; bước 1 nghe ý chính, bước 2 nghe chi tiết, bước 3 mới mở lời thoại.' },
    diktat: { de: 'Hören · Diktat', vi: 'Nghe hiểu · Chính tả', viTip: 'Nghe trọn đoạn trước, rồi nghe từng câu; chú ý chữ hoa danh từ, umlaut (ä/ö/ü) và ß.' },
    'hoeren-pruefung': { de: 'Hören · Prüfungssimulator', vi: 'Nghe hiểu · Thi thử', viTip: 'Chú ý số lần nghe (1× hoặc 2×) đúng chuẩn Goethe / telc / ÖSD, đọc câu hỏi trước khi bấm phát.' },
    schreiben: { de: 'Schreiben · Prüfung & Ideen', vi: 'Luyện viết · Đề thi & Ý tưởng', viTip: 'Bám sát đủ mọi Leitpunkte của đề, giữ đúng ngôi xưng hô (du / Sie) trước khi xem bài mẫu.' },
    'schreiben-werkstatt': { de: 'Schreiben · Schreibwerkstatt', vi: 'Luyện viết · Dịch Việt → Đức', viTip: 'Dịch từng câu bám theo quy tắc ngữ pháp & trật tự từ Te·Mo·Lo; chú ý viết đúng umlaut (ä/ö/ü).' },
    sprechen: { de: 'Sprechen · Phonetik', vi: 'Luyện nói · Phát âm', viTip: 'Luyện từng cặp âm dễ nhầm (ch/sch, ü/u, ö/o), nghe kỹ âm mẫu và đọc to theo.' },
    phonetik: { de: 'Sprechen · Phonetik', vi: 'Luyện nói · Phát âm', viTip: 'Luyện từng cặp âm dễ nhầm (ch/sch, ü/u, ö/o), nghe mẫu và tự ghi âm so sánh.' },
    shadowing: { de: 'Sprechen · Shadowing', vi: 'Luyện nói · Shadowing', viTip: 'Bật 0,85× nếu câu dài, nói đuổi ngay theo giọng mẫu để cải thiện nhịp điệu và ngữ điệu.' },
    'sprechen-aufnehmen': { de: 'Sprechen · Meine Stimme', vi: 'Luyện nói · Ghi âm', viTip: 'Tự ghi âm giọng nói của bạn theo chủ đề rồi nghe lại để phát hiện lỗi phát âm và ngữ điệu.' },
    spiele: { de: 'Spiele · Lernspiele', vi: 'Trò chơi từ vựng', viTip: 'Chơi sau khi học bài chính để luyện phản xạ nhanh từ vựng (có thể đấu online ở Wort-Paar).' },
    raetsel: { de: 'Wortschatz · Rätsel', vi: 'Từ vựng · Đố vui & Ô chữ', viTip: 'Đoán từ dựa trên gợi ý tiếng Đức trước khi mở đáp án để rèn tư duy bằng tiếng Đức.' },
    sonstiges: { de: 'Sonstiges · Extras', vi: 'Mục mở rộng · Thành ngữ & Biểu đạt', viTip: 'Kho thành ngữ (Redewendungen), thang từ đồng nghĩa và mẫu câu thảo luận B2.' },
    results: { de: 'Meine Ergebnisse · Verlauf', vi: 'Kết quả · Lịch sử học', viTip: 'Theo dõi tỷ lệ đúng theo từng kỹ năng để biết mảng nào cần ưu tiên ôn lại.' },
    merkbox: { de: 'Meine Ergebnisse · Gespeichert', vi: 'Kết quả · Đã lưu để xem lại', viTip: 'Mọi từ đánh dấu ☆ và câu làm sai đều ở đây; chuyển sang „Lernkarten“ để tự kiểm tra.' }
  };

  const SUB_GUIDES = {
    'gram-interaktiv': {
      badge: 'Grammatik · Interaktiv',
      title: 'Interaktive Grammatik-Labore',
      goal: 'Erlebe schwierige Grammatik visuell statt trocken auswendig zu lernen — mit Bildern, ICE-Zug, Uhr und echten Sprechern.',
      dos: [
        'Probiere alle interaktiven Schalter und hör dir die Beispielsätze laut an.',
        'Löse am Ende jedes Labors die eingebauten Übungen, um die Regel aktiv zu testen.'
      ],
      donts: [
        'Klicke nicht nur durch die Animationen, ohne die kurzen Aufgaben mitzumachen.'
      ],
      tip: 'Ideal für schwierige Stolpersteine wie trennbare Präfixe, Adjektivendungen und Uhrzeiten.'
    },
    'hoeren-pruefung': {
      badge: 'Hören · Prüfungssimulator',
      title: 'Realistische Hörprüfung (Goethe / telc / ÖSD)',
      goal: 'Simuliere echte Prüfungsbedingungen mit originaler Abspielanzahl (1× oder 2× hören) und vollständigen Modelltests.',
      dos: [
        'Lies zuerst alle Aufgaben eines Teils in Ruhe durch, bevor du auf Play drückst.',
        'Nutze das Transkript erst nach der Auswertung, um verpasste Stellen nachzuhören.'
      ],
      donts: [
        'Brich nicht nach einem verpassten Detail ab — bleib im Fluss der Aufnahme.'
      ],
      tip: 'Alle falschen Prüfungsfragen landen automatisch in „Gespeichert“ zum Wiederholen.'
    },
    'lesen-pruefung': {
      badge: 'Lesen · Prüfungssimulator',
      title: 'Prüfungstraining Lesen mit Timer',
      goal: 'Trainiere genaues Lesen unter realistischem Zeitdruck für A2, B1 und B2.',
      dos: [
        'Markiere beim Lesen Schlüsselwörter und prüfe Aussagen streng am Text.',
        'Achte auf Signalwörter wie „immer“, „nur“, „kaum“ oder „nicht mehr“.'
      ],
      donts: [
        'Rate nicht nach allgemeinem Weltwissen — nur der Text zählt.'
      ],
      tip: 'Nach dem Abgeben kannst du jede Antwort direkt mit der Textstelle vergleichen.'
    },
    'schreiben-werkstatt': {
      badge: 'Schreiben · Schreibwerkstatt',
      title: 'Satzbau & Übersetzen (VN → DE)',
      goal: 'Übe gezielt deutsche Satzstellung (Verb auf Position 2, Nebensatz, Te·Mo·Lo) anhand von 200 Alltagssätzen.',
      dos: [
        'Schreibe zuerst deinen eigenen Satz und prüfe sofort Wort für Wort.',
        'Achte besonders auf Umlaute (ä/ö/ü), da z. B. „möchte“ und „mochte“ unterschiedliche Bedeutungen haben.'
      ],
      donts: [
        'Klicke nicht sofort auf „Musterlösung“, sondern probiere erst selbst.'
      ],
      tip: 'Wenn deine Variante grammatisch korrekt ist, kannst du sie mit „Meine Variante ist richtig“ werten.'
    },
    'sprechen-aufnehmen': {
      badge: 'Sprechen · Meine Stimme',
      title: 'Freies Sprechen aufnehmen & prüfen',
      goal: 'Sprich zu typischen Prüfungs- und Alltagsthemen und höre deine eigene Aufnahme kritisch an.',
      dos: [
        'Sprich in ganzen Sätzen und nutze Redemittel zum Strukturieren (zuerst, außerdem, meiner Meinung nach).',
        'Höre dir deine Aufnahme einmal an und achte auf Aussprache, Pausen und Verbposition.'
      ],
      donts: [
        'Lies nicht nur stumm mit — echtes Lautsprechen baut Sprechsicherheit auf.'
      ],
      tip: 'Wiederhole dieselbe Antwort ein zweites Mal flüssiger — der Fortschritt ist sofort hörbar.'
    },
    sonstiges: {
      badge: 'Sonstiges · Extras',
      title: 'Ausdruck, Redewendungen & Redemittel',
      goal: 'Verfeinere dein Deutsch auf B1–B2 mit authentischen Idiomen, Synonym-Leitern und Diskussions-Redemitteln.',
      dos: [
        'Wähle pro Sitzung 3–5 Ausdrücke aus und baue damit eigene Beispielsätze.',
        'Vergleiche Umgangssprache und gehobene Sprache für Beruf und Prüfung.'
      ],
      donts: [
        'Versuche nicht, alle 50 Redewendungen an einem Tag auswendig zu lernen.'
      ],
      tip: 'Besonders hilfreich vor mündlichen B2-Prüfungen und Diskussionen.'
    }
  };

  const GOAL_LABELS = {
    exam: { de: 'Prüfung (Goethe / telc / ÖSD)', vi: 'Luyện thi chứng chỉ' },
    work: { de: 'Alltag & Beruf', vi: 'Giao tiếp & Công việc' },
    basics: { de: 'Grundlagen festigen', vi: 'Củng cố nền tảng' }
  };

  const SKILL_OPTIONS = [
    { id: 'grammatik', de: 'Grammatik', vi: 'Ngữ pháp' },
    { id: 'wortschatz', de: 'Wortschatz', vi: 'Từ vựng' },
    { id: 'hoeren', de: 'Hören', vi: 'Nghe hiểu' },
    { id: 'lesen', de: 'Lesen', vi: 'Đọc hiểu' },
    { id: 'schreiben', de: 'Schreiben', vi: 'Luyện viết' },
    { id: 'sprechen', de: 'Sprechen', vi: 'Luyện nói' }
  ];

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
  let onboardStep = 0;
  let draftProfile = { name: '', level: 'A2', goal: 'basics', skill: 'grammatik' };
  let searchQuery = '';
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

  function resolveAreaKey(view) {
    const v = String(view || 'hub');
    const st = apiRef && apiRef.st ? apiRef.st : {};
    if (v === 'gram-praefixe' || v === 'gram-lab' || (v === 'grammatik' && st.gramLevel === 'interaktiv')) return 'gram-interaktiv';
    if (v === 'gram-topic') return 'gram-topic';
    if (v === 'grammatik') return 'grammatik';
    if (v === 'wort-topic') return 'wort-topic';
    if (v.startsWith('wort')) return 'wortschatz';
    if (v === 'schreiben-werkstatt') return 'schreiben-werkstatt';
    if (v.startsWith('schr')) return 'schreiben';
    if (v === 'hoer-exam' || v === 'hoer-exam-a2b1' || (v === 'hoeren' && st.hoerTab === 'pruefung')) return 'hoeren-pruefung';
    if (v === 'diktat-lesson' || (v === 'hoeren' && st.hoerTab === 'diktat')) return 'diktat';
    if (v.startsWith('hoer')) return 'hoeren';
    if (v === 'lesen' || v === 'lesen-item') {
      const prTab = document.querySelector('#app .mode-tab.is-active');
      if (prTab && /prüfung/i.test(prTab.textContent || '')) return 'lesen-pruefung';
      return 'lesen';
    }
    if (v === 'sprechen') {
      const spTab = document.querySelector('#app .mode-tab.is-active, #app .pill-bar button.is-active');
      const txt = spTab ? (spTab.textContent || '').toLowerCase() : '';
      if (txt.includes('shadow')) return 'shadowing';
      if (txt.includes('stimme') || txt.includes('aufnehm')) return 'sprechen-aufnehmen';
      return 'phonetik';
    }
    if (v.startsWith('phon')) return 'phonetik';
    if (v.startsWith('shadow')) return 'shadowing';
    if (v.startsWith('spiele')) return 'spiele';
    if (v.startsWith('raetsel')) return 'raetsel';
    if (v === 'sonstiges') return 'sonstiges';
    if (v === 'merkbox') return 'merkbox';
    if (v === 'results') return 'results';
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

  // Never show raw email address as display name — use self-entered name or Google profile display name only
  function getDisplayName() {
    const prof = getProfile();
    if (prof && prof.name) {
      const pn = String(prof.name).trim();
      if (pn && !pn.includes('@')) return pn;
    }
    const u = getUser();
    if (u) {
      const candidate = String(u.fullName || (u.name && !String(u.name).includes('@') ? u.name : '') || '').trim();
      if (candidate && !candidate.includes('@') && candidate !== 'Lernende/r') {
        return candidate;
      }
    }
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
      if (qNorm.includes(viKey) || (viKey.includes(qNorm) && qNorm.length >= 3)) {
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
        if (hits.length >= 6) break;
      }
    }
    return hits.slice(0, 6);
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

  function showBubble(text, viSub, durationMs) {
    ensureShell();
    const bubble = document.getElementById('coachBubble');
    const dot = document.getElementById('coachFabDot');
    const fab = document.getElementById('coachFab');
    if (!bubble || panelOpen) return;
    bubble.innerHTML =
      '<span class="coach-bubble-name">An · Tipp</span>' +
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
    }, durationMs || 7000);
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
    const dock = document.getElementById('coachDock');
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
    if (dock) dock.classList.add('is-panel-open');
    if (fab) fab.setAttribute('aria-expanded', 'true');
    if (!rowsLoaded) refreshActivity();
    renderPanel();
  }

  function closePanel() {
    if (!panelOpen || isClosing) return;
    isClosing = true;
    panelOpen = false;

    const panel = document.getElementById('coachPanel');
    const backdrop = document.getElementById('coachBackdrop');
    const fab = document.getElementById('coachFab');
    const dock = document.getElementById('coachDock');
    if (fab) fab.setAttribute('aria-expanded', 'false');

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!panel || !fab || reduceMotion) {
      if (panel) { panel.hidden = true; panel.classList.remove('is-welcome-modal'); }
      if (backdrop) { backdrop.hidden = true; backdrop.classList.remove('is-strong'); }
      if (dock) dock.classList.remove('is-panel-open');
      isClosing = false;
      return;
    }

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
      if (dock) dock.classList.remove('is-panel-open');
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
    lastNudgedKey = '';
    closePanel();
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
    setTimeout(() => onViewChange(apiRef.st.view), 420);
  }

  function speechRow(innerHtml) {
    return '<div class="coach-speech-box is-solo">' + innerHtml + '</div>';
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
          '<div class="coach-ob-banner">' +
            '<span class="coach-ob-rect">' + renderAvatar('neutral') + '</span>' +
            '<div class="coach-ob-banner-txt">' +
              '<h2>Hallo, ich bin An – deine Assistentin hier.</h2>' +
              viLine('Xin chào, mình là An – trợ lý học tiếng Đức của bạn tại đây.') +
            '</div>' +
          '</div>' +
          '<div class="coach-ob-qblock">' +
            '<label class="coach-ob-label" for="coachNameInp">Wie darf ich dich nennen?' +
              viLine('Mình có thể gọi bạn là gì?') +
            '</label>' +
            '<div class="coach-name-field">' +
              '<input type="text" class="coach-name-inp" id="coachNameInp" maxlength="32" value="' + esc(draftProfile.name || '') + '" placeholder="Dein Vorname (optional)">' +
            '</div>' +
          '</div>' +
          '<div class="coach-ob-qblock">' +
            '<div class="coach-ob-label">Welches Niveau hast du aktuell?' +
              viLine('Trình độ tiếng Đức hiện tại của bạn ở mức nào?') +
            '</div>' +
            '<div class="coach-chips is-center">' +
              ['A1', 'A2', 'B1', 'B2', 'Unsicher'].map(lv =>
                '<button type="button" class="coach-chip' + (draftProfile.level === lv ? ' is-active' : '') + '" data-ob-lv="' + lv + '">' +
                  (lv === 'Unsicher' ? 'Noch unsicher' : lv) +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="coach-btn-ghost" id="btnCoachSkip">Später</button>' +
            '<button type="button" class="coach-btn-glow" id="btnCoachNext0">Weiter →</button>' +
          '</div>' +
          stepDots +
        '</div>'
      );
    }
    if (onboardStep === 1) {
      const nm = draftProfile.name ? ', ' + esc(draftProfile.name) : '';
      return (
        '<div class="coach-ob-wrap">' +
          '<div class="coach-ob-banner">' +
            '<span class="coach-ob-rect">' + renderAvatar('neutral') + '</span>' +
            '<div class="coach-ob-banner-txt">' +
              '<h2>Was ist dein Hauptziel' + nm + '?</h2>' +
              viLine('Mục tiêu chính khi học tiếng Đức của bạn là gì?') +
            '</div>' +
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
            '<button type="button" class="coach-btn-ghost" id="btnCoachBack1">← Zurück</button>' +
            '<button type="button" class="coach-btn-glow" id="btnCoachNext1">Weiter →</button>' +
          '</div>' +
          stepDots +
        '</div>'
      );
    }
    if (onboardStep === 2) {
      return (
        '<div class="coach-ob-wrap">' +
          '<div class="coach-ob-banner">' +
            '<span class="coach-ob-rect">' + renderAvatar('neutral') + '</span>' +
            '<div class="coach-ob-banner-txt">' +
              '<h2>Womit möchtest du starten?</h2>' +
              viLine('Bạn muốn cải thiện kỹ năng nào trước tiên?') +
            '</div>' +
          '</div>' +
          '<div class="coach-chips is-center">' +
            SKILL_OPTIONS.map(s =>
              '<button type="button" class="coach-chip' + (draftProfile.skill === s.id ? ' is-active' : '') + '" data-ob-skill="' + s.id + '">' +
                esc(s.de) + (showVi ? ' · ' + esc(s.vi) : '') +
              '</button>'
            ).join('') +
          '</div>' +
          '<div class="coach-ob-foot">' +
            '<button type="button" class="coach-btn-ghost" id="btnCoachBack2">← Zurück</button>' +
            '<button type="button" class="coach-btn-glow" id="btnCoachFinish">Startplan erstellen ✓</button>' +
          '</div>' +
          stepDots +
        '</div>'
      );
    }

    const lvShow = draftProfile.level === 'Unsicher' ? 'A1' : draftProfile.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === draftProfile.skill) || SKILL_OPTIONS[0];
    const nm = draftProfile.name ? ', ' + esc(draftProfile.name) : '';
    return (
      '<div class="coach-ob-wrap">' +
        '<div class="coach-ob-banner">' +
          '<span class="coach-ob-rect">' + renderAvatar('neutral') + '</span>' +
          '<div class="coach-ob-banner-txt">' +
            '<h2>Dein Startplan steht' + nm + '!</h2>' +
            '<p style="margin:3px 0 0;font-size:12.5px">Niveau <strong>' + esc(lvShow) + '</strong> · Fokus <strong>' + esc(skObj.de) + '</strong></p>' +
            viLine('Trình độ ' + lvShow + ' · Ưu tiên ' + skObj.vi) +
          '</div>' +
        '</div>' +
        (!u
          ? '<div class="coach-glass-card">' +
              '<p><strong>Mit Google anmelden</strong> — so bleibt dein Lernstand auf allen Geräten gespeichert (ohne Konto nur auf diesem Gerät).' +
                viLine('Đăng nhập Google để lưu tiến độ trên mọi thiết bị (nếu không chỉ lưu tạm trên máy này).') +
              '</p>' +
              '<button type="button" class="btn btn-google btn-sm" id="btnCoachGoogle">Mit Google anmelden</button>' +
            '</div>'
          : '') +
        '<div class="coach-actions">' +
          '<button type="button" class="coach-btn-glow" id="btnCoachStartNow">Jetzt mit ' + esc(skObj.de) + ' (' + esc(lvShow) + ') starten →</button>' +
          '<button type="button" class="coach-btn-ghost" id="btnCoachToPlan">Erst die Übersicht ansehen</button>' +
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
            '<strong>Hallo, ich bin An!</strong><p style="margin:4px 0 0;font-size:12.5px;color:#3b5885">In 3 Klicks erstelle ich deinen Lernplan.' +
              viLine('Chỉ cần 3 bước chọn nhanh để An tạo lộ trình cho bạn.') +
            '</p>'
          ) +
          '<div class="coach-actions">' +
            '<button type="button" class="coach-btn-glow" id="btnCoachStartOb">Lernplan einrichten →</button>' +
          '</div>' +
        '</div>'
      );
    }

    const lvShow = prof.level === 'Unsicher' ? 'A1' : prof.level;
    const skObj = SKILL_OPTIONS.find(s => s.id === prof.skill) || SKILL_OPTIONS[0];
    const goalObj = GOAL_LABELS[prof.goal] || GOAL_LABELS.basics;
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

    let summaryLineDe = 'Starte heute mit 10 Min. ' + skObj.de + ' (' + lvShow + ').';
    let summaryLineVi = 'Bắt đầu hôm nay với 10 phút ' + skObj.vi + ' (' + lvShow + ').';
    if (stat.last) {
      const lastArea = (AREA_META[stat.last.area] && AREA_META[stat.last.area].de) || stat.last.area;
      const lastScore = typeof stat.last.pct === 'number' ? ' · ' + stat.last.pct + ' %' : '';
      summaryLineDe = 'Zuletzt: ' + lastArea + lastScore +
        (stat.savedCnt > 0 ? ' · ' + stat.savedCnt + ' gespeichert' : '');
      summaryLineVi = 'Gần nhất: ' + lastArea + lastScore +
        (stat.savedCnt > 0 ? ' · ' + stat.savedCnt + ' mục chờ ôn' : '');
    }

    const greetingHtml =
      '<strong>' + (firstName ? 'Hallo, ' + esc(firstName) + '! Weiterlernen?' : 'Hallo! Weiterlernen?') + '</strong>' +
      '<div class="coach-pill-row"><span class="coach-prof-pill">' + esc(lvShow) + ' · ' + esc(goalObj.de) + '</span></div>' +
      '<div class="coach-sub-stat">' + esc(summaryLineDe) + '</div>' +
      viLine(summaryLineVi);

    return (
      '<div class="coach-msg">' +
        speechRow(greetingHtml, planMood) +
        '<div class="coach-actions">' +
          '<button type="button" class="coach-btn-glow" data-coach-go="' + esc(suggestArea) + '" data-coach-lv="' + esc(lvShow) + '">' +
            'Empfohlen: ' + esc(suggestMeta.de) + ' (' + esc(lvShow) + ') →' +
          '</button>' +
          (stat.savedCnt > 0
            ? '<button type="button" class="coach-btn-ghost" data-coach-go="merkbox">Gespeichert wiederholen (' + stat.savedCnt + ')</button>'
            : '<button type="button" class="coach-btn-ghost" data-coach-go="results">Meine Ergebnisse öffnen</button>') +
          (!u ? '<button type="button" class="coach-btn-ghost" id="btnCoachGoogle">Mit Google anmelden</button>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderTipBody() {
    const key = resolveAreaKey(currentView);
    const g = SUB_GUIDES[key] || ((window.DLTutorial && window.DLTutorial.getGuide) ? window.DLTutorial.getGuide(currentView) : null);
    const meta = AREA_META[key] || AREA_META.hub;

    if (!g) {
      return '<div class="coach-msg">' + speechRow('<strong>Wähle einen Lernbereich</strong><div class="coach-sub-stat">Dann gebe ich dir den passenden Tipp!</div>', 'thinking') + '</div>';
    }

    const dos = (g.dos || []).slice(0, 3);
    const donts = (g.donts || []).slice(0, 2);
    return (
      '<div class="coach-msg">' +
        speechRow(
          '<strong>' + esc(g.title) + '</strong>' +
          '<div class="coach-sub-stat">' + esc(g.goal) + '</div>' +
          viLine(meta.viTip),
          'thinking'
        ) +
        '<div class="coach-glass-card">' +
          '<ul class="coach-compact-list">' +
            dos.map(d => '<li>✓ ' + esc(d) + '</li>').join('') +
            donts.map(d => '<li class="is-avoid">✕ ' + esc(d) + '</li>').join('') +
            (g.tip ? '<li><strong>Tipp:</strong> ' + esc(g.tip) + '</li>' : '') +
          '</ul>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSearchBlock() {
    const hits = runCoachSearch(searchQuery);
    return (
      '<div class="coach-search-wrap">' +
        '<div class="coach-search-box">' +
          '<span class="coach-search-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>' +
          '<input type="search" class="coach-search-inp" id="coachSearchInp" value="' + esc(searchQuery) + '" placeholder="' + (showVi ? 'Tìm bài bằng tiếng Đức hoặc tiếng Việt …' : 'Suchen (Deutsch / Vietnamesisch) …') + '">' +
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
                : '<div class="coach-speech-box" style="font-size:12.5px">Keine Treffer für „' + esc(searchQuery) + '“.' + viLine('Thử từ ngắn hơn (ví dụ: quá khứ, Dativ, nghe, gia đình).') + '</div>') +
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

    panel.innerHTML =
      '<div class="coach-sheet-handle" aria-hidden="true"></div>' +
      '<div class="coach-head' + (isOb ? ' is-ob-head' : '') + '">' +
        (!isOb
          ? '<div class="coach-head-id">' +
              '<span class="coach-head-ico">' + renderAvatar('neutral') + '</span>' +
              '<div><strong>An · Assistentin</strong><small>' + esc(meta.de) + (showVi ? ' · ' + esc(meta.vi) : '') + '</small></div>' +
            '</div>'
          : '<div></div>') +
        '<div class="coach-head-acts">' +
          '<button type="button" class="coach-vn-pill' + (showVi ? ' is-on' : '') + '" id="btnCoachVn" role="switch" aria-checked="' + showVi + '" title="' + (showVi ? 'Vietnamesisch ausblenden' : 'Vietnamesisch einblenden') + '">' +
            '<span>Vietnamesisch</span>' +
            '<span class="coach-vn-switch" aria-hidden="true"><i class="coach-vn-knob"></i></span>' +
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
      '</div>' +
      (!isOb
        ? '<div class="coach-foot-bar">' +
            '<button type="button" class="coach-foot-link" id="btnCoachEditProf">Profil ändern</button>' +
            (!isStandalonePwa() ? '<button type="button" class="coach-foot-link" id="btnCoachInstall">Auf Startbildschirm speichern</button>' : '') +
          '</div>'
        : '');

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
        const cleanName = String(draftProfile.name || '').trim();
        draftProfile.name = cleanName.includes('@') ? '' : cleanName;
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
        draftProfile = {
          name: (cur && cur.name && !cur.name.includes('@')) ? cur.name : getDisplayName(),
          level: (cur && cur.level) || 'A2',
          goal: (cur && cur.goal) || 'basics',
          skill: (cur && cur.skill) || 'grammatik'
        };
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
    panel.querySelectorAll('[data-coach-go]').forEach(b => {
      b.onclick = () => navigateToSkill(b.dataset.coachGo, b.dataset.coachLv);
    });
  }

  function onViewChange(view) {
    currentView = view || 'hub';
    const key = resolveAreaKey(currentView);
    ensureShell();
    if (panelOpen) {
      renderPanel();
      return;
    }
    const dot = document.getElementById('coachFabDot');
    if (key === 'hub') {
      if (dot) dot.hidden = true;
      return;
    }
    if ((key === 'merkbox' || key === 'results') && getSavedCount() >= 10 && key !== lastNudgedKey) {
      lastNudgedKey = key;
      const cnt = getSavedCount();
      setMood('surprised', 6500);
      showBubble('Oh, schon ' + cnt + ' Einträge zum Wiederholen!', 'Ồ, đã có ' + cnt + ' mục lưu chờ ôn!', 7000);
      return;
    }
    if (key !== lastNudgedKey) {
      lastNudgedKey = key;
      const meta = AREA_META[key] || AREA_META.hub;
      if (['grammatik', 'raetsel', 'lesen', 'schreiben'].includes(key)) {
        setMood('thinking', 6500);
      }
      showBubble('Anleitung & Tipp: ' + meta.de + ' →', 'Mẹo học ' + meta.vi + ' (bấm để xem)', 7000);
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
      showBubble('Stark! ' + pct + ' % richtig — weiter so!', 'Xuất sắc! ' + pct + '% đúng!');
    } else if (pct >= 60) {
      setMood('thumbsup', 6000);
      showBubble('Gut gemacht! ' + pct + ' % richtig.', 'Làm tốt lắm! Đạt ' + pct + '%.');
    } else {
      setMood('sad', 6500);
      showBubble('Nicht schlimm (' + pct + ' %) — unter „Gespeichert“ üben.', 'Đừng nản (' + pct + '%) — ôn lại trong mục „Gespeichert“ nhé.');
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
        const curKey = resolveAreaKey(currentView);
        if (curKey !== 'hub') {
          lastNudgedKey = '';
          onViewChange(currentView);
        } else {
          const fname = getDisplayName();
          if (getUser() || fname) {
            showBubble(
              fname ? 'Hallo, ' + fname + '! Weiterlernen?' : 'Hallo! Weiterlernen?',
              'Xem tiến độ & gợi ý học hôm nay',
              6000
            );
          }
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
