/* ==========================================================================
   Deutsch Studio v2 — Grammatik Trainer Data: B2 Erweiterung (16 Module)
   4-Stage Anti-Rote Model per Topic:
     1. Verstehen (interactive visual contrast + common trap)
     2. Nach Regel (targeted rule-mechanism checks)
     3. Echte Praxis (real-life situations requiring meaning + logic + form)
     4. Schnelltest (4 unassisted quick-check items graded all at once)
   ========================================================================== */
(window.DL_GRAMMATIK = window.DL_GRAMMATIK || []).push(
  /* ───────────────────────────────────────────────────────────────────────
     1. Passiv B2+ & Passiversatzformen
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-passiv-plus',
    level: 'B2',
    group: 'Verben & Passiv',
    title: 'Passiv B2+ & Passiversatzformen',
    sub: 'Passiv Perfekt · Modalverben · sich lassen · -bar · sein + zu',
    verstehen: {
      legend: 'Dunkelblau = Passivform / Ersatzkonstruktion',
      modes: [
        {
          label: 'Passiv Perfekt & Modalverb',
          slots: [
            { t: 'Der Vertrag', role: '' },
            { t: 'ist', role: 'verb' },
            { t: 'gestern', role: '' },
            { t: 'unterzeichnet worden.', role: 'mark' }
          ],
          rule: 'Passiv Perfekt bildet man mit „sein + Partizip II + worden“ (ohne „ge-“!). Mit Modalverb: „muss unterzeichnet werden“.'
        },
        {
          label: 'sich lassen + Infinitiv (Möglichkeit)',
          slots: [
            { t: 'Das Problem', role: '' },
            { t: 'lässt sich', role: 'mark' },
            { t: 'schnell', role: '' },
            { t: 'lösen.', role: 'verb' }
          ],
          rule: '„sich lassen + Infinitiv“ ersetzt „können + Passiv“ (= Das Problem kann schnell gelöst werden). Häufig in Sach- und Fachtexten.'
        },
        {
          label: 'sein + zu + Infinitiv / -bar',
          slots: [
            { t: 'Die Frist', role: '' },
            { t: 'ist', role: 'verb' },
            { t: 'unbedingt', role: '' },
            { t: 'einzuhalten.', role: 'mark' }
          ],
          rule: '„sein + zu + Infinitiv“ drückt Pflicht („muss eingehalten werden“) oder Möglichkeit aus; Adjektive auf „-bar/-lich“ (lösbar, leserlich) drücken Möglichkeit aus.'
        }
      ],
      trap: 'Häufige Falle: Im Passiv Perfekt steht IMMER „worden“, niemals „geworden“! „geworden“ gehört nur zum Vollverb „werden“ („Er ist Arzt geworden“ vs. „Er ist operiert worden“).'
    },
    regel: [
      {
        prompt: 'Alle Bewerbungsunterlagen ___ bereits gestern ___ .',
        options: [
          'haben … geprüft worden',
          'sind … geprüft worden',
          'sind … geprüft geworden'
        ],
        answer: 1,
        explain: 'Passiv Perfekt verwendet immer das Hilfsverb „sein“ und „worden“ (ohne „ge-“): „sind geprüft worden“.'
      },
      {
        prompt: 'Welcher Satz hat dieselbe Bedeutung wie „Das Dokument kann nicht geöffnet werden“?',
        options: [
          'Das Dokument lässt sich nicht öffnen.',
          'Das Dokument ist nicht zu öffnen müssen.',
          'Das Dokument wird nicht öffnen gelassen.'
        ],
        answer: 0,
        explain: '„sich lassen + Infinitiv“ ist die elegante Passiversatzform für „können + Passiv“.'
      },
      {
        prompt: 'Das Formular ___ vollständig ___ und bis Freitag abgegeben werden.',
        options: [
          'muss … auszufüllen',
          'muss … ausgefüllt',
          'ist … ausfüllen'
        ],
        answer: 1,
        explain: 'Passiv mit Modalverb: „muss ausgefüllt (werden)“ — Partizip II + Infinitiv „werden“ am Satzende.'
      }
    ],
    praxis: [
      {
        who: 'Labor-Sicherheitsvorschrift',
        context: 'An der Tür eines Chemielabors soll ein sachliches, verbindliches Verbot für alle Mitarbeitenden stehen (Pflicht, keine bloße Option).',
        prompt: 'Welche Formulierung trifft den verbindlichen Ton einer Dienstanweisung am genauesten?',
        options: [
          'Schutzbrillen lassen sich im Labor tragen.',
          'Schutzbrillen sind im gesamten Laborbereich zu tragen.',
          'Schutzbrillen sind im Labor tragbar.'
        ],
        answer: 1,
        explain: '„sich lassen“ und „-bar“ drücken nur Möglichkeit aus („kann getragen werden“). Für eine klare Pflicht braucht man „sein + zu + Infinitiv“ („sind zu tragen“ = müssen getragen werden).'
      },
      {
        who: 'Reklamation im Kundenservice',
        context: 'Ein Kunde fragt per E-Mail, ob ein Wasserschaden am Smartphone repariert werden kann. Die Technikerin bestätigt, dass eine Reparatur grundsätzlich möglich ist.',
        prompt: 'Welche Antwort ist grammatisch und inhaltlich stimmig?',
        options: [
          'Nach unserer Prüfung ist der Schaden leider unreparierbar geworden.',
          'Nach unserer Prüfung lässt sich der Schaden fachgerecht beheben.',
          'Nach unserer Prüfung muss der Schaden nicht zu beheben sein.'
        ],
        answer: 1,
        explain: '„lässt sich beheben“ = „kann behoben werden“. Satz 1 verneint die Reparatur, Satz 3 ist grammatisch falsch konstruiert.'
      }
    ],
    test: [
      {
        prompt: '1. Das alte Rathaus ___ im letzten Jahr komplett ___ .',
        options: ['ist … renoviert worden', 'hat … renoviert worden', 'ist … renoviert geworden'],
        answer: 0
      },
      {
        prompt: '2. Die Handschrift des Arztes ist kaum ___ .',
        options: ['zu lesen lassen', 'lesbar', 'gelesen worden'],
        answer: 1
      },
      {
        prompt: '3. Vor dem Update ___ alle wichtigen Daten gesichert ___ .',
        options: ['müssen … werden', 'müssen … worden', 'sind … zu werden'],
        answer: 0
      },
      {
        prompt: '4. Der Fleck auf dem Mantel ___ leicht entfernen.',
        options: ['ist sich', 'lässt sich', 'wird sich'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     2. Verben B2: Rektion & Valenz
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-verben-valenz',
    level: 'B2',
    group: 'Verben & Passiv',
    title: 'Verben B2: Rektion & Valenz',
    sub: 'Präpositionalobjekte · reflexive Verben · feste Ergänzungen',
    verstehen: {
      legend: 'Dunkelblau = Präposition + Kasus / Pronominaladverb',
      modes: [
        {
          label: 'Feste Präposition + Kasus',
          slots: [
            { t: 'Die Firma', role: '' },
            { t: 'verzichtet', role: 'verb' },
            { t: 'auf', role: 'mark' },
            { t: 'eine Erhöhung der Preise.', role: 'mark' }
          ],
          rule: 'Viele B2-Verben verlangen eine feste Präposition mit festem Kasus: verzichten auf + A, verfügen über + A, bestehen aus + D, zweifeln an + D.'
        },
        {
          label: 'Reflexiv + Präpositionalobjekt',
          slots: [
            { t: 'Ich', role: '' },
            { t: 'erkundige mich', role: 'verb' },
            { t: 'nach', role: 'mark' },
            { t: 'den Lieferbedingungen.', role: 'mark' }
          ],
          rule: 'Achte auf den Reflexivkasus (Akkusativ vs. Dativ): „sich (A) gewöhnen an + A“, aber „sich (D) etwas vorstellen“, „sich (A) kümmern um + A“.'
        },
        {
          label: 'da(r)- als Platzhalter vor Nebensatz',
          slots: [
            { t: 'Sie', role: '' },
            { t: 'besteht', role: 'verb' },
            { t: 'darauf,', role: 'mark' },
            { t: 'dass alle pünktlich sind.', role: '' }
          ],
          rule: 'Folgt ein dass- oder Infinitivsatz auf ein Präpositionalverb, steht im Hauptsatz meist das Korrelat „da(r)- + Präposition“ (darauf, darüber, davon).'
        }
      ],
      trap: 'Häufige Falle: „bestehen“ ändert je nach Präposition komplett die Bedeutung! „bestehen aus + D“ (Material), „bestehen in + D“ (Kern einer Sache), „bestehen auf + D/A“ (etwas fordern).'
    },
    regel: [
      {
        prompt: 'Das neue Forschungszentrum verfügt ___ modernste Messgeräte.',
        options: ['an', 'über', 'auf'],
        answer: 1,
        explain: 'Die feste Rektion lautet „verfügen über + Akkusativ“ (= besitzen / zur Verfügung haben).'
      },
      {
        prompt: 'Viele Studierende zweifeln ___ dem Sinn dieser neuen Regelung.',
        options: ['an', 'über', 'von'],
        answer: 0,
        explain: '„zweifeln“ steht immer mit „an + Dativ“: an dem (= am) Sinn zweifeln.'
      },
      {
        prompt: 'Der Projektleiter wies ausdrücklich ___ hin, dass der Termin verbindlich sei.',
        options: ['daran', 'darauf', 'dafür'],
        answer: 1,
        explain: '„hinweisen auf + Akkusativ“ → vor einem dass-Satz steht das Korrelat „darauf“.'
      }
    ],
    praxis: [
      {
        who: 'Bewerbungsgespräch',
        context: 'Die Personalchefin möchte wissen, was der Kern Ihrer früheren Aufgabe war (nicht das Material und keine Forderung).',
        prompt: 'Welche Antwort drückt diese Bedeutung sprachlich korrekt aus?',
        options: [
          'Meine Hauptaufgabe bestand darin, internationale Kunden zu beraten.',
          'Meine Hauptaufgabe bestand daraus, internationale Kunden zu beraten.',
          'Meine Hauptaufgabe bestand darauf, internationale Kunden zu beraten.'
        ],
        answer: 0,
        explain: '„bestehen in + Dativ“ (Korrelat: „darin“) bezeichnet den Inhalt oder Kern einer Aufgabe. „aus“ = Zusammensetzung, „auf“ = Forderung.'
      },
      {
        who: 'Teamkonflikt lösen',
        context: 'Nach einer hitzigen Diskussion stellt sich heraus, dass zwei Kollegen einfach unterschiedliche Informationen hatten. Niemand ist schuld, aber alle wollen aus dem Fehler lernen.',
        prompt: 'Welcher Satz passt inhaltlich UND grammatisch zum Fazit der Besprechung?',
        options: [
          'Wir sollten uns nicht länger über das Missverständnis ärgern, sondern daraus Konsequenzen ziehen.',
          'Wir sollten uns nicht länger auf das Missverständnis ärgern, sondern davon Konsequenzen ziehen.',
          'Wir sollten uns nicht länger vor dem Missverständnis ärgern, sondern daran Konsequenzen ziehen.'
        ],
        answer: 0,
        explain: '„sich ärgern über + Akkusativ“ (Grund des Ärgers) und „Konsequenzen ziehen aus + Dativ“ (Korrelat: „daraus“).'
      }
    ],
    test: [
      {
        prompt: '1. Er hat sich schließlich ___ entschieden, das Stipendium anzunehmen.',
        options: ['darauf', 'dafür', 'davon'],
        answer: 1
      },
      {
        prompt: '2. Die Kommission beschäftigt sich intensiv ___ den Folgen des Klimawandels.',
        options: ['mit', 'über', 'für'],
        answer: 0
      },
      {
        prompt: '3. Ich muss ___ zuerst ___ das feuchte Klima gewöhnen.',
        options: ['mir … an', 'mich … an', 'mich … auf'],
        answer: 1
      },
      {
        prompt: '4. Die Sicherheit der Brücke hängt maßgeblich ___ der regelmäßigen Wartung ab.',
        options: ['an', 'mit', 'von'],
        answer: 2
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     3. Verbpräfixe (trennbar · untrennbar · doppelt)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-verbpraefixe',
    level: 'B2',
    group: 'Verben & Passiv',
    title: 'Verbpräfixe (trennbar · untrennbar · doppelt)',
    sub: 'umfahren vs. umfahren · übersetzen · Bedeutungsunterschiede',
    verstehen: {
      legend: 'Dunkelblau = Präfix & Betonung',
      modes: [
        {
          label: 'Trennbar (Präfix betont · konkret)',
          slots: [
            { t: 'Der Fahrer', role: '' },
            { t: 'fährt', role: 'verb' },
            { t: 'das Verkehrsschild', role: '' },
            { t: 'um.', role: 'mark' }
          ],
          rule: 'UM-fahren (trennbar, Partizip: umgefahren) = etwas anfahren, sodass es umfällt. Trennbare Varianten haben oft eine konkrete, räumliche Bedeutung.'
        },
        {
          label: 'Untrennbar (Stamm betont · übertragen)',
          slots: [
            { t: 'Der Fahrer', role: '' },
            { t: 'umfährt', role: 'mark' },
            { t: 'den langen', role: '' },
            { t: 'Stau.', role: '' }
          ],
          rule: 'um-FAHREN (untrennbar, Partizip: umfahren, ohne „ge-“) = einen Bogen um etwas machen. Auch bei durch-, über-, unter-, wieder- gibt es diese Doppelformen.'
        },
        {
          label: 'Immer untrennbar (be-, er-, ver-, zer-)',
          slots: [
            { t: 'Die Behörde', role: '' },
            { t: 'überprüft', role: 'mark' },
            { t: 'und', role: '' },
            { t: 'bewilligt', role: 'mark' },
            { t: 'den Antrag.', role: '' }
          ],
          rule: 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer- sind IMMER untrennbar und bilden das Partizip II niemals mit „ge-“ (bewilligt, enttäuscht, zerrissen).'
        }
      ],
      trap: 'Häufige Falle: „übergesetzt“ vs. „übersetzt“! Die Fähre hat die Passagiere ans andere Ufer „übergesetzt“ (trennbar), aber die Dolmetscherin hat den Roman „übersetzt“ (untrennbar).'
    },
    regel: [
      {
        prompt: 'Der Lkw-Fahrer hat die Baustelle rechtzeitig ___ und so Zeit gespart.',
        options: ['umgefahren', 'umfahren', 'geumfahren'],
        answer: 1,
        explain: 'Einen Bogen um ein Hindernis machen = untrennbares „umfahren“ → Partizip II ohne „ge-“: „umfahren“.'
      },
      {
        prompt: 'Der Dozent hat den schwierigen Satz auf Nachfrage noch einmal langsam ___ .',
        options: ['wiedergeholt', 'wiederholt', 'gewiederholt'],
        answer: 1,
        explain: '„wiederholen“ im Sinne von „noch einmal sagen/tun“ ist untrennbar (Partizip II ohne „ge-“: „wiederholt“). „wiedergeholt“ bedeutet konkret etwas zurückholen (z. B. einen Ball).'
      },
      {
        prompt: 'Die Fachzeitschrift hat den gesamten Forschungsbericht ins Englische ___ .',
        options: ['übergesetzt', 'übersetzt', 'geübersetzt'],
        answer: 1,
        explain: 'Eine Sprache übertragen = untrennbares „übersetzen“ → Partizip II „übersetzt“.'
      }
    ],
    praxis: [
      {
        who: 'Unfallbericht für die Versicherung',
        context: 'Beim Einparken auf einem engen Parkplatz ist eine Autofahrerin gegen einen Metallpoller gestoßen, der daraufhin umgekippt ist.',
        prompt: 'Welcher Satz beschreibt den Schaden wahrheitsgemäß?',
        options: [
          'Beim Rückwärtsfahren habe ich versehentlich einen Poller umfahren.',
          'Beim Rückwärtsfahren habe ich versehentlich einen Poller umgefahren.',
          'Beim Rückwärtsfahren umfuhr ich versehentlich einen Poller.'
        ],
        answer: 1,
        explain: 'Nur das trennbare „umfahren“ (Partizip: „umgefahren“) bedeutet „anfahren und zu Fall bringen“. Die untrennbaren Formen (Satz 1 & 3) würden bedeuten, dass sie heil drumherum gefahren ist!'
      },
      {
        who: 'Diskussion im Betriebsrat',
        context: 'Eine Mitarbeiterin fragt kritisch nach, ob die Geschäftsleitung wirklich alle Argumente bedacht hat, bevor sie entscheidet.',
        prompt: 'Welcher Satz nutzt das richtige Verbpräfix für „gründlich nachdenken“?',
        options: [
          'Haben Sie die Folgen dieser Kürzung wirklich gut übergelegt?',
          'Haben Sie die Folgen dieser Kürzung wirklich gut überlegt?',
          'Haben Sie die Folgen dieser Kürzung wirklich gut gelegt über?'
        ],
        answer: 1,
        explain: '„überlegen“ (= nachdenken) ist untrennbar (Partizip II: „überlegt“). „überlegen“ als trennbares Verb („übergelegt“) bedeutet konkret etwas über die Schulter legen (z. B. eine Decke).'
      }
    ],
    test: [
      {
        prompt: '1. Die Polizei hat das Gelände systematisch ___ .',
        options: ['durchgesucht', 'durchsucht', 'gesucht durch'],
        answer: 1
      },
      {
        prompt: '2. Weil der Text sehr lang war, habe ich ihn am Wochenende komplett ___ .',
        options: ['durchgelesen', 'durchlesen', 'gedurchlesen'],
        answer: 0
      },
      {
        prompt: '3. Die kleine Fähre ___ die Wanderer sicher ans andere Ufer ___ .',
        options: ['setzt … über', 'übersetzt … —', 'setzte … übers'],
        answer: 0
      },
      {
        prompt: '4. Der Minister ___ die schwierige Frage der Journalistin geschickt.',
        options: ['ging … um', 'umging', 'umgegangen'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     4. Konjunktiv I in Berichten & Meldungen
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-konjunktiv1-presse',
    level: 'B2',
    group: 'Verben & Passiv',
    title: 'Konjunktiv I in Berichten & Meldungen',
    sub: 'Ersatzregel Konjunktiv II bei Gleichheit · er sei / habe / könne',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv I / Ersatzform in der Presse',
      modes: [
        {
          label: '3 Zeitstufen im Bericht',
          slots: [
            { t: 'Er sagte, er', role: '' },
            { t: 'habe', role: 'verb' },
            { t: 'gestern geprüft, es', role: '' },
            { t: 'gebe', role: 'mark' },
            { t: 'Fortschritte und man', role: '' },
            { t: 'werde', role: 'mark' },
            { t: 'bald liefern.', role: '' }
          ],
          rule: 'Indirekte Rede unterscheidet 3 Zeitstufen: Vorzeitigkeit (habe/sei + Partizip II), Gleichzeitigkeit (Konj. I Präsens), Nachzeitigkeit (werde + Infinitiv).'
        },
        {
          label: 'Ersatzkette: Konj. I → Konj. II → würde',
          slots: [
            { t: 'Die Gewerkschaften betonen, sie', role: '' },
            { t: 'würden', role: 'mark' },
            { t: 'den Vorschlag', role: '' },
            { t: 'prüfen.', role: 'verb' }
          ],
          rule: 'Ist Konj. I = Indikativ (sie prüfen) UND Konj. II = Präteritum (sie prüften), weicht die Presse auf „würde + Infinitiv“ aus.'
        },
        {
          label: 'Indirekte Aufforderung (mögen / sollen)',
          slots: [
            { t: 'Die Polizei bat die Zeugen, sie', role: '' },
            { t: 'möchten', role: 'mark' },
            { t: 'sich umgehend', role: '' },
            { t: 'melden.', role: 'verb' }
          ],
          rule: 'Imperative werden in Berichten mit „mögen“ (höfliche Bitte: er möge / sie möchten) oder „sollen“ (strenge Anweisung: er solle) wiedergegeben.'
        }
      ],
      trap: 'Häufige Falle: In einem längeren Zeitungsbericht darf der Konjunktiv I nach dem ersten Satz NICHT einfach abbrechen! Auch der zweite und dritte Satz der Wiedergabe bleibt im Konjunktiv.'
    },
    regel: [
      {
        prompt: 'Die Sprecherin teilte mit, die Verhandlungen ___ bereits am Montag abgeschlossen ___ .',
        options: [
          'seien … worden',
          'sind … worden',
          'waren … geworden'
        ],
        answer: 0,
        explain: 'Vorzeitiges Passiv in der indirekten Rede: Konjunktiv I von „sein“ (Plural: „seien“) + Partizip II + „worden“.'
      },
      {
        prompt: 'Originalbefehl des Arztes: „Ruhen Sie sich drei Tage lang aus!“ → Indirekte Rede:',
        options: [
          'Der Arzt riet ihm, er ruhe sich drei Tage lang aus.',
          'Der Arzt riet ihm, er solle sich drei Tage lang ausruhen.',
          'Der Arzt riet ihm, er würde sich drei Tage lang ausgeruht haben.'
        ],
        answer: 1,
        explain: 'Imperative werden in der indirekten Rede mit „sollen“ (oder höflicher „mögen“) + Infinitiv wiedergegeben.'
      },
      {
        prompt: 'Die Anwohner klagten, sie ___ den Lärm der Baustelle kaum noch ertragen.',
        options: ['können', 'könnten', 'könne'],
        answer: 1,
        explain: '3. Person Plural „sie können“ ist im Indikativ und Konjunktiv I identisch → Ersatzform Konjunktiv II: „sie könnten“.'
      }
    ],
    praxis: [
      {
        who: 'Pressemeldung redigieren',
        context: 'Eine Redakteurin fasst ein Statement der Bahn zusammen. Original: „Die Reparatur dauerte länger als geplant. Ab morgen fahren alle Züge wieder regulär.“',
        prompt: 'Welche Meldung hält alle Zeitstufen und Konjunktiv-Regeln korrekt durch?',
        options: [
          'Die Bahn erklärte, die Reparatur habe länger als geplant gedauert. Ab morgen würden alle Züge wieder regulär fahren.',
          'Die Bahn erklärte, die Reparatur dauerte länger als geplant. Ab morgen fahren alle Züge wieder regulär.',
          'Die Bahn erklärte, die Reparatur hätte länger als geplant gedauert. Ab morgen fahre alle Züge wieder regulär.'
        ],
        answer: 0,
        explain: 'Satz 1: Vorzeitigkeit im Singular → „habe … gedauert“. Satz 2: Plural „sie fahren“ ist im Konj. I identisch mit dem Indikativ → Ersatzform „würden … fahren“ (oder „führen“, das veraltet klingt).'
      },
      {
        who: 'Gerichtsbericht lesen',
        context: 'Im Lokalteil steht: „Der Gutachter führte aus, die Bremsen seien intakt gewesen. Ein technischer Defekt scheide daher aus.“',
        prompt: 'Welche Funktion hat der Konjunktiv I im zweiten Satz („scheide … aus“)?',
        options: [
          'Er zeigt, dass der Journalist dem Gutachter nicht glaubt.',
          'Er markiert auch den zweiten Satz eindeutig als Aussage des Gutachters und nicht als eigene Behauptung der Redaktion.',
          'Er drückt aus, dass ein Defekt nur in der Zukunft möglich wäre.'
        ],
        answer: 1,
        explain: 'Fortgesetzter Konjunktiv I kennzeichnet durchgehend fremde Rede — neutral, sachlich und ohne persönliche Wertung des Autors.'
      }
    ],
    test: [
      {
        prompt: '1. Der Bürgermeister betonte, die Stadt ___ genügend Rücklagen.',
        options: ['hat', 'habe', 'haben'],
        answer: 1
      },
      {
        prompt: '2. Die Behörde bat die Bürgerinnen und Bürger, sie ___ das betroffene Gebiet meiden.',
        options: ['mögen', 'möchten', 'müssen'],
        answer: 1
      },
      {
        prompt: '3. Die Zeugin gab an, sie ___ den Mann zuvor noch nie gesehen.',
        options: ['hat', 'habe', 'hatte'],
        answer: 1
      },
      {
        prompt: '4. Experten schätzen, die Nachfrage ___ im kommenden Quartal deutlich steigen.',
        options: ['wird', 'werde', 'würde werden'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     5. Adjektive B2: Deklination & Partizipien
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-adjektive-b2',
    level: 'B2',
    group: 'Nomen & Adjektive',
    title: 'Adjektive B2: Deklination & Partizipien',
    sub: 'Nullartikel · substantivierte Adjektive · Komposita',
    verstehen: {
      legend: 'Dunkelblau = Deklinationsendung / Substantivierung',
      modes: [
        {
          label: 'Starke Deklination (Nullartikel)',
          slots: [
            { t: 'Bei', role: '' },
            { t: 'starkem', role: 'mark' },
            { t: 'Wind und', role: '' },
            { t: 'kaltem', role: 'mark' },
            { t: 'Regen bleiben wir drin.', role: '' }
          ],
          rule: 'Ohne Artikel übernimmt das Adjektiv das Kasussignal des bestimmten Artikels (dem → -em, der → -er, das → -es). Ausnahme Genitiv Mask./Neutr.: „trotz starken Regens“ (-en!).'
        },
        {
          label: 'Substantivierte Adjektive & Partizipien',
          slots: [
            { t: 'Ein', role: '' },
            { t: 'Angestellter', role: 'mark' },
            { t: 'sprach mit dem', role: '' },
            { t: 'Vorsitzenden.', role: 'mark' }
          ],
          rule: 'Substantivierte Adjektive/Partizipien (der/ein Bekannte(r), Jugendliche, Reisende, Verletzte) werden großgeschrieben, aber WEITERHIN wie Adjektive dekliniert!'
        },
        {
          label: 'Nach Indefinitpronomen (etwas, nichts, viel)',
          slots: [
            { t: 'Gibt es', role: '' },
            { t: 'etwas', role: 'conj' },
            { t: 'Neues', role: 'mark' },
            { t: 'oder', role: '' },
            { t: 'nichts', role: 'conj' },
            { t: 'Wichtiges?', role: 'mark' }
          ],
          rule: 'Nach „etwas, nichts, viel, wenig, alles“ wird das Adjektiv großgeschrieben und bekommt bei „etwas/nichts/viel/wenig“ die starke Neutrum-Endung „-es“ (nach „alles“: „-e“: alles Gute).'
        }
      ],
      trap: 'Häufige Falle: „ein Deutscher“ vs. „der Deutsche“ vs. „zwei Deutsche“! Weil es ein substantiviertes Adjektiv ist, hängt die Endung strikt vom Artikelwort davor ab.'
    },
    regel: [
      {
        prompt: 'Nach dem Unfall kümmerte sich eine Ersthelferin sofort um den ___ .',
        options: ['Verletzter', 'Verletzten', 'Verletzte'],
        answer: 1,
        explain: '„um“ + Akkusativ maskulin mit bestimmtem Artikel („den“) → schwache Adjektivendung „-en“: „den Verletzten“.'
      },
      {
        prompt: 'Trotz ___ Interesses musste der Kurs wegen Raummangels verschoben werden.',
        options: ['großes', 'großen', 'großem'],
        answer: 1,
        explain: 'Ausnahme bei Nullartikel im Genitiv Maskulin/Neutrum: Das Nomen trägt schon „-es/-s“ („Interesses“), deshalb bekommt das Adjektiv „-en“ („großen Interesses“).'
      },
      {
        prompt: 'Auf der Konferenz wurde ___ präsentiert, das alle überraschte.',
        options: ['etwas Bahnbrechendes', 'etwas Bahnbrechende', 'etwas bahnbrechenden'],
        answer: 0,
        explain: 'Nach „etwas“ steht das substantivierte Adjektiv groß und mit starker Endung „-es“: „etwas Bahnbrechendes“.'
      }
    ],
    praxis: [
      {
        who: 'E-Mail an einen Kollegen',
        context: 'Ein neuer Mitarbeiter (männlich) fängt am Montag in Ihrer Abteilung an. Sie stellen ihn per Rundmail mit unbestimmtem Artikel vor.',
        prompt: 'Welche Formulierung ist grammatisch fehlerfrei?',
        options: [
          'Ab Montag unterstützt uns ein neuer Auszubildende im Marketing.',
          'Ab Montag unterstützt uns ein neuer Auszubildender im Marketing.',
          'Ab Montag unterstützt uns ein neuen Auszubildender im Marketing.'
        ],
        answer: 1,
        explain: 'Nominativ Maskulin nach „ein“: sowohl das Adjektiv („neuer“) als auch das substantivierte Partizip („Auszubildender“) tragen die Endung „-er“.'
      },
      {
        who: 'Produktbeschreibung im Katalog',
        context: 'Ein Möbelhaus bewirbt einen Tisch aus massivem Holz ohne Artikel (Materialangabe nach „aus“ + Dativ) und mit langlebiger Qualität.',
        prompt: 'Welcher Werbetext ist grammatisch korrekt?',
        options: [
          'Handgefertigter Esstisch aus massivem Eichenholz mit robuster Oberfläche.',
          'Handgefertigter Esstisch aus massiven Eichenholz mit robuste Oberfläche.',
          'Handgefertigte Esstisch aus massivem Eichenholz mit robuster Oberfläche.'
        ],
        answer: 0,
        explain: 'Ohne Artikel tragen alle Adjektive die starke Endung: „Handgefertigter“ (Nom. mask.), „massivem“ (Dat. neutr.), „robuster“ (Dat. fem.).'
      }
    ],
    test: [
      {
        prompt: '1. Viele ___ nutzten das verlängerte Wochenende für einen Ausflug.',
        options: ['Reisenden', 'Reisende', 'Reisender'],
        answer: 1
      },
      {
        prompt: '2. Ich wünsche dir zum Geburtstag alles ___ !',
        options: ['Gutes', 'Gute', 'Guten'],
        answer: 1
      },
      {
        prompt: '3. Mit ___ Geduld lässt sich dieses komplexe System leicht verstehen.',
        options: ['große', 'großer', 'großen'],
        answer: 1
      },
      {
        prompt: '4. Gestern traf ich zufällig einen alten ___ aus meiner Studienzeit.',
        options: ['Bekannte', 'Bekannter', 'Bekannten'],
        answer: 2
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     6. Präpositionen mit Genitiv (B2)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-praepositionen-b2',
    level: 'B2',
    group: 'Präpositionen & Stil',
    title: 'Präpositionen mit Genitiv (B2)',
    sub: 'aufgrund · infolge · angesichts · mithilfe · innerhalb · außerhalb',
    verstehen: {
      legend: 'Dunkelblau = Genitivpräposition + Kasusendung',
      modes: [
        {
          label: 'Kausal & Konsekutiv (Grund / Folge)',
          slots: [
            { t: 'Aufgrund', role: 'mark' },
            { t: 'eines technischen Defekts', role: 'mark' },
            { t: 'fiel die Heizung aus.', role: '' }
          ],
          rule: '„aufgrund“ (Grund), „infolge“ (Folge) und „angesichts“ (im Hinblick auf eine ernste Lage) verlangen den Genitiv: des/eines … -(e)s (M/N), der/einer (F/Pl).'
        },
        {
          label: 'Temporal, Lokal & Modal',
          slots: [
            { t: 'Innerhalb', role: 'mark' },
            { t: 'einer Woche', role: 'mark' },
            { t: 'wurde die Brücke', role: '' },
            { t: 'mithilfe', role: 'mark' },
            { t: 'moderner Kräne', role: 'mark' },
            { t: 'saniert.', role: '' }
          ],
          rule: '„innerhalb / außerhalb“ (Zeit/Raum), „mithilfe / mittels“ (Mittel), „anstelle / statt“ (Ersatz) und „trotz“ (Gegengrund) stehen im schriftsprachlichen Standard mit Genitiv.'
        },
        {
          label: 'Ausnahme: Dativ bei artikellosem Plural',
          slots: [
            { t: 'Innerhalb', role: 'mark' },
            { t: 'von drei Tagen', role: 'mark' },
            { t: 'oder: innerhalb', role: '' },
            { t: 'drei Tagen.', role: 'mark' }
          ],
          rule: 'Ist der Genitiv im artikellosen Plural nicht erkennbar (z. B. „innerhalb fünf Tage“), weicht man auf Dativ („innerhalb fünf Tagen“) oder „von + Dativ“ aus.'
        }
      ],
      trap: 'Häufige Falle: „angesichts“ bedeutet NICHT einfach „wegen“, sondern „im Bewusstsein einer (meist problematischen oder wichtigen) Tatsache“ — z. B. „Angesichts der steigenden Mieten …“.'
    },
    regel: [
      {
        prompt: '___ der anhaltenden Dürre haben viele Landwirte große Ernteverluste erlitten.',
        options: ['Infolge', 'Anstelle', 'Außerhalb'],
        answer: 0,
        explain: 'Ernteverluste sind die direkte Folge der Dürre → „Infolge + Genitiv“.'
      },
      {
        prompt: 'Das neue Wohngebiet liegt ___ ___ historischen Stadtzentrums.',
        options: ['außerhalb … des', 'außerhalb … dem', 'außerhalb … den'],
        answer: 0,
        explain: '„außerhalb“ verlangt den Genitiv: „das Stadtzentrum“ → „des historischen Stadtzentrums“.'
      },
      {
        prompt: '___ einer neuen Software konnte die Fehlerquote halbiert werden.',
        options: ['Trotz', 'Mithilfe', 'Ungeachtet'],
        answer: 1,
        explain: 'Die Software ist das Instrument/Mittel zur Lösung → „Mithilfe + Genitiv“.'
      }
    ],
    praxis: [
      {
        who: 'Offizielle Absage einer Veranstaltung',
        context: 'Ein Open-Air-Konzert muss wegen einer offiziellen Unwetterwarnung abgesagt werden. Der Text soll seriös und förmlich klingen.',
        prompt: 'Welcher Satz ist inhaltlich logisch und stilistisch korrekt?',
        options: [
          'Trotz der akuten Unwetterwarnung muss das Konzert heute leider abgesagt werden.',
          'Aufgrund der akuten Unwetterwarnung muss das Konzert heute leider abgesagt werden.',
          'Anstelle der akuten Unwetterwarnung muss das Konzert heute leider abgesagt werden.'
        ],
        answer: 1,
        explain: 'Die Unwetterwarnung ist der Grund (kausal) für die Absage → „Aufgrund + Genitiv“. „Trotz“ würde das Gegenteil (konzessiv) bedeuten!'
      },
      {
        who: 'Kommentar in einer Wirtschaftszeitung',
        context: 'Die Energiepreise steigen stark. Deshalb diskutiert ein Unternehmen, in Solaranlagen zu investieren.',
        prompt: 'Welche Präposition verbindet Ausgangslage und Reaktion am treffendsten?',
        options: [
          'Angesichts der stark gestiegenen Energiekosten plant das Unternehmen Investitionen in Solarenergie.',
          'Während der stark gestiegenen Energiekosten plant das Unternehmen Investitionen in Solarenergie.',
          'Abseits der stark gestiegenen Energiekosten plant das Unternehmen Investitionen in Solarenergie.'
        ],
        answer: 0,
        explain: '„Angesichts + Genitiv“ zeigt, dass die Entscheidung in unmittelbarer Reaktion auf eine ernste Situation getroffen wird.'
      }
    ],
    test: [
      {
        prompt: '1. ___ eines schweren Unfalls war die Autobahn zwei Stunden lang gesperrt.',
        options: ['Aufgrund', 'Anstatt', 'Mithilfe'],
        answer: 0
      },
      {
        prompt: '2. Die Unterlagen müssen ___ der gesetzlichen Frist eingereicht werden.',
        options: ['innerhalb', 'infolge', 'angesichts'],
        answer: 0
      },
      {
        prompt: '3. ___ seines hohen Alters nimmt er noch jedes Jahr am Stadtmarathon teil.',
        options: ['Infolge', 'Trotz', 'Mithilfe'],
        answer: 1
      },
      {
        prompt: '4. ___ eines Firmenwagens wählte die Mitarbeiterin ein Jahresticket für die Bahn.',
        options: ['Anstelle', 'Angesichts', 'Außerhalb'],
        answer: 0
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     7. Relativsätze B2+ (Genitiv · Präposition · was/wo)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-relativsatz-b2',
    level: 'B2',
    group: 'Satzbau & Konnektoren',
    title: 'Relativsätze B2+ (Genitiv · Präposition · was/wo)',
    sub: 'dessen/deren · mit dem · alles, was · dort, wo',
    verstehen: {
      legend: 'Dunkelblau = Relativpronomen / Bezugswort',
      modes: [
        {
          label: 'Genitiv-Relativsatz (dessen / deren)',
          slots: [
            { t: 'Die Autorin,', role: '' },
            { t: 'deren', role: 'mark' },
            { t: 'neuer Roman verfilmt wird,', role: '' },
            { t: 'hält heute eine Lesung.', role: 'verb' }
          ],
          rule: 'Genitiv-Relativpronomen richten sich nach dem Bezugswort: Maskulin/Neutrum → „dessen“, Feminin/Plural → „deren“. Das folgende Nomen steht OHNE Artikel!'
        },
        {
          label: 'Relativsatz mit „was“',
          slots: [
            { t: 'Er half uns sofort,', role: '' },
            { t: 'was', role: 'mark' },
            { t: 'wir sehr geschätzt haben.', role: 'verb' }
          ],
          rule: '„was“ steht nach: 1) einem ganzen Hauptsatz, 2) Indefinitpronomen (alles, nichts, etwas, vieles), 3) substantivierten Superlativen (das Beste, was …).'
        },
        {
          label: 'Relativsatz mit „wo / wohin / woher“',
          slots: [
            { t: 'Das ist die Stadt,', role: '' },
            { t: 'in der / wo', role: 'mark' },
            { t: 'ich aufgewachsen bin.', role: 'verb' }
          ],
          rule: 'Nach Ortsnamen ohne Artikel („in Wien, wo …“) oder Ortsadverbien („dort, wo …“) steht „wo/wohin/woher“; nach Nomen mit Artikel ist „Präposition + Relativpronomen“ (in der) im B2-Stil oft eleganter.'
        }
      ],
      trap: 'Häufige Falle: Bei „dessen / deren“ verwechseln viele das Genus! Nicht das folgende Nomen bestimmt die Form, sondern der Besitzer davor: „der Mann, dessen Tochter …“ (Mask. → dessen), „die Frau, deren Sohn …“ (Fem. → deren)!'
    },
    regel: [
      {
        prompt: 'Das ist der Kollege, ___ Präsentation gestern alle überzeugt hat.',
        options: ['deren', 'dessen', 'dem seine'],
        answer: 1,
        explain: 'Bezugswort ist „der Kollege“ (Maskulin Singular) → Genitiv-Relativpronomen „dessen“ (unabhängig vom femininen Wort „Präsentation“!).'
      },
      {
        prompt: 'Die Eltern, ___ Kinder unsere Schule besuchen, sind zum Elternabend eingeladen.',
        options: ['dessen', 'deren', 'denen'],
        answer: 1,
        explain: 'Bezugswort ist „die Eltern“ (Plural) → Genitiv-Relativpronomen „deren“.'
      },
      {
        prompt: 'Das ist das Beste, ___ mir in diesem Jahr passiert ist.',
        options: ['das', 'was', 'welches'],
        answer: 1,
        explain: 'Nach einem substantivierten Superlativ im Neutrum („das Beste“, „das Schönste“) ohne Nomen steht das Relativpronomen „was“.'
      }
    ],
    praxis: [
      {
        who: 'Rückblick auf ein Projekt',
        context: 'Das Projekt wurde zwei Wochen früher als geplant fertiggestellt. Diese ganze Tatsache hat den Kunden begeistert.',
        prompt: 'Welcher Satz drückt aus, dass sich die Begeisterung auf den gesamten vorherigen Satz bezieht?',
        options: [
          'Das Projekt wurde zwei Wochen früher fertig, das den Kunden sehr begeistert hat.',
          'Das Projekt wurde zwei Wochen früher fertig, was den Kunden sehr begeistert hat.',
          'Das Projekt wurde zwei Wochen früher fertig, welches den Kunden sehr begeistert hat.'
        ],
        answer: 1,
        explain: 'Wenn sich ein Relativsatz auf einen ganzen Satz (einen Sachverhalt) bezieht, ist ausschließlich „was“ korrekt.'
      },
      {
        who: 'Nachfrage im Kundenservice',
        context: 'Sie haben am Montag eine Online-Bestellung (die Bestellung) per E-Mail reklamiert und rufen nun an, um auf genau diese Reklamation Bezug zu nehmen (sich beziehen auf + Akkusativ).',
        prompt: 'Welche Formulierung kombiniert Verb-Rektion und Relativpronomen korrekt?',
        options: [
          'Es geht um die Bestellung, auf die ich mich in meiner E-Mail vom Montag bezogen habe.',
          'Es geht um die Bestellung, auf der ich mich in meiner E-Mail vom Montag bezogen habe.',
          'Es geht um die Bestellung, über die ich mich in meiner E-Mail vom Montag bezogen habe.'
        ],
        answer: 0,
        explain: '„sich beziehen auf + Akkusativ“ + feminines Bezugswort „die Bestellung“ → „auf die“ (Akkusativ Feminin).'
      }
    ],
    test: [
      {
        prompt: '1. Die Firma, ___ Mitarbeiter weltweit tätig sind, eröffnet ein Büro in Wien.',
        options: ['dessen', 'deren', 'derer'],
        answer: 1
      },
      {
        prompt: '2. Alles, ___ ich für die Prüfung lernen musste, habe ich mir notiert.',
        options: ['das', 'was', 'welches'],
        answer: 1
      },
      {
        prompt: '3. Kennst du das Thema, ___ wir morgen im Seminar diskutieren?',
        options: ['über das', 'über dem', 'worüber das'],
        answer: 0
      },
      {
        prompt: '4. Wir reisen im Herbst nach Freiburg, ___ meine Schwester studiert.',
        options: ['das', 'wo', 'in dem'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     8. Konnektoren B2+ (konzessiv · konsekutiv · konditional)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-konnektoren-b2',
    level: 'B2',
    group: 'Satzbau & Konnektoren',
    title: 'Konnektoren B2+ (konzessiv · konsekutiv · konditional)',
    sub: 'obgleich · infolgedessen · sodass · sofern · falls · vorausgesetzt',
    verstehen: {
      legend: 'Dunkelblau = Bindewort & Verbposition',
      modes: [
        {
          label: 'Nebensatzwort (Nebensatz → Verb am Ende)',
          slots: [
            { t: 'Obgleich', role: 'conj' },
            { t: 'die Kosten hoch', role: '' },
            { t: 'sind,', role: 'verb' },
            { t: 'lohnt sich', role: 'verb' },
            { t: 'die Investition.', role: '' }
          ],
          rule: 'Nebensatzwörter (obgleich, obwohl, sodass, sofern, falls, vorausgesetzt dass) leiten einen Nebensatz mit Verb am Ende ein.'
        },
        {
          label: 'Konjunktionaladverb (Pos. 1 → Verb auf Pos. 2)',
          slots: [
            { t: 'Die Straße war vereist;', role: '' },
            { t: 'infolgedessen', role: 'conj' },
            { t: 'kam', role: 'verb' },
            { t: 'es zu Verspätungen.', role: '' }
          ],
          rule: 'Konjunktionaladverbien (infolgedessen, folglich, dennoch, trotzdem, andernfalls) stehen im Hauptsatz auf Pos. 1 → direkt danach folgt das finite Verb!'
        },
        {
          label: 'Konditional: sofern / falls / vorausgesetzt',
          slots: [
            { t: 'Wir starten morgen,', role: '' },
            { t: 'sofern', role: 'conj' },
            { t: 'das Wetter stabil', role: '' },
            { t: 'bleibt.', role: 'verb' }
          ],
          rule: '„falls“ = für den Fall, dass; „sofern“ = unter der einschränkenden Bedingung, dass; „vorausgesetzt (, dass)“ = notwendige Grundbedingung.'
        }
      ],
      trap: 'Häufige Falle: „sodass“ (Nebensatz, Verb am Ende) vs. „infolgedessen / folglich“ (Hauptsatz, Verb sofort danach)! Falsch: „Es regnete, sodass fielen die Spiele aus.“ Richtig: „… sodass die Spiele ausfielen.“'
    },
    regel: [
      {
        prompt: 'Der Bewerber verfügt über wenig Berufserfahrung; ___ erhielt er eine Einladung zum Gespräch.',
        options: ['obgleich', 'dennoch', 'infolgedessen'],
        answer: 1,
        explain: 'Hier liegt ein Gegensatz (konzessiv) vor, und das Verb steht sofort auf Position 2 → Konjunktionaladverb „dennoch“.'
      },
      {
        prompt: 'Die Software wurde gründlich überarbeitet, ___ sie jetzt deutlich stabiler läuft.',
        options: ['sodass', 'folglich', 'dennoch'],
        answer: 0,
        explain: 'Das Verb „läuft“ steht am Satzende (Nebensatz) und drückt eine Folge aus → Nebensatzwort „sodass“.'
      },
      {
        prompt: 'Wir können den Liefertermin einhalten, ___ alle Bauteile bis Mittwoch eintreffen.',
        options: ['infolgedessen', 'sofern', 'obgleich'],
        answer: 1,
        explain: 'Hier wird eine notwendige Bedingung im Nebensatz genannt → „sofern“ (= unter der Bedingung, dass).'
      }
    ],
    praxis: [
      {
        who: 'Vertragsverhandlung',
        context: 'Ein Lieferant stimmt einem Rabatt von 10 % nur unter einer klaren Bedingung zu: Die Rechnung muss innerhalb von 14 Tagen bezahlt werden.',
        prompt: 'Welcher Satz drückt diese Geschäftsbedingung präzise und grammatisch korrekt aus?',
        options: [
          'Wir gewähren Ihnen 10 % Rabatt, vorausgesetzt, dass die Zahlung innerhalb von 14 Tagen eingeht.',
          'Wir gewähren Ihnen 10 % Rabatt, obgleich die Zahlung innerhalb von 14 Tagen eingeht.',
          'Wir gewähren Ihnen 10 % Rabatt, infolgedessen die Zahlung innerhalb von 14 Tagen eingeht.'
        ],
        answer: 0,
        explain: '„vorausgesetzt, dass“ formuliert exakt eine vertragliche Bedingung. „obgleich“ wäre konzessiv, „infolgedessen“ konsekutiv (und zudem falsch gestellt).'
      },
      {
        who: 'Warnung vor Fristablauf',
        context: 'Das Prüfungsamt informiert Studierende: Wer sich bis Freitag nicht anmeldet, darf im Juli nicht mitschreiben.',
        prompt: 'Welcher Satz nutzt das richtige Bindewort für eine negative Konsequenz bei Nichterfüllung?',
        options: [
          'Bitte melden Sie sich bis Freitag an; andernfalls ist eine Teilnahme im Juli nicht möglich.',
          'Bitte melden Sie sich bis Freitag an; demzufolge ist eine Teilnahme im Juli nicht möglich.',
          'Bitte melden Sie sich bis Freitag an; obschon ist eine Teilnahme im Juli nicht möglich.'
        ],
        answer: 0,
        explain: '„andernfalls“ (= sonst / wenn Sie das nicht tun) leitet im Hauptsatz (Verb auf Pos. 2) exakt die negative Folge ein.'
      }
    ],
    test: [
      {
        prompt: '1. ___ er sich intensiv vorbereitet hatte, war er vor dem Vortrag sehr nervös.',
        options: ['Obgleich', 'Dennoch', 'Infolgedessen'],
        answer: 0
      },
      {
        prompt: '2. Die Nachfrage ist stark gestiegen; ___ mussten wir unsere Produktion ausweiten.',
        options: ['sodass', 'infolgedessen', 'sofern'],
        answer: 1
      },
      {
        prompt: '3. ___ Sie noch Rückfragen haben, stehe ich Ihnen jederzeit gern zur Verfügung.',
        options: ['Falls', 'Folglich', 'Andernfalls'],
        answer: 0
      },
      {
        prompt: '4. Der Vortrag war so anschaulich gestaltet, ___ selbst Laien das Thema sofort verstanden.',
        options: ['folglich', 'sodass', 'dennoch'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     9. Komplexer Satzbau & Rahmenbau
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-komplexer-satzbau',
    level: 'B2',
    group: 'Satzbau & Konnektoren',
    title: 'Komplexer Satzbau & Rahmenbau',
    sub: 'Vorfeld-Besetzung · Ausklammerung · Nachfeld bei Vergleichen',
    verstehen: {
      legend: 'Dunkelblau = Satzklammer & Nachfeld',
      modes: [
        {
          label: 'Die Satzklammer (Standard)',
          slots: [
            { t: 'Die Forscher', role: '' },
            { t: 'haben', role: 'verb' },
            { t: 'das neue Verfahren gestern erfolgreich', role: '' },
            { t: 'getestet.', role: 'verb' }
          ],
          rule: 'Im deutschen Hauptsatz bilden finites Verb (Pos. 2) und infiniter Verbteil/Präfix (Ende) die Satzklammer. Fast alle Angaben stehen im Mittelfeld dazwischen.'
        },
        {
          label: 'Ausklammerung bei Vergleichen (als / wie)',
          slots: [
            { t: 'Das Projekt', role: '' },
            { t: 'hat', role: 'verb' },
            { t: 'deutlich länger', role: '' },
            { t: 'gedauert', role: 'verb' },
            { t: 'als ursprünglich geplant.', role: 'mark' }
          ],
          rule: 'Vergleiche mit „als / wie“ stehen fast immer im Nachfeld (hinter der rechten Satzklammer), damit der Satz flüssig und verständlich bleibt.'
        },
        {
          label: 'Ausklammerung langer Präpositionalgruppen',
          slots: [
            { t: 'Wir', role: '' },
            { t: 'haben', role: 'verb' },
            { t: 'lange', role: '' },
            { t: 'diskutiert', role: 'verb' },
            { t: 'über die Folgen der digitalen Transformation.', role: 'mark' }
          ],
          rule: 'Sehr lange Präpositionalgruppen oder Nebensätze dürfen zur Entlastung ins Nachfeld ausgeklammert werden — kurze Objekte (z. B. „das Buch“) bleiben jedoch IM Mittelfeld!'
        }
      ],
      trap: 'Häufige Falle: Ein kurzes Akkusativ- oder Dativobjekt darf NICHT ausgeklammert werden! Falsch: „Ich habe gestern gesehen den neuen Film.“ Richtig: „Ich habe gestern den neuen Film gesehen.“'
    },
    regel: [
      {
        prompt: 'In welchem Satz ist das Nachfeld (Ausklammerung) natürlich und korrekt genutzt?',
        options: [
          'Sie hat sich besser vorbereitet als alle anderen Teilnehmenden.',
          'Sie hat vorbereitet sich besser als alle anderen Teilnehmenden.',
          'Sie hat sich besser als alle anderen Teilnehmenden vorbereitet hat.'
        ],
        answer: 0,
        explain: 'Vergleiche mit „als“ stehen im Nachfeld nach dem Partizip II („vorbereitet“).'
      },
      {
        prompt: 'Welcher Satz respektiert die deutsche Satzklammer korrekt?',
        options: [
          'Am Montag hat die Projektleiterin vorgestellt den neuen Zeitplan.',
          'Am Montag hat die Projektleiterin den neuen Zeitplan vorgestellt.',
          'Am Montag die Projektleiterin hat den neuen Zeitplan vorgestellt.'
        ],
        answer: 1,
        explain: 'Kurze Akkusativobjekte („den neuen Zeitplan“) gehören ins Mittelfeld zwischen „hat“ und „vorgestellt“. Nach dem Vorfeld („Am Montag“) steht das Verb sofort auf Pos. 2.'
      },
      {
        prompt: 'Wo darf im Vorfeld (Position 1) eine komplette Informationseinheit stehen?',
        options: [
          'Nur ein einzelnes Wort (z. B. „Heute“).',
          'Ein ganzes Satzglied, sogar ein kompletter Nebensatz („Obwohl es regnete, gingen wir spazieren.“).',
          'Immer zwei getrennte Satzglieder gleichzeitig (z. B. „Gestern ich habe …“).'
        ],
        answer: 1,
        explain: 'Im Vorfeld steht genau EIN Satzglied — dieses darf aber sehr lang sein (z. B. ein Nebensatz oder eine erweiterte Nominalgruppe).'
      }
    ],
    praxis: [
      {
        who: 'Vortrag für B2-Prüfung optimieren',
        context: 'Eine Lernende möchte betonen, dass der Sprachkurs viel intensiver war als der Kurs im Vorjahr. Sie will natürlich und flüssig klingen.',
        prompt: 'Welche Satzstellung klingt im Deutschen am natürlichsten?',
        options: [
          'Dieser Kurs ist viel intensiver gewesen als der Kurs, den ich letztes Jahr besucht habe.',
          'Dieser Kurs ist viel intensiver als der Kurs, den ich letztes Jahr besucht habe, gewesen.',
          'Dieser Kurs gewesen ist viel intensiver als der Kurs im letzten Jahr.'
        ],
        answer: 0,
        explain: 'Durch die Ausklammerung des langen Vergleichs + Relativsatz hinter „gewesen“ bleibt die Satzklammer übersichtlich und leicht hörbar.'
      },
      {
        who: 'Betonung im Vorfeld steuern',
        context: 'Im Meeting wurde bereits über Budget und Personal gesprochen. Jetzt möchten Sie den Fokus gezielt auf den knappen Zeitrahmen lenken.',
        prompt: 'Welcher Satz setzt den Fokus durch die Vorfeldbesetzung optimal auf das Thema „Zeitrahmen“?',
        options: [
          'Vor allem der knappe Zeitrahmen bereitet unserem Team derzeit große Sorgen.',
          'Unserem Team vor allem der knappe Zeitrahmen bereitet derzeit große Sorgen.',
          'Bereitet vor allem der knappe Zeitrahmen unserem Team derzeit große Sorgen.'
        ],
        answer: 0,
        explain: 'Das betonte Satzglied steht allein im Vorfeld (Pos. 1), das Verb „bereitet“ folgt auf Pos. 2. Satz 2 hat zwei Satzglieder vor dem Verb (Fehler), Satz 3 ist eine Ja/Nein-Frage.'
      }
    ],
    test: [
      {
        prompt: '1. Welcher Satz hat eine korrekte Verb-Zweit-Stellung?',
        options: [
          'Nach der langen Diskussion über die Kosten wir haben abgestimmt.',
          'Nach der langen Diskussion über die Kosten haben wir abgestimmt.',
          'Nach der langen Diskussion haben über die Kosten wir abgestimmt.'
        ],
        answer: 1
      },
      {
        prompt: '2. Welcher Satz stellt den Vergleich korrekt ins Nachfeld?',
        options: [
          'Die Reparatur hat weniger gekostet als wir befürchtet hatten.',
          'Die Reparatur weniger gekostet hat als wir befürchtet hatten.',
          'Die Reparatur hat gekostet weniger als wir befürchtet hatten.'
        ],
        answer: 0
      },
      {
        prompt: '3. Welcher Satz enthält einen Fehler bei der Satzklammer?',
        options: [
          'Wir haben uns gefreut über Ihre rasche und freundliche Rückmeldung.',
          'Wir haben erhalten gestern Ihren unterschriebenen Vertrag.',
          'Wir haben den Vertrag schneller geprüft als vereinbart.'
        ],
        answer: 1
      },
      {
        prompt: '4. Dass die Daten rechtzeitig eintreffen, ___ für den Projekterfolg entscheidend.',
        options: ['es ist', 'ist', 'sind'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     10. Erweiterte Partizipialattribute
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-partizipialattribute',
    level: 'B2',
    group: 'Satzbau & Konnektoren',
    title: 'Erweiterte Partizipialattribute',
    sub: 'Relativsatz kompakt links vor dem Nomen (die gestern gelieferte Ware)',
    verstehen: {
      legend: 'Dunkelblau = Partizip I (aktiv) vs. Partizip II (passiv)',
      modes: [
        {
          label: 'Partizip I (aktiv · gleichzeitig)',
          slots: [
            { t: 'Die', role: '' },
            { t: 'seit Wochen steigenden', role: 'mark' },
            { t: 'Energiepreise', role: '' },
            { t: 'belasten viele Haushalte.', role: 'verb' }
          ],
          rule: 'Partizip I (Infinitiv + -d + Adjektivendung) ersetzt einen aktiven, gleichzeitigen Relativsatz: „die Energiepreise, die seit Wochen steigen“.'
        },
        {
          label: 'Partizip II (passiv · meist abgeschlossen)',
          slots: [
            { t: 'Die', role: '' },
            { t: 'gestern per Kurier gelieferte', role: 'mark' },
            { t: 'Ware', role: '' },
            { t: 'war beschädigt.', role: 'verb' }
          ],
          rule: 'Partizip II (+ Adjektivendung) ersetzt meist einen passiven Relativsatz: „die Ware, die gestern per Kurier geliefert wurde“.'
        },
        {
          label: 'Lesestrategie (von außen nach innen)',
          slots: [
            { t: 'Der', role: 'conj' },
            { t: 'von der Jury einstimmig ausgezeichnete', role: 'mark' },
            { t: 'Film', role: 'conj' },
            { t: 'läuft ab Donnerstag.', role: 'verb' }
          ],
          rule: 'Beim Lesen langer Fachtexte immer zuerst Artikel + Nomen suchen („Der … Film“), dann das Partizip direkt links vor dem Nomen („ausgezeichnete“) und erst zuletzt die Angaben dazwischen!'
        }
      ],
      trap: 'Häufige Falle: Partizip I und Partizip II verwechseln! „der prüfende Lehrer“ (aktiv: er prüft) vs. „der geprüfte Schüler“ (passiv: er wird/wurde geprüft).'
    },
    regel: [
      {
        prompt: 'Wandle den Relativsatz um: „die Studierenden, die an dem Workshop teilnehmen“ →',
        options: [
          'die an dem Workshop teilgenommenen Studierenden',
          'die an dem Workshop teilnehmenden Studierenden',
          'die an dem Workshop teilnehmende Studierenden'
        ],
        answer: 1,
        explain: 'Aktive, gleichzeitige Handlung → Partizip I („teilnehmend“) + Pluralendung nach bestimmtem Artikel („-en“): „die … teilnehmenden Studierenden“.'
      },
      {
        prompt: 'Wandle den Relativsatz um: „ein Vorschlag, der von allen Abteilungen unterstützt wird“ →',
        options: [
          'ein von allen Abteilungen unterstützender Vorschlag',
          'ein von allen Abteilungen unterstützter Vorschlag',
          'ein von allen Abteilungen unterstützt Vorschlag'
        ],
        answer: 1,
        explain: 'Passiver Relativsatz → Partizip II („unterstützt“) + Maskulin Nominativ nach „ein“ („-er“): „ein … unterstützter Vorschlag“.'
      },
      {
        prompt: 'Das ___ Unternehmen plant den Bau einer neuen Fabrik.',
        options: [
          'im letzten Jahr gegründende',
          'im letzten Jahr gegründete',
          'im letzten Jahr gegründen'
        ],
        answer: 1,
        explain: 'Das Unternehmen wurde gegründet (Passiv, abgeschlossen) → Partizip II „gegründet“ + Neutrum Nominativ nach „das“ („-e“): „gegründete“.'
      }
    ],
    praxis: [
      {
        who: 'Zeitungsartikel genau verstehen',
        context: 'In den Nachrichten steht: „Die von der Polizei gesuchten Zeugen haben sich bisher nicht gemeldet.“',
        prompt: 'Wer sucht hier wen?',
        options: [
          'Die Zeugen suchen die Polizei.',
          'Die Polizei sucht die Zeugen.',
          'Die Zeugen wurden von der Polizei bereits gefunden.'
        ],
        answer: 1,
        explain: 'Partizip II „gesuchten“ + „von der Polizei“ = Passiv („die Zeugen, die von der Polizei gesucht werden“). Also sucht die Polizei die Zeugen.'
      },
      {
        who: 'Fachtext zusammenfassen',
        context: 'In einer Umweltstudie heißt es: „Immer mehr Bürger fordern einen schnelleren Ausbau der erneuerbaren Energien.“ Du willst das Subjekt kompakt in einem neuen Satz wiederaufnehmen.',
        prompt: 'Welche Nominalgruppe gibt den aktiven Sinn korrekt wieder?',
        options: [
          'Die einen schnelleren Ausbau geforderten Bürger setzen die Politik unter Druck.',
          'Die einen schnelleren Ausbau fordernden Bürger setzen die Politik unter Druck.',
          'Die von einem schnelleren Ausbau fordernden Bürger setzen die Politik unter Druck.'
        ],
        answer: 1,
        explain: 'Die Bürger handeln aktiv (sie fordern) → Partizip I „fordernden“ mit Akkusativobjekt „einen schnelleren Ausbau“.'
      }
    ],
    test: [
      {
        prompt: '1. Die erst gestern ___ Studie sorgt bereits für heftige Diskussionen.',
        options: ['veröffentlichende', 'veröffentlichte', 'veröffentlicht'],
        answer: 1
      },
      {
        prompt: '2. Ein schnell ___ Problem erfordert sofortiges Handeln.',
        options: ['wachsendes', 'gewachsenes', 'wachsende'],
        answer: 0
      },
      {
        prompt: '3. Wir danken allen an der Organisation ___ Helferinnen und Helfern.',
        options: ['beteiligenden', 'beteiligten', 'beteiligte'],
        answer: 1
      },
      {
        prompt: '4. Der laut ___ Wecker riss ihn aus dem Tiefschlaf.',
        options: ['geklingelte', 'klingelnde', 'klingelnden'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     11. Nominalstil & Verbalisierung (B2)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-nominalstil-b2',
    level: 'B2',
    group: 'Präpositionen & Stil',
    title: 'Nominalstil & Verbalisierung (B2)',
    sub: 'Nebensatz ↔ Präposition + Nomen (weil es regnet ↔ wegen des Regens)',
    verstehen: {
      legend: 'Dunkelblau = Verbal (Nebensatz) ↔ Nominal (Präposition + Nomen)',
      modes: [
        {
          label: 'Temporal: bevor / nachdem / während',
          slots: [
            { t: 'Vor', role: 'mark' },
            { t: 'Abschluss des Vertrags', role: 'mark' },
            { t: '(= Bevor der Vertrag', role: '' },
            { t: 'abgeschlossen wird)', role: 'verb' }
          ],
          rule: 'Zeitliche Umformung: bevor ↔ vor + Dativ; nachdem ↔ nach + Dativ; während ↔ während + Genitiv; sobald ↔ sofort nach + Dativ; bis ↔ bis zu + Dativ.'
        },
        {
          label: 'Kausal & Konzessiv: weil / obwohl',
          slots: [
            { t: 'Trotz', role: 'mark' },
            { t: 'der starken Konkurrenz', role: 'mark' },
            { t: '(= Obwohl die Konkurrenz stark', role: '' },
            { t: 'ist)', role: 'verb' }
          ],
          rule: 'Logische Umformung: weil/da ↔ wegen/aufgrund + Genitiv; obwohl ↔ trotz + Genitiv; damit/um zu ↔ zur/zwecks + Genitiv; wenn ↔ bei + Dativ.'
        },
        {
          label: 'Nominalisierung von Verben (-ung / Infinitiv)',
          slots: [
            { t: 'Bei', role: 'mark' },
            { t: 'Eintritt einer Störung', role: 'mark' },
            { t: 'benachrichtigen Sie bitte den Support.', role: '' }
          ],
          rule: 'Im Nominalstil werden Verben zu Nomen (häufig auf -ung, -tion, -heit oder als nominalisierter Infinitiv: „das Lesen“), und das Subjekt/Objekt wird zum Genitivattribut.'
        }
      ],
      trap: 'Häufige Falle: Konjunktionen und Präpositionen mischen! Falsch: „Wegen es regnet…“ oder „Obwohl des Regens…“. Merke: Konjunktion + Nebensatz mit Verb vs. Präposition + Nomen (kein Verb!).'
    },
    regel: [
      {
        prompt: 'Verbal: „Wenn sich die Wetterlage verschlechtert, wird der Flug gestrichen.“ → Nominal:',
        options: [
          'Bei einer Verschlechterung der Wetterlage wird der Flug gestrichen.',
          'Trotz einer Verschlechterung der Wetterlage wird der Flug gestrichen.',
          'Nach einer Verschlechterung der Wetterlage wird der Flug gestrichen.'
        ],
        answer: 0,
        explain: 'Konditionale Nebensätze mit „wenn“ nominalisiert man mit „bei + Dativ“ (oder „im Falle + Genitiv“).'
      },
      {
        prompt: 'Nominal: „Zur Senkung der Energiekosten wurden neue Fenster eingebaut.“ → Verbal:',
        options: [
          'Weil die Energiekosten gesunken sind, wurden neue Fenster eingebaut.',
          'Um die Energiekosten zu senken, wurden neue Fenster eingebaut.',
          'Obwohl die Energiekosten gesenkt wurden, wurden neue Fenster eingebaut.'
        ],
        answer: 1,
        explain: '„zu / zur + Nomen“ drückt ein Ziel (final) aus → im Verbalstil entspricht das „um … zu“ oder „damit“.'
      },
      {
        prompt: 'Verbal: „Seitdem das neue Gesetz in Kraft getreten ist, gibt es weniger Beschwerden.“ → Nominal:',
        options: [
          'Seit dem Inkrafttreten des neuen Gesetzes gibt es weniger Beschwerden.',
          'Während des Inkrafttretens des neuen Gesetzes gibt es weniger Beschwerden.',
          'Bis zum Inkrafttreten des neuen Gesetzes gibt es weniger Beschwerden.'
        ],
        answer: 0,
        explain: '„seitdem“ (Beginn in der Vergangenheit bis jetzt) entspricht im Nominalstil „seit + Dativ“.'
      }
    ],
    praxis: [
      {
        who: 'Behördendeutsch verständlich machen',
        context: 'In einem amtlichen Schreiben steht: „Vorbehaltlich der Prüfung Ihrer Nachweise erfolgt eine Auszahlung nach Ablauf der Bearbeitungsfrist.“ Sie erklären Ihrer Freundin den Inhalt in klarem, mündlichem Deutsch.',
        prompt: 'Welche Verbalisierung gibt den Inhalt vollständig und richtig wieder?',
        options: [
          'Das Geld wird ausgezahlt, nachdem die Bearbeitungsfrist abgelaufen ist, vorausgesetzt, deine Nachweise werden erfolgreich geprüft.',
          'Das Geld wird ausgezahlt, bevor deine Nachweise geprüft werden, obwohl die Frist abgelaufen ist.',
          'Das Geld wird nicht ausgezahlt, weil die Bearbeitungsfrist bereits abgelaufen ist.'
        ],
        answer: 0,
        explain: '„vorbehaltlich“ = unter der Bedingung / vorausgesetzt; „nach Ablauf“ = nachdem … abgelaufen ist.'
      },
      {
        who: 'Betreffzeile für eine geschäftliche E-Mail',
        context: 'Sie möchten einen Termin verschieben, weil ein wichtiger Kunde kurzfristig erkrankt ist. Der Betreff soll kompakt im Nominalstil formuliert werden.',
        prompt: 'Welche Betreffzeile ist professionell und grammatisch korrekt?',
        options: [
          'Terminverschiebung wegen der kurzfristigen Erkrankung unseres Kunden',
          'Terminverschiebung weil unser Kunde kurzfristig erkrankt',
          'Terminverschiebung trotz der kurzfristigen Erkrankung unseres Kunden'
        ],
        answer: 0,
        explain: 'Kompakter Nominalstil ohne finites Verb: „Terminverschiebung wegen + Genitiv“.'
      }
    ],
    test: [
      {
        prompt: '1. „Nachdem der Bericht ausgewertet worden war“ entspricht im Nominalstil:',
        options: [
          'Vor der Auswertung des Berichts',
          'Nach der Auswertung des Berichts',
          'Während der Auswertung des Berichts'
        ],
        answer: 1
      },
      {
        prompt: '2. „Zwecks besserer Übersichtlichkeit“ lässt sich verbalisieren mit:',
        options: [
          'damit es übersichtlicher wird',
          'obwohl es übersichtlicher ist',
          'weil es früher übersichtlicher war'
        ],
        answer: 0
      },
      {
        prompt: '3. „Ohne dass er uns vorher informiert hat“ entspricht im Nominalstil:',
        options: [
          'Ohne vorherige Information an uns',
          'Trotz vorheriger Information an uns',
          'Aufgrund vorheriger Information an uns'
        ],
        answer: 0
      },
      {
        prompt: '4. Welcher Satz vermischt Nominal- und Verbalstil fehlerhaft?',
        options: [
          'Aufgrund der starken Nachfrage werden Zusatztermine angeboten.',
          'Da die Nachfrage stark ist, werden Zusatztermine angeboten.',
          'Aufgrund dass die Nachfrage stark ist, werden Zusatztermine angeboten.'
        ],
        answer: 2
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     12. Nomen-Verb-Verbindungen (B2)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-nomen-verb-b2',
    level: 'B2',
    group: 'Ausdruck & Stil',
    title: 'Nomen-Verb-Verbindungen (B2)',
    sub: 'in Kauf nehmen · zur Verfügung stellen · infrage kommen · Kritik üben',
    verstehen: {
      legend: 'Dunkelblau = Feste Nomen-Verb-Einheit',
      modes: [
        {
          label: 'Aktivische Funktionsverbgefüge',
          slots: [
            { t: 'Die Firma', role: '' },
            { t: 'stellt', role: 'verb' },
            { t: 'den Praktikanten ein Ticket', role: '' },
            { t: 'zur Verfügung.', role: 'mark' }
          ],
          rule: 'In einer Nomen-Verb-Verbindung trägt das Nomen die Bedeutung, das Verb ist grammatisch fest zugeordnet: zur Verfügung stellen, Kritik üben an + D, eine Entscheidung treffen.'
        },
        {
          label: 'Passivische Entsprechung',
          slots: [
            { t: 'Die neue Regelung', role: '' },
            { t: 'kommt', role: 'verb' },
            { t: 'ab Mai', role: '' },
            { t: 'zur Anwendung.', role: 'mark' }
          ],
          rule: 'Viele Paare haben eine aktive und eine passivische Variante: zur Verfügung stellen ↔ zur Verfügung stehen; zur Anwendung bringen ↔ zur Anwendung kommen.'
        },
        {
          label: 'Bildhafte B2-Verbindungen',
          slots: [
            { t: 'Für den Traumjob', role: '' },
            { t: 'nimmt', role: 'verb' },
            { t: 'er einen langen Arbeitsweg', role: '' },
            { t: 'in Kauf.', role: 'mark' }
          ],
          rule: '„etwas in Kauf nehmen“ (= einen Nachteil akzeptieren), „infrage kommen“ (= möglich/geeignet sein), „in Betracht ziehen“ (= erwägen).'
        }
      ],
      trap: 'Häufige Falle: Das Verb darf NICHT frei ausgetauscht werden! Man „übt“ Kritik (nicht: macht Kritik), man „trifft“ eine Entscheidung (nicht: macht eine Entscheidung), man „ergreift“ Maßnahmen (nicht: nimmt Maßnahmen).'
    },
    regel: [
      {
        prompt: 'Mehrere Verbände haben scharfe Kritik ___ den geplanten Kürzungen ___ .',
        options: ['über … gemacht', 'an … geübt', 'gegen … genommen'],
        answer: 1,
        explain: 'Die feste Nomen-Verb-Verbindung lautet: „Kritik üben an + Dativ“.'
      },
      {
        prompt: 'Für diese anspruchsvolle Stelle ___ nur Bewerber mit Berufserfahrung ___ .',
        options: ['kommen … infrage', 'nehmen … in Kauf', 'stellen … zur Verfügung'],
        answer: 0,
        explain: '„infrage kommen“ bedeutet „geeignet sein / als Möglichkeit zählen“.'
      },
      {
        prompt: 'Nach dem Vorfall muss die Leitung dringend geeignete Maßnahmen ___ .',
        options: ['machen', 'ergreifen', 'legen'],
        answer: 1,
        explain: 'Festes Verb zu „Maßnahmen“: „Maßnahmen ergreifen“ (= handeln / Schritte einleiten).'
      }
    ],
    praxis: [
      {
        who: 'Umzugsentscheidung abwägen',
        context: 'Lukas zieht aufs Land. Die Wohnung ist groß und günstig, aber er muss jeden Tag 45 Minuten zur Arbeit pendeln. Er akzeptiert diesen Nachteil bewusst.',
        prompt: 'Welcher Satz beschreibt Lukas’ Haltung idiomatisch und exakt?',
        options: [
          'Für die ruhige Lage nimmt Lukas den längeren Arbeitsweg gern in Kauf.',
          'Für die ruhige Lage stellt Lukas den längeren Arbeitsweg gern in Frage.',
          'Für die ruhige Lage bringt Lukas den längeren Arbeitsweg gern zum Ausdruck.'
        ],
        answer: 0,
        explain: '„etwas in Kauf nehmen“ = einen bekannten Nachteil zugunsten eines Vorteils bewusst akzeptieren.'
      },
      {
        who: 'Protokoll einer Ausschusssitzung',
        context: 'Im Meeting hat niemand endgültig abgestimmt, aber die Option einer digitalen Lösung wird nun ernsthaft geprüft und erwogen.',
        prompt: 'Welche Protokollformulierung trifft den Stand der Diskussion genau?',
        options: [
          'Der Ausschuss hat eine digitale Lösung außer Kraft gesetzt.',
          'Der Ausschuss zieht eine digitale Lösung ernsthaft in Betracht.',
          'Der Ausschuss hat eine digitale Lösung zum Abschluss gebracht.'
        ],
        answer: 1,
        explain: '„etwas in Betracht ziehen“ = etwas ernsthaft erwägen/überlegen. „außer Kraft setzen“ = abschaffen, „zum Abschluss bringen“ = beenden.'
      }
    ],
    test: [
      {
        prompt: '1. Das neue Gesetz ___ am 1. Januar ___ .',
        options: ['tritt … in Kraft', 'nimmt … in Kraft', 'stellt … in Kraft'],
        answer: 0
      },
      {
        prompt: '2. Die Universität ___ allen Studierenden kostenlose Lernräume ___ .',
        options: ['steht … zur Verfügung', 'stellt … zur Verfügung', 'bringt … zur Verfügung'],
        answer: 1
      },
      {
        prompt: '3. Bei der Planung sollten wir auch die langfristigen Folgekosten ___ .',
        options: ['in Betracht ziehen', 'in Kauf stehen', 'zur Sprache stellen'],
        answer: 0
      },
      {
        prompt: '4. In seiner Rede ___ der Direktor seinen Dank für das Engagement des Teams ___ .',
        options: ['brachte … zum Ausdruck', 'nahm … zum Ausdruck', 'übte … zum Ausdruck'],
        answer: 0
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     13. Redemittel: Argumentieren & Diskutieren
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-redemittel-b2',
    level: 'B2',
    group: 'Ausdruck & Stil',
    title: 'Redemittel: Argumentieren & Diskutieren',
    sub: 'Einwände formulieren · abwägen · Schlussfolgerungen ziehen',
    verstehen: {
      legend: 'Dunkelblau = Diskursmarker & grammatischer Anschluss',
      modes: [
        {
          label: 'Einerseits … andererseits (Abwägen)',
          slots: [
            { t: 'Einerseits', role: 'conj' },
            { t: 'spart', role: 'verb' },
            { t: 'Homeoffice Zeit,', role: '' },
            { t: 'andererseits', role: 'conj' },
            { t: 'leidet', role: 'verb' },
            { t: 'oft der direkte Austausch.', role: '' }
          ],
          rule: '„einerseits … andererseits“ stehen auf Pos. 1 → sofort danach folgt jeweils das finite Verb! Ideal für strukturierte Pro-und-Kontra-Argumentation.'
        },
        {
          label: 'Höflich widersprechen & einwenden',
          slots: [
            { t: 'Dem möchte ich', role: '' },
            { t: 'entgegenhalten,', role: 'mark' },
            { t: 'dass', role: 'conj' },
            { t: 'die Umsetzung sehr kostspielig ist.', role: 'verb' }
          ],
          rule: 'Auf B2-Niveau widerspricht man differenziert: „Das mag zwar stimmen, aber …“, „Dem lässt sich entgegenhalten, dass …“, „Dabei darf man nicht außer Acht lassen, dass …“.'
        },
        {
          label: 'Fazit & Schlussfolgerung ziehen',
          slots: [
            { t: 'Zusammenfassend', role: 'mark' },
            { t: 'lässt sich sagen,', role: 'verb' },
            { t: 'dass', role: 'conj' },
            { t: 'die Vorteile überwiegen.', role: '' }
          ],
          rule: 'Starke B2-Abschlüsse bündeln das Ergebnis neutral: „Alles in allem …“, „Daraus lässt sich schließen, dass …“, „Unter dem Strich überwiegen die Vorteile.“'
        }
      ],
      trap: 'Häufige Falle: „Meiner Meinung nach“ steht auf Pos. 1 und verlangt OHNE Komma direkt das Verb! Falsch: „Meiner Meinung nach, wir sollten …“ Richtig: „Meiner Meinung nach sollten wir …“.'
    },
    regel: [
      {
        prompt: 'Welcher Satz ist nach dem Redemittel grammatisch korrekt fortgesetzt?',
        options: [
          'Meiner Ansicht nach, man muss dieses Problem sofort lösen.',
          'Meiner Ansicht nach muss man dieses Problem sofort lösen.',
          'Meiner Ansicht nach man muss dieses Problem sofort lösen.'
        ],
        answer: 1,
        explain: '„Meiner Ansicht nach“ besetzt Position 1 (kein Komma!) → direkt danach folgt das finite Verb „muss“ auf Position 2.'
      },
      {
        prompt: 'Für diese Maßnahme spricht vor allem, ___ sie schnell umsetzbar ist.',
        options: ['weil', 'dass', 'ob'],
        answer: 1,
        explain: 'Nach „Für etwas spricht (vor allem) …“ folgt ein Subjektsatz mit „dass“.'
      },
      {
        prompt: 'Bei dieser Debatte darf man nicht außer Acht ___, dass auch kleine Betriebe betroffen sind.',
        options: ['nehmen', 'lassen', 'stellen'],
        answer: 1,
        explain: 'Das feste Redemittel lautet: „etwas außer Acht lassen“ (= etwas nicht berücksichtigen / übersehen).'
      }
    ],
    praxis: [
      {
        who: 'Mündliche B2-Diskussion',
        context: 'Ihre Gesprächspartnerin argumentiert engagiert für ein generelles Autofahrverbot in Innenstädten. Sie sehen den Nutzen für die Luftqualität, möchten aber sachlich auf ältere Menschen und Lieferverkehr hinweisen.',
        prompt: 'Welche Reaktion ist kommunikativ klug (Teilzustimmung + Einwand) und B2-gerecht?',
        options: [
          'Du hast völlig unrecht, daran hast du gar nicht gedacht!',
          'Da gebe ich dir einerseits recht, allerdings darf man nicht außer Acht lassen, dass Lieferdienste und Menschen mit Gehbehinderung auf Fahrzeuge angewiesen sind.',
          'Andererseits stimme ich dir zu, weil ich dagegen bin.'
        ],
        answer: 1,
        explain: 'Teilzustimmung („Da gebe ich dir einerseits recht“) + differenzierter Einwand („allerdings darf man nicht außer Acht lassen, dass …“) ist der Goldstandard für B2-Diskussionen.'
      },
      {
        who: 'Schlussabsatz einer Stellungnahme',
        context: 'In einem B2-Aufsatz haben Sie zwei Vorteile und zwei Nachteile von künstlicher Intelligenz in der Schule abgewogen. Nun wollen Sie Ihr Fazit klar formulieren.',
        prompt: 'Welcher Einstieg passt logisch und stilistisch für den Schlussabsatz?',
        options: [
          'Erstens möchte ich noch ein ganz neues Beispiel nennen, das nichts mit Schule zu tun hat.',
          'Alles in allem lässt sich festhalten, dass KI den Unterricht sinnvoll ergänzen kann, sofern klare Regeln gelten.',
          'Im Gegensatz dazu habe ich am Anfang gesagt, dass ich das Thema interessant finde.'
        ],
        answer: 1,
        explain: '„Alles in allem lässt sich festhalten, dass …“ leitet eine ausgewogene, konditional eingeschränkte Schlussfolgerung ein.'
      }
    ],
    test: [
      {
        prompt: '1. Gegen diesen Vorschlag ___ vor allem die hohen Wartungskosten.',
        options: ['spricht', 'sprechen', 'argumentiert'],
        answer: 1
      },
      {
        prompt: '2. Ich stehe dem Plan skeptisch ___, weil die Finanzierung unklar bleibt.',
        options: ['gegenüber', 'entgegen', 'dagegen'],
        answer: 0
      },
      {
        prompt: '3. ___ ist das Angebot attraktiv, ___ sind die Vertragsbedingungen sehr streng.',
        options: ['Einerseits … andererseits', 'Sowohl … dagegen', 'Zwar … folglich'],
        answer: 0
      },
      {
        prompt: '4. Aus den vorliegenden Zahlen ___ schließen, dass der Trend anhält.',
        options: ['lässt es', 'lässt sich', 'kann man sich'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     14. Redewendungen & Idiome (B2)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-redewendungen-b2',
    level: 'B2',
    group: 'Ausdruck & Stil',
    title: 'Redewendungen & Idiome (B2)',
    sub: 'Bedeutung im Kontext erkennen · bildhafte Ausdrücke sicher anwenden',
    verstehen: {
      legend: 'Dunkelblau = Idiomatische Wendung (nicht wörtlich!)',
      modes: [
        {
          label: 'Alltag & Arbeit (bildhafte Bedeutung)',
          slots: [
            { t: 'Nach dem langen Streit sollten wir', role: '' },
            { t: 'die Kirche im Dorf lassen.', role: 'mark' }
          ],
          rule: 'Idiome haben eine Gesamtbedeutung, die sich nicht wörtlich aus den Einzelwörtern ergibt: „die Kirche im Dorf lassen“ = nicht übertreiben, vernünftig bleiben.'
        },
        {
          label: 'Feste grammatische Form beachten',
          slots: [
            { t: 'Er hat das Problem', role: '' },
            { t: 'auf den Punkt gebracht.', role: 'mark' }
          ],
          rule: 'Artikel, Präposition und Singular/Plural sind in Idiomen meist unveränderlich: „auf den Punkt bringen“ (nicht: auf einen Punkt), „unter vier Augen“ (nicht: unter zwei Augen).'
        },
        {
          label: 'Register einschätzen (Alltag vs. formell)',
          slots: [
            { t: 'Dieses Detail', role: '' },
            { t: 'fällt nicht ins Gewicht.', role: 'mark' }
          ],
          rule: 'Manche Wendungen passen auch in gehobene Texte („nicht ins Gewicht fallen“, „auf der Hand liegen“), andere sind rein umgangssprachlich („Bahnhof verstehen“, „Schwein haben“).'
        }
      ],
      trap: 'Häufige Falle: „jemandem die Daumen drücken“ (= viel Glück wünschen) vs. „etwas über den Daumen peilen“ (= grob schätzen). Ein einziges Wort verändert die ganze Bedeutung!'
    },
    regel: [
      {
        prompt: 'Was bedeutet die Wendung „etwas unter vier Augen besprechen“?',
        options: [
          'etwas mit der ganzen Abteilung öffentlich klären',
          'etwas vertraulich nur zu zweit besprechen',
          'etwas sehr genau mit einer Lupe prüfen'
        ],
        answer: 1,
        explain: 'Zwei Personen haben zusammen vier Augen → „unter vier Augen“ bedeutet vertraulich, privat zu zweit.'
      },
      {
        prompt: '„Die Lösung liegt doch auf der ___!“ — Welches Wort vervollständigt das Idiom richtig?',
        options: ['Zunge', 'Hand', 'Schulter'],
        answer: 1,
        explain: '„auf der Hand liegen“ = völlig offensichtlich, leicht erkennbar sein. („auf der Zunge liegen“ bedeutet dagegen: ein Wort fast erinnern, aber es fällt einem gerade nicht ein!)'
      },
      {
        prompt: 'Wenn eine kleine Verspätung „nicht ins Gewicht fällt“, dann ___ .',
        options: [
          'ist sie kaum von Bedeutung und spielt keine große Rolle',
          'führt sie sofort zu einem großen Problem',
          'kann man die genaue Uhrzeit nicht messen'
        ],
        answer: 0,
        explain: '„nicht ins Gewicht fallen“ = unerheblich / unwichtig sein.'
      }
    ],
    praxis: [
      {
        who: 'Lob nach einer Besprechung',
        context: 'Nach einer Stunde verworrener Diskussion fasst eine Kollegin das Kernproblem in zwei klaren, treffenden Sätzen zusammen.',
        prompt: 'Welche Rückmeldung beschreibt ihre Leistung genau?',
        options: [
          'Danke, damit hast du das Problem wirklich auf den Punkt gebracht!',
          'Danke, damit hast du wirklich aus einer Mücke einen Elefanten gemacht!',
          'Danke, damit hast du wirklich den Faden verloren!'
        ],
        answer: 0,
        explain: '„etwas auf den Punkt bringen“ = das Wesentliche knapp und genau formulieren. „aus einer Mücke einen Elefanten machen“ = übertreiben; „den Faden verlieren“ = den Zusammenhang vergessen.'
      },
      {
        who: 'Formelle E-Mail an einen Geschäftspartner',
        context: 'Sie möchten schriftlich ausdrücken, dass Sie bei der Projektkalkulation keinen Spielraum mehr für zusätzliche Kosten haben. Der Ton soll seriös bleiben.',
        prompt: 'Welche Formulierung passt stilistisch in eine geschäftliche E-Mail?',
        options: [
          'Bei den Kosten sind uns leider die Hände gebunden.',
          'Bei den Kosten stehen wir total auf dem Schlauch, Alter.',
          'Bei den Kosten haben wir leider Tomaten auf den Augen.'
        ],
        answer: 0,
        explain: '„jemandem sind die Hände gebunden“ (= keine Entscheidungsfreiheit / keinen Spielraum haben) ist seriös und geschäftstauglich. Die anderen beiden Idiome sind umgangssprachlich und inhaltlich unpassend.'
      }
    ],
    test: [
      {
        prompt: '1. Nach der langen Pause habe ich beim Vortrag kurz den ___ verloren.',
        options: ['Strick', 'Faden', 'Weg'],
        answer: 1
      },
      {
        prompt: '2. Weil beide Seiten nachgaben, konnten sie schließlich auf einen gemeinsamen ___ kommen.',
        options: ['Nenner', 'Punkt', 'Tisch'],
        answer: 0
      },
      {
        prompt: '3. „Er macht aus einer Mücke einen Elefanten“ bedeutet:',
        options: [
          'Er ist sehr kreativ und findet überraschende Lösungen.',
          'Er übertreibt eine kleine Sache maßlos.',
          'Er interessiert sich besonders für Naturwissenschaften.'
        ],
        answer: 1
      },
      {
        prompt: '4. Bevor wir investieren, sollten wir das Angebot kritisch unter die ___ nehmen.',
        options: ['Brille', 'Lupe', 'Lampe'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     15. Konjunktiv II der Vergangenheit (Irrealis)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-konjunktiv2-verg',
    level: 'B2',
    group: 'Verben & Passiv',
    title: 'Konjunktiv II der Vergangenheit (Irrealis)',
    sub: 'hätte/wäre + Partizip II · Modalverben (hätte machen können)',
    verstehen: {
      legend: 'Dunkelblau = Konjunktiv II Vergangenheit & Ersatzinfinitiv',
      modes: [
        {
          label: 'Vollverb: hätte / wäre + Partizip II',
          slots: [
            { t: 'Ohne den Stau', role: '' },
            { t: 'wären', role: 'verb' },
            { t: 'wir rechtzeitig', role: '' },
            { t: 'angekommen.', role: 'mark' }
          ],
          rule: 'Die Wahl zwischen „hätte“ und „wäre“ folgt exakt der Perfekt-Regel: Verben der Bewegung/Zustandsänderung sowie „sein/bleiben/werden“ nehmen „wäre“.'
        },
        {
          label: 'Modalverb: hätte + Infinitiv + Modal-Infinitiv',
          slots: [
            { t: 'Du', role: '' },
            { t: 'hättest', role: 'verb' },
            { t: 'mich früher', role: '' },
            { t: 'informieren sollen.', role: 'mark' }
          ],
          rule: 'Mit Modalverben steht IMMER „hätte“ + Doppelter Infinitiv am Ende (nie „gesollt/gekonnt“!): „Ich hätte das früher wissen müssen.“'
        },
        {
          label: 'Nebensatz mit Modalverb (Verbstellung!)',
          slots: [
            { t: 'Ich weiß, dass ich dir', role: '' },
            { t: 'hätte', role: 'mark' },
            { t: 'helfen', role: 'verb' },
            { t: 'können.', role: 'verb' }
          ],
          rule: 'Besonderheit bei doppeltem Infinitiv im Nebensatz: „hätte“ steht VOR den beiden Infinitiven! Richtig: „… dass er hätte kommen können“ (NICHT: „kommen können hätte“).'
        }
      ],
      trap: 'Häufige Falle: „würde + Partizip II“ existiert im Deutschen NICHT! Falsch: „Ich würde das gern gesehen.“ Richtig: „Ich hätte das gern gesehen.“ Auch bei Modalverben immer „hätte … können“, nie „würde gekonnt haben“!'
    },
    regel: [
      {
        prompt: 'Du ___ gestern nicht so lange arbeiten ___ — die Abgabe ist erst nächste Woche.',
        options: [
          'hättest … gemusst',
          'hättest … müssen',
          'wärst … müssen'
        ],
        answer: 1,
        explain: 'Konjunktiv II Vergangenheit mit Modalverb: immer „hätte“ + doppelter Infinitiv („arbeiten müssen“).'
      },
      {
        prompt: 'Schade, dass wir den Zug verpasst haben, obwohl wir ihn noch ___ .',
        options: [
          'erreichen können hätten',
          'hätten erreichen können',
          'hätten gekonnt erreichen'
        ],
        answer: 1,
        explain: 'Im Nebensatz mit doppeltem Infinitiv rückt das finite Hilfsverb „hätte(n)“ VOR die beiden Infinitive: „hätten erreichen können“.'
      },
      {
        prompt: 'Er sah so blass aus, als ___ er tagelang nicht geschlafen.',
        options: ['hatte', 'hätte', 'würde'],
        answer: 1,
        explain: 'Irrealer Vergleich der Vergangenheit ohne „ob“: „als + hätte/wäre (Pos. 2) + … + Partizip II“ („als hätte er nicht geschlafen“).'
      }
    ],
    praxis: [
      {
        who: 'Rückblick nach einer Panne',
        context: 'Bei der Präsentation ging der Beamer aus, weil niemand ein Ersatzkabel mitgebracht hatte. Im Nachhinein übt der Teamleiter konstruktive Selbstkritik (Pflicht/Rat im Rückblick).',
        prompt: 'Welcher Satz drückt konstruktive Kritik an einer vergangenen Unterlassung richtig aus?',
        options: [
          'Wir hätten vorher die Technik testen sollen.',
          'Wir sollten vorher die Technik getestet haben.',
          'Wir würden vorher die Technik testen sollen.'
        ],
        answer: 0,
        explain: '„hätte(n) + Infinitiv + sollen“ ist die idiomatische Standardform für nachträgliche Kritik oder Reue („Es wäre richtig gewesen, das zu tun“).'
      },
      {
        who: 'Beinahe-Unfall schildern',
        context: 'Eine Radfahrerin hat im letzten Moment gebremst. Nur deshalb ist sie nicht mit dem Auto zusammengestoßen.',
        prompt: 'Welcher Satz gibt das Beinahe-Ereignis grammatisch und inhaltlich exakt wieder?',
        options: [
          'Wenn sie eine Sekunde später gebremst hätte, wäre es zu einem schweren Unfall gekommen.',
          'Wenn sie eine Sekunde später gebremst wäre, hätte es zu einem schweren Unfall gekommen.',
          'Wenn sie eine Sekunde später bremsen würde, wäre es gestern zu einem Unfall gekommen.'
        ],
        answer: 0,
        explain: '„bremsen“ bildet Perfekt mit „haben“ → „gebremst hätte“; „es kommt zu …“ bildet Perfekt mit „sein“ → „wäre … gekommen“.'
      }
    ],
    test: [
      {
        prompt: '1. Das ___ wirklich nicht passieren ___ !',
        options: ['hätte … dürfen', 'wäre … dürfen', 'hätte … gedurft'],
        answer: 0
      },
      {
        prompt: '2. Ich bedaure, dass ich gestern nicht persönlich ___ .',
        options: ['teilnehmen können hätte', 'hätte teilnehmen können', 'wäre teilnehmen können'],
        answer: 1
      },
      {
        prompt: '3. ___ du mir rechtzeitig Bescheid gesagt, ___ ich den Termin verschoben.',
        options: ['Hättest / hätte', 'Wärst / hätte', 'Hättest / wäre'],
        answer: 0
      },
      {
        prompt: '4. Sie tat so, als ob sie von der Überraschung nichts ___ .',
        options: ['gewusst hat', 'gewusst hätte', 'wissen würde haben'],
        answer: 1
      }
    ]
  },

  /* ───────────────────────────────────────────────────────────────────────
     16. Grammatik-Mix B2 (Prüfungstraining)
     ─────────────────────────────────────────────────────────────────────── */
  {
    id: 'b2-pruefung-mix',
    level: 'B2',
    group: 'Prüfungstraining',
    title: 'Grammatik-Mix B2 (Prüfungstraining)',
    sub: 'Sprachbausteine · komplexe Lücken · typische B2-Stolperfallen',
    verstehen: {
      legend: 'Dunkelblau = Prüfungs-Checkliste für Sprachbausteine',
      modes: [
        {
          label: 'Schritt 1: Verbposition & Satztyp prüfen',
          slots: [
            { t: 'Obgleich', role: 'conj' },
            { t: 'er wenig Zeit hatte,', role: 'verb' },
            { t: 'nahm', role: 'verb' },
            { t: 'er an der Sitzung teil.', role: '' }
          ],
          rule: 'In B2-Lückentexten verrät die Verbposition sofort die Wortart: Verb am Ende → Nebensatzwort oder Relativpronomen; Verb auf Pos. 2 → Adverb oder Präpositionalgruppe.'
        },
        {
          label: 'Schritt 2: Kasus & Rektion prüfen',
          slots: [
            { t: 'Angesichts', role: 'mark' },
            { t: 'der aktuellen Lage', role: 'mark' },
            { t: 'weist der Bericht', role: '' },
            { t: 'darauf', role: 'mark' },
            { t: 'hin, dass …', role: 'conj' }
          ],
          rule: 'Prüfe bei jeder Lücke links UND rechts: Welche Präposition verlangt das Verb? Welchen Kasus verlangt die Präposition? Steht ein Bezugswort für „dessen/deren“?'
        },
        {
          label: 'Schritt 3: Logik & Zeitstufe prüfen',
          slots: [
            { t: 'Die gestern', role: '' },
            { t: 'beschlossene', role: 'mark' },
            { t: 'Reform', role: '' },
            { t: 'soll ab Herbst', role: '' },
            { t: 'umgesetzt werden.', role: 'verb' }
          ],
          rule: 'Selbst grammatisch mögliche Wörter sind falsch, wenn die Logik nicht stimmt (z. B. „trotz“ vs. „aufgrund“, Partizip I vs. II, Konjunktiv I vs. Indikativ).'
        }
      ],
      trap: 'Häufige Prüfungsfalle: Nur die Lücke isoliert ansehen! Bei B2-Sprachbausteinen liegt das entscheidende Signal oft drei bis sechs Wörter später (z. B. das trennbare Präfix, das Verb am Satzende oder die zweite Hälfte eines Doppelkonnektors).'
    },
    regel: [
      {
        prompt: 'Lückentext-Check: „Die Firma, ___ Produkte weltweit gefragt sind, hat ihren Sitz in Graz.“',
        options: ['dessen', 'deren', 'die'],
        answer: 1,
        explain: 'Bezugswort „die Firma“ (Feminin Singular) + Besitzverhältnis („die Produkte der Firma“) → „deren“.'
      },
      {
        prompt: 'Lückentext-Check: „___ der schwierigen Marktlage konnte das Unternehmen seinen Umsatz steigern.“',
        options: ['Aufgrund', 'Infolge', 'Trotz'],
        answer: 2,
        explain: 'Schwierige Marktlage ↔ steigender Umsatz = Gegensatz (konzessiv) → „Trotz + Genitiv“.'
      },
      {
        prompt: 'Lückentext-Check: „Die Leiterin betonte, man ___ die neuen Richtlinien sorgfältig beachten.“',
        options: ['muss', 'müsse', 'musste'],
        answer: 1,
        explain: 'Indirekte Rede in einem Bericht (3. Pers. Sg.) → eindeutiger Konjunktiv I: „müsse“.'
      }
    ],
    praxis: [
      {
        who: 'Sprachbausteine-Ausschnitt (B2-E-Mail)',
        context: 'In einer formellen Beschwerde-E-Mail an ein Hotel steht: „Weder das versprochene Frühstück ___ der Flughafentransfer standen bei unserer Ankunft zur Verfügung, ___ wir zusätzliche Kosten in Kauf nehmen mussten.“',
        prompt: 'Welche Kombination füllt beide Lücken logisch und grammatisch korrekt?',
        options: [
          'noch / sodass',
          'oder / infolgedessen',
          'und / obgleich'
        ],
        answer: 0,
        explain: 'Doppelkonnektor „weder … noch“; danach folgt ein Nebensatz (Verb „mussten“ am Ende!) mit konsekutiver Bedeutung → „sodass“.'
      },
      {
        who: 'Zeitungsmeldung lektorieren',
        context: 'Ein Praktikant hat folgenden Satz geschrieben: „Das von den Experten entwickelte Konzept lässt sich nicht nur kostengünstig umsetzen, sondern es leistet auch einen wichtigen Beitrag zum Klimaschutz.“',
        prompt: 'Wie bewertest du diesen Satz nach B2-Maßstäben?',
        options: [
          'Fehlerhaft: Nach „entwickelte“ müsste ein Partizip I („entwickelnde“) stehen.',
          'Vollständig korrekt: Partizipialattribut (Passiv), Passiversatzform („lässt sich umsetzen“) und „nicht nur … sondern auch“ sind einwandfrei kombiniert.',
          'Fehlerhaft: „lässt sich umsetzen“ verlangt ein „zu“ vor „umsetzen“.'
        ],
        answer: 1,
        explain: 'Der Satz ist makellos! „entwickelte“ (Passiv: wurde von Experten entwickelt), „sich lassen + Infinitiv ohne zu“, und „nicht nur … sondern auch“ stimmen zu 100 %.'
      }
    ],
    test: [
      {
        prompt: '1. ___ ich rechtzeitig gewusst hätte, dass der Termin verschoben wurde, wäre ich nicht umsonst hingefahren.',
        options: ['Wenn', 'Falls nicht', 'Obwohl'],
        answer: 0
      },
      {
        prompt: '2. Die seit Monaten ___ Bauarbeiten sollen endlich nächste Woche abgeschlossen werden.',
        options: ['andauernden', 'angedauerten', 'andauernde'],
        answer: 0
      },
      {
        prompt: '3. Wir bitten Sie ___ Verständnis dafür, dass die Bearbeitung etwas mehr Zeit in Anspruch nimmt.',
        options: ['für', 'um', 'an'],
        answer: 1
      },
      {
        prompt: '4. Das Gerät ist so konzipiert, ___ es ohne Fachkenntnisse bedient werden kann.',
        options: ['infolgedessen', 'dass', 'sofern'],
        answer: 1
      }
    ]
  }
);
