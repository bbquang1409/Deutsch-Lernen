/* ==========================================================================
   Deutsch-Lernen Studio v2 — Google Auth, Activity Tracking & Lehrer-Dashboard
   Backend: Supabase (Auth Google OAuth + RLS dl_activity_logs + RPC)
   - Guests (anon): local history + server-side log via dl_log_activity RPC
   - Logged-in learners: Google Sign-In + own cloud history (Meine Ergebnisse)
   - Admin (baoquang@gmail.com): full Lehrer-Dashboard (all learners + guests)
   ========================================================================== */
window.DLTracking = (function () {
  'use strict';

  const DEFAULT_CFG = {
    url: 'https://vaojcbqvxubeckaedbfn.supabase.co',
    anonKey: 'sb_publishable_2JeMwCrxuFXoDDeVqlnGDg_6eOw2Efk'
  };
  const ADMIN_EMAIL = 'baoquang@gmail.com';
  const ADMIN_EMAILS = ['baoquang@gmail.com', 'baoquangbbq@gmail.com'];
  // Freigeschaltete E-Mails für den privaten C1-Bereich (bei Bedarf weitere Lernende ergänzen):
  const C1_ALLOWED_EMAILS = ['baoquang@gmail.com', 'baoquangbbq@gmail.com'];
  const GUEST_KEY = 'dl_studio_v2_guest_id';
  const LOCAL_LOG_KEY = 'dl_studio_v2_local_logs';

  const GOOGLE_G_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';

  const AREA_LABELS = {
    grammatik: 'Grammatik',
    wortschatz: 'Wortschatz',
    lesen: 'Lesen',
    hoeren: 'Hören',
    schreiben: 'Schreiben',
    phonetik: 'Phonetik',
    sprechen: 'Sprechen',
    spiele: 'Spiele',
    raetsel: 'Rätsel',
    merkbox: 'Gespeichert'
  };

  const ACTION_LABELS = {
    open: 'Geöffnet',
    check: 'Übung',
    test: 'Schnelltest',
    exam: 'Prüfung',
    diktat: 'Diktat',
    finish: 'Abgeschlossen'
  };

  let sb = null;
  let currentUser = null;
  let authReady = false;
  let authListeners = [];
  let lastOpenStamp = {};

  // Ephemeral UI state for Results & Admin views
  const ui = {
    resArea: 'all',
    resRows: null,
    resLoading: false,
    resErr: '',

    admType: 'all',     // all | google | guest
    admArea: 'all',
    admLevel: 'all',
    admSearch: '',
    admActor: '',       // selected email or guest_id
    admRows: null,
    admLoading: false,
    admErr: ''
  };

  function getGuestId() {
    try {
      let gid = localStorage.getItem(GUEST_KEY);
      if (!gid) {
        const rand = Math.random().toString(36).slice(2, 6).toUpperCase() +
          Math.random().toString(36).slice(2, 6).toUpperCase();
        gid = 'g_' + rand;
        localStorage.setItem(GUEST_KEY, gid);
      }
      return gid;
    } catch (e) {
      return 'g_TEMP0001';
    }
  }

  function guestLabel(gid) {
    const clean = String(gid || '').replace(/^g_/, '').slice(0, 4).toUpperCase() || 'GAST';
    return 'Gast #' + clean;
  }

  function loadLocalLogs() {
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_LOG_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalLog(row) {
    try {
      const list = loadLocalLogs();
      list.unshift(row);
      localStorage.setItem(LOCAL_LOG_KEY, JSON.stringify(list.slice(0, 300)));
    } catch (e) {}
  }

  function isFileProtocol() {
    return typeof location !== 'undefined' && location.protocol === 'file:';
  }

  function isAdmin() {
    return !!(currentUser && ADMIN_EMAILS.includes(String(currentUser.email || '').trim().toLowerCase()));
  }

  function canAccessC1() {
    if (isAdmin()) return true;
    return !!(currentUser && C1_ALLOWED_EMAILS.includes(String(currentUser.email || '').trim().toLowerCase()));
  }

  function notifyAuth() {
    authListeners.forEach(fn => { try { fn(currentUser); } catch (e) {} });
  }

  function initClient() {
    if (sb) return sb;
    const cfg = window.DL_SUPABASE_CONFIG || DEFAULT_CFG;
    if (window.supabase && typeof window.supabase.createClient === 'function' && cfg.url && cfg.anonKey) {
      try {
        sb = window.supabase.createClient(cfg.url, cfg.anonKey, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: !isFileProtocol()
          }
        });
      } catch (e) {
        sb = null;
      }
    }
    return sb;
  }

  function init(onChange) {
    if (typeof onChange === 'function') authListeners.push(onChange);
    const client = initClient();
    if (!client) {
      authReady = true;
      notifyAuth();
      return;
    }
    client.auth.getSession().then(({ data }) => {
      currentUser = (data && data.session && data.session.user) || null;
      authReady = true;
      ui.resRows = null;
      ui.admRows = null;
      notifyAuth();
    }).catch(() => {
      authReady = true;
      notifyAuth();
    });

    client.auth.onAuthStateChange((_event, session) => {
      const prevId = currentUser ? currentUser.id : null;
      currentUser = (session && session.user) || null;
      const nextId = currentUser ? currentUser.id : null;
      if (prevId !== nextId) {
        ui.resRows = null;
        ui.admRows = null;
      }
      notifyAuth();
    });
  }

  function signInGoogle(showToast) {
    if (isFileProtocol()) {
      const msg = 'Google-Anmeldung funktioniert über https:// (GitHub Pages) oder http://localhost — nicht über file://. Dein Gast-Fortschritt wird lokal gespeichert.';
      if (showToast) showToast(msg);
      else if (typeof alert === 'function') alert(msg);
      return;
    }
    const client = initClient();
    if (!client) {
      const msg = 'Verbindung zum Anmelde-Server nicht verfügbar (offline).';
      if (showToast) showToast(msg);
      return;
    }
    const redirectTo = window.location.origin + window.location.pathname;
    client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo }
    }).then(({ error }) => {
      if (error && showToast) showToast('Anmeldung fehlgeschlagen: ' + error.message);
    }).catch(() => {
      if (showToast) showToast('Google-Anmeldung konnte nicht gestartet werden.');
    });
  }

  function signOut(showToast) {
    const client = initClient();
    if (!client) return;
    client.auth.signOut().then(() => {
      currentUser = null;
      ui.resRows = null;
      ui.admRows = null;
      if (showToast) showToast('Erfolgreich abgemeldet.');
      notifyAuth();
    }).catch(() => {});
  }

  function getUserInfo() {
    if (!currentUser) return null;
    const meta = currentUser.user_metadata || {};
    const fullName = String(meta.full_name || meta.name || meta.given_name || '').trim();
    return {
      id: currentUser.id,
      email: currentUser.email || '',
      fullName: fullName.includes('@') ? '' : fullName,
      name: fullName || currentUser.email || 'Lernende/r',
      avatar: (typeof meta.avatar_url === 'string' && meta.avatar_url.startsWith('https://'))
        ? meta.avatar_url
        : ((typeof meta.picture === 'string' && meta.picture.startsWith('https://')) ? meta.picture : ''),
      isAdmin: isAdmin()
    };
  }

  function log(ev) {
    if (!ev || !ev.area) return;
    const action = ev.action || 'open';
    const itemId = String(ev.itemId || '');
    if (action === 'open') {
      const k = ev.area + ':' + itemId;
      const now = Date.now();
      if (lastOpenStamp[k] && now - lastOpenStamp[k] < 20000) return;
      lastOpenStamp[k] = now;
    }

    const gid = getGuestId();
    const u = getUserInfo();
    const score = typeof ev.score === 'number' && !Number.isNaN(ev.score) ? Math.round(ev.score) : null;
    const total = typeof ev.total === 'number' && !Number.isNaN(ev.total) ? Math.round(ev.total) : null;
    let pct = typeof ev.pct === 'number' && !Number.isNaN(ev.pct)
      ? Math.max(0, Math.min(100, Math.round(ev.pct)))
      : (score !== null && total > 0 ? Math.max(0, Math.min(100, Math.round((score / total) * 100))) : null);

    const localRow = {
      id: 'loc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      created_at: new Date().toISOString(),
      user_id: u ? u.id : null,
      user_email: u ? u.email : null,
      user_name: u ? u.name : null,
      guest_id: gid,
      is_guest: !u,
      area: ev.area,
      level: String(ev.level || ''),
      action,
      item_id: itemId,
      title: String(ev.title || ''),
      score,
      total,
      pct,
      meta: ev.meta || {}
    };
    saveLocalLog(localRow);
    if (window.DLAssistant && window.DLAssistant.reactToActivity) {
      try { window.DLAssistant.reactToActivity(localRow); } catch (e) {}
    }
    // Invalidate cached views so fresh log appears right away
    if (Array.isArray(ui.resRows)) ui.resRows = [localRow, ...ui.resRows];

    const client = initClient();
    if (!client) return;
    client.rpc('dl_log_activity', {
      p_guest_id: gid,
      p_area: ev.area,
      p_level: String(ev.level || ''),
      p_action: action,
      p_item_id: itemId,
      p_title: String(ev.title || ''),
      p_score: score,
      p_total: total,
      p_pct: pct,
      p_meta: ev.meta || {}
    }).then(() => {}, () => {});
  }

  function fmtDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString('de-DE', {
        day: '2-digit', month: '2-digit', year: '2-digit',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return String(iso || '');
    }
  }

  function scoreBadge(r, esc) {
    if (r.pct === null || r.pct === undefined) {
      return '<span class="badge">' + esc(ACTION_LABELS[r.action] || r.action) + '</span>';
    }
    const cls = r.pct >= 80 ? 'badge badge-good' : (r.pct >= 60 ? 'badge' : 'badge badge-bad');
    const txt = (r.score !== null && r.total !== null)
      ? (r.score + '/' + r.total + ' (' + r.pct + ' %)')
      : (r.pct + ' %');
    return '<span class="' + cls + ' tabular-nums">' + esc(txt) + '</span>';
  }

  function fetchOwnRows(api) {
    const client = initClient();
    const u = getUserInfo();
    if (!client || !u) {
      ui.resRows = loadLocalLogs();
      ui.resLoading = false;
      ui.resErr = '';
      api.render();
      return;
    }
    ui.resLoading = true;
    ui.resErr = '';
    api.render();
    client
      .from('dl_activity_logs')
      .select('id,created_at,area,level,action,item_id,title,score,total,pct')
      .eq('user_id', u.id)
      .order('created_at', { ascending: false })
      .limit(500)
      .then(({ data, error }) => {
        ui.resLoading = false;
        if (error) {
          ui.resErr = 'Cloud-Synchronisierung noch nicht eingerichtet (' + error.message + '). Zeige lokale Ergebnisse.';
          ui.resRows = loadLocalLogs();
        } else {
          ui.resRows = data || [];
        }
        api.render();
      })
      .catch(() => {
        ui.resLoading = false;
        ui.resErr = 'Offline — zeige lokal gespeicherte Ergebnisse.';
        ui.resRows = loadLocalLogs();
        api.render();
      });
  }

  function fetchAdminRows(api) {
    const client = initClient();
    if (!client || !isAdmin()) {
      ui.admLoading = false;
      ui.admRows = [];
      api.render();
      return;
    }
    ui.admLoading = true;
    ui.admErr = '';
    api.render();
    client
      .from('dl_activity_logs')
      .select('id,created_at,user_id,user_email,user_name,guest_id,is_guest,area,level,action,item_id,title,score,total,pct')
      .order('created_at', { ascending: false })
      .limit(1000)
      .then(({ data, error }) => {
        ui.admLoading = false;
        if (error) {
          ui.admErr = 'Daten konnten nicht geladen werden: ' + error.message + ' (Bitte prüfen, ob supabase-dl-tracking.sql ausgeführt wurde.)';
          ui.admRows = [];
        } else {
          ui.admRows = data || [];
        }
        api.render();
      })
      .catch(() => {
        ui.admLoading = false;
        ui.admErr = 'Netzwerkfehler beim Laden der Aktivitäten.';
        ui.admRows = [];
        api.render();
      });
  }

  function exportCsv(rows) {
    const header = ['Datum', 'Typ', 'Name', 'E-Mail', 'Gast-ID', 'Bereich', 'Niveau', 'Aktion', 'Thema', 'Punkte', 'Gesamt', 'Prozent'];
    const escCsv = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [header.join(';')];
    rows.forEach(r => {
      lines.push([
        fmtDate(r.created_at),
        r.is_guest ? 'Gast' : 'Google',
        r.is_guest ? guestLabel(r.guest_id) : (r.user_name || ''),
        r.user_email || '',
        r.guest_id || '',
        AREA_LABELS[r.area] || r.area,
        r.level || '',
        ACTION_LABELS[r.action] || r.action,
        r.title || r.item_id || '',
        r.score != null ? r.score : '',
        r.total != null ? r.total : '',
        r.pct != null ? r.pct + '%' : ''
      ].map(escCsv).join(';'));
    });
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deutsch-lernen-aktivitaeten.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ── VIEW: MEINE ERGEBNISSE (STUDENT & GUEST) ─────────────────────────── */
  function renderResults(api) {
    const { esc, app } = api;
    const u = getUserInfo();

    if (ui.resRows === null && !ui.resLoading) {
      fetchOwnRows(api);
      return;
    }

    const allRows = ui.resRows || [];
    const graded = allRows.filter(r => typeof r.pct === 'number');
    const avgPct = graded.length ? Math.round(graded.reduce((s, r) => s + r.pct, 0) / graded.length) : null;
    const activeAreas = new Set(allRows.map(r => r.area)).size;
    const shown = ui.resArea === 'all' ? allRows : allRows.filter(r => r.area === ui.resArea);

    const byArea = Object.keys(AREA_LABELS).filter(k => k !== 'merkbox').map(k => {
      const list = allRows.filter(r => r.area === k);
      const gr = list.filter(r => typeof r.pct === 'number');
      const avg = gr.length ? Math.round(gr.reduce((s, r) => s + r.pct, 0) / gr.length) : null;
      return { key: k, label: AREA_LABELS[k], count: list.length, graded: gr.length, avg };
    });

    const merkCnt = (api.st && Array.isArray(api.st.merkbox)) ? api.st.merkbox.length : 0;

    app.innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">' + (u ? 'Cloud-Konto · ' + esc(u.email) : 'Gast-Sitzung · ' + esc(guestLabel(getGuestId()))) + '</span>' +
          '<h1 class="page-title">Meine Ergebnisse</h1>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
          '<div class="pill-bar" role="tablist" aria-label="Fortschritt wählen">' +
            '<button type="button" role="tab" aria-selected="true" class="is-active" data-restab="results">Verlauf</button>' +
            '<button type="button" role="tab" aria-selected="false" data-restab="merkbox">Gespeichert (' + merkCnt + ')</button>' +
          '</div>' +
          (u
            ? '<button type="button" class="btn btn-soft btn-sm" id="btnResRefresh">Aktualisieren</button>'
            : '<button type="button" class="btn btn-google btn-sm" id="btnResGoogle">' + GOOGLE_G_SVG + '<span>Mit Google anmelden</span></button>') +
        '</div>' +
      '</div>' +

      (!u
        ? '<div class="start-intro" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">' +
            '<div>' +
              '<div style="font-weight:800;color:#142b50;margin-bottom:3px">Du lernst aktuell als ' + esc(guestLabel(getGuestId())) + '</div>' +
              '<div style="font-size:13.5px;color:#526b91">Melde dich mit Google an, um deine Ergebnisse dauerhaft und geräteübergreifend zu speichern.</div>' +
            '</div>' +
            '<button type="button" class="btn btn-google btn-sm" id="btnResGoogleCard">' + GOOGLE_G_SVG + '<span>Mit Google anmelden</span></button>' +
          '</div>'
        : '') +

      (ui.resErr ? '<div class="trap-box" style="margin-bottom:16px"><strong>Hinweis:</strong> ' + esc(ui.resErr) + '</div>' : '') +

      '<div class="metric-row">' +
        '<div class="stat-tile"><span>Aktivitäten gesamt</span><b class="tabular-nums">' + allRows.length + '</b><small>Geöffnet &amp; bearbeitet</small></div>' +
        '<div class="stat-tile"><span>Ausgewertete Übungen</span><b class="tabular-nums">' + graded.length + '</b><small>Tests, Diktate &amp; Prüfungen</small></div>' +
        '<div class="stat-tile"><span>Ø Trefferquote</span><b class="tabular-nums">' + (avgPct !== null ? avgPct + ' %' : '—') + '</b><small>Alle bewerteten Aufgaben</small></div>' +
        '<div class="stat-tile"><span>Aktive Bereiche</span><b class="tabular-nums">' + activeAreas + ' / 6</b><small>Grammatik bis Phonetik</small></div>' +
      '</div>' +

      '<section class="group-block">' +
        '<div class="group-block-head"><h2>Übersicht nach Bereich</h2><span>Filter antippen</span></div>' +
        '<div class="card-grid">' +
          byArea.map(a =>
            '<button type="button" class="topic-card' + (ui.resArea === a.key ? ' is-passed' : '') + '" data-resarea="' + a.key + '">' +
              '<div class="topic-card-top">' +
                '<span class="topic-tile">' + esc(a.label.slice(0, 2).toUpperCase()) + '</span>' +
                '<div>' +
                  '<div class="topic-card-title">' + esc(a.label) + '</div>' +
                  '<div class="topic-card-sub">' + a.count + ' Aktivitäten · ' + a.graded + ' bewertet</div>' +
                '</div>' +
              '</div>' +
              '<div class="topic-card-foot">' +
                '<span class="badge tabular-nums">' + (a.avg !== null ? 'Ø ' + a.avg + ' %' : 'Noch kein Test') + '</span>' +
                '<span>' + (ui.resArea === a.key ? 'Aktiv ✓' : 'Filtern →') + '</span>' +
              '</div>' +
            '</button>'
          ).join('') +
        '</div>' +
      '</section>' +

      '<section class="work-card">' +
        '<div class="work-top">' +
          '<span class="kicker">Verlauf · ' + (ui.resArea === 'all' ? 'Alle Bereiche' : esc(AREA_LABELS[ui.resArea])) + ' (' + shown.length + ')</span>' +
          '<div class="pill-bar">' +
            '<button type="button" class="' + (ui.resArea === 'all' ? 'is-active' : '') + '" data-resarea="all">Alle</button>' +
            Object.keys(AREA_LABELS).filter(k => k !== 'merkbox').map(k =>
              '<button type="button" class="' + (ui.resArea === k ? 'is-active' : '') + '" data-resarea="' + k + '">' + esc(AREA_LABELS[k]) + '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        (ui.resLoading
          ? '<div class="empty-box"><p style="margin:0;color:#526b91">Lade Ergebnisse …</p></div>'
          : (shown.length
              ? '<div class="log-table-wrap"><table class="log-table"><thead><tr><th>Zeitpunkt</th><th>Bereich</th><th>Thema</th><th>Typ</th><th>Ergebnis</th></tr></thead><tbody>' +
                  shown.slice(0, 100).map(r =>
                    '<tr>' +
                      '<td class="tabular-nums" style="white-space:nowrap">' + esc(fmtDate(r.created_at)) + '</td>' +
                      '<td><span class="badge">' + esc(AREA_LABELS[r.area] || r.area) + (r.level ? ' · ' + esc(r.level) : '') + '</span></td>' +
                      '<td style="font-weight:600;color:#142b50">' + esc(r.title || r.item_id || '—') + '</td>' +
                      '<td>' + esc(ACTION_LABELS[r.action] || r.action) + '</td>' +
                      '<td>' + scoreBadge(r, esc) + '</td>' +
                    '</tr>'
                  ).join('') +
                '</tbody></table></div>'
              : '<div class="empty-box"><p style="margin:0;color:#526b91">Noch keine Einträge in diesem Bereich. Starte eine Übung, um deinen Fortschritt zu sehen.</p></div>')) +
      '</section>';

    const refBtn = document.getElementById('btnResRefresh');
    if (refBtn) refBtn.onclick = () => fetchOwnRows(api);
    app.querySelectorAll('[data-restab]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.restab === 'merkbox' && api.go) api.go('merkbox');
      };
    });
    const g1 = document.getElementById('btnResGoogle');
    if (g1) g1.onclick = () => signInGoogle(api.showToast);
    const g2 = document.getElementById('btnResGoogleCard');
    if (g2) g2.onclick = () => signInGoogle(api.showToast);
    app.querySelectorAll('[data-resarea]').forEach(b => {
      b.onclick = () => {
        const next = b.dataset.resarea;
        ui.resArea = (ui.resArea === next && next !== 'all') ? 'all' : next;
        api.render();
      };
    });
  }

  /* ── VIEW: LEHRER-DASHBOARD (ADMIN ONLY: baoquang@gmail.com) ──────────── */
  function renderAdmin(api) {
    const { esc, app } = api;
    const u = getUserInfo();

    if (!isAdmin()) {
      app.innerHTML =
        '<div class="page-head"><div class="page-head-main"><span class="page-eyebrow">Verwaltung</span><h1 class="page-title">Lehrer-Dashboard</h1></div></div>' +
        '<section class="empty-box">' +
          '<h2 style="margin:0 0 8px;font-size:18px">Zugriff nur für Lehrkraft-Konto</h2>' +
          '<p style="margin:0 auto 18px;max-width:46ch;color:#526b91">Bitte melde dich mit dem autorisierten Google-Konto <strong>' + esc(ADMIN_EMAIL) + '</strong> an, um alle Aktivitäten von Lernenden und Gästen einzusehen.</p>' +
          (u
            ? '<p style="margin:0 0 14px;font-size:13px;color:#526b91">Aktuell angemeldet als: <strong>' + esc(u.email) + '</strong></p>'
            : '') +
          '<button type="button" class="btn btn-google" id="btnAdmLogin">' + GOOGLE_G_SVG + '<span>Mit Google anmelden</span></button>' +
        '</section>';
      const lb = document.getElementById('btnAdmLogin');
      if (lb) lb.onclick = () => signInGoogle(api.showToast);
      return;
    }

    if (ui.admRows === null && !ui.admLoading) {
      fetchAdminRows(api);
      return;
    }

    const allRows = ui.admRows || [];
    const q = ui.admSearch.trim().toLowerCase();

    const filtered = allRows.filter(r => {
      if (ui.admType === 'google' && r.is_guest) return false;
      if (ui.admType === 'guest' && !r.is_guest) return false;
      if (ui.admArea !== 'all' && r.area !== ui.admArea) return false;
      if (ui.admLevel !== 'all' && !String(r.level || '').toUpperCase().includes(ui.admLevel)) return false;
      if (ui.admActor) {
        const key = r.is_guest ? ('guest:' + (r.guest_id || '')) : ('user:' + (r.user_email || r.user_id || ''));
        if (key !== ui.admActor) return false;
      }
      if (q) {
        const hay = [r.user_name, r.user_email, r.guest_id, guestLabel(r.guest_id), r.title, r.area, r.level].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Build per-actor summary across allRows (respecting type filter)
    const actorMap = new Map();
    const googleUsers = new Set();
    const guestSessions = new Set();
    allRows.forEach(r => {
      const key = r.is_guest ? ('guest:' + (r.guest_id || 'unknown')) : ('user:' + (r.user_email || r.user_id || 'unknown'));
      if (r.is_guest) guestSessions.add(r.guest_id || 'unknown');
      else googleUsers.add(r.user_email || r.user_id || 'unknown');

      if (!actorMap.has(key)) {
        actorMap.set(key, {
          key,
          isGuest: !!r.is_guest,
          label: r.is_guest ? guestLabel(r.guest_id) : (r.user_name || r.user_email || 'Unbekannt'),
          sub: r.is_guest ? (r.guest_id || '') : (r.user_email || ''),
          count: 0,
          graded: 0,
          sumPct: 0,
          lastAt: r.created_at
        });
      }
      const a = actorMap.get(key);
      a.count++;
      if (typeof r.pct === 'number') { a.graded++; a.sumPct += r.pct; }
      if (r.created_at > a.lastAt) a.lastAt = r.created_at;
    });
    const actors = Array.from(actorMap.values())
      .filter(a => ui.admType === 'all' || (ui.admType === 'google' ? !a.isGuest : a.isGuest))
      .sort((a, b) => (b.lastAt || '').localeCompare(a.lastAt || ''));

    const gradedAll = filtered.filter(r => typeof r.pct === 'number');
    const avgPct = gradedAll.length ? Math.round(gradedAll.reduce((s, r) => s + r.pct, 0) / gradedAll.length) : null;

    app.innerHTML =
      '<div class="page-head">' +
        '<div class="page-head-main">' +
          '<span class="page-eyebrow">Admin · ' + esc((currentUser && currentUser.email) || ADMIN_EMAIL) + ' · Alle Lernenden &amp; Gäste</span>' +
          '<h1 class="page-title">Lehrer-Dashboard</h1>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnAdmRefresh">Aktualisieren</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="btnAdmCsv"' + (!filtered.length ? ' disabled' : '') + '>CSV exportieren</button>' +
        '</div>' +
      '</div>' +

      (ui.admErr ? '<div class="trap-box" style="margin-bottom:16px"><strong>Hinweis:</strong> ' + esc(ui.admErr) + '</div>' : '') +

      '<div class="metric-row">' +
        '<div class="stat-tile"><span>Aktivitäten (gesamt)</span><b class="tabular-nums">' + allRows.length + '</b><small>Letzte 1.000 Einträge</small></div>' +
        '<div class="stat-tile"><span>Google-Lernende</span><b class="tabular-nums">' + googleUsers.size + '</b><small>Angemeldete Konten</small></div>' +
        '<div class="stat-tile"><span>Gast-Sitzungen</span><b class="tabular-nums">' + guestSessions.size + '</b><small>Ohne Anmeldung</small></div>' +
        '<div class="stat-tile"><span>Ø Ergebnis (Filter)</span><b class="tabular-nums">' + (avgPct !== null ? avgPct + ' %' : '—') + '</b><small>' + gradedAll.length + ' bewertete Läufe</small></div>' +
      '</div>' +

      '<section class="work-card" style="margin-bottom:18px">' +
        '<div class="work-top">' +
          '<span class="kicker">Lernende &amp; Gäste (' + actors.length + ')</span>' +
          '<div class="pill-bar">' +
            '<button type="button" class="' + (ui.admType === 'all' ? 'is-active' : '') + '" data-admtype="all">Alle</button>' +
            '<button type="button" class="' + (ui.admType === 'google' ? 'is-active' : '') + '" data-admtype="google">Google (' + googleUsers.size + ')</button>' +
            '<button type="button" class="' + (ui.admType === 'guest' ? 'is-active' : '') + '" data-admtype="guest">Gäste (' + guestSessions.size + ')</button>' +
          '</div>' +
        '</div>' +
        (actors.length
          ? '<div class="log-table-wrap"><table class="log-table"><thead><tr><th>Person / Gast</th><th>Typ</th><th>Aktivitäten</th><th>Ø Ergebnis</th><th>Zuletzt aktiv</th><th></th></tr></thead><tbody>' +
              actors.slice(0, 40).map(a => {
                const active = ui.admActor === a.key;
                const avg = a.graded ? Math.round(a.sumPct / a.graded) + ' %' : '—';
                return '<tr class="' + (active ? 'is-row-active' : '') + '">' +
                  '<td><strong>' + esc(a.label) + '</strong><div style="font-size:11.5px;color:#526b91">' + esc(a.sub) + '</div></td>' +
                  '<td><span class="badge' + (a.isGuest ? '' : ' badge-dark') + '">' + (a.isGuest ? 'Gast' : 'Google') + '</span></td>' +
                  '<td class="tabular-nums">' + a.count + ' (' + a.graded + ' Tests)</td>' +
                  '<td class="tabular-nums">' + avg + '</td>' +
                  '<td class="tabular-nums" style="white-space:nowrap">' + esc(fmtDate(a.lastAt)) + '</td>' +
                  '<td><button type="button" class="btn btn-sm ' + (active ? 'btn-primary' : 'btn-soft') + '" data-admactor="' + esc(a.key) + '">' + (active ? 'Alle zeigen' : 'Details') + '</button></td>' +
                '</tr>';
              }).join('') +
            '</tbody></table></div>'
          : '<div class="empty-box"><p style="margin:0;color:#526b91">Noch keine Aktivitäten in Supabase protokolliert.</p></div>') +
      '</section>' +

      '<section class="work-card">' +
        '<div class="work-top">' +
          '<span class="kicker">Aktivitätsprotokoll (' + filtered.length + ')</span>' +
          (ui.admActor ? '<button type="button" class="btn btn-soft btn-sm" id="btnAdmClearActor">Personen-Filter aufheben ×</button>' : '') +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">' +
          '<input id="admSearchInp" class="text-input" style="max-width:260px;min-height:36px;padding:6px 12px;font-size:13px" type="search" value="' + esc(ui.admSearch) + '" placeholder="Name, E-Mail, Gast oder Thema …">' +
          '<div class="pill-bar">' +
            '<button type="button" class="' + (ui.admArea === 'all' ? 'is-active' : '') + '" data-admarea="all">Alle</button>' +
            Object.keys(AREA_LABELS).filter(k => k !== 'merkbox').map(k =>
              '<button type="button" class="' + (ui.admArea === k ? 'is-active' : '') + '" data-admarea="' + k + '">' + esc(AREA_LABELS[k]) + '</button>'
            ).join('') +
          '</div>' +
          '<div class="pill-bar">' +
            ['all', 'A1', 'A2', 'B1', 'B2', 'C1'].map(lv =>
              '<button type="button" class="' + (ui.admLevel === lv ? 'is-active' : '') + '" data-admlv="' + lv + '">' + (lv === 'all' ? 'Alle Niveaus' : lv) + '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        (ui.admLoading
          ? '<div class="empty-box"><p style="margin:0;color:#526b91">Lade Aktivitäten aus Supabase …</p></div>'
          : (filtered.length
              ? '<div class="log-table-wrap"><table class="log-table"><thead><tr><th>Zeitpunkt</th><th>Nutzer</th><th>Bereich</th><th>Thema</th><th>Aktion</th><th>Ergebnis</th></tr></thead><tbody>' +
                  filtered.slice(0, 150).map(r =>
                    '<tr>' +
                      '<td class="tabular-nums" style="white-space:nowrap">' + esc(fmtDate(r.created_at)) + '</td>' +
                      '<td>' +
                        (r.is_guest
                          ? '<span class="badge">' + esc(guestLabel(r.guest_id)) + '</span>'
                          : '<strong>' + esc(r.user_name || r.user_email) + '</strong><div style="font-size:11px;color:#526b91">' + esc(r.user_email || '') + '</div>') +
                      '</td>' +
                      '<td><span class="badge">' + esc(AREA_LABELS[r.area] || r.area) + (r.level ? ' · ' + esc(r.level) : '') + '</span></td>' +
                      '<td style="font-weight:600;color:#142b50">' + esc(r.title || r.item_id || '—') + '</td>' +
                      '<td>' + esc(ACTION_LABELS[r.action] || r.action) + '</td>' +
                      '<td>' + scoreBadge(r, esc) + '</td>' +
                    '</tr>'
                  ).join('') +
                '</tbody></table></div>'
              : '<div class="empty-box"><p style="margin:0;color:#526b91">Keine Einträge für diesen Filter.</p></div>')) +
      '</section>';

    document.getElementById('btnAdmRefresh').onclick = () => fetchAdminRows(api);
    const csvBtn = document.getElementById('btnAdmCsv');
    if (csvBtn) csvBtn.onclick = () => exportCsv(filtered);
    const clr = document.getElementById('btnAdmClearActor');
    if (clr) clr.onclick = () => { ui.admActor = ''; api.render(); };
    app.querySelectorAll('[data-admtype]').forEach(b => {
      b.onclick = () => { ui.admType = b.dataset.admtype; ui.admActor = ''; api.render(); };
    });
    app.querySelectorAll('[data-admarea]').forEach(b => {
      b.onclick = () => { ui.admArea = b.dataset.admarea; api.render(); };
    });
    app.querySelectorAll('[data-admlv]').forEach(b => {
      b.onclick = () => { ui.admLevel = b.dataset.admlv; api.render(); };
    });
    app.querySelectorAll('[data-admactor]').forEach(b => {
      b.onclick = () => {
        ui.admActor = (ui.admActor === b.dataset.admactor) ? '' : b.dataset.admactor;
        api.render();
      };
    });
    const si = document.getElementById('admSearchInp');
    if (si) {
      si.oninput = e => {
        ui.admSearch = e.target.value;
        api.render();
        const fresh = document.getElementById('admSearchInp');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      };
    }
  }

  const PROFILE_KEY = 'dl_studio_v2_profile_v1';

  function getProfile() {
    try {
      const metaProf = currentUser && currentUser.user_metadata && currentUser.user_metadata.dl_profile;
      if (metaProf && typeof metaProf === 'object' && metaProf.level) {
        try { localStorage.setItem(PROFILE_KEY, JSON.stringify(metaProf)); } catch (e) {}
        return metaProf;
      }
      const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      if (raw && typeof raw === 'object' && raw.level) {
        // Guest filled profile earlier and later signed in with Google -> sync up once
        if (sb && currentUser && !metaProf) {
          sb.auth.updateUser({ data: { dl_profile: raw } }).then(res => {
            if (res && res.data && res.data.user) currentUser = res.data.user;
          }).catch(() => {});
        }
        return raw;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  async function saveProfile(profile) {
    const clean = Object.assign({}, profile || {}, { updatedAt: new Date().toISOString() });
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(clean)); } catch (e) {}
    if (sb && currentUser) {
      try {
        const res = await sb.auth.updateUser({ data: { dl_profile: clean } });
        if (res && res.data && res.data.user) currentUser = res.data.user;
      } catch (e) {}
    }
    return clean;
  }

  async function getRecentActivity(limit) {
    const lim = limit || 60;
    if (sb && currentUser) {
      try {
        const { data, error } = await sb
          .from('dl_activity_logs')
          .select('created_at,area,level,item_id,title,action,score,total,pct')
          .eq('user_id', currentUser.id)
          .order('created_at', { ascending: false })
          .limit(lim);
        if (!error && Array.isArray(data)) {
          ui.resRows = data;
          return data;
        }
      } catch (e) {}
    }
    return loadLocalLogs().slice(0, lim);
  }

  function onAuthChange(fn) {
    if (typeof fn === 'function') authListeners.push(fn);
  }

  return {
    ADMIN_EMAIL,
    init,
    signInGoogle,
    signOut,
    getUserInfo,
    isAdmin,
    canAccessC1,
    getGuestId,
    guestLabel,
    getProfile,
    saveProfile,
    getRecentActivity,
    onAuthChange,
    log,
    renderResults,
    renderAdmin,
    // Helper for automated tests
    _setMockState(user, rows) {
      currentUser = user || null;
      if (rows) { ui.resRows = rows; ui.admRows = rows; }
    }
  };
})();
