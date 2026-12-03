/* ==========================================================================
   Deutsch-Lernen Studio v2 — Contextual Tutorial & Info Guide (ⓘ Anleitung)
   Provides a calm, on-demand modal accessible from the topbar on EVERY screen,
   clearly answering:
     1. Was machst du hier? (Goal)
     2. So trainierst du richtig (Do's)
     3. Das solltest du vermeiden (Don'ts)
     4. Profi-Tipp
   ========================================================================== */
window.DLTutorial = (function () {
  'use strict';

  const GUIDES = {
    hub: {
      badge: 'Startseite · Orientierung',
      title: 'Willkommen bei Deutsch-Lernen',
      goal: 'Hier hast du alle 8 Lernbereiche (A1–C1) und die globale Sofortsuche an einem Ort.',
      dos: [
        'Nutze die Suchleiste oben, um direkt nach einem Thema, einer Grammatikregel, einem Wort oder einem Rätsel zu springen.',
        'Trainiere täglich lieber 15–20 Minuten gezielt in 1–2 Bereichen statt stundenlang ohne Pause.',
        'Schau am Ende jeder Lernsitzung kurz in deine Merkbox — dort landen deine Fehler automatisch.'
      ],
      donts: [
        'Versuche nicht, alle Bereiche wild durcheinander am selben Tag zu machen.',
        'Überspringe nicht die Grundlagen (A1–A2), wenn du auf B1 noch oft bei Artikel oder Satzbau unsicher bist.'
      ],
      tip: 'Mit dem ⓘ-Button oben rechts kannst du auf jeder einzelnen Seite jederzeit die passende Schritt-für-Schritt-Anleitung öffnen.'
    },
    grammatik: {
      badge: 'Grammatik · 4-Schritte-Prinzip',
      title: 'So lernst du Grammatik nachhaltig',
      goal: 'Statt trockene Tabellen auswendig zu lernen, verstehst du erst die Satzlogik visuell und festigst sie durch aktive Übungen.',
      dos: [
        'Starte in jedem Modul mit „1 · Verstehen“: Achte auf die Farbsignale (Blau = Verb, Koralle = Fokus, Türkis = Auslöser) und klicke auf „▶ Satzbau animieren“.',
        'Arbeite in „2 · Übungen“ zuerst die kurzen Blöcke durch und prüfe sofort deine Antworten.',
        'Nutze „3 · Praxis“ für echte Alltagssituationen und schließe mit „4 · Schnelltest“ (10 gemischte Fragen ohne Hilfe) ab.'
      ],
      donts: [
        'Klicke nicht sofort auf „Lösung zeigen“, bevor du selbst eine Antwort probiert hast — sonst entsteht kein Lerneffekt.',
        'Lerne Regeln nie ohne Beispielsatz; sprich die Mustersätze in Schritt 1 laut nach.'
      ],
      tip: 'Jeder Fehler im Schnelltest landet automatisch in deiner Merkbox, damit du genau deine Schwachstellen wiederholen kannst.'
    },
    wortschatz: {
      badge: 'Wortschatz · 6 Trainingsphasen',
      title: 'Wörter im Kontext statt isolierter Listen',
      goal: 'Lerne neue Wörter immer mit Artikel, deutscher Erklärung und echter Anwendung in Lückentext, Zuordnung und Kreuzworträtsel.',
      dos: [
        'Lies auf jeder Wortkarte („1 · Karten“) zuerst die deutsche Erklärung und höre dir das Wort mit 🔊 laut an.',
        'Decke die Übersetzung („Bedeutung einblenden“) erst auf, wenn du das Wort aus der deutschen Erklärung nicht erschließen kannst.',
        'Gehe nach den Karten direkt zu „3 · Lückentext“ und „5 · Kreuzwort“, um die Wörter aktiv abzurufen.'
      ],
      donts: [
        'Lerne Nomen niemals ohne Artikel (immer „die Erfahrung“, nicht nur „Erfahrung“).',
        'Schalte in der Listenansicht nicht dauerhaft alle Übersetzungen ein — dein Gehirn merkt sich Wörter viel besser durch aktives Nachdenken.'
      ],
      tip: 'Markiere schwierige Wörter mit ☆ Merken. Ab A2/B1 findest du ganz unten auch Spezial-Module wie Redemittel und die Wortschatz-Leiter.'
    },
    lesen: {
      badge: 'Lesen · Split-Pane & Prüfung',
      title: 'Effektiv Leseverstehen trainieren',
      goal: 'Links bleibt der Text immer ruhig im Blick, rechts löst du Multiple-Choice-, Richtig/Falsch- und Reihenfolge-Aufgaben.',
      dos: [
        'Überfliege den Text zuerst einmal komplett, um das Hauptthema zu verstehen (globales Lesen).',
        'Lies danach die konkrete Frage rechts und suche gezielt die passende Textstelle links.',
        'Nutze für echte Prüfungsvorbereitung den Tab „2 · Prüfung Lesen“ mit laufendem Timer.'
      ],
      donts: [
        'Schlage nicht sofort jedes einzelne unbekannte Wort nach — versuche zuerst, den Sinn aus dem Zusammenhang zu verstehen.',
        'Rate bei Richtig/Falsch nicht aus dem Bauch heraus: Prüfe immer, ob im Text wirklich genau das steht (Vorsicht bei „immer“, „nie“, „nur“!).'
      ],
      tip: 'Auf dem Handy wechselst du oben bequem zwischen den Tabs „Lesetext“ und „Aufgaben“.'
    },
    hoeren: {
      badge: 'Hören · Training & Alltag',
      title: 'Hörverstehen Schritt für Schritt aufbauen',
      goal: 'Trainiere dein Ohr mit echten D–A–CH Stimmen in drei klaren Schritten: erst Global, dann Detail, erst ganz am Schluss das Transkript.',
      dos: [
        'Lies vor dem Abspielen kurz die Fragen, damit dein Ohr weiß, wonach es suchen muss.',
        'Höre in Schritt 1 („Global“) einfach durch, um Thema und Stimmung zu erfassen.',
        'Nutze in Schritt 2 („Detail“) bei Bedarf die Taste −5s oder Tempo 0,9× und achte auf Selbstkorrekturen („nein, doch lieber …“).'
      ],
      donts: [
        'Öffne das Transkript (Schritt 3) NICHT schon beim ersten Hören — sonst trainierst du Lesen statt Hören!',
        'Bleib nicht an einem einzelnen verpassten Wort hängen; höre sofort weiter, sonst verpasst du den nächsten Satz.'
      ],
      tip: 'Ab B1 hörst du gezielt Stimmen aus Deutschland, Österreich und der Schweiz (DE/AT/CH) — genau wie in Goethe-, ÖSD- und telc-Prüfungen.'
    },
    diktat: {
      badge: 'Hören & Diktat · 4 Schritte',
      title: 'So funktioniert das Satz-Diktat richtig',
      goal: 'Diktat schärft gleichzeitig genaues Hinhören, Rechtschreibung (Groß-/Kleinschreibung, Umlaute, ß) und Satzgefühl.',
      dos: [
        'Schritt 1: Höre den kompletten Text einmal am Stück an (ohne mitzulesen).',
        'Schritt 2: Beantworte die Verständnisfragen zum Inhalt.',
        'Schritt 3: Höre jeden Satz zuerst normal („▶ Satz hören“), nutze bei Bedarf „🐢 Diktat-Pause ×2“ oder Tempo 0,7× und schreibe auf, was du hörst.'
      ],
      donts: [
        'Lass dich nicht frustrieren, wenn ein Satz nicht 100 % perfekt ist — auch einzelne erkannte Wörter zählen!',
        'Klicke nicht einfach „Satz überspringen“ ohne es wenigstens versucht zu haben.'
      ],
      tip: 'Der komplette Text im Tab „4 · Ergebnis“ bleibt bewusst gesperrt, bis du alle Sätze geprüft hast — so schummelst du dich nicht selbst um den Lernerfolg.'
    },
    hoerexam: {
      badge: 'Hören · Prüfungssimulation',
      title: 'Realistische Prüfung (1× / 2× hören)',
      goal: 'Simuliere echte Goethe-, ÖSD- und telc-Hörprüfungen mit originalem Hörlimit und anschließender Auswertung.',
      dos: [
        'Lies vor dem Klick auf ▶ alle Aussagen des aktuellen Teils sorgfältig durch und merke dir Schlüsselwörter.',
        'Achte oben rechts auf die Anzeige „NUR 1× hören“ vs. „2× hören“ — genau wie in der echten Prüfung.',
        'Werte erst am Schluss über „Prüfung auswerten“ aus und öffne danach das Transkript zur Fehleranalyse.'
      ],
      donts: [
        'Pausiere nicht nach jedem zweiten Wort — trainiere das kontinuierliche Mithören unter Prüfungsbedingungen.',
        'Schließe nach einer falschen Antwort die Prüfung nicht sofort: Das Transkript und die Erklärung zeigen dir genau die typische Prüfungsfalle.'
      ],
      tip: 'Nach der Auswertung wird der Übungsmodus frei geschaltet: Du kannst jeden Track beliebig oft wiederholen und den Hörtext mitlesen.'
    },
    schreiben: {
      badge: 'Schreiben · 3-Schritte-System',
      title: 'Vom leeren Blatt zum sicheren Prüfungstext',
      goal: 'Statt sofort loszuschreiben, bereitest du Leitpunkte, Register (du/Sie) und Satzbausteine gezielt in 3 Schritten vor.',
      dos: [
        'Schritt 1 („Aufgabe“): Prüfe zuerst genau, an wen du schreibst (du oder Sie?) und welche Pflichtpunkte gefordert sind.',
        'Schritt 2 („Ideen“): Übersetze und formuliere jeden Satz einzeln — nutze bei Bedarf „🔑 Wort-Hilfe“ und den Verbpositions-Check.',
        'Schritt 3 („Schreiben“): Schreibe deinen vollständigen Text am Stück (gern im „Fokus-Modus“ mit Timer) und vergleiche ihn danach mit dem Mustertext.'
      ],
      donts: [
        'Kopiere den Mustertext nicht einfach ab — schreibe immer zuerst deine eigene Version.',
        'Vergiss am Anfang und Ende nie passende Anrede und Grußformel!'
      ],
      tip: 'Über „KI-Korrektur-Prompt“ kopierst du deinen fertigen Text samt Prüfungsaufgabe in einem Klick, um detailliertes Feedback zu erhalten.'
    },
    sprechen: {
      badge: 'Sprechen · Phonetik & Shadowing',
      title: 'Aussprache & Sprechfluss gezielt trainieren',
      goal: 'Kombiniere saubere Lautbildung (Phonetik) mit rhythmischem Mitsprechen (Shadowing A1–C1) und Selbstkontrolle per Aufnahme.',
      dos: [
        'Wenn dir einzelne deutsche Laute schwerfallen (ch, r, ü, ö, Auslautverhärtung), starte mit „1 · Phonetik“.',
        'Gehe danach in „2 · Shadowing“ und wähle dein passendes Niveau (A1 bis C1).',
        'Sprich wirklich LAUT mit — leises Mitlesen im Kopf trainiert deine Sprechmuskulatur nicht!'
      ],
      donts: [
        'Warte nicht, bis deine Grammatik perfekt ist, bevor du laut sprichst — Aussprache und Sprechrhythmus sind Muskeltraining.'
      ],
      tip: 'Wiederhole dieselbe kurze Shadowing-Lektion lieber 3 Tage hintereinander als jeden Tag eine neue — du wirst den Sprung sofort hören!'
    },
    shadowing: {
      badge: 'Shadowing-Studio · 2 Schritte',
      title: 'So trainierst du im Shadowing-Studio',
      goal: 'Das Studio ist bewusst in zwei klare Bereiche geteilt: erst flüssig mitsprechen (Tab 1), dann Satz für Satz aufnehmen und vergleichen (Tab 2).',
      dos: [
        'Tab 1 „Mitsprechen“: Starte mit „Mit Pause“ (erst hören, dann in der Pause laut nachsprechen) und wechsle später auf „Ohne Pause“ (direkt gleichzeitig mitsprechen).',
        'Bei Dialogen kannst du auf „Rollenspiel“ schalten — deine Rolle wird leise geschaltet und du sprichst genau in die Lücke.',
        'Willst du dich ohne Lesen testen? Nutze oben im Text-Bereich den Schalter „Text ausblenden“.',
        'Tab 2 „Aufnehmen & Vergleichen“: Gehe Satz für Satz vor — 1. Original hören → 2. Aufnehmen → 3. „Modell → Ich“ direkt hintereinander vergleichen!'
      ],
      donts: [
        'Starte nicht sofort mit 1,1× und ausgeblendetem Text — erst verstehen, dann im Tempo steigern.',
        'Nimm ohne Kopfhörer nicht bei laufendem Lautsprecher auf, damit deine Aufnahme sauber bleibt.'
      ],
      tip: 'Im Tab „Aufnehmen & Vergleichen“ kannst du auch mit der Tastatur steuern: Leertaste (Original), R (Aufnehmen), V (Vergleichen) und Pfeiltasten (Satz wechseln).'
    },
    spiele: {
      badge: 'Spiele · Deutsche Arena',
      title: 'Spielerisch reagieren & wiederholen',
      goal: 'Trainiere Schnelligkeit, Wortschatz-Abruf und Artikel in 4 illustrierten Arena-Spielen — allein oder im Online-Duell.',
      dos: [
        'Nutze „Wort-Paar“ sowohl im Solo-Training als auch im Online-Duell gegen Freunde oder Kursteilnehmer.',
        'Klicke oben rechts auf „Vollbild“ für die beste Übersicht auf Laptop oder Tablet.'
      ],
      donts: [
        'Spiele nicht nur auf blindes Klicken — sprich die gefundenen Wörter kurz leise mit, dann sitzen sie doppelt so gut.'
      ],
      tip: 'Dein Spielergebnis wird automatisch an deinen Lernverlauf („Meine Ergebnisse“) gemeldet.'
    },
    raetsel: {
      badge: 'Rätsel-Studio · Knobeln & Logik',
      title: 'Wortschatz durch aktives Nachdenken verankern',
      goal: 'Löse 36 klassische Wortschatz-Rätsel (Kreuzwort, Wortsuche, Silben, Buchstabenkette) und 4 Sprachlogik-Denkspiele (A1–C1).',
      dos: [
        'Wort-Knacker (Wordle): Rate das 5- oder 6-Buchstaben-Wort in 6 Versuchen (Grün = richtiger Platz, Gelb = falscher Platz, Grau = nicht enthalten). Bei Bedarf „💡 Hinweis“ nutzen.',
        '4×4 Wort-Verbindung: Finde 4 versteckte Gruppen aus je 4 Wörtern — achte auf Grammatik-, Artikel- oder Bedeutungs-Fallen!',
        'Wortsuche: Klicke zuerst den ERSTEN und dann den LETZTEN Buchstaben eines Wortes im Gitter an.',
        'Treppen-Kreuzwort: Tippe einfach los — die markierten gelben Felder füllen das 🔑 Lösungswort automatisch aus.'
      ],
      donts: [
        'Klicke bei kniffligen Rätseln nicht nach 10 Sekunden auf „Lösung zeigen“ — gerade das kurze Knobeln verankert das Wort tief im Gedächtnis.',
        'Vergiss im Komposita-Labor nicht die goldene Regel: Immer das letzte Wort (Grundwort) bestimmt den Artikel!'
      ],
      tip: 'Im Wort-Knacker kannst du direkt auf deiner physischen Tastatur tippen — inklusive Ä, Ö, Ü, Enter und Backspace.'
    },
    merkbox: {
      badge: 'Merkbox · Active Recall',
      title: 'Gezielt aus eigenen Fehlern lernen',
      goal: 'Alle Fehler aus Schnelltests, Lückentexten und Kuckucksei-Rätseln sowie deine ☆-markierten Wörter landen hier.',
      dos: [
        'Überlege dir die Antwort erst im Kopf (oder sprich sie laut aus), bevor du auf „Antwort zeigen“ klickst.',
        'Entferne eine Karte erst mit „✓ Sitzt!“, wenn du sie wirklich sicher und ohne Zögern beantworten konntest.'
      ],
      donts: [
        'Lass die Merkbox nicht auf 100 Karten anwachsen — 5 Minuten tägliches Leeren wirken Wunder.'
      ],
      tip: 'Du kannst jederzeit zwischen Einzelkarte (Abfrage) und Listenansicht wechseln.'
    },
    results: {
      badge: 'Fortschritt & Konto',
      title: 'Deine Lernstatistik im Blick',
      goal: 'Verfolge deine absolvierten Übungen, Tests und Punkte nach Lernbereich und Niveau.',
      dos: [
        'Melde dich oben rechts optional mit Google an, damit deine Ergebnisse geräteübergreifend gespeichert bleiben.',
        'Auch ohne Anmeldung (als Gast) werden deine Ergebnisse lokal auf diesem Gerät protokolliert.'
      ],
      donts: [
        'Schau nicht nur auf die Prozentzahl — wichtiger ist regelmäßiges Üben in allen 4 Fertigkeiten.'
      ],
      tip: 'Wenn du deine Lernfortschritte mit deiner Lehrkraft teilen möchtest, melde dich einfach einmal kurz mit Google an.'
    },
    about: {
      badge: 'Über mich · Kontakt',
      title: 'Über den Autor der Lernplattform',
      goal: 'Hier erfährst du mehr über Bùi Bảo Quang, seine DaF-Lehrerfahrung und direkte Kontaktmöglichkeiten (DE / VI umschaltbar).',
      dos: [
        'Nutze oben rechts den Schalter „Deutsch / Tiếng Việt“, um die Sprache der Seite umzustellen.',
        'Schreib bei Fragen, Kursanfragen oder Feedback gern direkt per E-Mail oder Zalo.'
      ],
      donts: [
        'Zögere nicht, Fehler oder Themenwünsche zu melden — die Plattform wächst laufend mit echtem Unterrichtsfeedback.'
      ],
      tip: 'Alle Lernbereiche der App bleiben bewusst auf Deutsch, damit du in eine echte deutsche Lernumgebung eintauchst.'
    }
  };

  function resolveGuideKey(view) {
    if (!view || view === 'hub') return 'hub';
    if (view.startsWith('gram')) return 'grammatik';
    if (view.startsWith('wort')) return 'wortschatz';
    if (view.startsWith('lesen')) return 'lesen';
    if (view === 'diktat-lesson') return 'diktat';
    if (view === 'hoer-exam' || view === 'hoer-exam-a2b1') return 'hoerexam';
    if (/^hoer/.test(view)) return 'hoeren';
    if (view.startsWith('schr')) return 'schreiben';
    if (view === 'shadowing-lesson') return 'shadowing';
    if (view === 'sprechen' || view.startsWith('phon')) return 'sprechen';
    if (view.startsWith('spiele')) return 'spiele';
    if (view.startsWith('raetsel')) return 'raetsel';
    if (view === 'merkbox') return 'merkbox';
    if (view === 'results' || view === 'admin') return 'results';
    if (view === 'about') return 'about';
    return 'hub';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  let escBound = false;

  function close() {
    const modal = document.getElementById('tutorialModal');
    if (modal) modal.hidden = true;
  }

  function open(view) {
    const modal = document.getElementById('tutorialModal');
    const body = document.getElementById('tutorialModalBody');
    if (!modal || !body) return;
    const key = resolveGuideKey(view);
    const g = GUIDES[key] || GUIDES.hub;

    body.innerHTML =
      '<div class="tut-head">' +
        '<div>' +
          '<span class="tut-eyebrow">' + esc(g.badge) + '</span>' +
          '<h2 class="tut-title">' + esc(g.title) + '</h2>' +
        '</div>' +
        '<button type="button" class="tut-close" id="btnTutCloseX" aria-label="Schließen">×</button>' +
      '</div>' +
      '<p class="tut-goal">' + esc(g.goal) + '</p>' +
      '<div class="tut-block is-do">' +
        '<h3>✓ So gehst du am besten vor</h3>' +
        '<ol>' + g.dos.map(d => '<li>' + esc(d) + '</li>').join('') + '</ol>' +
      '</div>' +
      '<div class="tut-block is-dont">' +
        '<h3>✕ Das solltest du vermeiden</h3>' +
        '<ul>' + g.donts.map(d => '<li>' + esc(d) + '</li>').join('') + '</ul>' +
      '</div>' +
      '<div class="tut-tip"><strong>💡 Tipp:</strong> ' + esc(g.tip) + '</div>' +
      '<div class="tut-foot">' +
        '<button type="button" class="btn btn-primary btn-sm" id="btnTutOk">Verstanden</button>' +
      '</div>';

    modal.hidden = false;
    const bx = document.getElementById('btnTutCloseX');
    const bo = document.getElementById('btnTutOk');
    if (bx) bx.onclick = close;
    if (bo) bo.onclick = close;
    modal.onclick = e => { if (e.target === modal) close(); };

    if (!escBound) {
      escBound = true;
      window.addEventListener('keydown', e => {
        if (e.key === 'Escape') close();
      });
    }
  }

  return { open, close, resolveGuideKey, getGuide: v => GUIDES[resolveGuideKey(v)] || GUIDES.hub };
})();
