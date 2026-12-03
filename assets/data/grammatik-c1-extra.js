/* ==========================================================================
   Deutsch-Lernen Studio v2 — Grammatik C1 Complete (7 Additional Modules)
   Brings C1 to full coverage matching D:\GitHub\Deutsch-Lernen\grammatik.html
   (c1-subjektive-mv & c1-nominalstil already reside in grammatik-data.js)
   ========================================================================== */
(window.DL_GRAMMATIK = window.DL_GRAMMATIK || []).push(
  /* ═══════════════════════════════════════════════════════════════════════
     1. Modales Partizip (Gerundivum)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-modales-partizip',
    level: 'C1',
    group: 'Attribute & Partizipien',
    title: 'Modales Partizip (Gerundivum)',
    sub: 'zu + Partizip I (die zu lösende Aufgabe = muss/kann gelöst werden)',
    verstehen: {
      legend: 'Dunkelblau = zu + Partizip I + Endung',
      modes: [
        {
          label: 'Notwendigkeit (muss/soll … werden)',
          slots: [
            { t: 'Die', role: '' },
            { t: 'bis Freitag', role: '' },
            { t: 'einzureichenden', role: 'mark' },
            { t: 'Unterlagen', role: '' },
            { t: 'liegen', role: 'verb' },
            { t: 'bereit.', role: '' }
          ],
          rule: 'zu + Partizip I + Adjektivendung drückt eine passivische Notwendigkeit aus: „die Unterlagen, die bis Freitag eingereicht werden müssen“.'
        },
        {
          label: 'Möglichkeit (kann … werden)',
          slots: [
            { t: 'Es handelt sich um', role: '' },
            { t: 'ein leicht', role: '' },
            { t: 'zu behebendes', role: 'mark' },
            { t: 'Problem.', role: '' }
          ],
          rule: 'Mit Adverbien wie „leicht, kaum, schwer“ bedeutet das Gerundivum oft Möglichkeit: „ein Problem, das leicht behoben werden kann“.'
        },
        {
          label: 'Verneinung (darf/kann nicht … werden)',
          slots: [
            { t: 'Das ist ein', role: '' },
            { t: 'nicht', role: 'conj' },
            { t: 'zu unterschätzendes', role: 'mark' },
            { t: 'Risiko.', role: '' }
          ],
          rule: 'Verneintes Gerundivum = Verbot oder Unmöglichkeit im Passiv: „ein Risiko, das nicht unterschätzt werden darf/kann“.'
        }
      ],
      trap: 'Häufige Falle: Das Gerundivum existiert NUR bei transitiven Verben (die ein Passiv bilden können)! Intransitive Verben wie „kommen“ oder „stattfinden“ bilden KEIN Gerundivum. Und bei trennbaren Verben steht „zu“ zwischen Präfix und Stamm: „die durchzuführende Studie“ (nicht: „zu durchführende“).'
    },
    regel: [
      {
        prompt: 'Formen Sie um: „die Entscheidung, die sofort getroffen werden muss“ → „die sofort ___ Entscheidung“',
        options: ['zu treffende', 'getroffene', 'treffende'],
        answer: 0,
        explain: 'Passiv + Notwendigkeit („getroffen werden muss“) wird attributiv mit „zu + Partizip I + Endung“ gebildet: „die sofort zu treffende Entscheidung“.'
      },
      {
        prompt: 'Bei einem trennbaren Verb: „die Daten, die noch ausgewertet werden müssen“ → „die noch ___ Daten“',
        options: ['zu auswertenden', 'auszuwertenden', 'ausgewerteten'],
        answer: 1,
        explain: 'Bei trennbaren Verben („auswerten“) rückt „zu“ direkt zwischen Vorsilbe und Verbstamm: „aus-zu-wertend-en“.'
      },
      {
        prompt: 'Welcher Ausdruck ist grammatisch UNMÖGLICH, weil das Verb intransitiv ist?',
        options: [
          'die zu erwartenden Kosten',
          'der zu klärende Sachverhalt',
          'die bald zu stattfindende Konferenz'
        ],
        answer: 2,
        explain: '„stattfinden“ ist intransitiv und kann kein Passiv bilden („*wird stattgefunden“) → kein Gerundivum möglich! Korrekt wäre einfaches Partizip I: „die bald stattfindende Konferenz“.'
      }
    ],
    praxis: [
      {
        who: 'Prüfungsamt — Fristen richtig lesen',
        context: 'Im Rundschreiben der Universität steht: „Bitte prüfen Sie die bis zum 15. Mai einzureichenden Nachweise sorgfältig.“',
        prompt: 'Was bedeutet diese Formulierung für die Studierenden?',
        options: [
          'Die Nachweise wurden bereits bis zum 15. Mai abgegeben und liegen vor.',
          'Die Nachweise müssen noch bis zum 15. Mai abgegeben werden.',
          'Die Nachweise reichen sich selbstständig ein.'
        ],
        answer: 1,
        explain: '„einzureichenden“ (Gerundivum) = „die eingereicht werden müssen“ (zukünftige Pflicht). Schon erledigte Abgaben hießen „die eingereichten Nachweise“ (Partizip II).'
      },
      {
        who: 'Wissenschaftlicher Kommentar (C1)',
        context: 'Ausgangssatz: „Dieser methodische Faktor darf bei der Auswertung keinesfalls vernachlässigt werden.“',
        prompt: 'Welche Nominalphrase gibt Bedeutung, Kasus und Verbform exakt wieder?',
        options: [
          'ein bei der Auswertung keinesfalls zu vernachlässigender methodischer Faktor',
          'ein bei der Auswertung keinesfalls vernachlässigender methodischer Faktor',
          'ein bei der Auswertung keinesfalls zu vernachlässigter methodischer Faktor'
        ],
        answer: 0,
        explain: 'Ohne „zu“ wäre es aktives Partizip I; mit Partizip II („zu vernachlässigter“) ist die Form ungrammatisch. Nur „zu + Partizip I + -er“ („zu vernachlässigender“) ist korrekt.'
      }
    ],
    test: [
      {
        prompt: '1. Das Gutachten nennt mehrere dringend ___ Mängel.',
        options: ['zu behebende', 'behobene', 'behebende'],
        answer: 0
      },
      {
        prompt: '2. Die ___ Maßnahmen wurden im Ausschuss einstimmig beschlossen. (= müssen umgesetzt werden)',
        options: ['zu umsetzenden', 'umzusetzenden', 'umgesetzten'],
        answer: 1
      },
      {
        prompt: '3. „Eine kaum zu überschätzende Bedeutung“ bedeutet:',
        options: [
          'eine Bedeutung, die kaum überschätzt werden kann',
          'eine Bedeutung, die bereits überschätzt wurde',
          'eine Bedeutung, die niemand beachten muss'
        ],
        answer: 0
      },
      {
        prompt: '4. Welcher Satz enthält ein korrekt gebildetes Gerundivum?',
        options: [
          'Der morgen zu ankommende Gast spricht drei Sprachen.',
          'Der noch zu verhandelnde Vertrag liegt der Rechtsabteilung vor.',
          'Das schnell zu gewachsene Unternehmen sucht Fachkräfte.'
        ],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     2. Konjunktiv II · C1 (Irrealis & als ob)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-konjunktiv2-c1',
    level: 'C1',
    group: 'Verben & Modi',
    title: 'Konjunktiv II · C1 (Irrealis & als ob)',
    sub: 'Irreale Vergleichssätze (als ob / als + Verb) · Modalverben im K2 Verg.',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv II · Hellblau = Vergleichs-Signal',
      modes: [
        {
          label: 'als ob / als wenn (Verb am Ende)',
          slots: [
            { t: 'Er lächelte,', role: '' },
            { t: 'als ob', role: 'conj' },
            { t: 'er den Fehler gar nicht bemerkt', role: '' },
            { t: 'hätte.', role: 'verb' }
          ],
          rule: 'Nach „als ob“ und „als wenn“ steht ein Nebensatz: Das konjugierte Verb im Konjunktiv II wandert ans Ende.'
        },
        {
          label: 'als ohne „ob“ (Verb sofort!)',
          slots: [
            { t: 'Er lächelte,', role: '' },
            { t: 'als', role: 'conj' },
            { t: 'hätte', role: 'verb' },
            { t: 'er den Fehler gar nicht bemerkt.', role: '' }
          ],
          rule: 'Lässt man „ob“ weg, rückt das konjugierte Verb DIREKT hinter „als“ — typisch für gehobenen C1-Stil!'
        },
        {
          label: 'Modalverb K2 Verg. (Nebensatz!)',
          slots: [
            { t: 'Es ärgert mich, dass wir früher', role: '' },
            { t: 'hätten', role: 'verb' },
            { t: 'abreisen', role: 'mark' },
            { t: 'müssen.', role: 'mark' }
          ],
          rule: 'Modalverb im K2 Vergangenheit = „hätte“ + doppelter Infinitiv. Im Nebensatz steht „hätte“ VOR den beiden Infinitiven!'
        }
      ],
      trap: 'Häufige Falle: Im Nebensatz mit doppeltem Infinitiv steht „hätte“ NIEMALS ganz hinten! Richtig: „…, weil er das nicht hätte sagen dürfen.“ (Falsch: „*… sagen dürfen hätte.“) Ebenso falsch: Verb am Ende nach bloßem „als“ („*als er es nicht gewusst hätte“).'
    },
    regel: [
      {
        prompt: 'Sie tat so, als ___ sie von der Umstrukturierung noch nie gehört.',
        options: ['hätte', 'hat', 'würde'],
        answer: 0,
        explain: 'Vorzeitiger irrealer Vergleich ohne „ob“ → „als + hätte“ direkt hinter „als“.'
      },
      {
        prompt: 'Wählen Sie die korrekte Wortstellung im Nebensatz (Modalverb K2 Vergangenheit): „Der Schaden entstand, weil man die Leitung früher ___ .“',
        options: [
          'prüfen müssen hätte',
          'hätte prüfen müssen',
          'hätte geprüft müssen'
        ],
        answer: 1,
        explain: 'Ersatzinfinitiv im Nebensatz: Das finite Hilfsverb „hätte“ steht vor dem doppelten Infinitiv („hätte prüfen müssen“).'
      },
      {
        prompt: 'Es sah ganz danach aus, ___ die Verhandlungen jeden Moment scheitern würden.',
        options: ['als', 'als ob', 'wie'],
        answer: 1,
        explain: 'Das konjugierte Verb („würden“) steht am Satzende → es wird die Nebensatzkonjunktion „als ob“ (oder „als wenn“) benötigt.'
      }
    ],
    praxis: [
      {
        who: 'Beobachtung in einer Konferenz',
        context: 'Ein Abteilungsleiter lehnt sich zurück und schaut aus dem Fenster, während über Budgetkürzungen debattiert wird.',
        prompt: 'Welche C1-Formulierung beschreibt dieses Verhalten stilistisch und grammatisch fehlerfrei?',
        options: [
          'Er verhielt sich, als ihn die gesamte Debatte nichts anginge.',
          'Er verhielt sich, als ginge ihn die gesamte Debatte nichts an.',
          'Er verhielt sich, als ob ginge ihn die gesamte Debatte nichts an.'
        ],
        answer: 1,
        explain: 'Ohne „ob“ steht das finite Verb direkt nach „als“ („als ginge … an“). Bei „als ob“ müsste „anginge“ ans Ende.'
      },
      {
        who: 'Projekt-Nachbesprechung (Kritik an der Vergangenheit)',
        context: 'Fakt: Das Team hat die Sicherheitsprüfung vor dem Start vergessen. Jetzt gibt es einen Systemausfall, und der Projektleiter rügt dieses Versäumnis.',
        prompt: 'Welcher Satz gibt die Kritik des Projektleiters inhaltlich UND grammatisch korrekt wieder?',
        options: [
          'Der Projektleiter betonte, dass das Team die Sicherheitsprüfung gar nicht hätte durchführen müssen.',
          'Der Projektleiter kritisierte, dass das Team die Sicherheitsprüfung vorher hätte durchführen müssen.',
          'Der Projektleiter kritisierte, dass das Team die Sicherheitsprüfung vorher durchführen müssen hätte.'
        ],
        answer: 1,
        explain: 'Satz 1 ist grammatisch korrekt, drückt aber das inhaltliche Gegenteil aus. Satz 3 setzt „hätte“ fälschlich ans Ende. Nur Satz 2 stimmt in Sinn und Ersatzinfinitiv-Stellung („hätte durchführen müssen“).'
      }
    ],
    test: [
      {
        prompt: '1. Er sprach über Tokio, als ___ er dort jahrelang gelebt.',
        options: ['hatte', 'hätte', 'würde'],
        answer: 1
      },
      {
        prompt: '2. Mir war nicht bewusst, dass wir den Antrag persönlich ___ .',
        options: [
          'einreichen sollen hätten',
          'hätten einreichen sollen',
          'hätten eingereicht sollen'
        ],
        answer: 1
      },
      {
        prompt: '3. ___ ich rechtzeitig informiert worden, wäre der Fehler nicht passiert.',
        options: ['Wäre', 'Hätte', 'Wenn wäre'],
        answer: 0
      },
      {
        prompt: '4. Welcher Satz ist im gehobenen C1-Deutsch grammatisch korrekt?',
        options: [
          'Sie reagierte, als ob wäre nichts vorgefallen.',
          'Sie reagierte, als wäre nichts vorgefallen.',
          'Sie reagierte, als nichts vorgefallen wäre.'
        ],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     3. Infinitivkonstruktionen (um/ohne/anstatt … zu)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-infinitivkonstruktionen',
    level: 'C1',
    group: 'Satzbau & Konnektoren',
    title: 'Infinitivkonstruktionen (um/ohne/anstatt … zu)',
    sub: 'Subjektgleichheit vs. Nebensatz mit damit / ohne dass / anstatt dass',
    verstehen: {
      legend: 'Dunkelblau = Infinitivklammer · Hellblau = Konnektor',
      modes: [
        {
          label: 'Gleiches Subjekt → … zu + Inf.',
          slots: [
            { t: 'Die Autorin', role: 'mark' },
            { t: 'kritisierte die Studie,', role: '' },
            { t: 'ohne', role: 'conj' },
            { t: 'eigene Daten', role: '' },
            { t: 'vorzulegen.', role: 'verb' }
          ],
          rule: 'Wenn Haupt- und Nebensatz dasselbe Subjekt haben („die Autorin“), bevorzugt C1 die elegante Infinitivkonstruktion (um/ohne/anstatt … zu).'
        },
        {
          label: 'Anderes Subjekt → Nebensatz',
          slots: [
            { t: 'Das Gesetz', role: 'mark' },
            { t: 'wurde verabschiedet,', role: '' },
            { t: 'ohne dass', role: 'conj' },
            { t: 'die Verbände', role: 'mark' },
            { t: 'angehört wurden.', role: 'verb' }
          ],
          rule: 'Sobald ein neues Subjekt auftaucht („das Gesetz“ ≠ „die Verbände“), MUSS ein Nebensatz mit „damit / ohne dass / anstatt dass“ stehen!'
        },
        {
          label: 'Passiv-Infinitiv (zu + werden)',
          slots: [
            { t: 'Er meldete sich zu Wort,', role: '' },
            { t: 'um', role: 'conj' },
            { t: 'endlich ernst genommen', role: '' },
            { t: 'zu werden.', role: 'verb' }
          ],
          rule: 'Bei gleichem Subjekt in passiver Rolle nutzt man den Passiv-Infinitiv: „Partizip II + zu werden“.'
        }
      ],
      trap: 'Häufige Falle: Wer „um … zu“ trotz Subjektwechsel verwendet, ändert den Sinn komplett! „Ich schickte ihr den Entwurf, um ihn zu korrigieren“ bedeutet, dass ICH ihn korrigiere — für SIE braucht man zwingend: „…, damit sie ihn korrigiert.“'
    },
    regel: [
      {
        prompt: 'Die Dozentin stellte die Folien vorab online, ___ sich die Studierenden gezielt vorbereiten konnten.',
        options: ['um', 'damit', 'ohne dass'],
        answer: 1,
        explain: 'Subjektwechsel („die Dozentin“ ≠ „die Studierenden“) + finaler Zweck → zwingend Nebensatz mit „damit“.'
      },
      {
        prompt: 'Er verließ die Verhandlung vorzeitig, ___ eine Erklärung abzugeben.',
        options: ['ohne', 'ohne dass', 'anstatt dass'],
        answer: 0,
        explain: 'Gleiches Subjekt („er“) + Infinitiv mit „zu“ („abzugeben“) → „ohne … zu“.'
      },
      {
        prompt: '___ das Problem an der Wurzel anzupacken, beschränkte sich der Ausschuss auf symbolische Schritte.',
        options: ['Anstatt dass', 'Anstatt', 'Ohne dass'],
        answer: 1,
        explain: 'Gleiches Subjekt („der Ausschuss“) + Alternative mit „zu + Infinitiv“ („anzupacken“) → „Anstatt … zu“.'
      }
    ],
    praxis: [
      {
        who: 'Logikfalle in einer Geschäfts-E-Mail',
        context: 'Frau Klein sendet ihrem Kollegen Herrn Weber eine Übersichtstabelle. Ihr Ziel: Herr Weber soll die Zahlen vor dem Meeting prüfen.',
        prompt: 'Welcher Satz drückt DIESE Absicht eindeutig und korrekt aus?',
        options: [
          'Frau Klein sendet Herrn Weber die Tabelle, um die Zahlen vor dem Meeting zu prüfen.',
          'Frau Klein sendet Herrn Weber die Tabelle, damit er die Zahlen vor dem Meeting prüft.',
          'Frau Klein sendet Herrn Weber die Tabelle, ohne dass er die Zahlen prüft.'
        ],
        answer: 1,
        explain: 'In Satz 1 bezöge sich „um … zu prüfen“ auf das Subjekt „Frau Klein“ — sie würde also selbst prüfen! Nur Satz 2 markiert den Subjektwechsel mit „damit er …“.'
      },
      {
        who: 'Verbraucherschutz — Vertragsklausel',
        context: 'Ein Abonnement verlängerte sich automatisch. Die Kundin hatte dem jedoch nie zugestimmt.',
        prompt: 'Welche Formulierung ist grammatisch und inhaltlich einwandfrei?',
        options: [
          'Das Abonnement verlängerte sich automatisch, ohne die Kundin zuzustimmen.',
          'Das Abonnement verlängerte sich automatisch, ohne dass die Kundin zugestimmt hatte.',
          'Das Abonnement verlängerte sich automatisch, anstatt dass die Kundin zustimmte.'
        ],
        answer: 1,
        explain: 'Verschiedene Subjekte („das Abonnement“ vs. „die Kundin“) + fehlender Begleitumstand → „ohne dass“ + Nebensatz.'
      }
    ],
    test: [
      {
        prompt: '1. Der Konzern investiert in Forschung, ___ seine Wettbewerbsfähigkeit langfristig ___ .',
        options: [
          'damit / zu sichern',
          'um / zu sichern',
          'um / sichern'
        ],
        answer: 1
      },
      {
        prompt: '2. Die Baustelle wurde eingerichtet, ___ die Anwohner rechtzeitig informiert worden wären.',
        options: ['ohne', 'ohne dass', 'anstatt'],
        answer: 1
      },
      {
        prompt: '3. Sie blieb ruhig, anstatt sich von der provokanten Frage ___ .',
        options: [
          'zu aus der Ruhe bringen lassen',
          'aus der Ruhe bringen zu lassen',
          'aus der Ruhe zu bringen lassen'
        ],
        answer: 1
      },
      {
        prompt: '4. Welcher Satz ist korrekt?',
        options: [
          'Ich wiederhole die Frage, um alle Teilnehmer sie gut zu verstehen.',
          'Ich wiederhole die Frage, damit alle Teilnehmer sie gut verstehen.',
          'Ich wiederhole die Frage, damit alle Teilnehmer sie gut zu verstehen.'
        ],
        answer: 1
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     4. Funktionsverbgefüge (C1)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-funktionsverbgefuege',
    level: 'C1',
    group: 'Wissenschafts- & Fachstil',
    title: 'Funktionsverbgefüge (C1)',
    sub: 'in Betracht ziehen · unter Beweis stellen · zum Ausdruck bringen · zur Sprache kommen',
    verstehen: {
      legend: 'Dunkelblau = Nomen + Funktionsverb',
      modes: [
        {
          label: 'Aktivische FVG (handeln)',
          slots: [
            { t: 'Die Jury', role: '' },
            { t: 'zieht', role: 'verb' },
            { t: 'mehrere Vorschläge', role: '' },
            { t: 'in Betracht.', role: 'mark' }
          ],
          rule: 'Die Bedeutung steckt im Nomen („Betracht“), das Funktionsverb („ziehen“) trägt Grammatik und Aktiv-Rolle (= erwägen).'
        },
        {
          label: 'Passivische FVG (geschehen)',
          slots: [
            { t: 'Auf dem Gipfel', role: '' },
            { t: 'kam', role: 'verb' },
            { t: 'auch die Energiekrise', role: '' },
            { t: 'zur Sprache.', role: 'mark' }
          ],
          rule: 'Verben wie „kommen, geraten, finden, stehen“ erzeugen oft eine passivische Bedeutung: „zur Sprache kommen“ = besprochen werden.'
        },
        {
          label: 'Aktionsart (Beginn / Zustand / Ende)',
          slots: [
            { t: 'Die Reform', role: '' },
            { t: 'tritt', role: 'verb' },
            { t: 'ab Januar', role: '' },
            { t: 'in Kraft.', role: 'mark' }
          ],
          rule: 'Funktionsverben differenzieren Phasen präzise: „in Kraft treten“ (Beginn) · „in Kraft sein“ (Zustand) · „außer Kraft setzen“ (Beendigung).'
        }
      ],
      trap: 'Häufige Falle: Funktionsverben sind lexikalisch fest gebunden und nicht beliebig austauschbar! Man sagt „Kritik üben an (+ Dat.)“ (nicht „*machen“), „in Betracht ziehen“ (nicht „*nehmen“) und „eine Entscheidung treffen“ (nicht „*tun“). Auch Artikel und Präposition sind fix.'
    },
    regel: [
      {
        prompt: 'In dem Interview ___ die Wissenschaftlerin ihre Besorgnis deutlich ___ .',
        options: [
          'brachte / zum Ausdruck',
          'zog / zum Ausdruck',
          'stellte / im Ausdruck'
        ],
        answer: 0,
        explain: 'Das feste Funktionsverbgefüge für „ausdrücken“ lautet „etwas zum Ausdruck bringen“.'
      },
      {
        prompt: 'Mit diesem Projekt konnte das junge Team seine Fachkompetenz eindrucksvoll ___ .',
        options: [
          'unter Beweis ziehen',
          'unter Beweis stellen',
          'in Beweis bringen'
        ],
        answer: 1,
        explain: '„etwas unter Beweis stellen“ = etwas beweisen / zeigen.'
      },
      {
        prompt: 'Welches Funktionsverbgefüge entspricht dem Passiv „wird kaum beachtet / wird vergessen“?',
        options: [
          'in Vergessenheit geraten',
          'in Vergessenheit stellen',
          'zur Vergessenheit bringen'
        ],
        answer: 0,
        explain: '„geraten“ drückt einen unabsichtlichen Vorgang aus: „in Vergessenheit geraten“ = allmählich vergessen werden.'
      }
    ],
    praxis: [
      {
        who: 'Aktiv vs. Passiv im Gremienprotokoll',
        context: 'Subjekt des Satzes ist „ein heikler Finanzierungspunkt“ (kein Mensch handelt als Subjekt!).',
        prompt: 'Welches Funktionsverbgefüge passt logisch zu diesem Subjekt?',
        options: [
          'Während der Sitzung brachte ein heikler Finanzierungspunkt zur Sprache.',
          'Während der Sitzung kam ein heikler Finanzierungspunkt zur Sprache.',
          'Während der Sitzung stellte ein heikler Finanzierungspunkt zur Sprache.'
        ],
        answer: 1,
        explain: 'Eine Person „bringt etwas zur Sprache“ (aktiv). Wenn das Thema selbst Subjekt ist, steht die passivische Entsprechung: „etwas kommt zur Sprache“.'
      },
      {
        who: 'Pressemitteilung — Aktionsart präzise wählen',
        context: 'Das Parlament hat ein neues Datenschutzgesetz verabschiedet. Ab dem 1. Juli gilt es offiziell zum ersten Mal.',
        prompt: 'Welche Formulierung trifft diesen zeitlichen Übergang exakt?',
        options: [
          'Das neue Datenschutzgesetz wird am 1. Juli außer Kraft gesetzt.',
          'Das neue Datenschutzgesetz tritt am 1. Juli in Kraft.',
          'Das neue Datenschutzgesetz zieht am 1. Juli in Betracht.'
        ],
        answer: 1,
        explain: '„in Kraft treten“ bezeichnet genau den Beginn der Gültigkeit eines Gesetzes; „außer Kraft setzen“ wäre das Gegenteil (Aufhebung).'
      }
    ],
    test: [
      {
        prompt: '1. Für die Finanzierung ___ derzeit zwei alternative Modelle ___ .',
        options: [
          'stehen / zur Verfügung',
          'bringen / zur Verfügung',
          'ziehen / in Verfügung'
        ],
        answer: 0
      },
      {
        prompt: '2. Die Opposition ___ scharfe Kritik ___ dem Entwurf der Regierung.',
        options: [
          'machte / über',
          'übte / an',
          'führte / auf'
        ],
        answer: 1
      },
      {
        prompt: '3. „Eine Vereinbarung treffen“ bedeutet im Verbalstil am ehesten:',
        options: [
          'etwas vereinbaren',
          'jemanden zufällig treffen',
          'eine Vereinbarung auflösen'
        ],
        answer: 0
      },
      {
        prompt: '4. Nach langen Diskussionen ___ die Reform endlich ___ . (= wurde umgesetzt)',
        options: [
          'kam / zur Umsetzung',
          'stellte / zur Umsetzung',
          'nahm / in Umsetzung'
        ],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     5. Wortbildung (Präfixe · Suffixe · Ableitungen)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-wortbildung',
    level: 'C1',
    group: 'Wissenschafts- & Fachstil',
    title: 'Wortbildung (Präfixe · Suffixe · Ableitungen)',
    sub: 'Nomen- & Adjektivbildung (-bar, -lich, -sam, -haft, ver-, ent-, miss-)',
    verstehen: {
      legend: 'Dunkelblau = Präfix / Suffix (Bedeutungsträger)',
      modes: [
        {
          label: 'Adjektiv-Suffixe (-bar / -los / -voll)',
          slots: [
            { t: 'nachvollzieh', role: '' },
            { t: 'bar', role: 'mark' },
            { t: '· folgen', role: '' },
            { t: 'los', role: 'mark' },
            { t: '· anspruchs', role: '' },
            { t: 'voll', role: 'mark' }
          ],
          rule: '„-bar“ drückt passivische Möglichkeit aus (= kann nachvollzogen werden), „-los“ bedeutet „ohne“, „-voll“ bedeutet „reich an“.'
        },
        {
          label: 'Verbpräfixe (ent- / ver- / miss-)',
          slots: [
            { t: 'ent', role: 'conj' },
            { t: 'lasten ·', role: '' },
            { t: 'ver', role: 'conj' },
            { t: 'fälschen ·', role: '' },
            { t: 'miss', role: 'conj' },
            { t: 'deuten', role: '' }
          ],
          rule: '„ent-“ = wegnehmen/befreien (Last nehmen), „ver-“ = verändern/fehlerhaft handeln, „miss-“ = falsch/negativ (immer untrennbar!).'
        },
        {
          label: 'Nomen-Suffixe & Genus',
          slots: [
            { t: 'die', role: 'mark' },
            { t: 'Machbar', role: '' },
            { t: 'keit', role: 'mark' },
            { t: '· das', role: 'mark' },
            { t: 'Ergeb', role: '' },
            { t: 'nis', role: 'mark' }
          ],
          rule: 'Nomen auf -heit, -keit, -ung, -schaft, -tät, -ion sind IMMER feminin (die); Nomen auf -ment, -tum meist neutral (das).'
        }
      ],
      trap: 'Häufige Falle: Ähnliche Ableitungen haben oft ganz verschiedene Bedeutungen! „verständlich“ (= klar formuliert) ≠ „verständnisvoll“ (= einfühlsam); „kindlich“ (= wie ein Kind, neutral) ≠ „kindisch“ (= albern, abwertend). Und Verben mit „miss-“ bilden das Partizip II OHNE „ge-“: „hat missverstanden“!'
    },
    regel: [
      {
        prompt: 'Welches Adjektiv bedeutet „kann wissenschaftlich bewiesen werden“?',
        options: ['beweisbar', 'beweislos', 'beweishaft'],
        answer: 0,
        explain: 'Das Suffix „-bar“ leitet aus transitiven Verben passivische Möglichkeitsadjektive ab: „beweisbar“ = kann bewiesen werden.'
      },
      {
        prompt: 'Welche Partizip-II-Form von „misslingen“ ist korrekt? „Das Experiment ist leider ___ .“',
        options: ['gemisslungen', 'missgelungen', 'misslungen'],
        answer: 2,
        explain: '„miss-“ ist ein untrennbares Präfix → im Partizip II steht KEIN „ge-“ („misslungen“).'
      },
      {
        prompt: 'Welches Verb drückt aus, dass eine vorhandene Belastung reduziert oder weggenommen wird?',
        options: ['belasten', 'entlasten', 'überlasten'],
        answer: 1,
        explain: 'Das Präfix „ent-“ signalisiert das Entfernen oder Befreien von etwas: „entlasten“ = von einer Last befreien.'
      }
    ],
    praxis: [
      {
        who: 'Feine Bedeutungsnuance im Berufsalltag',
        context: 'Ein Mitarbeiter hat einen familiären Notfall. Seine Vorgesetzte hört ihm empathisch zu und gewährt sofort Sonderurlaub.',
        prompt: 'Welches Adjektiv beschreibt die Reaktion der Vorgesetzten treffend?',
        options: [
          'Sie reagierte äußerst verständlich auf die schwierige Situation.',
          'Sie reagierte äußerst verständnisvoll auf die schwierige Situation.',
          'Sie reagierte äußerst verständigbar auf die schwierige Situation.'
        ],
        answer: 1,
        explain: '„verständlich“ bezieht sich auf Klarheit/Nachvollziehbarkeit einer Aussage; „verständnisvoll“ bezeichnet menschliches Mitgefühl und Empathie.'
      },
      {
        who: 'Wissenschaftlicher Artikel — Gegenbeweis',
        context: 'Bisher galt These A. Neue Messdaten aus dem Labor zeigen jedoch eindeutig, dass These A nicht stimmen kann.',
        prompt: 'Welches abgeleitete Verb gibt diesen Widerspruch präzise wieder?',
        options: [
          'Die neuen Messdaten bekräftigen die bisherige These.',
          'Die neuen Messdaten entkräften die bisherige These.',
          'Die neuen Messdaten verkräften die bisherige These.'
        ],
        answer: 1,
        explain: '„ent-“ nimmt die Kraft weg: „entkräften“ = widerlegen / die Gültigkeit nehmen. „bekräftigen“ bedeutet das Gegenteil (bestätigen).'
      }
    ],
    test: [
      {
        prompt: '1. Die Ergebnisse der Studie sind für Laien leider kaum ___ .',
        options: ['nachvollziehbar', 'nachvollziehend', 'nachvollzugslos'],
        answer: 0
      },
      {
        prompt: '2. Seine Bemerkung wurde von mehreren Medien völlig ___ .',
        options: ['missgedeutet', 'gemissdeutet', 'missdeutet'],
        answer: 2
      },
      {
        prompt: '3. Welches Nomen ist aufgrund seines Suffixes sicher FEMININ (die)?',
        options: ['Dokument', 'Nachhaltigkeit', 'Eigentum'],
        answer: 1
      },
      {
        prompt: '4. Welches Wortpaar zeigt den echten Bedeutungsunterschied im C1-Wortschatz?',
        options: [
          'wirtschaftlich (ökonomisch/sparsam) vs. wirtschaftsbezogen (auf die Wirtschaft bezogen)',
          'lösbar (schon gelöst) vs. gelöst (kann gelöst werden)',
          'entwerten (wertvoller machen) vs. aufwerten (Wert wegnehmen)'
        ],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     6. Modalpartikeln (doch · ja · wohl · halt · eben · bloß)
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-modalpartikeln',
    level: 'C1',
    group: 'Nuancen & Pragmatik',
    title: 'Modalpartikeln (doch · ja · wohl · halt · eben · bloß)',
    sub: 'Feine Sprecherhaltung · Unbetont im Mittelfeld · Kontextlogik',
    verstehen: {
      legend: 'Dunkelblau = Modalpartikel (unbetont im Mittelfeld)',
      modes: [
        {
          label: 'ja & doch (Wissen / Widerspruch)',
          slots: [
            { t: 'Du hast den Bericht', role: '' },
            { t: 'ja', role: 'mark' },
            { t: 'schon fertig! — Das habe ich dir', role: '' },
            { t: 'doch', role: 'mark' },
            { t: 'versprochen.', role: '' }
          ],
          rule: '„ja“ (Aussage) zeigt Staunen oder geteiltes Wissen; „doch“ erinnert an etwas bereits Bekanntes oder mildert einen Widerspruch.'
        },
        {
          label: 'wohl & eben/halt (Vermutung / Akzeptanz)',
          slots: [
            { t: 'Sie hat den Zug', role: '' },
            { t: 'wohl', role: 'mark' },
            { t: 'verpasst. Da müssen wir', role: '' },
            { t: 'eben', role: 'mark' },
            { t: 'warten.', role: '' }
          ],
          rule: '„wohl“ drückt eine vorsichtige Vermutung aus; „eben / halt“ signalisieren, dass eine Tatsache unveränderlich ist.'
        },
        {
          label: 'bloß / nur (Warnung / Dringlichkeit)',
          slots: [
            { t: 'Vergiss', role: 'verb' },
            { t: 'bloß', role: 'mark' },
            { t: 'die Unterschrift nicht!', role: '' }
          ],
          rule: 'Im Imperativ oder in W-Fragen verstärken „bloß / nur“ eine eindringliche Warnung oder echte Ratlosigkeit.'
        }
      ],
      trap: 'Häufige Falle: Modalpartikeln stehen IMMER unbetont im Mittelfeld (nach dem finiten Verb und meist nach Pronomen) — sie können NIEMALS allein auf Position 1 stehen! Falsch: „*Halt kann man nichts machen.“ Richtig: „Da kann man halt nichts machen.“'
    },
    regel: [
      {
        prompt: 'Ein Freund fragt überrascht nach einer Tatsache, die er eigentlich schon wusste. Welche Partikel passt in die Erinnerung? „Das haben wir ___ gestern beschlossen!“',
        options: ['doch', 'wohl', 'bloß'],
        answer: 0,
        explain: 'Unbetontes „doch“ im Aussagesatz erinnert den Gesprächspartner an etwas bereits Bekanntes.'
      },
      {
        prompt: 'Niemand weiß sicher, warum der Kollege fehlt. Welche Partikel drückt eine vorsichtige Vermutung aus? „Er liegt ___ mit Fieber im Bett.“',
        options: ['bloß', 'wohl', 'eben'],
        answer: 1,
        explain: '„wohl“ signalisiert eine unsichere Vermutung (= wahrscheinlich / vermutlich).'
      },
      {
        prompt: 'In welchem Satz steht die Modalpartikel an einer grammatisch KORREKTEN Position?',
        options: [
          'Ja ist das Wetter heute erstaunlich mild.',
          'Das Wetter ist heute ja erstaunlich mild.',
          'Das Wetter ist heute erstaunlich mild ja.'
        ],
        answer: 1,
        explain: 'Modalpartikeln stehen im Mittelfeld (vor dem rhematischen Kern „erstaunlich mild“), niemals im Vorfeld (Pos. 1) oder ganz am Ende.'
      }
    ],
    praxis: [
      {
        who: 'Feiner Ton in einer Seminar-Diskussion',
        context: 'Die Gruppe wollte draußen essen, aber ein plötzliches Gewitter zieht auf. Niemand kann das Wetter ändern.',
        prompt: 'Welche Bemerkung drückt pragmatische Akzeptanz (ohne Vorwurf) am natürlichsten aus?',
        options: [
          'Dann essen wir eben drinnen.',
          'Dann essen wir bloß drinnen.',
          'Dann essen wir doch drinnen?'
        ],
        answer: 0,
        explain: '„eben“ (wie umgangssprachlich „halt“) drückt sachliche Akzeptanz einer unveränderlichen Situation aus.'
      },
      {
        who: 'Nuance verstehen — Warnung vs. Vermutung',
        context: 'Satz A: „Mach bloß keinen Fehler im Antrag!“ vs. Satz B: „Du hast wohl einen Fehler im Antrag gemacht.“',
        prompt: 'Welche Einschätzung beschreibt den Unterschied zwischen beiden Sätzen genau?',
        options: [
          'Beide Sätze drücken dieselbe unsichere Vermutung aus.',
          'Satz A ist eine eindringliche Warnung; Satz B äußert eine vorsichtige Vermutung über die Vergangenheit.',
          'Satz A drückt Resignation aus; Satz B ist ein strenger Befehl.'
        ],
        answer: 1,
        explain: '„bloß“ im Imperativ verstärkt die Warnung massiv; „wohl“ im Aussagesatz markiert eine höfliche, unsichere Vermutung.'
      }
    ],
    test: [
      {
        prompt: '1. Wo habe ich ___ meinen Ausweis hingelegt? (Ratlosigkeit)',
        options: ['eben', 'bloß', 'ja'],
        answer: 1
      },
      {
        prompt: '2. Du siehst ___ total erschöpft aus — mach lieber eine Pause! (Überraschte Feststellung)',
        options: ['ja', 'bloß', 'denn'],
        answer: 0
      },
      {
        prompt: '3. Kannst du mir ___ kurz das Dokument weiterleiten? (Freundliche Abschwächung)',
        options: ['bloß', 'mal', 'eben'],
        answer: 1
      },
      {
        prompt: '4. Welcher Satz drückt eine höfliche, interessierte Rückfrage aus?',
        options: [
          'Wie spät ist es denn eigentlich?',
          'Wie spät ist es halt eigentlich?',
          'Denn wie spät ist es eigentlich?'
        ],
        answer: 0
      }
    ]
  },

  /* ═══════════════════════════════════════════════════════════════════════
     7. Grafiken & Daten präzise beschreiben
     ═══════════════════════════════════════════════════════════════════════ */
  {
    id: 'c1-grafik-beschreiben',
    level: 'C1',
    group: 'Wissenschafts- & Fachstil',
    title: 'Grafiken & Daten präzise beschreiben',
    sub: '4-Schritte-Aufbau · Tendenzen (stagnieren · sprunghaft ansteigen · Anteil)',
    verstehen: {
      legend: 'Dunkelblau = Präzise Daten-Sprache · Hellblau = Präposition',
      modes: [
        {
          label: 'Schritt 1–2: Thema & Überblick',
          slots: [
            { t: 'Das Balkendiagramm', role: '' },
            { t: 'gibt Aufschluss über', role: 'verb' },
            { t: 'die Entwicklung der Strompreise', role: 'mark' },
            { t: 'im Zeitraum von 2015 bis 2025.', role: '' }
          ],
          rule: '4-Schritte-Aufbau in C1-Prüfungen: 1. Thema/Quelle/Zeitraum → 2. Gesamttrend → 3. Auffällige Details/Vergleiche → 4. Fazit/Ausblick.'
        },
        {
          label: 'Präzise Differenz: um vs. auf',
          slots: [
            { t: 'Der Anteil', role: '' },
            { t: 'stieg', role: 'verb' },
            { t: 'um', role: 'conj' },
            { t: '12 Prozentpunkte', role: 'mark' },
            { t: 'auf', role: 'conj' },
            { t: '47 Prozent.', role: 'mark' }
          ],
          rule: '„um“ nennt die DIFFERENZ (+12 Prozentpunkte), „auf“ nennt den ZIELWERT (Endstand 47 %). Verwechslung verfälscht die Statistik!'
        },
        {
          label: 'Dynamik & Stillstand',
          slots: [
            { t: 'Während die Zahlen zunächst', role: '' },
            { t: 'stagnierten,', role: 'verb' },
            { t: 'sind sie 2023', role: '' },
            { t: 'sprunghaft angestiegen.', role: 'mark' }
          ],
          rule: 'Statt monoton „hochgehen / runtergehen“ nutzt C1 präzise Verben: „stagnieren, rückläufig sein, sich verdoppeln, einen Höchststand erreichen“.'
        }
      ],
      trap: 'Häufige Falle: „steigen um“ (Differenz) und „steigen auf“ (Endwert) werden oft verwechselt! Wenn eine Quote von 20 % auf 30 % wächst, steigt sie „auf 30 %“ bzw. „um 10 Prozentpunkte“ (was relativ sogar +50 % bedeutet!) — NIEMALS „*auf 10 %“.'
    },
    regel: [
      {
        prompt: 'Der Anteil der Homeoffice-Nutzung wuchs von 15 % im Jahr 2019 ___ 35 % im Jahr 2024.',
        options: ['um', 'auf', 'bei'],
        answer: 1,
        explain: '35 % ist der erreichte Zielwert → „wachsen / steigen auf + Akkusativ“.'
      },
      {
        prompt: 'Welcher Ausdruck beschreibt am präzisesten, dass ein Wert über vier Jahre hinweg unverändert bleibt?',
        options: [
          'Der Wert ist sprunghaft angestiegen.',
          'Der Wert hat bei rund 40 % stagniert.',
          'Der Wert ist deutlich rückläufig.'
        ],
        answer: 1,
        explain: '„stagnieren“ bedeutet Stillstand ohne nennenswerte Zu- oder Abnahme.'
      },
      {
        prompt: 'Welche Verb-Präposition-Kombination ist im C1-Fachstil korrekt? „Die Gesamtausgaben ___ sich im Vorjahr ___ 2,4 Milliarden Euro.“',
        options: [
          'beliefen / auf',
          'betrugen / auf',
          'ergaben / um'
        ],
        answer: 0,
        explain: 'Festes Daten-Verb: „sich belaufen auf + Akk.“ (dagegen steht „betragen“ OHNE Präposition: „betrugen 2,4 Milliarden Euro“).'
      }
    ],
    praxis: [
      {
        who: 'Datenreihe exakt auswerten (Goethe/TestDaF C1)',
        context: 'Anteil erneuerbarer Energien im Strommix: 2018 = 20 % · 2020 = 20 % · 2022 = 20 % · 2025 = 40 %.',
        prompt: 'Welcher Satz gibt diese gesamte Entwicklung mathematisch UND sprachlich exakt wieder?',
        options: [
          'Zwischen 2018 und 2022 stagnierte der Anteil bei 20 %, bevor er sich bis 2025 verdoppelte.',
          'Zwischen 2018 und 2022 sank der Anteil um 20 %, danach stieg er auf 20 Prozentpunkte.',
          'Von 2018 bis 2025 ging der Anteil kontinuierlich zurück und halbierte sich auf 40 %.'
        ],
        answer: 0,
        explain: '20 % → 20 % → 20 % = Stagnation bei 20 %; 20 % → 40 % = Verdoppelung. Beide anderen Aussagen widersprechen den Zahlen.'
      },
      {
        who: 'Zahlenvergleich ohne Rechen- oder Grammatikfehler',
        context: 'Anzahl ausländischer Studierender an der Universität: 2020 = 15.000 · 2025 = 18.000.',
        prompt: 'Welche Formulierung ist sowohl sachlich als auch grammatisch einwandfrei?',
        options: [
          'Die Zahl der internationalen Studierenden stieg auf 3.000 um 18.000 an.',
          'Die Zahl der internationalen Studierenden stieg um 3.000 auf insgesamt 18.000 an.',
          'Die Zahl der internationalen Studierenden betrug auf 18.000.'
        ],
        answer: 1,
        explain: 'Differenz = „um 3.000“, Endstand = „auf 18.000“. Satz 1 vertauscht beide Präpositionen, Satz 3 benutzt fälschlich „auf“ nach „betragen“.'
      }
    ],
    test: [
      {
        prompt: '1. Das Liniendiagramm ___ die Entwicklung der Geburtenrate in Deutschland seit 1990.',
        options: ['veranschaulicht', 'spricht über', 'sagt'],
        answer: 0
      },
      {
        prompt: '2. Nach einem starken Rückgang ___ die Verkaufszahlen 2024 wieder einen Höchststand.',
        options: ['erreichten', 'stiegen', 'betrugen'],
        answer: 0
      },
      {
        prompt: '3. Den größten Anteil an den Gesamtkosten ___ die Personalkosten ___ .',
        options: [
          'stellen / auf',
          'machen / aus',
          'belaufen / auf'
        ],
        answer: 1
      },
      {
        prompt: '4. Welche Formulierung gehört in Schritt 2 (Gesamtüberblick) einer Grafikbeschreibung?',
        options: [
          'Die Daten stammen vom Statistischen Bundesamt aus dem Jahr 2025.',
          'Auf den ersten Blick fällt auf, dass sich zwei gegensätzliche Trends abzeichnen.',
          'Zusammenfassend lässt sich festhalten, dass weitere Reformen nötig sind.'
        ],
        answer: 1
      }
    ]
  }
);
