/* ==========================================================================
   Deutsch Studio v2 — Grammatik Trainer Data (A1–C1)
   4-Stage Anti-Rote Model per Topic:
     1. Verstehen (interactive visual contrast + common trap)
     2. Nach Regel (targeted rule-mechanism checks)
     3. Echte Praxis (real-life situations requiring meaning + logic + form)
     4. Schnelltest (unassisted quick check graded all at once)
   ========================================================================== */
window.DL_GRAMMATIK = [
  /* ═══════════════════════════════════════════════════════════════════════
     A1–A2 (6 Kernmodule)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'a1-nom-akk',
    level: 'A1',
    group: 'Nomen & Artikel',
    title: 'Nominativ & Akkusativ',
    sub: 'Subjekt (Wer?) vs. Objekt (Wen/Was?) · der → den',
    verstehen: {
      legend: 'Dunkelblau = Kasus-Signal',
      modes: [
        {
          label: 'Nominativ (Subjekt)',
          slots: [
            { t: 'Der Mann', role: 'mark' },
            { t: 'ist', role: 'verb' },
            { t: 'mein Lehrer.', role: 'mark' }
          ],
          rule: 'Subjekt (Wer handelt?) und Nomen nach „sein / werden / heißen“ stehen immer im Nominativ.'
        },
        {
          label: 'Akkusativ (Objekt)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'suche', role: 'verb' },
            { t: 'den Mann', role: 'mark' },
            { t: 'und', role: '' },
            { t: 'einen Schlüssel.', role: 'mark' }
          ],
          rule: 'Nur Maskulin ändert sich im Akkusativ: der → den, ein → einen, kein → keinen, mein → meinen.'
        }
      ],
      trap: 'Häufige Falle: Nach „sein“ steht NIEMALS Akkusativ! Richtig: „Das ist ein großer Tisch.“ (Nicht: einen großen Tisch).'
    },
    regel: [
      {
        prompt: 'Ich brauche ___ neuen Rucksack für die Schule.',
        options: ['ein', 'einen', 'einem'],
        answer: 1,
        explain: '„brauchen“ verlangt Akkusativ; „der Rucksack“ ist maskulin → „einen“.'
      },
      {
        prompt: 'Das ist ___ sehr guter Arzt.',
        options: ['ein', 'einen', 'den'],
        answer: 0,
        explain: 'Nach „sein“ (ist) steht immer der Nominativ → „ein“.'
      },
      {
        prompt: 'Sie hat ___ Zeit und trinkt nur ___ Kaffee.',
        options: ['keinen / ein', 'keine / einen', 'keine / ein'],
        answer: 1,
        explain: '„die Zeit“ (fem.) → „keine“; „der Kaffee“ (mask., Akk.) → „einen“.'
      }
    ],
    praxis: [
      {
        who: 'Im Möbelgeschäft',
        context: 'Du zeigst auf einen Stuhl (der Stuhl) und sprichst mit der Verkäuferin.',
        prompt: 'Welcher Satz ist in dieser Situation grammatisch UND inhaltlich richtig?',
        options: [
          'Entschuldigung, wie viel kostet den Stuhl?',
          'Entschuldigung, ich möchte diesen Stuhl kaufen.',
          'Entschuldigung, das ist einen schönen Stuhl.'
        ],
        answer: 1,
        explain: 'In Satz 1 ist „der Stuhl“ Subjekt von „kosten“ (Nominativ!). Satz 3 nutzt fälschlich Akkusativ nach „sein“. Nur Satz 2 stimmt.'
      },
      {
        who: 'Wer ruft wen an?',
        context: 'Lukas hat ein Problem und nimmt sein Handy. Er wählt die Nummer von seinem Vater.',
        prompt: 'Welcher Satz beschreibt wirklich, was passiert?',
        options: [
          'Den Vater ruft Lukas an.',
          'Der Vater ruft Lukas an.',
          'Lukas ruft der Vater an.'
        ],
        answer: 0,
        explain: 'Achtung auf den Artikel! „Den Vater“ = Akkusativ (Objekt), „Lukas“ = Nominativ (Subjekt). Trotz der Wortstellung ruft also Lukas den Vater an!'
      }
    ],
    test: [
      {
        prompt: '1. Hast du ___ neuen Film schon gesehen?',
        options: ['der', 'den', 'dem'],
        answer: 1
      },
      {
        prompt: '2. Mein Bruder wird bald ___ guter Ingenieur.',
        options: ['ein', 'einen', 'den'],
        answer: 0
      },
      {
        prompt: '3. Wir suchen ___ ruhige Wohnung und ___ Balkon.',
        options: ['eine / ein', 'einen / einen', 'eine / einen'],
        answer: 2
      }
    ]
  },

  {
    id: 'a1-negation',
    level: 'A1',
    group: 'Nomen & Artikel',
    title: 'Negation: nicht vs. kein',
    sub: 'Nomen ohne Artikel verneinen vs. Verben & Adjektive',
    verstehen: {
      legend: 'Dunkelblau = Negation',
      modes: [
        {
          label: 'kein- (Nomen)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'habe', role: 'verb' },
            { t: 'kein', role: 'mark' },
            { t: 'Auto und', role: '' },
            { t: 'keine', role: 'mark' },
            { t: 'Zeit.', role: '' }
          ],
          rule: '„kein-“ verneint Nomen mit unbestimmtem Artikel (ein/eine) oder ohne Artikel (z. B. Zeit, Geld, Hunger).'
        },
        {
          label: 'nicht (Rest)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'kaufe', role: 'verb' },
            { t: 'das Auto', role: '' },
            { t: 'nicht.', role: 'mark' }
          ],
          rule: '„nicht“ verneint Verben, Adjektive, Ortsangaben sowie Nomen mit bestimmtem Artikel (das Auto) oder Possessiv (mein Buch).'
        }
      ],
      trap: 'Häufige Falle: Sobald vor dem Nomen „der/die/das“ oder „mein/dein“ steht, darf man NICHT „kein“ benutzen: „Das ist nicht mein Schlüssel.“'
    },
    regel: [
      {
        prompt: 'Trinkst du gern Milch? – Nein, ich trinke ___ Milch.',
        options: ['nicht', 'keine', 'kein'],
        answer: 1,
        explain: '„die Milch“ steht ohne Artikel → Negation mit „keine“.'
      },
      {
        prompt: 'Kommst du morgen zur Party? – Nein, ich komme morgen ___ .',
        options: ['kein', 'keine', 'nicht'],
        answer: 2,
        explain: 'Hier wird das Verb „kommen“ verneint → „nicht“.'
      },
      {
        prompt: 'Ist das dein Mantel? – Nein, das ist ___ mein Mantel.',
        options: ['kein', 'nicht', 'keinen'],
        answer: 1,
        explain: 'Vor Possessivartikel („mein“) steht immer „nicht“, niemals „kein“.'
      }
    ],
    praxis: [
      {
        who: 'Im Restaurant',
        context: 'Der Kellner fragt: „Möchten Sie noch ein Dessert?“ Du bist schon satt.',
        prompt: 'Welche Antwort klingt natürlich und grammatisch korrekt?',
        options: [
          'Nein danke, ich möchte nicht Dessert.',
          'Nein danke, ich habe keinen Hunger mehr.',
          'Nein danke, ich bin kein hungrig mehr.'
        ],
        answer: 1,
        explain: '„Hunger“ ist ein Nomen ohne Artikel → „keinen Hunger“. „hungrig“ ist ein Adjektiv (bräuchte „nicht hungrig“).'
      },
      {
        who: 'Bedeutungsunterschied erkennen',
        context: 'Mia wohnt in Hamburg, aber sie fährt heute nach München, nicht nach Berlin.',
        prompt: 'Welcher Satz drückt genau diesen Kontrast (München statt Berlin) aus?',
        options: [
          'Mia fährt heute nicht nach Berlin, sondern nach München.',
          'Mia fährt heute nach Berlin nicht.',
          'Mia fährt heute kein Berlin.'
        ],
        answer: 0,
        explain: '„nicht“ steht direkt vor dem Teil, der kontrastiert wird: „nicht nach Berlin, sondern nach München“.'
      }
    ],
    test: [
      {
        prompt: '1. Heute ist das Wetter ___ schön.',
        options: ['kein', 'nicht', 'keine'],
        answer: 1
      },
      {
        prompt: '2. Tut mir leid, ich habe leider ___ Kleingeld dabei.',
        options: ['nicht', 'keinen', 'kein'],
        answer: 2
      },
      {
        prompt: '3. Er kennt ___ Frau Weber, sondern nur Herrn Weber.',
        options: ['keine', 'nicht', 'kein'],
        answer: 1
      }
    ]
  },

  {
    id: 'a1-satzstruktur',
    level: 'A1',
    group: 'Satzbau',
    title: 'Verb auf Position 2 & Satzklammer',
    sub: 'Inversion · Trennbare Verben · Modalverben',
    verstehen: {
      legend: 'Dunkelblau = Verb-Klammer',
      modes: [
        {
          label: 'Normal (Subjekt Pos. 1)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'kaufe', role: 'verb' },
            { t: 'am Samstag im Supermarkt', role: '' },
            { t: 'ein.', role: 'mark' }
          ],
          rule: 'Im Aussagesatz steht das konjugierte Verb IMMER auf Position 2 — die Vorsilbe („ein“) schließt die Klammer am Ende.'
        },
        {
          label: 'Zeit vorn (Inversion)',
          slots: [
            { t: 'Am Samstag', role: '' },
            { t: 'kaufe', role: 'verb' },
            { t: 'ich', role: '' },
            { t: 'im Supermarkt', role: '' },
            { t: 'ein.', role: 'mark' }
          ],
          rule: 'Rückt die Zeitangabe auf Position 1, bleibt das Verb auf Position 2 — das Subjekt („ich“) rutscht dahinter!'
        }
      ],
      trap: 'Häufige Falle: „Am Samstag ich kaufe ein.“ → FALSCH! Position 1 darf nur EIN Satzglied haben, dann kommt sofort das Verb.'
    },
    regel: [
      {
        prompt: 'Morgen ___ ich meine Großeltern in Köln.',
        options: ['besuche', 'ich besuche', 'besuchen'],
        answer: 0,
        explain: '„Morgen“ besetzt Position 1 → Verb „besuche“ muss sofort auf Position 2.'
      },
      {
        prompt: 'Der Zug ___ um 8:15 Uhr in Frankfurt ___ .',
        options: ['kommt / an', 'ankommt / —', 'an / kommt'],
        answer: 0,
        explain: '„ankommen“ ist trennbar: konjugiertes Verb auf Pos. 2, Präfix „an“ ganz am Ende.'
      },
      {
        prompt: 'Heute Abend ___ wir zusammen kochen.',
        options: ['können', 'wir können', 'kochen können'],
        answer: 0,
        explain: 'Modalverb „können“ auf Pos. 2, Infinitiv „kochen“ am Satzende.'
      }
    ],
    praxis: [
      {
        who: 'Tagesablauf erzählen',
        context: 'Du erzählst im Kurs, was du nach dem Frühstück machst.',
        prompt: 'Welcher Satz klingt korrekt und natürlich?',
        options: [
          'Nach dem Frühstück ich fahre mit dem Bus zur Arbeit.',
          'Nach dem Frühstück fahre ich mit dem Bus zur Arbeit.',
          'Nach dem Frühstück mit dem Bus fahre ich zur Arbeit.'
        ],
        answer: 1,
        explain: '„Nach dem Frühstück“ ist komplett Position 1 → direkt danach muss das Verb „fahre“ auf Position 2 stehen.'
      },
      {
        who: 'Am Telefon',
        context: 'Dein Freund ruft an, aber du bist gerade im Meeting und rufst ihn um 17 Uhr zurück.',
        prompt: 'Welche Antwort nutzt die Satzklammer richtig?',
        options: [
          'Ich rufe zurück dich um 17 Uhr.',
          'Ich zurückrufe dich um 17 Uhr.',
          'Um 17 Uhr rufe ich dich zurück.'
        ],
        answer: 2,
        explain: 'Bei „zurückrufen“ steht „rufe“ auf Position 2 und „zurück“ ganz am Satzende.'
      }
    ],
    test: [
      {
        prompt: '1. Am Wochenende ___ wir gern lange ___ .',
        options: ['schlafen / aus', 'ausschlafen / —', 'aus / schlafen'],
        answer: 0
      },
      {
        prompt: '2. Welcher Satz hat die richtige Wortstellung?',
        options: [
          'Im Sommer wir reisen oft nach Italien.',
          'Im Sommer reisen wir oft nach Italien.',
          'Reisen im Sommer wir oft nach Italien.'
        ],
        answer: 1
      },
      {
        prompt: '3. Nächste Woche ___ du bitte pünktlich kommen.',
        options: ['musst', 'du musst', 'müssen'],
        answer: 0
      }
    ]
  },

  {
    id: 'a2-perfekt',
    level: 'A2',
    group: 'Verben',
    title: 'Deutsche Zeitformen (Präsens · Perfekt · Präteritum · Futur)',
    sub: 'Alle Zeitformen mit interaktivem Zeitstrahl, Konjugation & 130 Übungen',
    verstehen: {
      legend: 'Dunkelblau = Hilfsverb + Partizip II',
      modes: [
        {
          label: 'mit haben (Standard)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'habe', role: 'verb' },
            { t: 'gestern eine E-Mail', role: '' },
            { t: 'geschrieben.', role: 'mark' }
          ],
          rule: 'Die meisten Verben (besonders alle mit Akkusativ-Objekt und alle reflexiven Verben) bilden Perfekt mit „haben“.'
        },
        {
          label: 'mit sein (Wechsel)',
          slots: [
            { t: 'Wir', role: '' },
            { t: 'sind', role: 'verb' },
            { t: 'nach München', role: '' },
            { t: 'gefahren.', role: 'mark' }
          ],
          rule: '„sein“ steht bei Ortswechsel (gehen, fahren, fliegen), Zustandswechsel (aufwachen, einschlafen) sowie bei „sein, bleiben, werden, passieren“.'
        }
      ],
      trap: 'Häufige Falle: „bleiben“ hat KEINE Bewegung, braucht aber trotzdem IMMER „sein“: „Ich bin zu Hause geblieben.“'
    },
    regel: [
      {
        prompt: 'Am Sonntag ___ wir den ganzen Tag zu Hause geblieben.',
        options: ['haben', 'sind', 'waren'],
        answer: 1,
        explain: '„bleiben“ bildet das Perfekt immer mit „sein“ → „sind geblieben“.'
      },
      {
        prompt: 'Gestern Abend ___ ich um 22 Uhr sofort eingeschlafen.',
        options: ['habe', 'bin', 'hatte'],
        answer: 1,
        explain: '„einschlafen“ ist ein Zustandswechsel (wach → schlafend) → Perfekt mit „sein“.'
      },
      {
        prompt: 'Er ___ sich gestern ein neues Fahrrad gekauft.',
        options: ['ist', 'hat', 'wird'],
        answer: 1,
        explain: 'Reflexive Verben („sich kaufen“) und Verben mit Akkusativ-Objekt stehen immer mit „haben“.'
      }
    ],
    praxis: [
      {
        who: 'Vergleich: fahren mit und ohne Objekt',
        context: 'Satz A: Jana fährt mit dem Zug nach Wien. Satz B: Jana fährt ihr Auto selbst in die Werkstatt.',
        prompt: 'Welche Perfekt-Kombination stimmt für BEIDE Situationen?',
        options: [
          'A: Jana ist nach Wien gefahren. / B: Jana hat ihr Auto in die Werkstatt gefahren.',
          'A: Jana hat nach Wien gefahren. / B: Jana ist ihr Auto in die Werkstatt gefahren.',
          'Beide Sätze brauchen immer „ist gefahren“.'
        ],
        answer: 0,
        explain: 'Sobald ein Verb wie „fahren“ ein Akkusativ-Objekt bekommt („ihr Auto“), wechselt das Hilfsverb zu „haben“!'
      },
      {
        who: 'Montagmorgen im Büro',
        context: 'Kollege fragt: „Wie war dein Wochenende?“ Du warst krank und lagst im Bett.',
        prompt: 'Welche Antwort ist grammatisch richtig?',
        options: [
          'Nicht so gut, ich habe krank gewesen und habe im Bett geblieben.',
          'Nicht so gut, ich bin krank gewesen und bin im Bett geblieben.',
          'Nicht so gut, ich bin viel geschlafen.'
        ],
        answer: 1,
        explain: '„sein“ und „bleiben“ stehen mit „sein“. „schlafen“ ist kein Zustandswechsel (im Gegensatz zu „einschlafen“) → „habe geschlafen“.'
      }
    ],
    test: [
      {
        prompt: '1. Was ___ gestern Abend passiert?',
        options: ['hat', 'ist', 'wird'],
        answer: 1
      },
      {
        prompt: '2. Ich ___ heute sehr gut geschlafen und ___ um 7 Uhr aufgewacht.',
        options: ['bin / habe', 'habe / bin', 'bin / bin'],
        answer: 1
      },
      {
        prompt: '3. Wir ___ uns lange über den Urlaub unterhalten.',
        options: ['sind', 'haben', 'waren'],
        answer: 1
      }
    ]
  },

  {
    id: 'a2-wechselpraep',
    level: 'A2',
    group: 'Präpositionen',
    title: 'Wechselpräpositionen (Wo? / Wohin?)',
    sub: 'in, an, auf, unter, über, vor, hinter, neben, zwischen',
    verstehen: {
      legend: 'Dunkelblau = Kasus + Verb',
      modes: [
        {
          label: 'Wo? → Dativ (Position)',
          slots: [
            { t: 'Das Buch', role: '' },
            { t: 'liegt', role: 'verb' },
            { t: 'auf dem Tisch.', role: 'mark' }
          ],
          rule: 'Kein Ortswechsel (Wo ist es schon?) → Dativ (der/das → dem, die → der, Plural → den + n).'
        },
        {
          label: 'Wohin? → Akkusativ (Richtung)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'lege', role: 'verb' },
            { t: 'das Buch', role: '' },
            { t: 'auf den Tisch.', role: 'mark' }
          ],
          rule: 'Bewegung an ein Ziel (Wohin bringe ich es?) → Akkusativ (der → den, das → das, die → die).'
        }
      ],
      trap: 'Häufige Falle: „gehen“ innerhalb eines Raums ist KEIN Zielwechsel! „Ich gehe im Park spazieren“ (Wo? Dativ) vs. „Ich gehe in den Park“ (Wohin? Akkusativ).'
    },
    regel: [
      {
        prompt: 'Wo hängt das Bild? – Es hängt an ___ Wand.',
        options: ['die', 'der', 'den'],
        answer: 1,
        explain: 'Frage „Wo?“ (Position) + „die Wand“ (fem.) → Dativ: „an der Wand“.'
      },
      {
        prompt: 'Wohin stellst du die Lampe? – Ich stelle sie neben ___ Sofa.',
        options: ['das', 'dem', 'den'],
        answer: 0,
        explain: 'Frage „Wohin?“ (Richtung) + „das Sofa“ (neutr.) → Akkusativ: „neben das Sofa“.'
      },
      {
        prompt: 'Die Kinder spielen schon seit einer Stunde ___ Garten.',
        options: ['in den', 'im', 'ins'],
        answer: 1,
        explain: 'Sie sind bereits dort (Wo?) → „in dem“ = „im Garten“.'
      }
    ],
    praxis: [
      {
        who: 'Beim Umzug',
        context: 'Der Tisch steht schon in der Küche. Jetzt bringst du die Kaffeemaschine dorthin.',
        prompt: 'Welcher Satz passt genau zu dieser Aktion?',
        options: [
          'Ich stelle die Kaffeemaschine auf dem Tisch.',
          'Ich stelle die Kaffeemaschine auf den Tisch.',
          'Ich stehe die Kaffeemaschine auf den Tisch.'
        ],
        answer: 1,
        explain: '„stellen“ ist eine aktive Richtung (Wohin? → Akkusativ „auf den Tisch“). „stehen“ hat kein Akkusativ-Objekt.'
      },
      {
        who: 'Wichtig für das Verständnis!',
        context: 'Satz 1: „Der Hund läuft in den Garten.“ vs. Satz 2: „Der Hund läuft im Garten.“',
        prompt: 'Worin liegt der reale Unterschied?',
        options: [
          'Kein Unterschied — beide bedeuten genau dasselbe.',
          'In Satz 1 ist der Hund draußen und rennt hinein; in Satz 2 ist er schon im Garten.',
          'In Satz 1 ist der Hund schon im Garten; in Satz 2 rennt er weg.'
        ],
        answer: 1,
        explain: 'Genau das ist der Kern der Wechselpräpositionen: Akkusativ = Grenze überschreiten (Wohin?), Dativ = sich innerhalb des Ortes befinden (Wo?).'
      }
    ],
    test: [
      {
        prompt: '1. Leg dein Handy bitte nicht auf ___ heißen Herd!',
        options: ['dem', 'den', 'der'],
        answer: 1
      },
      {
        prompt: '2. Die Katze schläft gemütlich unter ___ Stuhl.',
        options: ['den', 'dem', 'der'],
        answer: 1
      },
      {
        prompt: '3. Wir treffen uns direkt vor ___ Kino.',
        options: ['das', 'den', 'dem'],
        answer: 2
      }
    ]
  },

  {
    id: 'a1-zeitangaben',
    level: 'A1',
    group: 'Präpositionen',
    title: 'Zeitangaben: am · um · im',
    sub: 'Tage, Uhrzeiten, Monate & die Ausnahme „in der Nacht“',
    verstehen: {
      legend: 'Dunkelblau = Zeit-Präposition',
      modes: [
        {
          label: 'am (Tag / Datum)',
          slots: [
            { t: 'am', role: 'mark' },
            { t: 'Montag ·', role: '' },
            { t: 'am', role: 'mark' },
            { t: 'Morgen ·', role: '' },
            { t: 'am', role: 'mark' },
            { t: '14. Mai', role: '' }
          ],
          rule: '„am“ steht bei Wochentagen, Tageszeiten (außer Nacht!), Wochenenden und konkreten Daten.'
        },
        {
          label: 'um (Uhrzeit)',
          slots: [
            { t: 'um', role: 'mark' },
            { t: '8:30 Uhr ·', role: '' },
            { t: 'um', role: 'mark' },
            { t: 'Mitternacht', role: '' }
          ],
          rule: '„um“ steht immer bei exakten Uhrzeiten.'
        },
        {
          label: 'im (Monat / Jahreszeit)',
          slots: [
            { t: 'im', role: 'mark' },
            { t: 'Juli ·', role: '' },
            { t: 'im', role: 'mark' },
            { t: 'Sommer ·', role: '' },
            { t: 'in der', role: 'mark' },
            { t: 'Nacht', role: '' }
          ],
          rule: '„im“ steht bei Monaten und Jahreszeiten — und merke dir die Ausnahme „in der Nacht“!'
        }
      ],
      trap: 'Häufige Falle: Bei Jahreszahlen OHNE das Wort „Jahr“ braucht man KEINE Präposition! Richtig: „2024 war ich in Wien“ ODER „im Jahr 2024“ (nicht: im 2024).'
    },
    regel: [
      {
        prompt: 'Der Deutschkurs beginnt ___ Montag ___ 9:00 Uhr.',
        options: ['im / am', 'am / um', 'um / am'],
        answer: 1,
        explain: 'Wochentag → „am Montag“; Uhrzeit → „um 9:00 Uhr“.'
      },
      {
        prompt: '___ Winter fahren viele Familien in die Berge.',
        options: ['Am', 'Um', 'Im'],
        answer: 2,
        explain: 'Jahreszeiten stehen immer mit „im“.'
      },
      {
        prompt: '___ Nacht hat es stark geregnet.',
        options: ['Am', 'In der', 'Im'],
        answer: 1,
        explain: 'Die einzige Tageszeit-Ausnahme: „in der Nacht“ (aber: am Morgen, am Abend).'
      }
    ],
    praxis: [
      {
        who: 'Arztpraxis — Terminbestätigung',
        context: 'Termin: Dienstag, 03.11., 14:15 Uhr.',
        prompt: 'Welche Terminbestätigung enthält KEINEN Fehler?',
        options: [
          'Ihr Termin ist im Dienstag am 3. November um 14:15 Uhr.',
          'Ihr Termin ist am Dienstag, dem 3. November, um 14:15 Uhr.',
          'Ihr Termin ist um Dienstag, im 3. November, am 14:15 Uhr.'
        ],
        answer: 1,
        explain: 'Tag & Datum → „am“; Uhrzeit → „um“.'
      },
      {
        who: 'Uhrzeit im Alltag verstehen',
        context: 'Dein Zug fährt um „Viertel vor neun“ ab.',
        prompt: 'Welche digitale Uhrzeit steht auf der Anzeigetafel?',
        options: ['09:15 Uhr', '08:45 Uhr', '09:45 Uhr'],
        answer: 1,
        explain: '„Viertel vor neun“ = 15 Minuten VOR 9 Uhr = 08:45 Uhr (Viertel NACH neun wäre 09:15).'
      }
    ],
    test: [
      {
        prompt: '1. Mein Geburtstag ist ___ 12. Oktober.',
        options: ['im', 'am', 'um'],
        answer: 1
      },
      {
        prompt: '2. Welcher Satz ist richtig?',
        options: [
          'Ich bin im 2019 nach Deutschland gekommen.',
          'Ich bin 2019 nach Deutschland gekommen.',
          'Ich bin am 2019 nach Deutschland gekommen.'
        ],
        answer: 1
      },
      {
        prompt: '3. Wir fliegen ___ August und landen ___ der Nacht.',
        options: ['am / am', 'im / in', 'im / am'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     B1 (5 Kernmodule)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-weil-denn',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'weil & denn',
    sub: 'Grund angeben · Position 0 vs. Nebensatz',
    verstehen: {
      legend: 'Dunkelblau = konjugiertes Verb',
      modes: [
        {
          label: 'denn (Position 0)',
          slots: [
            { t: 'Ich bleibe zu Hause,', role: '' },
            { t: 'denn', role: 'conj' },
            { t: 'ich', role: '' },
            { t: 'bin', role: 'verb' },
            { t: 'krank.', role: '' }
          ],
          rule: 'Nach „denn“ folgt ein normaler Hauptsatz: Subjekt auf Pos. 1, Verb auf Pos. 2.'
        },
        {
          label: 'weil (Nebensatz)',
          slots: [
            { t: 'Ich bleibe zu Hause,', role: '' },
            { t: 'weil', role: 'conj' },
            { t: 'ich krank', role: '' },
            { t: 'bin.', role: 'verb' }
          ],
          rule: 'Nach „weil“ wandert das konjugierte Verb ganz ans Satzende.'
        }
      ],
      trap: 'Häufige Falle bei Modalverb/Perfekt: Das konjugierte Verb steht am allerletzten Platz: „… weil ich morgen arbeiten muss.“ / „… weil er es vergessen hat.“'
    },
    regel: [
      {
        prompt: 'Ich nehme den Bus, weil es heute stark ___ .',
        options: ['regnet', 'regnet es', 'es regnet'],
        answer: 0,
        explain: 'Nach „weil“ steht das Verb „regnet“ am Ende.'
      },
      {
        prompt: 'Wir gehen nicht ins Kino, denn wir ___ keine Zeit.',
        options: ['haben', 'keine Zeit haben', 'haben wir'],
        answer: 0,
        explain: '„denn“ ist Position 0 → Subjekt „wir“ (Pos. 1) + Verb „haben“ (Pos. 2).'
      },
      {
        prompt: 'Er lernt jeden Abend Deutsch, weil er in Berlin arbeiten ___ .',
        options: ['möchte', 'möchte arbeiten', 'will er'],
        answer: 0,
        explain: 'Bei Modalverben im Nebensatz: Infinitiv + konjugiertes Verb ganz am Ende („arbeiten möchte“).'
      }
    ],
    praxis: [
      {
        who: 'WhatsApp von Anna',
        context: '„Kommst du heute Abend mit zum Essen? Wir treffen uns um 19 Uhr.“',
        prompt: 'Du hast um 18:30 Uhr einen Arzttermin. Welche Antwort stimmt inhaltlich UND grammatisch?',
        options: [
          'Leider nicht, weil ich habe um 18:30 Uhr einen Arzttermin.',
          'Leider nicht, weil ich um 18:30 Uhr einen Arzttermin habe.',
          'Gern, denn ich um 18:30 Uhr einen Arzttermin habe.'
        ],
        answer: 1,
        explain: 'Inhaltlich musst du absagen — und nach „weil“ wandert „habe“ ans Ende.'
      },
      {
        who: 'Logik prüfen (nicht mechanisch raten!)',
        context: 'Tim hat seinen Schlüssel vergessen. Jetzt steht er vor der geschlossenen Wohnungstür.',
        prompt: 'Welcher Satz beschreibt Ursache und Folge wirklich richtig?',
        options: [
          'Tim hat seinen Schlüssel vergessen, denn er steht vor der Tür.',
          'Tim kann nicht in die Wohnung, weil er hat seinen Schlüssel vergessen.',
          'Tim kann nicht in die Wohnung, weil er seinen Schlüssel vergessen hat.'
        ],
        answer: 2,
        explain: 'Satz 1 ist grammatisch korrekt, aber logisch verkehrt herum! Satz 2 vergisst Verb-am-Ende. Nur Satz 3 stimmt in Logik und Grammatik.'
      }
    ],
    test: [
      {
        prompt: '1. Ich trinke abends keinen Kaffee, weil ich sonst schlecht ___ .',
        options: ['schlafe', 'schlafe ich', 'ich schlafe'],
        answer: 0
      },
      {
        prompt: '2. Sie kauft eine warme Jacke, denn ___ .',
        options: ['es bald kalt wird', 'es wird bald kalt', 'wird es bald kalt'],
        answer: 1
      },
      {
        prompt: '3. Welcher Satz ist fehlerfrei?',
        options: [
          'Ich lerne Deutsch, weil ich will in München studieren.',
          'Ich lerne Deutsch, denn ich in München studieren will.',
          'Ich lerne Deutsch, weil ich in München studieren will.'
        ],
        answer: 2
      }
    ]
  },

  {
    id: 'b1-obwohl-trotzdem',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'obwohl & trotzdem',
    sub: 'Gegengrund (Nebensatz) vs. Folge (Hauptsatz)',
    verstehen: {
      legend: 'Dunkelblau = Verb · Hellblau = Bindewort',
      modes: [
        {
          label: 'obwohl (Nebensatz)',
          slots: [
            { t: 'Obwohl', role: 'conj' },
            { t: 'es stark', role: '' },
            { t: 'regnet,', role: 'verb' },
            { t: 'gehen', role: 'verb' },
            { t: 'wir spazieren.', role: '' }
          ],
          rule: '„obwohl“ leitet den Gegengrund ein (Verb am Ende). Steht der Nebensatz vorn: Verb – Komma – Verb!'
        },
        {
          label: 'trotzdem (Hauptsatz)',
          slots: [
            { t: 'Es regnet stark.', role: '' },
            { t: 'Trotzdem', role: 'conj' },
            { t: 'gehen', role: 'verb' },
            { t: 'wir spazieren.', role: '' }
          ],
          rule: '„trotzdem“ leitet die überraschende Folge ein und besetzt Position 1 → direkt danach folgt das Verb!'
        }
      ],
      trap: 'Häufige Falle: „obwohl“ steht beim HINDERNIS, „trotzdem“ steht bei der FOLGE! Vertauscht man sie, wird der Satz unlogisch.'
    },
    regel: [
      {
        prompt: '___ er sehr müde war, hat er das Buch zu Ende gelesen.',
        options: ['Trotzdem', 'Obwohl', 'Weil'],
        answer: 1,
        explain: '„er sehr müde war“ hat das Verb am Ende und ist der Gegengrund → „Obwohl“.'
      },
      {
        prompt: 'Die Wohnung ist ziemlich teuer. ___ möchte ich sie mieten.',
        options: ['Obwohl', 'Trotzdem', 'Denn'],
        answer: 1,
        explain: 'Hauptsatz mit Verb direkt auf Pos. 2 („möchte“) + überraschende Entscheidung → „Trotzdem“.'
      },
      {
        prompt: 'Obwohl ich keinen Regenschirm dabei habe, ___ ich zu Fuß.',
        options: ['ich gehe', 'gehe', 'gehen'],
        answer: 1,
        explain: 'Regel „Verb – Komma – Verb“: Nach dem Nebensatz startet der Hauptsatz sofort mit dem Verb „gehe“.'
      }
    ],
    praxis: [
      {
        who: 'Logik-Check im Alltag',
        context: 'Fakt 1: Lena hat nur wenig geschlafen. Fakt 2: Sie hat die Prüfung mit 95 % bestanden.',
        prompt: 'Welcher Satz ist grammatisch UND logisch korrekt?',
        options: [
          'Obwohl Lena die Prüfung bestanden hat, hat sie wenig geschlafen.',
          'Lena hat wenig geschlafen, trotzdem sie hat die Prüfung bestanden.',
          'Lena hat wenig geschlafen. Trotzdem hat sie die Prüfung bestanden.'
        ],
        answer: 2,
        explain: 'Satz 1 vertauscht Grund und Folge. Satz 2 vergisst die Inversion nach „trotzdem“. Nur Satz 3 stimmt.'
      },
      {
        who: 'Meinung im B1-Forum',
        context: 'Du findest Online-Kurse praktisch, aber du vermisst manchmal den direkten Kontakt.',
        prompt: 'Welche Formulierung verbindet beide Gedanken fehlerfrei?',
        options: [
          'Obwohl Online-Kurse praktisch sind, fehlt mir manchmal der direkte Kontakt.',
          'Obwohl Online-Kurse sind praktisch, mir fehlt manchmal der direkte Kontakt.',
          'Online-Kurse sind praktisch. Obwohl fehlt mir manchmal der direkte Kontakt.'
        ],
        answer: 0,
        explain: 'Nebensatz („… praktisch sind,“) + sofort Verb im Hauptsatz („fehlt mir …“).'
      }
    ],
    test: [
      {
        prompt: '1. Er fährt jeden Tag Rad, ___ das Wetter oft schlecht ist.',
        options: ['trotzdem', 'obwohl', 'deshalb'],
        answer: 1
      },
      {
        prompt: '2. Der Film hat schlechte Kritiken. ___ wollen wir ihn sehen.',
        options: ['Obwohl', 'Trotzdem', 'Weil'],
        answer: 1
      },
      {
        prompt: '3. Obwohl wir pünktlich losgefahren sind, ___ .',
        options: [
          'wir kamen zu spät an',
          'kamen wir zu spät an',
          'zu spät kamen wir an'
        ],
        answer: 1
      }
    ]
  },

  {
    id: 'b1-relativsatz',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'Relativsätze (Nom. · Akk. · Dat.)',
    sub: 'Genus vom Bezugswort · Kasus vom Verb im Relativsatz',
    verstehen: {
      legend: 'Dunkelblau = Relativpronomen + Verb am Ende',
      modes: [
        {
          label: 'Nominativ / Akkusativ',
          slots: [
            { t: 'Das ist der Kollege,', role: '' },
            { t: 'den', role: 'mark' },
            { t: 'ich gestern getroffen', role: '' },
            { t: 'habe.', role: 'verb' }
          ],
          rule: '„der Kollege“ liefert Maskulin Singular; „treffen + Akk.“ liefert den Kasus → „den“.'
        },
        {
          label: 'Dativ (auch Plural: denen)',
          slots: [
            { t: 'Das ist die Nachbarin,', role: '' },
            { t: 'der', role: 'mark' },
            { t: 'ich oft', role: '' },
            { t: 'helfe.', role: 'verb' }
          ],
          rule: '„die Nachbarin“ ist feminin, aber „helfen“ verlangt Dativ → „der“! Im Dativ Plural heißt das Relativpronomen „denen“.'
        }
      ],
      trap: 'Häufige Falle: Nicht einfach den Artikel des Hauptsatzes kopieren! Prüfe IMMER zuerst: Welchen Kasus braucht das Verb IM Relativsatz?'
    },
    regel: [
      {
        prompt: 'Hier ist das Buch, ___ ich dir empfohlen habe.',
        options: ['den', 'das', 'dem'],
        answer: 1,
        explain: '„das Buch“ (neutrum) + „empfehlen + Akk.“ → „das“.'
      },
      {
        prompt: 'Das sind die Freunde, ___ wir beim Umzug geholfen haben.',
        options: ['die', 'den', 'denen'],
        answer: 2,
        explain: '„die Freunde“ (Plural) + „helfen + Dativ“ → Dativ Plural Relativpronomen ist „denen“!'
      },
      {
        prompt: 'Kennst du den Mann, ___ dort am Fenster steht?',
        options: ['den', 'der', 'dem'],
        answer: 1,
        explain: 'Im Relativsatz ist der Mann das Subjekt (Wer steht am Fenster?) → Nominativ maskulin: „der“.'
      }
    ],
    praxis: [
      {
        who: 'Gegenstand beschreiben',
        context: 'Du suchst einen Schlüssel (der Schlüssel). Mit diesem Schlüssel öffnet man die Kellertür.',
        prompt: 'Welcher Satz beschreibt den Schlüssel korrekt?',
        options: [
          'Ich suche den Schlüssel, mit den man die Kellertür öffnet.',
          'Ich suche den Schlüssel, mit dem man die Kellertür öffnet.',
          'Ich suche den Schlüssel, mit der man die Kellertür öffnet.'
        ],
        answer: 1,
        explain: '„mit“ verlangt immer Dativ + „der Schlüssel“ (maskulin) → „mit dem“.'
      },
      {
        who: 'Personen im Gespräch unterscheiden',
        context: 'Zwei Sätze: (A) „Das ist der Lehrer, der mich fragt.“ vs. (B) „Das ist der Lehrer, den ich frage.“',
        prompt: 'Wer stellt in Satz B die Frage?',
        options: [
          'Der Lehrer stellt die Frage.',
          'Ich stelle dem Lehrer eine Frage.',
          'Beide Sätze bedeuten genau dasselbe.'
        ],
        answer: 1,
        explain: 'In B ist „den“ Akkusativ-Objekt (der Lehrer wird gefragt) und „ich“ das Subjekt!'
      }
    ],
    test: [
      {
        prompt: '1. Ich mag die Kollegin, ___ immer so ruhig bleibt.',
        options: ['der', 'die', 'den'],
        answer: 1
      },
      {
        prompt: '2. Wo ist der Brief, ___ du gestern geschrieben hast?',
        options: ['der', 'dem', 'den'],
        answer: 2
      },
      {
        prompt: '3. Das sind die Nachbarn, mit ___ wir gut auskommen.',
        options: ['die', 'den', 'denen'],
        answer: 2
      }
    ]
  },

  {
    id: 'b1-passiv',
    level: 'B1',
    group: 'Verben',
    title: 'Passiv: Vorgang vs. Zustand',
    sub: 'werden + Partizip II vs. sein + Partizip II',
    verstehen: {
      legend: 'Dunkelblau = Passiv-Klammer',
      modes: [
        {
          label: 'Vorgangspassiv (Aktion)',
          slots: [
            { t: 'Die Straße', role: '' },
            { t: 'wird', role: 'verb' },
            { t: 'gerade', role: '' },
            { t: 'repariert.', role: 'mark' }
          ],
          rule: 'Vorgangspassiv („werden“ + Partizip II) zeigt den Prozess: Jemand arbeitet gerade daran.'
        },
        {
          label: 'Zustandspassiv (Ergebnis)',
          slots: [
            { t: 'Die Straße', role: '' },
            { t: 'ist', role: 'verb' },
            { t: 'endlich', role: '' },
            { t: 'repariert.', role: 'mark' }
          ],
          rule: 'Zustandspassiv („sein“ + Partizip II) zeigt das fertige Resultat: Die Arbeit ist vorbei.'
        }
      ],
      trap: 'Häufige Falle im Präteritum: „Das Haus wurde 1920 gebaut“ (Vorgang: Bauprozess), NICHT „war 1920 gebaut“!'
    },
    regel: [
      {
        prompt: 'Hier ___ gerade ein neues Krankenhaus gebaut.',
        options: ['ist', 'wird', 'hat'],
        answer: 1,
        explain: 'Das Wort „gerade“ zeigt einen laufenden Prozess → Vorgangspassiv mit „wird“.'
      },
      {
        prompt: 'Um 20 Uhr ___ die Geschäfte in dieser Straße schon geschlossen.',
        options: ['werden', 'sind', 'haben'],
        answer: 1,
        explain: '„schon“ zeigt das bestehende Ergebnis/den Zustand → „sind geschlossen“.'
      },
      {
        prompt: 'Das Paket ___ gestern von einem Nachbarn angenommen.',
        options: ['wurde', 'war', 'hat'],
        answer: 0,
        explain: 'Eine konkrete Handlung gestern („von einem Nachbarn“) → Vorgangspassiv Präteritum: „wurde angenommen“.'
      }
    ],
    praxis: [
      {
        who: 'An der Ladentür',
        context: 'Es ist 19:59 Uhr. Der Verkäufer dreht gerade den Schlüssel im Schloss um.',
        prompt: 'Welcher Satz beschreibt EXAKT diesen Moment?',
        options: [
          'Das Geschäft wird gerade geschlossen.',
          'Das Geschäft ist schon seit Stunden geschlossen.',
          'Das Geschäft schließt worden.'
        ],
        answer: 0,
        explain: 'Die Handlung passiert in genau diesem Augenblick → Vorgangspassiv („wird gerade geschlossen“).'
      },
      {
        who: 'Formelle E-Mail / Nachricht',
        context: 'Die Firma informiert Kunden: Der Fehler im System ist jetzt komplett behoben.',
        prompt: 'Welcher Satz drückt das fertige Ergebnis am klarsten aus?',
        options: [
          'Der Fehler ist vollständig behoben.',
          'Der Fehler wird morgen behoben.',
          'Der Fehler wurde gerade behoben werden.'
        ],
        answer: 0,
        explain: 'Fertiges Resultat = Zustandspassiv („ist behoben“).'
      }
    ],
    test: [
      {
        prompt: '1. In dieser Bäckerei ___ jeden Morgen frisches Brot gebacken.',
        options: ['ist', 'wird', 'hat'],
        answer: 1
      },
      {
        prompt: '2. Keine Sorge, der Tisch ___ schon reserviert.',
        options: ['wird', 'wurde', 'ist'],
        answer: 2
      },
      {
        prompt: '3. Die Brücke ___ im Jahr 1998 eröffnet.',
        options: ['wurde', 'hat', 'ist worden'],
        answer: 0
      }
    ]
  },

  {
    id: 'b1-verben-praep',
    level: 'B1',
    group: 'Präpositionen',
    title: 'Verben mit Präposition & da(r)-/wo(r)-',
    sub: 'warten auf · denken an · Person vs. Sache',
    verstehen: {
      legend: 'Dunkelblau = Frage / Verweis',
      modes: [
        {
          label: 'Sache (wo(r)- / da(r)-)',
          slots: [
            { t: 'Worauf', role: 'mark' },
            { t: 'wartest', role: 'verb' },
            { t: 'du? – Auf den Bus → Ich warte', role: '' },
            { t: 'darauf.', role: 'mark' }
          ],
          rule: 'Für Dinge oder ganze Situationen benutzt man wo(r)+Präposition und da(r)+Präposition („r“ vor Vokal: worauf, daran).'
        },
        {
          label: 'Person (Präp. + wen/wem)',
          slots: [
            { t: 'Auf wen', role: 'mark' },
            { t: 'wartest', role: 'verb' },
            { t: 'du? – Auf Paul → Ich warte', role: '' },
            { t: 'auf ihn.', role: 'mark' }
          ],
          rule: 'Für Personen NIEMALS da(r)- oder wo(r)- benutzen! Immer Präposition + Fragewort/Personalpronomen.'
        }
      ],
      trap: 'Häufige Falle: „Wartest du auf deine Schwester? – Ja, ich warte darauf.“ → FALSCH! Bei Menschen immer: „Ja, ich warte auf sie.“'
    },
    regel: [
      {
        prompt: '___ freust du dich am meisten? – Auf den Urlaub!',
        options: ['Auf wen', 'Worauf', 'Darauf'],
        answer: 1,
        explain: '„der Urlaub“ ist eine Sache → Fragewort „Worauf“ (wo + r + auf).'
      },
      {
        prompt: '___ denkst du gerade? – An meine Großmutter.',
        options: ['Woran', 'An wen', 'Daran'],
        answer: 1,
        explain: '„Großmutter“ ist eine Person → „An wen“ (denken an + Akkusativ).'
      },
      {
        prompt: 'Interessierst du dich für Architektur? – Ja, ich interessiere mich sehr ___ .',
        options: ['für es', 'dafür', 'darauf'],
        answer: 1,
        explain: '„Architektur“ ist eine Sache + „sich interessieren für“ → „dafür“.'
      }
    ],
    praxis: [
      {
        who: 'Gespräch unter Freunden',
        context: 'Lukas erzählt dir, dass er nächste Woche eine neue Stelle anfängt.',
        prompt: 'Wie reagierst du grammatisch richtig?',
        options: [
          'Super! Ich freue mich sehr darüber für dich!',
          'Super! Ich freue mich auf sie!',
          'Super! Ich freue mich für dich — und ich bin gespannt darauf!'
        ],
        answer: 2,
        explain: '„sich freuen für“ + Person („für dich“) und „gespannt sein auf“ + Sache („darauf“).'
      },
      {
        who: 'Person vs. Sache erkennen',
        context: 'Frage: „Ärgerst du dich über deinen Chef?“',
        prompt: 'Welche kurze Antwort ist korrekt?',
        options: [
          'Ja, ich ärgere mich sehr darüber.',
          'Ja, ich ärgere mich sehr über ihn.',
          'Ja, ich ärgere mich sehr über ihm.'
        ],
        answer: 1,
        explain: 'Der Chef ist eine Person (kein „darüber“!), und „sich ärgern über“ verlangt Akkusativ → „über ihn“.'
      }
    ],
    test: [
      {
        prompt: '1. ___ träumst du? – Von einer Weltreise.',
        options: ['Von wem', 'Wovon', 'Davon'],
        answer: 1
      },
      {
        prompt: '2. Hast du schon mit Herrn Klein gesprochen? – Ja, ich habe gestern ___ telefoniert.',
        options: ['damit', 'mit ihm', 'mit ihn'],
        answer: 1
      },
      {
        prompt: '3. Ich kann mich leider nicht mehr ___ erinnern, wann der Kurs anfängt.',
        options: ['darauf', 'daran', 'davon'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     B2 (3 Kernmodule)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b2-konjunktiv2',
    level: 'B2',
    group: 'Verben',
    title: 'Konjunktiv II (Gegenwart & Vergangenheit)',
    sub: 'Irreale Bedingungen · hätte/wäre + Partizip II',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv-II-Form',
      modes: [
        {
          label: 'Gegenwart (jetzt)',
          slots: [
            { t: 'Wenn ich jetzt Zeit', role: '' },
            { t: 'hätte,', role: 'verb' },
            { t: 'würde', role: 'verb' },
            { t: 'ich dir', role: '' },
            { t: 'helfen.', role: 'mark' }
          ],
          rule: 'Irreal in der Gegenwart: hätte / wäre / könnte / würde + Infinitiv.'
        },
        {
          label: 'Vergangenheit (zu spät)',
          slots: [
            { t: 'Wenn ich gestern Zeit', role: '' },
            { t: 'gehabt hätte,', role: 'mark' },
            { t: 'hätte', role: 'verb' },
            { t: 'ich dir', role: '' },
            { t: 'geholfen.', role: 'mark' }
          ],
          rule: 'Irreal in der Vergangenheit (nicht mehr änderbar): hätte / wäre + Partizip II!'
        }
      ],
      trap: 'Häufige Falle: Für die Vergangenheit NIEMALS „würde“ mit Partizip II mischen! Falsch: „Ich würde gegangen.“ Richtig: „Ich wäre gegangen.“'
    },
    regel: [
      {
        prompt: 'Wenn wir früher losgefahren ___, ___ wir den Zug noch erreicht.',
        options: ['hätten / wären', 'wären / hätten', 'würden / hätten'],
        answer: 1,
        explain: '„losfahren“ bildet Perfekt mit „sein“ → „wären losgefahren“; „erreichen“ mit „haben“ → „hätten erreicht“.'
      },
      {
        prompt: 'Ohne deine Hilfe ___ ich das Problem gestern nicht gelöst.',
        options: ['würde', 'hätte', 'wäre'],
        answer: 1,
        explain: 'Vergangenheit („gestern“) + „lösen“ (mit haben) → „hätte gelöst“.'
      },
      {
        prompt: '___ ich nur besser aufgepasst!',
        options: ['Hätte', 'Wäre', 'Würde'],
        answer: 0,
        explain: 'Irrealer Wunsch der Vergangenheit ohne „wenn“: Verb auf Pos. 1 → „Hätte ich nur … aufgepasst!“'
      }
    ],
    praxis: [
      {
        who: 'Nach einer verpassten Chance',
        context: 'Die Bewerbungsfrist war gestern. Du hast die Anzeige erst heute entdeckt.',
        prompt: 'Welcher Satz passt zeitlich und grammatisch zu dieser Situation?',
        options: [
          'Wenn ich die Anzeige früher sehen würde, würde ich mich bewerben.',
          'Hätte ich die Anzeige früher gesehen, hätte ich mich sofort beworben.',
          'Wenn ich die Anzeige früher gesehen hätte, würde ich mich bewerben haben.'
        ],
        answer: 1,
        explain: 'Die Frist ist vorbei → Konjunktiv II der Vergangenheit in beiden Satzteilen (ohne „wenn“ mit Inversion).'
      },
      {
        who: 'Zeitbezug unterscheiden',
        context: '„Wenn er damals Medizin studiert hätte, wäre er heute Arzt.“',
        prompt: 'Warum stehen hier Vergangenheit („studiert hätte“) und Gegenwart („wäre heute“) gemischt?',
        options: [
          'Das ist ein Grammatikfehler.',
          'Die Bedingung liegt in der Vergangenheit (damals), aber die Folge betrifft die Gegenwart (heute).',
          'Nach „wenn“ muss immer Vergangenheit stehen.'
        ],
        answer: 1,
        explain: 'Genau! Im Deutschen richtet sich jede Satzhälfte nach ihrer echten Zeit: Bedingung damals → Folge heute.'
      }
    ],
    test: [
      {
        prompt: '1. Wenn es gestern nicht geregnet ___, ___ wir gewandert.',
        options: ['hätte / wären', 'wäre / hätten', 'hätte / hätten'],
        answer: 0
      },
      {
        prompt: '2. Welcher Satz ist fehlerfrei?',
        options: [
          'Ich würde gern gestern mitgekommen.',
          'Ich wäre gern gestern mitgekommen.',
          'Ich hätte gern gestern mitgekommen.'
        ],
        answer: 1
      },
      {
        prompt: '3. ___ ich mehr Geld, würde ich sofort eine Weltreise machen.',
        options: ['Hätte', 'Wäre', 'Habe'],
        answer: 0
      }
    ]
  },

  {
    id: 'b2-indirekte-rede',
    level: 'B2',
    group: 'Verben',
    title: 'Indirekte Rede (Konjunktiv I)',
    sub: 'Neutral berichten · Ersatzform Konjunktiv II',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv I / Ersatzform',
      modes: [
        {
          label: 'Konjunktiv I (Standard)',
          slots: [
            { t: 'Die Ministerin sagt, sie', role: '' },
            { t: 'habe', role: 'verb' },
            { t: 'keinen Zweifel und der Plan', role: '' },
            { t: 'sei', role: 'verb' },
            { t: 'realistisch.', role: '' }
          ],
          rule: 'Konjunktiv I (Verbstamm + -e: er habe, er gehe, er sei) zeigt neutrale Distanz in Nachrichten & Berichten.'
        },
        {
          label: 'Ersatzform (Konj. II)',
          slots: [
            { t: 'Die Firmen erklären, sie', role: '' },
            { t: 'hätten', role: 'mark' },
            { t: 'genug Personal und', role: '' },
            { t: 'könnten', role: 'mark' },
            { t: 'sofort starten.', role: '' }
          ],
          rule: 'Ist der Konjunktiv I identisch mit dem Indikativ (z. B. „sie haben“), weicht man auf den Konjunktiv II aus („sie hätten“).'
        }
      ],
      trap: 'Häufige Falle: „Er sagt, er ist müde“ klingt im Alltag okay, aber in B2-Texten/Nachrichten muss die Distanz markiert werden: „er sei müde“!'
    },
    regel: [
      {
        prompt: 'Der Zeuge berichtete, der Fahrer ___ viel zu schnell gefahren.',
        options: ['ist', 'sei', 'wäre gewesen'],
        answer: 1,
        explain: 'Konjunktiv I von „sein“ (3. Pers. Sg.) ist eindeutig: „sei“.'
      },
      {
        prompt: 'Die Forscher betonen, sie ___ noch weitere Daten.',
        options: ['brauchen', 'bräuchten', 'brauche'],
        answer: 1,
        explain: '3. Pers. Plural Indikativ und Konjunktiv I sind identisch („sie brauchen“) → Ersatzform Konjunktiv II („bräuchten“ / „würden brauchen“).'
      },
      {
        prompt: 'Sie sagte, sie ___ den Vertrag schon letzte Woche unterschrieben.',
        options: ['hat', 'habe', 'hatte'],
        answer: 1,
        explain: 'Vergangenheit in der indirekten Rede: Konjunktiv I von haben/sein + Partizip II → „habe unterschrieben“.'
      }
    ],
    praxis: [
      {
        who: 'Nachrichtenmeldung prüfen',
        context: 'Originalzitat des Direktors: „Wir werden im Herbst 50 neue Stellen schaffen.“',
        prompt: 'Welche Wiedergabe in einem Zeitungsartikel ist stilistisch und grammatisch einwandfrei?',
        options: [
          'Der Direktor kündigte an, das Unternehmen werde im Herbst 50 neue Stellen schaffen.',
          'Der Direktor kündigte an, wir werden im Herbst 50 neue Stellen schaffen.',
          'Der Direktor kündigte an, das Unternehmen wird im Herbst 50 neue Stellen schaffe.'
        ],
        answer: 0,
        explain: 'Pronomen angepasst („das Unternehmen“) + Konjunktiv I „werde … schaffen“.'
      },
      {
        who: 'Bedeutung verstehen',
        context: 'In der Zeitung steht: „Der Angeklagte erklärte, er sei zur Tatzeit im Ausland gewesen.“',
        prompt: 'Was signalisiert die Form „sei … gewesen“ dem Leser?',
        options: [
          'Die Zeitung bestätigt, dass er sicher im Ausland war.',
          'Die Zeitung gibt nur die Aussage des Angeklagten neutral wieder, ohne sie selbst zu garantieren.',
          'Der Satz ist eine irreale Fantasie.'
        ],
        answer: 1,
        explain: 'Genau das ist der Sinn des Konjunktiv I: neutrale Distanz zur Quelle!'
      }
    ],
    test: [
      {
        prompt: '1. Er behauptet, er ___ von nichts gewusst.',
        options: ['hat', 'habe', 'hätte gehabt'],
        answer: 1
      },
      {
        prompt: '2. Die Experten meinen, die Preise ___ im nächsten Jahr sinken.',
        options: ['werden', 'würden', 'werde'],
        answer: 1
      },
      {
        prompt: '3. Anna schrieb mir, sie ___ leider nicht kommen.',
        options: ['kann', 'könne', 'konnte'],
        answer: 1
      }
    ]
  },

  {
    id: 'b2-zweiteilig',
    level: 'B2',
    group: 'Satzverbindung',
    title: 'Zweiteilige Konnektoren',
    sub: 'sowohl … als auch · weder … noch · zwar … aber · je … desto',
    verstehen: {
      legend: 'Dunkelblau = Paar + Verbstellung',
      modes: [
        {
          label: 'weder … noch (0 von 2)',
          slots: [
            { t: 'Er spricht', role: '' },
            { t: 'weder', role: 'conj' },
            { t: 'Französisch', role: '' },
            { t: 'noch', role: 'conj' },
            { t: 'Spanisch.', role: '' }
          ],
          rule: '„weder … noch“ ist bereits negativ! Benutze NIEMALS zusätzlich „nicht“ oder „kein“.'
        },
        {
          label: 'je … desto (Proportional)',
          slots: [
            { t: 'Je', role: 'conj' },
            { t: 'mehr man', role: '' },
            { t: 'übt,', role: 'verb' },
            { t: 'desto', role: 'conj' },
            { t: 'sicherer', role: '' },
            { t: 'spricht', role: 'verb' },
            { t: 'man.', role: '' }
          ],
          rule: '„je“ + Komparativ → Nebensatz (Verb am Ende); „desto“ + Komparativ → sofort das Verb!'
        }
      ],
      trap: 'Häufige Falle: „Er trinkt weder keinen Kaffee noch Tee.“ → FALSCH! Doppelte Verneinung streichen: „weder Kaffee noch Tee“.'
    },
    regel: [
      {
        prompt: '___ länger ich in Deutschland lebe, ___ besser verstehe ich die Kultur.',
        options: ['Sowohl / als auch', 'Je / desto', 'Zwar / aber'],
        answer: 1,
        explain: 'Proportionale Steigerung mit zwei Komparativen („länger“, „besser“) → „Je … desto“.'
      },
      {
        prompt: 'Das Hotel war ___ sehr zentral, ___ leider auch ziemlich laut.',
        options: ['weder / noch', 'zwar / aber', 'entweder / oder'],
        answer: 1,
        explain: 'Ein Vorteil wird durch einen Nachteil eingeschränkt → „zwar … aber“.'
      },
      {
        prompt: 'Ich habe heute ___ Zeit ___ Lust auf einen langen Einkauf.',
        options: ['weder / noch', 'nicht / noch', 'entweder / noch'],
        answer: 0,
        explain: 'Beides trifft nicht zu → „weder … noch“ (ohne zusätzliches „keine“!).'
      }
    ],
    praxis: [
      {
        who: 'Produktbewertung schreiben',
        context: 'Ein Laptop ist sehr leicht (Plus) und hat einen starken Akku (Plus).',
        prompt: 'Welches Bindewort-Paar passt inhaltlich?',
        options: [
          'Der Laptop ist entweder sehr leicht oder hat einen starken Akku.',
          'Der Laptop ist sowohl sehr leicht als auch mit einem starken Akku ausgestattet.',
          'Der Laptop ist zwar sehr leicht, aber hat einen starken Akku.'
        ],
        answer: 1,
        explain: 'Zwei positive Eigenschaften zusammen = „sowohl … als auch“ (nicht „zwar … aber“, das braucht einen Gegensatz!).'
      },
      {
        who: 'Satzbau bei „je … desto“ prüfen',
        context: 'Du willst sagen: Wenn der Text kürzer ist, liest man ihn schneller.',
        prompt: 'Welcher Satz ist komplett fehlerfrei?',
        options: [
          'Je kürzer ist der Text, desto schneller man liest ihn.',
          'Je kürzer der Text ist, desto schneller liest man ihn.',
          'Je kürzer der Text ist, desto man liest ihn schneller.'
        ],
        answer: 1,
        explain: 'Im je-Satz steht das Verb am Ende („ist“), im desto-Satz direkt nach „desto + Komparativ“ („liest“).'
      }
    ],
    test: [
      {
        prompt: 'Wir haben zwei Möglichkeiten: Wir können ___ mit dem Zug fahren ___ das Auto nehmen.',
        options: ['weder / noch', 'entweder / oder', 'zwar / aber'],
        answer: 1
      },
      {
        prompt: '2. Je früher wir buchen, ___ .',
        options: [
          'desto günstiger die Tickets sind',
          'desto sind die Tickets günstiger',
          'desto günstiger sind die Tickets'
        ],
        answer: 2
      },
      {
        prompt: '3. Welcher Satz enthält KEINE doppelte Verneinung?',
        options: [
          'Sie isst weder kein Fleisch noch Fisch.',
          'Sie isst weder Fleisch noch Fisch.',
          'Sie isst nicht weder Fleisch noch Fisch.'
        ],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     C1 (2 Kernmodule)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-subjektive-mv',
    level: 'C1',
    group: 'Verben',
    title: 'Subjektive Modalverben',
    sub: 'Vermutung (muss/dürfte) · Gerücht (soll) · Behauptung (will)',
    verstehen: {
      legend: 'Dunkelblau = Sprecher-Haltung',
      modes: [
        {
          label: 'Gerücht (sollen)',
          slots: [
            { t: 'Der neue Chef', role: '' },
            { t: 'soll', role: 'verb' },
            { t: 'sehr streng', role: '' },
            { t: 'sein.', role: 'mark' }
          ],
          rule: '„sollen“ (subjektiv) = andere Leute behaupten das (Gerücht / Hörensagen), man weiß es nicht selbst.'
        },
        {
          label: 'Eigene Behauptung (wollen)',
          slots: [
            { t: 'Er', role: '' },
            { t: 'will', role: 'verb' },
            { t: 'den Fehler sofort bemerkt', role: '' },
            { t: 'haben.', role: 'mark' }
          ],
          rule: '„wollen“ (subjektiv) = die Person selbst behauptet das über sich — aber der Sprecher zweifelt daran!'
        },
        {
          label: 'Vermutung (müssen / dürften)',
          slots: [
            { t: 'Das Licht brennt: Sie', role: '' },
            { t: 'muss', role: 'verb' },
            { t: 'zu Hause', role: '' },
            { t: 'sein.', role: 'mark' }
          ],
          rule: 'Sicherheits-Skala: muss (95 %) > dürfte (75 %) > kann/könnte/mag (50 %) > kann nicht (0 %).'
        }
      ],
      trap: 'Häufige Falle: „Er will in Paris gewesen sein“ heißt NICHT „Er möchte nach Paris“, sondern „Er behauptet von sich selbst, dort gewesen zu sein (ich glaube es kaum)“!'
    },
    regel: [
      {
        prompt: 'Alle Fenster sind dunkel. Die Nachbarn ___ im Urlaub sein. (fast sicher)',
        options: ['müssen', 'sollen', 'wollen'],
        answer: 0,
        explain: 'Sehr hohe Wahrscheinlichkeit aufgrund eines Indizes → „müssen“.'
      },
      {
        prompt: 'Man hört überall, das neue Restaurant ___ ausgezeichnet sein.',
        options: ['will', 'soll', 'muss'],
        answer: 1,
        explain: 'Information aus fremder Quelle / Hörensagen → „soll … sein“.'
      },
      {
        prompt: 'Der Politiker ___ von den geheimen Zahlungen nichts gewusst haben. (Er behauptet es selbst, man zweifelt.)',
        options: ['will', 'soll', 'dürfte'],
        answer: 0,
        explain: 'Zweifelhafte Eigenbehauptung des Subjekts → „will … gewusst haben“ (Infinitiv Perfekt!).'
      }
    ],
    praxis: [
      {
        who: 'Nuance im Zeitungsartikel',
        context: 'Satz: „Die Zeugin will das Auto schon um 21 Uhr gesehen haben.“',
        prompt: 'Welche Haltung hat der Journalist zu dieser Aussage?',
        options: [
          'Er beschreibt den Wunsch der Zeugin.',
          'Er gibt ihre eigene Behauptung wieder und signalisiert leichte Skepsis.',
          'Er hält es für zu 100 % bewiesen.'
        ],
        answer: 1,
        explain: 'Subjektives „wollen“ + Infinitiv Perfekt = Eigenbehauptung mit Skepsis des Sprechers.'
      },
      {
        who: 'Objektiv vs. Subjektiv unterscheiden',
        context: 'Welcher Satz drückt eine VERMUTUNG aus (subjektiv) und KEINE Pflicht (objektiv)?',
        options: [
          'Wir müssen den Bericht bis Freitag abgeben.',
          'Er muss den Schlüssel wohl im Büro vergessen haben.',
          'Du musst jetzt endlich losgehen.'
        ],
        answer: 1,
        explain: 'Infinitiv Perfekt („vergessen haben“) + Modalverb ist fast immer subjektive Vermutung über die Vergangenheit!'
      }
    ],
    test: [
      {
        prompt: '1. Das Paket ___ morgen ankommen — es ist schon im Verteilzentrum. (~75 % wahrscheinlich)',
        options: ['dürfte', 'will', 'soll'],
        answer: 0
      },
      {
        prompt: '2. Laut Medienberichten ___ die Firma bald expandieren.',
        options: ['will', 'soll', 'darf'],
        answer: 1
      },
      {
        prompt: '3. Sie kann das nicht gesagt ___ — das passt überhaupt nicht zu ihr!',
        options: ['sein', 'haben', 'werden'],
        answer: 1
      }
    ]
  },

  {
    id: 'c1-nominalstil',
    level: 'C1',
    group: 'Stil & Satzbau',
    title: 'Nominalisierung & Verbalisierung',
    sub: 'Nebensatz ↔ Präposition + Nomen (Genitiv / Dativ)',
    verstehen: {
      legend: 'Dunkelblau = Umformung',
      modes: [
        {
          label: 'Verbalstil (Nebensatz)',
          slots: [
            { t: 'Obwohl', role: 'conj' },
            { t: 'das Wetter', role: '' },
            { t: 'schlecht war,', role: 'verb' },
            { t: 'fand das Konzert statt.', role: '' }
          ],
          rule: 'Verbalstil wirkt lebendig und direkt (gesprochene Sprache, E-Mails, Artikel).'
        },
        {
          label: 'Nominalstil (Präposition)',
          slots: [
            { t: 'Trotz', role: 'conj' },
            { t: 'des schlechten Wetters', role: 'mark' },
            { t: 'fand', role: 'verb' },
            { t: 'das Konzert statt.', role: '' }
          ],
          rule: 'Nominalstil packt den ganzen Nebensatz in eine Präpositionalphrase (wegen / trotz / während / aufgrund + Genitiv).'
        }
      ],
      trap: 'Häufige Falle: „trotz“, „wegen“, „während“ und „aufgrund“ verlangen im C1-Standard den GENITIV („trotz des starken Regens“), während „bei“, „nach“, „zu“ den DATIV verlangen!'
    },
    regel: [
      {
        prompt: 'Verbal: „Weil die Nachfrage steigt …“ → Nominal: „___ der steigenden Nachfrage …“',
        options: ['Trotz', 'Aufgrund', 'Während'],
        answer: 1,
        explain: 'Kausaler Grund („weil“) entspricht im Nominalstil „wegen / aufgrund + Genitiv“.'
      },
      {
        prompt: 'Verbal: „Während wir diskutierten …“ → Nominal: „Während ___ …“',
        options: ['der Diskussion', 'die Diskussion', 'dem Diskussion'],
        answer: 0,
        explain: '„während“ + Genitiv feminin („die Diskussion“) → „während der Diskussion“.'
      },
      {
        prompt: 'Verbal: „Um Kosten zu sparen …“ → Nominal: „___ Kosteneinsparung …“',
        options: ['Zur', 'Wegen', 'Trotz'],
        answer: 0,
        explain: 'Finaler Zweck („um … zu“) → „zu + Dativ“ („Zur Kosteneinsparung …“).'
      }
    ],
    praxis: [
      {
        who: 'Formeller Bericht (C1)',
        context: 'Ausgangssatz: „Nachdem der Vertrag unterschrieben worden war, begann das Projekt.“',
        prompt: 'Welche Nominalisierung trifft Zeitverhältnis UND Kasus exakt?',
        options: [
          'Nach der Unterzeichnung des Vertrags begann das Projekt.',
          'Während der Unterzeichnung des Vertrags begann das Projekt.',
          'Nach die Unterzeichnung des Vertrags begann das Projekt.'
        ],
        answer: 0,
        explain: '„nachdem“ = Vorzeitigkeit → „nach + Dativ“ („Nach der Unterzeichnung“).'
      },
      {
        who: 'Bedeutung exakt prüfen',
        context: '„Bei rechtzeitiger Anmeldung erhalten Sie 10 % Rabatt.“',
        prompt: 'Welcher Nebensatz hat dieselbe Bedeutung?',
        options: [
          'Obwohl Sie sich rechtzeitig anmelden, erhalten Sie 10 % Rabatt.',
          'Wenn Sie sich rechtzeitig anmelden, erhalten Sie 10 % Rabatt.',
          'Weil Sie sich nicht rechtzeitig anmelden, erhalten Sie 10 % Rabatt.'
        ],
        answer: 1,
        explain: '„bei + Nomen“ drückt hier eine Bedingung aus (= „wenn …“).'
      }
    ],
    test: [
      {
        prompt: '1. ___ der großen Hitze arbeiteten alle konzentriert weiter.',
        options: ['Wegen', 'Trotz', 'Zwecks'],
        answer: 1
      },
      {
        prompt: '2. Wegen ___ starken Sturms fielen zahlreiche Züge aus.',
        options: ['den', 'dem', 'des'],
        answer: 2
      },
      {
        prompt: '3. „Bevor die Sitzung beginnt“ entspricht im Nominalstil:',
        options: [
          'Nach Sitzungsbeginn',
          'Vor Sitzungsbeginn',
          'Während des Sitzungsbeginns'
        ],
        answer: 1
      }
    ]
  }
];
