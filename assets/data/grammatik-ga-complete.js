/* ==========================================================================
   Deutsch-Lernen Studio v2 — Complete Curriculum Extension (8 Modules)
   Closes all 8 remaining curriculum gaps identified against:
     - Grammatik aktiv A1–B1 (Kap. 4–6, 43, 60–61, 65–66)
     - Grammatik aktiv B2–C1 (Kap. 37, 39–40, 44, 52–54, 75–77, 84–87)
   100% original German explanations, tables & exercises (no verbatim textbook copy).
   Populates: window.DL_GRAMMATIK, window.DL_GRAMMATIK_V1_UEB, window.DL_GRAMMATIK_V1_GUIDE
   ========================================================================== */
(function () {
  'use strict';

  const NEW_MODULES = [
    /* ── 1. A1–A2: MODALVERBEN & VOKALWECHSEL (GA A1–B1 Kap. 4–6) ────────── */
    {
      id: 'a1-modalverben',
      level: 'A1',
      group: 'Verben',
      title: 'Modalverben & Verben mit Vokalwechsel',
      sub: 'können · müssen · dürfen · sollen · wollen · mögen + e→i/ie, a→ä',
      verstehen: {
        legend: 'Blau = Modalverb (Pos. 2) · Koralle = Infinitiv am Ende',
        modes: [
          {
            label: 'Satzklammer mit Modalverb',
            slots: [
              { t: 'Ich', role: '' },
              { t: 'muss', role: 'verb' },
              { t: 'heute lange', role: '' },
              { t: 'arbeiten.', role: 'mark' }
            ],
            rule: 'Das Modalverb steht konjugiert auf Position 2 (1. und 3. Person Singular sind gleich: ich muss / er muss!). Der Infinitiv steht am Satzende.'
          },
          {
            label: 'Verbot vs. keine Pflicht',
            slots: [
              { t: 'Hier', role: '' },
              { t: 'darf', role: 'verb' },
              { t: 'man nicht', role: 'conj' },
              { t: 'rauchen.', role: 'mark' }
            ],
            rule: 'Achtung bei der Negation: „nicht dürfen“ = Verbot! „nicht müssen“ = keine Pflicht (= man braucht nicht).'
          },
          {
            label: 'Starke Verben (Vokalwechsel)',
            slots: [
              { t: 'Er', role: '' },
              { t: 'fährt', role: 'verb' },
              { t: 'gern Rad und', role: '' },
              { t: 'liest', role: 'mark' },
              { t: 'viel.', role: '' }
            ],
            rule: 'Der Vokalwechsel (a→ä, e→i, e→ie) passiert NUR in der 2. und 3. Person Singular (du / er / sie / es) — niemals bei wir oder ihr!'
          }
        ],
        trap: 'Häufige Falle: „Du musst hier nicht parken“ bedeutet KEIN Verbot, sondern „es ist nicht nötig“! Für ein Verbot brauchst du immer „nicht dürfen“: „Du darfst hier nicht parken!“ Und bei Modalverben gibt es im Singular kein -t: „er kann“, „sie will“, „er muss“.'
      },
      regel: [
        { prompt: 'Im Krankenhaus ___ man nicht laut telefonieren. (Verbot)', options: ['muss', 'darf', 'will'], answer: 1, explain: 'Ein Verbot drückt man immer mit „nicht dürfen“ aus.' },
        { prompt: 'Mein Bruder ___ fließend Deutsch und Englisch.', options: ['spricht', 'sprecht', 'sprichst'], answer: 0, explain: 'Vokalwechsel e→i in der 3. Person Singular: sprechen → er spricht.' },
        { prompt: 'Am Sonntag ___ wir nicht früh aufstehen, wir haben frei.', options: ['dürfen', 'müssen', 'sollen'], answer: 1, explain: '„nicht müssen“ bedeutet: es ist nicht nötig (keine Pflicht).' }
      ],
      praxis: [
        {
          who: 'Schild im Museum',
          context: 'Auf dem Schild steht ein durchgestrichenes Foto-Symbol.',
          prompt: 'Wie erklärst du die Regel auf Deutsch?',
          options: ['Hier muss man nicht fotografieren.', 'Hier darf man nicht fotografieren.', 'Hier will man nicht fotografieren.'],
          answer: 1,
          explain: 'Verbot = „nicht dürfen“.'
        },
        {
          who: 'Arztpraxis · Empfehlung',
          context: 'Die Ärztin empfiehlt dir: „Trinken Sie viel Tee und ruhen Sie sich aus.“',
          prompt: 'Wie erzählst du das deiner Freundin?',
          options: ['Die Ärztin sagt, ich soll viel Tee trinken.', 'Die Ärztin sagt, ich kann viel Tee trinken.', 'Die Ärztin sagt, ich darf viel Tee trinken.'],
          answer: 0,
          explain: 'Auftrag oder Empfehlung einer anderen Person → „sollen“.'
        }
      ],
      test: [
        { prompt: '1. ___ du am Wochenende mit uns ins Kino gehen?', options: ['Willst', 'Wollst', 'Will'], answer: 0 },
        { prompt: '2. Sara ___ jeden Morgen mit der U-Bahn zur Arbeit.', options: ['fahrt', 'fährt', 'fährst'], answer: 1 },
        { prompt: '3. Im Flugzeug ___ man sein Handy in den Flugmodus schalten.', options: ['muss', 'darf', 'möchte'], answer: 0 },
        { prompt: '4. Der Kellner ___ gern noch eine Bestellung auf.', options: ['nehmt', 'nimmt', 'nimmst'], answer: 1 }
      ]
    },

    /* ── 2. A1–A2: POSITIONS- & DIREKTIONALADVERBIEN (GA A1–B1 Kap. 43 / B2–C1 Kap. 76) */
    {
      id: 'a2-positions-direktional',
      level: 'A2',
      group: 'Präpositionen',
      title: 'Positions- & Direktionaladverbien (hin · her · rein · raus)',
      sub: 'da/dort vs. dahin/dorthin · drinnen/draußen vs. rein/raus/rauf/runter',
      verstehen: {
        legend: 'Blau = Verb · Koralle = Richtung (Wohin?) oder Position (Wo?)',
        modes: [
          {
            label: 'hin (weg von mir) vs. her (zu mir)',
            slots: [
              { t: 'Komm bitte', role: '' },
              { t: 'her!', role: 'mark' },
              { t: 'Wir gehen jetzt', role: '' },
              { t: 'dorthin.', role: 'conj' }
            ],
            rule: '„her“ zeigt immer ZUM Sprecher hin („Komm rein / her!“). „hin“ zeigt WEG vom Sprecher („Geh hin / dorthin!“).'
          },
          {
            label: 'Wo? (Ruhe) vs. Wohin? (Bewegung)',
            slots: [
              { t: 'Die Kinder spielen', role: '' },
              { t: 'draußen,', role: 'mark' },
              { t: 'ich gehe auch', role: '' },
              { t: 'raus.', role: 'conj' }
            ],
            rule: 'Position (Wo?): drinnen, draußen, oben, unten, da, dort. Richtung (Wohin?): rein, raus, rauf, runter, dahin, dorthin.'
          }
        ],
        trap: 'Häufige Falle: „draußen“ (= Position, Wo?) und „raus“ (= Bewegung nach draußen, Wohin?) verwechseln! Falsch: „Ich gehe draußen.“ Richtig: „Ich gehe raus“ (oder „hinaus“) — aber: „Ich bin draußen.“'
      },
      regel: [
        { prompt: 'Es ist schönes Wetter. Komm, wir gehen ___ in den Garten!', options: ['draußen', 'raus', 'oben'], answer: 1, explain: 'Bewegung nach draußen (Wohin?) → „raus“ (hinaus/heraus).' },
        { prompt: 'Meine Jacke hängt ___ im zweiten Stock.', options: ['rauf', 'hinauf', 'oben'], answer: 2, explain: 'Position / Ruhe (Wo?) → „oben“.' },
        { prompt: 'Du bist im Wohnzimmer und rufst deinen Freund aus dem Flur: „Komm bitte ___!“', options: ['hinein', 'herein', 'drinnen'], answer: 1, explain: 'Bewegung ZUM Sprecher ins Zimmer → „herein“ (umgangssprachlich „rein“).' }
      ],
      praxis: [
        {
          who: 'Am Telefon · Verabredung',
          context: 'Dein Freund ist schon im Café und fragt: „Wann kommst du?“',
          prompt: 'Welche Antwort ist natürlich und korrekt?',
          options: ['Ich fahre in zehn Minuten da.', 'Ich fahre in zehn Minuten dorthin.', 'Ich fahre in zehn Minuten drinnen.'],
          answer: 1,
          explain: 'Nach „fahren“ (Wohin?) braucht man das Direktionaladverb „dorthin / dahin“.'
        },
        {
          who: 'Im Treppenhaus',
          context: 'Du stehst im Erdgeschoss und schickst ein Paket nach oben in den 4. Stock.',
          prompt: 'Welcher Satz beschreibt die Richtung weg von dir nach oben?',
          options: ['Ich trage das Paket hinauf.', 'Ich trage das Paket herauf.', 'Ich trage das Paket oben.'],
          answer: 0,
          explain: 'Weg vom Sprecher nach oben → „hinauf“ (oder „rauf“).'
        }
      ],
      test: [
        { prompt: '1. Es regnet stark — bleib lieber ___!', options: ['rein', 'drinnen', 'herein'], answer: 1 },
        { prompt: '2. Die Katze springt vom Sofa ___.', options: ['unten', 'runter', 'dort'], answer: 1 },
        { prompt: '3. Warst du schon in Wien? — Nein, aber ich möchte bald ___ fahren.', options: ['dort', 'dorthin', 'hier'], answer: 1 },
        { prompt: '4. Gehst du kurz die Treppe ___ und holst die Post?', options: ['unten', 'hinunter', 'draußen'], answer: 1 }
      ]
    },

    /* ── 3. B1: ADJEKTIVE ALS NOMEN (GA A1–B1 Kap. 65–66 / B2–C1 Kap. 51) ── */
    {
      id: 'b1-adjektive-nomen',
      level: 'B1',
      group: 'Nomen & Artikel',
      title: 'Nominalisierte Adjektive (der Jugendliche · alles Gute)',
      sub: 'Adjektive & Partizipien als Nomen für Personen und nach alles/etwas/nichts',
      verstehen: {
        legend: 'Koralle = großgeschriebenes Adjektiv mit normaler Adjektivendung',
        modes: [
          {
            label: 'Personen (der / ein)',
            slots: [
              { t: 'Der', role: 'conj' },
              { t: 'Deutsche', role: 'mark' },
              { t: 'spricht mit', role: '' },
              { t: 'einem', role: 'conj' },
              { t: 'Bekannten.', role: 'mark' }
            ],
            rule: 'Nominalisierte Adjektive werden GROSSGESCHRIEBEN, behalten aber genau die Adjektivdeklination! (der Jugendliche ↔ ein Jugendlicher).'
          },
          {
            label: 'Neutral nach alles / etwas / nichts',
            slots: [
              { t: 'Ich wünsche dir', role: '' },
              { t: 'alles', role: 'conj' },
              { t: 'Gute', role: 'mark' },
              { t: 'und viel', role: '' },
              { t: 'Neues!', role: 'mark' }
            ],
            rule: 'Nach „alles“ → Endung -e (alles Gute). Nach „etwas / nichts / viel / wenig“ → Endung -es (etwas Neues, nichts Besonderes).'
          }
        ],
        trap: 'Häufige Falle: „ein Deutsche“ statt „ein Deutscher“! Nach unbestimmtem Artikel „ein“ (Nominativ maskulin) braucht das nominalisierte Adjektiv das Signal -er: „ein Deutscher“, „ein Angestellter“, „ein Bekannter“.'
      },
      regel: [
        { prompt: 'Zum Geburtstag wünsche ich dir alles ___!', options: ['Gutes', 'Gute', 'Guten'], answer: 1, explain: 'Nach „alles“ steht immer die schwache Endung -e: alles Gute, alles Liebe.' },
        { prompt: 'Gibt es heute etwas ___ in der Zeitung?', options: ['Interessante', 'Interessantes', 'Interessanten'], answer: 1, explain: 'Nach „etwas / nichts / viel“ steht die starke neutrale Endung -es: etwas Interessantes.' },
        { prompt: 'Gestern habe ich ___ getroffen. (ein Bekannter)', options: ['ein Bekannter', 'einen Bekannten', 'einen Bekannter'], answer: 1, explain: 'Akkusativ maskulin nach „einen“ → Endung -en: einen Bekannten.' }
      ],
      praxis: [
        {
          who: 'Glückwunschkarte schreiben',
          context: 'Deine Kollegin heiratet und du schreibst ihr eine Karte.',
          prompt: 'Welche Formulierung ist grammatisch fehlerfrei?',
          options: ['Ich wünsche euch alles Gutes und viel Schönes!', 'Ich wünsche euch alles Gute und viel Schönes!', 'Ich wünsche euch alles Gute und viel Schöne!'],
          answer: 1,
          explain: 'Nach „alles“ → -e (alles Gute), nach „viel“ → -es (viel Schönes).'
        },
        {
          who: 'Bewerbungsgespräch',
          context: 'Du beschreibst deine frühere Rolle in einer Firma.',
          prompt: 'Welcher Satz stimmt im Nominativ maskulin?',
          options: ['Ich war fünf Jahre lang ein Angestellte.', 'Ich war fünf Jahre lang ein Angestellter.', 'Ich war fünf Jahre lang der Angestellter.'],
          answer: 1,
          explain: 'Nach „ein“ (Nom. mask.) → -er: „ein Angestellter“ (mit bestimmtem Artikel: „der Angestellte“).'
        }
      ],
      test: [
        { prompt: '1. Am Wochenende haben wir nichts ___ gemacht.', options: ['Besondere', 'Besonderes', 'Besonderen'], answer: 1 },
        { prompt: '2. Viele ___ interessieren sich für ein Studium in Deutschland.', options: ['Jugendliche', 'Jugendlichen', 'Jugendlicher'], answer: 0 },
        { prompt: '3. Ich habe das Paket bei einer ___ abgegeben.', options: ['Bekannte', 'Bekannten', 'Bekannter'], answer: 1 },
        { prompt: '4. Das ___ an diesem Kurs ist die gute Atmosphäre.', options: ['Beste', 'Bestes', 'Besten'], answer: 0 }
      ]
    },

    /* ── 4. B1: DAS VERB LASSEN & FUNKTIONEN VON WERDEN (GA A1–B1 Kap. 60–61 / B2–C1 Kap. 44) */
    {
      id: 'b1-lassen-werden',
      level: 'B1',
      group: 'Verben',
      title: 'Das Verb „lassen“ & die 4 Funktionen von „werden“',
      sub: 'machen lassen · sich lassen (Passiversatz) · werden als Vollverb/Futur/Passiv/Konj. II',
      verstehen: {
        legend: 'Blau = lassen / werden (Pos. 2) · Koralle = Infinitiv / Partizip am Ende',
        modes: [
          {
            label: 'lassen = Auftrag / Erlaubnis',
            slots: [
              { t: 'Ich', role: '' },
              { t: 'lasse', role: 'verb' },
              { t: 'mein Fahrrad in der Werkstatt', role: '' },
              { t: 'reparieren.', role: 'mark' }
            ],
            rule: '„etwas machen lassen“ = nicht selbst tun, sondern jemanden beauftragen (ohne „zu“!). Ebenso für Erlaubnis: „Die Eltern lassen das Kind spielen.“'
          },
          {
            label: 'sich lassen + Infinitiv (Passiversatz)',
            slots: [
              { t: 'Das Problem', role: '' },
              { t: 'lässt', role: 'verb' },
              { t: 'sich schnell', role: 'conj' },
              { t: 'lösen.', role: 'mark' }
            ],
            rule: '„sich lassen + Infinitiv“ entspricht „kann + Partizip II + werden“ (= Das Problem kann schnell gelöst werden).'
          },
          {
            label: '4 Funktionen von „werden“',
            slots: [
              { t: 'Sie', role: '' },
              { t: 'wird', role: 'verb' },
              { t: 'Ärztin ·', role: 'mark' },
              { t: 'wird', role: 'verb' },
              { t: 'reisen · wird gefragt.', role: 'mark' }
            ],
            rule: 'Vier Funktionen von „werden“: (1) + Nomen/Adjektiv = Vollverb (Veränderung), (2) + Infinitiv = Futur I, (3) + Partizip II = Passiv, (4) würde + Infinitiv = Konjunktiv II.'
          }
        ],
        trap: 'Häufige Falle: Nach „lassen“ steht der Infinitiv IMMER OHNE „zu“! Falsch: „Ich lasse meine Haare zu schneiden.“ Richtig: „Ich lasse mir die Haare schneiden.“ Und im Perfekt mit 2. Verb: „Ich habe mein Auto reparieren lassen“ (nicht „gelassen“!).'
      },
      regel: [
        { prompt: 'Mein Handy ist kaputt. Ich ___ es morgen reparieren.', options: ['lasse', 'werde', 'stelle'], answer: 0, explain: 'Jemanden mit der Reparatur beauftragen → „reparieren lassen“.' },
        { prompt: 'Die Tür klemmt — sie ___ sich kaum noch öffnen.', options: ['wird', 'lässt', 'kann'], answer: 1, explain: 'Passiversatz mit „können“: „lässt sich kaum öffnen“ = „kann kaum geöffnet werden“.' },
        { prompt: 'Welche Funktion hat „werden“ in: „Im Herbst werden die Tage kürzer.“?', options: ['Futur I', 'Passiv', 'Vollverb (Veränderung)'], answer: 2, explain: '„werden“ + Adjektiv („kürzer“) ist das Vollverb für eine Veränderung.' }
      ],
      praxis: [
        {
          who: 'Beim Friseur',
          context: 'Du schneidest dir die Haare nicht selbst, sondern gehst zum Friseur.',
          prompt: 'Wie sagst du das richtig?',
          options: ['Ich lasse mir die Haare schneiden.', 'Ich lasse mir die Haare zu schneiden.', 'Ich schneide mir die Haare lassen.'],
          answer: 0,
          explain: '„lassen“ steht auf Position 2, der Infinitiv „schneiden“ ohne „zu“ am Satzende.'
        },
        {
          who: 'Satzanalyse B1–B2',
          context: 'Lies den Satz: „Die neue Brücke wird nächstes Jahr eröffnet.“',
          prompt: 'Welche Funktion hat „wird“ hier?',
          options: ['Futur I', 'Vorgangspassiv (Präsens)', 'Vollverb'],
          answer: 1,
          explain: '„wird“ + Partizip II („eröffnet“) = Vorgangspassiv Präsens.'
        }
      ],
      test: [
        { prompt: '1. Ich habe meinen Regenschirm im Bus ___.', options: ['lassen', 'gelassen', 'geliehen'], answer: 1 },
        { prompt: '2. Er hat sich einen neuen Anzug schneidern ___.', options: ['gelassen', 'lassen', 'zu lassen'], answer: 1 },
        { prompt: '3. Diese App ___ sich sehr leicht bedienen.', options: ['wird', 'lässt', 'muss'], answer: 1 },
        { prompt: '4. Nächstes Jahr ___ meine Schwester endlich fertig studiert haben.', options: ['lässt', 'wird', 'wurde'], answer: 1 }
      ]
    },

    /* ── 5. B2: INDEFINITPRONOMEN & IRGEND- (GA B2–C1 Kap. 52–54, 75) ─────── */
    {
      id: 'b2-indefinitpronomen',
      level: 'B2',
      group: 'Nomen & Artikel',
      title: 'Indefinitpronomen & irgend- (man · jeder · welche · irgendetwas)',
      sub: 'man/einen/einem · jemand/niemand · beide/beides · einer/welche · irgend-',
      verstehen: {
        legend: 'Koralle = Indefinitpronomen · Blau = Kasus-Signal',
        modes: [
          {
            label: 'man → einen (Akk.) / einem (Dat.)',
            slots: [
              { t: 'Wenn', role: 'conj' },
              { t: 'man', role: 'mark' },
              { t: 'müde ist, hilft', role: '' },
              { t: 'einem', role: 'verb' },
              { t: 'frische Luft.', role: '' }
            ],
            rule: '„man“ existiert NUR im Nominativ! Im Akkusativ wird es zu „einen“, im Dativ zu „einem“.'
          },
          {
            label: 'Artikelersatz: einer / keiner / welche',
            slots: [
              { t: 'Hast du noch Äpfel? — Ja, ich habe noch', role: '' },
              { t: 'welche,', role: 'mark' },
              { t: 'aber', role: '' },
              { t: 'keinen', role: 'verb' },
              { t: 'Saft mehr.', role: '' }
            ],
            rule: 'Ohne Nomen steht im Plural „welche“ (= einige), im Singular „einer / eine / eines“ bzw. „keiner / keine / keines“.'
          },
          {
            label: 'irgend- (unbestimmt)',
            slots: [
              { t: 'Hat', role: '' },
              { t: 'irgendjemand', role: 'mark' },
              { t: 'irgendwo', role: 'conj' },
              { t: 'meine Brille gesehen?', role: '' }
            ],
            rule: '„irgend-“ macht Frage- oder Indefinitwörter bewusst ungenau: irgendjemand, irgendetwas, irgendwo, irgendwann, irgendwie.'
          }
        ],
        trap: 'Häufige Falle: „man“ im Dativ oder Akkusativ benutzen! Falsch: „Das gefällt man nicht.“ Richtig: „Das gefällt einem nicht.“ Und „beide“ (Plural: Zwei Personen/Sachen) vs. „beides“ (Singular Neutrum: zwei Dinge zusammen als Ganzes: „Ich trinke beides.“).'
      },
      regel: [
        { prompt: 'Zu viel Stress schadet ___ auf Dauer. (Dativ von „man“)', options: ['man', 'einen', 'einem'], answer: 2, explain: '„schaden“ verlangt Dativ → Dativ von „man“ ist „einem“.' },
        { prompt: 'Möchtest du Kaffee oder Tee? — Gern ___!', options: ['beide', 'beides', 'alle'], answer: 1, explain: 'Zwei verschiedene Dinge/Begriffe als Ganzes im Singular → „beides“.' },
        { prompt: 'Ich suche einen Stift. Hast du vielleicht ___ für mich?', options: ['ein', 'einen', 'einer'], answer: 1, explain: 'Akkusativ maskulin ohne Nomen → „einen“.' }
      ],
      praxis: [
        {
          who: 'Büro-Gespräch',
          context: 'Du fragst nach Kaffeebohnen (Plural): „Haben wir noch Kaffeebohnen?“',
          prompt: 'Welche kurze Antwort ohne Wiederholung des Nomens stimmt?',
          options: ['Ja, im Schrank sind noch welche.', 'Ja, im Schrank sind noch einige welche.', 'Ja, im Schrank sind noch einer.'],
          answer: 0,
          explain: 'Als Pronomen für unbestimmte Mengen im Plural nutzt man im Alltag „welche“.'
        },
        {
          who: 'Diskussion B2',
          context: 'Du willst allgemein ausdrücken: „Lärm stört einen bei der Konzentration.“',
          prompt: 'Welcher Satz wendet den Akkusativ von „man“ korrekt an?',
          options: ['Ständiger Lärm stört man beim Lernen.', 'Ständiger Lärm stört einen beim Lernen.', 'Ständiger Lärm stört einem beim Lernen.'],
          answer: 1,
          explain: '„stören“ + Akkusativ → Akkusativ von „man“ ist „einen“.'
        }
      ],
      test: [
        { prompt: '1. Das Wetter hier macht ___ wirklich gute Laune!', options: ['man', 'einem', 'einen'], answer: 1 },
        { prompt: '2. Ich habe ___ meinen Schlüssel hingelegt, finde ihn aber nicht.', options: ['irgendwann', 'irgendwo', 'irgendwie'], answer: 1 },
        { prompt: '3. Kommen deine Eltern heute? — Ja, ___ kommen um sechs.', options: ['beides', 'beide', 'jeder'], answer: 1 },
        { prompt: '4. Ist hier ___? Niemand antwortet.', options: ['irgendetwas', 'irgendjemand', 'irgendwelche'], answer: 1 }
      ]
    },

    /* ── 6. B2: DAS WORT ES (GA B2–C1 Kap. 77) ────────────────────────────── */
    {
      id: 'b2-wort-es',
      level: 'B2',
      group: 'Satzbau',
      title: 'Das Wort „es“ (Unpersönlich · Korrelat · Vorfeld-es)',
      sub: 'Wann ist „es“ obligatorisch — und wann MUSS es wegfallen?',
      verstehen: {
        legend: 'Koralle = „es“ · Blau = konjugiertes Verb · Türkis = Platzhalter-Ersatz',
        modes: [
          {
            label: '1 · Obligatorisches „es“ (bleibt immer!)',
            slots: [
              { t: 'Heute regnet', role: 'verb' },
              { t: 'es', role: 'mark' },
              { t: 'stark, und in der Stadt gibt', role: '' },
              { t: 'es', role: 'mark' },
              { t: 'Stau.', role: '' }
            ],
            rule: 'Bei Wetterverben, „es gibt“, „es geht mir gut“ und „es handelt sich um“ ist „es“ echtes Subjekt — es darf NIEMALS weggelassen werden!'
          },
          {
            label: '2 · Vorfeld-„es“ (fällt bei Inversion weg!)',
            slots: [
              { t: 'Es', role: 'mark' },
              { t: 'wird', role: 'verb' },
              { t: 'heute gefeiert →', role: '' },
              { t: 'Heute', role: 'conj' },
              { t: 'wird gefeiert.', role: 'verb' }
            ],
            rule: 'Das Vorfeld-„es“ (z. B. im subjektlosen Passiv oder bei „Es kamen viele Gäste“) besetzt nur Position 1. Steht etwas anderes auf Pos. 1, verschwindet „es“!'
          },
          {
            label: '3 · Korrelat-„es“ vor dass / Infinitiv',
            slots: [
              { t: 'Es', role: 'mark' },
              { t: 'ist', role: 'verb' },
              { t: 'wichtig, pünktlich zu sein →', role: '' },
              { t: 'Pünktlich zu sein', role: 'conj' },
              { t: 'ist wichtig.', role: 'verb' }
            ],
            rule: 'Das Korrelat-„es“ kündigt einen dass- oder Infinitivsatz an. Rückt dieser Nebensatz selbst auf Position 1, fällt „es“ weg!'
          }
        ],
        trap: 'Häufigster B2-Prüfungsfehler: Vorfeld-„es“ stehen lassen! Falsch: „Auf der Party wurde es viel getanzt.“ Richtig: „Auf der Party wurde viel getanzt.“ (Aber bei „es gibt“ bleibt es: „Auf der Party gibt es Musik.“)'
      },
      regel: [
        { prompt: 'Stelle den Satz um: „Es wird hier nicht geraucht.“ → „Hier ___ nicht geraucht.“', options: ['wird es', 'wird', 'ist es'], answer: 1, explain: 'Vorfeld-„es“ im subjektlosen Passiv entfällt, sobald „Hier“ auf Position 1 steht!' },
        { prompt: 'Stelle um: „Es gibt heute viele Angebote.“ → „Heute ___ viele Angebote.“', options: ['gibt', 'gibt es', 'sind es'], answer: 1, explain: 'Bei „es gibt“ ist „es“ obligatorisches Subjekt und bleibt immer stehen.' },
        { prompt: 'Stelle um: „Es freut mich, dass du kommst.“ → „Dass du kommst, ___ mich.“', options: ['freut es', 'freut', 'es freut'], answer: 1, explain: 'Steht der Subjektsatz („Dass du kommst“) auf Pos. 1, fällt das Korrelat-„es“ weg.' }
      ],
      praxis: [
        {
          who: 'B2-Brief korrigieren',
          context: 'Im Entwurf steht: „In unserem Verein wird es jedes Wochenende Sport getrieben.“',
          prompt: 'Welche Korrektur ist richtig?',
          options: ['In unserem Verein wird jedes Wochenende Sport getrieben.', 'In unserem Verein wird es jedes Wochenende Sport getrieben (bleibt).', 'In unserem Verein treibt es jedes Wochenende Sport.'],
          answer: 0,
          explain: '„Sport“ ist das Subjekt, und Position 1 ist besetzt → das überflüssige „es“ muss gestrichen werden.'
        },
        {
          who: 'Formeller Bericht',
          context: 'Du möchtest ausdrücken: „Bei dem Text handelt es sich um eine Studie.“',
          prompt: 'Was passiert, wenn „Dabei“ auf Position 1 steht?',
          options: ['Dabei handelt sich um eine Studie.', 'Dabei handelt es sich um eine Studie.', 'Dabei es handelt sich um eine Studie.'],
          answer: 1,
          explain: 'In der festen Wendung „es handelt sich um“ ist „es“ obligatorisch und bleibt auch nach Inversion!'
        }
      ],
      test: [
        { prompt: '1. Am Sonntag ___ im Park viel gelacht.', options: ['wurde es', 'wurde', 'war es'], answer: 1 },
        { prompt: '2. In dieser Stadt ___ viele schöne Parks.', options: ['gibt', 'gibt es', 'es gibt'], answer: 1 },
        { prompt: '3. Dass er die Prüfung bestanden hat, ___ uns alle überrascht.', options: ['hat es', 'hat', 'es hat'], answer: 1 },
        { prompt: '4. Im Winter wird ___ schon um 16 Uhr dunkel.', options: ['es', '— (kein Wort)', 'man'], answer: 0 }
      ]
    },

    /* ── 7. C1: FUTUR II & DOPPELTER INFINITIV (GA B2–C1 Kap. 37, 39–40) ─── */
    {
      id: 'c1-futur2-doppelinfinitiv',
      level: 'C1',
      group: 'Verben & Zeiten',
      title: 'Futur II & Doppelter Infinitiv (Perfekt mit Modalverben)',
      sub: 'Er wird den Zug verpasst haben · Ich habe lange arbeiten müssen',
      verstehen: {
        legend: 'Blau = Hilfsverb · Koralle = Doppelter Infinitiv / Partizip + haben/sein',
        modes: [
          {
            label: 'Futur II: Vermutung über Vergangenheit',
            slots: [
              { t: 'Er', role: '' },
              { t: 'wird', role: 'verb' },
              { t: 'den Zug wohl', role: '' },
              { t: 'verpasst haben.', role: 'mark' }
            ],
            rule: 'Futur II = werden (Pos. 2) + Partizip II + haben/sein (Ende). Im Alltag fast immer für Vermutungen über Vergangenes („wahrscheinlich hat er …“).'
          },
          {
            label: 'Doppelter Infinitiv im Hauptsatz',
            slots: [
              { t: 'Ich', role: '' },
              { t: 'habe', role: 'verb' },
              { t: 'gestern lange', role: '' },
              { t: 'arbeiten müssen.', role: 'mark' }
            ],
            rule: 'Steht ein Modalverb (oder lassen / sehen / hören) mit einem zweiten Verb im Perfekt, benutzt man den Doppelten Infinitiv (nie „gemusst“!).'
          },
          {
            label: 'Sonderstellung im Nebensatz (C1!)',
            slots: [
              { t: '…, weil', role: 'conj' },
              { t: 'ich gestern', role: '' },
              { t: 'habe', role: 'verb' },
              { t: 'arbeiten müssen.', role: 'mark' }
            ],
            rule: 'C1-Goldregel: Im Nebensatz mit Doppeltem Infinitiv springt „haben“ VOR die beiden Infinitive! (…, weil ich habe arbeiten müssen — NICHT „… arbeiten müssen habe“!).'
          }
        ],
        trap: 'C1-Prüfungsfalle: Im Nebensatz mit Doppeltem Infinitiv steht „habe / hatte“ IMMER VOR den zwei Infinitiven: „Ich war müde, weil ich das ganze Wochenende habe lernen müssen.“'
      },
      regel: [
        { prompt: 'Wo bleibt Tom? — Er ___ im Stau gestanden haben.', options: ['wird', 'wurde', 'hat'], answer: 0, explain: 'Vermutung über die Vergangenheit im Futur II: wird + Partizip II + haben.' },
        { prompt: 'Perfekt mit Modalverb: „Gestern ___ ich das Projekt fertigstellen ___.“', options: ['habe … gemusst', 'habe … müssen', 'bin … müssen'], answer: 1, explain: 'Doppelter Infinitiv im Perfekt: haben + Infinitiv + Modalverb im Infinitiv.' },
        { prompt: 'Welche Nebensatz-Wortstellung ist auf C1 korrekt?', options: ['…, weil ich gestern lange arbeiten müssen habe.', '…, weil ich gestern lange habe arbeiten müssen.', '…, weil ich gestern lange gemusst arbeiten habe.'], answer: 1, explain: 'Im Nebensatz mit Doppeltem Infinitiv steht „habe“ direkt VOR den beiden Infinitiven!' }
      ],
      praxis: [
        {
          who: 'C1-Textproduktion',
          context: 'Du schreibst über ein Ziel für Ende des Jahres: „Bis Dezember bin ich mit der Masterarbeit fertig.“',
          prompt: 'Wie formulierst du das präzise im Futur II?',
          options: ['Bis Dezember werde ich meine Masterarbeit abgeschlossen haben.', 'Bis Dezember habe ich meine Masterarbeit abschließen werden.', 'Bis Dezember würde ich meine Masterarbeit abschließen haben.'],
          answer: 0,
          explain: 'Futur II für abgeschlossene Zukunft: werden + Partizip II + haben.'
        },
        {
          who: 'Perfekt mit „lassen“',
          context: 'Ausgangssatz: „Sie ließ ihr Auto in der Werkstatt prüfen.“',
          prompt: 'Wie lautet der Satz korrekt im Perfekt?',
          options: ['Sie hat ihr Auto in der Werkstatt prüfen gelassen.', 'Sie hat ihr Auto in der Werkstatt prüfen lassen.', 'Sie ist ihr Auto in der Werkstatt prüfen lassen.'],
          answer: 1,
          explain: '„lassen“ + Infinitiv bildet im Perfekt den Doppelten Infinitiv: „hat prüfen lassen“.'
        }
      ],
      test: [
        { prompt: '1. Das Licht ist aus — sie ___ wohl schon ins Bett gegangen ___.', options: ['werden … sein', 'werden … haben', 'haben … sein'], answer: 0 },
        { prompt: '2. Er ___ seine Nachbarin laut singen ___.', options: ['hat … gehört', 'hat … hören', 'ist … hören'], answer: 1 },
        { prompt: '3. Sie ärgerte sich, weil sie den Termin ___ absagen ___.', options: ['hatte … müssen', 'müssen … hatte', 'hatte … gemusst'], answer: 0 },
        { prompt: '4. Bis morgen Abend ___ wir alle Daten ausgewertet ___.', options: ['werden … haben', 'wurden … haben', 'werden … sein'], answer: 0 }
      ]
    },

    /* ── 8. C1: UMFORMUNG PRÄPOSITION–ADVERB–KONNEKTOR & KOMMAREGELN (GA B2–C1 Kap. 84–87) */
    {
      id: 'c1-umformung-komma',
      level: 'C1',
      group: 'Satzverbindung & Stil',
      title: 'Umformung (Präposition ↔ Adverb ↔ Konnektor) & Kommaregeln',
      sub: 'Nominal ↔ Adverbial ↔ Nebensatz sicher umformen + 6 goldene Kommaregeln',
      verstehen: {
        legend: 'Türkis = Signalwort · Blau = Verbposition',
        modes: [
          {
            label: 'Kausal: 3 Stilebenen',
            slots: [
              { t: 'Wegen des Regens', role: 'conj' },
              { t: '(Präp.) ↔', role: '' },
              { t: 'Deshalb', role: 'mark' },
              { t: '(Adv.) ↔', role: '' },
              { t: 'weil es regnet', role: 'verb' }
            ],
            rule: 'Jede logische Beziehung (temporal, kausal, konzessiv, final, konditional) lässt sich in 3 Formen ausdrücken: Präposition + Nomen · Adverb (Pos. 1) · Nebensatz (Verb am Ende).'
          },
          {
            label: 'Konzessiv: trotz ↔ trotzdem ↔ obwohl',
            slots: [
              { t: 'Trotz der Kälte', role: 'conj' },
              { t: '↔ Es ist kalt,', role: '' },
              { t: 'trotzdem', role: 'mark' },
              { t: 'gehen wir ↔', role: '' },
              { t: 'obwohl es kalt ist.', role: 'verb' }
            ],
            rule: 'Nominalstil (trotz + Genitiv) ist kompakt und typisch für B2/C1-Texte; Nebensätze (obwohl) sind flüssiger im Sprechen.'
          },
          {
            label: 'Goldene Kommaregel (Nebensatz & Infinitiv)',
            slots: [
              { t: 'Er versprach,', role: 'verb' },
              { t: 'den Bericht,', role: '' },
              { t: 'der sehr lang war,', role: 'conj' },
              { t: 'pünktlich abzugeben.', role: 'mark' }
            ],
            rule: 'Eingeschobene Relativsätze brauchen ZWEI Kommas (Anfang + Ende!). Infinitivgruppen mit „um/ohne/anstatt … zu“ oder nach Korrelat („daran, … zu“) verlangen immer ein Komma.'
          }
        ],
        trap: 'C1-Kommafalle: Vor „und / oder“ steht bei gleichrangigen Hauptsätzen meist KEIN Komma — aber ein eingeschobener Nebensatz muss TROTZDEM mit dem zweiten Komma geschlossen werden: „Ich weiß, dass er kommt, und freue mich darauf.“'
      },
      regel: [
        { prompt: 'Forme nominal um: „Obwohl er krank war, ging er arbeiten.“ → „___ ging er arbeiten.“', options: ['Wegen seiner Krankheit', 'Trotz seiner Krankheit', 'Während seiner Krankheit'], answer: 1, explain: 'Konzessiv: obwohl (Nebensatz) ↔ trotzdem (Adverb) ↔ trotz + Genitiv (Präposition).' },
        { prompt: 'Forme konditional um: „Bei schlechtem Wetter fällt das Fest aus.“ → „___, fällt das Fest aus.“', options: ['Falls das Wetter schlecht ist', 'Obwohl das Wetter schlecht ist', 'Seitdem das Wetter schlecht ist'], answer: 0, explain: 'Konditional: bei + Nomen ↔ sonst/andernfalls ↔ wenn / falls.' },
        { prompt: 'Wo stehen die Kommas richtig?', options: ['Das Buch das ich gestern gekauft habe ist spannend.', 'Das Buch, das ich gestern gekauft habe, ist spannend.', 'Das Buch, das ich gestern gekauft habe ist spannend.'], answer: 1, explain: 'Ein eingeschobener Relativsatz wird immer durch ZWEI Kommas abgegrenzt!' }
      ],
      praxis: [
        {
          who: 'C1-Prüfung · Sprachbausteine',
          context: 'Original: „Um die Kosten zu senken, optimiert die Firma ihre Prozesse.“',
          prompt: 'Welche nominale Umformung hat exakt dieselbe finale Bedeutung?',
          options: ['Zur Kostensenkung optimiert die Firma ihre Prozesse.', 'Wegen der Kostensenkung optimiert die Firma ihre Prozesse.', 'Trotz der Kostensenkung optimiert die Firma ihre Prozesse.'],
          answer: 0,
          explain: 'Final: um … zu / damit ↔ zu / zwecks + Nomen („Zur Kostensenkung“).'
        },
        {
          who: 'Komma-Check im Aufsatz',
          context: 'Prüfe die Zeichensetzung bei einer erweiterten Infinitivgruppe.',
          prompt: 'Welcher Satz ist nach deutscher Rechtschreibung 100 % korrekt?',
          options: ['Sie ging aus dem Haus ohne sich zu verabschieden.', 'Sie ging aus dem Haus, ohne sich zu verabschieden.', 'Sie ging aus dem Haus, ohne, sich zu verabschieden.'],
          answer: 1,
          explain: 'Vor „ohne … zu“, „um … zu“ und „anstatt … zu“ steht immer ein Komma (aber niemals nach „ohne“!).'
        }
      ],
      test: [
        { prompt: '1. „Bevor die Sitzung beginnt“ entspricht nominal: ___', options: ['Nach Beginn der Sitzung', 'Vor Beginn der Sitzung', 'Während der Sitzung'], answer: 1 },
        { prompt: '2. „Durch regelmäßiges Üben verbessert man die Aussprache.“ ↔ ___', options: ['Indem man regelmäßig übt, …', 'Obwohl man regelmäßig übt, …', 'Damit man regelmäßig übt, …'], answer: 0 },
        { prompt: '3. Welcher Satz braucht ZWEI Kommas?', options: ['Ich hoffe, bald Urlaub zu machen.', 'Die Kollegin, die aus Wien kommt, leitet das Team.', 'Er liest gern Bücher und hört Musik.'], answer: 1 },
        { prompt: '4. „Trotz hoher Preise steigt die Nachfrage.“ ↔ Adverbial: „Die Preise sind hoch, ___ steigt die Nachfrage.“', options: ['deshalb', 'trotzdem', 'infolgedessen'], answer: 1 }
      ]
    }
  ];

  /* ── RICH ORIGINAL EXERCISE POOLS (20–24 items per module -> DL_GRAMMATIK_V1_UEB) ── */
  const NEW_UEBUNGEN = {
    'a1-modalverben': [
      {
        title: 'Übung 1 · Modalverben (Form & Bedeutung)',
        desc: 'Wähle das passende Modalverb in der richtigen Personalform.',
        items: [
          { kind: 'mc', prompt: 'Ich ___ leider nicht schwimmen.', options: ['kann', 'kannst', 'könne'], answer: 0, explain: '1. Person Singular: ich kann.' },
          { kind: 'mc', prompt: 'Im Museum ___ man die Bilder nicht anfassen.', options: ['muss', 'darf', 'will'], answer: 1, explain: 'Verbot → nicht dürfen.' },
          { kind: 'mc', prompt: 'Wir ___ am Montag eine wichtige Prüfung schreiben.', options: ['müssen', 'müsst', 'musst'], answer: 0, explain: 'wir müssen.' },
          { kind: 'mc', prompt: 'Der Arzt sagt, du ___ mehr Wasser trinken.', options: ['darfst', 'sollst', 'magst'], answer: 1, explain: 'Empfehlung einer anderen Person → sollen.' },
          { kind: 'mc', prompt: '___ ich hier kurz das Fenster öffnen?', options: ['Darf', 'Muss', 'Soll'], answer: 0, explain: 'Höfliche Frage nach Erlaubnis → Darf ich …?' },
          { kind: 'mc', prompt: 'Am Samstag ___ ich nicht arbeiten, ich habe frei.', options: ['darf', 'muss', 'will'], answer: 1, explain: 'Keine Pflicht → nicht müssen.' },
          { kind: 'mc', prompt: 'Meine Kinder ___ unbedingt einen Hund haben.', options: ['wollen', 'will', 'wollt'], answer: 0, explain: 'Starker Wunsch (Plural) → sie wollen.' },
          { kind: 'mc', prompt: '___ Sie einen Kaffee oder lieber Tee?', options: ['Möchten', 'Möchte', 'Möchtet'], answer: 0, explain: 'Höflichkeitsform Sie → Möchten Sie …?' },
          { kind: 'mc', prompt: 'Ihr ___ jetzt nach Hause gehen, der Unterricht ist zu Ende.', options: ['können', 'könnt', 'kannst'], answer: 1, explain: '2. Person Plural: ihr könnt.' },
          { kind: 'mc', prompt: 'Er ___ sehr gut Gitarre spielen.', options: ['kann', 'kannt', 'könnt'], answer: 0, explain: '3. Person Singular ohne -t: er kann.' },
          { kind: 'fill', prompt: 'Ich ___ (wollen) nächstes Jahr nach Deutschland fliegen.', answer: 'will', explain: 'ich will.' },
          { kind: 'fill', prompt: 'Du ___ (müssen) das Formular bis Freitag abgeben.', answer: 'musst', explain: 'du musst.' }
        ]
      },
      {
        title: 'Übung 2 · Verben mit Vokalwechsel (e→i/ie, a→ä)',
        desc: 'Ergänze die richtige Präsensform (achte auf du und er/sie/es!).',
        items: [
          { kind: 'fill', prompt: 'Er ___ (fahren) jeden Tag mit dem Fahrrad zur Uni.', answer: 'fährt', explain: 'a → ä: er fährt.' },
          { kind: 'fill', prompt: 'Was ___ (lesen) du gerade für ein Buch?', answer: 'liest', explain: 'e → ie: du liest.' },
          { kind: 'fill', prompt: 'Meine Kollegin ___ (sprechen) vier Sprachen.', answer: 'spricht', explain: 'e → i: sie spricht.' },
          { kind: 'fill', prompt: 'Am Wochenende ___ (schlafen) wir immer lange.', answer: 'schlafen', explain: 'Bei „wir“ KEIN Vokalwechsel!' },
          { kind: 'fill', prompt: 'Er ___ (nehmen) immer Kaffee ohne Zucker.', answer: 'nimmt', explain: 'Unregelmäßig: nehmen → du nimmst, er nimmt.' },
          { kind: 'fill', prompt: '___ (sehen) du das Schild dort drüben?', answer: 'Siehst', explain: 'e → ie: du siehst.' },
          { kind: 'fill', prompt: 'Ihr ___ (essen) heute Abend im Restaurant.', answer: 'esst', explain: 'Bei „ihr“ KEIN Vokalwechsel!' },
          { kind: 'fill', prompt: 'Sie ___ (helfen) ihrem Bruder bei den Hausaufgaben.', answer: 'hilft', explain: 'e → i: sie hilft.' },
          { kind: 'fill', prompt: 'Wann ___ (treffen) du deine Freunde im Café?', answer: 'triffst', explain: 'e → i: du triffst.' },
          { kind: 'fill', prompt: 'Der Film ___ (laufen) heute Abend um 20 Uhr.', answer: 'läuft', explain: 'au → äu: er läuft.' },
          { kind: 'fill', prompt: 'Er ___ (geben) mir morgen das Buch zurück.', answer: 'gibt', explain: 'e → i: er gibt.' },
          { kind: 'fill', prompt: 'Warum ___ (tragen) du heute keinen Mantel?', answer: 'trägst', explain: 'a → ä: du trägst.' }
        ]
      }
    ],

    'a2-positions-direktional': [
      {
        title: 'Übung 1 · Position (Wo?) vs. Richtung (Wohin?)',
        desc: 'Entscheide: Ruhe an einem Ort oder Bewegung in eine Richtung?',
        items: [
          { kind: 'mc', prompt: 'Es ist warm. Lass uns ___ gehen!', options: ['draußen', 'raus', 'drinnen'], answer: 1, explain: 'Bewegung nach draußen → raus.' },
          { kind: 'mc', prompt: 'Die Kinder spielen schon seit einer Stunde ___.', options: ['draußen', 'raus', 'hinaus'], answer: 0, explain: 'Position (Wo?) → draußen.' },
          { kind: 'mc', prompt: 'Komm bitte ___, es ist kalt vor der Tür!', options: ['drinnen', 'rein', 'dort'], answer: 1, explain: 'Bewegung ins Haus → rein (herein).' },
          { kind: 'mc', prompt: 'Mein Schlafzimmer liegt ___ unter dem Dach.', options: ['rauf', 'oben', 'hinauf'], answer: 1, explain: 'Position (Wo?) → oben.' },
          { kind: 'mc', prompt: 'Kannst du die Kiste bitte in den Keller ___ tragen?', options: ['unten', 'runter', 'drinnen'], answer: 1, explain: 'Bewegung nach unten → runter (hinunter).' },
          { kind: 'mc', prompt: 'Im Sommer sitzen wir abends gern ___.', options: ['raus', 'draußen', 'hinein'], answer: 1, explain: 'Position → draußen.' },
          { kind: 'mc', prompt: 'Ich war noch nie in Hamburg, möchte aber bald ___ reisen.', options: ['dort', 'dorthin', 'hier'], answer: 1, explain: 'Bewegung an ein Ziel → dorthin.' },
          { kind: 'mc', prompt: 'Meine Tante wohnt in Köln. Ich habe sie ___ oft besucht.', options: ['dorthin', 'dort', 'dahin'], answer: 1, explain: 'Position (Wo?) → dort.' },
          { kind: 'mc', prompt: 'Der Aufzug fährt langsam nach ___.', options: ['oben', 'rauf', 'drinnen'], answer: 0, explain: 'Nach „nach“ steht immer das Richtungsadverb ohne r-: nach oben / nach unten.' },
          { kind: 'mc', prompt: 'Gehst du bitte kurz ___ zur Nachbarin und gibst ihr den Schlüssel?', options: ['drüben', 'rüber', 'oben'], answer: 1, explain: 'Bewegung auf die andere Seite → rüber (hinüber).' }
        ]
      },
      {
        title: 'Übung 2 · hin (weg von mir) vs. her (zu mir)',
        desc: 'Ergänze hin-, her- oder die passende Kurzform.',
        items: [
          { kind: 'mc', prompt: 'Du bist im Zimmer, jemand klopft an der Tür: „Kommen Sie bitte ___!“', options: ['hinein', 'herein', 'hinauf'], answer: 1, explain: 'Zum Sprecher ins Zimmer → herein.' },
          { kind: 'mc', prompt: 'Du stehst vor dem Kino und sagst: „Los, gehen wir ___!“', options: ['hinein', 'herein', 'heraus'], answer: 0, explain: 'Bewegung vom Sprecher weg (von draußen ins Kino) → „hinein“ (hin- = weg vom Sprecher).' },
          { kind: 'mc', prompt: 'Du stehst auf dem Balkon im 3. Stock und rufst nach unten: „Komm ___!“', options: ['hinauf', 'herauf', 'hinunter'], answer: 1, explain: 'Zu dir nach oben → herauf.' },
          { kind: 'mc', prompt: 'Du stehst unten und schaust nach oben: „Ich klettere jetzt ___!“', options: ['hinauf', 'herauf', 'herunter'], answer: 0, explain: 'Weg von dir nach oben → hinauf.' },
          { kind: 'mc', prompt: '„Wo kommst du denn ___?“ — „Aus dem Urlaub.“', options: ['hin', 'her', 'da'], answer: 1, explain: 'Herkunft → wo … her?' },
          { kind: 'mc', prompt: '„Wo gehst du heute Abend ___?“ — „Ins Konzert.“', options: ['hin', 'her', 'hier'], answer: 0, explain: 'Ziel → wo … hin?' },
          { kind: 'fill', prompt: 'Komm bitte kurz ___ (zu mir), ich will dir etwas zeigen!', answer: 'her', explain: 'Zum Sprecher → her.' },
          { kind: 'fill', prompt: 'Das Restaurant ist super, wir gehen nächste Woche wieder ___ (weg/zum Ziel).', answer: 'hin|dorthin|dahin', explain: 'Zum Ziel → hin / dorthin / dahin.' },
          { kind: 'fill', prompt: 'Es ist stickig hier — gehen wir mal kurz an die frische Luft ___ (nach draußen)!', answer: 'raus|hinaus', explain: 'Nach draußen → raus / hinaus.' },
          { kind: 'fill', prompt: 'Bleib ruhig ___ (im Haus), ich hole schnell Brötchen.', answer: 'drinnen', explain: 'Position im Haus → drinnen.' }
        ]
      }
    ],

    'b1-adjektive-nomen': [
      {
        title: 'Übung 1 · Adjektive für Personen als Nomen',
        desc: 'Ergänze die richtige Form (Großschreibung + Adjektivdeklination!).',
        items: [
          { kind: 'mc', prompt: 'Er ist ein ___ aus Berlin. (bekannt)', options: ['Bekannter', 'Bekannte', 'Bekannten'], answer: 0, explain: 'Nom. maskulin nach ein → -er: ein Bekannter.' },
          { kind: 'mc', prompt: 'Der ___ wartet im Flur. (jugendlich)', options: ['Jugendlicher', 'Jugendliche', 'Jugendlichen'], answer: 1, explain: 'Nom. maskulin nach der → -e: der Jugendliche.' },
          { kind: 'mc', prompt: 'Ich habe gestern einen ___ getroffen. (alt / bekannt)', options: ['alten Bekannten', 'alte Bekannte', 'alter Bekannter'], answer: 0, explain: 'Akk. maskulin nach einen → -en.' },
          { kind: 'mc', prompt: 'Die Firma sucht zwei neue ___. (angestellt)', options: ['Angestellte', 'Angestellten', 'Angestellter'], answer: 0, explain: 'Plural ohne Artikel (nach zwei) → -e: zwei neue Angestellte.' },
          { kind: 'mc', prompt: 'Alle ___ müssen pünktlich da sein. (angestellt)', options: ['Angestellte', 'Angestellten', 'Angestellter'], answer: 1, explain: 'Nach „alle“ im Plural → -en: alle Angestellten.' },
          { kind: 'mc', prompt: 'Sie ist eine ___, die seit 10 Jahren in Wien lebt. (deutsch)', options: ['Deutsche', 'Deutschen', 'Deutscher'], answer: 0, explain: 'Nom. feminin nach eine → -e: eine Deutsche.' },
          { kind: 'fill', prompt: 'Wir fahren am Wochenende zu unseren ___ (verwandt, Pl.).', answer: 'Verwandten', explain: 'Dativ Plural nach unseren → -en: Verwandten.' },
          { kind: 'fill', prompt: 'Der Arzt spricht lange mit dem ___ (krank, mask.).', answer: 'Kranken', explain: 'Dativ maskulin nach dem → -en: dem Kranken.' },
          { kind: 'fill', prompt: 'Am Bahnhof helfen Freiwillige den ___ (reisend, Pl.).', answer: 'Reisenden', explain: 'Dativ Plural nach den → -en: den Reisenden.' },
          { kind: 'fill', prompt: 'Ein ___ (fremd, mask.) hat mich nach dem Weg gefragt.', answer: 'Fremder', explain: 'Nom. maskulin nach ein → -er: Ein Fremder.' }
        ]
      },
      {
        title: 'Übung 2 · Neutrale Nomen (alles · etwas · nichts · viel)',
        desc: 'Setze die passende Endung (-e oder -es) ein.',
        items: [
          { kind: 'mc', prompt: 'Zum neuen Jahr wünsche ich dir alles ___!', options: ['Gute', 'Gutes', 'Guten'], answer: 0, explain: 'Nach „alles“ → -e: alles Gute.' },
          { kind: 'mc', prompt: 'Hast du heute etwas ___ erlebt?', options: ['Schöne', 'Schönes', 'Schönen'], answer: 1, explain: 'Nach „etwas“ → -es: etwas Schönes.' },
          { kind: 'mc', prompt: 'Im Fernsehen läuft heute nichts ___.', options: ['Interessante', 'Interessantes', 'Interessanten'], answer: 1, explain: 'Nach „nichts“ → -es: nichts Interessantes.' },
          { kind: 'mc', prompt: 'Im Kurs lernen wir jede Woche viel ___.', options: ['Neue', 'Neues', 'Neuen'], answer: 1, explain: 'Nach „viel“ → -es: viel Neues.' },
          { kind: 'mc', prompt: 'Das ___ an der Stadt sind die vielen Parks.', options: ['Schönste', 'Schönstes', 'Schönsten'], answer: 0, explain: 'Nach bestimmtem Artikel „das“ → -e: das Schönste.' },
          { kind: 'fill', prompt: 'Wir wünschen Ihnen alles ___ (lieb) zur Hochzeit!', answer: 'Liebe', explain: 'alles Liebe.' },
          { kind: 'fill', prompt: 'Möchtest du etwas ___ (warm) trinken?', answer: 'Warmes', explain: 'etwas Warmes.' },
          { kind: 'fill', prompt: 'Bei dem Unfall ist zum Glück nichts ___ (schlimm) passiert.', answer: 'Schlimmes', explain: 'nichts Schlimmes.' },
          { kind: 'fill', prompt: 'Ich habe leider wenig ___ (positiv) über das Hotel gehört.', answer: 'Positives', explain: 'wenig Positives.' },
          { kind: 'fill', prompt: 'Das ___ (wichtig) ist, dass alle gesund bleiben.', answer: 'Wichtigste|Wichtige', explain: 'Nach „das“ → -e.' }
        ]
      }
    ],

    'b1-lassen-werden': [
      {
        title: 'Übung 1 · Das Verb „lassen“ & „sich lassen“',
        desc: 'Wende „lassen“ für Auftrag, Erlaubnis und Passiversatz richtig an.',
        items: [
          { kind: 'mc', prompt: 'Ich ___ mir jeden Monat die Haare schneiden.', options: ['lasse', 'werde', 'mache'], answer: 0, explain: 'Auftrag an den Friseur → schneiden lassen.' },
          { kind: 'mc', prompt: 'Diese Flecken ___ sich leicht auswaschen.', options: ['lassen', 'werden', 'können'], answer: 0, explain: 'Passiversatz (Plural): lassen sich auswaschen.' },
          { kind: 'mc', prompt: 'Meine Eltern ___ mich am Samstag länger ausgehen.', options: ['lassen', 'erlauben', 'machen'], answer: 0, explain: 'Erlaubnis ohne „zu“ → lassen.' },
          { kind: 'mc', prompt: 'Wo hast du deine Tasche ___?', options: ['lassen', 'gelassen', 'zu lassen'], answer: 1, explain: 'Ohne zweites Verb steht im Perfekt das normale Partizip II: gelassen.' },
          { kind: 'mc', prompt: 'Er hat seinen Laptop gestern reparieren ___.', options: ['gelassen', 'lassen', 'zu lassen'], answer: 1, explain: 'Mit zweitem Verb (Infinitiv) steht im Perfekt: lassen (Doppelter Infinitiv).' },
          { kind: 'fill', prompt: 'Das Fenster ___ (lassen) sich im Winter nur schwer öffnen.', answer: 'lässt', explain: '3. Person Singular: es lässt (Vokalwechsel a→ä!).' },
          { kind: 'fill', prompt: 'Warum ___ (lassen) du deinen Schlüssel immer im Flur liegen?', answer: 'lässt', explain: '2. Person Singular: du lässt.' },
          { kind: 'fill', prompt: 'Wir ___ (lassen) unsere Wohnung nächste Woche streichen.', answer: 'lassen', explain: 'wir lassen.' },
          { kind: 'fill', prompt: 'Die Datei ___ (lassen) sich leider nicht herunterladen.', answer: 'lässt', explain: 'Passiversatz: lässt sich nicht herunterladen.' },
          { kind: 'fill', prompt: 'Ich habe mir einen neuen Pass ausstellen ___ (lassen).', answer: 'lassen', explain: 'Perfekt + Infinitiv → lassen.' }
        ]
      },
      {
        title: 'Übung 2 · Die 4 Funktionen von „werden“ erkennen & bilden',
        desc: 'Unterscheide Vollverb, Futur I, Passiv und Konjunktiv II.',
        items: [
          { kind: 'mc', prompt: '„Es wird im Oktober schnell dunkel.“ — Welche Funktion hat „wird“?', options: ['Vollverb (Veränderung)', 'Futur I', 'Passiv'], answer: 0, explain: 'werden + Adjektiv = Vollverb.' },
          { kind: 'mc', prompt: '„Der Vertrag wird morgen unterschrieben.“ — Welche Funktion?', options: ['Vollverb', 'Futur I', 'Vorgangspassiv'], answer: 2, explain: 'werden + Partizip II = Vorgangspassiv.' },
          { kind: 'mc', prompt: '„Ich werde dich morgen anrufen.“ — Welche Funktion?', options: ['Vollverb', 'Futur I', 'Passiv'], answer: 1, explain: 'werden + Infinitiv = Futur I.' },
          { kind: 'mc', prompt: '„Ich würde gern einmal nach Japan reisen.“ — Welche Funktion?', options: ['Futur I', 'Passiv', 'Konjunktiv II'], answer: 2, explain: 'würde + Infinitiv = Konjunktiv II.' },
          { kind: 'mc', prompt: '„Mein Sohn möchte Pilot ___.“', options: ['werden', 'sein', 'lassen'], answer: 0, explain: 'Berufswunsch / Veränderung → Vollverb werden.' },
          { kind: 'fill', prompt: 'Du ___ (werden) bestimmt bald wieder gesund!', answer: 'wirst', explain: '2. Person Singular: du wirst.' },
          { kind: 'fill', prompt: 'Die E-Mails ___ (werden, Präs.) jeden Morgen beantwortet.', answer: 'werden', explain: 'Passiv Plural: werden beantwortet.' },
          { kind: 'fill', prompt: 'Gestern ___ (werden, Prät.) das Museum offiziell eröffnet.', answer: 'wurde', explain: 'Passiv Präteritum: wurde eröffnet.' },
          { kind: 'fill', prompt: 'Er ___ (werden, Konj. II) gern öfter Sport machen.', answer: 'würde', explain: 'Konjunktiv II: er würde.' },
          { kind: 'fill', prompt: 'Im Frühjahr ___ (werden) die Bäume wieder grün.', answer: 'werden', explain: 'Vollverb Plural: werden grün.' }
        ]
      }
    ],

    'b2-indefinitpronomen': [
      {
        title: 'Übung 1 · man/einen/einem, jemand, niemand & beide/beides',
        desc: 'Wähle das grammatisch passende Indefinitpronomen.',
        items: [
          { kind: 'mc', prompt: 'Wenn man krank ist, tut ___ Ruhe gut.', options: ['man', 'einen', 'einem'], answer: 2, explain: 'gut tun + Dativ → einem.' },
          { kind: 'mc', prompt: 'Dauerhafter Lärm macht ___ nervös.', options: ['man', 'einen', 'einem'], answer: 1, explain: 'machen + Akkusativ → einen.' },
          { kind: 'mc', prompt: 'Ich habe heute noch mit ___ gesprochen.', options: ['niemand', 'niemandem', 'niemanden'], answer: 1, explain: 'mit + Dativ → niemandem.' },
          { kind: 'mc', prompt: 'Magst du eher Berge oder Meer? — Eigentlich ___!', options: ['beide', 'beides', 'alle'], answer: 1, explain: 'Zwei Begriffe als Ganzes → beides.' },
          { kind: 'mc', prompt: 'Meine Geschwister wohnen in München, ___ arbeiten dort.', options: ['beides', 'beide', 'jeder'], answer: 1, explain: 'Zwei Personen (Plural) → beide.' },
          { kind: 'mc', prompt: 'Brauchst du noch Briefmarken? — Ja, gib mir bitte ___.', options: ['welche', 'einer', 'etwas'], answer: 0, explain: 'Plural-Artikelersatz → welche.' },
          { kind: 'mc', prompt: 'Hast du einen Regenschirm? — Nein, ich habe leider ___.', options: ['kein', 'keinen', 'keiner'], answer: 1, explain: 'Akkusativ maskulin ohne Nomen → keinen.' },
          { kind: 'mc', prompt: 'Hat ___ meinen USB-Stick gesehen?', options: ['jemand', 'jemandem', 'etwas'], answer: 0, explain: 'Person im Nominativ → jemand.' },
          { kind: 'fill', prompt: 'Ein freundliches Lächeln kostet ___ (Akk. von man) nichts.', answer: 'einen', explain: 'kosten + Akkusativ → einen.' },
          { kind: 'fill', prompt: 'In diesem Dorf kennt ___ (alle Personen einzeln, Nom.) jeden.', answer: 'jeder', explain: 'jeder kennt jeden.' }
        ]
      },
      {
        title: 'Übung 2 · Zusammensetzungen mit irgend-',
        desc: 'Ergänze das passende irgend-Wort (irgendjemand, irgendetwas, irgendwo, irgendwann, irgendwie).',
        items: [
          { kind: 'mc', prompt: 'Ich muss meine Brille ___ im Büro vergessen haben.', options: ['irgendwann', 'irgendwo', 'irgendwie'], answer: 1, explain: 'Unbekannter Ort → irgendwo.' },
          { kind: 'mc', prompt: '___ stimmt mit dem Drucker nicht — er druckt nur leere Seiten.', options: ['Irgendjemand', 'Irgendetwas', 'Irgendwo'], answer: 1, explain: 'Unbekannte Sache → Irgendetwas.' },
          { kind: 'mc', prompt: 'Wir schaffen das schon ___!', options: ['irgendwie', 'irgendwo', 'irgendwann'], answer: 0, explain: 'Art und Weise → irgendwie.' },
          { kind: 'mc', prompt: '___ möchte ich einmal eine Weltreise machen.', options: ['Irgendwo', 'Irgendwann', 'Irgendwie'], answer: 1, explain: 'Unbestimmter Zeitpunkt → Irgendwann.' },
          { kind: 'mc', prompt: 'Kann mir ___ kurz beim Tragen helfen?', options: ['irgendjemand', 'irgendetwas', 'irgendwo'], answer: 0, explain: 'Unbestimmte Person → irgendjemand.' },
          { kind: 'fill', prompt: 'Ruf mich einfach ___ (zu irgendeiner Zeit) nächste Woche an.', answer: 'irgendwann', explain: 'Zeitpunkt → irgendwann.' },
          { kind: 'fill', prompt: 'Hast du ___ (eine unbestimmte Person) im Treppenhaus gesehen?', answer: 'irgendjemanden|irgendjemand', explain: 'Person Akkusativ → irgendjemand(en).' },
          { kind: 'fill', prompt: 'Gibt es hier ___ (an einem Ort) einen Geldautomaten?', answer: 'irgendwo', explain: 'Ort → irgendwo.' },
          { kind: 'fill', prompt: 'Ich habe ___ (auf eine unklare Art) das Gefühl, dass wir etwas vergessen haben.', answer: 'irgendwie', explain: 'Art/Gefühl → irgendwie.' },
          { kind: 'fill', prompt: 'Willst du ___ (eine Sache) essen, bevor wir losfahren?', answer: 'irgendetwas|irgendwas', explain: 'Sache → irgendetwas / irgendwas.' }
        ]
      }
    ],

    'b2-wort-es': [
      {
        title: 'Übung 1 · Bleibt „es“ oder fällt „es“ weg?',
        desc: 'Prüfe genau: obligatorisches „es“, Vorfeld-„es“ oder Korrelat-„es“!',
        items: [
          { kind: 'mc', prompt: 'Stelle um: „Es wird heute Abend getanzt.“ → „Heute Abend ___ getanzt.“', options: ['wird es', 'wird', 'ist es'], answer: 1, explain: 'Vorfeld-„es“ entfällt bei besetzter Position 1.' },
          { kind: 'mc', prompt: 'Stelle um: „Es schneit in den Bergen.“ → „In den Bergen ___ stark.“', options: ['schneit', 'schneit es', 'es schneit'], answer: 1, explain: 'Wetterverb → obligatorisches „es“ bleibt!' },
          { kind: 'mc', prompt: 'Stelle um: „Es gibt hier keine Parkplätze.“ → „Hier ___ keine Parkplätze.“', options: ['gibt', 'gibt es', 'sind es'], answer: 1, explain: '„es gibt“ → obligatorisches „es“ bleibt!' },
          { kind: 'mc', prompt: 'Stelle um: „Es kamen über 200 Gäste zur Feier.“ → „Zur Feier ___ über 200 Gäste.“', options: ['kamen es', 'kamen', 'es kamen'], answer: 1, explain: 'Vorfeld-„es“ fällt weg, weil „Zur Feier“ auf Pos. 1 steht.' },
          { kind: 'mc', prompt: 'Stelle um: „Es geht mir heute viel besser.“ → „Heute ___ mir viel besser.“', options: ['geht', 'geht es', 'ist es'], answer: 1, explain: 'Feste Wendung „es geht mir gut“ → „es“ bleibt!' },
          { kind: 'mc', prompt: 'Stelle um: „Es ist schade, dass du nicht kommst.“ → „Dass du nicht kommst, ___ schade.“', options: ['ist es', 'ist', 'es ist'], answer: 1, explain: 'Korrelat-„es“ entfällt, wenn der dass-Satz im Vorfeld steht.' },
          { kind: 'mc', prompt: 'Stelle um: „Es wurde im Meeting heftig diskutiert.“ → „Im Meeting ___ heftig diskutiert.“', options: ['wurde es', 'wurde', 'war es'], answer: 1, explain: 'Vorfeld-„es“ im Passiv ohne Subjekt entfällt.' },
          { kind: 'mc', prompt: 'Stelle um: „Es handelt sich um ein Missverständnis.“ → „Hierbei ___ sich um ein Missverständnis.“', options: ['handelt', 'handelt es', 'es handelt'], answer: 1, explain: 'Obligatorisches „es“ bei „es handelt sich um“.' },
          { kind: 'mc', prompt: 'Stelle um: „Es gelang ihm, das Problem zu lösen.“ → „Das Problem zu lösen, ___ ihm.“', options: ['gelang es', 'gelang', 'es gelang'], answer: 1, explain: 'Korrelat-„es“ fällt weg, wenn der Infinitivsatz auf Pos. 1 rückt.' },
          { kind: 'mc', prompt: 'Stelle um: „Es fehlt uns an Erfahrung.“ → „An Erfahrung ___ uns.“', options: ['fehlt es', 'fehlt', 'es fehlt'], answer: 0, explain: 'Bei „es fehlt an + Dat.“ ist „es“ obligatorisch und bleibt!' }
        ]
      },
      {
        title: 'Übung 2 · Sätze umformen (Vorfeld wechseln)',
        desc: 'Ergänze Verb (mit oder ohne „es“) nach dem neuen Satzanfang.',
        items: [
          { kind: 'fill', prompt: 'Es wird hier rund um die Uhr gearbeitet. → Hier ___ rund um die Uhr gearbeitet.', answer: 'wird', explain: 'Vorfeld-„es“ fällt weg.' },
          { kind: 'fill', prompt: 'Es gibt im Zentrum ein neues Museum. → Im Zentrum ___ ein neues Museum.', answer: 'gibt es', explain: 'Obligatorisches „es“ bei es gibt.' },
          { kind: 'fill', prompt: 'Es ist mir wichtig, ehrlich zu sein. → Ehrlich zu sein, ___ mir wichtig.', answer: 'ist', explain: 'Korrelat-„es“ fällt weg.' },
          { kind: 'fill', prompt: 'Es regnet seit drei Tagen ununterbrochen. → Seit drei Tagen ___ ununterbrochen.', answer: 'regnet es', explain: 'Wetterverb → es bleibt.' },
          { kind: 'fill', prompt: 'Es warteten viele Fans vor dem Stadion. → Vor dem Stadion ___ viele Fans.', answer: 'warteten', explain: 'Vorfeld-„es“ fällt weg.' },
          { kind: 'fill', prompt: 'Es lohnt sich, früh zu buchen. → Früh zu buchen, ___ sich.', answer: 'lohnt', explain: 'Korrelat-„es“ fällt weg.' },
          { kind: 'fill', prompt: 'Es klingelt an der Tür. → Gerade ___ an der Tür.', answer: 'klingelt es', explain: 'Unpersönliches Geräuschverb → es bleibt.' },
          { kind: 'fill', prompt: 'Es darf im Labor nicht gegessen werden. → Im Labor ___ nicht gegessen werden.', answer: 'darf', explain: 'Vorfeld-„es“ im Passiv fällt weg.' },
          { kind: 'fill', prompt: 'Es kommt darauf an, regelmäßig zu üben. → Regelmäßig zu üben, darauf ___ an.', answer: 'kommt es', explain: 'Feste Wendung „es kommt darauf an“ → es bleibt.' },
          { kind: 'fill', prompt: 'Es wurden gestern drei neue Kollegen eingestellt. → Gestern ___ drei neue Kollegen eingestellt.', answer: 'wurden', explain: 'Vorfeld-„es“ fällt weg.' }
        ]
      }
    ],

    'c1-futur2-doppelinfinitiv': [
      {
        title: 'Übung 1 · Futur II (Vermutung & abgeschlossene Zukunft)',
        desc: 'Bilde präzise Sätze im Futur II (werden + Partizip II + haben/sein).',
        items: [
          { kind: 'mc', prompt: 'Er meldet sich nicht — er ___ wohl sein Handy vergessen ___.', options: ['wird … haben', 'wird … sein', 'hat … werden'], answer: 0, explain: 'vergessen bildet Perfekt mit haben → wird vergessen haben.' },
          { kind: 'mc', prompt: 'Sie ist nicht mehr da — sie ___ schon nach Hause gefahren ___.', options: ['wird … haben', 'wird … sein', 'ist … werden'], answer: 1, explain: 'fahren (Ortswechsel) bildet Perfekt mit sein → wird gefahren sein.' },
          { kind: 'mc', prompt: 'Bis Ende des Monats ___ ich alle Kapitel durchgearbeitet ___.', options: ['werde … haben', 'werde … sein', 'wurde … haben'], answer: 0, explain: 'Abgeschlossene Zukunft: werde durchgearbeitet haben.' },
          { kind: 'mc', prompt: 'Die Straße ist nass — es ___ heute Nacht geregnet ___.', options: ['wird … sein', 'wird … haben', 'hat … sein'], answer: 1, explain: 'regnen + haben → wird geregnet haben.' },
          { kind: 'fill', prompt: 'Bis morgen früh ___ (werden) der Sturm wohl vorbeigezogen ___ (sein).', answer: 'wird / sein', explain: 'wird vorbeigezogen sein.' },
          { kind: 'fill', prompt: 'Er sieht erschöpft aus — er ___ (werden) die ganze Nacht gearbeitet ___ (haben).', answer: 'wird / haben', explain: 'wird gearbeitet haben.' },
          { kind: 'fill', prompt: 'Bis 2030 ___ (werden) sich viele Berufe stark verändert ___ (haben).', answer: 'werden / haben', explain: 'werden sich verändert haben.' },
          { kind: 'fill', prompt: 'Sie ___ (werden) den Brief vermutlich längst abgeschickt ___ (haben).', answer: 'wird / haben', explain: 'wird abgeschickt haben.' },
          { kind: 'fill', prompt: 'Wo sind die Gäste? Sie ___ (werden) wohl im Stau stecken geblieben ___ (sein).', answer: 'werden / sein', explain: 'bleiben + sein → werden stecken geblieben sein.' },
          { kind: 'fill', prompt: 'Bis Freitag ___ (werden) wir das Gutachten fertiggestellt ___ (haben).', answer: 'werden / haben', explain: 'werden fertiggestellt haben.' }
        ]
      },
      {
        title: 'Übung 2 · Doppelter Infinitiv (Hauptsatz & C1-Nebensatz)',
        desc: 'Achte im Nebensatz auf die Voranstellung von „haben“!',
        items: [
          { kind: 'mc', prompt: 'Ich ___ gestern leider Überstunden machen ___.', options: ['habe … gemusst', 'habe … müssen', 'bin … müssen'], answer: 1, explain: 'Doppelter Infinitiv: habe machen müssen.' },
          { kind: 'mc', prompt: 'Sie ___ ihr Fahrrad in der Werkstatt reparieren ___.', options: ['hat … gelassen', 'hat … lassen', 'ist … lassen'], answer: 1, explain: 'lassen + Infinitiv → hat reparieren lassen.' },
          { kind: 'mc', prompt: 'Wähle die korrekte C1-Nebensatzstellung:', options: ['…, weil ich das Meeting nicht absagen können habe.', '…, weil ich das Meeting nicht habe absagen können.', '…, weil ich das Meeting nicht gekonnt absagen habe.'], answer: 1, explain: 'Im Nebensatz steht „habe“ VOR dem Doppelten Infinitiv!' },
          { kind: 'mc', prompt: 'Wähle die korrekte C1-Nebensatzstellung:', options: ['…, obwohl er den Vertrag nicht hat unterschreiben wollen.', '…, obwohl er den Vertrag nicht unterschreiben wollen hat.', '…, obwohl er den Vertrag nicht gewollt unterschreiben hat.'], answer: 0, explain: 'hat + unterschreiben + wollen.' },
          { kind: 'mc', prompt: 'Wir ___ ihn gestern auf dem Marktplatz Gitarre spielen ___.', options: ['haben … gehört', 'haben … hören', 'sind … hören'], answer: 1, explain: 'hören + Infinitiv → Doppelter Infinitiv: haben spielen hören.' },
          { kind: 'fill', prompt: 'Er ___ (haben) den ganzen Text neu schreiben ___ (müssen).', answer: 'hat / müssen', explain: 'hat schreiben müssen.' },
          { kind: 'fill', prompt: 'Sie war froh, dass sie das Problem sofort ___ (haben) klären ___ (können).', answer: 'hat / können', explain: 'Nebensatz: … hat klären können.' },
          { kind: 'fill', prompt: 'Ich ___ (haben) das Paket nicht allein tragen ___ (können).', answer: 'habe / können', explain: 'habe tragen können.' },
          { kind: 'fill', prompt: 'Er entschuldigte sich, weil er gestern länger ___ (haben) arbeiten ___ (müssen).', answer: 'hat / müssen', explain: 'Nebensatz: … hat arbeiten müssen.' },
          { kind: 'fill', prompt: 'Wir ___ (haben) die Kinder im Garten spielen ___ (sehen).', answer: 'haben / sehen', explain: 'sehen + Infinitiv → haben spielen sehen.' }
        ]
      }
    ],

    'c1-umformung-komma': [
      {
        title: 'Übung 1 · Umformung: Präposition ↔ Adverb ↔ Konnektor',
        desc: 'Forme zwischen Nominalstil, Adverbialverbindung und Nebensatz um.',
        items: [
          { kind: 'mc', prompt: '„Wegen des Streiks fallen Züge aus.“ ↔ Nebensatz:', options: ['…, weil gestreikt wird.', '…, obwohl gestreikt wird.', '…, damit gestreikt wird.'], answer: 0, explain: 'Kausal: wegen + Genitiv ↔ weil.' },
          { kind: 'mc', prompt: '„Trotz großer Mühe fand er keine Lösung.“ ↔ Adverbial:', options: ['Er gab sich große Mühe, deshalb fand er keine Lösung.', 'Er gab sich große Mühe, trotzdem fand er keine Lösung.', 'Er gab sich große Mühe, sonst fand er keine Lösung.'], answer: 1, explain: 'Konzessiv: trotz ↔ trotzdem.' },
          { kind: 'mc', prompt: '„Vor seiner Abreise packte er den Koffer.“ ↔ Nebensatz:', options: ['Nachdem er abreiste, …', 'Bevor er abreiste, …', 'Während er abreiste, …'], answer: 1, explain: 'Temporal: vor + Nomen ↔ bevor.' },
          { kind: 'mc', prompt: '„Zur Verbesserung der Qualität prüfen wir jeden Schritt.“ ↔ Nebensatz:', options: ['Um die Qualität zu verbessern, …', 'Ohne die Qualität zu verbessern, …', 'Obwohl wir die Qualität verbessern, …'], answer: 0, explain: 'Final: zu + Nomen ↔ um … zu / damit.' },
          { kind: 'mc', prompt: '„Bei starkem Wind bleibt der Park geschlossen.“ ↔ Nebensatz:', options: ['Wenn es stark windet, …', 'Seitdem es stark windet, …', 'Sodass es stark windet, …'], answer: 0, explain: 'Konditional: bei + Nomen ↔ wenn / falls.' },
          { kind: 'mc', prompt: '„Durch gezieltes Training steigert man die Ausdauer.“ ↔ Nebensatz:', options: ['Indem man gezielt trainiert, …', 'Während man gezielt trainiert, …', 'Anstatt gezielt zu trainieren, …'], answer: 0, explain: 'Modal (Methode): durch + Nomen ↔ indem.' },
          { kind: 'fill', prompt: 'Nachdem das Projekt beendet war, feierte das Team. → ___ des Projekts feierte das Team.', answer: 'Nach Beendigung|Nach dem Ende', explain: 'nachdem ↔ nach + Dativ.' },
          { kind: 'fill', prompt: 'Obwohl es stark regnete, gingen wir spazieren. → ___ des starken Regens gingen wir spazieren.', answer: 'Trotz', explain: 'obwohl ↔ trotz + Genitiv.' },
          { kind: 'fill', prompt: 'Weil die Nachfrage gestiegen ist, erhöhen sich die Preise. → ___ der gestiegenen Nachfrage erhöhen sich die Preise.', answer: 'Wegen|Aufgrund', explain: 'weil ↔ wegen / aufgrund + Genitiv.' },
          { kind: 'fill', prompt: 'Während ich im Urlaub war, blieb mein Handy aus. → ___ meines Urlaubs blieb mein Handy aus.', answer: 'Während', explain: 'während (Konj.) ↔ während + Genitiv.' }
        ]
      },
      {
        title: 'Übung 2 · Kommaregeln sicher anwenden (B1–C1)',
        desc: 'Prüfe Nebensätze, Relativsätze, Infinitivgruppen und Appositionen.',
        items: [
          { kind: 'mc', prompt: 'Welcher Satz hat die richtige Zeichensetzung?', options: ['Ich hoffe, dass du bald gesund wirst.', 'Ich hoffe dass du bald gesund wirst.', 'Ich hoffe, dass, du bald gesund wirst.'], answer: 0, explain: 'Vor dem Nebensatz mit „dass“ steht immer ein Komma.' },
          { kind: 'mc', prompt: 'Welcher Satz ist bei der Infinitivgruppe korrekt?', options: ['Er lernt viel um die C1-Prüfung zu bestehen.', 'Er lernt viel, um die C1-Prüfung zu bestehen.', 'Er lernt viel, um, die C1-Prüfung zu bestehen.'], answer: 1, explain: 'Vor „um … zu“ steht immer ein Komma.' },
          { kind: 'mc', prompt: 'Eingeschobener Relativsatz — welche Version stimmt?', options: ['Die Firma die 1995 gegründet wurde wächst schnell.', 'Die Firma, die 1995 gegründet wurde wächst schnell.', 'Die Firma, die 1995 gegründet wurde, wächst schnell.'], answer: 2, explain: 'Eingeschobener Relativsatz = ZWEI Kommas!' },
          { kind: 'mc', prompt: 'Nebensatz + „und“ — welche Version stimmt?', options: ['Er sagte, dass er kommt und brachte Kuchen mit.', 'Er sagte, dass er kommt, und brachte Kuchen mit.', 'Er sagte dass er kommt, und brachte Kuchen mit.'], answer: 1, explain: 'Das Ende des Nebensatzes „dass er kommt“ braucht zwingend das schließende Komma vor „und“!' },
          { kind: 'mc', prompt: 'Infinitiv mit Korrelat „daran“ — welche Version stimmt?', options: ['Sie denkt daran eine eigene Praxis zu eröffnen.', 'Sie denkt daran, eine eigene Praxis zu eröffnen.', 'Sie denkt, daran eine eigene Praxis zu eröffnen.'], answer: 1, explain: 'Wenn ein Korrelat („daran“, „es“) auf die Infinitivgruppe verweist, ist das Komma Pflicht.' },
          { kind: 'mc', prompt: 'Apposition (Einschub) — welche Version stimmt?', options: ['Dresden die Hauptstadt Sachsens liegt an der Elbe.', 'Dresden, die Hauptstadt Sachsens, liegt an der Elbe.', 'Dresden, die Hauptstadt Sachsens liegt an der Elbe.'], answer: 1, explain: 'Nachgestellte Erklärungen (Appositionen) stehen zwischen zwei Kommas.' },
          { kind: 'mc', prompt: 'Aufzählung mit „und“ — welche Version stimmt?', options: ['Wir kaufen Äpfel, Birnen, und Bananen.', 'Wir kaufen Äpfel, Birnen und Bananen.', 'Wir kaufen Äpfel Birnen und Bananen.'], answer: 1, explain: 'Bei Aufzählungen steht vor dem abschließenden „und“ KEIN Komma.' },
          { kind: 'mc', prompt: 'Gegensatz mit „sondern / aber“ — welche Version stimmt?', options: ['Er trinkt keinen Kaffee sondern Tee.', 'Er trinkt keinen Kaffee, sondern Tee.', 'Er trinkt keinen Kaffee, sondern, Tee.'], answer: 1, explain: 'Vor „sondern“ und „aber“ steht immer ein Komma.' },
          { kind: 'mc', prompt: 'Infinitivgruppe mit „anstatt … zu“:', options: ['Anstatt zu schlafen las er bis Mitternacht.', 'Anstatt zu schlafen, las er bis Mitternacht.', 'Anstatt, zu schlafen, las er bis Mitternacht.'], answer: 1, explain: 'Komma trennt die vorangestellte Infinitivgruppe vom Hauptsatz.' },
          { kind: 'mc', prompt: 'Vergleich mit „als / wie“ ohne eigenes Verb:', options: ['Sie läuft schneller, als ihr Bruder.', 'Sie läuft schneller als ihr Bruder.', 'Sie läuft, schneller als ihr Bruder.'], answer: 1, explain: 'Kein Verb nach „als“ → KEIN Komma! (Aber mit Verb: „Sie läuft schneller, als er gedacht hat.“)' }
        ]
      }
    ]
  };

  /* ── 100%-GERMAN STRUCTURED REFERENCE TABLES & CHAPTERS (DL_GRAMMATIK_V1_GUIDE) ── */
  const NEW_GUIDES = {
    'a1-modalverben': [
      {
        title: 'Konjugation & Bedeutung der 6 Modalverben',
        points: [
          'Besonderheit im Singular: 1. Person (ich) und 3. Person (er/sie/es) sind IMMER identisch und haben keine Endung (-e / -t)!',
          'Im Plural (wir, ihr, sie/Sie) ist die Konjugation ganz regelmäßig.',
          'Negation: „nicht dürfen“ = Verbot · „nicht müssen“ = keine Pflicht (man braucht nicht).'
        ],
        tables: [
          {
            headers: ['Infinitiv', 'ich / er·sie·es', 'du', 'wir / sie', 'Bedeutung'],
            rows: [
              ['können', 'kann', 'kannst', 'können', 'Fähigkeit · Möglichkeit · Erlaubnis'],
              ['müssen', 'muss', 'musst', 'müssen', 'Notwendigkeit · Pflicht'],
              ['dürfen', 'darf', 'darfst', 'dürfen', 'Erlaubnis · (mit nicht: Verbot!)'],
              ['sollen', 'soll', 'sollst', 'sollen', 'Auftrag · Empfehlung anderer'],
              ['wollen', 'will', 'willst', 'wollen', 'Fester Wunsch · Plan'],
              ['mögen / möchten', 'mag / möchte', 'magst / möchtest', 'mögen / möchten', 'Vorliebe · höflicher Wunsch']
            ]
          }
        ]
      },
      {
        title: 'Verben mit Vokalwechsel (nur du & er/sie/es!)',
        points: [
          'Nur in der 2. und 3. Person Singular ändert sich der Stammvokal — bei ich, wir, ihr, sie bleibt er unverändert.'
        ],
        tables: [
          {
            headers: ['Wechsel', 'Beispiele (Infinitiv)', 'du', 'er / sie / es'],
            rows: [
              ['a → ä', 'fahren · schlafen · tragen', 'fährst · schläfst · trägst', 'fährt · schläft · trägt'],
              ['e → i', 'sprechen, essen, helfen, geben, nehmen', 'sprichst, isst, hilfst, gibst, nimmst', 'spricht, isst, hilft, gibt, nimmt'],
              ['e → ie', 'lesen · sehen · empfehlen', 'liest · siehst · empfiehlst', 'liest · sieht · empfiehlt'],
              ['au → äu', 'laufen · saufen', 'läufst', 'läuft']
            ]
          }
        ]
      }
    ],

    'a2-positions-direktional': [
      {
        title: 'Übersicht: Position (Wo?) vs. Richtung (Wohin?)',
        points: [
          '„her-“ = Bewegung ZUM Sprecher hin · „hin-“ = Bewegung WEG vom Sprecher.',
          'Im gesprochenen Alltag nutzt man oft die kurzen r-Formen: rein, raus, rauf, runter, rüber.'
        ],
        tables: [
          {
            headers: ['Position (Wo?)', 'Richtung zum Sprecher (her-)', 'Richtung weg vom Sprecher (hin-)', 'Alltag (Kurzform)'],
            rows: [
              ['drinnen', 'herein', 'hinein', 'rein'],
              ['draußen', 'heraus', 'hinaus', 'raus'],
              ['oben', 'herauf', 'hinauf', 'rauf'],
              ['unten', 'herunter', 'hinunter', 'runter'],
              ['drüben', 'herüber', 'hinüber', 'rüber'],
              ['hier / da / dort', 'hierher', 'dahin / dorthin', 'hin / her']
            ]
          }
        ]
      }
    ],

    'b1-adjektive-nomen': [
      {
        title: 'Deklination nominalisierter Adjektive',
        points: [
          'Alle nominalisierten Adjektive und Partizipien werden großgeschrieben, aber wie Adjektive dekliniert.',
          'Nach „alles / das“ steht die Endung -e (alles Gute, das Beste). Nach „etwas / nichts / viel / wenig“ steht -es (etwas Neues).'
        ],
        tables: [
          {
            headers: ['Kasus', 'mit bestimmtem Artikel', 'mit unbestimmtem Artikel', 'Plural (ohne / mit Artikel)'],
            rows: [
              ['Nominativ (m/f)', 'der Jugendliche / die Deutsche', 'ein Jugendlicher / eine Deutsche', 'Jugendliche / die Jugendlichen'],
              ['Akkusativ (m/f)', 'den Jugendlichen / die Deutsche', 'einen Jugendlichen / eine Deutsche', 'Jugendliche / die Jugendlichen'],
              ['Dativ (m/f)', 'dem Jugendlichen / der Deutschen', 'einem Jugendlichen / einer Deutschen', 'Jugendlichen / den Jugendlichen'],
              ['Neutral (Sachen)', 'das Gute · alles Gute', 'etwas Gutes · nichts Neues', 'viel Interessantes · wenig Gutes']
            ]
          }
        ]
      }
    ],

    'b1-lassen-werden': [
      {
        title: 'Alle Bedeutungen von „lassen“ & „werden“ im Vergleich',
        points: [
          'Nach „lassen“ steht der Infinitiv immer OHNE „zu“.',
          'Perfekt: ohne 2. Verb → „gelassen“ (Ich habe den Schlüssel liegen gelassen / im Bus gelassen). Mit 2. Verb → Doppelter Infinitiv „lassen“ (Ich habe das Auto reparieren lassen).'
        ],
        tables: [
          {
            headers: ['Verb / Muster', 'Funktion', 'Beispiel'],
            rows: [
              ['etwas + Infinitiv + lassen', 'Auftrag (nicht selbst tun)', 'Ich lasse mein Fahrrad reparieren.'],
              ['jemanden + Infinitiv + lassen', 'Erlaubnis / nicht verhindern', 'Sie lässt die Kinder im Garten spielen.'],
              ['sich lassen + Infinitiv', 'Passiversatz (= können + Passiv)', 'Das Problem lässt sich schnell lösen.'],
              ['werden + Nomen / Adjektiv', 'Vollverb (Veränderung)', 'Er wird Lehrer. Es wird kalt.'],
              ['werden + Infinitiv', 'Futur I (Zukunft / Vermutung)', 'Wir werden morgen ankommen.'],
              ['werden + Partizip II', 'Vorgangspassiv', 'Das Haus wird renoviert.'],
              ['würde + Infinitiv', 'Konjunktiv II', 'Ich würde gern mitkommen.']
            ]
          }
        ]
      }
    ],

    'b2-indefinitpronomen': [
      {
        title: 'Deklination von man, jemand, niemand & Artikelersatz',
        points: [
          '„man“ steht nur im Nominativ; Akkusativ = „einen“, Dativ = „einem“.',
          '„beide“ (Plural, für zwei konkrete Personen/Dinge) vs. „beides“ (Singular Neutrum, für zwei Dinge/Begriffe als Ganzes).',
          'Mit „irgend-“ drückt man Unbestimmtheit aus: irgendjemand, irgendetwas, irgendwo, irgendwann, irgendwie.'
        ],
        tables: [
          {
            headers: ['Pronomen', 'Nominativ', 'Akkusativ', 'Dativ'],
            rows: [
              ['man', 'man', 'einen', 'einem'],
              ['jemand / niemand', 'jemand / niemand', 'jemand(en) / niemand(en)', 'jemand(em) / niemand(em)'],
              ['einer (m / f / n)', 'einer / eine / ein(e)s', 'einen / eine / ein(e)s', 'einem / einer / einem'],
              ['Plural unbestimmt', 'welche / keine', 'welche / keine', 'welchen / keinen']
            ]
          }
        ]
      }
    ],

    'b2-wort-es': [
      {
        title: 'Die 3 Typen von „es“ — Wann bleibt es, wann entfällt es?',
        points: [
          'Merksatz: Nur das echte Subjekt-„es“ (Typ 1) bleibt immer erhalten. Vorfeld-„es“ (Typ 2) und Korrelat-„es“ (Typ 3) verschwinden, sobald das Vorfeld anders besetzt wird!'
        ],
        tables: [
          {
            headers: ['Typ', 'Regel bei Umstellung', 'Position 1 = es', 'Neues Vorfeld (Position 1)'],
            rows: [
              ['1 · Obligatorisches es', 'BLEIBT IMMER', 'Es regnet. / Es gibt Kaffee.', 'Heute regnet es. / Hier gibt es Kaffee.'],
              ['2 · Vorfeld-es', 'FÄLLT WEG!', 'Es wird getanzt. / Es kamen Gäste.', 'Heute wird getanzt. / Gestern kamen Gäste.'],
              ['3 · Korrelat-es', 'FÄLLT WEG (wenn NS vorne)!', 'Es ist toll, dass du da bist.', 'Dass du da bist, ist toll.']
            ]
          }
        ]
      }
    ],

    'c1-futur2-doppelinfinitiv': [
      {
        title: 'Futur II & Doppelter Infinitiv im Überblick',
        points: [
          'Futur II = werden + Partizip II + haben/sein (Vermutung über Vergangenes oder abgeschlossene Zukunft).',
          'Doppelter Infinitiv entsteht im Perfekt/Plusquamperfekt bei Modalverben sowie bei lassen, sehen, hören + Infinitiv.',
          'Wichtigste C1-Stellungsregel: Im Nebensatz steht das konjugierte „haben“ VOR den beiden Infinitiven!'
        ],
        tables: [
          {
            headers: ['Struktur', 'Hauptsatz', 'Nebensatz (C1-Wortstellung!)'],
            rows: [
              ['Futur II (haben)', 'Er wird den Zug verpasst haben.', '…, weil er den Zug verpasst haben wird.'],
              ['Futur II (sein)', 'Sie wird schon abgereist sein.', '…, weil sie schon abgereist sein wird.'],
              ['Doppelter Inf. (Modal)', 'Ich habe lange arbeiten müssen.', '…, weil ich lange habe arbeiten müssen.'],
              ['Doppelter Inf. (lassen)', 'Er hat das Auto prüfen lassen.', '…, nachdem er das Auto hat prüfen lassen.']
            ]
          }
        ]
      }
    ],

    'c1-umformung-komma': [
      {
        title: '3-Spalten-Umformung: Präposition ↔ Adverb ↔ Bindewort',
        points: [
          'Nominalstil (Präposition + Nomen) macht Texte kompakt und wissenschaftlich; Nebensätze wirken lebendiger.'
        ],
        tables: [
          {
            headers: ['Relation', 'Präposition + Nomen', 'Adverb (Pos. 1)', 'Nebensatzwort'],
            rows: [
              ['Kausal (Grund)', 'wegen / aufgrund + Gen.', 'deshalb / daher / folglich', 'weil / da'],
              ['Konzessiv (Gegengrund)', 'trotz + Gen.', 'trotzdem / dennoch', 'obwohl / obgleich'],
              ['Temporal (vor/nach/gleich)', 'vor / nach / während', 'vorher / danach / dabei', 'bevor / nachdem / während'],
              ['Final (Zweck)', 'zu / zwecks + Dat./Gen.', 'dazu / dafür', 'damit / um … zu'],
              ['Konditional (Bedingung)', 'bei / im Falle + Dat./Gen.', 'sonst / andernfalls', 'wenn / falls / sofern'],
              ['Modal (Methode)', 'durch / mittels + Akk./Gen.', 'dadurch', 'indem / dadurch, dass']
            ]
          }
        ]
      },
      {
        title: 'Die 6 goldenen Kommaregeln (B1–C1 Schreiben)',
        points: [
          '1. Nebensätze (weil, dass, obwohl, wenn, ob …) werden immer durch Komma abgetrennt — eingeschobene Nebensätze brauchen ZWEI Kommas!',
          '2. Relativsätze stehen immer zwischen Kommas („Der Mann, den ich kenne, wohnt hier.“).',
          '3. Infinitivgruppen mit um/ohne/anstatt … zu oder nach einem Korrelat (daran, es) brauchen immer ein Komma.',
          '4. Vor aber, sondern, jedoch und doch steht immer ein Komma.',
          '5. Einschübe / Appositionen („Berlin, die Hauptstadt Deutschlands, …“) stehen zwischen zwei Kommas.',
          '6. Bei Aufzählungen mit „und / oder“ sowie bei Vergleichen ohne Verb („größer als ich“) steht KEIN Komma.'
        ],
        tables: []
      }
    ]
  };

  if (!window.DL_GRAMMATIK) window.DL_GRAMMATIK = [];
  const existingIds = new Set(window.DL_GRAMMATIK.map(x => x.id));
  for (const mod of NEW_MODULES) {
    if (!existingIds.has(mod.id)) {
      window.DL_GRAMMATIK.push(mod);
      existingIds.add(mod.id);
    }
  }

  if (!window.DL_GRAMMATIK_V1_UEB) window.DL_GRAMMATIK_V1_UEB = {};
  for (const [id, blks] of Object.entries(NEW_UEBUNGEN)) {
    window.DL_GRAMMATIK_V1_UEB[id] = blks;
  }

  if (!window.DL_GRAMMATIK_V1_GUIDE) window.DL_GRAMMATIK_V1_GUIDE = {};
  for (const [id, chs] of Object.entries(NEW_GUIDES)) {
    window.DL_GRAMMATIK_V1_GUIDE[id] = chs;
  }

  /* ── Enrich A1–A2 topics that lacked complete reference tables ─────────── */
  window.DL_GRAMMATIK_V1_GUIDE['a1-personalpronomen'] = [
    {
      title: 'Tabelle: Nom. · Akk. · Dat.',
      points: [
        'Personalpronomen ersetzen Nomen (Personen und Dinge): der Tisch → er (Nom.) / ihn (Akk.) / ihm (Dat.).',
        'Nominativ = Subjekt (Wer oder was?). Akkusativ = Direktobjekt (Wen oder was?). Dativ = Empfänger / nach Dativverben (Wem?).',
        'Achtung bei „sie / Sie“: sie (Sg., die Frau) → Dativ „ihr“; sie (Pl., die Leute) → Dativ „ihnen“; Sie (höflich) → Dativ „Ihnen“ (groß!).'
      ],
      tables: [
        {
          headers: ['Nominativ (Wer?)', 'Akkusativ (Wen / Was?)', 'Dativ (Wem?)', 'Beispielsatz'],
          rows: [
            ['ich', 'mich', 'mir', 'Ich lerne. · Er sieht mich. · Er hilft mir.'],
            ['du', 'dich', 'dir', 'Du kommst. · Ich rufe dich an. · Ich danke dir.'],
            ['er (der …)', 'ihn', 'ihm', 'Er wohnt hier. · Ich kenne ihn. · Das gehört ihm.'],
            ['sie (die …)', 'sie', 'ihr', 'Sie arbeitet. · Wir besuchen sie. · Ich antworte ihr.'],
            ['es (das …)', 'es', 'ihm', 'Es regnet. · Ich kaufe es. · Es geht ihm gut.'],
            ['wir', 'uns', 'uns', 'Wir spielen. · Sie laden uns ein. · Das schmeckt uns.'],
            ['ihr', 'euch', 'euch', 'Ihr lernt. · Ich höre euch. · Ich gratuliere euch.'],
            ['sie (Plural)', 'sie', 'ihnen', 'Sie kommen. · Ich treffe sie. · Ich helfe ihnen.'],
            ['Sie (höflich)', 'Sie', 'Ihnen', 'Sie fragen. · Ich verstehe Sie. · Ich danke Ihnen.']
          ]
        }
      ]
    },
    {
      title: 'Dinge ersetzen (er · sie · es)',
      points: [
        'Im Deutschen richtet sich das Pronomen für Sachen nach dem grammatischen Artikel (der → er/ihn, die → sie, das → es) — nicht nur nach Personen!',
        'Nach Präpositionen mit Akkusativ (für, ohne, durch, gegen, um) steht immer der Akkusativ: „für mich“, „ohne ihn“.',
        'Nach Präpositionen mit Dativ (mit, zu, bei, von, aus, nach) steht immer der Dativ: „mit dir“, „bei uns“, „zu ihm“.'
      ],
      tables: [
        {
          headers: ['Nomen', 'Nominativ', 'Akkusativ', 'Dativ'],
          rows: [
            ['der Kaffee (m)', 'Er ist heiß.', 'Ich trinke ihn gern.', 'Mit ihm bleibe ich wach.'],
            ['die Tasche (f)', 'Sie ist neu.', 'Ich kaufe sie.', 'In ihr liegt mein Schlüssel.'],
            ['das Buch (n)', 'Es ist spannend.', 'Ich lese es.', 'Mit ihm lerne ich Deutsch.'],
            ['die Kinder (Pl.)', 'Sie spielen.', 'Ich sehe sie.', 'Ich helfe ihnen.']
          ]
        }
      ]
    }
  ];

  const existingPoss = window.DL_GRAMMATIK_V1_GUIDE['a1-possessiv'] || [];
  window.DL_GRAMMATIK_V1_GUIDE['a1-possessiv'] = [
    {
      title: 'Schritt 1 · Besitzer → Stamm',
      points: [
        'Possessivartikel funktionieren immer in 2 Schritten: (1) Der BESITZER bestimmt den Stamm (mein-, dein-, sein-, ihr- …). (2) Das NOMEN danach bestimmt die Endung (-, -e, -en, -em, -er).',
        'Häufigste Falle: „sein“ gehört zu einem Mann / Neutrum (er/es → sein Auto, seine Tasche). „ihr“ gehört zu einer Frau / Plural (sie → ihr Auto, ihre Tasche).',
        'Bei „euer“ fällt vor einer Endung das zweite „e“ weg: euer Buch → eure Tasche, euren Vater, eurem Kind.'
      ],
      tables: [
        {
          headers: ['Besitzer (Pronomen)', 'Possessiv-Stamm', 'maskulin / neutral (Nom.)', 'feminin / Plural (Nom.)'],
          rows: [
            ['ich', 'mein-', 'mein Bruder · mein Haus', 'meine Schwester · meine Bücher'],
            ['du', 'dein-', 'dein Lehrer · dein Handy', 'deine Mutter · deine Freunde'],
            ['er / es', 'sein-', 'sein Vater · sein Auto', 'seine Frau · seine Kinder'],
            ['sie (Sg.)', 'ihr-', 'ihr Mann · ihr Büro', 'ihre Tasche · ihre Eltern'],
            ['wir', 'unser-', 'unser Kurs · unser Zimmer', 'unsere Lehrerin · unsere Bücher'],
            ['ihr', 'euer- / eur-', 'euer Hund · euer Haus', 'eure Katze · eure Freunde'],
            ['sie (Pl.)', 'ihr-', 'ihr Garten · ihr Auto', 'ihre Schule · ihre Kinder'],
            ['Sie (höflich)', 'Ihr- (groß!)', 'Ihr Pass · Ihr Ticket', 'Ihre Adresse · Ihre Unterlagen']
          ]
        }
      ]
    },
    ...existingPoss
  ];

  /* ── Complete V1_GUIDE reference tables for the 7 B1–B2 topics ─────────── */
  Object.assign(window.DL_GRAMMATIK_V1_GUIDE, {
    'b1-lueckentext-mix': [
      {
        title: '3-Schritte-Check im Lückentext',
        points: [
          'Lies immer zuerst den ganzen Satz bis zum Punkt — das Verb am Satzende oder die Präposition entscheidet oft über die richtige Lösung.',
          'Prüfe nacheinander: (1) Satztyp & Verbposition, (2) Kasus/Präposition/Endung, (3) logischer Zusammenhang zum Satz davor.'
        ],
        tables: [
          {
            headers: ['Prüfschritt', 'Leitfrage', 'Typische Signale', 'Beispiel'],
            rows: [
              ['1. Struktur & Verb', 'Hauptsatz (Pos. 2) oder Nebensatz (Verb am Ende)?', 'weil, dass, obwohl, wenn, ob', 'Ich komme später, weil ich noch arbeiten muss.'],
              ['2. Rektion & Kasus', 'Welchen Kasus verlangt das Verb oder die Präposition?', 'auf + Akk./Dat., mit + Dat., für + Akk.', 'Ich freue mich sehr auf deine Feier.'],
              ['3. Zeit & Modus', 'Realität, Vergangenheit oder irrealer Wunsch?', 'wenn … hätte/wäre/müsste → würde', 'Wenn ich Zeit hätte, würde ich dir helfen.'],
              ['4. Artikel & Endung', 'Genus + Kasus + Artikeltyp (der / ein / ∅)?', 'mask. Akk. -en · Dativ -em/-er/-en', 'Wir brauchen einen neuen Tisch.']
            ]
          }
        ]
      },
      {
        title: 'Häufige B1-Signale im Kontext',
        points: [
          'Achte auf Doppelgänger: „weil“ (Nebensatz, Verb am Ende) ≠ „denn“ (Pos. 0, Verb auf Pos. 2) ≠ „deshalb“ (Pos. 1, Inversion).',
          'Bei Verben mit Präposition entscheidet oft die Bedeutung über den Kasus: „sich freuen auf“ (Zukunft) vs. „sich freuen über“ (Gegenwart/Vergangenheit).'
        ],
        tables: [
          {
            headers: ['Kontrast', 'Verwendung', 'Beispiel'],
            rows: [
              ['sich freuen auf vs. über', 'auf = Zukunft · über = jetzt / schon passiert', 'Ich freue mich auf den Urlaub. · Ich freue mich über das Geschenk.'],
              ['als vs. wenn', 'als = 1× Vergangenheit · wenn = Gegenwart / wiederholt', 'Als ich in Wien war, regnete es. · Immer wenn es regnet, nehme ich den Bus.'],
              ['weil vs. deshalb', 'weil = Grund (NS) · deshalb = Folge (HS, Inversion)', 'Er bleibt zu Hause, weil er krank ist. · Er ist krank, deshalb bleibt er zu Hause.'],
              ['obwohl vs. trotzdem', 'obwohl = Gegengrund (NS) · trotzdem = HS (Inversion)', 'Obwohl es kalt ist, joggt sie. · Es ist kalt, trotzdem joggt sie.']
            ]
          }
        ]
      }
    ],

    'b2-verben-valenz': [
      {
        title: 'Wichtige B2-Verben + Präposition',
        points: [
          'Auf B2-Niveau gehört zu jedem Verb nicht nur die Bedeutung, sondern die feste Präposition samt Kasus (Rektion).',
          'Lerne neue Verben immer als kompletten Baustein: „verfügen über + Akk.“, „zweifeln an + Dat.“, „hinweisen auf + Akk.“.'
        ],
        tables: [
          {
            headers: ['Verb + Präposition', 'Kasus', 'Beispielsatz'],
            rows: [
              ['verfügen über', 'Akkusativ', 'Das Institut verfügt über moderne Labore.'],
              ['hinweisen auf', 'Akkusativ', 'Die Leiterin wies auf den verbindlichen Termin hin.'],
              ['verzichten auf', 'Akkusativ', 'Viele Pendler verzichten bewusst auf das Auto.'],
              ['sich beziehen auf', 'Akkusativ', 'Mein Schreiben bezieht sich auf Ihre Anzeige.'],
              ['zweifeln an', 'Dativ', 'Einige Mitglieder zweifeln an dem Sinn der Regel.'],
              ['abhängen von', 'Dativ', 'Der Erfolg hängt von einer guten Planung ab.'],
              ['beitragen zu', 'Dativ', 'Jeder kann zum Klimaschutz beitragen.'],
              ['sich auseinandersetzen mit', 'Dativ', 'Der Artikel setzt sich kritisch mit dem Thema auseinander.']
            ]
          }
        ]
      },
      {
        title: 'da(r)- als Korrelat vor Nebensatz',
        points: [
          'Folgt nach einem Verb mit Präposition ein dass-Satz, ob-Satz oder Infinitiv mit zu, steht im Hauptsatz ein Pronominaladverb (da + Präposition, bei Vokal dar + Präposition).',
          'Bei Personen benutzt man niemals da(r)-, sondern Präposition + Pronomen („auf ihn“, „mit ihr“).'
        ],
        tables: [
          {
            headers: ['Verb + Präposition', 'Korrelat', 'Beispiel mit Nebensatz / Infinitiv'],
            rows: [
              ['hinweisen auf', 'darauf', 'Er wies ausdrücklich darauf hin, dass die Frist morgen endet.'],
              ['sich verlassen auf', 'darauf', 'Sie können sich darauf verlassen, dass wir pünktlich liefern.'],
              ['zweifeln an', 'daran', 'Ich zweifle daran, ob dieser Vorschlag realistisch ist.'],
              ['sorgen für', 'dafür', 'Das Team sorgt dafür, alle Unterlagen rechtzeitig vorzubereiten.'],
              ['sich gewöhnen an', 'daran', 'Man gewöhnt sich schnell daran, früh aufzustehen.']
            ]
          }
        ]
      }
    ],

    'b2-verbpraefixe': [
      {
        title: 'Trennbar vs. untrennbar',
        points: [
          'Trennbare Präfixe sind immer betont (AUFmachen, ANkommen). Im Partizip II steht „-ge-“ dazwischen (aufgemacht), bei „zu“ ebenso (aufzumachen).',
          'Untrennbare Präfixe (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) sind immer unbetont. Sie bilden das Partizip II OHNE „ge-“ (verstanden, bezahlt).'
        ],
        tables: [
          {
            headers: ['Typ', 'Präfixe', 'Betonung', 'Partizip II / zu-Infinitiv'],
            rows: [
              ['Immer trennbar', 'ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-', 'Präfix betont (ANrufen)', 'angerufen · anzurufen'],
              ['Immer untrennbar', 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-', 'Stamm betont (verSTEHen)', 'verstanden · zu verstehen'],
              ['Doppelt (B2!)', 'durch-, über-, um-, unter-, wider-, wieder-', 'je nach Bedeutung!', 'umgefahren vs. umfahren']
            ]
          }
        ]
      },
      {
        title: 'Doppelte Präfixe (B2-Kontrast)',
        points: [
          'Faustregel für B2: Trennbare Formen (Präfix betont) haben meist eine konkrete, wörtliche Bedeutung. Untrennbare Formen (Stamm betont) sind oft abstrakt oder übertragen.'
        ],
        tables: [
          {
            headers: ['Verb', 'Trennbar (Präfix betont · konkret)', 'Untrennbar (Stamm betont · übertragen)'],
            rows: [
              ['umfahren', 'Er hat das Schild umgefahren. (gegen etwas fahren)', 'Der Lkw hat die Baustelle umfahren. (drum herum fahren)'],
              ['übersetzen', 'Die Fähre setzt die Gäste über. (ans andere Ufer)', 'Sie hat den Bericht ins Englische übersetzt. (Sprache)'],
              ['wiederholen', 'Er holt den Ball wieder. (zurückholen)', 'Der Dozent hat den Satz langsam wiederholt. (nochmals sagen)'],
              ['durchschauen', 'Er schaut durch das Fenster durch. (hindurchsehen)', 'Sie hat den Trick sofort durchschaut. (erkennen)'],
              ['unterstellen', 'Wir stellen die Räder unter. (unter ein Dach)', 'Man hat ihm falsche Motive unterstellt. (vorwerfen)']
            ]
          }
        ]
      }
    ],

    'b2-nomen-verb-b2': [
      {
        title: 'Aktivische Nomen-Verb-Verbindungen',
        points: [
          'Nomen-Verb-Verbindungen (Funktionsverbgefüge) bestehen aus einem festen Nomen (oft mit Präposition) und einem bedeutungsarmen Verb. Sie prägen gehobene B2/C1-Texte.',
          'Lerne Artikel, Präposition und Verb immer als feste Einheit — das Verb darf nicht beliebig ausgetauscht werden.'
        ],
        tables: [
          {
            headers: ['Nomen-Verb-Verbindung', 'Bedeutung', 'Beispiel'],
            rows: [
              ['Kritik üben an + Dat.', 'kritisieren', 'Verbände üben scharfe Kritik an den Kürzungen.'],
              ['Maßnahmen ergreifen', 'handeln / etwas tun', 'Die Leitung muss dringend Maßnahmen ergreifen.'],
              ['in Kauf nehmen', 'Nachteile akzeptieren', 'Für den Job nimmt er einen langen Arbeitsweg in Kauf.'],
              ['zur Verfügung stellen', 'anbieten / bereitstellen', 'Die Firma stellt allen Mitarbeitenden Laptops zur Verfügung.'],
              ['in Betracht ziehen', 'überlegen / erwägen', 'Wir sollten auch alternative Lösungen in Betracht ziehen.'],
              ['Rücksicht nehmen auf + Akk.', 'respektieren / achten auf', 'Bitte nehmen Sie Rücksicht auf die Nachbarn.'],
              ['eine Entscheidung treffen', 'entscheiden', 'Der Vorstand hat gestern eine klare Entscheidung getroffen.']
            ]
          }
        ]
      },
      {
        title: 'Passivische NVV (ohne werden)',
        points: [
          'Viele Nomen-Verb-Verbindungen ersetzen das Passiv stilvoll, ohne „werden“ zu benutzen (z. B. „zur Verfügung stehen“ = „bereitgestellt werden“).'
        ],
        tables: [
          {
            headers: ['Nomen-Verb-Verbindung', 'Passiv-Entsprechung', 'Beispiel'],
            rows: [
              ['zur Verfügung stehen', 'bereitgestellt sein', 'Für Rückfragen stehen wir Ihnen gern zur Verfügung.'],
              ['infrage kommen (für)', 'geeignet sein / gewählt werden können', 'Für die Stelle kommen nur erfahrene Bewerber infrage.'],
              ['zur Diskussion stehen', 'diskutiert werden', 'Die Reform steht nächste Woche wieder zur Diskussion.'],
              ['in Kraft treten', 'gültig werden', 'Das neue Gesetz tritt am 1. Januar in Kraft.'],
              ['Anerkennung finden', 'anerkannt werden', 'Ihr Engagement fand im ganzen Team große Anerkennung.'],
              ['unter Druck stehen', 'unter Druck gesetzt werden', 'Vor der Abgabe steht das Projektteam stark unter Druck.']
            ]
          }
        ]
      }
    ],

    'b2-redemittel-b2': [
      {
        title: 'Abwägen & Argumentieren',
        points: [
          'In B2-Aufsätzen und Diskussionen zählt nicht nur der Inhalt, sondern die korrekte grammatische Fortsetzung nach dem Redemittel (dass-Satz vs. Hauptsatz mit Inversion!).'
        ],
        tables: [
          {
            headers: ['Funktion', 'Redemittel', 'Satzbau & Beispiel'],
            rows: [
              ['Pro-Argument', 'Für diese Maßnahme spricht vor allem, dass …', 'Nebensatz (Verb am Ende): …, dass sie schnell umsetzbar ist.'],
              ['Abwägen', 'Einerseits …, andererseits …', 'Hauptsatz (Inversion!): Einerseits spart es Zeit, andererseits steigen die Kosten.'],
              ['Ergänzen', 'Hinzu kommt, dass … / Darüber hinaus …', 'Hinzu kommt, dass kleine Betriebe Unterstützung brauchen.'],
              ['Wichtiger Aspekt', 'Man darf nicht außer Acht lassen, dass …', 'Man darf nicht außer Acht lassen, dass viele Faktoren mitspielen.']
            ]
          }
        ]
      },
      {
        title: 'Höflich einwenden & Fazit ziehen',
        points: [
          'Widersprich auf B2-Niveau zuerst anerkennend („Ich verstehe Ihren Punkt, …“) und leite dann sachlich den Einwand ein („jedoch / allerdings / dem möchte ich entgegenhalten, dass …“).'
        ],
        tables: [
          {
            headers: ['Funktion', 'Redemittel', 'Beispiel'],
            rows: [
              ['Höflicher Einwand', 'Das stimmt zwar, allerdings …', 'Das stimmt zwar, allerdings fehlen bisher verlässliche Daten.'],
              ['Gegenargument', 'Dem möchte ich entgegenhalten, dass …', 'Dem möchte ich entgegenhalten, dass die Umsetzung zu teuer ist.'],
              ['Zusammenfassen', 'Zusammenfassend lässt sich sagen, dass …', 'Zusammenfassend lässt sich sagen, dass beide Seiten Kompromisse brauchen.'],
              ['Schlussfolgerung', 'Daraus folgt, dass … / Folglich …', 'Folglich sollten wir das Pilotprojekt zunächst regional testen.']
            ]
          }
        ]
      }
    ],

    'b2-redewendungen-b2': [
      {
        title: 'Häufige B2-Redewendungen',
        points: [
          'Redewendungen haben eine feste bildhafte Gesamtbedeutung — man kann sie nicht Wort für Wort übersetzen.',
          'Die grammatische Form (Artikel, Kasus, Präposition) ist fest: „auf der Hand liegen“ (nicht: „in der Hand“), „ins Gewicht fallen“ (nicht: „auf das Gewicht“).'
        ],
        tables: [
          {
            headers: ['Redewendung', 'Bedeutung', 'Beispiel'],
            rows: [
              ['etwas unter vier Augen besprechen', 'privat / vertraulich zu zweit reden', 'Können wir das Problem kurz unter vier Augen besprechen?'],
              ['auf der Hand liegen', 'völlig klar / offensichtlich sein', 'Die Lösung liegt doch auf der Hand!'],
              ['nicht ins Gewicht fallen', 'unwichtig sein / kaum eine Rolle spielen', 'Fünf Minuten Verspätung fallen hier nicht ins Gewicht.'],
              ['auf dem Laufenden bleiben', 'aktuell informiert bleiben', 'Durch Fachartikel bleibe ich immer auf dem Laufenden.'],
              ['etwas auf die lange Bank schieben', 'etwas immer wieder aufschieben', 'Schieb die Steuererklärung nicht auf die lange Bank!'],
              ['den Nagel auf den Kopf treffen', 'genau das Richtige sagen / treffen', 'Mit diesem Kommentar hast du den Nagel auf den Kopf getroffen.'],
              ['über den Tellerrand schauen', 'offen für Neues / andere Perspektiven sein', 'Im Studium lernt man, über den Tellerrand zu schauen.']
            ]
          }
        ]
      },
      {
        title: 'Register & Verwendung (B2)',
        points: [
          'Neutrale Redewendungen (z. B. „auf der Hand liegen“, „ins Gewicht fallen“, „auf dem Laufenden bleiben“) passen sowohl in Gespräche als auch in sachliche B2-Texte.',
          'Stark umgangssprachliche Idiome gehören in den Alltag oder persönliche Nachrichten — in formellen Beschwerden oder Berichten lieber neutrale Nomen-Verb-Verbindungen wählen.'
        ],
        tables: [
          {
            headers: ['Register', 'Alltag / Gespräch', 'Sachlich / Formell (B2-Schreiben)'],
            rows: [
              ['Offensichtlich sein', 'Das liegt doch auf der Hand.', 'Es ist offensichtlich, dass …'],
              ['Aufschieben', 'etwas auf die lange Bank schieben', 'eine Entscheidung hinauszögern'],
              ['Unwichtig sein', 'Das fällt nicht ins Gewicht.', 'Dieser Aspekt ist von geringer Bedeutung.']
            ]
          }
        ]
      }
    ],

    'b2-pruefung-mix': [
      {
        title: 'Sprachbausteine: Prüfungs-Check',
        points: [
          'In B2-Prüfungen (Goethe / telc Sprachbausteine) prüft jede Lücke genau einen grammatischen Mechanismus. Arbeite systematisch statt nach Gefühl!'
        ],
        tables: [
          {
            headers: ['Prüfpunkt', 'Worauf achten?', 'Typisches B2-Beispiel'],
            rows: [
              ['1. Relativpronomen', 'Bezugswort (Genus/Numerus) + Kasus im Relativsatz (auch Genitiv!)', 'Die Firma, deren Produkte gefragt sind, sitzt in Graz.'],
              ['2. Präposition vs. Bindewort', 'Steht danach ein Nomen (Präp.) oder ein Verb am Ende (Nebensatz)?', 'Trotz der schwierigen Lage … vs. Obwohl die Lage schwierig ist …'],
              ['3. Indirekte Rede', 'Nach „betonte / erklärte / teilte mit“ oft Konjunktiv I (ohne dass)', 'Die Leiterin betonte, man müsse die Regeln beachten.'],
              ['4. Zweiteilige Bindewörter', 'Beide Teile müssen exakt zusammenpassen!', 'weder … noch, sowohl … als auch, je … desto, zwar … aber']
            ]
          }
        ]
      },
      {
        title: 'Top B2-Stolperfallen',
        points: [
          'Verwechsle niemals „dessen“ (mask./neutr. Sg.) mit „deren“ (fem. Sg. und Plural)!',
          'Bei „je … desto“ steht im „je“-Satz das Verb am Ende, im „desto“-Satz steht der Komparativ direkt nach „desto“ und danach sofort das konjugierte Verb!'
        ],
        tables: [
          {
            headers: ['Häufige Falle', 'Korrekte B2-Form', 'Merksatz'],
            rows: [
              ['Die Firma, dessen Produkte …', 'Die Firma, deren Produkte …', 'die Firma (feminin!) → Genitiv „deren“'],
              ['Obwohl der schwierigen Lage …', 'Trotz der schwierigen Lage …', 'Nomen ohne Verb = Präposition (trotz + Gen.), kein Nebensatzwort!'],
              ['Je mehr man übt, desto man lernt.', 'Je mehr man übt, desto schneller lernt man.', 'desto + Komparativ + Verb (Pos. 2) + Subjekt!'],
              ['Er sagte, er hat keine Zeit.', 'Er sagte, er habe keine Zeit.', 'Indirekte Rede in formellen B2-Texten → Konjunktiv I']
            ]
          }
        ]
      }
    ]
  });
})();
