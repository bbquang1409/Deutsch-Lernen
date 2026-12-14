/* ==========================================================================
   Deutsch-Lernen Studio v2 — Grammatik A1–A2 Complete (10 Additional Modules)
   Brings A1–A2 to 16/16 topics matching D:\GitHub\Deutsch-Lernen\grammatik.html
   ========================================================================== */
(window.DL_GRAMMATIK = window.DL_GRAMMATIK || []).push(
  {
    id: 'a1-nomen-artikel',
    level: 'A1',
    group: 'Nomen & Artikel',
    title: 'Nomen & Artikel (der · die · das)',
    sub: 'Genus-Signale · Komposita · Pluralformen',
    verstehen: {
      legend: 'Dunkelblau = Genus-Endung / Grundwort',
      modes: [
        {
          label: 'Maskulin (der)',
          slots: [
            { t: 'der', role: 'mark' },
            { t: 'Montag', role: '' },
            { t: '· der', role: 'mark' },
            { t: 'Lehrer', role: 'mark' },
            { t: '· der', role: 'mark' },
            { t: 'Frühling', role: '' }
          ],
          rule: 'Tage, Monate, Jahreszeiten und männliche Berufe auf -er sind fast immer maskulin (der).'
        },
        {
          label: 'Feminin (die)',
          slots: [
            { t: 'die', role: 'mark' },
            { t: 'Wohnung', role: 'mark' },
            { t: '· die', role: 'mark' },
            { t: 'Freiheit', role: 'mark' },
            { t: '· die', role: 'mark' },
            { t: 'Bäckerei', role: 'mark' }
          ],
          rule: 'Nomen auf -ung, -heit, -keit, -schaft, -ei, -tion und -tät sind zu 100 % feminin (die).'
        },
        {
          label: 'Neutrum (das) & Komposita',
          slots: [
            { t: 'das', role: 'mark' },
            { t: 'Mädchen', role: 'mark' },
            { t: '· der Kaffee + die Tasse =', role: '' },
            { t: 'die', role: 'mark' },
            { t: 'Kaffeetasse', role: 'verb' }
          ],
          rule: 'Nomen auf -chen/-lein sind immer „das“. Bei Komposita bestimmt IMMER das letzte Wort den Artikel!'
        }
      ],
      trap: 'Häufige Falle: „das Mädchen“ ist wegen der Endung -chen grammatisch Neutrum („das“), obwohl es eine weibliche Person bezeichnet!'
    },
    regel: [
      {
        prompt: 'Welcher Artikel passt zu „___ Gesundheit“?',
        options: ['der Gesundheit', 'die Gesundheit', 'das Gesundheit'],
        answer: 1,
        explain: 'Alle Nomen auf -heit sind immer feminin → „die Gesundheit“.'
      },
      {
        prompt: '„die Arbeit“ + „der Platz“ = ___ Arbeitsplatz.',
        options: ['die Arbeitsplatz', 'der Arbeitsplatz', 'das Arbeitsplatz'],
        answer: 1,
        explain: 'Bei zusammengesetzten Nomen (Komposita) entscheidet das letzte Wort („der Platz“) → „der Arbeitsplatz“.'
      },
      {
        prompt: 'Welcher Artikel passt im Plural: „___ Bücher liegen auf dem Tisch.“',
        options: ['Der', 'Das', 'Die'],
        answer: 2,
        explain: 'Im Plural (Nominativ) haben ALLE Nomen den Artikel „die“ — unabhängig vom Singular.'
      }
    ],
    praxis: [
      {
        who: 'Beim Einkaufen in der Bäckerei',
        context: 'Du möchtest ein kleines Brot kaufen. Auf dem Schild steht „Brötchen“.',
        prompt: 'Welcher Satz ist grammatisch richtig?',
        options: [
          'Ich nehme bitte ein frisches Brötchen.',
          'Ich nehme bitte einen frischen Brötchen.',
          'Ich nehme bitte eine frische Brötchen.'
        ],
        answer: 0,
        explain: 'Endung „-chen“ ist immer Neutrum → „das Brötchen“ → „ein frisches Brötchen“.'
      },
      {
        who: 'In der Wohnung',
        context: 'Du suchst den Schlüssel für das Haus („das Haus“ + „der Schlüssel“).',
        prompt: 'Wie fragst du richtig?',
        options: [
          'Wo ist das Hausschlüssel?',
          'Wo ist der Hausschlüssel?',
          'Wo ist die Hausschlüssel?'
        ],
        answer: 1,
        explain: 'Das Grundwort am Ende ist „der Schlüssel“ → deshalb „der Hausschlüssel“.'
      }
    ],
    test: [
      { prompt: '___ Übung ist heute sehr leicht.', options: ['Der', 'Die', 'Das'], answer: 1 },
      { prompt: '___ Tischlampe (der Tisch + die Lampe) ist neu.', options: ['Der', 'Die', 'Das'], answer: 1 },
      { prompt: '___ Fräulein und ___ Kind warten draußen.', options: ['Die / das', 'Das / das', 'Der / das'], answer: 1 },
      { prompt: '___ Sommer ist meine Lieblingsjahreszeit.', options: ['Der', 'Die', 'Das'], answer: 0 }
    ]
  },

  {
    id: 'a1-artikel-best-unbest',
    level: 'A1',
    group: 'Nomen & Artikel',
    title: 'Bestimmte & unbestimmte Artikel',
    sub: 'ein/eine (neu) vs. der/die/das (bekannt) · Nullartikel',
    verstehen: {
      legend: 'Dunkelblau = Artikelwahl nach Kontext',
      modes: [
        {
          label: 'Neu im Gespräch (ein/eine)',
          slots: [
            { t: 'Ich habe', role: '' },
            { t: 'einen', role: 'mark' },
            { t: 'Hund', role: '' },
            { t: 'und', role: '' },
            { t: 'eine', role: 'mark' },
            { t: 'Katze.', role: '' }
          ],
          rule: 'Wenn etwas zum ersten Mal erwähnt wird oder nicht näher bestimmt ist, benutzt man den unbestimmten Artikel (ein / eine / einen).'
        },
        {
          label: 'Schon bekannt (der/die/das)',
          slots: [
            { t: 'Der', role: 'mark' },
            { t: 'Hund', role: '' },
            { t: 'heißt Bello und', role: '' },
            { t: 'die', role: 'mark' },
            { t: 'Katze', role: '' },
            { t: 'schläft gern.', role: '' }
          ],
          rule: 'Beim zweiten Mal wissen beide Sprecher genau, welches Tier gemeint ist → bestimmter Artikel (der / die / das).'
        },
        {
          label: 'Nullartikel (ohne Artikel)',
          slots: [
            { t: 'Er ist', role: '' },
            { t: 'Arzt.', role: 'mark' },
            { t: '· Ich trinke gern', role: '' },
            { t: 'Wasser.', role: 'mark' }
          ],
          rule: 'Bei Berufen nach „sein“, unbestimmten Mengen (Wasser, Kaffee, Zeit) und Plural von „ein“ steht KEIN Artikel.'
        }
      ],
      trap: 'Häufige Falle: Im Plural gibt es KEIN „eine“! Singular: „Ich kaufe einen Apfel.“ → Plural: „Ich kaufe Äpfel.“ (Nullartikel).'
    },
    regel: [
      {
        prompt: 'Dort steht ___ Fahrrad. ___ Fahrrad ist rot.',
        options: ['das / Ein', 'ein / Das', 'ein / Ein'],
        answer: 1,
        explain: 'Erste Erwähnung: unbestimmt („ein Fahrrad“). Zweite Erwähnung: bekannt („Das Fahrrad“).'
      },
      {
        prompt: 'Meine Schwester ist ___ Lehrerin in Hamburg.',
        options: ['eine', 'die', '— (kein Artikel)'],
        answer: 2,
        explain: 'Bei Berufen nach „sein“ ohne Adjektiv steht im Deutschen der Nullartikel: „Sie ist Lehrerin.“'
      },
      {
        prompt: 'Im Kühlschrank sind noch ___ Eier und ___ Milch.',
        options: ['— / —', 'eine / eine', 'die / ein'],
        answer: 0,
        explain: 'Unbestimmter Plural („Eier“) und unbestimmte Stoffmenge („Milch“) stehen ohne Artikel.'
      }
    ],
    praxis: [
      {
        who: 'Am Frühstückstisch',
        context: 'Auf dem Tisch steht genau EINE Kanne Kaffee. Du möchtest, dass dein Partner sie dir reicht.',
        prompt: 'Was sagst du natürlich?',
        options: [
          'Gibst du mir bitte den Kaffee?',
          'Gibst du mir bitte einen Kaffee?',
          'Gibst du mir bitte ein Kaffee?'
        ],
        answer: 0,
        explain: 'Beide sehen genau diese eine Kanne vor sich → bestimmter Artikel („den Kaffee“).'
      },
      {
        who: 'Im Café bestellen',
        context: 'Der Kellner kommt an deinen Tisch. Du möchtest irgendeinen Kaffee von der Karte bestellen.',
        prompt: 'Wie bestellst du richtig?',
        options: [
          'Ich hätte gern den Kaffee.',
          'Ich hätte gern einen Kaffee.',
          'Ich hätte gern ein Kaffee.'
        ],
        answer: 1,
        explain: 'Eine Tasse aus dem Angebot (nicht eine bestimmte auf dem Tisch) → „einen Kaffee“ (mask., Akk.).'
      }
    ],
    test: [
      { prompt: 'Ich habe ___ Idee. ___ Idee ist super!', options: ['eine / Die', 'die / Eine', 'ein / Das'], answer: 0 },
      { prompt: 'Mein Bruder arbeitet als ___ Ingenieur.', options: ['ein', 'der', '— (kein Artikel)'], answer: 2 },
      { prompt: 'Auf dem Markt kaufe ich heute ___ Tomaten.', options: ['eine', '— (kein Artikel)', 'ein'], answer: 1 },
      { prompt: 'Kannst du bitte ___ Fenster zumachen? Es ist kalt hier.', options: ['ein', 'das', '— (kein Artikel)'], answer: 1 }
    ]
  },

  {
    id: 'a1-kasus-training',
    level: 'A2',
    group: 'Nomen & Artikel',
    title: 'Kasus-Training (Nom. · Akk. · Dat.)',
    sub: 'Alle drei Fälle sicher unterscheiden · Dativ-Signal -m / -r / -n',
    verstehen: {
      legend: 'Dunkelblau = Kasus-Markierung',
      modes: [
        {
          label: 'Nominativ (Wer?)',
          slots: [
            { t: 'Der Chef', role: 'mark' },
            { t: 'gibt', role: 'verb' },
            { t: 'der Kollegin', role: '' },
            { t: 'den Schlüssel.', role: '' }
          ],
          rule: 'Nominativ = handelnde Person (Subjekt): der / die / das / die.'
        },
        {
          label: 'Dativ (Wem?)',
          slots: [
            { t: 'Der Chef', role: '' },
            { t: 'gibt', role: 'verb' },
            { t: 'der Kollegin / dem Kollegen', role: 'mark' },
            { t: 'den Schlüssel.', role: '' }
          ],
          rule: 'Dativ = Empfänger (meist Person): der→dem, die→der, das→dem, Plural→den (+ -n am Nomen!).'
        },
        {
          label: 'Akkusativ (Wen/Was?)',
          slots: [
            { t: 'Der Chef', role: '' },
            { t: 'gibt', role: 'verb' },
            { t: 'dem Kollegen', role: '' },
            { t: 'den Schlüssel.', role: 'mark' }
          ],
          rule: 'Akkusativ = direktes Objekt (oft Sache): nur Maskulin ändert sich (der→den).'
        }
      ],
      trap: 'Häufige Falle: „der“ ist nicht immer Nominativ maskulin! Im Dativ feminin wird „die Frau“ zu „der Frau“ (Ich helfe der Frau).'
    },
    regel: [
      {
        prompt: 'Ich schenke ___ (die Mutter) ___ (der Blumenstrauß).',
        options: ['die Mutter / dem Blumenstrauß', 'der Mutter / den Blumenstrauß', 'dem Mutter / den Blumenstrauß'],
        answer: 1,
        explain: 'Wem? → Dativ fem. „der Mutter“. Was? → Akkusativ mask. „den Blumenstrauß“.'
      },
      {
        prompt: 'Der Lehrer erklärt ___ (die Kinder, Pl.) die Aufgabe.',
        options: ['die Kinder', 'den Kinder', 'den Kindern'],
        answer: 2,
        explain: 'Dativ Plural braucht „den“ PLUS ein „-n“ am Nomen → „den Kindern“.'
      },
      {
        prompt: 'Nach der Präposition „mit“ steht immer Dativ: Ich fahre mit ___ Bus.',
        options: ['den', 'dem', 'der'],
        answer: 1,
        explain: '„mit“ verlangt immer Dativ; „der Bus“ (mask.) → „dem Bus“.'
      }
    ],
    praxis: [
      {
        who: 'Am Geburtstag',
        context: 'Lukas kauft ein Buch und übergibt es seinem besten Freund Paul.',
        prompt: 'Welcher Satz gibt genau diese Rollenverteilung wieder?',
        options: [
          'Lukas schenkt dem Freund ein Buch.',
          'Dem Freund schenkt ein Buch Lukas.',
          'Lukas schenkt den Freund einem Buch.'
        ],
        answer: 0,
        explain: 'Empfänger = Dativ („dem Freund“), Geschenk = Akkusativ („ein Buch“).'
      },
      {
        who: 'Brief im Büro',
        context: 'Du hast eine Nachricht für deine Kollegin (die Kollegin) geschrieben.',
        prompt: 'Welche Aussage ist richtig?',
        options: [
          'Ich schicke die Kollegin eine E-Mail.',
          'Ich schicke der Kollegin eine E-Mail.',
          'Ich schicke dem Kollegin eine E-Mail.'
        ],
        answer: 1,
        explain: '„schicken“ + Dativ (Person) + Akkusativ (Sache) → „der Kollegin“ (fem. Dativ).'
      }
    ],
    test: [
      { prompt: 'Wir danken ___ Lehrerin für die Hilfe.', options: ['die', 'der', 'dem'], answer: 1 },
      { prompt: 'Er kauft ___ Kind ein Eis.', options: ['das', 'den', 'dem'], answer: 2 },
      { prompt: 'Sie bringt ___ Freunden (Pl.) Kaffee mit.', options: ['den', 'die', 'dem'], answer: 0 },
      { prompt: 'Ich suche ___ Bahnhof schon seit zehn Minuten.', options: ['der', 'dem', 'den'], answer: 2 }
    ]
  },

  {
    id: 'a1-zahlen',
    level: 'A1',
    group: 'Grundlagen & Zeit',
    title: 'Zahlen (Kardinal- & Ordinalzahlen)',
    sub: 'Einer vor Zehner · Datum (am 3. Mai) · Brüche & Preise',
    verstehen: {
      legend: 'Dunkelblau = Zahlen-Struktur',
      modes: [
        {
          label: 'Zahlen ab 21 (Einer vor Zehner)',
          slots: [
            { t: '24 =', role: '' },
            { t: 'vier', role: 'mark' },
            { t: 'und', role: 'conj' },
            { t: 'zwanzig', role: 'mark' },
            { t: '· 100 =', role: '' },
            { t: '(ein)hundert', role: '' }
          ],
          rule: 'Ab 21 liest man im Deutschen zuerst die Einer, dann „und“, dann die Zehner: 37 = siebenunddreißig.'
        },
        {
          label: 'Ordinalzahlen (Datum)',
          slots: [
            { t: 'Heute ist', role: '' },
            { t: 'der dritte', role: 'mark' },
            { t: 'Mai.', role: '' },
            { t: '· Ich komme', role: '' },
            { t: 'am dritten', role: 'verb' },
            { t: 'Mai.', role: '' }
          ],
          rule: '1–19: + -te (Ausnahmen: erste, dritte, siebte, achte). Ab 20: + -ste (zwanzigste). Nach „am“ immer + -n!'
        }
      ],
      trap: 'Häufige Falle: „am 1. Mai“ spricht man „am ersten Mai“ (Dativ -n!), NICHT „am eins Mai“ und NICHT „am erste Mai“.'
    },
    regel: [
      {
        prompt: 'Wie schreibt man die Zahl 48 richtig?',
        options: ['vierzigundacht', 'achtundvierzig', 'achtvierzig'],
        answer: 1,
        explain: 'Zuerst der Einer (acht), dann „und“, dann der Zehner (vierzig) → „achtundvierzig“.'
      },
      {
        prompt: 'Mein Kurs beginnt am 7. Oktober. Wie spricht man „am 7.“?',
        options: ['am siebte', 'am sieben', 'am siebten'],
        answer: 2,
        explain: 'Unregelmäßige Ordinalzahl „siebte“ + Dativ-n nach „am“ → „am siebten“.'
      },
      {
        prompt: 'Welches Stockwerk ist richtig: „Wir wohnen im 21. Stock.“',
        options: ['im einundzwanzigsten Stock', 'im einundzwanzigten Stock', 'im einundzwanzig Stock'],
        answer: 0,
        explain: 'Ab 20 hängt man „-ste“ (+ Dativ-n → „-sten“) an → „im einundzwanzigsten Stock“.'
      }
    ],
    praxis: [
      {
        who: 'Am Telefon · Termin vereinbaren',
        context: 'Die Praxis sagt: „Kommen Sie bitte am 23. März.“',
        prompt: 'Wie wiederholst du den Termin korrekt?',
        options: [
          'Alles klar, am dreiundzwanzigsten März.',
          'Alles klar, am zweiunddreißigsten März.',
          'Alles klar, am dreiundzwanzigte März.'
        ],
        answer: 0,
        explain: '23 = dreiundzwanzig (nicht 32 = zweiunddreißig!) + -sten nach „am“.'
      },
      {
        who: 'An der Kasse',
        context: 'Auf dem Display steht „16,70 €“. Du hörst den Preis.',
        prompt: 'Welche Ansage passt genau zu 16,70 €?',
        options: [
          'sechzig Euro siebzig',
          'sechzehn Euro siebzig',
          'siebzehn Euro sechzig'
        ],
        answer: 1,
        explain: '16 = sechzehn (ohne s!), 60 = sechzig, 70 = siebzig → „sechzehn Euro siebzig“.'
      }
    ],
    test: [
      { prompt: 'Welche Zahl ist „siebenundsechzig“?', options: ['76', '67', '77'], answer: 1 },
      { prompt: 'Heute ist der 3. April = der ___ April.', options: ['dreite', 'dritte', 'dritten'], answer: 1 },
      { prompt: 'Mein Geburtstag ist am 1. Juni = am ___ Juni.', options: ['erste', 'einten', 'ersten'], answer: 2 },
      { prompt: 'Im Jahre 1998 = ___ achtundneunzig.', options: ['neunzehnhundert', 'eintausendneunhundert', 'neunzig'], answer: 0 }
    ]
  },

  {
    id: 'a1-personalpronomen',
    level: 'A1',
    group: 'Pronomen',
    title: 'Personalpronomen (Nom. · Akk. · Dat.)',
    sub: 'ich → mich → mir · du → dich → dir · er/sie/es',
    verstehen: {
      legend: 'Dunkelblau = Pronomen-Form nach Kasus',
      modes: [
        {
          label: 'Nominativ (Subjekt)',
          slots: [
            { t: 'Ich', role: 'mark' },
            { t: 'sehe dich, und', role: '' },
            { t: 'du', role: 'mark' },
            { t: 'hilfst mir.', role: '' }
          ],
          rule: 'Nominativ: ich, du, er, sie, es, wir, ihr, sie, Sie.'
        },
        {
          label: 'Akkusativ (Wen?)',
          slots: [
            { t: 'Ich sehe', role: '' },
            { t: 'dich / ihn / sie / es', role: 'mark' },
            { t: 'jeden Tag.', role: '' }
          ],
          rule: 'Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie, Sie (nach z. B. sehen, fragen, anrufen, für).'
        },
        {
          label: 'Dativ (Wem?)',
          slots: [
            { t: 'Das Buch gehört', role: '' },
            { t: 'mir / dir / ihm / ihr / ihnen.', role: 'mark' }
          ],
          rule: 'Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen (nach z. B. helfen, danken, gefallen, mit).'
        }
      ],
      trap: 'Häufige Falle: „sie / ihr / ihnen“ nicht verwechseln! „Ich helfe ihr“ (1 Frau, Dativ) vs. „Ich helfe ihnen“ (mehrere Personen, Dativ Plural) vs. „Ich helfe Ihnen“ (höflich).'
    },
    regel: [
      {
        prompt: 'Kannst du ___ bitte kurz helfen? (ich)',
        options: ['mich', 'mir', 'ich'],
        answer: 1,
        explain: '„helfen“ verlangt immer den Dativ → „mir“.'
      },
      {
        prompt: 'Kennst du meinen Bruder? — Ja, ich sehe ___ oft im Bus.',
        options: ['er', 'ihm', 'ihn'],
        answer: 2,
        explain: '„sehen“ verlangt den Akkusativ; „er“ im Akkusativ → „ihn“.'
      },
      {
        prompt: 'Frau Weber, ich schicke ___ die Unterlagen heute noch.',
        options: ['Sie', 'Ihnen', 'ihr'],
        answer: 1,
        explain: 'Höfliche Anrede „Sie“ im Dativ (Wem schicke ich etwas?) → „Ihnen“ (großgeschrieben!).'
      }
    ],
    praxis: [
      {
        who: 'Lukas, Mia und das Geschenk',
        context: 'Lukas möchte Mia ein Geschenk geben. Er spricht direkt mit Mia (du).',
        prompt: 'Welcher Satz ist richtig?',
        options: [
          'Ich schenke dich ein Buch.',
          'Ich schenke dir ein Buch.',
          'Ich schenke du ein Buch.'
        ],
        answer: 1,
        explain: '„schenken“ + Dativ (Empfänger) + Akkusativ (Sache) → „dir“.'
      },
      {
        who: 'Auf der Party',
        context: 'Du fragst deinen Freund nach dem neuen Kuchen (der Kuchen), den er gerade isst.',
        prompt: 'Wie fragst du natürlich?',
        options: [
          'Wie schmeckt er dir?',
          'Wie schmeckt ihn dich?',
          'Wie schmeckt es dir?'
        ],
        answer: 0,
        explain: '„der Kuchen“ ist maskulin → Subjekt „er“; „schmecken“ + Dativ → „dir“.'
      }
    ],
    test: [
      { prompt: 'Ich rufe ___ heute Abend an. (du)', options: ['dir', 'dich', 'du'], answer: 1 },
      { prompt: 'Wie geht es ___? (ihr)', options: ['euch', 'ihnen', 'uns'], answer: 0 },
      { prompt: 'Wo ist meine Tasche? Ich finde ___ nicht.', options: ['es', 'ihr', 'sie'], answer: 2 },
      { prompt: 'Das ist ein Geschenk für ___. (wir)', options: ['wir', 'uns', 'euch'], answer: 1 }
    ]
  },

  {
    id: 'a1-possessiv',
    level: 'A1',
    group: 'Pronomen',
    title: 'Possessivartikel (mein · dein · sein · ihr)',
    sub: 'Besitzer (Stamm) vs. Nomen (Endung)',
    verstehen: {
      legend: 'Dunkelblau = Besitzer-Stamm · Hellblau = Kasus-Endung',
      modes: [
        {
          label: 'Schritt 1: Wer besitzt?',
          slots: [
            { t: 'er/es →', role: '' },
            { t: 'sein-', role: 'mark' },
            { t: '· sie (Sg./Pl.) →', role: '' },
            { t: 'ihr-', role: 'mark' },
            { t: '· wir →', role: '' },
            { t: 'unser-', role: 'mark' }
          ],
          rule: 'Der Stamm zeigt IMMER den Besitzer (nicht das Nomen danach!): Paul hat eine Schwester → SEINE Schwester.'
        },
        {
          label: 'Schritt 2: Welches Nomen & Kasus?',
          slots: [
            { t: 'Paul sucht', role: '' },
            { t: 'sein', role: 'mark' },
            { t: 'en', role: 'conj' },
            { t: 'Schlüssel und', role: '' },
            { t: 'sein', role: 'mark' },
            { t: 'e', role: 'conj' },
            { t: 'Tasche.', role: '' }
          ],
          rule: 'Die Endung folgt genau dem Nomen dahinter (wie ein/eine/einen/einem): Mask. Akk. -en, Fem./Pl. -e, Dativ -em/-er/-en.'
        }
      ],
      trap: 'Häufige Falle: „Anna fährt mit seinem Auto“ ist FALSCH, wenn das Auto Anna gehört! Besitzerin = Anna (sie) → „mit IHREM Auto“!'
    },
    regel: [
      {
        prompt: 'Lisa hat einen Bruder. ___ Bruder wohnt in Wien.',
        options: ['Sein', 'Ihr', 'Ihre'],
        answer: 1,
        explain: 'Besitzerin = Lisa (sie) → Stamm „ihr-“; „der Bruder“ (mask. Nom.) hat keine Endung → „Ihr Bruder“.'
      },
      {
        prompt: 'Tom hat eine Katze. Er füttert ___ Katze jeden Morgen.',
        options: ['seine', 'seinen', 'ihre'],
        answer: 0,
        explain: 'Besitzer = Tom (er) → Stamm „sein-“; „die Katze“ (fem. Akk.) → Endung -e → „seine Katze“.'
      },
      {
        prompt: 'Wir fahren morgen zu ___ Großeltern (Pl., Dativ).',
        options: ['unsere', 'unserem', 'unseren'],
        answer: 2,
        explain: '„zu“ verlangt Dativ; Plural Dativ hat die Endung „-en“ → „unseren Großeltern“.'
      }
    ],
    praxis: [
      {
        who: 'Am Flughafen',
        context: 'Du sprichst höflich mit einer fremden Kundin (Sie) über ihren Pass (der Pass).',
        prompt: 'Wie fragst du richtig?',
        options: [
          'Darf ich bitte Ihren Pass sehen?',
          'Darf ich bitte Ihren Pass sehen? / Dein Pass?',
          'Darf ich bitte Ihre Pass sehen?'
        ],
        answer: 0,
        explain: 'Höflich „Sie“ → „Ihr-“ (großgeschrieben) + „der Pass“ im Akkusativ → „Ihren Pass“.'
      },
      {
        who: 'Familienfoto zeigen',
        context: 'Markus zeigt ein Foto von seiner Mutter und spricht über sich selbst.',
        prompt: 'Welcher Satz stimmt, wenn er über das Auto SEINER MUTTER spricht?',
        options: [
          'Das ist meine Mutter, und daneben steht sein Auto.',
          'Das ist meine Mutter, und daneben steht ihr Auto.',
          'Das ist mein Mutter, und daneben steht ihre Auto.'
        ],
        answer: 1,
        explain: 'Das Auto gehört der Mutter (sie → „ihr-“); „das Auto“ (Neutrum Nom.) → „ihr Auto“.'
      }
    ],
    test: [
      { prompt: 'Ich wohne mit ___ Bruder in einer WG.', options: ['meinen', 'meinem', 'mein'], answer: 1 },
      { prompt: 'Maria sucht ___ Schlüssel (mask. Sg.).', options: ['seinen', 'ihre', 'ihren'], answer: 2 },
      { prompt: 'Kinder, vergesst ___ Jacken (Pl.) nicht!', options: ['eure', 'euer', 'ihre'], answer: 0 },
      { prompt: 'Paul besucht heute ___ Tante.', options: ['ihre', 'seine', 'seinen'], answer: 1 }
    ]
  },

  {
    id: 'a2-welche-diese',
    level: 'A2',
    group: 'Pronomen',
    title: 'welche- & diese- (Frage & Hinweis)',
    sub: 'Gleiche Endungen wie der/die/das · welch- / dies-',
    verstehen: {
      legend: 'Dunkelblau = bestimmte Artikel-Endung',
      modes: [
        {
          label: 'Frage: welch-?',
          slots: [
            { t: 'Welch', role: '' },
            { t: 'en', role: 'mark' },
            { t: 'Pullover nimmst du? —', role: '' },
            { t: 'Dies', role: '' },
            { t: 'en', role: 'mark' },
            { t: 'blauen!', role: '' }
          ],
          rule: '„welch-“ und „dies-“ tragen genau die Endung von der/die/das: der→-er, die→-e, das→-es, den→-en, dem→-em.'
        },
        {
          label: 'Im Dativ',
          slots: [
            { t: 'Mit', role: 'conj' },
            { t: 'welchem', role: 'mark' },
            { t: 'Zug fährst du? — Mit', role: '' },
            { t: 'diesem', role: 'mark' },
            { t: 'hier.', role: '' }
          ],
          rule: 'Nach Dativ-Präpositionen (mit, in, aus, zu): mask./neutr. → -em, fem. → -er, Plural → -en.'
        }
      ],
      trap: 'Häufige Falle: Bei Neutrum (das Kleid) heißt es „welches Kleid / dieses Kleid“ — NICHT „welch Kleid“ oder „dieser Kleid“!'
    },
    regel: [
      {
        prompt: '___ Mantel gefällt dir besser? — ___ graue Mantel.',
        options: ['Welchen / Diesen', 'Welcher / Dieser', 'Welches / Dieses'],
        answer: 1,
        explain: '„der Mantel“ ist Subjekt von „gefallen“ (Nominativ mask.) → „Welcher / Dieser“.'
      },
      {
        prompt: 'In ___ Stadt wohnst du? — In ___ Stadt hier auf der Karte.',
        options: ['welche / diese', 'welchem / diesem', 'welcher / dieser'],
        answer: 2,
        explain: '„in + Wo?“ verlangt Dativ; „die Stadt“ (fem. Dativ) → „welcher / dieser“.'
      },
      {
        prompt: '___ Schuhe (Pl.) ziehst du heute an? — ___ schwarzen.',
        options: ['Welche / Diese', 'Welchen / Diesen', 'Welcher / Dieser'],
        answer: 0,
        explain: 'Plural Akkusativ = „die“ → Endung „-e“ → „Welche / Diese“.'
      }
    ],
    praxis: [
      {
        who: 'Im Bekleidungsgeschäft',
        context: 'Vor dir liegen drei Hemden (das Hemd). Die Verkäuferin fragt dich nach deiner Wahl.',
        prompt: 'Wie antwortest du richtig, während du auf ein Hemd zeigst?',
        options: [
          'Ich probiere diesen Hemd gern an.',
          'Ich probiere dieses Hemd gern an.',
          'Ich probiere dieser Hemd gern an.'
        ],
        answer: 1,
        explain: '„das Hemd“ ist Neutrum (Akkusativ = das) → „dieses Hemd“.'
      },
      {
        who: 'Am Bahnhof',
        context: 'Du bist unsicher, auf welchem Gleis (das Gleis) der Zug abfährt.',
        prompt: 'Wie fragst du den Schaffner korrekt?',
        options: [
          'Von welchem Gleis fährt der ICE ab?',
          'Von welches Gleis fährt der ICE ab?',
          'Von welchen Gleis fährt der ICE ab?'
        ],
        answer: 0,
        explain: '„von“ verlangt immer Dativ; „das Gleis“ (Neutrum Dativ) → „welchem Gleis“.'
      }
    ],
    test: [
      { prompt: '___ Film (der Film) schauen wir heute?', options: ['Welcher', 'Welchen', 'Welchem'], answer: 1 },
      { prompt: '___ Tasche (die Tasche) gehört dir?', options: ['Welche', 'Welcher', 'Welches'], answer: 0 },
      { prompt: 'Mit ___ Bus fährst du zur Arbeit?', options: ['welchen', 'welcher', 'welchem'], answer: 2 },
      { prompt: '___ Handy (das Handy) ist sehr schnell.', options: ['Dieser', 'Dieses', 'Diesen'], answer: 1 }
    ]
  },

  {
    id: 'a2-reflexiv',
    level: 'A2',
    group: 'Pronomen',
    title: 'Reflexivpronomen (mich · dich · sich · mir)',
    sub: 'Akkusativ (Standard) vs. Dativ (mit zweitem Objekt)',
    verstehen: {
      legend: 'Dunkelblau = Reflexivpronomen · Hellblau = zweites Objekt',
      modes: [
        {
          label: 'Standard: Akkusativ',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'beeile', role: 'verb' },
            { t: 'mich.', role: 'mark' },
            { t: '· Er freut', role: '' },
            { t: 'sich', role: 'mark' },
            { t: 'auf Urlaub.', role: '' }
          ],
          rule: 'Meistens steht das Reflexivpronomen im Akkusativ: mich, dich, sich, uns, euch, sich.'
        },
        {
          label: 'Mit Körperteil/Objekt: Dativ!',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'wasche', role: 'verb' },
            { t: 'mir', role: 'mark' },
            { t: 'die Hände.', role: 'conj' }
          ],
          rule: 'Kommt ein zweites Akkusativ-Objekt dazu („die Hände“), wechseln „mich → mir“ und „dich → dir“ in den Dativ!'
        }
      ],
      trap: 'Häufige Falle: „Ich wasche mich“ (kein weiteres Objekt = Akk.), ABER „Ich wasche mir die Haare“ („die Haare“ = Akk., also „mir“ = Dativ!).'
    },
    regel: [
      {
        prompt: 'Beeil ___! Der Zug fährt in fünf Minuten ab.',
        options: ['dir', 'dich', 'sich'],
        answer: 1,
        explain: '„sich beeilen“ hat kein weiteres Objekt → Akkusativ „dich“.'
      },
      {
        prompt: 'Ich putze ___ jeden Abend die Zähne.',
        options: ['mich', 'mir', 'sich'],
        answer: 1,
        explain: '„die Zähne“ ist schon Akkusativ-Objekt → das Reflexivpronomen steht im Dativ: „mir“.'
      },
      {
        prompt: 'Am Wochenende treffen wir ___ im Café.',
        options: ['sich', 'euch', 'uns'],
        answer: 2,
        explain: 'Bei „wir“ lautet das Reflexivpronomen immer „uns“.'
      }
    ],
    praxis: [
      {
        who: 'Morgens im Bad',
        context: 'Du willst sagen, dass du eine warme Jacke anziehst (zwei Objekte: du + die Jacke).',
        prompt: 'Welcher Satz ist grammatisch korrekt?',
        options: [
          'Es ist kalt, ich ziehe mich eine Jacke an.',
          'Es ist kalt, ich ziehe mir eine Jacke an.',
          'Es ist kalt, ich ziehe sich eine Jacke an.'
        ],
        answer: 1,
        explain: '„Ich“ ist das Subjekt (Nominativ). Was ziehe ich an? Eine Jacke (Akkusativ). Wem ziehe ich sie an? Mir (Dativ). Ich ziehe mich an. → Ich ziehe mir eine Jacke an.'
      },
      {
        who: 'Im Büro',
        context: 'Deine Kollegin Anna ärgert sich über den defekten Drucker.',
        prompt: 'Wie berichtest du darüber?',
        options: [
          'Anna ärgert ihr über den Drucker.',
          'Anna ärgert sie über den Drucker.',
          'Anna ärgert sich über den Drucker.'
        ],
        answer: 2,
        explain: 'In der 3. Person (er/sie/es/sie/Sie) heißt das Reflexivpronomen IMMER „sich“!'
      }
    ],
    test: [
      { prompt: 'Ich interessiere ___ sehr für Musik.', options: ['mir', 'mich', 'sich'], answer: 1 },
      { prompt: 'Hast du ___ schon die Hände gewaschen?', options: ['dich', 'dir', 'sich'], answer: 1 },
      { prompt: 'Wir freuen ___ auf das Konzert.', options: ['sich', 'euch', 'uns'], answer: 2 },
      { prompt: 'Er setzt ___ auf das Sofa.', options: ['ihn', 'ihm', 'sich'], answer: 2 }
    ]
  },

  {
    id: 'a2-verben-akk-dat',
    level: 'A2',
    group: 'Verben & Zeiten',
    title: 'Verben mit Akkusativ & Dativ',
    sub: 'Reine Dativ-Verben (helfen, danken, gehören) vs. Akkusativ-Verben',
    verstehen: {
      legend: 'Dunkelblau = Verb bestimmt den Kasus',
      modes: [
        {
          label: 'Reine Dativ-Verben',
          slots: [
            { t: 'helfen, danken, gefallen, gehören, passen, schmecken', role: 'verb' },
            { t: '→', role: '' },
            { t: 'dem Freund / mir', role: 'mark' }
          ],
          rule: 'Etwa 15 wichtige Alltagsverben verlangen IMMER den Dativ — auch ohne zweites Objekt!'
        },
        {
          label: 'Typische Akkusativ-Verben',
          slots: [
            { t: 'fragen, anrufen, besuchen, suchen, treffen, bezahlen', role: 'verb' },
            { t: '→', role: '' },
            { t: 'den Freund / mich', role: 'mark' }
          ],
          rule: 'Die große Mehrheit deutscher Verben braucht den Akkusativ — z. B. „Ich frage den Lehrer“ (NICHT: dem Lehrer!).'
        }
      ],
      trap: 'Häufige Falle: „anrufen“ und „fragen“ stehen im Deutschen mit AKKUSATIV („Ich rufe dich an / Ich frage den Arzt“), „antworten“ aber mit DATIV („Ich antworte dir“).'
    },
    regel: [
      {
        prompt: 'Schmeckt ___ die Suppe? (der Gast)',
        options: ['den Gast', 'dem Gast', 'der Gast'],
        answer: 1,
        explain: '„schmecken“ ist ein reines Dativ-Verb → „dem Gast“.'
      },
      {
        prompt: 'Ich muss heute noch ___ Chef anrufen.',
        options: ['dem', 'den', 'der'],
        answer: 1,
        explain: '„anrufen“ verlangt den Akkusativ → „den Chef“.'
      },
      {
        prompt: 'Wem gehört das Fahrrad? — Es gehört ___ Nachbarin.',
        options: ['die', 'den', 'der'],
        answer: 2,
        explain: '„gehören“ verlangt immer Dativ; „die Nachbarin“ (fem.) → „der Nachbarin“.'
      }
    ],
    praxis: [
      {
        who: 'Im Schuhgeschäft',
        context: 'Du probierst neue Schuhe an. Sie drücken nicht und sehen gut aus.',
        prompt: 'Welcher Satz ist völlig korrekt?',
        options: [
          'Die Schuhe passen mich sehr gut und gefallen mich.',
          'Die Schuhe passen mir sehr gut und gefallen mir.',
          'Die Schuhe passen ich sehr gut.'
        ],
        answer: 1,
        explain: 'Sowohl „passen“ als auch „gefallen“ verlangen zwingend den Dativ → „mir“.'
      },
      {
        who: 'Nachricht schreiben',
        context: 'Dein Kollege hat dir eine Frage geschickt. Du schreibst zurück.',
        prompt: 'Welche Aussage ist grammatisch richtig?',
        options: [
          'Ich antworte den Kollegen sofort.',
          'Ich antworte dem Kollegen sofort.',
          'Ich frage dem Kollegen sofort.'
        ],
        answer: 1,
        explain: '„antworten“ + Dativ („dem Kollegen“), während „fragen“ Akkusativ braucht.'
      }
    ],
    test: [
      { prompt: 'Wir gratulieren ___ Freund zum Geburtstag.', options: ['den', 'dem', 'der'], answer: 1 },
      { prompt: 'Sie besucht heute ___ Großvater.', options: ['ihren', 'ihrem', 'ihr'], answer: 0 },
      { prompt: 'Das rote Kleid steht ___ ausgezeichnet!', options: ['dich', 'du', 'dir'], answer: 2 },
      { prompt: 'Entschuldigung, darf ich ___ etwas fragen?', options: ['Ihnen', 'Sie', 'Ihr'], answer: 1 }
    ]
  },

  {
    id: 'a2-praepositionen',
    level: 'A2',
    group: 'Präpositionen',
    title: 'Präpositionen A1–A2 (Akk. & Dat.)',
    sub: 'für/ohne/durch/gegen/um (Akk.) · mit/nach/aus/zu/von/bei/seit (Dat.)',
    verstehen: {
      legend: 'Dunkelblau = Präposition + fester Kasus',
      modes: [
        {
          label: 'Immer Akkusativ (FUDGO)',
          slots: [
            { t: 'für, um, durch, gegen, ohne', role: 'conj' },
            { t: '+', role: '' },
            { t: 'den Park / einen Freund', role: 'mark' }
          ],
          rule: 'Merksatz FUDGO (für, um, durch, gegen, ohne) verlangt IMMER den Akkusativ.'
        },
        {
          label: 'Immer Dativ',
          slots: [
            { t: 'aus, bei, mit, nach, seit, von, zu', role: 'conj' },
            { t: '+', role: '' },
            { t: 'dem Arzt / der Arbeit / dem Bahnhof', role: 'mark' }
          ],
          rule: 'Diese sieben häufigen Präpositionen stehen IMMER im Dativ (oft verschmolzen: zum, zur, beim, vom).'
        },
        {
          label: 'Wohin? nach vs. zu vs. in',
          slots: [
            { t: 'nach Berlin', role: 'mark' },
            { t: '·', role: '' },
            { t: 'zum Arzt / zu Lisa', role: 'mark' },
            { t: '·', role: '' },
            { t: 'in die Türkei / ins Kino', role: 'mark' }
          ],
          rule: 'Städte & Länder ohne Artikel → „nach“; Personen & Institutionen → „zu“; Länder mit Artikel & Gebäude → „in“.'
        }
      ],
      trap: 'Häufige Falle: „Ich gehe nach Arzt“ oder „nach Hause“ verwechseln! Zu Personen/Orten sagt man „zum Arzt“, aber „nach Hause“ (Wohin?) und „zu Hause“ (Wo?).'
    },
    regel: [
      {
        prompt: 'Ich gehe nicht ohne ___ Regenschirm raus.',
        options: ['meinem', 'meinen', 'mein'],
        answer: 1,
        explain: '„ohne“ verlangt immer Akkusativ → „meinen Regenschirm“ (mask.).'
      },
      {
        prompt: 'Wir wohnen schon seit ___ Jahr in München.',
        options: ['ein', 'einen', 'einem'],
        answer: 2,
        explain: '„seit“ verlangt immer Dativ; „das Jahr“ → „einem Jahr“.'
      },
      {
        prompt: 'Am Samstag fahre ich ___ meiner Oma und danach ___ Köln.',
        options: ['nach / zu', 'zu / nach', 'bei / in'],
        answer: 1,
        explain: 'Zu Personen → „zu meiner Oma“; zu Städten ohne Artikel → „nach Köln“.'
      }
    ],
    praxis: [
      {
        who: 'Am Telefon · Wo bist du?',
        context: 'Du bist gerade in der Arztpraxis im Wartezimmer (du bewegst dich nicht mehr dorthin).',
        prompt: 'Was antwortest du richtig?',
        options: [
          'Ich bin gerade zum Arzt.',
          'Ich bin gerade beim Arzt.',
          'Ich bin gerade nach dem Arzt.'
        ],
        answer: 1,
        explain: 'Wo? (Position bei einer Person) = „beim Arzt“ (bei + dem). „zum Arzt“ bedeutet Wohin (Richtung).'
      },
      {
        who: 'Nach dem Feierabend',
        context: 'Du verlässt das Büro und machst dich auf den Weg in deine Wohnung.',
        prompt: 'Welcher Satz beschreibt deine Bewegung richtig?',
        options: [
          'Ich gehe jetzt zu Hause.',
          'Ich gehe jetzt nach Hause.',
          'Ich gehe jetzt bei Hause.'
        ],
        answer: 1,
        explain: 'Bewegung Richtung Wohnung = „nach Hause“; bereits dort sein = „zu Hause“.'
      }
    ],
    test: [
      { prompt: 'Das Geschenk ist für ___ Vater.', options: ['meinem', 'meinen', 'mein'], answer: 1 },
      { prompt: 'Er kommt gerade aus ___ Supermarkt.', options: ['den', 'der', 'dem'], answer: 2 },
      { prompt: 'Im Sommer fliegen wir in ___ Schweiz.', options: ['die', 'der', 'nach'], answer: 0 },
      { prompt: 'Wir spazieren gemütlich durch ___ Stadtpark.', options: ['dem', 'der', 'den'], answer: 2 }
    ]
  }
);
