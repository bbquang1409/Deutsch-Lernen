/* ==========================================================================
   Deutsch-Lernen Studio v2 — Visual Interactive Grammar Lab (100% German)
   Upgrades Tab 1 ("1 · Verstehen") across all 64 Grammatik modules with:
     1. Interactive SVG Zeitstrahl (Timeline) for Zeitformen & temporal clauses
     2. Live 5-Slot Satzbau-Transformator (Pos. 0 | Pos. 1 | Pos. 2 Verb | Mittelfeld | Ende)
        for Konnektoren, Satzstruktur, TeKaMoLo, Relativsatz & Passiv
     3. Interactive Entscheidungs-Kompass ("Wann benutze ich was?") for Kasus,
        Wechselpräpositionen, Negation, Adjektivdeklination & Konjunktiv
     4. Complete 100%-German v1 Lehrgang Chapters & Reference Tables (DL_GRAMMATIK_V1_GUIDE)
   ========================================================================== */
window.DLGramLab = (function () {
  'use strict';

  const st = {
    topicId: '',
    vizIdx: 0,
    chapIdx: 0
  };

  /* ── 1. INTERACTIVE SVG ZEITSTRAHL (TIMELINE) ─────────────────────────── */
  const TIMELINE_DATA = {
    zeitformen: {
      title: 'Interaktiver Zeitstrahl · Alle deutschen Zeitformen',
      sub: 'Klicke auf eine Zeitform auf dem Zeitstrahl, um Bildung, Signalwörter und Beispielsatz zu sehen.',
      items: [
        {
          id: 'plusquam', label: 'Plusquamperfekt', x: 75, zone: 'Vorvergangenheit',
          formula: 'hatte / war + Partizip II',
          use: 'Passierte VOR einer anderen Handlung in der Vergangenheit (oft mit „nachdem“ oder „bevor“).',
          example: 'Nachdem ich gelernt hatte, ging ich schlafen.',
          signals: ['nachdem', 'bevor', 'schon vorher']
        },
        {
          id: 'praet', label: 'Präteritum', x: 205, zone: 'Vergangenheit (schriftlich)',
          formula: 'Stamm + -te (oder unregelmäßig)',
          use: 'Schriftliche Erzählungen & Berichte — im Alltag immer für sein, haben & Modalverben!',
          example: 'Gestern war ich müde und konnte nicht kommen.',
          signals: ['damals', 'früher', 'war / hatte / konnte']
        },
        {
          id: 'perf', label: 'Perfekt', x: 335, zone: 'Vergangenheit (Alltag)',
          formula: 'haben / sein (Pos. 2) + Partizip II (Ende)',
          use: 'Standard für gesprochene Vergangenheit im Alltag & in persönlichen E-Mails.',
          example: 'Ich habe gestern Deutsch gelernt und bin nach Hause gefahren.',
          signals: ['gestern', 'letzte Woche', 'schon']
        },
        {
          id: 'praes', label: 'Präsens', x: 475, zone: 'JETZT · Gegenwart',
          formula: 'Verbstamm + -e / -st / -t / -en',
          use: 'Gegenwart, Gewohnheiten, Fakten — und Zukunft mit Zeitangabe („morgen“).',
          example: 'Ich lerne heute Deutsch und fahre morgen nach Berlin.',
          signals: ['jetzt', 'immer', 'morgen']
        },
        {
          id: 'futur', label: 'Futur I', x: 610, zone: 'Zukunft & Vermutung',
          formula: 'werden (Pos. 2) + Infinitiv (Ende)',
          use: 'Pläne, Versprechen, Prognosen und Vermutungen über die Gegenwart.',
          example: 'Nächstes Jahr werde ich in Deutschland studieren.',
          signals: ['bald', 'wahrscheinlich', 'nächstes Jahr']
        }
      ]
    },
    temporal: {
      title: 'Interaktiver Zeitstrahl · Zeitliche Abfolge im Satz',
      sub: 'Klicke auf einen Konnektor, um das zeitliche Verhältnis zwischen Nebensatz und Hauptsatz zu sehen.',
      items: [
        {
          id: 'nachdem', label: 'nachdem', x: 110, zone: 'Aktion 1 → dann Aktion 2',
          formula: 'nachdem + Vorzeitigkeit (Perfekt/Plusq.), Hauptsatz',
          use: 'Zuerst passiert der nachdem-Satz (eine Zeitstufe früher!), danach der Hauptsatz.',
          example: 'Nachdem ich gefrühstückt habe, putze ich meine Zähne.',
          signals: ['Perfekt → Präsens', 'Plusq. → Präteritum']
        },
        {
          id: 'als', label: 'als (1× Vergangenheit)', x: 245, zone: 'Einmalig früher',
          formula: 'als + Vergangenheit (Verb am Ende)',
          use: 'Nur für EINMALIGE Ereignisse in der Vergangenheit (Kindheit, ein bestimmter Tag).',
          example: 'Als ich letztes Jahr in München war, schneite es.',
          signals: ['einmalig', 'damals', 'letztes Jahr']
        },
        {
          id: 'waehrend', label: 'während', x: 375, zone: 'Gleichzeitig (=)',
          formula: 'während + parallele Handlung (Verb am Ende)',
          use: 'Zwei Handlungen laufen genau zur selben Zeit parallel ab.',
          example: 'Während ich frühstücke, höre ich deutsche Nachrichten.',
          signals: ['parallel', 'gleichzeitig']
        },
        {
          id: 'wenn', label: 'wenn (immer / Gegenwart)', x: 500, zone: 'Wiederholt / Gegenwart',
          formula: 'wenn + Gegenwart / Zukunft / Routine',
          use: 'Gegenwart, Zukunft — und in der Vergangenheit nur bei WIEDERHOLTEN Routinen („immer wenn“).',
          example: 'Immer wenn ich im Bus sitze, lerne ich neue Wörter.',
          signals: ['immer', 'jedes Mal', 'Zukunft']
        },
        {
          id: 'bevor', label: 'bevor', x: 615, zone: 'Aktion 1 → vor Aktion 2',
          formula: 'bevor + spätere Aktion (Verb am Ende)',
          use: 'Der Hauptsatz passiert zuerst — noch vor dem Ereignis im bevor-Satz.',
          example: 'Bevor ich zur Arbeit fahre, trinke ich einen Kaffee.',
          signals: ['vorher', 'zuerst Hauptsatz']
        }
      ]
    }
  };

  /* ── 2. LIVE 5-SLOT SATZBAU-TRANSFORMATOR ─────────────────────────────── */
  const SYNTAX_LABS = {
    konnektoren: {
      title: 'Live Satzbau-Transformator · Position 0 · 1 · Verb am Ende',
      sub: 'Klicke durch die 5 Varianten und beobachte, wie das konjugierte Verb wandert!',
      steps: [
        {
          btn: 'Pos. 0: denn',
          tag: 'Hauptsatz + Hauptsatz (Position 0)',
          p0: 'denn', p1: 'es', p2: 'regnet', mid: 'heute stark.', end: '—',
          note: '„und, aber, oder, denn, sondern“ stehen auf Position 0 — danach bleibt alles normal (Subjekt Pos. 1, Verb Pos. 2).'
        },
        {
          btn: 'Pos. 1: deshalb',
          tag: 'Konjunktionaladverb (Inversion!)',
          p0: '—', p1: 'Deshalb', p2: 'bleibe', mid: 'ich heute zu Hause.', end: '—',
          note: '„deshalb, trotzdem, dann, sonst, außerdem“ besetzen Position 1 → das Verb MUSS direkt auf Position 2 folgen!'
        },
        {
          btn: 'Nebensatz: weil',
          tag: 'Konjunktion (Verb wandert ans Ende!)',
          p0: 'weil', p1: 'es', p2: '—', mid: 'heute stark', end: 'regnet.',
          note: 'Nach „weil, dass, obwohl, wenn, während, sodass“ springt das konjugierte Verb ganz ans Satzende.'
        },
        {
          btn: 'Vorfeld: Weil …, Verb!',
          tag: 'Nebensatz auf Position 1',
          p0: '—', p1: 'Weil es regnet,', p2: 'bleibe', mid: 'ich heute zu Hause.', end: '—',
          note: 'Steht der Nebensatz vorne, zählt er komplett als Position 1 → direkt nach dem Komma folgt das Verb (Verb-Komma-Verb)!'
        },
        {
          btn: 'Genitiv: wegen',
          tag: 'Präposition + Nomen (kein 2. Verb!)',
          p0: '—', p1: 'Wegen des Regens', p2: 'bleibe', mid: 'ich heute zu Hause.', end: '—',
          note: '„wegen / trotz / während“ sind Präpositionen + Nomen im Genitiv — sie bilden keinen Nebensatz und brauchen kein zweites Verb.'
        }
      ]
    },
    dass_ob: {
      title: 'Satzbau mit „dass“ und „ob“ · Verb am Satzende',
      sub: 'Vergleiche den normalen Hauptsatz mit einem dass-Satz (Fakt) und einem ob-Satz (indirekte Ja/Nein-Frage).',
      steps: [
        {
          btn: 'Hauptsatz (Ausgangslage)',
          tag: 'Verb auf Position 2',
          p0: '—', p1: 'Der Kurs', p2: 'findet', mid: 'morgen', end: 'statt.',
          note: 'Im Hauptsatz steht das konjugierte Verb „findet“ auf Position 2 und die Vorsilbe „statt“ am Ende.'
        },
        {
          btn: 'Mit „dass“ (Fakt / Meinung)',
          tag: 'Nebensatz → Verb ans Ende',
          p0: 'dass', p1: 'der Kurs', p2: '—', mid: 'morgen', end: 'stattfindet.',
          note: 'Ich weiß, dass der Kurs morgen stattfindet. Nach „dass“ schließen sich Vorsilbe und Verb am Satzende zusammen.'
        },
        {
          btn: 'Mit „ob“ (Ja/Nein-Frage)',
          tag: 'Indirekte Frage → Verb ans Ende',
          p0: 'ob', p1: 'der Kurs', p2: '—', mid: 'morgen', end: 'stattfindet.',
          note: 'Ich weiß nicht, ob der Kurs morgen stattfindet. „ob“ benutzt man immer, wenn etwas unsicher ist oder eine Ja/Nein-Frage indirekt wird.'
        },
        {
          btn: 'W-Frage indirekt (wann)',
          tag: 'Fragewort leitet Nebensatz ein',
          p0: 'wann', p1: 'der Kurs', p2: '—', mid: 'morgen', end: 'stattfindet.',
          note: 'Ich frage, wann der Kurs morgen stattfindet. Bei W-Fragen bleibt das Fragewort (wann, wo, wer) stehen — kein „ob“!'
        }
      ]
    },
    obwohl_trotzdem: {
      title: 'Gegensatz ausdrücken: obwohl · trotzdem · trotz',
      sub: 'Gleicher Gegensatz, drei verschiedene Verbpositionen.',
      steps: [
        {
          btn: 'Nebensatz: obwohl',
          tag: 'Konjunktion → Verb am Satzende',
          p0: 'obwohl', p1: 'es', p2: '—', mid: 'stark', end: 'regnet.',
          note: 'Wir gehen spazieren, obwohl es stark regnet. Nach „obwohl“ wandert das Verb „regnet“ ans Ende.'
        },
        {
          btn: 'Position 1: trotzdem',
          tag: 'Adverb auf Pos. 1 → Verb auf Pos. 2',
          p0: '—', p1: 'Trotzdem', p2: 'gehen', mid: 'wir spazieren.', end: '—',
          note: 'Es regnet stark. Trotzdem gehen wir spazieren. „Trotzdem“ steht auf Position 1, das Verb folgt sofort davor.'
        },
        {
          btn: 'Präposition: trotz + Genitiv',
          tag: 'Kein Nebensatz, kein zweites Verb',
          p0: '—', p1: 'Trotz des Regens', p2: 'gehen', mid: 'wir spazieren.', end: '—',
          note: 'Nach der Präposition „trotz“ steht ein Nomen im Genitiv (trotz des Regens) — das ganze Satzglied besetzt Position 1.'
        }
      ]
    },
    satzstruktur: {
      title: 'Live Satzbau-Transformator · Position 2 & Satzklammer',
      sub: 'Sieh direkt, was auf Position 1, Position 2 und am Satzende steht.',
      steps: [
        {
          btn: 'Aussagesatz',
          tag: 'Subjekt auf Pos. 1 · Verb auf Pos. 2',
          p0: '—', p1: 'Ich', p2: 'lerne', mid: 'heute in München Deutsch.', end: '—',
          note: 'Im deutschen Aussagesatz steht das konjugierte Verb IMMER fest auf Position 2.'
        },
        {
          btn: 'Inversion (Zeit vorne)',
          tag: 'Zeit auf Pos. 1 → Subjekt hinter Verb!',
          p0: '—', p1: 'Heute', p2: 'lerne', mid: 'ich in München Deutsch.', end: '—',
          note: 'Steht „Heute“ auf Position 1, rutscht das Subjekt „ich“ hinter das Verb — das Verb bleibt unbeweglich auf Position 2!'
        },
        {
          btn: 'Satzklammer (Modalverb)',
          tag: 'Modalverb Pos. 2 · Infinitiv am Ende',
          p0: '—', p1: 'Ich', p2: 'möchte', mid: 'heute abend eine Suppe', end: 'kochen.',
          note: 'Modalverb (Pos. 2) und Infinitiv (Ende) bilden eine Klammer um das ganze Mittelfeld.'
        },
        {
          btn: 'Trennbares Verb',
          tag: 'Stamm Pos. 2 · Vorsilbe am Ende',
          p0: '—', p1: 'Der Zug', p2: 'kommt', mid: 'um 18 Uhr pünktlich', end: 'an.',
          note: 'Bei trennbaren Verben (ankommen, aufstehen, einkaufen) fliegt die Vorsilbe ganz ans Ende.'
        },
        {
          btn: 'Ja/Nein-Frage',
          tag: 'Verb auf Position 1!',
          p0: '—', p1: '—', p2: 'Kommst', mid: 'du morgen pünktlich', end: 'mit?',
          note: 'In Ja/Nein-Fragen gibt es kein Vorfeld — das konjugierte Verb startet direkt den Satz.'
        }
      ]
    },
    tekamolo: {
      title: 'Live TeKaMoLo-Schiene · Die Reihenfolge im Mittelfeld',
      sub: 'Klicke auf die Varianten und prüfe die feste Reihenfolge Temporal → Kausal → Modal → Lokal.',
      steps: [
        {
          btn: 'Standard: TE · KA · MO · LO',
          tag: 'Subjekt auf Position 1',
          p0: '—', p1: 'Ich', p2: 'fahre', mid: 'morgen (TE) · wegen des Kurses (KA) · mit dem Bus (MO) · ins Zentrum (LO).', end: '—',
          note: 'Merksatz: Wann? (Temporal) → Warum? (Kausal) → Wie? (Modal) → Wo/Wohin? (Lokal).'
        },
        {
          btn: 'TE betont auf Pos. 1',
          tag: 'Temporal ins Vorfeld (sehr natürlich!)',
          p0: '—', p1: 'Morgen', p2: 'fahre', mid: 'ich wegen des Kurses (KA) · mit dem Bus (MO) · ins Zentrum (LO).', end: '—',
          note: 'Zieht man „Morgen“ nach vorne auf Position 1, bleiben die übrigen Angaben in der Reihenfolge KA → MO → LO.'
        },
        {
          btn: 'Mit Satzklammer (Perfekt)',
          tag: 'TeKaMoLo steht IN der Klammer',
          p0: '—', p1: 'Ich', p2: 'bin', mid: 'gestern (TE) · aus Freude (KA) · schnell (MO) · nach Hause (LO)', end: 'gegangen.',
          note: 'Alle vier Angaben liegen zwischen Hilfsverb (Pos. 2) und Partizip II (Ende).'
        }
      ]
    },
    passiv: {
      title: 'Live Aktiv → Passiv Transformator',
      sub: 'Beobachte, wie das Akkusativ-Objekt zum neuen Subjekt wird.',
      steps: [
        {
          btn: 'Aktiv (Handelnder)',
          tag: 'Wer handelt? → Der Mechaniker',
          p0: '—', p1: 'Der Mechaniker', p2: 'repariert', mid: 'das Auto (Akkusativ).', end: '—',
          note: 'Im Aktiv steht der Handelnde als Subjekt im Fokus.'
        },
        {
          btn: 'Vorgangspassiv (Präsens)',
          tag: 'Handlung im Fokus: werden + Partizip II',
          p0: '—', p1: 'Das Auto', p2: 'wird', mid: '(vom Mechaniker)', end: 'repariert.',
          note: 'Das frühere Objekt („das Auto“) wird Subjekt (Nominativ). Der Handelnde ist optional („von + Dativ“).'
        },
        {
          btn: 'Vorgangspassiv (Präteritum)',
          tag: 'Vergangenheit: wurde + Partizip II',
          p0: '—', p1: 'Das Auto', p2: 'wurde', mid: 'gestern schnell', end: 'repariert.',
          note: 'Für vergangene Vorgänge nutzt man im Passiv fast immer „wurde + Partizip II“.'
        },
        {
          btn: 'Zustandspassiv',
          tag: 'Ergebnis im Fokus: sein + Partizip II',
          p0: '—', p1: 'Das Auto', p2: 'ist', mid: 'jetzt fertig', end: 'repariert.',
          note: 'Das Zustandspassiv beschreibt den fertigen Zustand NACH dem Vorgang — nicht mehr die Aktion selbst.'
        }
      ]
    },
    relativ: {
      title: 'Live Relativsatz-Baukasten · Genus aus Bezugswort, Kasus aus Verb',
      sub: 'Klicke durch die 4 Fälle und sieh, warum sich das Relativpronomen ändert.',
      steps: [
        {
          btn: 'Nominativ (Subjekt)',
          tag: 'der Mann → Wer hilft mir? → der',
          p0: 'der', p1: 'mir immer', p2: '—', mid: 'bei Mathe', end: 'hilft.',
          note: 'Bezugswort „der Mann“ (maskulin) + Subjekt im Relativsatz (Nominativ) → der.'
        },
        {
          btn: 'Akkusativ (Objekt)',
          tag: 'der Mann → Wen kenne ich? → den',
          p0: 'den', p1: 'ich seit Jahren', p2: '—', mid: 'sehr gut', end: 'kenne.',
          note: '„kennen“ braucht Akkusativ → maskulin Akkusativ = den.'
        },
        {
          btn: 'Dativ (mit Verb/Präp.)',
          tag: 'der Mann → Wem vertraue ich? → dem',
          p0: 'dem', p1: 'ich blind', p2: '—', mid: 'jederzeit', end: 'vertraue.',
          note: '„vertrauen“ verlangt Dativ → maskulin Dativ = dem (Plural Dativ: denen!).'
        },
        {
          btn: 'Genitiv (Besitz · B2)',
          tag: 'der Mann → Wessen Auto? → dessen',
          p0: 'dessen', p1: 'Auto vor der Tür', p2: '—', mid: 'seit gestern', end: 'steht.',
          note: 'Im Genitiv: maskulin/neutrum → dessen · feminin/Plural → deren (ohne Artikel danach!).'
        }
      ]
    },
    wort_es: {
      title: 'Live „es“-Transformator · Wann bleibt „es“, wann fällt es weg?',
      sub: 'Klicke durch alle 4 Fälle und sieh sofort, wie Vorfeld-„es“ und Korrelat-„es“ verschwinden!',
      steps: [
        {
          btn: 'Obligatorisch: es gibt',
          tag: 'Echtes Subjekt → BLEIBT IMMER!',
          p0: '—', p1: 'Heute', p2: 'gibt', mid: 'es viele Angebote.', end: '—',
          note: 'Bei Wetterverben, „es gibt“, „es geht mir gut“ und „es handelt sich um“ darf „es“ NIEMALS fehlen.'
        },
        {
          btn: 'Vorfeld-es (Pos. 1)',
          tag: 'Platzhalter auf Position 1',
          p0: '—', p1: 'Es', p2: 'wird', mid: 'heute Abend viel', end: 'getanzt.',
          note: 'Steht nichts anderes auf Pos. 1, hält „Es“ den Platz vor dem Verb frei.'
        },
        {
          btn: 'Inversion → es WEG!',
          tag: 'Vorfeld besetzt → „es“ verschwindet!',
          p0: '—', p1: 'Heute Abend', p2: 'wird', mid: '(kein es!) viel', end: 'getanzt.',
          note: 'Sobald „Heute Abend“ auf Position 1 rückt, fällt das Vorfeld-„es“ komplett weg!'
        },
        {
          btn: 'Korrelat-es → WEG!',
          tag: 'dass-Satz auf Pos. 1 → kein „es“!',
          p0: '—', p1: 'Dass du kommst,', p2: 'freut', mid: 'mich sehr.', end: '—',
          note: 'Normal: „Es freut mich, dass du kommst.“ Steht der Nebensatz vorne, entfällt „es“!'
        }
      ]
    }
  };

  /* ── 3. INTERAKTIVER ENTSCHEIDUNGS-KOMPASS ("WANN BENUTZE ICH WAS?") ──── */
  const COMPASS_LABS = {
    kasus: {
      title: 'Entscheidungs-Kompass · Welcher Fall (Kasus)?',
      sub: 'Stelle dem Satz die richtige Frage — der Kompass zeigt sofort Fall und maskuline Signalform.',
      nodes: [
        { q: 'Wer oder was handelt?', badge: 'Nominativ', form: 'der · ein · kein', ex: 'Der Lehrer erklärt die Regel.', tip: 'Subjekt + nach sein / werden / bleiben.' },
        { q: 'Wen oder was? (Ziel)', badge: 'Akkusativ', form: 'den · einen · keinen', ex: 'Ich suche den Schlüssel.', tip: 'Direktes Objekt + nach für, ohne, gegen, durch, um.' },
        { q: 'Wem? / Wo? (Empfänger)', badge: 'Dativ', form: 'dem · einem · Plural -n', ex: 'Ich helfe dem Freund.', tip: 'Person/Empfänger + nach mit, nach, aus, zu, von, bei, seit.' },
        { q: 'Wessen? (Besitz)', badge: 'Genitiv', form: 'des …-(e)s · der', ex: 'Wegen des Regens bleiben wir hier.', tip: 'Besitz + nach wegen, trotz, während, statt.' }
      ]
    },
    wechsel: {
      title: 'Entscheidungs-Kompass · Wo? (Dativ) vs. Wohin? (Akkusativ)',
      sub: 'Die 9 Wechselpräpositionen: in · an · auf · unter · über · vor · hinter · neben · zwischen',
      nodes: [
        { q: 'Frage: WO? (Ruhe / Position)', badge: 'DATIV', form: 'im · am · auf dem · in der', ex: 'Das Buch liegt auf dem Tisch.', tip: 'Positionsverben (intransitiv): liegen, stehen, sitzen, hängen, stecken.' },
        { q: 'Frage: WOHIN? (Bewegung / Ziel)', badge: 'AKKUSATIV', form: 'ins · ans · auf den · in die', ex: 'Ich lege das Buch auf den Tisch.', tip: 'Richtungsverben (transitiv): legen, stellen, setzen, hängen, stecken.' }
      ]
    },
    negation: {
      title: 'Entscheidungs-Kompass · „kein“ oder „nicht“?',
      sub: 'Prüfe in 2 Sekunden, was du im Satz verneinen möchtest:',
      nodes: [
        { q: 'Nomen mit ein / eine / ohne Artikel', badge: 'KEIN-', form: 'kein · keine · keinen', ex: 'Ich habe keinen Hunger und keine Zeit.', tip: '„kein“ ersetzt „ein“ oder den Nullartikel und wird wie „ein“ dekliniert.' },
        { q: 'Verb, Adjektiv, Adverb oder bestimmter Artikel', badge: 'NICHT', form: 'nicht (vor Adjektiv / am Ende)', ex: 'Ich komme heute nicht. Das ist nicht mein Auto.', tip: 'Steht „der/die/das“ oder „mein/dein“ vor dem Nomen → immer „nicht“!' }
      ]
    },
    konjunktiv: {
      title: 'Entscheidungs-Kompass · Konjunktiv I vs. Konjunktiv II',
      sub: 'Wähle die Situation — die richtige Form erscheint sofort.',
      nodes: [
        { q: 'Höfliche Bitte / Wunsch / Hypothese (Gegenwart)', badge: 'Konjunktiv II', form: 'wäre · hätte · könnte · würde + Inf.', ex: 'Könnten Sie mir helfen? Wenn ich Zeit hätte, würde ich reisen.', tip: 'Für sein, haben & Modalverben immer die eigene Form (nie „würde sein“!).' },
        { q: 'Irrealis in der Vergangenheit (zu spät!)', badge: 'Konj. II Verg.', form: 'hätte / wäre + Partizip II', ex: 'Wenn ich früher losgefahren wäre, hätte ich den Zug erreicht.', tip: 'Die Situation ist vorbei und nicht mehr änderbar.' },
        { q: 'Neutrale Wiedergabe / Nachrichten (B2–C1)', badge: 'Konjunktiv I', form: 'er sei · sie habe · er komme', ex: 'Die Ministerin sagte, das Projekt sei erfolgreich.', tip: 'Ist Konj. I identisch mit Indikativ (z. B. „sie kommen“) → Ersatzform Konj. II („kämen“).' }
      ]
    },
    adjdek: {
      title: 'Entscheidungs-Kompass · Adjektivdeklination in 3 Schritten',
      sub: 'Die Signal-Regel: Hat der Artikel schon das Kasus-Signal, „schläft“ das Adjektiv (-e / -en)!',
      nodes: [
        { q: 'Nach der / die / das (schwache Dekl.)', badge: 'Nur -e oder -en!', form: 'Nom. Sg. & Akk. f/n → -e · sonst -en', ex: 'der alte Mann · den alten Mann · mit dem alten Mann', tip: 'Der bestimmte Artikel trägt schon das klare Signal → Adjektiv braucht nur -e oder -en.' },
        { q: 'Nach ein / mein / kein (gemischte Dekl.)', badge: 'Signal fehlt? → Adjektiv hilft!', form: 'ein alter Mann · ein altes Haus', ex: 'Ein guter Freund schenkt mir ein schönes Buch.', tip: 'Bei „ein“ (mask. Nom., neutr. Nom./Akk.) fehlt die Endung → Adjektiv übernimmt -er / -es.' },
        { q: 'Ohne Artikel (starke Dekl.)', badge: 'Adjektiv trägt das Signal!', form: 'guter Kaffee · frische Milch · kaltes Wasser', ex: 'Ich trinke gern heißen Kaffee mit kalter Milch.', tip: 'Das Adjektiv übernimmt die Endung von der/die/das (Ausnahme: Genitiv m/n → -en).' }
      ]
    },
    hin_her: {
      title: 'Entscheidungs-Kompass · Wo? vs. hin (weg) vs. her (zu mir)',
      sub: 'Wähle Perspektive und Bewegung — sofort siehst du das passende Adverb.',
      nodes: [
        { q: 'Wo? (Ruhe / Position)', badge: 'Positionsadverb', form: 'drinnen · draußen · oben · unten · dort', ex: 'Die Kinder spielen draußen im Garten.', tip: 'Keine Richtungsänderung — die Person bleibt am selben Ort.' },
        { q: 'Wohin? (WEG vom Sprecher)', badge: 'hin- (weg von mir)', form: 'hinein · hinaus · hinauf · dorthin', ex: 'Ich gehe jetzt nach draußen hinaus (raus).', tip: 'Bewegung führt vom Sprecher weg zu einem Ziel.' },
        { q: 'Wohin? (ZUM Sprecher)', badge: 'her- (zu mir)', form: 'herein · heraus · herauf · hierher', ex: 'Komm bitte herein (rein), es ist kalt!', tip: 'Bewegung führt direkt zum Standort des Sprechers.' }
      ]
    },
    lassen_werden: {
      title: 'Entscheidungs-Kompass · lassen & die 4 Funktionen von werden',
      sub: 'Klicke auf das Muster — so unterscheidest du alle Bedeutungen auf einen Blick.',
      nodes: [
        { q: 'Nicht selbst tun (Auftrag / Service)', badge: 'machen lassen', form: 'lassen (Pos. 2) + Infinitiv ohne zu', ex: 'Ich lasse mein Fahrrad in der Werkstatt reparieren.', tip: 'Auch für Erlaubnis: „Sie lässt die Kinder spielen.“' },
        { q: 'Etwas ist möglich (Passiversatz)', badge: 'sich lassen + Inf.', form: 'lässt sich + Infinitiv (= kann … werden)', ex: 'Das Problem lässt sich schnell lösen.', tip: 'Eleganter B1/B2-Ersatz für „kann gelöst werden“.' },
        { q: 'Veränderung / Beruf (Vollverb)', badge: 'werden + Nomen/Adj.', form: 'wird Arzt · wird kalt · wird besser', ex: 'Im Herbst werden die Tage kürzer.', tip: 'Kein zweites Verb am Ende → Vollverb „werden“.' },
        { q: 'Zukunft vs. Passiv', badge: 'werden + Inf. / P.II', form: '+ Infinitiv = Futur · + Partizip II = Passiv', ex: 'Er wird kommen (Futur) · Das Haus wird gebaut (Passiv).', tip: 'Schau immer auf das Wort am Satzende: Infinitiv oder Partizip II!' }
      ]
    }
  };

  const LAB_BY_TOPIC = {
    'a2-perfekt': { kind: 'timeline', key: 'zeitformen' },
    'b1-satzbildung': { kind: 'timeline', key: 'zeitformen' },
    'c1-futur2-doppelinfinitiv': { kind: 'timeline', key: 'zeitformen' },
    'b1-nebensatz-2': { kind: 'timeline', key: 'temporal' },
    'b1-weil-denn': { kind: 'syntax', key: 'konnektoren' },
    'b1-konnektoren': { kind: 'syntax', key: 'konnektoren' },
    'b1-nebensatz-1': { kind: 'syntax', key: 'dass_ob' },
    'b1-obwohl-trotzdem': { kind: 'syntax', key: 'obwohl_trotzdem' },
    'a1-satzstruktur': { kind: 'syntax', key: 'satzstruktur' },
    'a1-modalverben': { kind: 'syntax', key: 'satzstruktur' },
    'b2-komplexer-satzbau': { kind: 'syntax', key: 'satzstruktur' },
    'b1-tekamolo': { kind: 'syntax', key: 'tekamolo' },
    'b2-wort-es': { kind: 'syntax', key: 'wort_es' },
    'b1-passiv': { kind: 'syntax', key: 'passiv' },
    'b2-passiv-plus': { kind: 'syntax', key: 'passiv' },
    'b1-relativsatz': { kind: 'syntax', key: 'relativ' },
    'b2-relativsatz-b2': { kind: 'syntax', key: 'relativ' },
    'a1-nom-akk': { kind: 'compass', key: 'kasus' },
    'a1-kasus-training': { kind: 'compass', key: 'kasus' },
    'a2-verben-akk-dat': { kind: 'compass', key: 'kasus' },
    'b1-genitiv': { kind: 'compass', key: 'kasus' },
    'b2-indefinitpronomen': { kind: 'compass', key: 'kasus' },
    'a2-wechselpraep': { kind: 'compass', key: 'wechsel' },
    'b1-wechselpraep-b1': { kind: 'compass', key: 'wechsel' },
    'a2-positions-direktional': { kind: 'compass', key: 'hin_her' },
    'b1-lassen-werden': { kind: 'compass', key: 'lassen_werden' },
    'a1-negation': { kind: 'compass', key: 'negation' },
    'b1-konjunktiv2': { kind: 'compass', key: 'konjunktiv' },
    'b2-konjunktiv2': { kind: 'compass', key: 'konjunktiv' },
    'b2-konjunktiv2-verg': { kind: 'compass', key: 'konjunktiv' },
    'b2-konjunktiv1-presse': { kind: 'compass', key: 'konjunktiv' },
    'b2-indirekte-rede': { kind: 'compass', key: 'konjunktiv' },
    'c1-konjunktiv2-c1': { kind: 'compass', key: 'konjunktiv' },
    'b1-adjektivdeklination': { kind: 'compass', key: 'adjdek' },
    'b2-adjektive-b2': { kind: 'compass', key: 'adjdek' },
    'b1-adjektive-nomen': { kind: 'compass', key: 'adjdek' }
  };

  function pickLabType(g) {
    return LAB_BY_TOPIC[g.id] || null;
  }

  function renderTimeline(cfg, esc) {
    const idx = Math.min(st.vizIdx, cfg.items.length - 1);
    const cur = cfg.items[idx];
    const svgNodes = cfg.items.map((it, i) => {
      const act = i === idx;
      return '<g class="gl-tl-node' + (act ? ' is-active' : '') + '" data-glviz="' + i + '" tabindex="0" role="button">' +
        '<circle cx="' + it.x + '" cy="54" r="' + (act ? 12 : 8) + '" fill="' + (act ? '#244e91' : '#ffffff') + '" stroke="' + (act ? '#9fd0ff' : '#3b6dbb') + '" stroke-width="' + (act ? 3.5 : 2.5) + '"/>' +
        '<text x="' + it.x + '" y="26" text-anchor="middle" font-size="11.5" font-weight="' + (act ? '800' : '600') + '" fill="' + (act ? '#142b50' : '#466188') + '">' + esc(it.label) + '</text>' +
        '<text x="' + it.x + '" y="86" text-anchor="middle" font-size="10" font-weight="600" fill="#60789b">' + esc(it.zone) + '</text>' +
      '</g>';
    }).join('');

    return '<section class="gl-card">' +
      '<div class="gl-head"><div><span class="gl-kicker">Interaktives Modell</span><h3>' + esc(cfg.title) + '</h3><p>' + esc(cfg.sub) + '</p></div></div>' +
      '<div class="gl-tl-wrap">' +
        '<svg viewBox="0 0 690 102" class="gl-tl-svg" role="img" aria-label="' + esc(cfg.title) + '">' +
          '<defs><linearGradient id="glTlGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#93b7e8"/><stop offset="68%" stop-color="#294e91"/><stop offset="100%" stop-color="#5698e6"/></linearGradient></defs>' +
          '<line x1="36" y1="54" x2="652" y2="54" stroke="url(#glTlGrad)" stroke-width="4" stroke-linecap="round"/>' +
          '<polygon points="650,47 666,54 650,61" fill="#5698e6"/>' +
          svgNodes +
        '</svg>' +
      '</div>' +
      '<div class="pill-bar" style="margin:10px 0 12px">' +
        cfg.items.map((it, i) => '<button type="button" class="' + (i === idx ? 'is-active' : '') + '" data-glviz="' + i + '">' + esc(it.label) + '</button>').join('') +
      '</div>' +
      '<div class="gl-detail">' +
        '<div class="gl-detail-top"><span class="badge badge-dark">' + esc(cur.label) + '</span><code class="gl-formula">' + esc(cur.formula) + '</code></div>' +
        '<p class="gl-use">' + esc(cur.use) + '</p>' +
        '<div class="gl-ex-row">' +
          '<span class="gl-ex">„' + esc(cur.example) + '“</span>' +
          '<button type="button" class="btn btn-soft btn-sm" data-glspeak="' + esc(cur.example) + '">🔊 Anhören</button>' +
        '</div>' +
        '<div class="gl-signals"><span>Signalwörter:</span>' + cur.signals.map(s => '<span class="gl-chip">' + esc(s) + '</span>').join('') + '</div>' +
      '</div>' +
    '</section>';
  }

  function renderSyntaxLab(cfg, esc) {
    const idx = Math.min(st.vizIdx, cfg.steps.length - 1);
    const cur = cfg.steps[idx];
    const spoken = [cur.p0, cur.p1, cur.p2, cur.mid, cur.end].filter(x => x && x !== '—').join(' ').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

    return '<section class="gl-card">' +
      '<div class="gl-head"><div><span class="gl-kicker">Interaktiver Satzbau-Transformator</span><h3>' + esc(cfg.title) + '</h3><p>' + esc(cfg.sub) + '</p></div></div>' +
      '<div class="pill-bar" style="margin-bottom:14px">' +
        cfg.steps.map((s, i) => '<button type="button" class="' + (i === idx ? 'is-active' : '') + '" data-glviz="' + i + '">' + esc(s.btn) + '</button>').join('') +
      '</div>' +
      '<div class="gl-rail">' +
        '<div class="gl-slot' + (cur.p0 !== '—' ? ' is-conj' : ' is-empty') + '"><span>Pos. 0 / Konj.</span><strong>' + esc(cur.p0) + '</strong></div>' +
        '<div class="gl-slot' + (cur.p1 !== '—' ? ' is-pref' : ' is-empty') + '"><span>Pos. 1 (Vorfeld)</span><strong>' + esc(cur.p1) + '</strong></div>' +
        '<div class="gl-slot' + (cur.p2 !== '—' ? ' is-verb' : ' is-empty') + '"><span>Pos. 2 (Verb)</span><strong>' + esc(cur.p2) + '</strong></div>' +
        '<div class="gl-slot"><span>Mittelfeld</span><strong>' + esc(cur.mid) + '</strong></div>' +
        '<div class="gl-slot' + (cur.end !== '—' ? ' is-verb' : ' is-empty') + '"><span>Satzende (Verb 2)</span><strong>' + esc(cur.end) + '</strong></div>' +
      '</div>' +
      '<div class="gl-detail" style="margin-top:12px">' +
        '<div class="gl-detail-top"><span class="badge badge-dark">' + esc(cur.tag) + '</span><button type="button" class="btn btn-soft btn-sm" data-glspeak="' + esc(spoken) + '">🔊 Anhören</button></div>' +
        '<p class="gl-use" style="margin-bottom:0">' + esc(cur.note) + '</p>' +
      '</div>' +
    '</section>';
  }

  function renderCompass(cfg, esc) {
    const idx = Math.min(st.vizIdx, cfg.nodes.length - 1);
    const cur = cfg.nodes[idx];
    return '<section class="gl-card">' +
      '<div class="gl-head"><div><span class="gl-kicker">Entscheidungs-Kompass</span><h3>' + esc(cfg.title) + '</h3><p>' + esc(cfg.sub) + '</p></div></div>' +
      '<div class="gl-compass-grid">' +
        cfg.nodes.map((n, i) =>
          '<button type="button" class="gl-cnode' + (i === idx ? ' is-active' : '') + '" data-glviz="' + i + '">' +
            '<span class="gl-cnode-q">' + esc(n.q) + '</span>' +
            '<span class="gl-cnode-b">' + esc(n.badge) + '</span>' +
          '</button>'
        ).join('') +
      '</div>' +
      '<div class="gl-detail" style="margin-top:12px">' +
        '<div class="gl-detail-top"><span class="badge badge-dark">' + esc(cur.badge) + '</span><code class="gl-formula">' + esc(cur.form) + '</code></div>' +
        '<div class="gl-ex-row">' +
          '<span class="gl-ex">„' + esc(cur.ex) + '“</span>' +
          '<button type="button" class="btn btn-soft btn-sm" data-glspeak="' + esc(cur.ex) + '">🔊 Anhören</button>' +
        '</div>' +
        '<p class="gl-use" style="margin:8px 0 0">' + esc(cur.tip) + '</p>' +
      '</div>' +
    '</section>';
  }

  function renderGuideChapters(g, esc) {
    const chs = (window.DL_GRAMMATIK_V1_GUIDE && window.DL_GRAMMATIK_V1_GUIDE[g.id]) || [];
    if (!chs.length) return '';
    const ci = Math.min(st.chapIdx, chs.length - 1);
    const cur = chs[ci];
    const tblsHtml = (cur.tables || []).map(tbl =>
      '<div class="gl-tbl-wrap"><table class="gl-tbl">' +
        (tbl.headers && tbl.headers.length
          ? '<thead><tr>' + tbl.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead>'
          : '') +
        '<tbody>' +
          tbl.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') +
        '</tbody>' +
      '</table></div>'
    ).join('');

    return '<section class="gl-card gl-guide">' +
      '<div class="gl-head"><div><span class="gl-kicker">Lehrgang &amp; Regel-Tafeln</span><h3>Ausführliche Erklärung (' + chs.length + (chs.length === 1 ? ' Kapitel' : ' Kapitel') + ')</h3></div></div>' +
      (chs.length > 1
        ? '<div class="pill-bar" style="margin-bottom:12px">' +
            chs.map((c, i) => '<button type="button" class="' + (i === ci ? 'is-active' : '') + '" data-glchap="' + i + '">' + (i + 1) + ' · ' + esc(c.title.slice(0, 34)) + '</button>').join('') +
          '</div>'
        : '') +
      '<h4 class="gl-chap-title">' + esc(cur.title) + '</h4>' +
      (cur.points && cur.points.length
        ? '<ul class="gl-points">' + cur.points.slice(0, 12).map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>'
        : '') +
      tblsHtml +
    '</section>';
  }

  return {
    reset(topicId) {
      if (st.topicId !== topicId) {
        st.topicId = topicId || '';
        st.vizIdx = 0;
        st.chapIdx = 0;
      }
    },

    render(g, esc) {
      if (!g) return '';
      if (st.topicId !== g.id) {
        st.topicId = g.id;
        st.vizIdx = 0;
        st.chapIdx = 0;
      }
      let out = '';
      const lab = pickLabType(g);
      if (lab) {
        if (lab.kind === 'timeline') out += renderTimeline(TIMELINE_DATA[lab.key], esc);
        else if (lab.kind === 'syntax') out += renderSyntaxLab(SYNTAX_LABS[lab.key], esc);
        else if (lab.kind === 'compass') out += renderCompass(COMPASS_LABS[lab.key], esc);
      }
      out += renderGuideChapters(g, esc);
      return out;
    },

    bind(rootEl, onChange, speakDe) {
      if (!rootEl) return;
      rootEl.querySelectorAll('[data-glviz]').forEach(el => {
        el.onclick = () => { st.vizIdx = Number(el.dataset.glviz) || 0; onChange(); };
      });
      rootEl.querySelectorAll('[data-glchap]').forEach(el => {
        el.onclick = () => { st.chapIdx = Number(el.dataset.glchap) || 0; onChange(); };
      });
      rootEl.querySelectorAll('[data-glspeak]').forEach(el => {
        el.onclick = () => { if (speakDe) speakDe(el.dataset.glspeak); };
      });
    }
  };
})();
