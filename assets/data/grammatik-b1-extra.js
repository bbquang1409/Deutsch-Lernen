/* ==========================================================================
   Deutsch Studio v2 — Grammatik Trainer Data: B1 Ergänzungsmodule (15 Module)
   4-Stage Anti-Rote Model per Topic:
     1. Verstehen (interactive visual contrast + common trap)
     2. Nach Regel (targeted rule-mechanism checks)
     3. Echte Praxis (real-life situations requiring meaning + logic + form)
     4. Schnelltest (4 unassisted quick-check items)
   ========================================================================== */
(window.DL_GRAMMATIK = window.DL_GRAMMATIK || []).push(
  /* ═══════════════════════════════════════════════════════════════════════
     1. Adjektive: Komparativ & Superlativ
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-adjektiv-steigerung',
    level: 'B1',
    group: 'Adjektive & Nomen',
    title: 'Adjektive: Komparativ & Superlativ',
    sub: 'Vergleiche (als vs. wie) · unregelmäßige Formen (gut/viel/gern)',
    verstehen: {
      legend: 'Dunkelblau = Steigerungsform · Hellblau = Vergleichswort',
      modes: [
        {
          label: 'Gleichheit (so … wie)',
          slots: [
            { t: 'Der Zug ist', role: '' },
            { t: 'genauso', role: 'conj' },
            { t: 'schnell', role: 'mark' },
            { t: 'wie', role: 'conj' },
            { t: 'das Auto.', role: '' }
          ],
          rule: 'Bei Gleichheit steht die Grundform (Positiv) mit „(genau)so … wie“. Niemals „als“ bei Gleichheit!'
        },
        {
          label: 'Komparativ (-er + als)',
          slots: [
            { t: 'Die neue Wohnung ist', role: '' },
            { t: 'größer', role: 'mark' },
            { t: 'und', role: '' },
            { t: 'besser', role: 'mark' },
            { t: 'als', role: 'conj' },
            { t: 'die alte.', role: '' }
          ],
          rule: 'Komparativ = Stamm + -er (oft mit Umlaut: alt → älter, groß → größer) + „als“. Unregelmäßig: gut → besser, viel → mehr, gern → lieber, hoch → höher.'
        },
        {
          label: 'Superlativ (am -sten / der -ste)',
          slots: [
            { t: 'Dieses Café ist', role: '' },
            { t: 'am beliebtesten', role: 'mark' },
            { t: 'und hat den', role: '' },
            { t: 'besten', role: 'mark' },
            { t: 'Kaffee.', role: '' }
          ],
          rule: 'Prädikativ/adverbial: „am …-(e)sten“ (am lautesten, am liebsten). Vor einem Nomen: bestimmter Artikel + Superlativ + Adjektivendung (der beste Film).'
        }
      ],
      trap: 'Häufige Falle: „als“ steht nur nach dem Komparativ (schneller als), „wie“ bei Gleichheit (so schnell wie). Und es heißt „mehr“ / „am meisten“ (nicht: vieler) sowie „höher“ ohne c (nicht: hocher).'
    },
    regel: [
      {
        prompt: 'Im Winter sind die Tage deutlich ___ im Sommer.',
        options: ['kürzer wie', 'kürzer als', 'kurzer als'],
        answer: 1,
        explain: '„kurz“ bekommt im Komparativ einen Umlaut (kürzer) und verbindet sich bei Ungleichheit mit „als“.'
      },
      {
        prompt: 'Ich trinke gern Tee, aber morgens trinke ich noch ___ Kaffee.',
        options: ['gerner', 'am liebsten', 'lieber'],
        answer: 2,
        explain: 'Unregelmäßiger Komparativ von „gern“ ist „lieber“ (Superlativ: am liebsten).'
      },
      {
        prompt: 'Welcher Berg ist in Deutschland ___ ?',
        options: ['am höchsten', 'am höhsten', 'der höherste'],
        answer: 0,
        explain: 'Bei „hoch“ fehlt das „c“ im Komparativ (höher), aber im Superlativ kommt es zurück: „am höchsten“.'
      }
    ],
    praxis: [
      {
        who: 'Handy-Vergleich im Elektronikmarkt',
        context: 'Modell A kostet 400 € (Akku: 20 Std.). Modell B kostet 400 € (Akku: 14 Std.).',
        prompt: 'Welche Aussage der Beraterin stimmt inhaltlich UND grammatisch?',
        options: [
          'Modell A ist teurer als Modell B, aber sein Akku hält genauso lange.',
          'Modell A ist genauso teuer wie Modell B, aber sein Akku hält länger.',
          'Modell A ist so teuer als Modell B, und sein Akku hält am längsten.'
        ],
        answer: 1,
        explain: 'Beide kosten 400 € → Gleichheit mit „genauso teuer wie“. Der Akku von Modell A hält länger (20 Std. > 14 Std.).'
      },
      {
        who: 'Umfrage im Büro',
        context: 'Drei Kolleginnen nennen ihren Arbeitsweg: Nina fährt 15 Min., Sara 35 Min., Laura 50 Min.',
        prompt: 'Welcher Satz fasst das Ergebnis korrekt zusammen?',
        options: [
          'Nina hat den kürzesten Arbeitsweg, und Laura fährt länger als Sara.',
          'Sara hat den kürzeren Arbeitsweg als Nina, aber Laura fährt am weitesten.',
          'Laura fährt am meisten lange, während Nina so kurz wie Sara fährt.'
        ],
        answer: 0,
        explain: '15 Min. ist „der kürzeste Arbeitsweg“ (Akk.: den kürzesten), und 50 Min. > 35 Min. → Laura fährt länger als Sara.'
      }
    ],
    test: [
      {
        prompt: '1. Seit dem Umzug habe ich ___ Zeit für meine Hobbys als früher.',
        options: ['vieler', 'mehr', 'am meisten'],
        answer: 1
      },
      {
        prompt: '2. Dieser Koffer ist fast genauso schwer ___ deiner.',
        options: ['als', 'wie', 'denn'],
        answer: 1
      },
      {
        prompt: '3. Von allen Teilnehmern hat Jonas ___ gesprochen.',
        options: ['am deutlichsten', 'am deutlichste', 'der deutlichste'],
        answer: 0
      },
      {
        prompt: '4. Der neue Film hat mir viel ___ gefallen als das Buch.',
        options: ['guter', 'am besten', 'besser'],
        answer: 2
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     2. Adjektivdeklination (Nom. · Akk. · Dat.)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-adjektivdeklination',
    level: 'B1',
    group: 'Adjektive & Nomen',
    title: 'Adjektivdeklination (Nom. · Akk. · Dat.)',
    sub: 'Nach bestimmtem, unbestimmtem Artikel & Nullartikel',
    verstehen: {
      legend: 'Dunkelblau = Artikelsignal + Adjektivendung',
      modes: [
        {
          label: 'Nach bestimmtem Artikel (schwach)',
          slots: [
            { t: 'Der', role: 'conj' },
            { t: 'neue', role: 'mark' },
            { t: 'Kollege hilft', role: '' },
            { t: 'dem', role: 'conj' },
            { t: 'jungen', role: 'mark' },
            { t: 'Praktikanten.', role: '' }
          ],
          rule: 'Zeigt der bestimmte Artikel (der/die/das/dieser) den Kasus schon klar, bekommt das Adjektiv nur -e (Nom. Sg., Akk. Fem./Neutr.) oder sonst überall -en!'
        },
        {
          label: 'Nach unbestimmtem Artikel (gemischt)',
          slots: [
            { t: 'Ein', role: 'conj' },
            { t: 'alter', role: 'mark' },
            { t: 'Freund kauft', role: '' },
            { t: 'ein', role: 'conj' },
            { t: 'kleines', role: 'mark' },
            { t: 'Haus.', role: '' }
          ],
          rule: 'Bei „ein/kein/mein“ fehlt im Nom. Mask. (-er) und Nom./Akk. Neutr. (-es) das Signal am Artikel → das Adjektiv übernimmt die Endung! Im Dativ immer -en.'
        },
        {
          label: 'Ohne Artikel (stark)',
          slots: [
            { t: 'Mit', role: '' },
            { t: 'kaltem', role: 'mark' },
            { t: 'Wasser und', role: '' },
            { t: 'frischen', role: 'mark' },
            { t: 'Kräutern.', role: '' }
          ],
          rule: 'Steht gar kein Artikel vor dem Nomen, trägt das Adjektiv selbst die Artikel-Endung (der→-er, das→-es, dem→-em, den Pl.→-en).'
        }
      ],
      trap: 'Häufige Falle: Im Plural nach „alle/die/meine/keine“ endet das Adjektiv IMMER auf -en („alle netten Leute“). Steht kein Artikel davor, heißt es im Nom./Akk. Plural -e („nette Leute“).'
    },
    regel: [
      {
        prompt: 'Wir suchen eine ___ Wohnung in einer ___ Straße.',
        options: ['ruhigen / zentrale', 'ruhige / zentralen', 'ruhige / zentrale'],
        answer: 1,
        explain: 'Akkusativ Fem. nach „eine“ → „ruhige“; Dativ Fem. nach „in einer“ → „zentralen“ (im Dativ nach Artikel immer -en).'
      },
      {
        prompt: 'Zum Frühstück trinke ich gern ___ Kaffee mit ___ Milch.',
        options: ['schwarzen / warmer', 'schwarzer / warmen', 'schwarzen / warme'],
        answer: 0,
        explain: 'Nullartikel: „der Kaffee“ im Akk. → „schwarzen“ (-en); „die Milch“ nach „mit“ (Dativ Fem.) → „warmer“ (-er).'
      },
      {
        prompt: 'Das ___ Fahrrad gehört meinem ___ Bruder.',
        options: ['blauen / jüngerer', 'blaues / jüngeren', 'blaue / jüngeren'],
        answer: 2,
        explain: 'Nach „das“ (Nom. Neutr.) reicht -e („blaue“). Nach „meinem“ (Dativ Mask.) steht immer -en („jüngeren“).'
      }
    ],
    praxis: [
      {
        who: 'Fundbüro am Bahnhof',
        context: 'Du hast deinen Schirm verloren: schwarz, groß, mit einem Griff aus Holz (der Griff).',
        prompt: 'Welche Beschreibung ist sprachlich vollkommen korrekt?',
        options: [
          'Ich suche einen großen schwarzen Regenschirm mit einem braunen Holzgriff.',
          'Ich suche einen großer schwarzer Regenschirm mit einem brauner Holzgriff.',
          'Ich suche ein großes schwarzes Regenschirm mit einem braunem Holzgriff.'
        ],
        answer: 0,
        explain: '„der Regenschirm“ im Akk. Mask. → „einen großen schwarzen“; „der Griff“ im Dat. Mask. nach „einem“ → „braunen“.'
      },
      {
        who: 'Speisekarte richtig bestellen',
        context: 'Du möchtest Salat (der Salat, Akk.) ohne Artikel und Wasser (das Wasser, Akk.) ohne Artikel bestellen.',
        prompt: 'Wie bestellst du grammatisch sauber beim Kellner?',
        options: [
          'Ich nehme bitte gemischter Salat und stilles Wasser.',
          'Ich nehme bitte gemischten Salat und stilles Wasser.',
          'Ich nehme bitte gemischten Salat und stillen Wasser.'
        ],
        answer: 1,
        explain: 'Ohne Artikel übernimmt das Adjektiv das Akkusativ-Signal: „den → gemischten Salat“ und „das → stilles Wasser“.'
      }
    ],
    test: [
      {
        prompt: '1. In dem ___ Park stehen viele ___ Bäume.',
        options: ['großen / alte', 'großem / alten', 'großen / alten'],
        answer: 0
      },
      {
        prompt: '2. Er hat sich ein ___ Hemd für das Vorstellungsgespräch gekauft.',
        options: ['weiße', 'weißes', 'weißen'],
        answer: 1
      },
      {
        prompt: '3. Bei ___ Wetter bleiben die meisten Menschen lieber zu Hause.',
        options: ['schlechtem', 'schlechten', 'schlechtes'],
        answer: 0
      },
      {
        prompt: '4. Kennst du den ___ Nachbarn aus dem dritten Stock?',
        options: ['freundlicher', 'freundliche', 'freundlichen'],
        answer: 2
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     3. Genitiv (Besitz & Präpositionen)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-genitiv',
    level: 'B1',
    group: 'Adjektive & Nomen',
    title: 'Genitiv (Besitz & Präpositionen)',
    sub: 'des/der + -(e)s · wegen · trotz · während · statt',
    verstehen: {
      legend: 'Dunkelblau = Genitiv-Signal · Hellblau = Präposition',
      modes: [
        {
          label: 'Genitivattribut (Wessen?)',
          slots: [
            { t: 'Die Meinung', role: '' },
            { t: 'des Lehrers', role: 'mark' },
            { t: 'und die Geduld', role: '' },
            { t: 'der Eltern', role: 'mark' },
            { t: 'sind wichtig.', role: '' }
          ],
          rule: 'Maskulin/Neutrum: des/eines + Nomen mit -(e)s (des Tages, eines Kindes). Feminin/Plural: der/einer (ohne -s am Nomen).'
        },
        {
          label: 'Genitivpräpositionen',
          slots: [
            { t: 'Wegen', role: 'conj' },
            { t: 'des starken Regens', role: 'mark' },
            { t: 'fällt das Konzert aus.', role: '' }
          ],
          rule: 'Die vier wichtigsten B1-Präpositionen mit Genitiv: wegen (Grund), trotz (Gegengrund), während (Zeitraum), (an)statt (Alternative).'
        }
      ],
      trap: 'Häufige Falle: Bei „des/eines“ wird oft das -(e)s am Nomen vergessen! Kurze Nomen und Nomen auf -s/-z/-x bekommen meist -es („des Busses“, „des Platzes“). Adjektive im Genitiv nach Artikel enden immer auf -en.'
    },
    regel: [
      {
        prompt: '___ des langen Staus kamen wir zwanzig Minuten zu spät.',
        options: ['Trotz', 'Wegen', 'Statt'],
        answer: 1,
        explain: 'Der Stau ist der Grund für die Verspätung → „Wegen“ (+ Genitiv: des langen Staus).'
      },
      {
        prompt: '___ der Prüfung dürfen keine Handys auf dem Tisch liegen.',
        options: ['Während', 'Wegen', 'Trotz'],
        answer: 0,
        explain: 'Zeitdauer („in der Zeit von …“) verlangt die Präposition „während“ (+ Genitiv Fem.: der Prüfung).'
      },
      {
        prompt: 'Das Büro ___ liegt direkt neben dem Eingang.',
        options: ['des neuen Chef', 'des neuen Chefs', 'dem neuen Chef'],
        answer: 1,
        explain: 'Maskulines Nomen im Genitiv: „des“ + Adjektiv „neuen“ + Nomen mit -s („Chefs“).'
      }
    ],
    praxis: [
      {
        who: 'Durchsage am Flughafen',
        context: 'Es gibt starken Nebel. Trotzdem startet das Flugzeug ausnahmsweise genau nach Plan.',
        prompt: 'Welche Durchsage passt inhaltlich UND grammatisch genau zu dieser Situation?',
        options: [
          'Wegen des starken Nebels startet unser Flug heute pünktlich.',
          'Trotz des starken Nebels startet unser Flug heute pünktlich.',
          'Trotz dem starken Nebel startet unser Flug heute pünktlich.'
        ],
        answer: 1,
        explain: 'Inhaltlich ist es ein Gegengrund (Nebel ↔ pünktlich) → „Trotz“, und standardsprachlich steht Genitiv: „des starken Nebels“.'
      },
      {
        who: 'Gesundheits-Tipp in einer Zeitschrift',
        context: 'Man sollte nicht mit dem Aufzug fahren, sondern lieber die Treppe nehmen.',
        prompt: 'Wie formuliert man diese Empfehlung stilistisch sauber mit Genitiv?',
        options: [
          'Statt des Aufzugs sollte man öfter die Treppe nehmen.',
          'Während des Aufzugs sollte man öfter die Treppe nehmen.',
          'Statt des Aufzug sollte man öfter die Treppe nehmen.'
        ],
        answer: 0,
        explain: '„Statt“ drückt die Alternative aus, und „der Aufzug“ braucht im Genitiv das -s: „des Aufzugs“.'
      }
    ],
    test: [
      {
        prompt: '1. Am Ende ___ waren alle Teilnehmer sehr zufrieden.',
        options: ['des Kurses', 'dem Kurs', 'des Kurs'],
        answer: 0
      },
      {
        prompt: '2. ___ seiner Erkältung hat er an dem Meeting teilgenommen.',
        options: ['Wegen', 'Während', 'Trotz'],
        answer: 2
      },
      {
        prompt: '3. Die Qualität ___ hat sich in diesem Jahr deutlich verbessert.',
        options: ['die Produkte', 'der Produkte', 'den Produkten'],
        answer: 1
      },
      {
        prompt: '4. ___ eines teuren Hotels haben wir eine kleine Ferienwohnung gemietet.',
        options: ['Statt', 'Trotz', 'Während'],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     4. N-Deklination (schwache Nomen)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-n-deklination',
    level: 'B1',
    group: 'Adjektive & Nomen',
    title: 'N-Deklination (schwache Nomen)',
    sub: 'der Mensch · der Student · der Kollege → -n/-en außer Nom. Sg.',
    verstehen: {
      legend: 'Dunkelblau = N-Deklination (Endung -n / -en)',
      modes: [
        {
          label: 'Nominativ Singular (Grundform)',
          slots: [
            { t: 'Der', role: 'conj' },
            { t: 'Kollege', role: 'mark' },
            { t: 'und der', role: '' },
            { t: 'Student', role: 'mark' },
            { t: 'warten draußen.', role: '' }
          ],
          rule: 'Im Nominativ Singular steht die normale Grundform ohne Extra-Endung.'
        },
        {
          label: 'Akkusativ / Dativ / Genitiv',
          slots: [
            { t: 'Ich frage den', role: '' },
            { t: 'Kollegen,', role: 'mark' },
            { t: 'helfe dem', role: '' },
            { t: 'Studenten', role: 'mark' },
            { t: 'und kenne den Namen des', role: '' },
            { t: 'Nachbarn.', role: 'mark' }
          ],
          rule: 'Fast alle Nomen der N-Deklination sind maskulin (oft Personen/Tiere auf -e, -ent, -ant, -ist, -oge, z. B. Kunde, Praktikant, Journalist, Polizist, Mensch, Herr → Herrn).'
        }
      ],
      trap: 'Häufige Falle: „der Name“ und „das Herz“ haben im Genitiv zusätzlich -s („des Namens“, „des Herzens“). Und bei „Herr“ heißt es im Singular nur -n („Herrn Müller“), im Plural -en („die Herren“).'
    },
    regel: [
      {
        prompt: 'Hast du schon mit unserem neuen ___ gesprochen?',
        options: ['Nachbar', 'Nachbarn', 'Nachbars'],
        answer: 1,
        explain: '„der Nachbar“ gehört zur N-Deklination → nach „mit“ (Dativ) heißt es „Nachbarn“.'
      },
      {
        prompt: 'Der Arzt untersucht den ___ sehr sorgfältig.',
        options: ['Patient', 'Patients', 'Patienten'],
        answer: 2,
        explain: 'Maskuline Nomen auf -ent (der Patient) bekommen im Akkusativ die Endung -en: „den Patienten“.'
      },
      {
        prompt: 'Können Sie mir bitte die Telefonnummer von ___ Weber geben?',
        options: ['Herr', 'Herrn', 'Herren'],
        answer: 1,
        explain: 'Im Dativ Singular bekommt „Herr“ die Endung -n: „von Herrn Weber“.'
      }
    ],
    praxis: [
      {
        who: 'Formelle E-Mail im Beruf',
        context: 'Du schreibst eine E-Mail an deine Chefin und erklärst, dass du dem Kunden (Singular!) das Angebot geschickt hast.',
        prompt: 'Welcher Satz ist grammatisch absolut korrekt für eine formelle E-Mail?',
        options: [
          'Ich habe dem Kunde das aktuelle Angebot bereits per E-Mail gesendet.',
          'Ich habe dem Kunden das aktuelle Angebot bereits per E-Mail gesendet.',
          'Ich habe den Kunden das aktuelle Angebot bereits per E-Mail gesendet.'
        ],
        answer: 1,
        explain: '„senden“ braucht für den Empfänger Dativ („dem“) und „der Kunde“ gehört zur N-Deklination → „dem Kunden“.'
      },
      {
        who: 'Einzahl oder Mehrzahl?',
        context: 'In einer Nachricht steht: „Ich habe den Kollegen über den Termin informiert.“',
        prompt: 'Woran erkennst du eindeutig, ob es um EINEN Kollegen oder MEHRERE Kollegen geht?',
        options: [
          'Man kann es gar nicht erkennen, weil Artikel und Nomen im Akk. Sg. und Dat. Pl. gleich sind.',
          '„informieren“ verlangt Akkusativ; im Akkusativ Plural müsste es „die Kollegen“ heißen – also ist es hier EIN Kollege!',
          'Durch die Endung -n am Wort „Kollegen“ weiß man immer, dass es Plural ist.'
        ],
        answer: 1,
        explain: 'Clevere Kontrolle: „jemanden (Akk.) informieren“. Akkusativ Plural wäre „die Kollegen“, Akkusativ Singular ist „den Kollegen“.'
      }
    ],
    test: [
      {
        prompt: '1. Ich kenne diesen ___ aus meinem Deutschkurs.',
        options: ['Journalist', 'Journalisten', 'Journalists'],
        answer: 1
      },
      {
        prompt: '2. Die Frage des ___ war gar nicht so leicht zu beantworten.',
        options: ['Praktikanten', 'Praktikants', 'Praktikant'],
        answer: 0
      },
      {
        prompt: '3. Kannst du ___ bitte beim Tragen der Kisten helfen?',
        options: ['der junge Mensch', 'dem jungen Mensch', 'dem jungen Menschen'],
        answer: 2
      },
      {
        prompt: '4. Mein ___ hat gestern seine Masterarbeit abgegeben.',
        options: ['Kommilitone', 'Kommilitonen', 'Kommilitones'],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     5. Infinitiv mit und ohne zu
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-infinitiv-zu',
    level: 'B1',
    group: 'Verben & Modi',
    title: 'Infinitiv mit und ohne zu',
    sub: 'Modalverben/gehen/lassen ohne zu · hoffen/versuchen/um…zu mit zu',
    verstehen: {
      legend: 'Dunkelblau = Infinitiv-Konstruktion · Hellblau = Auslöser',
      modes: [
        {
          label: 'OHNE „zu“',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'lasse', role: 'conj' },
            { t: 'mein Fahrrad', role: '' },
            { t: 'reparieren.', role: 'mark' }
          ],
          rule: 'Kein „zu“ nach Modalverben (können, müssen…), „werden“, Bewegungsverben (gehen, fahren, kommen), Sinnesverben (sehen, hören) sowie „lassen“ und „bleiben“.'
        },
        {
          label: 'MIT „zu“ (Standard & trennbar)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'versuche,', role: 'conj' },
            { t: 'dich heute Abend', role: '' },
            { t: 'anzurufen.', role: 'mark' }
          ],
          rule: 'Nach den meisten anderen Verben (hoffen, planen, vergessen, beginnen) und Ausdrücken (Es ist wichtig / Ich habe Lust) steht „zu + Infinitiv“. Bei trennbaren Verben steht „zu“ DAZWISCHEN: an-zu-rufen!'
        },
        {
          label: 'um … zu / ohne … zu / anstatt … zu',
          slots: [
            { t: 'Sie lernt fleißig,', role: '' },
            { t: 'um', role: 'conj' },
            { t: 'die Prüfung', role: '' },
            { t: 'zu bestehen.', role: 'mark' }
          ],
          rule: 'Diese Infinitivsätze funktionieren nur, wenn Haupt- und Nebensatz dasselbe Subjekt haben.'
        }
      ],
      trap: 'Häufige Falle: Trennbare Verben! Es heißt „aufzuräumen“, „einzukaufen“, „mitzukommen“ – niemals „zu aufräumen“! Und nach „helfen“ und „lernen“ steht bei kurzen Infinitiven meist kein „zu“ („Ich lerne schwimmen.“).'
    },
    regel: [
      {
        prompt: 'Vergiss bitte nicht, vor der Abreise alle Fenster ___ !',
        options: ['zuzumachen', 'zu zumachen', 'zumachen'],
        answer: 0,
        explain: '„zumachen“ ist ein trennbares Verb (zu + machen) → „zu“ wandert zwischen Präfix und Stamm: „zuzumachen“.'
      },
      {
        prompt: 'Mein Bruder geht am Samstag mit Freunden ___ .',
        options: ['zu schwimmen', 'schwimmen', 'geschwommen'],
        answer: 1,
        explain: 'Nach dem Bewegungsverb „gehen“ steht der Infinitiv immer OHNE „zu“.'
      },
      {
        prompt: 'Es ist mir sehr wichtig, pünktlich zum Termin ___ .',
        options: ['erscheinen', 'erscheinen zu', 'zu erscheinen'],
        answer: 2,
        explain: 'Nach „Es ist wichtig / leicht / schwer …“ steht der Infinitiv mit „zu“ direkt am Ende.'
      }
    ],
    praxis: [
      {
        who: 'Unterschiedliche Bedeutung im Alltag',
        context: 'Dein Auto ist kaputt. Du bist kein Mechaniker, also bringst du es in eine Werkstatt.',
        prompt: 'Welcher Satz beschreibt korrekt, dass jemand ANDERES dein Auto repariert?',
        options: [
          'Ich versuche morgen mein Auto zu reparieren.',
          'Ich lasse morgen mein Auto reparieren.',
          'Ich lasse morgen mein Auto zu reparieren.'
        ],
        answer: 1,
        explain: '„lassen“ (ohne „zu“!) drückt aus, dass man eine Arbeit von jemand anderem erledigen lässt.'
      },
      {
        who: 'Absage an einen Freund',
        context: 'Dein Freund ruft an, aber du bist völlig erschöpft und möchtest heute einfach auf dem Sofa bleiben statt auszugehen.',
        prompt: 'Welche Antwort ist natürlich UND grammatisch einwandfrei?',
        options: [
          'Ich habe heute leider keine Lust, noch auszugehen.',
          'Ich habe heute leider keine Lust, noch zu ausgehen.',
          'Ich kann heute leider nicht mehr zu ausgehen.'
        ],
        answer: 0,
        explain: 'Nach „keine Lust haben“ steht „zu“; da „ausgehen“ trennbar ist, heißt es „auszugehen“. Nach „kann“ wäre „zu“ falsch.'
      }
    ],
    test: [
      {
        prompt: '1. Ich höre die Kinder im Garten laut ___ .',
        options: ['lachen', 'zu lachen', 'gelacht'],
        answer: 0
      },
      {
        prompt: '2. Er hat versprochen, die Bücher rechtzeitig ___ .',
        options: ['zurückbringen', 'zu zurückbringen', 'zurückzubringen'],
        answer: 2
      },
      {
        prompt: '3. Sie fährt früher los, ___ den ersten Zug nicht ___ .',
        options: ['um / zu verpassen', 'damit / zu verpassen', 'um / verpassen'],
        answer: 0
      },
      {
        prompt: '4. Wir planen, im Herbst nach Süddeutschland ___ .',
        options: ['reisen', 'zu reisen', 'gereist'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     6. Konjunktiv II (B1)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-konjunktiv2',
    level: 'B1',
    group: 'Verben & Modi',
    title: 'Konjunktiv II (B1)',
    sub: 'Höfliche Bitten · Wünsche · Ratschläge (würde · hätte · wäre · könnte)',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv-II-Form',
      modes: [
        {
          label: 'Höfliche Bitte & Ratschlag',
          slots: [
            { t: 'Könnten', role: 'mark' },
            { t: 'Sie mir bitte helfen? / Du', role: '' },
            { t: 'solltest', role: 'mark' },
            { t: 'mehr schlafen.', role: '' }
          ],
          rule: 'Für Bitten: „Könnten Sie… / Würden Sie…“. Für Ratschläge: „Du solltest… / An deiner Stelle würde ich…“.'
        },
        {
          label: 'Irrealer Wunsch (Gegenwart)',
          slots: [
            { t: 'Wenn ich mehr Zeit', role: '' },
            { t: 'hätte,', role: 'mark' },
            { t: 'würde', role: 'mark' },
            { t: 'ich öfter', role: '' },
            { t: 'kochen.', role: 'verb' }
          ],
          rule: 'Für „sein“ (wäre), „haben“ (hätte) und Modalverben (könnte, müsste, sollte, dürfte) nutzt man die direkte Form; für fast alle anderen Verben „würde + Infinitiv“.'
        }
      ],
      trap: 'Häufige Falle: Vermeide „würde haben“ und „würde sein“ – richtig und natürlich sind „hätte“ und „wäre“! Und im Nebensatz steht „würde“ am Ende: „… wenn ich dort arbeiten würde.“'
    },
    regel: [
      {
        prompt: 'Wenn das Wetter heute schöner ___, würden wir an den See fahren.',
        options: ['war', 'wäre', 'würde sein'],
        answer: 1,
        explain: 'Für irreale Bedingungen mit „sein“ verwendet man direkt den Konjunktiv II „wäre“.'
      },
      {
        prompt: 'Entschuldigung, ___ Sie bitte das Fenster kurz schließen?',
        options: ['könnten', 'konnten', 'müssten'],
        answer: 0,
        explain: '„Könnten Sie …?“ ist die höfliche Bitte im Konjunktiv II („konnten“ wäre Vergangenheit!).'
      },
      {
        prompt: 'An deiner Stelle ___ ich sofort bei der Versicherung anrufen.',
        options: ['werde', 'würde', 'wäre'],
        answer: 1,
        explain: 'Typische B1-Ratschlagsformel: „An deiner Stelle würde ich + Infinitiv“.'
      }
    ],
    praxis: [
      {
        who: 'Im Zugabteil',
        context: 'Ein fremder Fahrgast telefoniert sehr laut. Du möchtest ihn höflich, aber klar bitten, etwas leiser zu sprechen.',
        prompt: 'Welche Formulierung trifft den passenden höflichen Ton?',
        options: [
          'Sprechen Sie sofort leiser, das stört mich!',
          'Würden Sie bitte etwas leiser telefonieren? Vielen Dank.',
          'Wenn Sie leiser telefonierten, ich wäre sehr froh.'
        ],
        answer: 1,
        explain: 'Satz 1 ist unhöflich (Imperativ), Satz 3 hat falsche Wortstellung im Hauptsatz („wäre ich“). Satz 2 ist höflich und grammatisch perfekt.'
      },
      {
        who: 'Gespräch unter Freunden',
        context: 'Dein Freund klagt über starke Rückenschmerzen, sitzt aber jeden Tag zehn Stunden am Schreibtisch ohne Pause.',
        prompt: 'Welcher Ratschlag klingt im Deutschen natürlich und hilfsbereit?',
        options: [
          'Du solltest regelmäßig Pausen machen und etwas Sport treiben.',
          'Du müsstest nicht so viel sitzen, wenn du keinen Rücken hättest.',
          'Du wirst besser mehr Sport machen.'
        ],
        answer: 0,
        explain: 'Für freundliche Ratschläge ist „Du solltest + Infinitiv“ ideal. Satz 2 ist inhaltlich unsinnig, Satz 3 nutzt Futur statt Ratschlag.'
      }
    ],
    test: [
      {
        prompt: '1. Ich ___ gern noch ein Glas Wasser, bitte.',
        options: ['habe', 'hätte', 'würde haben'],
        answer: 1
      },
      {
        prompt: '2. Wenn wir im Lotto gewinnen würden, ___ wir eine Weltreise machen.',
        options: ['würden', 'werden', 'wären'],
        answer: 0
      },
      {
        prompt: '3. ___ es Ihnen etwas ausmachen, den Termin auf Dienstag zu verschieben?',
        options: ['Wird', 'Würde', 'Wäre'],
        answer: 1
      },
      {
        prompt: '4. Du siehst sehr müde aus – du ___ heute lieber früher ins Bett gehen.',
        options: ['wärst', 'hättest', 'solltest'],
        answer: 2
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     7. Partizip I & II als Adjektiv
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-partizip-adj',
    level: 'B1',
    group: 'Verben & Modi',
    title: 'Partizip I & II als Adjektiv',
    sub: 'Aktiv/gleichzeitig (lachend-) vs. Passiv/abgeschlossen (geöffnet-)',
    verstehen: {
      legend: 'Dunkelblau = Partizip + Adjektivendung',
      modes: [
        {
          label: 'Partizip I: Infinitiv + d (aktiv / jetzt)',
          slots: [
            { t: 'Die', role: 'conj' },
            { t: 'lachenden', role: 'mark' },
            { t: 'Kinder spielen im Hof.', role: '' }
          ],
          rule: 'Partizip I = Infinitiv + d + Adjektivendung. Es beschreibt eine aktive, gerade laufende Handlung (= die Kinder, die gerade lachen).'
        },
        {
          label: 'Partizip II: ge-…-t/-en (passiv / fertig)',
          slots: [
            { t: 'Der', role: 'conj' },
            { t: 'reparierte', role: 'mark' },
            { t: 'Drucker funktioniert wieder.', role: '' }
          ],
          rule: 'Partizip II + Adjektivendung beschreibt einen abgeschlossenen Zustand oder etwas, das gemacht wurde (= der Drucker, der repariert worden ist).'
        }
      ],
      trap: 'Häufige Falle: Vergiss die Adjektivendung nach dem Partizip nicht! Es heißt „ein spannendes Buch“ (nicht: ein spannend Buch) und „das geöffnete Fenster“ (nicht: das geöffnet Fenster).'
    },
    regel: [
      {
        prompt: 'Vorsicht! Steigen Sie niemals in einen ___ Zug ein.',
        options: ['gefahrenen', 'fahrenden', 'fahrende'],
        answer: 1,
        explain: 'Der Zug fährt gerade jetzt (aktiv, gleichzeitig) → Partizip I + Akk. Mask. nach „einen“: „fahrenden“.'
      },
      {
        prompt: 'Die ___ E-Mail liegt schon im Ordner „Gesendet“.',
        options: ['schreibende', 'geschriebene', 'geschriebenen'],
        answer: 1,
        explain: 'Die E-Mail wurde bereits fertig geschrieben (abgeschlossen/passiv) → Partizip II + Nom. Fem.: „geschriebene“.'
      },
      {
        prompt: 'Das ___ Wasser im Topf müssen wir sofort vom Herd nehmen.',
        options: ['kochende', 'gekochte', 'kochendes'],
        answer: 0,
        explain: 'Es kocht gerade in diesem Moment (Partizip I) und steht nach dem bestimmten Artikel „das“ → „kochende“.'
      }
    ],
    praxis: [
      {
        who: 'Am Frühstückstisch',
        context: 'Die Eier liegen fertig und abgekühlt im Eierbecher. Du willst sie von rohen Eiern unterscheiden.',
        prompt: 'Welche Bezeichnung beschreibt die fertigen Eier richtig?',
        options: [
          'die kochenden Eier',
          'die gekochten Eier',
          'die gekochte Eier'
        ],
        answer: 1,
        explain: 'Der Vorgang ist abgeschlossen → Partizip II („gekocht“), und im Plural nach „die“ steht die Endung -en: „die gekochten Eier“.'
      },
      {
        who: 'Unfallbericht lesen',
        context: 'Auf der Straße lag ein Baum, den der Sturm gestern umgeworfen hat. Ein Hund rannte bellend vorbei.',
        prompt: 'Welcher Satz gibt beide Details mit dem passenden Partizip wieder?',
        options: [
          'Neben dem umgefallenen Baum lief ein bellender Hund vorbei.',
          'Neben dem umfallenden Baum lief ein gebellter Hund vorbei.',
          'Neben dem umgefallenen Baum lief ein bellenden Hund vorbei.'
        ],
        answer: 0,
        explain: 'Der Baum liegt schon da (abgeschlossen → „umgefallenen“, Dat. Mask.), der Hund bellt gerade aktiv („bellender“, Nom. Mask. nach „ein“).'
      }
    ],
    test: [
      {
        prompt: '1. In der ___ Woche habe ich leider überhaupt keine Zeit.',
        options: ['gekommenen', 'kommenden', 'kommende'],
        answer: 1
      },
      {
        prompt: '2. Ich habe mein ___ Handy zum Glück im Bus wiedergefunden.',
        options: ['verlierendes', 'verlorenes', 'verlorene'],
        answer: 1
      },
      {
        prompt: '3. Ein ___ Kind hat im Supermarkt nach seiner Mutter gesucht.',
        options: ['weinendes', 'geweintes', 'weinende'],
        answer: 0
      },
      {
        prompt: '4. Bitte schicken Sie mir das ___ Formular bis Freitag zurück.',
        options: ['unterschreibende', 'unterschriebene', 'unterschriebenes'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     8. Nebensätze mit dass & ob
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-nebensatz-1',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'Nebensätze mit dass & ob',
    sub: 'Aussage (dass) vs. indirekte Ja/Nein-Frage (ob) · Verb am Ende',
    verstehen: {
      legend: 'Hellblau = Konjunktion · Dunkelblau = Verb am Ende',
      modes: [
        {
          label: 'dass (Tatsache / Meinung)',
          slots: [
            { t: 'Ich weiß sicher,', role: '' },
            { t: 'dass', role: 'conj' },
            { t: 'der Kurs morgen', role: '' },
            { t: 'stattfindet.', role: 'verb' }
          ],
          rule: '„dass“ leitet eine Aussage, Meinung oder sichere Information ein (denken, glauben, hoffen, wissen, es ist gut, dass …). Verb ganz am Ende!'
        },
        {
          label: 'ob (Unsicherheit / Ja-Nein-Frage)',
          slots: [
            { t: 'Ich weiß nicht,', role: '' },
            { t: 'ob', role: 'conj' },
            { t: 'der Kurs morgen', role: '' },
            { t: 'stattfindet.', role: 'verb' }
          ],
          rule: '„ob“ leitet eine indirekte Ja/Nein-Frage oder Zweifel ein (fragen, nicht wissen, unsicher sein, prüfen, ob …). Trennbare Verben bleiben zusammen!'
        }
      ],
      trap: 'Häufige Falle: Nach „wissen / fragen“ hängt die Wahl vom Sinn ab! „Ich weiß, dass er kommt“ (Fakt) vs. „Ich weiß nicht, ob er kommt“ (offene Frage). Und bei W-Fragen („wann/wo/wie“) benutzt man das W-Wort, NICHT „ob“!'
    },
    regel: [
      {
        prompt: 'Kannst du mir sagen, ___ der Supermarkt heute noch geöffnet ist?',
        options: ['dass', 'ob', 'wann'],
        answer: 1,
        explain: 'Direkte Frage: „Ist der Supermarkt heute noch geöffnet?“ (Ja/Nein-Frage) → indirekt mit „ob“.'
      },
      {
        prompt: 'Ich bin froh, ___ du die Prüfung so gut ___ .',
        options: ['ob / hast bestanden', 'dass / bestanden hast', 'dass / hast bestanden'],
        answer: 1,
        explain: 'Sichere Tatsache („froh sein“) → „dass“; im Nebensatz steht das konjugierte Hilfsverb „hast“ ganz am Ende.'
      },
      {
        prompt: 'Er fragt sich, ___ er den Zug noch rechtzeitig erreicht.',
        options: ['dass', 'weil', 'ob'],
        answer: 2,
        explain: '„sich fragen“ signalisiert Unsicherheit / offene Ja-Nein-Frage → „ob“.'
      }
    ],
    praxis: [
      {
        who: 'Telefonat mit der Arztpraxis',
        context: 'Du möchtest höflich fragen: „Muss ich meine Versichertenkarte mitbringen?“',
        prompt: 'Welche indirekte Frage ist höflich UND grammatisch fehlerfrei?',
        options: [
          'Könnten Sie mir sagen, ob ich meine Versichertenkarte mitbringen muss?',
          'Könnten Sie mir sagen, dass ich meine Versichertenkarte mitbringen muss?',
          'Könnten Sie mir sagen, ob muss ich meine Versichertenkarte mitbringen?'
        ],
        answer: 0,
        explain: 'Ja/Nein-Frage → „ob“, und das konjugierte Modalverb „muss“ steht am Ende hinter dem Infinitiv.'
      },
      {
        who: 'Missverständnis vermeiden',
        context: 'Paul hat dir fest versprochen, morgen um 10 Uhr beim Umzug zu helfen. Du erzählst das deiner Mitbewohnerin.',
        prompt: 'Welcher Satz gibt deine Information korrekt wieder?',
        options: [
          'Paul hat gesagt, ob er morgen um 10 Uhr hilft.',
          'Paul hat gesagt, dass er morgen um 10 Uhr hilft.',
          'Paul hat gesagt, dass hilft er morgen um 10 Uhr.'
        ],
        answer: 1,
        explain: 'Es ist eine feste Zusage, keine offene Frage → „dass“, mit Verb „hilft“ am Satzende.'
      }
    ],
    test: [
      {
        prompt: '1. Es ist noch nicht klar, ___ wir am Wochenende wegfahren können.',
        options: ['dass', 'ob', 'wie'],
        answer: 1
      },
      {
        prompt: '2. Ich finde es toll, ___ du dich so schnell in der neuen Stadt ___ .',
        options: ['dass / eingelebt hast', 'ob / eingelebt hast', 'dass / hast eingelebt'],
        answer: 0
      },
      {
        prompt: '3. Weißt du vielleicht, ___ Frau Klein heute im Büro ist?',
        options: ['dass', 'ob', 'weil'],
        answer: 1
      },
      {
        prompt: '4. Der Lehrer hat erklärt, ___ der Test nächste Woche ___ .',
        options: ['ob / stattfindet', 'dass / findet statt', 'dass / stattfindet'],
        answer: 2
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     9. Temporale & finale Nebensätze (wenn · als · damit · um…zu)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-nebensatz-2',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'Temporale & finale Nebensätze (wenn · als · damit · um…zu)',
    sub: 'Einmalig Vergangenheit (als) vs. wiederholt (wenn) · Zweck',
    verstehen: {
      legend: 'Hellblau = Konjunktion · Dunkelblau = Verbform',
      modes: [
        {
          label: 'als vs. wenn (Zeit)',
          slots: [
            { t: 'Als', role: 'conj' },
            { t: 'ich 18', role: '' },
            { t: 'war,', role: 'verb' },
            { t: 'zog', role: 'verb' },
            { t: 'ich aus. / Immer', role: '' },
            { t: 'wenn', role: 'conj' },
            { t: 'ich Zeit habe, lese ich.', role: '' }
          ],
          rule: '„als“ = GENAU EINMAL in der Vergangenheit (auch Lebensphasen: Als ich ein Kind war). „wenn“ = Gegenwart, Zukunft oder MEHRMALS in der Vergangenheit (immer wenn).'
        },
        {
          label: 'um … zu (gleiches Subjekt)',
          slots: [
            { t: 'Ich lerne Deutsch,', role: '' },
            { t: 'um', role: 'conj' },
            { t: 'hier', role: '' },
            { t: 'zu studieren.', role: 'verb' }
          ],
          rule: 'Zweck/Ziel bei GLEICHEM Subjekt: „um … zu + Infinitiv“ (ohne Modalverb „wollen/möchten“!).'
        },
        {
          label: 'damit (verschiedene Subjekte)',
          slots: [
            { t: 'Ich spreche langsam,', role: '' },
            { t: 'damit', role: 'conj' },
            { t: 'alle Gäste mich gut', role: '' },
            { t: 'verstehen.', role: 'verb' }
          ],
          rule: 'Sind die Subjekte VERSCHIEDEN (ich ≠ alle Gäste), MUSS man „damit“ (+ Nebensatz) verwenden!'
        }
      ],
      trap: 'Häufige Falle: „um … zu“ darf NICHT benutzt werden, wenn zwei verschiedene Personen handeln! Falsch: „Ich gebe dir den Schlüssel, um du reinkommst.“ Richtig: „… damit du reinkommst.“'
    },
    regel: [
      {
        prompt: '___ ich letztes Jahr in Wien war, habe ich das Schloss Schönbrunn besucht.',
        options: ['Als', 'Wenn', 'Wann'],
        answer: 0,
        explain: 'Einmaliges Ereignis in der Vergangenheit (letztes Jahr) → „Als“.'
      },
      {
        prompt: 'Früher, immer ___ meine Oma uns besuchte, brachte sie frischen Kuchen mit.',
        options: ['als', 'wenn', 'wann'],
        answer: 1,
        explain: 'Signalwort „immer“ → wiederholtes Ereignis in der Vergangenheit → „wenn“!'
      },
      {
        prompt: 'Die Lehrerin schreibt das Wort an die Tafel, ___ die Schüler es richtig abschreiben.',
        options: ['um', 'weil', 'damit'],
        answer: 2,
        explain: 'Zwei verschiedene Subjekte („die Lehrerin“ ≠ „die Schüler“) + Zweck → zwingend „damit“.'
      }
    ],
    praxis: [
      {
        who: 'Familienfoto beschreiben',
        context: 'Du zeigst ein Foto von deinem allerersten Schultag vor 15 Jahren.',
        prompt: 'Welcher Satz passt zeitlich und grammatisch zu diesem einmaligen Moment?',
        options: [
          'Wenn ich zum ersten Mal in die Schule kam, war ich sehr aufgeregt.',
          'Als ich zum ersten Mal in die Schule kam, war ich sehr aufgeregt.',
          'Wann ich zum ersten Mal in die Schule kam, ich war sehr aufgeregt.'
        ],
        answer: 1,
        explain: 'Der erste Schultag passiert genau einmal in der Vergangenheit → „Als“, gefolgt von Verb-Komma-Verb („kam, war“).'
      },
      {
        who: 'Praktischer Alltag im Homeoffice',
        context: 'Du machst die Tür zu. Ziel: Dein Partner kann im Nebenzimmer ungestört telefonieren.',
        prompt: 'Welcher Satz drückt dieses Ziel grammatisch sauber aus?',
        options: [
          'Ich mache die Tür zu, um mein Partner ungestört zu telefonieren.',
          'Ich mache die Tür zu, damit mein Partner ungestört telefonieren kann.',
          'Ich mache die Tür zu, damit ungestört telefonieren.'
        ],
        answer: 1,
        explain: 'Verschiedene Subjekte („ich“ vs. „mein Partner“) → „damit“ mit vollständigem Nebensatz und Verb am Ende.'
      }
    ],
    test: [
      {
        prompt: '1. ___ es morgen regnet, verschieben wir das Picknick.',
        options: ['Als', 'Wenn', 'Wann'],
        answer: 1
      },
      {
        prompt: '2. Er spart jeden Monat Geld, ___ im Sommer nach Japan ___ .',
        options: ['um / zu fliegen', 'damit / zu fliegen', 'um / fliegen'],
        answer: 0
      },
      {
        prompt: '3. ___ ich noch ein kleines Kind war, hatte ich Angst vor großen Hunden.',
        options: ['Wenn', 'Wann', 'Als'],
        answer: 2
      },
      {
        prompt: '4. Wir stellen den Wecker früh, ___ wir den ersten Bus nicht verpassen.',
        options: ['um', 'damit', 'als'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     10. Konnektoren & Satzposition (Position 0 · 1 · Nebensatz)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-konnektoren',
    level: 'B1',
    group: 'Satzverbindung',
    title: 'Konnektoren-Komplettkurs (Pos. 0 · 1 · Nebensatz · Doppelkonnektoren)',
    sub: 'aber/denn vs. deshalb/trotzdem vs. weil/sodass',
    verstehen: {
      legend: 'Hellblau = Konnektor · Dunkelblau = konjugiertes Verb',
      modes: [
        {
          label: 'Position 0 (und · aber · oder · denn · sondern)',
          slots: [
            { t: 'Ich wollte kommen,', role: '' },
            { t: 'aber', role: 'conj' },
            { t: 'mein Zug', role: '' },
            { t: 'hatte', role: 'verb' },
            { t: 'Verspätung.', role: '' }
          ],
          rule: 'ADUSO-Konnektoren stehen auf Position 0 → danach folgt normaler Hauptsatz (Subjekt Pos. 1 + Verb Pos. 2).'
        },
        {
          label: 'Position 1 (deshalb · trotzdem · dann · sonst)',
          slots: [
            { t: 'Mein Zug hatte Verspätung,', role: '' },
            { t: 'deshalb', role: 'conj' },
            { t: 'kam', role: 'verb' },
            { t: 'ich zu spät.', role: '' }
          ],
          rule: 'Konjunktionaladverbien (deshalb, darum, trotzdem, außerdem, sonst) besetzen Position 1 → direkt danach steht das Verb (Inversion)!'
        },
        {
          label: 'Nebensatz (weil · obwohl · sodass · während)',
          slots: [
            { t: 'Es war so laut,', role: '' },
            { t: 'sodass', role: 'conj' },
            { t: 'ich nichts', role: '' },
            { t: 'verstand.', role: 'verb' }
          ],
          rule: 'Subjunktionen (weil, obwohl, sodass, während, seitdem) schicken das konjugierte Verb ganz ans Ende.'
        }
      ],
      trap: 'Häufige Falle: „deshalb“ und „trotzdem“ werden oft wie „denn“ behandelt! Falsch: „… deshalb ich gehe nach Hause.“ Richtig: „… deshalb gehe ich nach Hause.“ Und „sondern“ braucht immer eine Negation davor („nicht A, sondern B“).'
    },
    regel: [
      {
        prompt: 'Beeil dich bitte, ___ verpassen wir die S-Bahn!',
        options: ['sonst', 'aber', 'weil'],
        answer: 0,
        explain: '„sonst“ (= andernfalls) steht auf Position 1, deshalb folgt sofort das Verb „verpassen“.'
      },
      {
        prompt: 'Er trinkt keinen Kaffee, ___ er trinkt lieber grünen Tee.',
        options: ['aber', 'sondern', 'deshalb'],
        answer: 1,
        explain: 'Korrektur nach einer Negation („keinen Kaffee“) → „sondern“ (Position 0).'
      },
      {
        prompt: 'Der Vortrag war sehr interessant, ___ die Zeit schnell verging.',
        options: ['deshalb', 'denn', 'sodass'],
        answer: 2,
        explain: 'Das Verb „verging“ steht am Satzende → hier passt nur der Nebensatz-Konnektor „sodass“ (Folge).'
      }
    ],
    praxis: [
      {
        who: 'Logik-Check in einer B1-E-Mail',
        context: 'Du hast Halsschmerzen. Folge: Du kannst morgen leider nicht zum Kurs kommen.',
        prompt: 'Welche Verbindung stimmt in Logik UND Wortstellung?',
        options: [
          'Ich habe starke Halsschmerzen, deshalb ich kann morgen nicht zum Kurs kommen.',
          'Ich habe starke Halsschmerzen, deshalb kann ich morgen nicht zum Kurs kommen.',
          'Ich habe starke Halsschmerzen, trotzdem kann ich morgen nicht zum Kurs kommen.'
        ],
        answer: 1,
        explain: 'Logische Folge verlangt „deshalb“ (nicht „trotzdem“!), und nach „deshalb“ (Pos. 1) folgt sofort das Verb „kann“.'
      },
      {
        who: 'Korrektur im Gespräch',
        context: 'Jemand fragt: „Wohnst du noch in Köln?“ – Fakt: Nein, du wohnst jetzt in Bonn.',
        prompt: 'Welche Antwort wendet „sondern“ bzw. „aber“ richtig an?',
        options: [
          'Ich wohne nicht mehr in Köln, sondern jetzt in Bonn.',
          'Ich wohne nicht mehr in Köln, aber in Bonn.',
          'Ich wohne in Köln, sondern ich arbeite in Bonn.'
        ],
        answer: 0,
        explain: '„sondern“ ersetzt eine verneinte Information („nicht mehr in Köln“) durch die richtige Alternative („jetzt in Bonn“).'
      }
    ],
    test: [
      {
        prompt: '1. Die Wohnung liegt sehr zentral, ___ ist sie überraschend ruhig.',
        options: ['aber', 'trotzdem', 'obwohl'],
        answer: 1
      },
      {
        prompt: '2. Ich muss noch einkaufen, ___ der Kühlschrank völlig leer ist.',
        options: ['denn', 'deshalb', 'weil'],
        answer: 2
      },
      {
        prompt: '3. Sie spricht fließend Deutsch; ___ lernt sie seit diesem Jahr Spanisch.',
        options: ['außerdem', 'und', 'sodass'],
        answer: 0
      },
      {
        prompt: '4. Wir wollten wandern gehen, ___ das Gewitter machte uns einen Strich durch die Rechnung.',
        options: ['deshalb', 'aber', 'trotzdem'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     11. Satzbildung & Tempus-Mix
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-satzbildung',
    level: 'B1',
    group: 'Satzbau',
    title: 'Satzbildung & Geschichten (Perfekt · Präteritum · Modalverben)',
    sub: 'Präsens · Perfekt · Präteritum · Plusquamperfekt mit nachdem',
    verstehen: {
      legend: 'Dunkelblau = Vorzeitigkeit (Plusquamperfekt) · Hellblau = Konjunktion',
      modes: [
        {
          label: 'Perfekt (Alltag) vs. Präteritum (sein/haben/Modal)',
          slots: [
            { t: 'Gestern', role: '' },
            { t: 'war', role: 'verb' },
            { t: 'ich müde, weil ich viel', role: '' },
            { t: 'gearbeitet habe.', role: 'verb' }
          ],
          rule: 'Im gesprochenen Deutsch stehen „sein“, „haben“ und Modalverben meist im Präteritum (war, hatte, musste), die meisten Vollverben im Perfekt.'
        },
        {
          label: 'nachdem + Plusquamperfekt (Vorvergangenheit)',
          slots: [
            { t: 'Nachdem', role: 'conj' },
            { t: 'er das Ticket', role: '' },
            { t: 'gebucht hatte,', role: 'mark' },
            { t: 'packte', role: 'verb' },
            { t: 'er seinen Koffer.', role: '' }
          ],
          rule: 'Was ZUERST in der Vergangenheit passierte, steht im Plusquamperfekt („hatte/war + Partizip II“). Im Hauptsatz danach steht Präteritum oder Perfekt!'
        }
      ],
      trap: 'Häufige Falle bei „nachdem“: Beide Satzteile dürfen NICHT dieselbe Zeitstufe haben! Plusquamperfekt im „nachdem“-Satz → Präteritum/Perfekt im Hauptsatz. Perfekt im „nachdem“-Satz → Präsens/Futur im Hauptsatz.'
    },
    regel: [
      {
        prompt: 'Nachdem wir im Hotel ___, gingen wir sofort an den Strand.',
        options: ['angekommen sind', 'angekommen waren', 'ankamen'],
        answer: 1,
        explain: 'Hauptsatz im Präteritum („gingen“) → „nachdem“-Satz braucht Plusquamperfekt mit „sein“ („angekommen waren“).'
      },
      {
        prompt: 'Als ich gestern nach Hause kam, ___ mein Bruder das Abendessen schon ___.',
        options: ['hatte / gekocht', 'hat / gekocht', 'war / gekocht'],
        answer: 0,
        explain: 'Das Kochen war schon vorher abgeschlossen (Vorvergangenheit) → Plusquamperfekt „hatte … gekocht“.'
      },
      {
        prompt: 'Nachdem sie ihren Kaffee ausgetrunken ___, geht sie ins Büro.',
        options: ['hatte', 'hat', 'war'],
        answer: 1,
        explain: 'Steht der Hauptsatz im Präsens („geht“), steht im „nachdem“-Satz das Perfekt („ausgetrunken hat“).'
      }
    ],
    praxis: [
      {
        who: 'Reihenfolge im Reisebericht',
        context: '1. Zuerst verlor Tim seinen Pass. 2. Danach musste er zur Botschaft gehen.',
        prompt: 'Welcher Satz zeigt die zeitliche Reihenfolge grammatisch genau richtig?',
        options: [
          'Nachdem Tim zur Botschaft gegangen war, verlor er seinen Pass.',
          'Nachdem Tim seinen Pass verloren hatte, musste er zur Botschaft gehen.',
          'Nachdem Tim seinen Pass verlor, hatte er zur Botschaft gehen müssen.'
        ],
        answer: 1,
        explain: 'Das frühere Ereignis (Pass verlieren) steht im Plusquamperfekt („verloren hatte“), die Folge im Präteritum („musste“).'
      },
      {
        who: 'Natürliches Deutsch im Gespräch',
        context: 'Du erzählst einer Kollegin in der Kaffeepause von deinem Wochenende.',
        prompt: 'Welche Version klingt im mündlichen B1-Deutsch am natürlichsten und korrekt?',
        options: [
          'Am Samstag hatte ich frei, deshalb bin ich mit Freunden wandern gegangen.',
          'Am Samstag habe ich frei gehabt, deshalb ging ich mit Freunden wandern.',
          'Am Samstag hatte ich frei, deshalb war ich mit Freunden wandern gegangen.'
        ],
        answer: 0,
        explain: 'Im Gespräch kombiniert man ganz natürlich Präteritum bei „haben/sein“ („hatte“) mit Perfekt bei Vollverben („bin … gegangen“).'
      }
    ],
    test: [
      {
        prompt: '1. Nachdem die Kinder ihre Hausaufgaben ___, durften sie draußen spielen.',
        options: ['gemacht haben', 'gemacht hatten', 'machten'],
        answer: 1
      },
      {
        prompt: '2. Bevor der Film anfing, ___ wir uns noch Popcorn ___.',
        options: ['hatten / gekauft', 'waren / gekauft', 'haben / kauften'],
        answer: 0
      },
      {
        prompt: '3. Gestern ___ ich nicht kommen, weil ich lange arbeiten ___.',
        options: ['kann / musste', 'konnte / musste', 'konnte / gemusst'],
        answer: 1
      },
      {
        prompt: '4. Nachdem der Regen ___, machen wir einen kleinen Spaziergang.',
        options: ['aufgehört hatte', 'aufgehört hat', 'aufhörte'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     12. TeKaMoLo (Satzgliedstellung)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-tekamolo',
    level: 'B1',
    group: 'Satzbau',
    title: 'TeKaMoLo (Satzgliedstellung)',
    sub: 'Temporal · Kausal · Modal · Lokal im Mittelfeld',
    verstehen: {
      legend: 'Dunkelblau = Te · Ka · Mo · Lo im Mittelfeld',
      modes: [
        {
          label: 'Grundregel: Te – Ka – Mo – Lo',
          slots: [
            { t: 'Ich fahre', role: 'verb' },
            { t: 'morgen (Te)', role: 'mark' },
            { t: 'wegen der Arbeit (Ka)', role: 'mark' },
            { t: 'mit dem ICE (Mo)', role: 'mark' },
            { t: 'nach Hamburg (Lo).', role: 'mark' }
          ],
          rule: 'Im Mittelfeld ordnet man Angaben neutral nach: Temporal (Wann?) → Kausal (Warum?) → Modal (Wie?) → Lokal (Wo?/Wohin?).'
        },
        {
          label: 'Ein Element auf Position 1 (Betonung)',
          slots: [
            { t: 'Morgen (Te)', role: 'conj' },
            { t: 'fahre', role: 'verb' },
            { t: 'ich', role: '' },
            { t: 'mit dem ICE (Mo)', role: 'mark' },
            { t: 'nach Hamburg (Lo).', role: 'mark' }
          ],
          rule: 'Genau EINE Angabe darf nach vorn auf Position 1 (oft Temporal). Die übrigen behalten im Mittelfeld die TeKaMoLo-Reihenfolge.'
        }
      ],
      trap: 'Häufige Falle: Die Ortsangabe (Lokal) steht am liebsten ganz am Ende (direkt vor dem zweiten Verbteil)! Und auf Position 1 darf vor dem Verb immer nur EIN Satzglied stehen.'
    },
    regel: [
      {
        prompt: 'Welche Wortstellung folgt der neutralen TeKaMoLo-Regel?',
        options: [
          'Wir gehen nach Berlin am Wochenende mit dem Zug.',
          'Wir fahren am Wochenende mit dem Zug nach Berlin.',
          'Wir fahren mit dem Zug nach Berlin am Wochenende.'
        ],
        answer: 1,
        explain: 'Temporal („am Wochenende“) → Modal („mit dem Zug“) → Lokal („nach Berlin“).'
      },
      {
        prompt: 'Ordne richtig: Lisa bleibt ___ zu Hause.',
        options: [
          'wegen ihrer Erkältung heute',
          'heute wegen ihrer Erkältung',
          'heute zu Hause wegen ihrer Erkältung'
        ],
        answer: 1,
        explain: 'Temporal („heute“) steht vor Kausal („wegen ihrer Erkältung“), und Lokal („zu Hause“) steht am Schluss.'
      },
      {
        prompt: 'Der Arzt hat ___ gesprochen.',
        options: [
          'gestern sehr ruhig mit dem Patienten',
          'mit dem Patienten gestern sehr ruhig',
          'sehr ruhig gestern mit dem Patienten'
        ],
        answer: 0,
        explain: 'Temporal („gestern“) vor Modal („sehr ruhig“); das Präpositionalobjekt bzw. der Schlussteil steht dahinter vor dem Partizip.'
      }
    ],
    praxis: [
      {
        who: 'Betonung richtig setzen',
        context: 'Jemand fragt: „WANN gehst du ins Fitnessstudio?“ Du willst die Zeitangabe klar betonen.',
        prompt: 'Welche Antwort betont die Zeitangabe natürlich und fehlerfrei?',
        options: [
          'Dreimal pro Woche gehe ich nach der Arbeit gern ins Fitnessstudio.',
          'Dreimal pro Woche ich gehe nach der Arbeit gern ins Fitnessstudio.',
          'Ins Fitnessstudio dreimal pro Woche gehe ich gern.'
        ],
        answer: 0,
        explain: 'Das betonte Satzglied steht allein auf Pos. 1, direkt gefolgt vom Verb auf Pos. 2 („gehe“), danach Te → Mo → Lo.'
      },
      {
        who: 'Notiz für die Kollegin',
        context: 'Infos: (Te) am Freitag, (Ka) wegen des Feiertags, (Mo) schneller, (Lo) in die Stadt.',
        prompt: 'Welcher Satz baut alle vier Angaben sauber in ein korrektes Mittelfeld ein?',
        options: [
          'Du kommst schneller am Freitag in die Stadt wegen des Feiertags.',
          'Du kommst am Freitag wegen des Feiertags schneller in die Stadt.',
          'Du kommst in die Stadt wegen des Feiertags am Freitag schneller.'
        ],
        answer: 1,
        explain: 'Exakte Te-Ka-Mo-Lo-Reihenfolge: am Freitag (Te) → wegen des Feiertags (Ka) → schneller (Mo) → in die Stadt (Lo).'
      }
    ],
    test: [
      {
        prompt: '1. Welcher Satz klingt neutral am natürlichsten?',
        options: [
          'Ich arbeite im Büro heute wegen des Meetings.',
          'Ich arbeite heute wegen des Meetings im Büro.',
          'Ich arbeite wegen des Meetings im Büro heute.'
        ],
        answer: 1
      },
      {
        prompt: '2. Markiere den grammatisch richtigen Satz mit Vorfeld-Besetzung:',
        options: [
          'Am Montag fahre ich mit dem Fahrrad zur Arbeit.',
          'Am Montag mit dem Fahrrad fahre ich zur Arbeit.',
          'Am Montag ich fahre mit dem Fahrrad zur Arbeit.'
        ],
        answer: 0
      },
      {
        prompt: '3. Sie hat ___ gewartet.',
        options: [
          'am Bahnhof eine halbe Stunde geduldig',
          'eine halbe Stunde geduldig am Bahnhof',
          'geduldig am Bahnhof eine halbe Stunde'
        ],
        answer: 1
      },
      {
        prompt: '4. Wir wollen im Sommer ___ reisen.',
        options: [
          'nach Italien aus Kostengründen mit dem Bus',
          'mit dem Bus aus Kostengründen nach Italien',
          'aus Kostengründen mit dem Bus nach Italien'
        ],
        answer: 2
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     13. Wechselpräpositionen B1 (legen/liegen · stellen/stehen)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-wechselpraep-b1',
    level: 'B1',
    group: 'Präpositionen & Verben',
    title: 'Wechselpräpositionen B1 (legen/liegen · stellen/stehen)',
    sub: 'Wohin? (regelmäßig + Akk.) vs. Wo? (unregelmäßig + Dat.)',
    verstehen: {
      legend: 'Dunkelblau = Verb · Hellblau = Präposition + Kasus',
      modes: [
        {
          label: 'Aktion: Wohin? → Akkusativ (regelmäßig)',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'stelle', role: 'verb' },
            { t: 'die Vase', role: '' },
            { t: 'auf den Tisch.', role: 'conj' }
          ],
          rule: 'Aktionsverben (legen, stellen, setzen, stecken, hängen-regelmäßig) brauchen ein Akkusativobjekt + Wohin? (Akkusativ). Perfekt mit „haben“: habe gelegt / gestellt / gesetzt / gehängt.'
        },
        {
          label: 'Zustand: Wo? → Dativ (unregelmäßig)',
          slots: [
            { t: 'Die Vase', role: '' },
            { t: 'steht', role: 'verb' },
            { t: 'jetzt', role: '' },
            { t: 'auf dem Tisch.', role: 'conj' }
          ],
          rule: 'Positionsverben (liegen, stehen, sitzen, stecken, hängen-unregelmäßig) antworten auf Wo? (Dativ). Perfekt: hat gelegen / gestanden / gesessen / gehangen.'
        }
      ],
      trap: 'Häufige Falle bei „hängen“: Es sieht im Präsens gleich aus, ändert aber Kasus UND Perfekt! „Ich habe das Bild an die Wand gehängt“ (Wohin? Akk.) vs. „Das Bild hat an der Wand gehangen“ (Wo? Dat.).'
    },
    regel: [
      {
        prompt: 'Wohin hast du die Rechnung ___ ? – Sie ___ doch direkt neben dem Laptop!',
        options: ['gelegen / legt', 'gelegt / liegt', 'gelegt / legt'],
        answer: 1,
        explain: 'Wohin? → „legen“ (Partizip II: gelegt). Wo? → „liegen“ (3. Pers. Sg.: liegt).'
      },
      {
        prompt: 'Er hat seinen Mantel an ___ Garderobe ___.',
        options: ['die / gehängt', 'der / gehangen', 'die / gehangen'],
        answer: 0,
        explain: 'Aktive Handlung (Wohin?): „an die Garderobe“ (Akk.) + regelmäßiges Perfekt „gehängt“.'
      },
      {
        prompt: 'Der Schlüssel ___ schon den ganzen Morgen in ___ Tasche.',
        options: ['steckt / der', 'steckt / die', 'stellt / der'],
        answer: 0,
        explain: 'Zustand (Wo?) → „steckt in der Tasche“ (Dativ Fem.).'
      }
    ],
    praxis: [
      {
        who: 'Einrichten der neuen Wohnung',
        context: 'Dein Freund trägt ein schweres Bücherregal (das Regal) ins Wohnzimmer und fragt nach dem Platz an der Wand.',
        prompt: 'Welche Anweisung ist in dieser Situation korrekt?',
        options: [
          'Stell das Regal bitte direkt an die linke Wand!',
          'Steh das Regal bitte direkt an der linken Wand!',
          'Leg das Regal bitte direkt an die linke Wand!'
        ],
        answer: 0,
        explain: 'Ein Regal steht aufrecht → Aktionsverb „stellen“ (Imperativ: Stell!) + Wohin? (Akk.: an die linke Wand).'
      },
      {
        who: 'Wo war der Brief?',
        context: 'Deine Mitbewohnerin sucht einen Brief. Du erinnerst dich: Gestern lag er die ganze Zeit auf dem Schreibtisch.',
        prompt: 'Welcher Satz beschreibt diesen Zustand in der Vergangenheit richtig?',
        options: [
          'Gestern hat der Brief den ganzen Tag auf dem Schreibtisch gelegt.',
          'Gestern hat der Brief den ganzen Tag auf dem Schreibtisch gelegen.',
          'Gestern hat der Brief den ganzen Tag auf den Schreibtisch gelegen.'
        ],
        answer: 1,
        explain: 'Wo? → Dativ („auf dem Schreibtisch“) + Positionsverb „liegen“ im Perfekt: „hat gelegen“.'
      }
    ],
    test: [
      {
        prompt: '1. Setz dich doch bitte auf ___ freien Stuhl!',
        options: ['den', 'dem', 'der'],
        answer: 0
      },
      {
        prompt: '2. Die neuen Gläser ___ schon im oberen Schrank.',
        options: ['stellen', 'stehen', 'legen'],
        answer: 1
      },
      {
        prompt: '3. Jahrelang hat dieses Foto über ___ Sofa ___.',
        options: ['das / gehängt', 'dem / gehangen', 'dem / gehängt'],
        answer: 1
      },
      {
        prompt: '4. Ich habe das Handy vorhin in ___ Rucksack ___.',
        options: ['meinem / gesteckt', 'meinen / gesteckt', 'meinen / gestanden'],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     14. Nomen-Verb-Verbindungen (B1)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-nomen-verb',
    level: 'B1',
    group: 'Präpositionen & Verben',
    title: 'Nomen-Verb-Verbindungen (B1)',
    sub: 'eine Frage stellen · eine Entscheidung treffen · Rücksicht nehmen',
    verstehen: {
      legend: 'Dunkelblau = feste Nomen-Verb-Kombination',
      modes: [
        {
          label: 'Alltag & Beruf (feste Paare)',
          slots: [
            { t: 'Wir müssen heute', role: '' },
            { t: 'eine Entscheidung', role: 'mark' },
            { t: 'treffen.', role: 'verb' }
          ],
          rule: 'Viele Nomen verbinden sich fest mit genau einem Verb: eine Entscheidung treffen, eine Frage stellen, einen Antrag stellen, einen Fehler machen, einen Rat geben.'
        },
        {
          label: 'Mit Präposition',
          slots: [
            { t: 'Bitte', role: '' },
            { t: 'nehmen', role: 'verb' },
            { t: 'Sie', role: '' },
            { t: 'Rücksicht auf', role: 'mark' },
            { t: 'die Nachbarn!', role: '' }
          ],
          rule: 'Weitere typische B1-Verbindungen: Rücksicht nehmen auf (+ Akk.), Kritik üben an (+ Dat.), Interesse haben an (+ Dat.), Abschied nehmen von (+ Dat.), eine Rolle spielen.'
        }
      ],
      trap: 'Häufige Falle: Man darf das Verb nicht wörtlich aus einer anderen Sprache übersetzen! Man „macht“ keine Entscheidung und „fragt“ keine Frage – richtig ist „eine Entscheidung treffen“ und „eine Frage stellen“.'
    },
    regel: [
      {
        prompt: 'Darf ich Ihnen zum Schluss noch eine kurze Frage ___ ?',
        options: ['machen', 'stellen', 'geben'],
        answer: 1,
        explain: 'Die feste Verbindung lautet immer „eine Frage stellen“.'
      },
      {
        prompt: 'Beim Lernen einer Sprache ___ regelmäßiges Üben eine große Rolle.',
        options: ['macht', 'nimmt', 'spielt'],
        answer: 2,
        explain: 'Feste Wendung: „eine (große/wichtige) Rolle spielen“ (= wichtig sein).'
      },
      {
        prompt: 'Wenn man in einem Mehrfamilienhaus wohnt, muss man ___ auf die Nachbarn ___.',
        options: ['Rücksicht / nehmen', 'Rücksicht / machen', 'Achtung / stellen'],
        answer: 0,
        explain: 'Feste B1-Verbindung: „Rücksicht nehmen auf + Akkusativ“.'
      }
    ],
    praxis: [
      {
        who: 'Bewerbungsgespräch',
        context: 'Die Personalchefin sagt: „Wir brauchen noch drei Tage, bevor wir uns für einen Kandidaten entscheiden.“',
        prompt: 'Wie könnte sie das im professionellen Deutsch mit einer Nomen-Verb-Verbindung ausdrücken?',
        options: [
          'Wir werden bis Freitag eine endgültige Entscheidung treffen.',
          'Wir werden bis Freitag eine endgültige Entscheidung machen.',
          'Wir werden bis Freitag eine endgültige Entscheidung stellen.'
        ],
        answer: 0,
        explain: 'Im beruflichen Stil ist „eine Entscheidung treffen“ genau die idiomatische Formulierung.'
      },
      {
        who: 'Auf dem Amt',
        context: 'Du brauchst eine Verlängerung für deinen Aufenthaltstitel und musst ein offizielles Formular einreichen.',
        prompt: 'Welcher Satz passt sprachlich am besten für ein Gespräch auf dem Amt?',
        options: [
          'Ich möchte heute einen Antrag auf Verlängerung tun.',
          'Ich möchte heute einen Antrag auf Verlängerung nehmen.',
          'Ich möchte heute einen Antrag auf Verlängerung stellen.'
        ],
        answer: 2,
        explain: 'Die offizielle Wendung lautet immer „einen Antrag (auf + Akk.) stellen“.'
      }
    ],
    test: [
      {
        prompt: '1. Hast du ___ an dem neuen Fotokurs?',
        options: ['Interesse', 'Entscheidung', 'Rücksicht'],
        answer: 0
      },
      {
        prompt: '2. Ich möchte mich für das tolle Team bedanken und heute von allen Abschied ___.',
        options: ['stellen', 'machen', 'nehmen'],
        answer: 2
      },
      {
        prompt: '3. Kannst du mir vielleicht einen guten Rat ___ ?',
        options: ['treffen', 'geben', 'stellen'],
        answer: 1
      },
      {
        prompt: '4. Die Studierenden haben sachliche Kritik an den neuen Regeln ___.',
        options: ['geübt', 'gestellt', 'gespielt'],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     15. Lückentext-Training B1 (Grammatik-Mix)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'b1-lueckentext-mix',
    level: 'B1',
    group: 'Prüfungstraining',
    title: 'Lückentext-Training B1 (Grammatik-Mix)',
    sub: 'Kasus · Konnektoren · Präpositionen · Verbformen im Kontext',
    verstehen: {
      legend: 'Dunkelblau = Prüfsignal im Satz · Hellblau = Lösung',
      modes: [
        {
          label: 'Schritt 1: Verb & Struktur prüfen',
          slots: [
            { t: 'Ich weiß nicht,', role: '' },
            { t: 'ob', role: 'conj' },
            { t: 'er morgen', role: '' },
            { t: 'mitkommen kann.', role: 'verb' }
          ],
          rule: 'Im B1-Lückentext (Sprachbausteine) zuerst prüfen: Steht das Verb am Ende (Nebensatz) oder auf Pos. 2 (Hauptsatz)?'
        },
        {
          label: 'Schritt 2: Kasus & Endung prüfen',
          slots: [
            { t: 'Wegen', role: 'conj' },
            { t: 'des schlechten Wetters', role: 'mark' },
            { t: 'bleiben wir drinnen.', role: '' }
          ],
          rule: 'Steht vor der Lücke eine Präposition, ein Artikel oder ein Verb mit festem Kasus? Dann Genus + Kasus + Endung gezielt bestimmen!'
        },
        {
          label: 'Schritt 3: Logik im ganzen Absatz',
          slots: [
            { t: 'Er hatte wenig Zeit.', role: '' },
            { t: 'Trotzdem', role: 'conj' },
            { t: 'hat', role: 'verb' },
            { t: 'er uns geholfen.', role: '' }
          ],
          rule: 'Immer den Satz DAVOR und DANACH mitlesen! Oft entscheidet erst der Zusammenhang zwischen Grund (deshalb) und Gegengrund (trotzdem).'
        }
      ],
      trap: 'Häufige Prüfungsfalle: Nicht nur das Wort direkt vor der Lücke lesen! Bei „… habe ich gestern ein ___ Buch gekauft“ verrät erst „ein“ + „Buch“ (Neutrum Akkusativ), dass „interessantes“ richtig ist.'
    },
    regel: [
      {
        prompt: '„Liebe Sara, danke für deine Einladung! Ich freue mich schon sehr ___ deine Geburtstagsfeier.“',
        options: ['über', 'auf', 'an'],
        answer: 1,
        explain: 'Die Feier liegt noch in der Zukunft → „sich freuen auf + Akkusativ“.'
      },
      {
        prompt: '„Leider kann ich erst um 20 Uhr kommen, ___ ich bis 19 Uhr arbeiten muss.“',
        options: ['denn', 'weil', 'deshalb'],
        answer: 1,
        explain: 'Das konjugierte Verb „muss“ steht am Satzende → Nebensatz-Konnektor „weil“ (nicht „denn“!).'
      },
      {
        prompt: '„Wenn ich am Nachmittag nicht arbeiten müsste, ___ ich dir sofort beim Kochen helfen.“',
        options: ['werde', 'würde', 'wäre'],
        answer: 1,
        explain: 'Irrealer Bedingungssatz („nicht arbeiten müsste“) verlangt im Hauptsatz den Konjunktiv II: „würde … helfen“.'
      }
    ],
    praxis: [
      {
        who: 'B1-Sprachbausteine: Brief an die Vermieterin',
        context: '„Sehr geehrte Frau Becker, seit gestern funktioniert die Heizung in (1) Wohnzimmer nicht mehr. (2) es draußen sehr kalt ist, bitte ich Sie um eine schnelle Reparatur.“',
        prompt: 'Welche Kombination füllt (1) und (2) grammatisch UND inhaltlich perfekt?',
        options: [
          '(1) meinem / (2) Da',
          '(1) meinen / (2) Trotzdem',
          '(1) meinem / (2) Obwohl'
        ],
        answer: 0,
        explain: '„in + Dativ Neutrum“ (Wo?) → „meinem Wohnzimmer“; Kälte ist der Grund für die schnelle Reparatur + Verb am Ende → „Da“ (= weil).'
      },
      {
        who: 'B1-Sprachbausteine: Forumsbeitrag „ÖPNV“',
        context: '„Viele Menschen nehmen das Auto, (1) pünktlich zur Arbeit zu kommen. Wenn die Busse zuverlässiger (2), würden sicher mehr Leute umsteigen.“',
        prompt: 'Welche Lösung stimmt für beide Lücken?',
        options: [
          '(1) damit / (2) sind',
          '(1) um / (2) wären',
          '(1) um / (2) waren'
        ],
        answer: 1,
        explain: 'Lücke (1): „… zu kommen“ verlangt „um“. Lücke (2): Irrealer Bedingungssatz („würden … umsteigen“) verlangt Konjunktiv II „wären“.'
      }
    ],
    test: [
      {
        prompt: '1. „Ich habe gestern den ___ Kollegen getroffen, von dem du mir erzählt hast.“',
        options: ['neuen', 'neue', 'neuer'],
        answer: 0
      },
      {
        prompt: '2. „___ ich nach Deutschland kam, sprach ich nur ein paar Wörter Deutsch.“',
        options: ['Wenn', 'Als', 'Wann'],
        answer: 1
      },
      {
        prompt: '3. „Wir gehen heute nicht ins Restaurant, ___ kochen gemeinsam zu Hause.“',
        options: ['aber', 'deshalb', 'sondern'],
        answer: 2
      },
      {
        prompt: '4. „Kannst du mir sagen, ___ der Antrag schon bearbeitet worden ist?“',
        options: ['dass', 'ob', 'weil'],
        answer: 1
      }
    ]
  }
);
