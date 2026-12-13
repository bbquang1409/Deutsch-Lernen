/* ==========================================================================
   Deutsch-Lernen Studio v2 — True Visual Grammar Stage (100% Deutsch)
   Photorealistic European scenes + interactive SVG spotlights, motion arrows,
   clickable room hotspots, clean speech bubbles & handcrafted 3-layer rules.
   ========================================================================== */
window.DLGramVisual = (function () {
  'use strict';

  const st = {
    sceneIdx: {},    // topicId -> number
    hotspotIdx: {},  // topicId -> number
    dualMode: {},    // topicId -> 'wohin' | 'wo'
    modalTab: 0,     // 0: Konjugation, 1: Satzklammer, 2: Gebrauch
    modalFilter: 'all', // 'all' | 'vokal' | 'endung' | 'plural'
    modalSatzIdx: 0,
    satzTab: 0,      // 0: Umstellprobe, 1: Satzklammer, 2: Satztypen & Pos. 0
    satzPermIdx: 1,  // default 1 (Zeit vorn) so movement arrows are immediately visible!
    satzKlammerIdx: 0,
    boardTab: {},    // topicId -> 0..2
    boardPick: {},   // topicId + '_' + tab -> number
    perfVerbIdx: 0,  // 0: lernen, 1: gehen, 2: lesen, 3: fahren, 4: einkaufen, 5: ankommen
    perfStep: 1,     // 1: Infinitiv & Präsens, 2: haben/sein, 3: Partizip II, 4: Satzbau
    perfSpeed: 1     // 0.5 | 1 | 2
  };

  const VISUAL_TOPICS = {
    'a1-nomen-artikel': {
      customType: 'board',
      kicker: 'Visuelles System · Nomen, Genus (der · die · das) & Komposita (A1)',
      tabs: [
        '3 Genera & Endungs-Signale',
        'Komposita (Letztes Wort gewinnt!)',
        'Pluralbildung (Die 5 Muster)'
      ],
      steps: [
        {
          title: 'der · die · das — Die zuverlässigsten Endungs-Signale',
          sub: 'Lerne jedes Nomen immer mit Artikel — und nutze diese klaren Endungs- und Bedeutungsregeln als Abkürzung!',
          tableHead: ['Artikel', 'Sichere Endungen / Gruppen', 'Beispiele', 'Audio'],
          tableRows: [
            ['<span class="gvs-subj-inline">der</span> (maskulin)', '<strong>-er, -ling, -ismus, -or</strong> · Tage, Monate, Jahreszeiten', 'der Lehr<strong>er</strong>, der Mot<strong>or</strong> · der Montag, der Sommer', 'der Lehrer, der Motor, der Montag, der Sommer'],
            ['<span class="gvs-subj-inline">die</span> (feminin)', '<strong>-ung, -heit, -keit, -schaft, -ion, -tät</strong> · oft <strong>-e</strong>', 'die Wohn<strong>ung</strong>, die Frei<strong>heit</strong>, die Nat<strong>ion</strong>, die Lamp<strong>e</strong>', 'die Wohnung, die Freiheit, die Nation, die Lampe'],
            ['<span class="gvs-subj-inline">das</span> (neutral)', '<strong>-chen, -lein, -ment, -um, -ma</strong> · Verben als Nomen', 'das Mäd<strong>chen</strong>, das Doku<strong>ment</strong>, das Zentr<strong>um</strong>, das Lesen', 'das Mädchen, das Dokument, das Zentrum, das Lesen']
          ],
          rules: [
            { title: '100 %-Regel: -chen & -lein', text: 'Alle Verkleinerungsformen auf <strong>-chen</strong> oder <strong>-lein</strong> sind IMMER neutral (<em>das Mädchen, das Brötchen, das Tischlein</em>)!' },
            { title: '100 %-Regel: -ung, -heit, -keit, -schaft, -tät', text: 'Nomen mit diesen 5 Endungen sind im Deutschen zu 100 % feminin (<strong>die</strong>)!' }
          ]
        },
        {
          title: 'Komposita (Zusammengesetzte Nomen): Das LETZTE Wort bestimmt den Artikel!',
          sub: 'Egal wie lang ein deutsches Wort ist — schau einfach ganz nach rechts auf das Grundwort!',
          svg:
            '<svg class="gvs-move-svg" viewBox="0 0 800 68" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
              '<defs><marker id="gvsKompArr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#23498a"/></marker></defs>' +
              '<rect x="36" y="14" width="215" height="38" rx="12" fill="#edf4ff" stroke="#93b8ea" stroke-width="1.4"/>' +
              '<text x="143" y="30" text-anchor="middle" fill="#46628a" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WORT 1 (BESCHREIBT)</text>' +
              '<text x="143" y="45" text-anchor="middle" fill="#142b50" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">der Tisch · die Schule</text>' +
              '<text x="271" y="40" text-anchor="middle" fill="#23498a" font-size="20" font-weight="800">+</text>' +
              '<rect x="292" y="14" width="220" height="38" rx="12" fill="#23498a"/>' +
              '<text x="402" y="30" text-anchor="middle" fill="#dceaff" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">LETZTES WORT (ARTIKEL!)</text>' +
              '<text x="402" y="45" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">die Lampe · der Bus</text>' +
              '<path d="M 518 33 L 560 33" stroke="#23498a" stroke-width="3" marker-end="url(#gvsKompArr)"/>' +
              '<rect x="570" y="14" width="194" height="38" rx="12" fill="#dceaff" stroke="#23498a" stroke-width="1.6"/>' +
              '<text x="667" y="30" text-anchor="middle" fill="#2956a3" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ERGEBNIS</text>' +
              '<text x="667" y="45" text-anchor="middle" fill="#142b50" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">die Tischlampe · der Schulbus</text>' +
            '</svg>',
          tableHead: ['Wort 1', 'Letztes Wort (entscheidet!)', 'Kompositum', 'Audio'],
          tableRows: [
            ['der Tisch', '<strong>die</strong> Lampe', '<span class="gvs-subj-inline">die</span> Tischlampe', 'die Tischlampe'],
            ['die Schule', '<strong>der</strong> Bus', '<span class="gvs-subj-inline">der</span> Schulbus', 'der Schulbus'],
            ['der Kaffee', '<strong>das</strong> Haus', '<span class="gvs-subj-inline">das</span> Kaffeehaus', 'das Kaffeehaus'],
            ['das Haus', '<strong>der</strong> Schlüssel', '<span class="gvs-subj-inline">der</span> Hausschlüssel', 'der Hausschlüssel'],
            ['die Sonne', '<strong>die</strong> Brille', '<span class="gvs-subj-inline">die</span> Sonnenbrille', 'die Sonnenbrille']
          ],
          rules: [
            { title: 'Auch der Plural kommt vom letzten Wort!', text: '<em>die Lampe → die Lampen</em> ⇒ <em>die Tischlampe → die Tischlampen</em>.' },
            { title: 'Fugen-s / Fugen-n', text: 'Manchmal steht ein Verbindungsbuchstabe dazwischen (<em>Arbeit<strong>s</strong>platz, Sonne<strong>n</strong>brille</em>) — der Artikel bleibt trotzdem vom letzten Wort!' }
          ]
        },
        {
          title: 'Pluralbildung im Überblick · Die 5 Hauptmuster',
          sub: 'Im Plural ist der bestimmte Artikel immer „die“ (Nom./Akk.) — die Nomen-Endung lernt man am besten direkt mit:',
          tableHead: ['Muster', 'Typisch für', 'Beispiele (Sg. → Pl.)', 'Audio'],
          tableRows: [
            ['<strong>-(e)n</strong>', 'fast alle femininen Nomen (-e, -ung, -in)', 'die Lampe → die Lamp<strong>en</strong> · die Lehrerin → die Lehrerinn<strong>en</strong>', 'die Lampe, die Lampen. die Lehrerin, die Lehrerinnen.'],
            ['<strong>-e (oft + Umlaut)</strong>', 'viele maskuline & neutrale Nomen', 'der Tisch → die Tisch<strong>e</strong> · der Stuhl → die St<strong>ü</strong>hl<strong>e</strong>', 'der Tisch, die Tische. der Stuhl, die Stühle.'],
            ['<strong>-er (oft + Umlaut)</strong>', 'kurze neutrale Nomen', 'das Kind → die Kind<strong>er</strong> · das Buch → die B<strong>ü</strong>ch<strong>er</strong>', 'das Kind, die Kinder. das Buch, die Bücher.'],
            ['<strong>-s</strong>', 'Fremdwörter, oft auf -a / -i / -o / -u / -y', 'das Auto → die Auto<strong>s</strong> · das Handy → die Handy<strong>s</strong>', 'das Auto, die Autos. das Handy, die Handys.'],
            ['<strong>∅ (oder Umlaut)</strong>', 'Nomen auf -er, -el, -en, -chen', 'der Lehrer → die Lehrer · der Apfel → die <strong>Ä</strong>pfel', 'der Lehrer, die Lehrer. der Apfel, die Äpfel.']
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Nomen & Artikeln',
      traps: [
        { bad: 'die Mädchen · der Tischlampe', good: 'das Mädchen · die Tischlampe', why: '-chen ist IMMER „das“; bei Komposita bestimmt immer das LETZTE Wort (die Lampe) den Artikel!' },
        { bad: 'die Autos → die Auton · die Kinder → die Kinds', good: 'die Autos · die Kinder', why: 'Fremdwörter auf -o/-i/-y nehmen oft -s (Autos, Handys; Ausnahmen z. B. Firma → Firmen, Thema → Themen); „das Kind“ hat die Pluralform „die Kinder“!' },
        { bad: 'der Lehrerin · das Wohnung', good: 'die Lehrerin · die Wohnung', why: 'Endungen -in (weibliche Personen) und -ung sind immer feminin (die)!' }
      ]
    },

    'a2-welche-diese': {
      customType: 'board',
      kicker: 'Visuelles System · welche- & diese- (Frage & Hinweis)',
      tabs: [
        'Frage (welch-?) → Antwort (dies-!)',
        'Endungen = wie der / die / das',
        'dieser · welcher · jeder im Vergleich'
      ],
      steps: [
        {
          title: 'Frage („welch-?“) und Antwort („dies-!“) haben dieselbe Endung!',
          sub: 'Klicke durch die 4 Dialoge und beobachte, wie die Endung von „welch-“ und „dies-“ exakt dem Artikel des Nomens entspricht.',
          pickRows: [
            { label: 'Nominativ maskulin (der)', p1: 'Welcher Rock', p2: 'gefällt', mid: 'dir besser?', focus: 'Dieser (Rock) hier!', end: '—', note: 'der Rock (Nom. mask.) → Endung „-er“: WelchER Rock? — DiesER!', speak: 'Welcher Rock gefällt dir besser? Dieser Rock hier!' },
            { label: 'Nominativ feminin (die)', p1: 'Welche Jacke', p2: 'ist', mid: 'wärmer?', focus: 'Diese (Jacke) da!', end: '—', note: 'die Jacke (Nom. fem.) → Endung „-e“: WelchE Jacke? — DiesE!', speak: 'Welche Jacke ist wärmer? Diese Jacke da!' },
            { label: 'Akkusativ maskulin (den)', p1: 'Welchen Kuchen', p2: 'nimmst', mid: 'du heute?', focus: 'Diesen (Kuchen) dort!', end: '—', note: 'den Kuchen (Akk. mask.) → Endung „-en“: WelchEN Kuchen? — DiesEN!', speak: 'Welchen Kuchen nimmst du heute? Diesen Kuchen dort!' },
            { label: 'Dativ maskulin (dem)', p1: 'Mit welchem Bus', p2: 'fährst', mid: 'du zur Arbeit?', focus: 'Mit diesem (Bus)!', end: '—', note: 'mit dem Bus (Dat. mask.) → Endung „-em“: Mit welchEM Bus? — Mit diesEM!', speak: 'Mit welchem Bus fährst du zur Arbeit? Mit diesem Bus!' }
          ]
        },
        {
          title: 'Endungstabelle: 100 % identisch mit dem bestimmten Artikel!',
          sub: 'Vergleiche den letzten Buchstaben von „der / die / das / den / dem“ direkt mit „welch- / dies-“:',
          tableHead: ['Kasus', 'maskulin', 'neutral', 'feminin', 'Plural'],
          tableRows: [
            ['<strong>Nominativ</strong>', 'de<strong>r</strong> → welch<strong>er</strong> / dies<strong>er</strong>', 'da<strong>s</strong> → welch<strong>es</strong> / dies<strong>es</strong>', 'di<strong>e</strong> → welch<strong>e</strong> / dies<strong>e</strong>', 'di<strong>e</strong> → welch<strong>e</strong> / dies<strong>e</strong>'],
            ['<strong>Akkusativ</strong>', '<span class="gvs-subj-inline">den → welchen / diesen</span>', 'da<strong>s</strong> → welch<strong>es</strong> / dies<strong>es</strong>', 'di<strong>e</strong> → welch<strong>e</strong> / dies<strong>e</strong>', 'di<strong>e</strong> → welch<strong>e</strong> / dies<strong>e</strong>'],
            ['<strong>Dativ</strong>', '<span class="gvs-subj-inline">dem → welchem / diesem</span>', '<span class="gvs-subj-inline">dem → welchem / diesem</span>', '<span class="gvs-subj-inline">der → welcher / dieser</span>', '<span class="gvs-subj-inline">den → welchen / diesen</span>']
          ],
          rules: [
            { title: 'Kein neues System lernen!', text: 'Wenn du <strong>der / das / die / den / dem</strong> kennst, hängst du einfach denselben Endlaut an <strong>welch-</strong> und <strong>dies-</strong> (nur „das“ → „-es“)!' },
            { title: 'Als Pronomen (ohne Nomen)', text: 'Man kann das Nomen weglassen, wenn es klar ist: <em>Welchen Mantel kaufst du? — Ich kaufe <strong>diesen</strong>!</em>' }
          ]
        },
        {
          title: 'Alle Artikelwörter mit „der/die/das“-Endungen im Vergleich',
          sub: 'Auch „jeder“, „mancher“ und „aller“ funktionieren nach exakt demselben Endungs-Muster:',
          tableHead: ['Artikelwort', 'Funktion', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>welcher / welche / welches</strong>', 'Auswahl-Frage (Welches genau?)', '<strong>Welches</strong> Buch liest du gerade?', 'Welches Buch liest du gerade?'],
            ['<strong>dieser / diese / dieses</strong>', 'Hinweis auf etwas Nahes (genau das hier)', '<strong>Dieses</strong> Buch ist sehr spannend!', 'Dieses Buch ist sehr spannend!'],
            ['<strong>jeder / jede / jedes</strong>', 'alle einzeln (nur Singular!)', '<strong>Jeden</strong> Morgen trinke ich Kaffee.', 'Jeden Morgen trinke ich Kaffee.'],
            ['<strong>alle</strong>', 'Gesamtheit (Plural)', '<strong>Alle</strong> Studenten haben bestanden.', 'Alle Studenten haben bestanden.']
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei welche- & diese-',
      traps: [
        { bad: 'Welcher Kuchen möchtest du? — Dieser!', good: 'Welchen Kuchen möchtest du? — Diesen!', why: '„möchten“ verlangt Akkusativ → maskulin: welchen Kuchen / diesen!' },
        { bad: 'In welche Stadt wohnst du?', good: 'In welcher Stadt wohnst du?', why: '„wohnen“ = Wo? → Dativ feminin (die Stadt → in welcher Stadt)!' },
        { bad: 'Welches Kinder spielen dort?', good: 'Welche Kinder spielen dort?', why: 'Plural Nominativ/Akkusativ hat immer die Endung „-e“ (welche / diese Kinder)!' }
      ]
    },

    'a1-zeitangaben': {
      customType: 'board',
      kicker: 'Visuelles System · Zeitangaben: um · am · im & Uhrzeit (A1)',
      tabs: [
        'um · am · im (3-Stufen-System)',
        'Dauer & Zeitpunkte (von·bis · seit · vor · in)',
        'Offizielle vs. Alltags-Uhrzeit'
      ],
      steps: [
        {
          title: 'Die 3 Kernpräpositionen: um · am · im (von klein nach groß!)',
          sub: 'Sortiert nach der Größe der Zeiteinheit: Uhrzeit (um) → Tag & Datum (am) → Monat & Jahreszeit (im).',
          tableHead: ['Präposition', 'Zeiteinheit', 'Beispiele', 'Audio'],
          tableRows: [
            ['<span class="gvs-subj-inline">um</span>', '<strong>Uhrzeit</strong> (genauer Zeitpunkt)', 'um 8 Uhr · um halb neun · um Viertel vor zehn', 'Der Kurs beginnt um acht Uhr dreißig.'],
            ['<span class="gvs-subj-inline">am</span> (= an dem)', '<strong>Tag · Tageszeit · Datum · Wochenende</strong>', 'am Montag · am Morgen · am 15. Mai · am Wochenende', 'Am Montag und am Wochenende habe ich Zeit.'],
            ['<span class="gvs-subj-inline">im</span> (= in dem)', '<strong>Monat · Jahreszeit</strong>', 'im Januar · im Frühling · im Sommer · im Winter', 'Im Juli und im Sommer fahren wir ans Meer.'],
            ['<strong>Ausnahme!</strong>', '<strong>Nacht</strong> + <strong>Jahreszahl ohne Präposition</strong>', '<strong>in der Nacht</strong> · Ich bin <strong>2001</strong> geboren (ohne „in“!).', 'In der Nacht ist es ruhig. Ich bin zweitausendeins geboren.']
          ],
          rules: [
            { title: 'Die wichtigste Ausnahme: in der Nacht', text: 'Alle Tageszeiten stehen mit <strong>am</strong> (am Morgen, am Mittag, am Abend) — NUR die Nacht heißt <strong>in der Nacht</strong>!' },
            { title: 'Jahreszahlen im Deutschen', text: 'Im Deutschen sagt man <strong>1998 / 2026</strong> (ohne „in“!) oder formell <strong>im Jahr 2026</strong> — niemals „in 2026“!' }
          ]
        },
        {
          title: 'Zeitdauer & Zeitpunkte: von … bis · ab · seit · vor · in',
          sub: 'Vergleiche die 5 wichtigsten Zeitpräpositionen im Alltag direkt untereinander:',
          tableHead: ['Präposition', 'Bedeutung + Kasus', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>von … bis</strong>', 'Startpunkt und Endpunkt', 'Das Geschäft ist <strong>von</strong> 9 <strong>bis</strong> 18 Uhr geöffnet.', 'Das Geschäft ist von neun bis achtzehn Uhr geöffnet.'],
            ['<strong>ab</strong>', 'Startpunkt (offenes Ende)', '<strong>Ab</strong> Montag arbeite ich im neuen Büro.', 'Ab Montag arbeite ich im neuen Büro.'],
            ['<strong>seit</strong> + Dat.', 'Dauer bis JETZT (Präsens!)', 'Ich wohne <strong>seit</strong> zwei Jahren in Hamburg.', 'Ich wohne seit zwei Jahren in Hamburg.'],
            ['<strong>vor</strong> + Dat.', 'Vergangenheit (wie lange her?)', '<strong>Vor</strong> einer Woche habe ich die Prüfung gemacht.', 'Vor einer Woche habe ich die Prüfung gemacht.'],
            ['<strong>in</strong> + Dat.', 'Zukunft (wann in der Zukunft?)', '<strong>In</strong> zehn Minuten fährt unser Zug ab.', 'In zehn Minuten fährt unser Zug ab.']
          ],
          rules: [
            { title: 'Gegenpaar: vor vs. in', text: '<strong>vor + Dat.</strong> zeigt zurück in die Vergangenheit (<em>vor zwei Tagen</em>). <strong>in + Dat.</strong> zeigt nach vorn in die Zukunft (<em>in zwei Tagen</em>).' },
            { title: 'Wann im Satz?', text: 'Zeitangaben stehen oft auf <strong>Position 1</strong> (<em>Am Samstag fahren wir weg</em>) oder im Mittelfeld vor Ort (<em>Wir fahren am Samstag nach Wien</em>).' }
          ]
        },
        {
          title: 'Uhrzeit im Vergleich: Alltag (inoffiziell) vs. Amt/Bahnhof (offiziell)',
          sub: 'Achte bei „halb“ auf den klassischen Unterschied: „halb drei“ bedeutet 2:30 (eine halbe Stunde VOR drei) — nutze auch die interaktive Uhr direkt darunter!',
          tableHead: ['Digital', 'Alltag (gesprochen · 12-Std.)', 'Offiziell (Bahnhof / TV · 24-Std.)', 'Audio'],
          tableRows: [
            ['<strong>14:00</strong>', 'zwei Uhr', 'vierzehn Uhr', 'Es ist zwei Uhr. Offiziell: vierzehn Uhr.'],
            ['<strong>14:15</strong>', 'Viertel <strong>nach</strong> zwei', 'vierzehn Uhr fünfzehn', 'Es ist Viertel nach zwei.'],
            ['<strong>14:30</strong>', '<span class="gvs-subj-inline">halb drei!</span> (30 Min. vor 3)', 'vierzehn Uhr dreißig', 'Es ist halb drei.'],
            ['<strong>14:45</strong>', 'Viertel <strong>vor</strong> drei', 'vierzehn Uhr fünfundvierzig', 'Es ist Viertel vor drei.'],
            ['<strong>14:55</strong>', 'fünf <strong>vor</strong> drei', 'vierzehn Uhr fünfundfünfzig', 'Es ist fünf vor drei.']
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Zeitangaben',
      traps: [
        { bad: 'Am Nacht schlafe ich tief.', good: 'In der Nacht schlafe ich tief.', why: 'Morgen/Mittag/Abend = am — aber die Nacht steht IMMER mit „in der Nacht“!' },
        { bad: 'In 2024 bin ich nach Deutschland gekommen.', good: '2024 (oder: Im Jahr 2024) bin ich nach Deutschland gekommen.', why: 'Vor reinen Jahreszahlen steht im Deutschen KEIN „in“!' },
        { bad: 'Es ist halb zwei (für 14:30).', good: 'Es ist halb drei (für 14:30).', why: '„halb drei“ bedeutet: die Hälfte auf dem Weg zu 3 Uhr = 2:30 / 14:30!' }
      ]
    },

    'a1-zahlen': {
      customType: 'board',
      kicker: 'Visuelles System · Kardinal- & Ordinalzahlen (A1)',
      tabs: [
        'Kardinalzahlen (Einer VOR Zehner!)',
        'Ordinalzahlen (1. · 2. · 3. · 20.)',
        'Datum, Stockwerk & Jahreszahlen'
      ],
      steps: [
        {
          title: 'Ab 21 gilt im Deutschen: Einer + „und“ + Zehner!',
          sub: 'Lies zweistellige Zahlen ab 21 immer von rechts nach links (24 = vier-und-zwanzig)!',
          svg:
            '<svg class="gvs-move-svg" viewBox="0 0 800 68" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
              '<defs><marker id="gvsZahlArr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#23498a"/></marker></defs>' +
              '<rect x="64" y="14" width="150" height="38" rx="12" fill="#edf4ff" stroke="#93b8ea" stroke-width="1.5"/>' +
              '<text x="139" y="39" text-anchor="middle" fill="#142b50" font-size="22" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2 · 4</text>' +
              '<path d="M 222 33 L 288 33" stroke="#23498a" stroke-width="3" marker-end="url(#gvsZahlArr)"/>' +
              '<rect x="298" y="14" width="145" height="38" rx="12" fill="#23498a"/>' +
              '<text x="370" y="30" text-anchor="middle" fill="#dceaff" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">1. EINER (RECHTS)</text>' +
              '<text x="370" y="45" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">vier (4)</text>' +
              '<text x="466" y="39" text-anchor="middle" fill="#23498a" font-size="14" font-weight="800">+ und +</text>' +
              '<rect x="492" y="14" width="244" height="38" rx="12" fill="#dceaff" stroke="#23498a" stroke-width="1.6"/>' +
              '<text x="614" y="30" text-anchor="middle" fill="#2956a3" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2. ZEHNER (LINKS) → ZUSAMMEN</text>' +
              '<text x="614" y="45" text-anchor="middle" fill="#142b50" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">zwanzig (20) = vierundzwanzig</text>' +
            '</svg>',
          tableHead: ['Bereich', 'Regel / Besonderheit', 'Beispiele', 'Audio'],
          tableRows: [
            ['<strong>0–12</strong>', 'Grundzahlen (auswendig)', 'null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf', 'eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf.'],
            ['<strong>13–19</strong>', 'Einer + <strong>-zehn</strong> (Achtung: 16, 17!)', 'dreizehn, vierzehn, fünfzehn, <strong>sechzehn</strong> (ohne s), <strong>siebzehn</strong> (ohne en)', 'sechzehn, siebzehn, achtzehn, neunzehn.'],
            ['<strong>20–90</strong>', 'Zehner auf <strong>-zig</strong> (30: -ßig!)', 'zwanzig, <strong>dreißig</strong>, vierzig, fünfzig, <strong>sechzig</strong>, <strong>siebzig</strong>, achtzig, neunzig', 'zwanzig, dreißig, sechzig, siebzig.'],
            ['<strong>21–99</strong>', '<strong>Einer + und + Zehner</strong> (ein-, nicht eins-!)', '21 = <strong>ein</strong>undzwanzig · 38 = achtunddreißig · 94 = vierundneunzig', 'einundzwanzig, achtunddreißig, vierundneunzig.'],
            ['<strong>Preise</strong>', 'Euro zwischen Zahl und Cent', '2,50 € = <strong>zwei Euro fünfzig</strong> · 19,99 € = neunzehn Euro neunundneunzig', 'Fünf Äpfel kosten zwei Euro fünfzig.']
          ]
        },
        {
          title: 'Ordinalzahlen (mit Punkt: 1. · 2. · 3.) & die 4 Ausnahmen',
          sub: 'Bis 19 hängt man „-te“ an, ab 20 „-ste“. Merke die 4 Sonderformen (1., 3., 7., 8.)!',
          tableHead: ['Zahl', 'Kardinalzahl', 'Ordinalzahl (Nom.)', 'Nach „am / im“ (Dativ + -n!)', 'Audio'],
          tableRows: [
            ['<strong>1.</strong>', 'eins', '<span class="gvs-subj-inline">der erste</span> (Ausnahme!)', 'am / im <strong>ersten</strong>', 'der erste, am ersten'],
            ['<strong>2.</strong>', 'zwei', 'der zweite', 'am / im <strong>zweiten</strong>', 'der zweite, am zweiten'],
            ['<strong>3.</strong>', 'drei', '<span class="gvs-subj-inline">der dritte</span> (Ausnahme!)', 'am / im <strong>dritten</strong>', 'der dritte, am dritten'],
            ['<strong>7.</strong>', 'sieben', '<span class="gvs-subj-inline">der siebte</span> (ohne -en)', 'am / im <strong>siebten</strong>', 'der siebte, am siebten'],
            ['<strong>8.</strong>', 'acht', '<span class="gvs-subj-inline">der achte</span> (nur 1× t!)', 'am / im <strong>achten</strong>', 'der achte, am achten'],
            ['<strong>20. / 31.</strong>', 'zwanzig / 31', 'der zwanzig<strong>ste</strong> / einunddreißig<strong>ste</strong>', 'am zwanzig<strong>sten</strong> / einunddreißig<strong>sten</strong>', 'der zwanzigste, am einunddreißigsten']
          ],
          rules: [
            { title: 'Die klare Grenze: 19 vs. 20', text: '1. bis 19. → <strong>+ -te</strong> (der vierte, der neunzehnte). Ab 20. → <strong>+ -ste</strong> (der zwanzigste, der dreißigste).' },
            { title: 'Nach „am / im“ immer „-n“!', text: '„am“ (= an dem) und „im“ (= in dem) stehen im Dativ → die Ordinalzahl endet IMMER auf <strong>-ten / -sten</strong>!' }
          ]
        },
        {
          title: 'Datum, Stockwerk & Jahreszahlen im Alltag',
          sub: 'Vergleiche „Heute ist …“ (Nominativ) mit „Am …“ (Dativ) sowie Jahreszahlen vor und ab 2000:',
          tableHead: ['Situation', 'Struktur', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>Datum (Nominativ)</strong>', 'Heute ist <strong>der</strong> + Ordinalzahl (<strong>-e</strong>)', 'Heute ist <strong>der dritte</strong> Mai / <strong>der zwanzigste</strong> Juli.', 'Heute ist der dritte Mai.'],
            ['<strong>Datum (Dativ)</strong>', '<strong>Am</strong> + Ordinalzahl (<strong>-en</strong>)', '<strong>Am dritten</strong> Mai habe ich Geburtstag.', 'Am dritten Mai habe ich Geburtstag.'],
            ['<strong>Stockwerk</strong>', '<strong>im</strong> + Ordinalzahl (<strong>-en</strong>) + Stock', 'Wir wohnen <strong>im zweiten</strong> Stock (EG = Erdgeschoss).', 'Wir wohnen im zweiten Stock.'],
            ['<strong>Jahreszahl bis 1999</strong>', 'in Hundertern sprechen!', '1998 = <strong>neunzehnhundert</strong>achtundneunzig', 'neunzehnhundertachtundneunzig'],
            ['<strong>Jahreszahl ab 2000</strong>', 'normal mit „zweitausend“', '2026 = <strong>zweitausend</strong>sechsundzwanzig', 'zweitausendsechsundzwanzig']
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Zahlen & Daten',
      traps: [
        { bad: 'Heute ist der drei Mai. / Am drei Mai.', good: 'Heute ist der dritte Mai. / Am dritten Mai.', why: 'Bei Daten benutzt man IMMER Ordinalzahlen (der dritte / am dritten)!' },
        { bad: 'zwanzigundvier (24)', good: 'vierundzwanzig (24)', why: 'Im Deutschen stehen ab 21 die Einer VOR den Zehnern (4 + und + 20)!' },
        { bad: 'der einste · der dreite · der achtte', good: 'der erste · der dritte · der achte', why: 'Merke die 4 unregelmäßigen Ordinalzahlen: erste (1.), dritte (3.), siebte (7.), achte (8.)!' }
      ]
    },

    'a1-kasus-training': {
      customType: 'board',
      kicker: 'Visuelles System · Nominativ · Akkusativ · Dativ (A1–A2)',
      tabs: [
        'Das Kasus-Dreieck (Wer · Wem · Was)',
        'Alle Artikel (Nom. · Akk. · Dat.)',
        'Wortstellung (Dativ ↔ Akkusativ)'
      ],
      steps: [
        {
          title: 'Das Kasus-Dreieck: Wer handelt? Wem? Wen/Was?',
          sub: 'Klicke durch die 4 Satzmuster und sieh sofort, wie Subjekt (Nom.), Empfänger (Dat.) und Sache (Akk.) zusammenwirken.',
          pickRows: [
            { label: 'Nom. + Dat. + Akk.', p1: 'Der Vater (Nom.)', p2: 'schenkt', mid: 'dem Sohn (Dat.)', focus: 'einen Ball (Akk.).', end: '—', note: 'Wer schenkt? → Der Vater (Nom.). Wem? → dem Sohn (Dat., Person). Was? → einen Ball (Akk., Sache).', speak: 'Der Vater schenkt dem Sohn einen Ball.' },
            { label: 'Im Restaurant (Dat. + Akk.)', p1: 'Der Kellner (Nom.)', p2: 'bringt', mid: 'der Frau (Dat.)', focus: 'eine Suppe (Akk.).', end: '—', note: 'Typisch bei Geben-Verben (bringen, geben, zeigen, erklären): Person im Dativ, Sache im Akkusativ!', speak: 'Der Kellner bringt der Frau eine Suppe.' },
            { label: 'Reines Dativ-Verb', p1: 'Lina (Nom.)', p2: 'hilft', mid: 'ihrem Bruder (Dat.)', focus: 'bei den Hausaufgaben.', end: '—', note: 'Nach reinen Dativ-Verben (helfen, danken, gehören, passen, schmecken) steht die Person direkt im Dativ — ohne Akkusativ!', speak: 'Lina hilft ihrem Bruder bei den Hausaufgaben.' },
            { label: 'Dativ Plural (+ -n!)', p1: 'Wir (Nom.)', p2: 'danken', mid: 'den Freunden (Dat. Pl.)', focus: 'für die Hilfe.', end: '—', note: 'Achtung im Dativ Plural: Artikel „den“ UND das Nomen bekommt am Ende ein „-n“ (die Freunde → den Freunden)!', speak: 'Wir danken den Freunden für die Hilfe.' }
          ]
        },
        {
          title: 'Alle Artikel im 3-Kasus-Vergleich (Nom. · Akk. · Dat.)',
          sub: 'Merke dir die beiden Schlüssel: Im Akkusativ ändert sich NUR maskulin (-n). Im Dativ gilt die Formel „m – m – r – n“!',
          tableHead: ['Kasus', 'maskulin', 'neutral', 'feminin', 'Plural'],
          tableRows: [
            ['<strong>Nominativ</strong> (Wer?)', 'der / ein', 'das / ein', 'die / eine', 'die / ∅'],
            ['<strong>Akkusativ</strong> (Wen/Was?)', '<span class="gvs-subj-inline">den / einen</span>', 'das / ein', 'die / eine', 'die / ∅'],
            ['<strong>Dativ</strong> (Wem?)', '<span class="gvs-subj-inline">dem / einem</span>', '<span class="gvs-subj-inline">dem / einem</span>', '<span class="gvs-subj-inline">der / einer</span>', '<span class="gvs-subj-inline">den (+ -n)</span>']
          ],
          rules: [
            { title: 'Dativ-Eselsbrücke: m – m – r – n', text: 'maskulin <strong>dem</strong> (-m), neutral <strong>dem</strong> (-m), feminin <strong>der</strong> (-r), Plural <strong>den + -n</strong> am Nomen (den Kindern, den Autos).' },
            { title: 'Person vs. Sache', text: 'Bei Verben mit 2 Objekten ist der <strong>Empfänger (Person)</strong> fast immer <strong>Dativ</strong>, und die <strong>Sache</strong> fast immer <strong>Akkusativ</strong>.' }
          ]
        },
        {
          title: 'Wortstellung: Wann steht Dativ vor Akkusativ?',
          sub: 'Vergleiche Nomen und Pronomen direkt untereinander — sobald der Akkusativ ein Pronomen ist („es / ihn / sie“), springt er nach vorn!',
          tableHead: ['Kombination', 'Reihenfolge', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>2 Nomen</strong>', '<span class="gvm-use-badge">Dativ vor Akkusativ</span>', 'Ich gebe <strong>dem Freund</strong> (Dat.) <strong>das Buch</strong> (Akk.).', 'Ich gebe dem Freund das Buch.'],
            ['<strong>1 Pronomen (Dat.) + 1 Nomen</strong>', '<span class="gvm-use-badge">Dativ vor Akkusativ</span>', 'Ich gebe <strong>ihm</strong> (Dat.) <strong>das Buch</strong> (Akk.).', 'Ich gebe ihm das Buch.'],
            ['<strong>1 Pronomen (Akk.) + 1 Nomen</strong>', '<span class="gvs-subj-inline">Akkusativ vor Dativ!</span>', 'Ich gebe <strong>es</strong> (Akk.) <strong>dem Freund</strong> (Dat.).', 'Ich gebe es dem Freund.'],
            ['<strong>2 Pronomen</strong>', '<span class="gvs-subj-inline">Akkusativ vor Dativ!</span>', 'Ich gebe <strong>es</strong> (Akk.) <strong>ihm</strong> (Dat.).', 'Ich gebe es ihm.']
          ],
          rules: [
            { title: 'Kurzregel', text: '<strong>2 Nomen → Dativ zuerst.</strong> <strong>2 Pronomen → Akkusativ zuerst.</strong> Ein Pronomen steht immer VOR einem Nomen!' },
            { title: 'Typisches Beispiel im Alltag', text: '<em>Gibst du mir das Salz? — Ja, ich gebe <strong>es dir</strong> sofort!</em> (Akkusativ „es“ vor Dativ „dir“!)' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler beim Kasus-Training',
      traps: [
        { bad: 'Ich helfe meinen Bruder.', good: 'Ich helfe meinem Bruder.', why: '„helfen“ ist ein reines Dativ-Verb (maskulin: mein → meinem)!' },
        { bad: 'Er schenkt die Frau Blumen.', good: 'Er schenkt der Frau Blumen.', why: 'Empfänger = Dativ (feminin: die Frau → der Frau)!' },
        { bad: 'Ich gebe ihm es morgen.', good: 'Ich gebe es ihm morgen.', why: 'Bei zwei Pronomen steht IMMER der Akkusativ („es“) vor dem Dativ („ihm“)!' }
      ]
    },

    'a1-personalpronomen': {
      customType: 'board',
      kicker: 'Visuelles System · Personalpronomen (Nom. · Akk. · Dat.)',
      tabs: [
        'Vollständige 3-Kasus-Tabelle',
        'Im Satz (Wer · Wen · Wem)',
        'Dinge ersetzen (er · sie · es)'
      ],
      steps: [
        {
          title: 'Alle 9 Personalpronomen in Nominativ, Akkusativ & Dativ',
          sub: 'Vergleiche alle Formen direkt nebeneinander und höre jedes Beispiel an. Achte besonders auf „ich / du / er / sie / Sie“!',
          tableHead: ['Nominativ', 'Akkusativ', 'Dativ', 'Beispiel (Nom. · Akk. · Dat.)', 'Audio'],
          tableRows: [
            ['<strong>ich</strong>', '<span class="gvs-subj-inline">mich</span>', '<span class="gvs-subj-inline">mir</span>', 'Ich lerne. · Er sieht mich. · Er hilft mir.', 'Ich lerne. Er sieht mich. Er hilft mir.'],
            ['<strong>du</strong>', '<span class="gvs-subj-inline">dich</span>', '<span class="gvs-subj-inline">dir</span>', 'Du kommst. · Ich rufe dich an. · Ich danke dir.', 'Du kommst. Ich rufe dich an. Ich danke dir.'],
            ['<strong>er</strong> (der)', '<span class="gvs-subj-inline">ihn</span>', '<span class="gvs-subj-inline">ihm</span>', 'Er wohnt hier. · Ich kenne ihn. · Das gehört ihm.', 'Er wohnt hier. Ich kenne ihn. Das gehört ihm.'],
            ['<strong>sie</strong> (die)', 'sie', '<span class="gvs-subj-inline">ihr</span>', 'Sie arbeitet. · Wir besuchen sie. · Ich antworte ihr.', 'Sie arbeitet. Wir besuchen sie. Ich antworte ihr.'],
            ['<strong>es</strong> (das)', 'es', '<span class="gvs-subj-inline">ihm</span>', 'Es ist neu. · Ich kaufe es. · Es geht ihm gut.', 'Es ist neu. Ich kaufe es. Es geht ihm gut.'],
            ['<strong>wir</strong>', 'uns', 'uns', 'Wir spielen. · Sie laden uns ein. · Das schmeckt uns.', 'Wir spielen. Sie laden uns ein. Das schmeckt uns.'],
            ['<strong>ihr</strong>', 'euch', 'euch', 'Ihr lernt. · Ich höre euch. · Ich gratuliere euch.', 'Ihr lernt. Ich höre euch. Ich gratuliere euch.'],
            ['<strong>sie</strong> (Pl.)', 'sie', '<span class="gvs-subj-inline">ihnen</span>', 'Sie kommen. · Ich treffe sie. · Ich helfe ihnen.', 'Sie kommen. Ich treffe sie. Ich helfe ihnen.'],
            ['<strong>Sie</strong> (höfl.)', 'Sie', '<span class="gvs-subj-inline">Ihnen</span>', 'Sie fragen. · Ich verstehe Sie. · Ich danke Ihnen.', 'Sie fragen. Ich verstehe Sie. Ich danke Ihnen.']
          ],
          rules: [
            { title: 'Leicht zu merken: wir & ihr', text: 'Bei <strong>wir (uns)</strong> und <strong>ihr (euch)</strong> sind Akkusativ und Dativ zu 100 % gleich!' },
            { title: 'Achtung bei 3× „sie / Sie“', text: 'Dativ unterscheidet sie eindeutig: <strong>sie (Sg.) → ihr</strong> · <strong>sie (Pl.) → ihnen</strong> · <strong>Sie (höflich) → Ihnen</strong> (groß!).' }
          ]
        },
        {
          title: 'Personalpronomen im Satz (Subjekt · Objekt · Präposition)',
          sub: 'Klicke auf einen Satz und sieh, welches Verb oder welche Präposition den Kasus des Pronomens bestimmt.',
          pickRows: [
            { label: 'Verb + Akkusativ', p1: 'Ich', p2: 'besuche', mid: 'am Samstag', focus: 'dich (Akk.).', end: '—', note: '„besuchen“ verlangt Akkusativ → du wird zu „dich“!', speak: 'Ich besuche am Samstag dich.' },
            { label: 'Verb + Dativ', p1: 'Du', p2: 'hilfst', mid: 'immer gern', focus: 'mir (Dat.).', end: '—', note: '„helfen“ verlangt Dativ → ich wird zu „mir“!', speak: 'Du hilfst mir immer gern.' },
            { label: 'Präposition + Akk.', p1: 'Das Geschenk', p2: 'ist', mid: 'für', focus: 'ihn (Akk.).', end: '—', note: 'Nach „für / ohne / durch / gegen / um“ steht IMMER Akkusativ → er wird zu „ihn“.', speak: 'Das Geschenk ist für ihn.' },
            { label: 'Präposition + Dat.', p1: 'Wir', p2: 'fahren', mid: 'mit', focus: 'ihr (Dat.) nach Köln.', end: '—', note: 'Nach „mit / zu / bei / von / aus / nach“ steht IMMER Dativ → sie (Sg.) wird zu „ihr“.', speak: 'Wir fahren mit ihr nach Köln.' }
          ]
        },
        {
          title: 'Dinge ersetzen: Artikel bestimmt das Pronomen!',
          sub: 'Im Deutschen ersetzt man nicht nur Personen, sondern auch Sachen nach ihrem grammatischen Artikel (der → er, die → sie, das → es).',
          tableHead: ['Nomen (Artikel)', 'Nominativ', 'Akkusativ', 'Dativ', 'Audio'],
          tableRows: [
            ['<strong>der</strong> Kaffee (m)', '<strong>Er</strong> ist heiß.', 'Ich trinke <strong>ihn</strong>.', 'Mit <strong>ihm</strong> bleibe ich wach.', 'Der Kaffee ist heiß. Ich trinke ihn.'],
            ['<strong>die</strong> Tasche (f)', '<strong>Sie</strong> ist neu.', 'Ich kaufe <strong>sie</strong>.', 'In <strong>ihr</strong> liegt mein Pass.', 'Die Tasche ist neu. Ich kaufe sie.'],
            ['<strong>das</strong> Buch (n)', '<strong>Es</strong> ist gut.', 'Ich lese <strong>es</strong>.', 'Mit <strong>ihm</strong> lerne ich Deutsch.', 'Das Buch ist gut. Ich lese es.'],
            ['<strong>die</strong> Kinder (Pl.)', '<strong>Sie</strong> spielen.', 'Ich sehe <strong>sie</strong>.', 'Ich helfe <strong>ihnen</strong>.', 'Die Kinder spielen. Ich helfe ihnen.']
          ],
          rules: [
            { title: 'Typischer Fehler für Lernende', text: 'Sachen sind im Deutschen NICHT automatisch „es“! <em>Der Tisch → <strong>er / ihn</strong></em>, <em>die Lampe → <strong>sie</strong></em>!' },
            { title: 'Genau wie der bestimmte Artikel', text: 'Schau auf den letzten Buchstaben: de<strong>r</strong> → e<strong>r</strong> · de<strong>n</strong> → ih<strong>n</strong> · de<strong>m</strong> → ih<strong>m</strong> · di<strong>e</strong> → si<strong>e</strong> · da<strong>s</strong> → e<strong>s</strong>!' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Personalpronomen',
      traps: [
        { bad: 'Wie geht es dich?', good: 'Wie geht es dir?', why: '„gehen“ in „Wie geht es …?“ verlangt IMMER Dativ (mir, dir, ihm, ihr, Ihnen)!' },
        { bad: 'Wo ist der Schlüssel? — Es liegt hier.', good: 'Wo ist der Schlüssel? — Er liegt hier.', why: '„der Schlüssel“ ist maskulin → das Pronomen ist „er“ (nicht „es“)!' },
        { bad: 'Ich danke Sie für die Hilfe.', good: 'Ich danke Ihnen für die Hilfe.', why: '„danken“ verlangt Dativ → höfliches „Sie“ wird zu „Ihnen“!' }
      ]
    },

    'a1-possessiv': {
      customType: 'board',
      kicker: 'Visuelles System · Possessivartikel (2-Schritte-Regel)',
      tabs: [
        'Schritt 1: Besitzer → Stamm',
        'Falle: sein (er) vs. ihr (sie)',
        'Schritt 2: Endungen (Nom · Akk · Dat)'
      ],
      steps: [
        {
          title: 'Possessivartikel funktionieren immer in 2 Schritten',
          sub: 'Erst den BESITZER bestimmen (Stamm: mein-, dein-, sein-, ihr- …), dann die ENDUNG nach dem Nomen wählen.',
          svg:
            '<svg class="gvs-move-svg" viewBox="0 0 800 68" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
              '<defs><marker id="gvsPossArr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#23498a"/></marker></defs>' +
              '<rect x="40" y="14" width="295" height="38" rx="12" fill="#23498a"/>' +
              '<text x="187" y="30" text-anchor="middle" fill="#dceaff" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">SCHRITT 1 · BESITZER</text>' +
              '<text x="187" y="45" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">er → sein- · sie → ihr- · wir → unser-</text>' +
              '<path d="M 338 33 L 444 33" stroke="#23498a" stroke-width="3" marker-end="url(#gvsPossArr)"/>' +
              '<rect x="454" y="14" width="306" height="38" rx="12" fill="#edf4ff" stroke="#23498a" stroke-width="1.6"/>' +
              '<text x="607" y="30" text-anchor="middle" fill="#2956a3" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">SCHRITT 2 · NOMEN (GENUS + KASUS)</text>' +
              '<text x="607" y="45" text-anchor="middle" fill="#142b50" font-size="12" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Endung wie „ein-“: — / -e / -en / -em / -er</text>' +
            '</svg>',
          tableHead: ['Besitzer', 'Stamm', 'maskulin / neutral (Nom.)', 'feminin / Plural (Nom.)', 'Audio'],
          tableRows: [
            ['<strong>ich</strong>', 'mein-', 'mein Bruder · mein Haus', 'mein<strong>e</strong> Schwester · mein<strong>e</strong> Bücher', 'mein Bruder, meine Schwester'],
            ['<strong>du</strong>', 'dein-', 'dein Lehrer · dein Handy', 'dein<strong>e</strong> Mutter · dein<strong>e</strong> Freunde', 'dein Lehrer, deine Mutter'],
            ['<strong>er / es</strong>', '<span class="gvs-subj-inline">sein-</span>', 'sein Vater · sein Auto', 'sein<strong>e</strong> Frau · sein<strong>e</strong> Kinder', 'sein Vater, seine Frau'],
            ['<strong>sie</strong> (Sg.)', '<span class="gvs-subj-inline">ihr-</span>', 'ihr Mann · ihr Büro', 'ihr<strong>e</strong> Tasche · ihr<strong>e</strong> Eltern', 'ihr Mann, ihre Tasche'],
            ['<strong>wir</strong>', 'unser-', 'unser Kurs · unser Zimmer', 'unser<strong>e</strong> Lehrerin · unser<strong>e</strong> Bücher', 'unser Kurs, unsere Lehrerin'],
            ['<strong>ihr</strong>', '<span class="gvs-subj-inline">euer- / eur-</span>', 'euer Hund · euer Haus', 'eur<strong>e</strong> Katze · eur<strong>e</strong> Freunde', 'euer Hund, eure Katze'],
            ['<strong>sie</strong> (Pl.)', 'ihr-', 'ihr Garten · ihr Auto', 'ihr<strong>e</strong> Schule · ihr<strong>e</strong> Kinder', 'ihr Garten, ihre Schule'],
            ['<strong>Sie</strong> (höfl.)', 'Ihr- (groß!)', 'Ihr Pass · Ihr Ticket', 'Ihr<strong>e</strong> Adresse · Ihr<strong>e</strong> Papiere', 'Ihr Pass, Ihre Adresse']
          ]
        },
        {
          title: 'Die häufigste Falle: „sein-“ (Mann) vs. „ihr-“ (Frau)',
          sub: 'Der Stamm richtet sich NUR nach dem Besitzer — die Endung NUR nach dem Nomen danach! Vergleiche Lukas und Mia direkt:',
          pickRows: [
            { label: 'Lukas (er) + Schwester (die)', p1: 'Lukas', p2: 'besucht', mid: 'am Sonntag', focus: 'seine Schwester.', end: '—', note: 'Besitzer = Lukas (er → sein-). Nomen = die Schwester (fem. → -e). Ergebnis: seine Schwester!', speak: 'Lukas besucht am Sonntag seine Schwester.' },
            { label: 'Lukas (er) + Bruder (der)', p1: 'Lukas', p2: 'besucht', mid: 'am Sonntag', focus: 'seinen Bruder.', end: '—', note: 'Besitzer = Lukas (er → sein-). Nomen = der Bruder (mask. Akk. → -en). Ergebnis: seinen Bruder!', speak: 'Lukas besucht am Sonntag seinen Bruder.' },
            { label: 'Mia (sie) + Bruder (der)', p1: 'Mia', p2: 'besucht', mid: 'am Sonntag', focus: 'ihren Bruder.', end: '—', note: 'Besitzer = Mia (sie → ihr-). Nomen = der Bruder (mask. Akk. → -en). Ergebnis: ihren Bruder!', speak: 'Mia besucht am Sonntag ihren Bruder.' },
            { label: 'Mia (sie) + Schwester (die)', p1: 'Mia', p2: 'besucht', mid: 'am Sonntag', focus: 'ihre Schwester.', end: '—', note: 'Besitzer = Mia (sie → ihr-). Nomen = die Schwester (fem. → -e). Ergebnis: ihre Schwester!', speak: 'Mia besucht am Sonntag ihre Schwester.' }
          ]
        },
        {
          title: 'Alle Endungen im Kasus-Vergleich (Nom. · Akk. · Dat.)',
          sub: 'Die Endungen sind zu 100 % identisch mit „kein-“ (und im Singular mit „ein-“):',
          tableHead: ['Kasus', 'maskulin', 'neutral', 'feminin', 'Plural'],
          tableRows: [
            ['<strong>Nominativ</strong>', 'mein / euer', 'mein / euer', 'mein<strong>e</strong> / eur<strong>e</strong>', 'mein<strong>e</strong> / eur<strong>e</strong>'],
            ['<strong>Akkusativ</strong>', '<span class="gvs-subj-inline">meinen / euren</span>', 'mein / euer', 'mein<strong>e</strong> / eur<strong>e</strong>', 'mein<strong>e</strong> / eur<strong>e</strong>'],
            ['<strong>Dativ</strong>', '<span class="gvs-subj-inline">meinem / eurem</span>', '<span class="gvs-subj-inline">meinem / eurem</span>', '<span class="gvs-subj-inline">meiner / eurer</span>', '<span class="gvs-subj-inline">meinen / euren (+ -n)</span>']
          ],
          rules: [
            { title: 'Achtung bei „euer“!', text: 'Sobald „euer“ eine Endung bekommt, fällt das zweite „e“ weg: <em>euer Buch</em> → <strong>eure</strong> Tasche, <strong>euren</strong> Vater, <strong>eurem</strong> Kind!' },
            { title: 'Höfliches „Ihr“ immer groß', text: 'Im Brief und im Gespräch mit „Sie“ schreibt man <strong>Ihr / Ihre / Ihren / Ihrem / Ihrer</strong> immer mit großem I!' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Possessivartikeln',
      traps: [
        { bad: 'Mia liebt seinen Vater. (Vater = maskulin)', good: 'Mia liebt ihren Vater.', why: 'Besitzer ist Mia (sie → ihr-). Maskulin Akkusativ gibt nur die Endung „-en“ → ihren!' },
        { bad: 'Wo ist euere Lehrerin?', good: 'Wo ist eure Lehrerin?', why: 'Bei „euer“ + Endung fällt das „e“ vor dem „r“ weg: eure, euren, eurem, eurer!' },
        { bad: 'Ich fahre mit mein Auto.', good: 'Ich fahre mit meinem Auto.', why: 'Nach „mit“ steht immer Dativ (neutral: mein → meinem)!' }
      ]
    },

    'a2-reflexiv': {
      customType: 'board',
      kicker: 'Visuelles System · Reflexivpronomen (Akk. vs. Dat.)',
      tabs: [
        'Reflexiv vs. Nicht reflexiv',
        'Akkusativ vs. Dativ (nur ich & du!)',
        'Wann Dativ (mir / dir)?'
      ],
      steps: [
        {
          title: 'Was bedeutet „reflexiv“? Aktion zurück zu sich selbst!',
          sub: 'Vergleiche direkt untereinander: Handelt das Subjekt an einer anderen Sache/Person oder an sich selbst?',
          pickRows: [
            { label: 'Nicht reflexiv (anderes Objekt)', p1: 'Ich', p2: 'wasche', mid: 'am Samstag', focus: 'das Auto.', end: '—', note: 'Das Subjekt (ich) handelt an einem anderen Objekt (das Auto) → normales Akkusativobjekt.', speak: 'Ich wasche am Samstag das Auto.' },
            { label: 'Reflexiv (Akkusativ)', p1: 'Ich', p2: 'wasche', mid: 'jeden Morgen', focus: 'mich.', end: '—', note: 'Subjekt und Objekt sind dieselbe Person (ich → mich) → Reflexivpronomen im Akkusativ!', speak: 'Ich wasche mich jeden Morgen.' },
            { label: 'Reflexiv (Dativ + 2. Objekt)', p1: 'Ich', p2: 'wasche', mid: 'mir (Dat.)', focus: 'die Hände (Akk.).', end: '—', note: 'Es gibt ein 2. Objekt im Akkusativ („die Hände“) → das Reflexivpronomen weicht in den Dativ aus: mir!', speak: 'Ich wasche mir die Hände.' },
            { label: 'Echt reflexives Verb', p1: 'Wir', p2: 'freuen', mid: 'uns schon sehr', focus: 'auf den Urlaub.', end: '—', note: 'Echte reflexive Verben (sich freuen, sich beeilen, sich bedanken, sich erholen) stehen IMMER mit Reflexivpronomen!', speak: 'Wir freuen uns schon sehr auf den Urlaub.' }
          ]
        },
        {
          title: 'Akkusativ vs. Dativ: Nur „ich“ und „du“ unterscheiden sich!',
          sub: 'Merke dir diese Abkürzung: Bei 4 von 6 Personen sind Akkusativ und Dativ zu 100 % gleich — nur „mich → mir“ und „dich → dir“ wechseln!',
          tableHead: ['Person', 'Akkusativ (Standard)', 'Dativ (mit 2. Objekt)', 'Beispiel (Akk. / Dat.)', 'Audio'],
          tableRows: [
            ['<strong>ich</strong>', '<span class="gvs-subj-inline">mich</span>', '<span class="gvs-subj-inline">mir</span>', 'Ich beeile <strong>mich</strong>. · Ich putze <strong>mir</strong> die Zähne.', 'Ich beeile mich. Ich putze mir die Zähne.'],
            ['<strong>du</strong>', '<span class="gvs-subj-inline">dich</span>', '<span class="gvs-subj-inline">dir</span>', 'Du freust <strong>dich</strong>. · Du kaufst <strong>dir</strong> ein Buch.', 'Du freust dich. Du kaufst dir ein Buch.'],
            ['<strong>er / sie / es</strong>', '<strong>sich</strong>', '<strong>sich</strong> (gleich!)', 'Er wäscht <strong>sich</strong>. · Er wäscht <strong>sich</strong> die Hände.', 'Er wäscht sich. Er wäscht sich die Hände.'],
            ['<strong>wir</strong>', '<strong>uns</strong>', '<strong>uns</strong> (gleich!)', 'Wir setzen <strong>uns</strong>. · Wir bestellen <strong>uns</strong> Tee.', 'Wir setzen uns. Wir bestellen uns Tee.'],
            ['<strong>ihr</strong>', '<strong>euch</strong>', '<strong>euch</strong> (gleich!)', 'Ihr trefft <strong>euch</strong>. · Ihr zieht <strong>euch</strong> Jacken an.', 'Ihr trefft euch. Ihr zieht euch Jacken an.'],
            ['<strong>sie / Sie</strong>', '<strong>sich</strong>', '<strong>sich</strong> (gleich!)', 'Sie erholen <strong>sich</strong>. · Sie merken <strong>sich</strong> das Wort.', 'Sie erholen sich. Sie merken sich das Wort.']
          ],
          rules: [
            { title: 'Die 2-Wörter-Regel', text: 'Du musst dir für Dativ-Reflexivpronomen nur <strong>mir</strong> (statt mich) und <strong>dir</strong> (statt dich) merken — alle anderen Formen sind identisch!' },
            { title: '3. Person & Sie = immer „sich“', text: 'Egal ob maskulin, feminin, neutral, Plural oder höflich „Sie“: Das Reflexivpronomen ist immer <strong>sich</strong> (niemals „ihn / ihr“)!' }
          ]
        },
        {
          title: 'Wann Akkusativ, wann Dativ? Die 2-Objekte-Regel',
          sub: 'Zähle die Objekte im Satz: Gibt es neben dem Reflexivpronomen noch ein Akkusativobjekt (oft Körperteil oder Kleidung)?',
          tableHead: ['1 Objekt → Akkusativ (mich / dich)', '2 Objekte → Dativ (mir / dir) + Akkusativ', 'Audio'],
          tableRows: [
            ['Ich wasche <strong>mich</strong>.', 'Ich wasche <strong>mir</strong> <em>die Hände</em>.', 'Ich wasche mich. Ich wasche mir die Hände.'],
            ['Du kämmst <strong>dich</strong>.', 'Du kämmst <strong>dir</strong> <em>die Haare</em>.', 'Du kämmst dich. Du kämmst dir die Haare.'],
            ['Ich ziehe <strong>mich</strong> an.', 'Ich ziehe <strong>mir</strong> <em>eine Jacke</em> an.', 'Ich ziehe mich an. Ich ziehe mir eine Jacke an.'],
            ['Ich schminke <strong>mich</strong>.', 'Ich putze <strong>mir</strong> <em>die Zähne</em>.', 'Ich putze mir die Zähne.'],
            ['<em>Feste Dativ-Verben:</em>', 'Ich merke <strong>mir</strong> <em>die Nummer</em>. · Ich stelle <strong>mir</strong> <em>das</em> vor.', 'Ich merke mir die Nummer.']
          ],
          rules: [
            { title: 'Im Satzbau (Position von sich/mir)', text: 'Im Hauptsatz steht das Reflexivpronomen direkt hinter dem Verb (<em>Ich freue <strong>mich</strong></em>) — bei Inversion hinter dem Subjekt (<em>Heute freue ich <strong>mich</strong></em>).' },
            { title: 'Perfekt IMMER mit „haben“', text: 'Alle reflexiven Verben bilden das Perfekt mit <strong>haben</strong>: <em>Ich <strong>habe</strong> mich gefreut. Wir <strong>haben</strong> uns beeilt.</em>' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Reflexivpronomen',
      traps: [
        { bad: 'Ich putze mich die Zähne.', good: 'Ich putze mir die Zähne.', why: '„die Zähne“ ist schon Akkusativobjekt → Reflexivpronomen im Dativ: mir!' },
        { bad: 'Er freut ihn auf die Party.', good: 'Er freut sich auf die Party.', why: 'In der 3. Person (er/sie/es/sie/Sie) heißt das Reflexivpronomen IMMER „sich“!' },
        { bad: 'Ich bin mich sehr gefreut.', good: 'Ich habe mich sehr gefreut.', why: 'Reflexive Verben bilden das Perfekt IMMER mit „haben“, niemals mit „sein“!' }
      ]
    },

    'a2-praepositionen': {
      customType: 'board',
      kicker: 'Visuelles System · Präpositionen A1–A2 (Akk. & Dat.)',
      tabs: [
        'IMMER Akkusativ (FUDOGE)',
        'IMMER Dativ (7 Kernpräp.)',
        'Wohin? (nach · in · zu) & Woher?'
      ],
      steps: [
        {
          title: 'Präpositionen mit AKKUSATIV · Merkwort „FUDOGE“',
          sub: 'Nach diesen 5 Präpositionen steht immer der Akkusativ (maskulin: der → den, ein → einen). Hinweis: „entlang“ im Merkwort FUDOGE steht nachgestellt mit Akkusativ, vorangestellt oft mit Dativ/Genitiv!',
          tableHead: ['Präposition', 'Bedeutung', 'Beispielsatz (Akkusativ)', 'Audio'],
          tableRows: [
            ['<strong>für</strong>', 'Empfänger · Zweck · Zeitraum', 'Das Geschenk ist <strong>für meinen</strong> Bruder. Ich bleibe <strong>für einen</strong> Tag.', 'Das Geschenk ist für meinen Bruder.'],
            ['<strong>um</strong>', 'Uhrzeit · rund um einen Ort', 'Der Kurs beginnt <strong>um 9 Uhr</strong>. Wir gehen <strong>um den</strong> Park.', 'Der Kurs beginnt um neun Uhr. Wir gehen um den Park.'],
            ['<strong>durch</strong>', 'hindurch (Weg / Mittel)', 'Wir spazieren <strong>durch den</strong> Wald und <strong>durch die</strong> Stadt.', 'Wir spazieren durch den Wald.'],
            ['<strong>ohne</strong>', 'Gegenteil von „mit“ (oft ohne Artikel)', 'Ich trinke Kaffee <strong>ohne</strong> Zucker. Er geht <strong>ohne seinen</strong> Mantel raus.', 'Ich trinke Kaffee ohne Zucker.'],
            ['<strong>gegen</strong>', 'Kontra · Kontakt · ungefähre Zeit', 'Das Team spielt <strong>gegen den</strong> Meister. Ich komme <strong>gegen 18 Uhr</strong>.', 'Ich komme gegen achtzehn Uhr.']
          ],
          rules: [
            { title: 'Merkwort: F-U-D-O-G-E', text: '<strong>f</strong>ür · <strong>u</strong>m · <strong>d</strong>urch · <strong>o</strong>hne · <strong>g</strong>egen · (<strong>e</strong>ntlang) — dahinter steht IMMER Akkusativ!' },
            { title: 'Kurzform „ums“', text: '„um das“ wird im Alltag oft zu <strong>ums</strong> verkürzt (<em>ums Haus gehen</em>), „für das“ zu <strong>fürs</strong> (<em>fürs Lernen</em>).' }
          ]
        },
        {
          title: 'Präpositionen mit DATIV · Die 7 wichtigsten',
          sub: 'Nach diesen Präpositionen steht IMMER der Dativ (dem / dem / der / den + -n)!',
          tableHead: ['Präposition', 'Bedeutung / Kurzform', 'Beispielsatz (Dativ)', 'Audio'],
          tableRows: [
            ['<strong>mit</strong>', 'Begleitung · Verkehrsmittel', 'Ich fahre <strong>mit dem</strong> Bus und gehe <strong>mit meiner</strong> Freundin ins Café.', 'Ich fahre mit dem Bus.'],
            ['<strong>zu</strong>', 'Ziel (Person/Ort) · <em>zum / zur</em>', 'Er geht <strong>zum</strong> Arzt und fährt <strong>zur</strong> Arbeit.', 'Er geht zum Arzt und fährt zur Arbeit.'],
            ['<strong>bei</strong>', 'Wo? (Person/Firma) · <em>beim</em>', 'Sie wohnt <strong>bei ihren</strong> Eltern und arbeitet <strong>beim</strong> Bäcker.', 'Sie wohnt bei ihren Eltern.'],
            ['<strong>aus</strong>', 'Woher? (Land/Raum) · Material', 'Er kommt <strong>aus der</strong> Schweiz und geht <strong>aus dem</strong> Haus.', 'Er kommt aus der Schweiz.'],
            ['<strong>von</strong>', 'Woher? (Person/Ort) · <em>vom</em>', 'Ich komme gerade <strong>vom</strong> Bahnhof. Das Buch ist <strong>von meinem</strong> Lehrer.', 'Ich komme gerade vom Bahnhof.'],
            ['<strong>nach</strong>', 'Wohin? (Stadt/Land) · Zeit', 'Wir fliegen <strong>nach</strong> Wien. <strong>Nach dem</strong> Kurs essen wir zusammen.', 'Wir fliegen nach Wien. Nach dem Kurs essen wir zusammen.'],
            ['<strong>seit</strong>', 'Zeitdauer (bis heute!)', 'Ich lerne <strong>seit einem</strong> Jahr Deutsch.', 'Ich lerne seit einem Jahr Deutsch.']
          ],
          rules: [
            { title: 'Die 4 festen Kurzformen', text: 'bei dem → <strong>beim</strong> · von dem → <strong>vom</strong> · zu dem → <strong>zum</strong> · zu der → <strong>zur</strong>.' },
            { title: 'Achtung bei „seit“', text: '„seit“ beschreibt etwas, das in der Vergangenheit begann und <strong>jetzt noch andauert</strong> → Verb steht im <strong>Präsens</strong>!' }
          ]
        },
        {
          title: 'Wohin? (nach · in · zu) & Woher? (aus · von) im Vergleich',
          sub: 'Die wichtigste A1–A2-Entscheidung bei Orten und Reisen auf einen Blick:',
          tableHead: ['Frage', 'Präposition', 'Wann benutzen?', 'Beispiele', 'Audio'],
          tableRows: [
            ['<strong>Wohin?</strong>', '<span class="gvs-subj-inline">nach</span>', 'Städte, Länder OHNE Artikel + „Hause“', 'nach Berlin · nach Deutschland · <strong>nach Hause</strong>', 'Ich fahre nach Berlin und dann nach Hause.'],
            ['<strong>Wohin?</strong>', '<span class="gvs-subj-inline">in + Akk.</span>', 'Länder MIT Artikel · Räume / Gebäude', 'in die Schweiz · ins Kino · in den Park', 'Wir fliegen in die Schweiz und gehen ins Kino.'],
            ['<strong>Wohin?</strong>', '<span class="gvs-subj-inline">zu + Dat.</span>', 'Personen, Berufe, Aktivitäten, Einrichtungen', 'zum Arzt · zu Anna · zur Arbeit · zum Bahnhof', 'Ich gehe zum Arzt und danach zu Anna.'],
            ['<strong>Woher?</strong>', '<strong>aus + Dat.</strong>', 'Länder, Städte, geschlossene Räume', 'aus Vietnam · aus der Türkei · aus dem Büro', 'Sie kommt aus Vietnam und geht aus dem Büro.'],
            ['<strong>Woher?</strong>', '<strong>von + Dat.</strong>', 'Personen, Aktivitäten, offene Orte', 'vom Arzt · von Anna · von der Arbeit · vom Bahnhof', 'Er kommt gerade vom Arzt und von der Arbeit.']
          ],
          rules: [
            { title: 'zu Hause vs. nach Hause', text: 'Wo? → <strong>zu Hause</strong> (Ruhe). Wohin? → <strong>nach Hause</strong> (Bewegung). Woher? → <strong>von zu Hause</strong>.' },
            { title: 'Gegenpaar merken', text: 'Wohin? <strong>in / nach</strong> ↔ Woher? <strong>aus</strong>. Wohin? <strong>zu</strong> ↔ Woher? <strong>von</strong>!' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Präpositionen',
      traps: [
        { bad: 'Ich fahre mit den Zug nach die Schweiz.', good: 'Ich fahre mit dem Zug in die Schweiz.', why: '„mit“ verlangt Dativ (dem Zug); Länder mit Artikel („die Schweiz“) brauchen „in + Akk.“!' },
        { bad: 'Ich gehe nach dem Arzt.', good: 'Ich gehe zum Arzt.', why: 'Zu Personen und Berufen benutzt man IMMER „zu + Dativ“ (zu dem → zum)!' },
        { bad: 'Ich wohne seit zwei Jahre hier.', good: 'Ich wohne seit zwei Jahren hier.', why: '„seit“ verlangt Dativ → im Dativ Plural bekommt das Nomen ein „-n“ (zwei Jahren)!' }
      ]
    },

    'a2-verben-akk-dat': {
      customType: 'board',
      kicker: 'Visuelles System · Verben mit Dativ & Akkusativ (A2)',
      tabs: [
        'Reine Dativ-Verben',
        'Verben mit Dativ + Akkusativ',
        'Wortstellung (Dat. ↔ Akk.)'
      ],
      steps: [
        {
          title: 'Die wichtigsten reinen Dativ-Verben (OHNE Akkusativ)',
          sub: 'Diese Verben verlangen direkt den Dativ (Wem?) — lerne sie als feste Gruppe!',
          tableHead: ['Verb', 'Bedeutung / Gebrauch', 'Beispielsatz (Dativ)', 'Audio'],
          tableRows: [
            ['<strong>helfen</strong>', 'jemandem helfen', 'Kannst du <strong>mir</strong> bitte helfen? Ich helfe <strong>meiner</strong> Mutter.', 'Kannst du mir bitte helfen?'],
            ['<strong>danken</strong>', 'sich bedanken bei', 'Wir danken <strong>Ihnen</strong> herzlich für die Einladung!', 'Wir danken Ihnen herzlich für die Einladung.'],
            ['<strong>gehören</strong>', 'Besitz (Wem gehört das?)', 'Das Fahrrad gehört <strong>dem</strong> Nachbarn.', 'Das Fahrrad gehört dem Nachbarn.'],
            ['<strong>passen / stehen</strong>', 'Größe / Aussehen (Kleidung)', 'Die Jacke passt <strong>dir</strong> perfekt und steht <strong>dir</strong> gut!', 'Die Jacke passt dir perfekt und steht dir gut.'],
            ['<strong>schmecken / gefallen</strong>', 'Essen / Eindruck', 'Die Suppe schmeckt <strong>den</strong> Kindern. Das Bild gefällt <strong>mir</strong>.', 'Die Suppe schmeckt den Kindern. Das Bild gefällt mir.'],
            ['<strong>antworten / gratulieren</strong>', 'Reaktion / Glückwunsch', 'Sie antwortet <strong>dem</strong> Chef. Wir gratulieren <strong>euch</strong>!', 'Sie antwortet dem Chef. Wir gratulieren euch.']
          ],
          rules: [
            { title: 'Achtung: Subjekt bei gefallen / schmecken / passen!', text: 'Das Ding ist das Subjekt (Nominativ), die Person steht im Dativ: <em><strong>Die Schuhe</strong> (Pl., Nom.) gefallen <strong>mir</strong> (Dat.).</em>' },
            { title: 'Wichtige Abgrenzung', text: '<strong>fragen</strong> (+ Akk.: ich frage <em>dich</em>) vs. <strong>antworten</strong> (+ Dat.: ich antworte <em>dir</em>)!' }
          ]
        },
        {
          title: 'Verben mit 2 Objekten: Person (Dativ) + Sache (Akkusativ)',
          sub: 'Klicke auf eine Zeile — bei Verben des Gebens, Zeigens und Mitteilens gilt fast immer: Wem? = Person (Dativ), Was? = Sache (Akkusativ)!',
          pickRows: [
            { label: 'empfehlen', p1: 'Der Kellner', p2: 'empfiehlt', mid: 'dem Gast (Dat.)', focus: 'den Fisch (Akk.).', end: '—', note: 'Wem empfiehlt er etwas? → dem Gast (Dativ). Was empfiehlt er? → den Fisch (Akkusativ).', speak: 'Der Kellner empfiehlt dem Gast den Fisch.' },
            { label: 'erklären', p1: 'Die Lehrerin', p2: 'erklärt', mid: 'den Schülern (Dat. Pl.)', focus: 'die Grammatik (Akk.).', end: '—', note: 'Dativ Plural „den Schülern“ (mit -n!) + Akkusativ „die Grammatik“.', speak: 'Die Lehrerin erklärt den Schülern die Grammatik.' },
            { label: 'schenken / geben', p1: 'Wir', p2: 'schenken', mid: 'unserer Oma (Dat.)', focus: 'einen Blumenstrauß (Akk.).', end: '—', note: 'Feminin im Dativ: unsere → unserer Oma; maskulin im Akkusativ: ein → einen Blumenstrauß.', speak: 'Wir schenken unserer Oma einen Blumenstrauß.' },
            { label: 'zeigen / leihen', p1: 'Lukas', p2: 'leiht', mid: 'seinem Freund (Dat.)', focus: 'sein Fahrrad (Akk.).', end: '—', note: 'Auch bei leihen, zeigen, bringen, schicken, kaufen (für jemanden): Person = Dativ, Sache = Akkusativ!', speak: 'Lukas leiht seinem Freund sein Fahrrad.' }
          ]
        },
        {
          title: 'Wortstellung im Vergleich: Nomen vs. Pronomen',
          sub: 'Sieh alle 3 Stellungsregeln direkt untereinander:',
          tableHead: ['Typ', 'Regel', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>2 Nomen</strong>', '<span class="gvm-use-badge">Dativ vor Akkusativ</span>', 'Sie erklärt <strong>dem Schüler</strong> (Dat.) <strong>die Regel</strong> (Akk.).', 'Sie erklärt dem Schüler die Regel.'],
            ['<strong>Akkusativ = Pronomen</strong>', '<span class="gvs-subj-inline">Akkusativ vor Dativ!</span>', 'Sie erklärt <strong>sie</strong> (Akk.) <strong>dem Schüler</strong> (Dat.).', 'Sie erklärt sie dem Schüler.'],
            ['<strong>2 Pronomen</strong>', '<span class="gvs-subj-inline">Akkusativ vor Dativ!</span>', 'Sie erklärt <strong>sie</strong> (Akk.) <strong>ihm</strong> (Dat.).', 'Sie erklärt sie ihm.']
          ],
          rules: [
            { title: 'Goldene Eselsbrücke', text: '<strong>N</strong>omen: <strong>D</strong>ativ vor <strong>A</strong>kkusativ (N-D-A). <strong>P</strong>ronomen: <strong>A</strong>kkusativ vor <strong>D</strong>ativ (P-A-D)!' },
            { title: 'Pronomen schlägt Nomen', text: 'Wenn nur EINES der beiden Objekte ein Pronomen ist, steht das Pronomen immer zuerst (<em>Sie erklärt <strong>ihm</strong> die Regel</em> / <em>Sie erklärt <strong>sie</strong> dem Schüler</em>).' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Dativ- & Akkusativ-Verben',
      traps: [
        { bad: 'Ich frage dir eine Frage.', good: 'Ich frage dich etwas.', why: '„fragen“ verlangt Akkusativ (dich) — nur „antworten“ verlangt Dativ (dir)!' },
        { bad: 'Die Schuhe gefällt mir gut.', good: 'Die Schuhe gefallen mir gut.', why: '„Die Schuhe“ ist Plural-Subjekt (Nominativ) → Verb im Plural: gefallen!' },
        { bad: 'Kannst du mir es zeigen?', good: 'Kannst du es mir zeigen?', why: 'Bei zwei Pronomen steht IMMER der Akkusativ („es“) vor dem Dativ („mir“)!' }
      ]
    },

    'a1-negation': {
      customType: 'board',
      kicker: 'Visuelles System · Negation: kein vs. nicht (A1–A2)',
      tabs: [
        'kein vs. nicht (Entscheidung)',
        'Deklination von kein-',
        'Position von nicht im Satz'
      ],
      steps: [
        {
          title: 'Wann „kein“ und wann „nicht“? (Direktvergleich)',
          sub: 'Die 1-Sekunden-Regel: Prüfe zuerst, ob vor dem Nomen ein unbestimmter Artikel („ein / eine“) oder kein Artikel („∅“) steht.',
          svg:
            '<svg class="gvs-move-svg" viewBox="0 0 800 72" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
              '<rect x="235" y="4" width="330" height="24" rx="12" fill="#23498a"/>' +
              '<text x="400" y="20" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">NOMEN MIT „ein / eine / ∅“?</text>' +
              '<path d="M 320 28 L 200 48" stroke="#23498a" stroke-width="2.5"/>' +
              '<path d="M 480 28 L 600 48" stroke="#2956a3" stroke-width="2.5"/>' +
              '<rect x="75" y="46" width="250" height="22" rx="11" fill="#dceaff" stroke="#23498a" stroke-width="1.4"/>' +
              '<text x="200" y="61" text-anchor="middle" fill="#173a78" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">JA → kein / keine / keinen</text>' +
              '<rect x="445" y="46" width="310" height="22" rx="11" fill="#edf4ff" stroke="#93b8ea" stroke-width="1.4"/>' +
              '<text x="600" y="61" text-anchor="middle" fill="#173a78" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">NEIN (Verb · Adj. · der / mein) → nicht</text>' +
            '</svg>',
          tableHead: ['Positiv (+)', 'Negativ (−)', 'Warum?', 'Audio'],
          tableRows: [
            ['Ich habe <strong>ein</strong> Auto.', 'Ich habe <strong>kein</strong> Auto.', '<span class="gvm-use-badge">ein → kein</span>', 'Ich habe kein Auto.'],
            ['Ich trinke <strong>∅</strong> Kaffee.', 'Ich trinke <strong>keinen</strong> Kaffee.', '<span class="gvm-use-badge">∅ + Nomen (Akk. m)</span>', 'Ich trinke keinen Kaffee.'],
            ['Wir kaufen <strong>∅</strong> Äpfel.', 'Wir kaufen <strong>keine</strong> Äpfel.', '<span class="gvm-use-badge">unbest. Plural</span>', 'Wir kaufen keine Äpfel.'],
            ['Das Buch ist <strong>neu</strong>.', 'Das Buch ist <strong>nicht</strong> neu.', '<span class="gvm-use-badge">Adjektiv → nicht</span>', 'Das Buch ist nicht neu.'],
            ['Ich kenne <strong>den</strong> Mann.', 'Ich kenne den Mann <strong>nicht</strong>.', '<span class="gvm-use-badge">best. Artikel → nicht</span>', 'Ich kenne den Mann nicht.'],
            ['Sie <strong>arbeitet</strong> heute.', 'Sie arbeitet heute <strong>nicht</strong>.', '<span class="gvm-use-badge">Verb / Satz → nicht</span>', 'Sie arbeitet heute nicht.']
          ],
          rules: [
            { title: 'Merksatz: kein-', text: '<strong>kein-</strong> steht NUR vor Nomen mit unbestimmtem Artikel (<em>ein/eine</em>) oder ohne Artikel (<em>∅ Kaffee, ∅ Zeit, ∅ Kinder</em>).' },
            { title: 'Merksatz: nicht', text: '<strong>nicht</strong> verneint alles andere: Verben, Adjektive, Adverbien, Ortsangaben sowie Nomen mit <em>der/die/das</em> oder <em>mein/dein</em>.' }
          ]
        },
        {
          title: 'Deklination von „kein-“ (genau wie „ein-“ + Plural!)',
          sub: 'Vergleiche Nominativ, Akkusativ und Dativ direkt untereinander. Nur maskulin ändert sich im Akkusativ („keinen“)!',
          tableHead: ['Kasus', 'maskulin (der)', 'neutral (das)', 'feminin (die)', 'Plural (die)'],
          tableRows: [
            ['<strong>Nominativ</strong> (Wer?)', '<strong>kein</strong> Tisch', '<strong>kein</strong> Buch', '<strong>keine</strong> Lampe', '<strong>keine</strong> Bücher'],
            ['<strong>Akkusativ</strong> (Wen/Was?)', '<span class="gvs-subj-inline">keinen</span> Tisch', 'kein Buch', 'keine Lampe', 'keine Bücher'],
            ['<strong>Dativ</strong> (Wem?)', '<span class="gvs-subj-inline">keinem</span> Tisch', '<span class="gvs-subj-inline">keinem</span> Buch', '<span class="gvs-subj-inline">keiner</span> Lampe', '<span class="gvs-subj-inline">keinen</span> Büchern']
          ],
          rules: [
            { title: 'Singular = wie „ein-“', text: 'Wenn du <em>ein / einen / einem / einer</em> kennst, kennst du <em>kein / keinen / keinem / keiner</em> automatisch!' },
            { title: 'Plural existiert bei „kein-“', text: 'Im Plural gibt es kein „ein“, aber sehr wohl <strong>keine</strong> (Nom./Akk.) und <strong>keinen + -n</strong> (Dativ).' }
          ]
        },
        {
          title: 'Wo steht „nicht“ im Satz? (Satzklammer beachten!)',
          sub: 'Klicke durch die 5 typischen Positionen von „nicht“ — so siehst du genau, warum „nicht“ oft vor dem Satzende oder vor dem Fokus steht.',
          pickRows: [
            { label: 'Verb / ganzer Satz', p1: 'Ich', p2: 'verstehe', mid: 'das Wort', focus: 'nicht.', end: '—', note: 'Bei der Verneinung des ganzen Satzes (ohne Satzklammer) steht „nicht“ ganz am Satzende.', speak: 'Ich verstehe das Wort nicht.' },
            { label: 'Vor Adjektiv', p1: 'Das Wetter', p2: 'ist', mid: 'heute', focus: 'nicht warm.', end: '—', note: 'Vor Adjektiven (warm, teuer, gut) und Adverbien steht „nicht“ direkt davor.', speak: 'Das Wetter ist heute nicht warm.' },
            { label: 'Vor Ortsangabe', p1: 'Wir', p2: 'fahren', mid: 'morgen', focus: 'nicht nach Berlin.', end: '—', note: 'Vor festen Orts- oder Richtungsangaben mit Präposition (nach Berlin, im Büro) steht „nicht“ direkt davor.', speak: 'Wir fahren morgen nicht nach Berlin.' },
            { label: 'In der Satzklammer', p1: 'Er', p2: 'kann', mid: 'heute', focus: 'nicht', end: 'kommen.', note: 'Bei Modalverben, trennbaren Verben und Perfekt steht „nicht“ VOR dem zweiten Verbteil / Präfix am Ende!', speak: 'Er kann heute nicht kommen.' },
            { label: 'Teil-Negation', p1: 'Sie', p2: 'kommt', mid: 'nicht heute,', focus: 'sondern morgen.', end: '—', note: 'Willst du nur EIN bestimmtes Wort verneinen, steht „nicht“ direkt vor diesem Wort (oft mit „sondern“).', speak: 'Sie kommt nicht heute, sondern morgen.' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei nicht & kein',
      traps: [
        { bad: 'Ich habe nicht ein Auto.', good: 'Ich habe kein Auto.', why: '„nicht + ein“ wird im Deutschen meist zu „kein“ zusammengezogen (Ausnahme bei Kontrast: „nicht ein Auto, sondern zwei“).' },
        { bad: 'Ich kenne keinen den Mann.', good: 'Ich kenne den Mann nicht.', why: 'Vor einem bestimmten Artikel (den, die, das) oder Possessivartikel (mein) steht IMMER „nicht“!' },
        { bad: 'Er kann heute kommen nicht.', good: 'Er kann heute nicht kommen.', why: '„nicht“ steht in der Satzklammer VOR dem Infinitiv / Partizip II / Präfix am Satzende!' }
      ]
    },

    'a1-nom-akk': {
      customType: 'board',
      kicker: 'Visuelles System · Nominativ & Akkusativ (A1)',
      tabs: [
        'Subjekt → Objekt & Rollentausch',
        'Nur maskulin ändert sich!',
        'Nominativ- vs. Akkusativ-Verben'
      ],
      steps: [
        {
          title: 'Wer handelt (Nominativ)? Wen / Was (Akkusativ)?',
          sub: 'Vergleiche Normalstellung und Rollentausch direkt untereinander: Im Deutschen zeigt der ARTIKEL (der vs. den) die Rolle — nicht der Platz!',
          pickRows: [
            { label: 'Normal (Subjekt Pos. 1)', p1: 'Der Hund (Nom.)', p2: 'sieht', mid: 'im Park', focus: 'den Mann (Akk.).', end: '—', note: 'Wer sieht? → Der Hund (Nominativ = Subjekt). Wen sieht er? → den Mann (Akkusativ = Objekt, der → den!).', speak: 'Der Hund sieht im Park den Mann.' },
            { label: 'Rollentausch (Objekt Pos. 1)', p1: 'Den Mann (Akk.)', p2: 'sieht', mid: 'im Park', focus: 'der Hund (Nom.).', end: '—', note: 'Gleiche Bedeutung! „Den Mann“ steht zwar auf Position 1, bleibt aber wegen „den“ das Objekt — „der Hund“ bleibt das Subjekt!', speak: 'Den Mann sieht im Park der Hund.' },
            { label: 'Mit unbestimmtem Artikel', p1: 'Herr Weber (Nom.)', p2: 'kauft', mid: 'in der Bäckerei', focus: 'einen Kaffee (Akk.).', end: '—', note: 'Maskulin unbestimmt im Akkusativ: ein Kaffee → einen Kaffee! (Neutral/Feminin bleiben unverändert.)', speak: 'Herr Weber kauft in der Bäckerei einen Kaffee.' }
          ]
        },
        {
          title: 'Auf einen Blick: Nur MASKULIN ändert sich im Akkusativ!',
          sub: 'Merke dir genau EINE einzige Zeile: Bei maskulin (der) kommt im Akkusativ immer „-n“ dazu. Neutral, feminin und Plural bleiben 100 % gleich!',
          tableHead: ['Genus', 'Nominativ', 'Akkusativ', 'Beispiel (Akk.)', 'Audio'],
          tableRows: [
            ['<strong>maskulin</strong> (ändert sich!)', 'der · ein · kein · mein', '<span class="gvs-subj-inline">den · einen · keinen · meinen</span>', 'Ich nehme <strong>den</strong> Bus / <strong>einen</strong> Tee.', 'Ich nehme den Bus und einen Tee.'],
            ['neutral (bleibt gleich)', 'das · ein · kein · mein', 'das · ein · kein · mein', 'Sie liest <strong>das</strong> Buch / <strong>ein</strong> Buch.', 'Sie liest ein Buch.'],
            ['feminin (bleibt gleich)', 'die · eine · keine · meine', 'die · eine · keine · meine', 'Wir kaufen <strong>die</strong> Lampe / <strong>eine</strong> Lampe.', 'Wir kaufen eine Lampe.'],
            ['Plural (bleibt gleich)', 'die · — · keine · meine', 'die · — · keine · meine', 'Er sucht <strong>die</strong> Schlüssel / <strong>keine</strong> Äpfel.', 'Er sucht die Schlüssel.']
          ],
          rules: [
            { title: 'Die 1-Zeilen-Abkürzung', text: 'Im Akkusativ ändert sich NUR <strong>der → den</strong> (und <strong>ein → einen, kein → keinen, mein → meinen</strong>). Alles andere bleibt wie im Nominativ!' },
            { title: 'Testfrage im Alltag', text: 'Frage immer: <strong>Wer</strong> handelt? (= Nominativ) — <strong>Wen oder was</strong> betrifft die Handlung? (= Akkusativ).' }
          ]
        },
        {
          title: 'Welche Verben verlangen Nominativ, welche Akkusativ?',
          sub: 'Fast alle deutschen Verben mit Objekt stehen mit Akkusativ — nur eine kleine Gruppe („Gleichsetzungs-Verben“) verlangt IMMER Nominativ!',
          tableHead: ['Kasus', 'Typische Verben', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>IMMER Nominativ</strong>', 'sein · werden · bleiben · heißen', 'Das ist <strong>ein</strong> neuer Tisch. Er wird <strong>ein</strong> guter Arzt.', 'Das ist ein neuer Tisch.'],
            ['<strong>Akkusativ</strong> (Besitz & Bedarf)', 'haben · brauchen · suchen · finden · es gibt', 'Ich brauche <strong>einen</strong> Stift. Hier gibt es <strong>einen</strong> Park.', 'Ich brauche einen Stift. Hier gibt es einen Park.'],
            ['<strong>Akkusativ</strong> (Alltag & Konsum)', 'kaufen · nehmen · essen · trinken · bestellen · mögen', 'Er bestellt <strong>einen</strong> Kaffee und <strong>einen</strong> Kuchen.', 'Er bestellt einen Kaffee und einen Kuchen.'],
            ['<strong>Akkusativ</strong> (Personen & Dinge)', 'sehen · hören · kennen · besuchen · fragen · anrufen', 'Wir besuchen <strong>unseren</strong> Freund in Köln.', 'Wir besuchen unseren Freund in Köln.']
          ],
          rules: [
            { title: 'Wichtige Falle: „es gibt“', text: 'Nach <strong>es gibt</strong> steht IMMER der Akkusativ: <em>Hier gibt es <strong>einen</strong> Supermarkt</em> (niemals „ein Supermarkt“!).' },
            { title: 'Wichtige Falle: „sein / werden“', text: 'Nach <strong>sein / werden / bleiben</strong> steht niemals Akkusativ: <em>Das ist <strong>ein</strong> Hund</em> (nicht „einen Hund“!).' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Nominativ & Akkusativ',
      traps: [
        { bad: 'Das ist einen neuen Tisch.', good: 'Das ist ein neuer Tisch.', why: 'Nach „sein / werden / bleiben“ steht IMMER Nominativ, niemals Akkusativ!' },
        { bad: 'Hier gibt es ein großer Park.', good: 'Hier gibt es einen großen Park.', why: '„es gibt“ verlangt IMMER Akkusativ (maskulin: ein → einen)!' },
        { bad: 'Ich trinke gern ein Kaffee.', good: 'Ich trinke gern einen Kaffee.', why: '„der Kaffee“ ist maskulin → nach „trinken“ steht Akkusativ: einen Kaffee!' }
      ]
    },

    'a2-perfekt': {
      customType: 'perfekt',
      kicker: 'Perfekt · Vergangenheit im Alltag (A2)',
      tabs: [
        'Formel & Live-Animation (6 Verben)',
        'haben vs. sein (Entscheidung)',
        'Partizip II (Die 4 Baupläne)'
      ],
      morphVerbs: [
        {
          inf: 'lernen',
          shortTag: 'normal · haben',
          typ: 'Regelmäßig · nicht trennbar · haben',
          pref: '', stem: 'lern', infEnd: 'en',
          gePos: 'front', p2End: 't',
          auswendig: false,
          partizip: 'gelernt',
          aux: 'habe', auxInf: 'haben',
          auxWhy: 'Aktion mit Objekt (kein Ortswechsel) → haben',
          praes: { p1: 'Heute', p2: 'lerne', mid: 'ich Deutsch.', end: '' },
          perf:  { p1: 'Gestern', p2: 'habe', mid: 'ich Deutsch', end: 'gelernt.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „lernen“ ist ein ganz normales, regelmäßiges Verb.',
            'Schritt 2 · Hilfsverb wählen: Kein Ortswechsel → wir wählen „haben“ → konjugiert auf Pos. 2: „habe“.',
            'Schritt 3 · Partizip II bilden: Regelmäßig nach Formel „ge- + Stamm + -t“ → ge·lern·t.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „habe“ (Pos. 2) → „ich Deutsch“ → „gelernt.“ (Satzende).'
          ],
          speakPraes: 'Heute lerne ich Deutsch.',
          speakPerf: 'Gestern habe ich Deutsch gelernt.'
        },
        {
          inf: 'gehen',
          shortTag: 'normal · sein',
          typ: 'Nicht trennbar · Bewegung A → B · sein',
          pref: '', stem: 'geh', p2Stem: 'gang', infEnd: 'en',
          gePos: 'front', p2End: 'en',
          auswendig: true,
          partizip: 'gegangen',
          aux: 'bin', auxInf: 'sein',
          auxWhy: 'Bewegung von A nach B → sein',
          praes: { p1: 'Heute', p2: 'gehe', mid: 'ich in den Park.', end: '' },
          perf:  { p1: 'Gestern', p2: 'bin', mid: 'ich in den Park', end: 'gegangen.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „gehen“ ist nicht trennbar, beschreibt aber eine Bewegung von A nach B.',
            'Schritt 2 · Hilfsverb wählen: Bewegung A → B → wir wählen „sein“ → konjugiert auf Pos. 2: „bin“.',
            'Schritt 3 · Partizip II (auswendig lernen!): Unregelmäßiger Stammwechsel: gehen → ge·gang·en.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „bin“ (Pos. 2) → „ich in den Park“ → „gegangen.“ (Satzende).'
          ],
          speakPraes: 'Heute gehe ich in den Park.',
          speakPerf: 'Gestern bin ich in den Park gegangen.'
        },
        {
          inf: 'lesen',
          shortTag: 'e→ie · haben',
          typ: 'Vokalwechsel (e → ie) · haben',
          pref: '', stem: 'les', infEnd: 'en',
          gePos: 'front', p2End: 'en',
          auswendig: true,
          partizip: 'gelesen',
          aux: 'hat', auxInf: 'haben',
          auxWhy: 'Verb mit Akkusativobjekt (ein Buch) → haben',
          praes: { p1: 'Heute', p2: 'liest', mid: 'er ein Buch.', end: '' },
          perf:  { p1: 'Gestern', p2: 'hat', mid: 'er ein Buch', end: 'gelesen.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „lesen“ wechselt im Präsens den Vokal (e → ie: er liest).',
            'Schritt 2 · Hilfsverb wählen: Verb mit Objekt („ein Buch“) → wir wählen „haben“ → „hat“ (Pos. 2).',
            'Schritt 3 · Partizip II (auswendig lernen!): Unregelmäßig mit Endung „-en“: lesen → ge·les·en.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „hat“ (Pos. 2) → „er ein Buch“ → „gelesen.“ (Satzende).'
          ],
          speakPraes: 'Heute liest er ein Buch.',
          speakPerf: 'Gestern hat er ein Buch gelesen.'
        },
        {
          inf: 'fahren',
          shortTag: 'a→ä · sein',
          typ: 'Vokalwechsel (a → ä) · Bewegung · sein',
          pref: '', stem: 'fahr', infEnd: 'en',
          gePos: 'front', p2End: 'en',
          auswendig: true,
          partizip: 'gefahren',
          aux: 'ist', auxInf: 'sein',
          auxWhy: 'Ortswechsel nach München (A → B) → sein',
          praes: { p1: 'Heute', p2: 'fährt', mid: 'sie nach München.', end: '' },
          perf:  { p1: 'Gestern', p2: 'ist', mid: 'sie nach München', end: 'gefahren.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „fahren“ wechselt im Präsens den Vokal (a → ä: sie fährt).',
            'Schritt 2 · Hilfsverb wählen: Bewegung A → B → wir wählen „sein“ → konjugiert auf Pos. 2: „ist“.',
            'Schritt 3 · Partizip II (auswendig lernen!): Unregelmäßig mit Endung „-en“: fahren → ge·fahr·en.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „ist“ (Pos. 2) → „sie nach München“ → „gefahren.“ (Satzende).'
          ],
          speakPraes: 'Heute fährt sie nach München.',
          speakPerf: 'Gestern ist sie nach München gefahren.'
        },
        {
          inf: 'einkaufen',
          shortTag: 'trennbar · haben',
          typ: 'Trennbares Verb (ein-) · haben',
          pref: 'ein', stem: 'kauf', infEnd: 'en',
          gePos: 'mid', p2End: 't',
          auswendig: false,
          partizip: 'eingekauft',
          aux: 'habe', auxInf: 'haben',
          auxWhy: 'Handlung im Alltag (kein Ortswechsel) → haben',
          praes: { p1: 'Heute', p2: 'kaufe', mid: 'ich', end: 'ein.' },
          perf:  { p1: 'Gestern', p2: 'habe', mid: 'ich', end: 'eingekauft.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „einkaufen“ ist trennbar — „kaufe“ (Pos. 2) … „ein“ (Ende).',
            'Schritt 2 · Hilfsverb wählen: Kein Ortswechsel → wir wählen „haben“ → konjugiert auf Pos. 2: „habe“.',
            'Schritt 3 · Partizip II bilden: Bei trennbaren Verben rutscht „-ge-“ in die Mitte: ein + ge + kauf + t.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „habe“ (Pos. 2) → „ich“ → „eingekauft.“ (Satzende).'
          ],
          speakPraes: 'Heute kaufe ich ein.',
          speakPerf: 'Gestern habe ich eingekauft.'
        },
        {
          inf: 'ankommen',
          shortTag: 'trennbar · sein',
          typ: 'Trennbares Verb (an-) · Bewegung · sein',
          pref: 'an', stem: 'komm', infEnd: 'en',
          gePos: 'mid', p2End: 'en',
          auswendig: true,
          partizip: 'angekommen',
          aux: 'ist', auxInf: 'sein',
          auxWhy: 'Ortswechsel / Ziel erreichen → sein',
          praes: { p1: 'Heute', p2: 'kommt', mid: 'der Zug pünktlich', end: 'an.' },
          perf:  { p1: 'Gestern', p2: 'ist', mid: 'der Zug pünktlich', end: 'angekommen.' },
          stepNotes: [
            'Schritt 1 · Ausgangssatz (Präsens): „ankommen“ ist trennbar — „kommt“ (Pos. 2) … „an“ (Ende).',
            'Schritt 2 · Hilfsverb wählen: Bewegung / Ankunft an einem Ziel → wir wählen „sein“ → „ist“ (Pos. 2).',
            'Schritt 3 · Partizip II (auswendig lernen!): Trennbar + unregelmäßig: an + ge + komm + en.',
            'Schritt 4 · Perfekt-Satz bauen: „Gestern“ → „ist“ (Pos. 2) → „der Zug pünktlich“ → „angekommen.“ (Ende).'
          ],
          speakPraes: 'Heute kommt der Zug pünktlich an.',
          speakPerf: 'Gestern ist der Zug pünktlich angekommen.'
        }
      ],
      steps: [
        null,
        {
          title: 'haben oder sein? Der klare 2-Spalten-Vergleich',
          sub: 'Merke dir die kleinere Gruppe („sein“): Ortswechsel A → B, Zustandswechsel und 3 feste Ausnahmen. Fast alle anderen Verben (~90 %) nutzen „haben“!',
          tableHead: ['Hilfsverb', 'Regel / Kategorie', 'Typische Verben + Beispiel', 'Audio'],
          tableRows: [
            ['<span class="gvs-subj-inline">sein</span>', '<strong>1. Ortswechsel (A → B)</strong>', 'gehen, fahren, fliegen, kommen, laufen · <em>Er <strong>ist</strong> nach Hause gegangen.</em>', 'Er ist nach Hause gegangen.'],
            ['<span class="gvs-subj-inline">sein</span>', '<strong>2. Zustandswechsel</strong>', 'aufstehen, einschlafen, aufwachen, werden · <em>Ich <strong>bin</strong> um 6 Uhr aufgestanden.</em>', 'Ich bin um 6 Uhr aufgestanden.'],
            ['<span class="gvs-subj-inline">sein</span>', '<strong>3. Feste Ausnahmen</strong>', 'sein (gewesen), bleiben (geblieben), passieren (passiert) · <em>Wir <strong>sind</strong> zu Hause geblieben.</em>', 'Wir sind zu Hause geblieben.'],
            ['<strong>haben</strong> (~90 %)', '<strong>Alle Verben mit Akkusativobjekt</strong>', 'kaufen, essen, lesen, sehen, machen · <em>Sie <strong>hat</strong> einen Kuchen gebacken.</em>', 'Sie hat einen Kuchen gebacken.'],
            ['<strong>haben</strong> (~90 %)', '<strong>Reflexive Verben & Ruhe</strong>', 'sich freuen, schlafen, arbeiten, warten · <em>Ich <strong>habe</strong> gut geschlafen.</em>', 'Ich habe gut geschlafen.']
          ],
          rules: [
            { title: 'Alltags-Tipp: Präteritum!', text: 'Für <strong>sein</strong> (war), <strong>haben</strong> (hatte) und <strong>Modalverben</strong> (konnte, musste, wollte) benutzt man auch im gesprochenen Deutsch fast immer Präteritum!' },
            { title: 'Achtung bei „bleiben“', text: 'Obwohl „bleiben“ KEINE Bewegung ist, bildet es das Perfekt immer mit <strong>sein</strong>: <em>Ich <strong>bin</strong> im Hotel geblieben.</em>' }
          ]
        },
        {
          title: 'Bildung des Partizip II · Die 4 Baupläne',
          sub: 'Jedes deutsche Verb folgt genau einem dieser 4 Muster:',
          tableHead: ['Verbtyp', 'Bauplan', 'Beispiele (Infinitiv → Partizip II)', 'Audio'],
          tableRows: [
            ['<strong>1. Regelmäßig</strong>', '<code>ge- + Stamm + -t</code>', 'lernen → <strong>gelernt</strong> · arbeiten → <strong>gearbeitet</strong>', 'lernen, gelernt. arbeiten, gearbeitet.'],
            ['<strong>2. Unregelmäßig</strong>', '<code>ge- + Stamm* + -en</code>', 'trinken → <strong>getrunken</strong> · sprechen → <strong>gesprochen</strong> · gehen → <strong>gegangen</strong>', 'trinken, getrunken. sprechen, gesprochen.'],
            ['<strong>3. Trennbar</strong>', '<code>Präfix + ge + Stamm + -t/-en</code>', 'anrufen → <strong>angerufen</strong> · aufmachen → <strong>aufgemacht</strong>', 'anrufen, angerufen. aufmachen, aufgemacht.'],
            ['<strong>4. Untrennbar & -ieren</strong>', '<code>OHNE ge-!</code>', 'verstehen → <strong>verstanden</strong> · bezahlen → <strong>bezahlt</strong> · studieren → <strong>studiert</strong>', 'verstehen, verstanden. studieren, studiert.']
          ],
          rules: [
            { title: 'Eselsbrücke für „ohne ge-“', text: 'Untrennbare Präfixe (<strong>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</strong>) und Verben auf <strong>-ieren</strong> (telefonieren, reparieren) bekommen NIE „ge-“!' },
            { title: 'Stamm auf -t / -d', text: 'Bei Verben auf -t / -d (arbeiten, warten, antworten) fügt man ein „-e-“ ein: <strong>gearbeitet, gewartet, geantwortet</strong>.' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler im Perfekt',
      traps: [
        { bad: 'Ich habe am Wochenende nach Berlin gefahren.', good: 'Ich bin am Wochenende nach Berlin gefahren.', why: '„fahren“ ist ein Ortswechsel (A → B) → Perfekt mit „sein“!' },
        { bad: 'Er hat das Buch geSTUDIERT / geVERSTANDEN.', good: 'Er hat das Buch studiert / verstanden.', why: 'Verben auf „-ieren“ und untrennbare Präfixe (ver-, be-, er- …) haben KEIN „ge-“!' },
        { bad: 'Ich habe zu Hause geblieben.', good: 'Ich bin zu Hause geblieben.', why: '„bleiben“, „sein“ und „passieren“ bilden das Perfekt immer mit „sein“!' }
      ]
    },

    'a1-artikel-best-unbest': {
      customType: 'board',
      kicker: 'Visuelles System · Bestimmte, unbestimmte & Nullartikel (A1)',
      tabs: [
        'Neu (ein) → Bekannt (der) → ∅',
        'Alle Formen (Nom. · Akk. · Dat.)',
        'Wann Nullartikel (∅)?'
      ],
      steps: [
        {
          title: 'Die 3 Stufen im Gespräch: ein → der → ∅',
          sub: 'Vergleiche direkt untereinander, wann man unbestimmte Artikel (ein/eine), bestimmte Artikel (der/die/das) oder gar keinen Artikel (∅) benutzt.',
          tableHead: ['Situation', 'Artikel-Typ', 'Beispiel im Zusammenhang', 'Audio'],
          tableRows: [
            ['<strong>1. Zum ersten Mal erwähnt</strong> (neu / egal welches)', '<span class="gvs-subj-inline">ein · eine · einen</span>', 'Im Park läuft <strong>ein</strong> Hund. Herr Weber kauft <strong>einen</strong> Tisch.', 'Im Park läuft ein Hund. Herr Weber kauft einen Tisch.'],
            ['<strong>2. Schon bekannt</strong> (genau dieses Ding)', '<span class="gvs-subj-inline">der · die · das · den</span>', '<strong>Der</strong> Hund ist freundlich. <strong>Der</strong> Tisch steht im Wohnzimmer.', 'Der Hund ist freundlich. Der Tisch steht im Wohnzimmer.'],
            ['<strong>3. Einmalig auf der Welt</strong>', 'der · die · das', '<strong>Die</strong> Sonne scheint heute warm. <strong>Der</strong> Mond ist hell.', 'Die Sonne scheint heute warm.'],
            ['<strong>4. Unbest. Plural · Beruf · Stoff</strong>', '<strong>∅ (kein Artikel!)</strong>', 'Sie ist <strong>∅</strong> Ärztin, kauft <strong>∅</strong> Blumen und trinkt <strong>∅</strong> Kaffee.', 'Sie ist Ärztin, kauft Blumen und trinkt Kaffee.']
          ],
          rules: [
            { title: 'Goldene Gesprächsregel', text: 'Erste Nennung = <strong>ein / eine / einen</strong> (neu). Zweite Nennung = <strong>der / die / das / den</strong> (beide wissen jetzt, was gemeint ist).' },
            { title: 'Plural hat kein „ein“!', text: 'Singular: <em>Ich kaufe <strong>eine</strong> Blume.</em> → Plural: <em>Ich kaufe <strong>∅</strong> Blumen</em> (ohne Artikel!).' }
          ]
        },
        {
          title: 'Bestimmt (der) vs. unbestimmt (ein) im Kasus-Vergleich',
          sub: 'Jede Zelle zeigt beide Formen direkt nebeneinander — achte besonders auf maskulin Akkusativ und alle Dativ-Endungen!',
          tableHead: ['Kasus', 'maskulin', 'neutral', 'feminin', 'Plural'],
          tableRows: [
            ['<strong>Nominativ</strong> (Wer?)', 'der / ein', 'das / ein', 'die / eine', 'die / ∅'],
            ['<strong>Akkusativ</strong> (Wen/Was?)', '<span class="gvs-subj-inline">den / einen</span>', 'das / ein', 'die / eine', 'die / ∅'],
            ['<strong>Dativ</strong> (Wem?)', '<span class="gvs-subj-inline">dem / einem</span>', '<span class="gvs-subj-inline">dem / einem</span>', '<span class="gvs-subj-inline">der / einer</span>', '<span class="gvs-subj-inline">den (+ -n) / ∅ (+ -n)</span>']
          ],
          rules: [
            { title: 'Dativ-Merkwort: m – m – r – n', text: 'Im Dativ enden die Artikel auf <strong>-m</strong> (mask.: dem/einem), <strong>-m</strong> (neutr.: dem/einem), <strong>-r</strong> (fem.: der/einer) und <strong>-n</strong> (Plural: den Kindern).' },
            { title: 'Unbestimmt = wie kein-', text: 'Die Endungen von <em>ein-</em>, <em>kein-</em> und <em>mein-/dein-</em> sind im Singular zu 100 % identisch!' }
          ]
        },
        {
          title: 'Wann steht KEIN Artikel? (Die 5 Nullartikel-Regeln ∅)',
          sub: 'In diesen 5 Fällen lässt das Deutsche den Artikel weg:',
          tableHead: ['Kategorie', 'Regel', 'Beispielsatz', 'Audio'],
          tableRows: [
            ['<strong>1. Berufe & Nationalitäten</strong>', 'nach <em>sein / werden / arbeiten als</em>', 'Frau Weber ist <strong>∅</strong> Ärztin. Er arbeitet als <strong>∅</strong> Koch.', 'Frau Weber ist Ärztin. Er arbeitet als Koch.'],
            ['<strong>2. Unbestimmter Plural</strong>', 'Plural von „ein / eine“ hat keinen Artikel', 'Auf dem Tisch liegen <strong>∅</strong> Bücher und <strong>∅</strong> Stifte.', 'Auf dem Tisch liegen Bücher und Stifte.'],
            ['<strong>3. Getränke & Stoffe</strong>', 'unzählbare Mengen (Kaffee, Wasser, Zeit, Geld)', 'Ich trinke gern <strong>∅</strong> Tee ohne <strong>∅</strong> Zucker.', 'Ich trinke gern Tee ohne Zucker.'],
            ['<strong>4. Städte & Länder</strong>', 'die meisten Länder (Ausnahmen: die Schweiz, die Türkei, die USA)', 'Wir fahren nach <strong>∅</strong> Wien und <strong>∅</strong> Österreich.', 'Wir fahren nach Wien und Österreich.'],
            ['<strong>5. Sprachen & Fächer</strong>', 'Sprachen und Schulfächer', 'Lina lernt <strong>∅</strong> Deutsch und <strong>∅</strong> Musik.', 'Lina lernt Deutsch und Musik.']
          ],
          rules: [
            { title: 'Ausnahme mit Adjektiv!', text: 'Steht vor dem Beruf ein Adjektiv, kommt wieder ein Artikel dazu: <em>Sie ist <strong>∅</strong> Ärztin</em> → <em>Sie ist <strong>eine sehr gute</strong> Ärztin!</em>' },
            { title: 'Länder mit Artikel', text: 'Merke die wichtigsten Länder MIT Artikel: <strong>die</strong> Schweiz, <strong>die</strong> Türkei, <strong>die</strong> Ukraine, <strong>die</strong> Niederlande (Pl.), <strong>die</strong> USA (Pl.).' }
          ]
        }
      ],
      trapsTitle: 'Typische Fehler bei Artikeln',
      traps: [
        { bad: 'Frau Weber ist eine Ärztin.', good: 'Frau Weber ist Ärztin.', why: 'Berufe nach „sein / werden / arbeiten als“ stehen ohne Artikel (außer mit Adjektiv).' },
        { bad: 'Ich kaufe ein Blumen und ein Kaffee.', good: 'Ich kaufe Blumen und Kaffee.', why: 'Unbestimmter Plural und unzählbare Stoffe haben KEINEN unbestimmten Artikel.' },
        { bad: 'Ich sehe ein Hund. Ein Hund ist groß.', good: 'Ich sehe einen Hund. Der Hund ist groß.', why: 'Akkusativ maskulin: ein → einen. Bei der 2. Nennung ist der Hund bekannt → Der Hund!' }
      ]
    },

    'a1-satzstruktur': {
      customType: 'satzstruktur',
      kicker: 'Visuelles System · Position 2 & Satzklammer (A1–A2)',
      tabs: [
        'Position 2 & Umstellprobe',
        'Satzklammer (3 Typen)',
        'Satztypen & Position 0'
      ],
      umstellung: {
        variants: [
          {
            btn: 'Subjekt vorn (Standard)',
            pos1: 'Ich',
            pos1Role: 'Subjekt',
            verb: 'kaufe',
            midParts: [
              { text: 'am Samstag', role: 'Zeit' },
              { text: 'im Supermarkt', role: 'Ort' }
            ],
            end: 'ein.',
            moveNote: 'Grundstellung: Das Subjekt („Ich“) steht auf Position 1, das konjugierte Verb fest auf Position 2, das Präfix „ein“ am Ende.',
            speak: 'Ich kaufe am Samstag im Supermarkt ein.',
            arrowMode: 'base'
          },
          {
            btn: 'Zeit vorn (Inversion)',
            pos1: 'Am Samstag',
            pos1Role: 'Zeit → Pos. 1',
            verb: 'kaufe',
            midParts: [
              { text: 'ich', role: 'Subjekt (hinter dem Verb)', isSubj: true },
              { text: 'im Supermarkt', role: 'Ort' }
            ],
            end: 'ein.',
            moveNote: 'Die Zeitangabe („Am Samstag“) rückt nach vorn auf Position 1. Das Verb bleibt fest auf Position 2 — das Subjekt („ich“) rutscht direkt dahinter!',
            speak: 'Am Samstag kaufe ich im Supermarkt ein.',
            arrowMode: 'zeit'
          },
          {
            btn: 'Ort vorn (Inversion)',
            pos1: 'Im Supermarkt',
            pos1Role: 'Ort → Pos. 1',
            verb: 'kaufe',
            midParts: [
              { text: 'ich', role: 'Subjekt (hinter dem Verb)', isSubj: true },
              { text: 'am Samstag', role: 'Zeit' }
            ],
            end: 'ein.',
            moveNote: 'Der Ort („Im Supermarkt“) steht betont auf Position 1. Auch hier bleibt „kaufe“ als fester Anker auf Position 2, und „ich“ steht direkt dahinter!',
            speak: 'Im Supermarkt kaufe ich am Samstag ein.',
            arrowMode: 'ort'
          }
        ]
      },
      klammer: [
        {
          typ: 'Trennbares Verb',
          pos1: 'Ich',
          verb: 'kaufe',
          mid: 'am Samstag im Supermarkt',
          end: 'ein.',
          endRole: 'Präfix am Ende',
          note: 'Bei trennbaren Verben (einkaufen, aufstehen, anrufen) steht der Stamm konjugiert auf Pos. 2, das Präfix schließt den Satz am Ende.',
          speak: 'Ich kaufe am Samstag im Supermarkt ein.'
        },
        {
          typ: 'Modalverb',
          pos1: 'Wir',
          verb: 'möchten',
          mid: 'am Wochenende ans Meer',
          end: 'fahren.',
          endRole: 'Infinitiv am Ende',
          note: 'Das Modalverb steht konjugiert auf Pos. 2, das Vollverb steht im reinen Infinitiv (ohne „zu“) ganz am Satzende.',
          speak: 'Wir möchten am Wochenende ans Meer fahren.'
        },
        {
          typ: 'Perfekt',
          pos1: 'Er',
          verb: 'hat',
          mid: 'gestern eine lange E-Mail',
          end: 'geschrieben.',
          endRole: 'Partizip II am Ende',
          note: 'Das Hilfsverb (haben / sein) steht auf Pos. 2, das Partizip II schließt die Satzklammer am Satzende.',
          speak: 'Er hat gestern eine lange E-Mail geschrieben.'
        },
        {
          typ: 'Inversion + Klammer',
          pos1: 'Morgen',
          verb: 'ruft',
          mid: 'sie ihren Bruder',
          end: 'an.',
          endRole: 'Präfix am Ende',
          note: 'Auch bei Inversion („Morgen“ auf Pos. 1) bleibt die Satzklammer stabil: Verb auf Pos. 2, Präfix am Satzende!',
          speak: 'Morgen ruft sie ihren Bruder an.'
        }
      ],
      satztypen: [
        { typ: 'Aussagesatz', p0: '—', p1: 'Ich', p2: 'kaufe', mid: 'am Samstag', end: 'ein.', badge: 'Verb Pos. 2', speak: 'Ich kaufe am Samstag ein.' },
        { typ: 'Inversion (Zeit vorn)', p0: '—', p1: 'Am Samstag', p2: 'kaufe', mid: 'ich', end: 'ein.', badge: 'Verb Pos. 2', speak: 'Am Samstag kaufe ich ein.' },
        { typ: 'W-Frage', p0: '—', p1: 'Wann', p2: 'kaufst', mid: 'du', end: 'ein?', badge: 'Verb Pos. 2', speak: 'Wann kaufst du ein?' },
        { typ: 'Ja/Nein-Frage', p0: '—', p1: '—', p2: 'Kaufst', mid: 'du am Samstag', end: 'ein?', badge: 'Verb Pos. 1!', isPos1: true, speak: 'Kaufst du am Samstag ein?' },
        { typ: 'Position 0 (aber / und / denn)', p0: 'Aber', p1: 'am Samstag', p2: 'kaufe', mid: 'ich', end: 'ein.', badge: 'Pos. 0 zählt nicht!', speak: 'Aber am Samstag kaufe ich ein.' }
      ],
      trapsTitle: 'Typische Fehler beim Satzbau',
      traps: [
        {
          bad: 'Am Samstag ich kaufe im Supermarkt ein.',
          good: 'Am Samstag kaufe ich im Supermarkt ein.',
          why: 'Auf Position 1 darf nur EIN Satzglied stehen — das konjugierte Verb muss immer auf Position 2 bleiben!'
        },
        {
          bad: 'Ich einkaufe heute im Supermarkt.',
          good: 'Ich kaufe heute im Supermarkt ein.',
          why: 'Trennbare Verben öffnen im Hauptsatz eine Satzklammer: Präfix „ein“ wandert ganz ans Ende.'
        },
        {
          bad: 'Du kaufst am Samstag ein? (als neutrale Frage)',
          good: 'Kaufst du am Samstag ein?',
          why: 'In einer Ja/Nein-Frage steht das konjugierte Verb direkt auf Position 1!'
        }
      ]
    },

    'a2-wechselpraep': {
      kicker: 'Visuelles Verstehen · Bewegung vs. Position',
      scenes: [
        {
          tab: 'Wohin? → Akkusativ',
          img: 'assets/img/grammatik/wechsel-1-wohin.jpg',
          alt: 'Lukas legt ein Buch aktiv auf den Holztisch.',
          speaker: 'Lukas',
          bubbleStyle: 'left:4%;top:7%;',
          speechHtml: 'Ich <span class="gv-hl">lege</span> das Buch <span class="gv-hl">auf den</span> Tisch.',
          speakText: 'Ich lege das Buch auf den Tisch.',
          tag: 'Wohin? · Bewegung → Akkusativ',
          caption: 'Aktion & Richtungswechsel (Pfeil!): Das Buch kommt an einen neuen Platz (legen, stellen, hängen, setzen) → Akkusativ (der → den).',
          svg:
            '<defs><marker id="gvArrHead" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<path class="gv-arrow-dash" d="M 455 280 Q 465 352 496 402" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 455 280 Q 465 352 496 402" fill="none" stroke="#23498a" stroke-width="4.5" stroke-linecap="round" marker-end="url(#gvArrHead)"/>' +
            '<ellipse class="gv-ring-pulse" cx="516" cy="436" rx="108" ry="46" fill="rgba(41,86,163,0.10)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="516" cy="436" rx="108" ry="46" fill="none" stroke="#23498a" stroke-width="3" stroke-dasharray="9 6"/>' +
            '<rect x="348" y="236" width="186" height="32" rx="16" fill="#23498a"/>' +
            '<text x="441" y="257" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WOHIN? ↓ Akkusativ</text>'
        },
        {
          tab: 'Wo? → Dativ',
          img: 'assets/img/grammatik/wechsel-2-wo.jpg',
          alt: 'Das Buch liegt ruhig auf dem Tisch, Lukas sitzt entspannt auf dem Sofa.',
          speaker: 'Lukas',
          bubbleStyle: 'left:4%;top:7%;',
          speechHtml: 'Jetzt <span class="gv-hl">liegt</span> das Buch <span class="gv-hl">auf dem</span> Tisch.',
          speakText: 'Jetzt liegt das Buch auf dem Tisch.',
          tag: 'Wo? · Position / Ruhe → Dativ',
          caption: 'Zustand ohne Bewegung: Das Buch liegt ruhig an seinem Ort (liegen, stehen, hängen, sitzen) → Dativ (der → dem).',
          svg:
            '<ellipse class="gv-ring-pulse" cx="484" cy="466" rx="134" ry="48" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="484" cy="466" rx="134" ry="48" fill="none" stroke="#23498a" stroke-width="3"/>' +
            '<rect x="406" y="378" width="156" height="32" rx="16" fill="#23498a"/>' +
            '<text x="484" y="399" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">WO? · Dativ</text>'
        },
        {
          tab: 'Interaktiver Raum (Wohin ↔ Wo)',
          img: 'assets/img/grammatik/wechsel-3-raum-wohin.jpg',
          imgWo: 'assets/img/grammatik/wechsel-3-raum-wo.jpg',
          alt: 'Dasselbe Zimmer im Vergleich: Bewegung (Wohin? Akkusativ) und Position/Ruhe (Wo? Dativ).',
          speaker: '',
          bubbleStyle: '',
          speechHtml: '',
          speakText: 'Frau Weber hängt das Bild an die Wand. Jetzt hängt das Bild an der Wand.',
          tag: 'Interaktiv · Schalte zwischen Wohin? (Bewegung) und Wo? (Ruhe) um!',
          caption: 'Wähle 1–4 im Raum und wechsle zwischen „Wohin?“ (Aktion mit Pfeil → Akkusativ) und „Wo?“ (Ruhe → Dativ) im exakt selben Zimmer!',
          svg: '',
          hotspots: [
            {
              num: '1', x: 20, y: 33, xWo: 16, yWo: 19, label: 'Bild · an',
              arrow: 'M 105 245 Q 135 215 178 196',
              wohin: 'Frau Weber hängt das Bild <strong>an die Wand</strong>.',
              wohinNote: 'Wohin? (Bewegung →) → Akkusativ (die Wand)',
              wo: 'Das Bild hängt ruhig <strong>an der Wand</strong>.',
              woNote: 'Wo? (Position) → Dativ (die → der Wand)'
            },
            {
              num: '2', x: 52, y: 24, xWo: 49, yWo: 15, label: 'Lampe · über',
              arrow: 'M 476 232 Q 492 195 512 162',
              wohin: 'Herr Weber hängt die Lampe <strong>über den Tisch</strong>.',
              wohinNote: 'Wohin? (Bewegung ↑) → Akkusativ (der → den Tisch)',
              wo: 'Die Lampe hängt <strong>über dem Tisch</strong>.',
              woNote: 'Wo? (Position) → Dativ (der → dem Tisch)'
            },
            {
              num: '3', x: 22, y: 80, xWo: 49, yWo: 80, label: 'Katze · unter',
              arrow: 'M 255 456 Q 320 448 388 456',
              wohin: 'Die Katze läuft <strong>unter den Tisch</strong>.',
              wohinNote: 'Wohin? (Bewegung →) → Akkusativ (der → den Tisch)',
              wo: 'Die Katze schläft <strong>unter dem Tisch</strong>.',
              woNote: 'Wo? (Position) → Dativ (der → dem Tisch)'
            },
            {
              num: '4', x: 79, y: 74, xWo: 84, yWo: 74, label: 'Rucksack · neben',
              arrow: 'M 792 365 L 792 465',
              wohin: 'Lukas stellt den Rucksack <strong>neben den Stuhl</strong>.',
              wohinNote: 'Wohin? (Bewegung ↓) → Akkusativ (der → den Stuhl)',
              wo: 'Der Rucksack steht <strong>neben dem Stuhl</strong>.',
              woNote: 'Wo? (Position) → Dativ (der → dem Stuhl)'
            }
          ]
        }
      ],
      insight: {
        kicker: 'Wichtige Denkregel · Häufiges Missverständnis klären',
        title: 'Verb-Objekt ≠ Präposition! Warum im Satz 2× Akkusativ stehen kann',
        lead: 'Viele denken: „Wenn Wohin? = Akkusativ ist, muss das andere Objekt wohl im Dativ stehen.“ Falsch! Beide Teile sind völlig unabhängig voneinander:',
        parts: [
          { role: 'Subjekt (Nom.)', text: 'Herr Weber', note: 'Wer handelt?' },
          { role: 'Verb (Pos. 2)', text: 'stellt', note: 'braucht ein Direktobjekt (Akk.)' },
          { role: 'Direktobjekt (Akk.)', text: 'den Stuhl', note: 'wird vom VERB „stellen“ bestimmt — NICHT von der Präposition!' },
          { role: 'Präposition + Wohin? (Akk.)', text: 'an den Tisch.', note: 'wird NUR von „an + Wohin?“ bestimmt (kein Verb-Objekt!)' }
        ],
        summary: 'Merksatz: Direktobjekt (Akk.) / Indirektobjekt (Dat.) hängen immer vom VERB ab. Nach einer Präposition zählt NUR die Präposition (und bei Wechselpräpositionen: Wo? oder Wohin?).'
      },
      tableTitle: 'Die 9 Wechselpräpositionen & ihre Verbpaare',
      tableHead: ['Frage & Kasus', 'Typische Verben', 'Artikel (m · n · f · Pl.)'],
      tableRows: [
        ['<strong>Wohin?</strong> → Akkusativ (Bewegung)', 'legen · stellen · setzen · hängen · gehen · fahren', '<strong>den</strong> · das · die · die'],
        ['<strong>Wo?</strong> → Dativ (Position / Ruhe)', 'liegen · stehen · sitzen · hängen · sein · schlafen', '<strong>dem</strong> · <strong>dem</strong> · <strong>der</strong> · <strong>den + -n</strong>'],
        ['Die 9 Präpositionen', 'in · an · auf · über · unter · vor · hinter · neben · zwischen', 'Kurzformen: <strong>im · am · ins · ans</strong>']
      ],
      trapsTitle: 'Typische Fehler bei Wechselpräpositionen',
      traps: [
        {
          bad: 'Ich lege das Buch auf dem Tisch.',
          good: 'Ich lege das Buch auf den Tisch.',
          why: '„legen“ ist eine aktive Bewegung (Wohin?) → Akkusativ!'
        },
        {
          bad: 'Herr Weber stellt dem Stuhl an den Tisch.',
          good: 'Herr Weber stellt den Stuhl an den Tisch.',
          why: '„stellen“ verlangt ein Direktobjekt im Akkusativ („den Stuhl“) — das ändert sich durch „an den Tisch“ nicht!'
        },
        {
          bad: 'Wir gehen im Kino.',
          good: 'Wir gehen ins Kino. / Wir sind im Kino.',
          why: '„gehen“ = Wohin? (in das → ins). „sein“ = Wo? (in dem → im).'
        }
      ]
    },

    'a1-modalverben': {
      customType: 'modalverben',
      kicker: 'Grammatik-System · Modalverben (A1–A2)',
      tabs: [
        'Konjugation (Präsens)',
        'Position im Satz (Satzklammer)',
        'Gebrauch & Bedeutung'
      ],
      konjugation: {
        verbs: [
          { id: 'muessen', inf: 'müssen', vokal: 'ü → u', forms: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], vokalRows: [0, 1, 2], speak: 'müssen: ich muss, du musst, er muss, wir müssen, ihr müsst, sie müssen.' },
          { id: 'koennen', inf: 'können', vokal: 'ö → a', forms: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], vokalRows: [0, 1, 2], speak: 'können: ich kann, du kannst, er kann, wir können, ihr könnt, sie können.' },
          { id: 'duerfen', inf: 'dürfen', vokal: 'ü → a', forms: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], vokalRows: [0, 1, 2], speak: 'dürfen: ich darf, du darfst, er darf, wir dürfen, ihr dürft, sie dürfen.' },
          { id: 'wollen', inf: 'wollen', vokal: 'o → i', forms: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], vokalRows: [0, 1, 2], speak: 'wollen: ich will, du willst, er will, wir wollen, ihr wollt, sie wollen.' },
          { id: 'sollen', inf: 'sollen', vokal: '—', forms: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], vokalRows: [], speak: 'sollen: ich soll, du sollst, er soll, wir sollen, ihr sollt, sie sollen.' },
          { id: 'moechten', inf: '„möchten“', vokal: '—', forms: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], vokalRows: [], speak: 'möchten: ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie möchten.' }
        ],
        persons: [
          { label: 'ich', group: 'sg', noEnd: true },
          { label: 'du', group: 'sg', noEnd: false },
          { label: 'er, sie, es, man', group: 'sg', noEnd: true },
          { label: 'wir', group: 'pl', noEnd: false },
          { label: 'ihr', group: 'pl', noEnd: false },
          { label: 'sie, Sie', group: 'pl', noEnd: false }
        ],
        rules: [
          {
            title: '1. Vokalwechsel im Singular',
            text: 'Bei <strong>müssen</strong> (ü→u), <strong>können</strong> (ö→a), <strong>dürfen</strong> (ü→a) und <strong>wollen</strong> (o→i) wechselt im Singular der Stammvokal. Bei <strong>sollen</strong> und <strong>„möchten“</strong> bleibt der Vokal gleich.'
          },
          {
            title: '2. Keine Endung bei ich & er/sie/es/man',
            text: 'Die <strong>1. und 3. Person Singular sind immer identisch</strong> und haben kein „-e“ und kein „-t“ (ich muss / er muss, ich kann / sie kann, ich möchte / er möchte). Im <strong>Plural</strong> sind alle Modalverben regelmäßig.'
          }
        ]
      },
      satzklammer: {
        rows: [
          {
            pos1: 'Ich',
            modal: 'muss',
            mid: 'morgen um 6 Uhr',
            end: 'aufstehen.',
            tag: 'Standard · Subjekt auf Pos. 1',
            note: 'Das konjugierte Modalverb steht auf Position 2, das zweite Verb im Infinitiv ganz am Satzende.',
            speak: 'Ich muss morgen um 6 Uhr aufstehen.',
            isQuestion: false
          },
          {
            pos1: 'Am Sonntag',
            modal: 'können',
            mid: 'wir zusammen',
            end: 'frühstücken.',
            tag: 'Inversion · Zeitangabe auf Pos. 1',
            note: 'Steht eine Zeitangabe auf Position 1, bleibt das Modalverb fest auf Position 2 — das Subjekt („wir“) rückt direkt dahinter.',
            speak: 'Am Sonntag können wir zusammen frühstücken.',
            isQuestion: false
          },
          {
            pos1: 'Die Kinder',
            modal: 'dürfen',
            mid: 'abends nicht lange',
            end: 'fernsehen.',
            tag: 'Erlaubnis & Negation',
            note: 'Die Negation „nicht“ steht im Mittelfeld; die Satzklammer (dürfen … fernsehen) hält den Satz zusammen.',
            speak: 'Die Kinder dürfen abends nicht lange fernsehen.',
            isQuestion: false
          },
          {
            pos1: 'Meine Schwester',
            modal: 'will',
            mid: 'im Sommer nach Wien',
            end: 'fahren.',
            tag: 'Fester Plan · wollen',
            note: 'Alle weiteren Satzteile (Zeit, Ort, Richtung) stehen im Mittelfeld zwischen Modalverb und Infinitiv.',
            speak: 'Meine Schwester will im Sommer nach Wien fahren.',
            isQuestion: false
          },
          {
            pos1: 'Der Patient',
            modal: 'soll',
            mid: 'viel Wasser',
            end: 'trinken.',
            tag: 'Empfehlung · sollen',
            note: 'Nach Modalverben steht immer der reine Infinitiv OHNE „zu“ am Satzende.',
            speak: 'Der Patient soll viel Wasser trinken.',
            isQuestion: false
          },
          {
            pos1: 'Er',
            modal: 'möchte',
            mid: 'heute Abend ins Kino',
            end: '(gehen).',
            tag: 'Optionaler Infinitiv',
            note: 'Wenn die Handlung aus dem Kontext klar ist (z. B. nach „ins Kino“, „nach Hause“, „auf die Toilette“), ist der Infinitiv nicht obligatorisch.',
            speak: 'Er möchte heute Abend ins Kino gehen.',
            isQuestion: false
          },
          {
            pos1: '—',
            modal: 'Kannst',
            mid: 'du mir bitte kurz',
            end: 'helfen?',
            tag: 'Ja/Nein-Frage · Modalverb auf Pos. 1',
            note: 'In einer Ja/Nein-Frage rückt das Modalverb auf Position 1 — der Infinitiv bleibt trotzdem ganz am Satzende!',
            speak: 'Kannst du mir bitte kurz helfen?',
            isQuestion: true
          }
        ],
        rule: 'Das konjugierte <strong>Modalverb steht auf Position 2</strong> (in Ja/Nein-Fragen auf Position 1), das andere Verb im <strong>Infinitiv am Satzende</strong>. Zusammen bilden sie die <strong>Satzklammer</strong>. Wenn es im Kontext klar ist, ist der Infinitiv nicht obligatorisch.'
      },
      gebrauch: {
        rows: [
          {
            verb: 'müssen',
            badge: 'Pflicht · keine Alternative',
            items: [
              { desc: 'Es gibt keine Alternative (Notwendigkeit / Pflicht).', ex: 'Ich <strong>muss</strong> heute noch einen Bericht schreiben.', speak: 'Ich muss heute noch einen Bericht schreiben.' },
              { desc: 'Dringendes Bedürfnis (Infinitiv oft optional).', ex: 'Entschuldigung, ich <strong>muss</strong> kurz auf die Toilette (gehen).', speak: 'Entschuldigung, ich muss kurz auf die Toilette gehen.' }
            ]
          },
          {
            verb: 'können',
            badge: '3 Bedeutungen',
            items: [
              { desc: '<strong>1. Fähigkeit:</strong> Ich habe das gelernt.', ex: 'Lina <strong>kann</strong> sehr gut Deutsch und Englisch (sprechen).', speak: 'Lina kann sehr gut Deutsch und Englisch sprechen.' },
              { desc: '<strong>2. Möglichkeit:</strong> Es gibt die Chance / Gelegenheit.', ex: 'In diesem Café <strong>kann</strong> man ruhig arbeiten.', speak: 'In diesem Café kann man ruhig arbeiten.' },
              { desc: '<strong>3. Erlaubnis (Alltag):</strong> Es ist nicht verboten.', ex: 'Hier <strong>kann</strong> man kostenlos parken.', speak: 'Hier kann man kostenlos parken.' }
            ]
          },
          {
            verb: 'nicht dürfen / dürfen',
            badge: 'Verbot vs. Erlaubnis',
            items: [
              { desc: '<strong>nicht dürfen:</strong> Es ist verboten!', ex: 'Im Museum <strong>dürfen</strong> Sie <strong>nicht</strong> fotografieren.', speak: 'Im Museum dürfen Sie nicht fotografieren.' },
              { desc: '<strong>dürfen:</strong> Es ist erlaubt.', ex: 'Am Wochenende <strong>dürfen</strong> die Kinder länger aufbleiben.', speak: 'Am Wochenende dürfen die Kinder länger aufbleiben.' }
            ]
          },
          {
            verb: '„möchten“ vs. wollen',
            badge: 'Höflich vs. direkt',
            items: [
              { desc: '<strong>„möchten“:</strong> Höflicher Wunsch (Standard im Restaurant / Geschäft).', ex: 'Ich <strong>möchte</strong> bitte einen Tee (trinken).', speak: 'Ich möchte bitte einen Tee trinken.' },
              { desc: '<strong>wollen:</strong> Direkter Wunsch oder fester Plan. <em>(Nicht höflich, wenn man etwas von einer Person möchte!)</em>', ex: 'Wir <strong>wollen</strong> nächstes Jahr eine Reise machen.', speak: 'Wir wollen nächstes Jahr eine Reise machen.' }
            ]
          },
          {
            verb: 'sollen',
            badge: '2 Bedeutungen',
            items: [
              { desc: '<strong>1. Angebot / Frage:</strong> „Möchtest du, dass ich …?“ (nur in Fragen).', ex: '<strong>Soll</strong> ich dir einen Kaffee machen?', speak: 'Soll ich dir einen Kaffee machen?' },
              { desc: '<strong>2. Auftrag / Empfehlung von anderen:</strong> Eine andere Person sagt „Sie müssen …“ und ich erzähle das weiter.', ex: 'Die Ärztin sagt, ich <strong>soll</strong> viel schlafen und <strong>soll</strong> nicht arbeiten.', speak: 'Die Ärztin sagt, ich soll viel schlafen und soll nicht arbeiten.' }
            ]
          }
        ],
        contrasts: [
          {
            title: 'Wichtiger Unterschied: nicht dürfen ≠ nicht müssen',
            leftLabel: 'nicht dürfen = Verbot',
            leftSent: 'Hier <strong>darfst</strong> du nicht parken.',
            leftNote: 'Es ist verboten! (Schild: Parkverbot)',
            rightLabel: 'nicht müssen = keine Pflicht',
            rightSent: 'Hier <strong>musst</strong> du nicht parken.',
            rightNote: 'Es ist nicht nötig / freiwillig (du hast die Wahl).'
          },
          {
            title: 'Höflichkeit: „möchten“ vs. wollen',
            leftLabel: '„möchten“ = höflich',
            leftSent: 'Ich <strong>möchte</strong> bitte einen Kaffee.',
            leftNote: 'Ideal im Café, Restaurant oder bei Bitten an Personen.',
            rightLabel: 'wollen = direkt / Plan',
            rightSent: 'Ich <strong>will</strong> im Sommer nach Berlin fahren.',
            rightNote: 'Für eigene Pläne gut — bei Bitten an andere wirkt es unhöflich!'
          }
        ]
      },
      trapsTitle: 'Typische Fehler bei Modalverben',
      traps: [
        {
          bad: 'Er kannt gut Deutsch sprechen.',
          good: 'Er kann gut Deutsch sprechen.',
          why: 'Bei Modalverben hat die 3. Person Singular KEIN „-t“ — sie ist immer gleich wie „ich“!'
        },
        {
          bad: 'Hier musst du nicht rauchen. (Verbot gemeint)',
          good: 'Hier darfst du nicht rauchen.',
          why: '„nicht müssen“ = keine Pflicht (freiwillig). Verbot heißt IMMER „nicht dürfen“!'
        },
        {
          bad: 'Ich will zu gehen nach Hause.',
          good: 'Ich will nach Hause gehen.',
          why: 'Nach Modalverben steht der reine Infinitiv OHNE „zu“ ganz am Satzende!'
        }
      ]
    },

    'a2-positions-direktional': {
      kicker: 'Visuelles Verstehen · Blickwinkel des Sprechers (her vs. hin)',
      scenes: [
        {
          tab: 'her · ZU mir hin (herein)',
          img: 'assets/img/grammatik/hinher-1-her.jpg',
          alt: 'Mia tritt lächelnd und winkend durch die geöffnete Wohnungstür nach innen auf den Betrachter zu.',
          speaker: 'Du bist DRINNEN',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Hallo Mia! Komm bitte <span class="gv-hl">herein</span> (Alltag: <span class="gv-hl">rein</span>)!',
          speakText: 'Hallo Mia! Komm bitte herein!',
          tag: '1 · her = Bewegung ZUM Sprecher hin',
          caption: 'Stehst du innen und jemand kommt auf dich zu, benutzt du „her-“ (herein, herauf, herunter). In der Alltagssprache kürzt man oft zu „rein / rauf / runter“!',
          svg:
            '<defs><marker id="gvHerArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<path class="gv-arrow-dash" d="M 520 260 Q 435 280 356 260" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 520 260 Q 435 280 356 260" fill="none" stroke="#23498a" stroke-width="4.5" stroke-linecap="round" marker-end="url(#gvHerArr)"/>' +
            '<rect x="176" y="242" width="164" height="32" rx="16" fill="#23498a"/>' +
            '<text x="258" y="263" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">← her · zu mir</text>'
        },
        {
          tab: 'hin · VON mir weg (hinauf)',
          img: 'assets/img/grammatik/hinher-2-hin.jpg',
          alt: 'Lukas geht von hinten gesehen mit Rucksack eine helle Holztreppe nach oben weg.',
          speaker: 'Du schaust hinterher',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Lukas geht die Treppe <span class="gv-hl">hinauf</span> (Alltag: <span class="gv-hl">rauf</span>)!',
          speakText: 'Lukas geht die Treppe hinauf!',
          tag: '2 · hin = Bewegung VOM Sprecher weg',
          caption: 'Bewegt sich jemand von deinem Standpunkt weg (nach oben, nach draußen, nach drüben), benutzt du „hin-“ (hinauf, hinaus, hinein)!',
          svg:
            '<defs><marker id="gvHinArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<path class="gv-arrow-dash" d="M 410 305 Q 485 245 552 175" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 410 305 Q 485 245 552 175" fill="none" stroke="#23498a" stroke-width="4.5" stroke-linecap="round" marker-end="url(#gvHinArr)"/>' +
            '<rect x="234" y="294" width="166" height="32" rx="16" fill="#23498a"/>' +
            '<text x="317" y="315" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">hin ↗ · von mir weg</text>'
        }
      ],
      tableTitle: 'Position (Wo?) vs. Richtung (Wohin?) auf einen Blick',
      tableHead: ['Position (Wo?)', 'Richtung zum Sprecher (her-)', 'Richtung weg (hin-)', 'Alltag (kurz)'],
      tableRows: [
        ['<strong>drinnen</strong>', 'herein', 'hinein', '<strong>rein</strong>'],
        ['<strong>draußen</strong>', 'heraus', 'hinaus', '<strong>raus</strong>'],
        ['<strong>oben</strong>', 'herauf', 'hinauf', '<strong>rauf</strong>'],
        ['<strong>unten</strong>', 'herunter', 'hinunter', '<strong>runter</strong>']
      ],
      trapsTitle: 'Typische Fehler bei hin & her',
      traps: [
        {
          bad: 'Ich warte draußen. Komm bitte hinein! (du bist draußen)',
          good: 'Ich warte draußen. Komm bitte heraus (raus)!',
          why: 'Wer draußen steht, ruft „heraus / raus“ — die Bewegung kommt auf den Sprecher zu!'
        },
        {
          bad: 'Wo gehst du hin? — Ich bin rein.',
          good: 'Wohin gehst du? — Ich bin drinnen. / Ich gehe rein.',
          why: '„drinnen / draußen / oben / unten“ = Position (Wo?). „rein / raus / rauf / runter“ = Richtung (Wohin?)!'
        },
        {
          bad: 'Komm bitte hin!',
          good: 'Komm bitte her! / Geh bitte hin!',
          why: '„kommen“ passt zu „her“ (zu mir). „gehen“ passt zu „hin“ (weg von mir)!'
        }
      ]
    },

  };

  const IMG_V = '?v=20261202u';

  function hasTopic(id) {
    return !!VISUAL_TOPICS[id];
  }

  const FORMULA_HEROES = {
  "a1-modalverben": {
    "kicker": "Formel & Gesamtsystem · Modalverben (A1–A2)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">Modalverb</span></strong><em>Pos. 2 · konjugiert</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part\"><strong>…</strong><em>Mittelfeld</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part is-p2\"><strong>Infinitiv</strong><em>Satzende (ohne zu!)</em></span>",
    "desc": "Modalverben zeigen Pflicht, Fähigkeit, Erlaubnis, Wunsch oder Auftrag — und öffnen immer eine Satzklammer.",
    "cols": [
      {
        "head": "1 · Konjugation (Präsens)",
        "items": [
          "Im Singular: <strong class=\"is-r\">ich = er/sie/es</strong> (ohne -e / -t!)",
          "Vokalwechsel im Singular bei <em>müssen, können, dürfen, wollen</em>",
          "Im Plural (<em>wir, ihr, sie/Sie</em>) immer regelmäßig"
        ]
      },
      {
        "head": "2 · Die 6 Modalverben",
        "items": [
          "<strong class=\"is-h\">müssen</strong> (Pflicht) · <strong class=\"is-s\">können</strong> (Fähigkeit/Chance)",
          "<strong class=\"is-r\">nicht dürfen</strong> (Verbot!) ≠ <strong class=\"is-a\">nicht müssen</strong> (keine Pflicht)",
          "<strong>möchten</strong> (höflich) vs. <strong>wollen</strong> (direkt) · <strong>sollen</strong> (Auftrag/Frage)"
        ]
      },
      {
        "head": "3 · Satztypen",
        "items": [
          "<strong>Aussage:</strong> Ich <strong class=\"is-h\">muss</strong> früh <strong class=\"is-r\">aufstehen</strong>.",
          "<strong>W-Frage:</strong> Wann <strong class=\"is-h\">musst</strong> du <strong class=\"is-r\">aufstehen</strong>?",
          "<strong>Ja/Nein:</strong> <strong class=\"is-h\">Kannst</strong> du mir <strong class=\"is-r\">helfen</strong>? <em>(Pos. 1!)</em>"
        ]
      }
    ]
  },
  "a1-satzstruktur": {
    "kicker": "Formel & Gesamtsystem · Verbposition & Satzklammer (A1–A2)",
    "formulaHtml": "<span class=\"gvp-eq-part\"><strong><span class=\"is-a\">Pos. 1</span></strong><em>1 Satzglied</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">Verb 1</span></strong><em>Pos. 2 · FEST!</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part\"><strong>Mittelfeld</strong><em>Rest</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part is-p2\"><strong>Verb 2 / Präfix</strong><em>Satzende</em></span>",
    "desc": "Im deutschen Hauptsatz ist Position 2 der feste Anker — egal ob Subjekt, Zeit oder Ort auf Position 1 steht.",
    "cols": [
      {
        "head": "1 · Position 2 & Inversion",
        "items": [
          "Auf Pos. 1 steht genau <strong>EIN</strong> Satzglied (Subjekt, Zeit oder Ort).",
          "Rückt <strong class=\"is-a\">Zeit/Ort</strong> auf Pos. 1, rutscht das <u>Subjekt</u> direkt hinter das Verb ins Mittelfeld."
        ]
      },
      {
        "head": "2 · Satzklammer (3 Typen)",
        "items": [
          "<strong>Trennbar:</strong> Ich <strong class=\"is-h\">kaufe</strong> heute <strong class=\"is-r\">ein</strong>.",
          "<strong>Modalverb:</strong> Wir <strong class=\"is-h\">wollen</strong> ans Meer <strong class=\"is-r\">fahren</strong>.",
          "<strong>Perfekt:</strong> Er <strong class=\"is-h\">hat</strong> viel <strong class=\"is-r\">gelernt</strong>."
        ]
      },
      {
        "head": "3 · Fragen & Pos. 0",
        "items": [
          "<strong>W-Frage:</strong> <strong class=\"is-a\">Wann</strong> <strong class=\"is-h\">kaufst</strong> du <strong class=\"is-r\">ein</strong>? (Verb Pos. 2)",
          "<strong>Ja/Nein-Frage:</strong> <strong class=\"is-h\">Kaufst</strong> du <strong class=\"is-r\">ein</strong>? (Verb Pos. 1!)",
          "<strong>Pos. 0</strong> (<em>und, aber, oder, denn, sondern</em>) zählt nicht mit!"
        ]
      }
    ]
  },
  "a1-negation": {
    "kicker": "Formel & Gesamtsystem · Negation: kein vs. nicht (A1–A2)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">kein-</span></strong><em>Nomen mit ein / ∅</em></span><span class=\"gvp-eq-op\">vs.</span><span class=\"gvp-eq-part is-p2\"><strong>nicht</strong><em>Verb · Adj. · der / mein</em></span>",
    "desc": "Zwei Negationswörter, klare Arbeitsteilung: „kein-“ verneint unbestimmte Nomen, „nicht“ verneint alles andere.",
    "cols": [
      {
        "head": "1 · Wann kein-?",
        "items": [
          "Vor Nomen mit <em>ein/eine</em> oder Nullartikel <em>∅</em> (<em>kein Auto, keinen Kaffee, keine Zeit</em>).",
          "Endungen wie <em>ein-</em> + zusätzlich Plural (<em>keine / keinen</em>)."
        ]
      },
      {
        "head": "2 · Wann nicht?",
        "items": [
          "Bei Verben, Adjektiven, Adverbien, Ortsangaben.",
          "Vor Nomen mit bestimmtem Artikel (<em>den Mann nicht</em>) oder Possessiv (<em>mein Auto nicht</em>)."
        ]
      },
      {
        "head": "3 · Position von nicht",
        "items": [
          "Satznegation: am Satzende (<em>Ich verstehe das <strong class=\"is-r\">nicht</strong>.</em>)",
          "In der Satzklammer: VOR Verb 2 / Präfix (<em>Er kann <strong class=\"is-r\">nicht</strong> kommen.</em>)"
        ]
      }
    ]
  },
  "a1-nom-akk": {
    "kicker": "Formel & Gesamtsystem · Nominativ & Akkusativ (A1)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">Nominativ (Wer?)</span></strong><em>Subjekt</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part\"><strong>Verb</strong><em>Pos. 2</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part is-p2\"><strong>Akkusativ (Wen/Was?)</strong><em>nur mask. -n!</em></span>",
    "desc": "Im Deutschen zeigt der Artikel (der vs. den) die Satzrolle — im Akkusativ ändert sich NUR maskulin!",
    "cols": [
      {
        "head": "1 · Die 1-Zeilen-Regel",
        "items": [
          "Nur <strong class=\"is-r\">maskulin</strong> ändert sich: <em>der → den · ein → einen · kein → keinen · mein → meinen</em>.",
          "Neutral, feminin und Plural bleiben 100 % gleich!"
        ]
      },
      {
        "head": "2 · Verben",
        "items": [
          "<strong>IMMER Nominativ:</strong> <em>sein, werden, bleiben, heißen</em>.",
          "<strong>Akkusativ (~90 %):</strong> <em>haben, brauchen, suchen, kaufen, nehmen, sehen, es gibt</em>."
        ]
      }
    ]
  },
  "a1-artikel-best-unbest": {
    "kicker": "Formel & Gesamtsystem · Bestimmt · Unbestimmt · Nullartikel (A1)",
    "formulaHtml": "<span class=\"gvp-eq-part\"><strong><span class=\"is-a\">1. ein / eine</span></strong><em>neu im Gespräch</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">2. der / die / das</span></strong><em>schon bekannt</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part is-p2\"><strong>3. ∅ (kein Artikel)</strong><em>Beruf · Stoff · Plural</em></span>",
    "desc": "Artikel zeigen Bekanntheit, Genus und Kasus — bei Berufen, unzählbaren Stoffen und unbestimmtem Plural entfällt der Artikel.",
    "cols": [
      {
        "head": "1 · Gesprächsfluss",
        "items": [
          "Erste Nennung = <strong class=\"is-a\">ein/eine/einen</strong> (egal welches).",
          "Zweite Nennung = <strong class=\"is-h\">der/die/das/den</strong> (genau dieses Ding)."
        ]
      },
      {
        "head": "2 · Dativ-Merkwort",
        "items": [
          "<strong>m – m – r – n</strong>: mask. <em>dem</em>, neutr. <em>dem</em>, fem. <em>der</em>, Plural <em>den + -n</em>."
        ]
      },
      {
        "head": "3 · Nullartikel (∅)",
        "items": [
          "Berufe (<em>Sie ist ∅ Ärztin</em>), Getränke/Stoffe (<em>∅ Kaffee</em>), unbest. Plural (<em>∅ Blumen</em>), Städte/Länder."
        ]
      }
    ]
  },
  "a1-nomen-artikel": {
    "kicker": "Formel & Gesamtsystem · Genus (der · die · das), Komposita & Plural (A1)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">der</span> · <span class=\"is-r\">die</span> · <span class=\"is-s\">das</span></strong><em>immer mit Nomen lernen</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part\"><strong><span class=\"is-a\">Kompositum</span></strong><em>letztes Wort gewinnt!</em></span>",
    "desc": "Jedes deutsche Nomen hat ein festes Genus — bei zusammengesetzten Nomen bestimmt immer das letzte Wort Artikel und Plural.",
    "cols": [
      {
        "head": "1 · Sichere Endungen",
        "items": [
          "<strong class=\"is-h\">der:</strong> -er, -ling, -ismus, -or, Tage/Monate",
          "<strong class=\"is-r\">die:</strong> -ung, -heit, -keit, -schaft, -ion, -tät",
          "<strong class=\"is-s\">das:</strong> -chen, -lein, -ment, -um, Verben als Nomen"
        ]
      },
      {
        "head": "2 · Komposita & Plural",
        "items": [
          "<em>der Tisch + <strong class=\"is-r\">die</strong> Lampe → <strong class=\"is-r\">die</strong> Tischlampe</em>.",
          "5 Pluralmuster: <em>-(e)n, -e, -er, -s, ∅/Umlaut</em> (Artikel im Plural Nom./Akk. immer <strong>die</strong>)."
        ]
      }
    ]
  },
  "a1-kasus-training": {
    "kicker": "Formel & Gesamtsystem · Nominativ · Akkusativ · Dativ (A1–A2)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">Wer? (Nom.)</span></strong><em>Subjekt</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part\"><strong><span class=\"is-s\">Wem? (Dat.)</span></strong><em>Person / Empfänger</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part is-p2\"><strong>Wen/Was? (Akk.)</strong><em>Sache</em></span>",
    "desc": "Das Kasus-Dreieck klärt alle drei Fälle im Satz — Dativ-Formel „m – m – r – n“ und feste Reihenfolge bei Nomen vs. Pronomen.",
    "cols": [
      {
        "head": "1 · Artikel-Schlüssel",
        "items": [
          "<strong>Akkusativ:</strong> nur maskulin ändert sich (<em>der → den</em>).",
          "<strong>Dativ (m–m–r–n):</strong> <em>dem · dem · der · den (+ -n am Nomen)</em>."
        ]
      },
      {
        "head": "2 · Reihenfolge im Satz",
        "items": [
          "2 Nomen: <strong class=\"is-s\">Dativ</strong> vor <strong class=\"is-r\">Akkusativ</strong> (<em>dem Freund das Buch</em>).",
          "2 Pronomen: <strong class=\"is-r\">Akkusativ</strong> vor <strong class=\"is-s\">Dativ</strong> (<em>es ihm</em>)."
        ]
      }
    ]
  },
  "a1-personalpronomen": {
    "kicker": "Formel & Gesamtsystem · Personalpronomen (Nom. · Akk. · Dat.)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">ich / du / er</span></strong><em>Nominativ</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part is-p2\"><strong>mich / dich / ihn</strong><em>Akkusativ</em></span><span class=\"gvp-eq-op\">→</span><span class=\"gvp-eq-part\"><strong><span class=\"is-s\">mir / dir / ihm</span></strong><em>Dativ</em></span>",
    "desc": "Personalpronomen ersetzen Personen UND Dinge nach ihrem grammatischen Artikel (der → er, die → sie, das → es).",
    "cols": [
      {
        "head": "1 · Merkhilfen",
        "items": [
          "<strong>wir → uns</strong> und <strong>ihr → euch</strong> sind in Akk. & Dat. identisch.",
          "<strong>sie (Sg.) → ihr</strong> · <strong>sie (Pl.) → ihnen</strong> · <strong>Sie → Ihnen</strong> (groß!)."
        ]
      },
      {
        "head": "2 · Sachen ersetzen",
        "items": [
          "<em>der Kaffee → er / ihn / ihm</em> · <em>die Tasche → sie / sie / ihr</em> · <em>das Buch → es / es / ihm</em>."
        ]
      }
    ]
  },
  "a1-possessiv": {
    "kicker": "Formel & Gesamtsystem · Possessivartikel (2-Schritte-Prinzip)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">1. Besitzer → Stamm</span></strong><em>sein- / ihr- / unser-</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part is-p2\"><strong>2. Nomen → Endung</strong><em>wie kein- (- / -e / -en / -em / -er)</em></span>",
    "desc": "Stamm und Endung werden getrennt bestimmt: Erst wer etwas besitzt, dann Genus & Kasus des Nomens dahinter.",
    "cols": [
      {
        "head": "1 · Häufigste Falle",
        "items": [
          "<strong>er/es → <span class=\"is-h\">sein-</span></strong> (<em>Lukas liebt seine Schwester</em>).",
          "<strong>sie (Sg.) → <span class=\"is-r\">ihr-</span></strong> (<em>Mia liebt ihren Bruder</em>)."
        ]
      },
      {
        "head": "2 · Sonderform euer",
        "items": [
          "Vor Endungen fällt das zweite „e“ weg: <em>euer Buch → <strong class=\"is-a\">eure</strong> Tasche, <strong class=\"is-a\">euren</strong> Vater</em>."
        ]
      }
    ]
  },
  "a2-welche-diese": {
    "kicker": "Formel & Gesamtsystem · welche- & diese- (A2)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">welch-</span> / <span class=\"is-r\">dies-</span></strong><em>Stamm</em></span><span class=\"gvp-eq-op\">+</span><span class=\"gvp-eq-part\"><strong><span class=\"is-a\">Endung wie der / die / das</span></strong><em>-er · -es · -e · -en · -em</em></span>",
    "desc": "Fragewort „welch-“ und Hinweiswort „dies-“ (sowie „jed-“) übernehmen exakt die Endungen des bestimmten Artikels.",
    "cols": [
      {
        "head": "1 · Frage = Antwort",
        "items": [
          "<em>de<strong class=\"is-h\">r</strong> Rock → Welch<strong class=\"is-h\">er</strong>? Dies<strong class=\"is-h\">er</strong>!</em>",
          "<em>de<strong class=\"is-r\">n</strong> Kuchen → Welch<strong class=\"is-r\">en</strong>? Dies<strong class=\"is-r\">en</strong>!</em>",
          "<em>de<strong class=\"is-s\">m</strong> Bus → Mit welch<strong class=\"is-s\">em</strong>? Mit dies<strong class=\"is-s\">em</strong>!</em>"
        ]
      },
      {
        "head": "2 · Ohne Nomen",
        "items": [
          "Ist das Nomen aus dem Kontext klar, stehen <em>welcher / dieser</em> allein als Pronomen."
        ]
      }
    ]
  },
  "a2-reflexiv": {
    "kicker": "Formel & Gesamtsystem · Reflexivpronomen (Akkusativ vs. Dativ)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">1 Objekt → Akk.</span></strong><em>mich · dich · sich</em></span><span class=\"gvp-eq-op\">vs.</span><span class=\"gvp-eq-part is-p2\"><strong>2 Objekte → Dat.</strong><em>mir · dir · sich</em></span>",
    "desc": "Subjekt und Objekt sind dieselbe Person — nur bei „ich“ (mich → mir) und „du“ (dich → dir) unterscheiden sich Akkusativ und Dativ!",
    "cols": [
      {
        "head": "1 · Die 2-Objekte-Regel",
        "items": [
          "Kein 2. Objekt: <em>Ich wasche <strong class=\"is-h\">mich</strong>.</em>",
          "Mit 2. Objekt (Körperteil/Sache): <em>Ich wasche <strong class=\"is-r\">mir</strong> die Hände.</em>"
        ]
      },
      {
        "head": "2 · 3. Person & Perfekt",
        "items": [
          "Für <em>er/sie/es/sie/Sie</em> immer <strong>sich</strong> (niemals ihn/ihr).",
          "Perfekt aller reflexiven Verben IMMER mit <strong>haben</strong>!"
        ]
      }
    ]
  },
  "a2-praepositionen": {
    "kicker": "Formel & Gesamtsystem · Feste Präpositionen A1–A2 (Akk. & Dat.)",
    "formulaHtml": "<span class=\"gvp-eq-part is-p2\"><strong>Akkusativ (FUDOGE)</strong><em>für · um · durch · ohne · gegen</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-s\">Dativ (7 Kernpräp.)</span></strong><em>aus · bei · mit · nach · seit · von · zu</em></span>",
    "desc": "Feste Präpositionen bestimmen den Kasus automatisch — bei Orten unterscheidet man klar Wohin? (nach/in/zu) und Woher? (aus/von).",
    "cols": [
      {
        "head": "1 · Kurzformen",
        "items": [
          "Dativ: <em>beim (bei dem), vom (von dem), zum (zu dem), zur (zu der)</em>.",
          "Akkusativ: <em>fürs (für das), ums (um das)</em>."
        ]
      },
      {
        "head": "2 · Wohin? ↔ Woher?",
        "items": [
          "<strong>nach / in</strong> (Wohin?) ↔ <strong>aus</strong> (Woher?)",
          "<strong>zu</strong> (Personen/Arzt/Arbeit) ↔ <strong>von</strong> (Woher?)"
        ]
      }
    ]
  },
  "a2-verben-akk-dat": {
    "kicker": "Formel & Gesamtsystem · Verben mit Dativ & Akkusativ (A2)",
    "formulaHtml": "<span class=\"gvp-eq-part\"><strong><span class=\"is-s\">Reine Dativ-Verben</span></strong><em>helfen · danken · gehören</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">2 Objekte:</span> <span class=\"is-s\">Dativ (Person)</span> + <span class=\"is-r\">Akkusativ (Sache)</span></strong><em>geben · schenken · erklären</em></span>",
    "desc": "Das Verb entscheidet, welche Ergänzungen ein Satz braucht: reine Dativ-Verben oder Verben mit Empfänger (Dativ) + Sache (Akkusativ).",
    "cols": [
      {
        "head": "1 · Reine Dativ-Verben",
        "items": [
          "<em>helfen, danken, gehören, passen, stehen, schmecken, gefallen, antworten, gratulieren</em>."
        ]
      },
      {
        "head": "2 · Wortstellung",
        "items": [
          "<strong>N-D-A:</strong> 2 Nomen → Dativ vor Akkusativ.",
          "<strong>P-A-D:</strong> 2 Pronomen → Akkusativ vor Dativ (<em>es mir</em>)."
        ]
      }
    ]
  },
  "a1-zeitangaben": {
    "kicker": "Formel & Gesamtsystem · Zeitangaben: um · am · im & Uhrzeit (A1)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">um</span></strong><em>Uhrzeit</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part\"><strong><span class=\"is-s\">am</span></strong><em>Tag · Datum · Wochenende</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part is-p2\"><strong>im</strong><em>Monat · Jahreszeit</em></span>",
    "desc": "Von der kleinsten zur größten Zeiteinheit: um (Uhr) → am (Tag) → im (Monat/Jahreszeit). Ausnahmen: in der Nacht & Jahreszahlen ohne „in“.",
    "cols": [
      {
        "head": "1 · Wichtige Ausnahmen",
        "items": [
          "<strong>in der Nacht</strong> (nicht „am Nacht“!).",
          "Jahreszahlen: <strong>2026</strong> oder <strong>im Jahr 2026</strong> (niemals „in 2026“!)."
        ]
      },
      {
        "head": "2 · Dauer & Uhrzeit",
        "items": [
          "<strong>vor + Dat.</strong> (Vergangenheit) vs. <strong>in + Dat.</strong> (Zukunft) · <strong>seit + Dat.</strong> (Präsens!).",
          "<strong>halb drei = 14:30</strong> (halbe Stunde VOR 3!)."
        ]
      }
    ]
  },
  "a1-zahlen": {
    "kicker": "Formel & Gesamtsystem · Kardinal- & Ordinalzahlen (A1)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-h\">24 = vier·und·zwanzig</span></strong><em>Einer VOR Zehner (ab 21)</em></span><span class=\"gvp-eq-op\">·</span><span class=\"gvp-eq-part is-p2\"><strong>1.–19. (+ -te) · ab 20. (+ -ste)</strong><em>am / im → + -n!</em></span>",
    "desc": "Ab 21 liest das Deutsche von rechts nach links (Einer + und + Zehner). Daten und Stockwerke nutzen immer Ordinalzahlen mit Punkt.",
    "cols": [
      {
        "head": "1 · 4 unregelmäßige Ordinalzahlen",
        "items": [
          "<strong>1. der erste</strong> · <strong>3. der dritte</strong> · <strong>7. der siebte</strong> · <strong>8. der achte</strong>."
        ]
      },
      {
        "head": "2 · Datum & Jahre",
        "items": [
          "<em>Heute ist der dritte Mai</em> (Nom.) vs. <em>Am dritten Mai</em> (Dat. + -n!).",
          "Bis 1999 in Hundertern (<em>1998 = neunzehnhundert…</em>), ab 2000 mit <em>zweitausend</em>."
        ]
      }
    ]
  },
  "a2-wechselpraep": {
    "kicker": "Formel & Gesamtsystem · Die 9 Wechselpräpositionen (A2)",
    "formulaHtml": "<span class=\"gvp-eq-part is-p2\"><strong>Wohin? (Bewegung →) = Akkusativ</strong><em>legen · stellen · setzen · hängen</em></span><span class=\"gvp-eq-op\">vs.</span><span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-s\">Wo? (Ruhe ●) = Dativ</span></strong><em>liegen · stehen · sitzen · hängen</em></span>",
    "desc": "Die 9 Wechselpräpositionen (in, an, auf, über, unter, vor, hinter, neben, zwischen) wechseln den Kasus je nach Bewegung oder Position.",
    "cols": [
      {
        "head": "1 · Die 9 Präpositionen",
        "items": [
          "<strong>in · an · auf · über · unter · vor · hinter · neben · zwischen</strong>",
          "Kurzformen: <em>ins (in das), ans (an das)</em> vs. <em>im (in dem), am (an dem)</em>."
        ]
      },
      {
        "head": "2 · Häufige Denkregel",
        "items": [
          "Verb-Objekt (z. B. <em>den Stuhl</em> bei <em>stellen</em>) und Präposition (<em>an den Tisch</em>) sind unabhängig — 2× Akkusativ ist völlig normal!"
        ]
      }
    ]
  },
  "a2-positions-direktional": {
    "kicker": "Formel & Gesamtsystem · Positions- & Direktionaladverbien (hin · her)",
    "formulaHtml": "<span class=\"gvp-eq-part is-aux\"><strong><span class=\"is-s\">her- (ZUM Sprecher ←)</span></strong><em>herein · heraus · hierher</em></span><span class=\"gvp-eq-op\">vs.</span><span class=\"gvp-eq-part is-p2\"><strong>hin- (WEG vom Sprecher →)</strong><em>hinein · hinaus · dorthin</em></span>",
    "desc": "Entscheidend ist der Blickwinkel des Sprechers (her = zu mir, hin = weg von mir) sowie Position (Wo?: draußen) vs. Richtung (Wohin?: raus).",
    "cols": [
      {
        "head": "1 · Wo? (Position) vs. Wohin?",
        "items": [
          "<strong>Wo?</strong> drinnen, draußen, oben, unten, da, dort.",
          "<strong>Wohin?</strong> rein, raus, rauf, runter, dahin, dorthin."
        ]
      },
      {
        "head": "2 · Häufige Falle",
        "items": [
          "✗ <em>Ich gehe draußen.</em> → ✓ <em>Ich gehe <strong class=\"is-r\">raus</strong></em> (aber: <em>Ich bin <strong class=\"is-s\">draußen</strong></em>)."
        ]
      }
    ]
  }
};

  function renderFormulaHero(topicId, esc) {
    const h = FORMULA_HEROES[topicId];
    if (!h) return '';
    const colCnt = (h.cols && h.cols.length) || 2;
    return (
      '<div class="gvp-system-hero gvp-hero-compact">' +
        '<span class="gvp-formula-kicker">' + esc(h.kicker) + '</span>' +
        '<div class="gvp-formula-eq gvp-eq-md">' + h.formulaHtml + '</div>' +
        '<p class="gvp-formula-desc">' + esc(h.desc) + '</p>' +
        (h.cols && h.cols.length
          ? '<div class="gvp-sys-grid' + (colCnt === 2 ? ' is-two' : '') + '">' +
              h.cols.map(c =>
                '<div class="gvp-sys-col">' +
                  '<div class="gvp-sys-head">' + esc(c.head) + '</div>' +
                  '<ul class="gvp-sys-list">' + c.items.map(it => '<li>' + it + '</li>').join('') + '</ul>' +
                '</div>'
              ).join('') +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderModalverben(g, data, esc, opts) {
    const tabIdx = Math.min(Math.max(st.modalTab || 0, 0), data.tabs.length - 1);
    const totalUeb = (opts && opts.totalUeb) || 0;
    const praxisCount = (opts && opts.praxisCount) || 0;

    let tabBody = '';

    if (tabIdx === 0) {
      const k = data.konjugation;
      const flt = st.modalFilter || 'all';
      const filters = [
        { id: 'all', label: 'Alle Besonderheiten' },
        { id: 'vokal', label: 'Vokalwechsel (Singular)' },
        { id: 'endung', label: 'ich = er/sie/es (keine Endung)' },
        { id: 'plural', label: 'Plural (regelmäßig)' }
      ];

      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Konjugation der 6 Modalverben im Präsens</h3>' +
              '<p class="gvm-card-sub">Klicke auf einen Filter, um Vokalwechsel und Endungen gezielt sichtbar zu machen, oder auf 🔊 für die Aussprache.</p>' +
            '</div>' +
            '<div class="gvm-filter-bar" role="tablist" aria-label="Grammatik-Fokus wählen">' +
              filters.map(f =>
                '<button type="button" class="gvm-filter-btn' + (flt === f.id ? ' is-active' : '') + '" data-gvm-filter="' + f.id + '">' +
                  esc(f.label) +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>' +

          '<div class="gvm-table-scroll">' +
            '<table class="gvm-conj-table">' +
              '<thead>' +
                '<tr>' +
                  '<th class="gvm-col-person">Person</th>' +
                  k.verbs.map(v =>
                    '<th>' +
                      '<div class="gvm-vhead">' +
                        '<span class="gvm-vhead-inf">' + esc(v.inf) + '</span>' +
                        '<button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(v.speak) + '" title="Konjugation anhören" aria-label="' + esc(v.inf) + ' anhören">🔊</button>' +
                      '</div>' +
                      '<span class="gvm-vhead-vokal' + (v.vokal !== '—' ? ' has-change' : '') + '">' +
                        (v.vokal !== '—' ? esc(v.vokal) : 'kein Wechsel') +
                      '</span>' +
                    '</th>'
                  ).join('') +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                k.persons.map((p, rIdx) => {
                  const rowCls = ['gvm-row-' + p.group];
                  if (p.noEnd && (flt === 'all' || flt === 'endung')) rowCls.push('is-noend-row');
                  if (p.group === 'pl' && flt === 'plural') rowCls.push('is-plural-focus');
                  if (p.group === 'sg' && flt === 'plural') rowCls.push('is-dim');
                  if (p.group === 'pl' && (flt === 'vokal' || flt === 'endung')) rowCls.push('is-dim');
                  return (
                    '<tr class="' + rowCls.join(' ') + '">' +
                      '<td class="gvm-person-cell">' +
                        '<span>' + esc(p.label) + '</span>' +
                        (p.noEnd ? '<span class="gvm-end-tag" title="Keine Endung (-e / -t)">∅</span>' : '') +
                      '</td>' +
                      k.verbs.map(v => {
                        const hasVokal = v.vokalRows.indexOf(rIdx) !== -1;
                        const cellCls = [];
                        if (flt === 'all') {
                          if (hasVokal) cellCls.push('is-vokal');
                          else if (p.noEnd) cellCls.push('is-noend');
                        } else if (flt === 'vokal') {
                          cellCls.push(hasVokal ? 'is-vokal' : 'is-dim');
                        } else if (flt === 'endung') {
                          cellCls.push(p.noEnd ? 'is-noend-strong' : 'is-dim');
                        } else if (flt === 'plural') {
                          if (p.group === 'pl') cellCls.push('is-plural-cell');
                        }
                        return '<td class="' + cellCls.join(' ') + '">' + esc(v.forms[rIdx]) + '</td>';
                      }).join('') +
                    '</tr>'
                  );
                }).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="gvm-rule-grid">' +
            k.rules.map(r =>
              '<div class="gvm-rule-box">' +
                '<div class="gvm-rule-title">' + esc(r.title) + '</div>' +
                '<p class="gvm-rule-text">' + r.text + '</p>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>';
    } else if (tabIdx === 1) {
      const s = data.satzklammer;
      const sIdx = Math.min(Math.max(st.modalSatzIdx || 0, 0), s.rows.length - 1);
      const cur = s.rows[sIdx];

      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Satzklammer · Position im Satz</h3>' +
              '<p class="gvm-card-sub">Klicke auf einen Beispielsatz in der Tabelle, um die Satzklammer (Position 2 → Satzende) oben direkt zu prüfen.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(cur.speak) + '">🔊 Beispiel anhören</button>' +
          '</div>' +

          '<div class="gvm-klammer-stage">' +
            '<div class="gvm-klammer-arc-wrap" aria-hidden="true">' +
              '<svg class="gvm-klammer-svg" viewBox="0 0 800 54" preserveAspectRatio="xMidYMid meet">' +
                '<defs><marker id="gvmArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
                '<path d="M 270 46 Q 485 4 700 42" fill="none" stroke="#23498a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#gvmArrow)"/>' +
                '<rect x="415" y="4" width="140" height="22" rx="11" fill="#23498a"/>' +
                '<text x="485" y="19" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">SATZKLAMMER</text>' +
              '</svg>' +
            '</div>' +

            '<div class="gvm-klammer-slots">' +
              '<div class="gvm-slot gvm-slot-pos1' + (cur.isQuestion ? ' is-empty' : '') + '">' +
                '<span class="gvm-slot-label">' + (cur.isQuestion ? 'Vorfeld (leer)' : 'Position 1') + '</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.pos1) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-verb">' +
                '<span class="gvm-slot-label">' + (cur.isQuestion ? 'Position 1 · Modalverb' : 'Position 2 · Modalverb') + '</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.modal) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-mid">' +
                '<span class="gvm-slot-label">Mittelfeld</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.mid) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-end">' +
                '<span class="gvm-slot-label">Ende · Infinitiv</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.end) + '</strong>' +
              '</div>' +
            '</div>' +

            '<div class="gvm-klammer-note">' +
              '<span class="gv-caption-tag">' + esc(cur.tag) + '</span>' +
              '<p class="gvm-klammer-note-text">' + esc(cur.note) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="gvm-table-scroll">' +
            '<table class="gvm-satz-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Position 1</th>' +
                  '<th>Position 2 (Modalverb)</th>' +
                  '<th>Mittelfeld</th>' +
                  '<th>Ende (Infinitiv)</th>' +
                  '<th class="gvm-col-audio">Audio</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                s.rows.map((r, i) =>
                  '<tr class="gvm-satz-row' + (i === sIdx ? ' is-active' : '') + '" data-gvm-satz="' + i + '" tabindex="0">' +
                    '<td>' + esc(r.pos1) + '</td>' +
                    '<td class="gvm-cell-verb"><strong>' + esc(r.modal) + '</strong>' + (r.isQuestion ? ' <span class="gvm-pos-pill">Pos. 1</span>' : '') + '</td>' +
                    '<td>' + esc(r.mid) + '</td>' +
                    '<td class="gvm-cell-end"><strong>' + esc(r.end) + '</strong></td>' +
                    '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button></td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="gvm-rule-box is-single">' +
            '<div class="gvm-rule-title">Merksatz zur Wortstellung</div>' +
            '<p class="gvm-rule-text">' + s.rule + '</p>' +
          '</div>' +
        '</div>';
    } else {
      const gb = data.gebrauch;

      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Gebrauch & feine Bedeutungsunterschiede</h3>' +
              '<p class="gvm-card-sub">Wann benutzt man welches Modalverb? Alle 6 Modalverben mit klaren Alltagssituationen und Hörbeispielen.</p>' +
            '</div>' +
          '</div>' +

          '<div class="gvm-table-scroll">' +
            '<table class="gvm-use-table">' +
              '<thead>' +
                '<tr>' +
                  '<th style="width:19%">Modalverb</th>' +
                  '<th style="width:41%">Erklärung / Gebrauch</th>' +
                  '<th style="width:40%">Beispiele</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                gb.rows.map(row =>
                  '<tr>' +
                    '<td class="gvm-use-verb">' +
                      '<strong>' + esc(row.verb) + '</strong>' +
                      '<span class="gvm-use-badge">' + esc(row.badge) + '</span>' +
                    '</td>' +
                    '<td>' +
                      '<ul class="gvm-use-list">' +
                        row.items.map(it => '<li>' + it.desc + '</li>').join('') +
                      '</ul>' +
                    '</td>' +
                    '<td>' +
                      '<ul class="gvm-use-ex-list">' +
                        row.items.map(it =>
                          '<li>' +
                            '<span>' + it.ex + '</span>' +
                            '<button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(it.speak) + '" title="Beispiel anhören" aria-label="Beispiel anhören">🔊</button>' +
                          '</li>'
                        ).join('') +
                      '</ul>' +
                    '</td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="gvm-contrast-grid">' +
            gb.contrasts.map(c =>
              '<div class="gvm-contrast-card">' +
                '<div class="gvm-contrast-title">' + esc(c.title) + '</div>' +
                '<div class="gvm-contrast-pair">' +
                  '<div class="gvm-contrast-side">' +
                    '<span class="gvm-contrast-tag">' + esc(c.leftLabel) + '</span>' +
                    '<div class="gvm-contrast-sent">' + c.leftSent + '</div>' +
                    '<div class="gvm-contrast-note">' + esc(c.leftNote) + '</div>' +
                  '</div>' +
                  '<div class="gvm-contrast-side">' +
                    '<span class="gvm-contrast-tag">' + esc(c.rightLabel) + '</span>' +
                    '<div class="gvm-contrast-sent">' + c.rightSent + '</div>' +
                    '<div class="gvm-contrast-note">' + esc(c.rightNote) + '</div>' +
                  '</div>' +
                '</div>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>';
    }

    const nextTab = (tabIdx + 1) % data.tabs.length;

    return (
      '<div class="gv-stage-wrap gvm-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">' + (tabIdx + 1) + ' / ' + data.tabs.length + ' Schritte</span>' +
        '</div>' +

        renderFormulaHero(g.id, esc) +
        '<div class="gv-scene-tabs" role="tablist">' +
          data.tabs.map((label, idx) =>
            '<button type="button" class="gv-scene-tab' + (idx === tabIdx ? ' is-active' : '') + '" data-gvm-tab="' + idx + '">' +
              '<span class="gv-scene-tab-num tabular-nums">' + (idx + 1) + '</span>' +
              '<span>' + esc(label) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +

        tabBody +

        '<div class="gvm-step-nav">' +
          '<button type="button" class="btn btn-soft btn-sm" data-gvm-tab="' + nextTab + '">' +
            (tabIdx < data.tabs.length - 1 ? 'Nächster Schritt: ' + esc(data.tabs[nextTab]) + ' →' : 'Zurück zu Schritt 1: ' + esc(data.tabs[0]) + ' ↺') +
          '</button>' +
        '</div>' +

        '<section class="gv-panel">' +
          '<h3 class="gv-panel-title">' + esc(data.trapsTitle) + '</h3>' +
          '<div class="gv-trap-list gvm-trap-grid">' +
            data.traps.map(tr =>
              '<div class="gv-trap-item">' +
                '<div><span class="gv-trap-bad">✗ ' + esc(tr.bad) + '</span></div>' +
                '<div><span class="gv-trap-good">✓ ' + esc(tr.good) + '</span></div>' +
                '<span class="gv-trap-why">' + esc(tr.why) + '</span>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</section>' +

        '<div class="work-foot">' +
          (praxisCount
            ? '<button type="button" class="btn btn-soft" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ' freie Sätze)</button>'
            : '<span></span>') +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + totalUeb + ') →</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSatzstruktur(g, data, esc, opts) {
    const tabIdx = Math.min(Math.max(st.satzTab || 0, 0), data.tabs.length - 1);
    const totalUeb = (opts && opts.totalUeb) || 0;
    const praxisCount = (opts && opts.praxisCount) || 0;
    const nextTab = (tabIdx + 1) % data.tabs.length;

    let tabBody = '';

    if (tabIdx === 0) {
      const variants = data.umstellung.variants;
      const pIdx = Math.min(Math.max(st.satzPermIdx || 0, 0), variants.length - 1);
      const cur = variants[pIdx];

      tabBody =
        '<div class="gve-sheet">' +
          '<div class="gve-header">' +
            '<h3 class="gve-title">Position 2 &amp; Umstellprobe</h3>' +
            '<div class="gve-seg" role="tablist">' +
              variants.map((v, i) =>
                '<button type="button" class="gve-seg-btn' + (i === pIdx ? ' is-active' : '') + '" data-gvs-perm="' + i + '">' +
                  esc(v.btn.split(' (')[0]) +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>' +

          '<div class="gve-sentence-hero">' +
            '<div class="gve-sent-line">' +
              '<span class="gve-seg-word gve-w-p1' + (cur.arrowMode !== 'base' ? ' is-moved' : '') + '">' +
                '<span class="gve-w-txt">' + esc(cur.pos1) + '</span>' +
                '<span class="gve-w-lbl">Pos. 1 · ' + esc(cur.pos1Role) + '</span>' +
              '</span>' +
              '<span class="gve-seg-word gve-w-verb">' +
                '<span class="gve-w-txt">' + esc(cur.verb) + '</span>' +
                '<span class="gve-w-lbl">Pos. 2 · Verb</span>' +
              '</span>' +
              '<span class="gve-seg-word gve-w-mid">' +
                '<span class="gve-w-txt">' +
                  cur.midParts.map(mp => mp.isSubj ? '<u class="gve-subj-u">' + esc(mp.text) + '</u>' : esc(mp.text)).join(' ') +
                '</span>' +
                '<span class="gve-w-lbl">Mittelfeld</span>' +
              '</span>' +
              '<span class="gve-seg-word gve-w-end">' +
                '<span class="gve-w-txt">' + esc(cur.end) + '</span>' +
                '<span class="gve-w-lbl">Ende</span>' +
              '</span>' +
              '<button type="button" class="gvm-mini-speak gve-hero-speak" data-gv-speak="' + esc(cur.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button>' +
            '</div>' +
            '<div class="gve-klammer-line" aria-hidden="true">' +
              '<span class="gve-kl-tag">Pos. 2</span>' +
              '<span class="gve-kl-bar"></span>' +
              '<span class="gve-kl-cap">Satzklammer</span>' +
              '<span class="gve-kl-bar"></span>' +
              '<span class="gve-kl-tag">Ende</span>' +
            '</div>' +
          '</div>' +

          '<div class="gve-editorial">' +
            '<div class="gve-main-col">' +
              '<div class="gve-table-wrap">' +
                '<table class="gve-table">' +
                  '<thead>' +
                    '<tr>' +
                      '<th>Position 1</th>' +
                      '<th class="is-pos2">Position 2</th>' +
                      '<th>Mittelfeld</th>' +
                      '<th class="is-end">Ende</th>' +
                      '<th class="gve-col-spk"></th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                    variants.map((v, i) =>
                      '<tr class="gve-row' + (i === pIdx ? ' is-active' : '') + '" data-gvs-perm="' + i + '" tabindex="0">' +
                        '<td>' + (v.arrowMode !== 'base' ? '<strong class="gve-accent">' + esc(v.pos1) + '</strong>' : esc(v.pos1)) + '</td>' +
                        '<td class="is-pos2"><strong>' + esc(v.verb) + '</strong></td>' +
                        '<td>' + v.midParts.map(mp => mp.isSubj ? '<u class="gve-subj-u">' + esc(mp.text) + '</u>' : esc(mp.text)).join(' ') + '</td>' +
                        '<td class="is-end"><strong>' + esc(v.end) + '</strong></td>' +
                        '<td class="gve-col-spk"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(v.speak) + '" title="Anhören" aria-label="Anhören">🔊</button></td>' +
                      '</tr>'
                    ).join('') +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +

            '<aside class="gve-margin">' +
              '<p class="gve-margin-p">Im Aussagesatz steht das konjugierte Verb <strong>immer auf Position 2</strong>.</p>' +
              '<p class="gve-margin-p">Zeit oder Ort können auf Position 1 stehen — dann rückt das <u>Subjekt</u> direkt hinter das Verb.</p>' +
              '<div class="gve-check">' +
                '<div class="gve-check-bad">✗ Am Samstag ich kaufe ein.</div>' +
                '<div class="gve-check-good">✓ Am Samstag <strong>kaufe</strong> <u>ich</u> ein.</div>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</div>';
    } else if (tabIdx === 1) {
      const rows = data.klammer;
      const kIdx = Math.min(Math.max(st.satzKlammerIdx || 0, 0), rows.length - 1);
      const cur = rows[kIdx];

      tabBody =
        '<div class="gve-sheet">' +
          '<div class="gve-header">' +
            '<h3 class="gve-title">Satzklammer · Alle 3 Typen im Vergleich</h3>' +
            '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(cur.speak) + '">🔊 Anhören</button>' +
          '</div>' +

          '<div class="gve-sentence-hero">' +
            '<div class="gve-sent-line">' +
              '<span class="gve-seg-word"><span class="gve-w-txt">' + esc(cur.pos1) + '</span><span class="gve-w-lbl">Pos. 1</span></span>' +
              '<span class="gve-seg-word gve-w-verb"><span class="gve-w-txt">' + esc(cur.verb) + '</span><span class="gve-w-lbl">Pos. 2 · Verb 1</span></span>' +
              '<span class="gve-seg-word gve-w-mid"><span class="gve-w-txt">' + esc(cur.mid) + '</span><span class="gve-w-lbl">Mittelfeld</span></span>' +
              '<span class="gve-seg-word gve-w-end"><span class="gve-w-txt">' + esc(cur.end) + '</span><span class="gve-w-lbl">' + esc(cur.endRole) + '</span></span>' +
            '</div>' +
            '<div class="gve-klammer-line" aria-hidden="true">' +
              '<span class="gve-kl-tag">Verb 1</span>' +
              '<span class="gve-kl-bar"></span>' +
              '<span class="gve-kl-cap">' + esc(cur.typ) + '</span>' +
              '<span class="gve-kl-bar"></span>' +
              '<span class="gve-kl-tag">' + esc(cur.endRole) + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="gve-editorial is-stacked">' +
            '<div class="gve-main-col">' +
              '<div class="gve-table-wrap">' +
                '<table class="gve-table">' +
                  '<thead>' +
                    '<tr>' +
                      '<th>Typ</th>' +
                      '<th>Pos. 1</th>' +
                      '<th class="is-pos2">Position 2</th>' +
                      '<th>Mittelfeld</th>' +
                      '<th class="is-end">Ende</th>' +
                      '<th class="gve-col-spk"></th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                    rows.map((r, i) =>
                      '<tr class="gve-row' + (i === kIdx ? ' is-active' : '') + '" data-gvs-klammer="' + i + '" tabindex="0">' +
                        '<td class="gve-type-cell">' + esc(r.typ) + '</td>' +
                        '<td>' + esc(r.pos1) + '</td>' +
                        '<td class="is-pos2"><strong>' + esc(r.verb) + '</strong></td>' +
                        '<td>' + esc(r.mid) + '</td>' +
                        '<td class="is-end"><strong>' + esc(r.end) + '</strong></td>' +
                        '<td class="gve-col-spk"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Anhören" aria-label="Anhören">🔊</button></td>' +
                      '</tr>'
                    ).join('') +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +

            '<aside class="gve-margin">' +
              '<p class="gve-margin-p">Zwei Verbteile bilden die <strong>Satzklammer</strong>: Verb 1 steht auf Position 2, der zweite Teil ganz am Ende.</p>' +
              '<p class="gve-margin-p">' + esc(cur.note) + '</p>' +
            '</aside>' +
          '</div>' +
        '</div>';
    } else {
      tabBody =
        '<div class="gve-sheet">' +
          '<div class="gve-header">' +
            '<h3 class="gve-title">Satztypen &amp; Position 0 im Vergleich</h3>' +
          '</div>' +

          '<div class="gve-editorial is-stacked">' +
            '<div class="gve-main-col">' +
              '<div class="gve-table-wrap">' +
                '<table class="gve-table">' +
                  '<thead>' +
                    '<tr>' +
                      '<th>Satztyp</th>' +
                      '<th>Pos. 0</th>' +
                      '<th>Pos. 1</th>' +
                      '<th class="is-pos2">Verb</th>' +
                      '<th>Mittelfeld</th>' +
                      '<th class="is-end">Ende</th>' +
                      '<th class="gve-col-spk"></th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                    data.satztypen.map(r =>
                      '<tr>' +
                        '<td class="gve-type-cell">' + esc(r.typ) + '</td>' +
                        '<td>' + (r.p0 !== '—' ? '<strong class="gve-accent">' + esc(r.p0) + '</strong>' : '—') + '</td>' +
                        '<td>' + esc(r.p1) + '</td>' +
                        '<td class="is-pos2"><strong>' + esc(r.p2) + '</strong>' + (r.isPos1 ? ' <span class="gve-p1-mark">Pos. 1</span>' : '') + '</td>' +
                        '<td>' + esc(r.mid) + '</td>' +
                        '<td class="is-end"><strong>' + esc(r.end) + '</strong></td>' +
                        '<td class="gve-col-spk"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Anhören" aria-label="Anhören">🔊</button></td>' +
                      '</tr>'
                    ).join('') +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +

            '<aside class="gve-margin">' +
              '<p class="gve-margin-p"><strong>Position 0</strong> (<em>und, aber, oder, denn, sondern</em>) zählt nicht — danach kommt normal Pos. 1 + Verb (Pos. 2).</p>' +
              '<p class="gve-margin-p"><strong>Ja / Nein / Doch:</strong> Auf eine negative Frage (<em>„Kaufst du nicht ein?“</em>) antwortet man bei Widerspruch mit <strong>Doch!</strong></p>' +
            '</aside>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="gv-stage-wrap gvm-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">' + (tabIdx + 1) + ' / ' + data.tabs.length + ' Schritte</span>' +
        '</div>' +

        renderFormulaHero(g.id, esc) +
        '<div class="gv-scene-tabs" role="tablist">' +
          data.tabs.map((label, idx) =>
            '<button type="button" class="gv-scene-tab' + (idx === tabIdx ? ' is-active' : '') + '" data-gvs-tab="' + idx + '">' +
              '<span class="gv-scene-tab-num tabular-nums">' + (idx + 1) + '</span>' +
              '<span>' + esc(label) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +

        tabBody +

        '<div class="gvm-step-nav">' +
          '<button type="button" class="btn btn-soft btn-sm" data-gvs-tab="' + nextTab + '">' +
            (tabIdx < data.tabs.length - 1 ? 'Weiter: ' + esc(data.tabs[nextTab]) + ' →' : 'Zurück zu Schritt 1 ↺') +
          '</button>' +
        '</div>' +

        '<div class="work-foot">' +
          (praxisCount
            ? '<button type="button" class="btn btn-soft" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ' freie Sätze)</button>'
            : '<span></span>') +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + totalUeb + ') →</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderVisualBoard(g, data, esc, opts) {
    const tabIdx = Math.min(Math.max(st.boardTab[g.id] || 0, 0), data.tabs.length - 1);
    const step = data.steps[tabIdx];
    const totalUeb = (opts && opts.totalUeb) || 0;
    const praxisCount = (opts && opts.praxisCount) || 0;
    const nextTab = (tabIdx + 1) % data.tabs.length;

    let bodyHtml = '';

    if (step.svg) {
      bodyHtml += '<div class="gvs-move-wrap" style="height:72px">' + step.svg + '</div>';
    }

    if (step.pickRows && step.pickRows.length) {
      const pkKey = g.id + '_' + tabIdx;
      const pIdx = Math.min(Math.max(st.boardPick[pkKey] || 0, 0), step.pickRows.length - 1);
      const cur = step.pickRows[pIdx];
      const hasEnd = cur.end && cur.end !== '—';
      const hasFocus = cur.focus && cur.focus !== '—';

      bodyHtml +=
        '<div class="gvm-klammer-stage">' +
          '<div class="gvm-klammer-slots">' +
            '<div class="gvm-slot">' +
              '<span class="gvm-slot-label">Position 1</span>' +
              '<strong class="gvm-slot-word">' + esc(cur.p1) + '</strong>' +
            '</div>' +
            '<div class="gvm-slot gvm-slot-verb">' +
              '<span class="gvm-slot-label">Position 2 · Verb</span>' +
              '<strong class="gvm-slot-word">' + esc(cur.p2) + '</strong>' +
            '</div>' +
            '<div class="gvm-slot gvm-slot-mid">' +
              '<span class="gvm-slot-label">Mittelfeld</span>' +
              '<strong class="gvm-slot-word">' + esc(cur.mid) + '</strong>' +
            '</div>' +
            '<div class="gvm-slot ' + (hasEnd ? 'gvm-slot-end' : 'gvs-slot-p1 is-swapped') + '">' +
              '<span class="gvm-slot-label">' + (hasEnd ? 'Satzende · Klammer' : 'Fokus / Ende') + '</span>' +
              '<strong class="gvm-slot-word">' + esc(hasEnd ? cur.end : (hasFocus ? cur.focus : '—')) + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="gvm-klammer-note">' +
            '<span class="gv-caption-tag">' + esc(cur.label) + '</span>' +
            '<p class="gvm-klammer-note-text" style="flex:1">' + esc(cur.note) + '</p>' +
            '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(cur.speak) + '">🔊 Anhören</button>' +
          '</div>' +
        '</div>' +
        '<div class="gvm-table-scroll">' +
          '<table class="gvm-satz-table gvs-compare-table">' +
            '<thead><tr>' +
              '<th>Muster</th><th>Pos. 1</th><th class="gvs-pillar-head">Pos. 2</th><th>Mittelfeld</th><th>' + (step.pickRows.some(r => r.end && r.end !== '—') ? 'Ende / Fokus' : 'Fokus') + '</th><th class="gvm-col-audio">Audio</th>' +
            '</tr></thead>' +
            '<tbody>' +
              step.pickRows.map((r, i) => {
                const tail = (r.focus && r.focus !== '—' ? r.focus : '') + (r.end && r.end !== '—' ? ((r.focus && r.focus !== '—') ? ' ' : '') + r.end : '');
                return '<tr class="gvm-satz-row' + (i === pIdx ? ' is-active' : '') + '" data-gvb-pick="' + i + '" tabindex="0">' +
                  '<td><span class="gvm-use-badge">' + esc(r.label) + '</span></td>' +
                  '<td>' + esc(r.p1) + '</td>' +
                  '<td class="gvs-pillar-cell"><strong>' + esc(r.p2) + '</strong></td>' +
                  '<td>' + esc(r.mid) + '</td>' +
                  '<td class="gvm-cell-end"><strong>' + esc(tail) + '</strong></td>' +
                  '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button></td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>';
    }

    if (step.tableHead && step.tableRows) {
      const hasAudioCol = step.tableHead[step.tableHead.length - 1] === 'Audio';
      bodyHtml +=
        '<div class="gvm-table-scroll">' +
          '<table class="gvm-satz-table gvs-compare-table">' +
            '<thead><tr>' +
              step.tableHead.map((h, hi) =>
                '<th' + (hasAudioCol && hi === step.tableHead.length - 1 ? ' class="gvm-col-audio"' : '') + '>' + esc(h) + '</th>'
              ).join('') +
            '</tr></thead>' +
            '<tbody>' +
              step.tableRows.map(row =>
                '<tr>' +
                  row.map((cell, ci) => {
                    if (hasAudioCol && ci === row.length - 1) {
                      return '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(cell) + '" title="Beispiel anhören" aria-label="Beispiel anhören">🔊</button></td>';
                    }
                    return '<td>' + cell + '</td>';
                  }).join('') +
                '</tr>'
              ).join('') +
            '</tbody>' +
          '</table>' +
        '</div>';
    }

    if (step.rules && step.rules.length) {
      bodyHtml +=
        '<div class="gvm-rule-grid">' +
          step.rules.map(r =>
            '<div class="gvm-rule-box">' +
              '<div class="gvm-rule-title">' + esc(r.title) + '</div>' +
              '<p class="gvm-rule-text">' + r.text + '</p>' +
            '</div>'
          ).join('') +
        '</div>';
    }

    return (
      '<div class="gv-stage-wrap gvm-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">' + (tabIdx + 1) + ' / ' + data.tabs.length + ' Schritte</span>' +
        '</div>' +

        renderFormulaHero(g.id, esc) +
        '<div class="gv-scene-tabs" role="tablist">' +
          data.tabs.map((label, idx) =>
            '<button type="button" class="gv-scene-tab' + (idx === tabIdx ? ' is-active' : '') + '" data-gvb-tab="' + idx + '">' +
              '<span class="gv-scene-tab-num tabular-nums">' + (idx + 1) + '</span>' +
              '<span>' + esc(label) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +

        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">' + esc(step.title) + '</h3>' +
              '<p class="gvm-card-sub">' + esc(step.sub) + '</p>' +
            '</div>' +
          '</div>' +
          bodyHtml +
        '</div>' +

        '<div class="gvm-step-nav">' +
          '<button type="button" class="btn btn-soft btn-sm" data-gvb-tab="' + nextTab + '">' +
            (tabIdx < data.tabs.length - 1 ? 'Nächster Schritt: ' + esc(data.tabs[nextTab]) + ' →' : 'Zurück zu Schritt 1: ' + esc(data.tabs[0]) + ' ↺') +
          '</button>' +
        '</div>' +

        '<section class="gv-panel">' +
          '<h3 class="gv-panel-title">' + esc(data.trapsTitle) + '</h3>' +
          '<div class="gv-trap-list gvm-trap-grid">' +
            data.traps.map(tr =>
              '<div class="gv-trap-item">' +
                '<div><span class="gv-trap-bad">✗ ' + esc(tr.bad) + '</span></div>' +
                '<div><span class="gv-trap-good">✓ ' + esc(tr.good) + '</span></div>' +
                '<span class="gv-trap-why">' + esc(tr.why) + '</span>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</section>' +

        '<div class="work-foot">' +
          (praxisCount
            ? '<button type="button" class="btn btn-soft" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ' freie Sätze)</button>'
            : '<span></span>') +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + totalUeb + ') →</button>' +
        '</div>' +
      '</div>'
    );
  }

  let perfAnimTimer = null;
  let perfAutoTimer = null;

  function clearPerfTimers() {
    if (perfAnimTimer) { clearInterval(perfAnimTimer); perfAnimTimer = null; }
    if (perfAutoTimer) { clearTimeout(perfAutoTimer); perfAutoTimer = null; }
  }

  function renderPerfektAnimator(g, data, esc, opts) {
    const tabIdx = Math.min(Math.max(st.boardTab[g.id] || 0, 0), data.tabs.length - 1);
    if (tabIdx > 0) {
      clearPerfTimers();
      return renderVisualBoard(g, data, esc, opts);
    }

    const vIdx = Math.min(Math.max(st.perfVerbIdx || 0, 0), data.morphVerbs.length - 1);
    const v = data.morphVerbs[vIdx];
    const initStep = Math.min(Math.max(typeof st.perfStep === 'number' ? st.perfStep : 1, 1), 4);
    const totalUeb = (opts && opts.totalUeb) || 0;
    const praxisCount = (opts && opts.praxisCount) || 0;

    const infMorph =
      (v.pref ? '<span class="gvp-m is-pref">' + esc(v.pref) + '</span><span class="gvp-dot">·</span>' : '') +
      '<span class="gvp-m is-stem">' + esc(v.stem) + '</span><span class="gvp-dot">·</span>' +
      '<span class="gvp-m is-end">' + esc(v.infEnd) + '</span>';

    const stemP2 = v.p2Stem || v.stem;
    let p2Morph = '';
    if (v.gePos === 'mid') {
      p2Morph =
        '<span class="gvp-m is-pref">' + esc(v.pref) + '</span>' +
        '<span class="gvp-m is-ge">+ge+</span>' +
        '<span class="gvp-m is-stem">' + esc(stemP2) + '</span>' +
        '<span class="gvp-m is-p2end">' + esc(v.p2End) + '</span>';
    } else {
      p2Morph =
        '<span class="gvp-m is-ge">ge-</span>' +
        '<span class="gvp-m is-stem' + (v.p2Stem ? ' is-chg' : '') + '">' + esc(stemP2) + '</span>' +
        '<span class="gvp-m is-p2end">' + esc(v.p2End) + '</span>';
    }

    const isSein = v.auxInf === 'sein';
    const leftColor = isSein ? '#0f766e' : '#1d4ed8';
    const rightColor = '#c81e3a';

    // Pure progressive branching arrows: NO ghost lines, NO premature floating marker-end arrowheads!
    // Curve left:  M 300 8 C 235 28, 175 34, 158 66  (tangent at end points down-left ~118deg)
    // Curve right: M 340 8 C 405 28, 465 34, 482 66  (tangent at end points down-right ~62deg)
    const branchSvg =
      '<svg class="gvp-branch-svg" viewBox="0 0 640 82" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<path class="gvp-path-live is-left" d="M 300 8 C 235 28, 175 34, 158 66" fill="none" stroke="' + leftColor + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '<polygon class="gvp-head is-left" points="154,74 166,64 152,58" fill="' + leftColor + '"/>' +
        '<path class="gvp-path-live is-right" d="M 340 8 C 405 28, 465 34, 482 66" fill="none" stroke="' + rightColor + '" stroke-width="2.8" stroke-linecap="round"/>' +
        '<polygon class="gvp-head is-right" points="486,74 474,64 488,58" fill="' + rightColor + '"/>' +
        '<text class="gvp-svg-lbl is-left' + (isSein ? ' is-sein' : '') + '" x="164" y="20" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · ' + esc(v.auxInf) + '</text>' +
        '<text class="gvp-svg-lbl is-right" x="478" y="20" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Ende · Partizip II</text>' +
      '</svg>';

    const stepLabels = [
      '1 · Präsens',
      '2 · haben / sein',
      '3 · Partizip II',
      '4 · Satz bilden'
    ];

    return (
      '<div class="gv-stage-wrap gvm-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">1 / ' + data.tabs.length + ' Schritte</span>' +
        '</div>' +

        '<div class="gv-scene-tabs" role="tablist">' +
          data.tabs.map((label, idx) =>
            '<button type="button" class="gv-scene-tab' + (idx === 0 ? ' is-active' : '') + '" data-gvb-tab="' + idx + '">' +
              '<span class="gv-scene-tab-num tabular-nums">' + (idx + 1) + '</span>' +
              '<span>' + esc(label) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +

        '<div class="gve-sheet gvp-sheet">' +
          '<div class="gvp-system-hero">' +
            '<span class="gvp-formula-kicker">Formel &amp; Gesamtsystem · Perfekt (Vergangenheit)</span>' +
            '<div class="gvp-formula-eq" aria-label="Perfekt Formel: haben oder sein plus Partizip II">' +
              '<span class="gvp-eq-lhs">Perfekt</span>' +
              '<span class="gvp-eq-op">=</span>' +
              '<span class="gvp-eq-part is-aux">' +
                '<strong><span class="is-h">haben</span> <span class="is-sl">/</span> <span class="is-s">sein</span></strong>' +
                '<em>Pos. 2 · konjugiert</em>' +
              '</span>' +
              '<span class="gvp-eq-op">+</span>' +
              '<span class="gvp-eq-part is-p2">' +
                '<strong>Partizip II</strong>' +
                '<em>Satzende</em>' +
              '</span>' +
            '</div>' +
            '<p class="gvp-formula-desc">Mit dem <strong>Perfekt</strong> erzählen wir über Ereignisse in der <strong>Vergangenheit</strong> (Standard im gesprochenen Deutsch). Alle Regeln auf einen Blick:</p>' +

            '<div class="gvp-sys-grid">' +
              '<div class="gvp-sys-col">' +
                '<div class="gvp-sys-head">1 · Hilfsverb (Pos. 2)</div>' +
                '<ul class="gvp-sys-list">' +
                  '<li><strong class="is-h">haben</strong> <span class="gvp-nw">(~90&nbsp;%)</span>: Aktionen, Objekte, reflexive Verben</li>' +
                  '<li><strong class="is-s">sein</strong>: Bewegung A&nbsp;→&nbsp;B (<em>gehen, fahren</em>), Zustandswechsel + <em>sein, bleiben, passieren</em></li>' +
                '</ul>' +
              '</div>' +
              '<div class="gvp-sys-col">' +
                '<div class="gvp-sys-head">2 · Partizip II (Satzende)</div>' +
                '<ul class="gvp-sys-list">' +
                  '<li>Regelmäßig: <span class="gvp-nw"><strong class="is-r">ge-</strong> + Stamm + <strong class="is-a">-t</strong></span> (<em>gelernt</em>)</li>' +
                  '<li>Unregelmäßig: <span class="gvp-nw"><strong class="is-r">ge-</strong> + Stamm* + <strong class="is-a">-en</strong></span> (<em>gegangen</em>)</li>' +
                  '<li>Trennbar: <span class="gvp-nw"><strong class="is-a">Präfix</strong> + <strong class="is-r">-ge-</strong> + …</span> (<em>eingekauft</em>)</li>' +
                  '<li>Untrennbar &amp; <span class="gvp-nw"><em>-ieren</em></span>: <strong>ohne ge-</strong> (<em>besucht, studiert</em>)</li>' +
                '</ul>' +
              '</div>' +
              '<div class="gvp-sys-col">' +
                '<div class="gvp-sys-head">3 · Satzklammer &amp; Satztypen</div>' +
                '<ul class="gvp-sys-list">' +
                  '<li><strong>Aussage:</strong> Ich <strong class="is-h">habe</strong> gestern <strong class="is-r">gelernt</strong>.</li>' +
                  '<li><strong>Inversion:</strong> <strong class="is-a">Gestern</strong> <strong class="is-h">habe</strong> ich <strong class="is-r">gelernt</strong>.</li>' +
                  '<li><strong>W-Frage:</strong> <strong class="is-a">Was</strong> <strong class="is-h">hast</strong> du <strong class="is-r">gelernt</strong>?</li>' +
                  '<li><strong>Ja/Nein:</strong> <strong class="is-h">Hast</strong> du <strong class="is-r">gelernt</strong>? <em>(Pos.&nbsp;1!)</em></li>' +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="gvp-ex-divider">' +
            '<span class="gvp-ex-kicker">Konkrete Beispiele · Live-Animation (6 typische Verben)</span>' +
            '<span class="gvp-ex-hint">6 repräsentative Muster für haben/sein, Vokalwechsel &amp; trennbare Verben:</span>' +
          '</div>' +

          '<div class="gvp-connected-wrap">' +
            '<div class="gvp-verb-tabs" role="tablist" aria-label="Beispielverb wählen">' +
              data.morphVerbs.map((mv, i) =>
                '<button type="button" class="gvp-vtab' + (i === vIdx ? ' is-active' : '') + '" data-gvp-verb="' + i + '">' +
                  '<strong>' + esc(mv.inf) + '</strong>' +
                  '<span>' + esc(mv.shortTag) + '</span>' +
                '</button>'
              ).join('') +
            '</div>' +

            '<div class="gvp-stage' + (isSein ? ' is-aux-sein' : ' is-aux-haben') + '" id="gvpStage" data-step="' + initStep + '">' +
              '<div class="gvp-stage-top">' +
                '<span class="gvp-stage-typ">' + esc(v.typ) + '</span>' +
                '<div class="gvp-ctrl-row">' +
                  '<span class="gvp-speed-grp" role="group" aria-label="Tempo">' +
                    [0.5, 1, 2].map(sp =>
                      '<button type="button" class="gvp-spd-btn' + ((st.perfSpeed || 1) === sp ? ' is-active' : '') + '" data-gvp-speed="' + sp + '">' + String(sp).replace('.', ',') + '×</button>'
                    ).join('') +
                  '</span>' +
                  '<button type="button" class="gvp-ctrl-btn" id="btnPerfPause">⏸ Pause</button>' +
                  '<button type="button" class="gvp-ctrl-btn" id="btnPerfSkip">Sofort zeigen</button>' +
                  '<button type="button" class="gvp-ctrl-btn is-primary" id="btnPerfPlay">↺ Nochmal</button>' +
                '</div>' +
              '</div>' +

              '<div class="gvp-morph-stage">' +
                '<div class="gvp-inf-row">' +
                  '<span class="gvp-row-tag">INFINITIV</span>' +
                  '<div class="gvp-inf-word">' + infMorph + '</div>' +
                '</div>' +

                '<div class="gvp-aux-choice">' +
                  '<span class="gvp-choice-lbl">Hilfsverb:</span>' +
                  '<span class="gvp-choice-pill is-haben' + (v.auxInf === 'haben' ? ' is-chosen' : '') + '">haben</span>' +
                  '<span class="gvp-choice-or">oder</span>' +
                  '<span class="gvp-choice-pill is-sein' + (v.auxInf === 'sein' ? ' is-chosen' : '') + '">sein</span>' +
                  '<span class="gvp-choice-why">' + esc(v.auxWhy) + '</span>' +
                '</div>' +

                branchSvg +

                '<div class="gvp-split-row">' +
                  '<div class="gvp-split-col is-col-left">' +
                    '<span class="gvp-split-lbl">Position 2 · Hilfsverb (' + esc(v.auxInf) + ')</span>' +
                    '<div class="gvp-split-val">' + esc(v.aux) + '</div>' +
                  '</div>' +
                  '<div class="gvp-split-col is-col-right">' +
                    '<span class="gvp-split-lbl">Satzende · Partizip II' + (v.auswendig ? ' · <em class="gvp-mem-tag">auswendig lernen!</em>' : '') + '</span>' +
                    '<div class="gvp-split-val gvp-p2-build">' + p2Morph + '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="gvp-compare-lines">' +
                '<div class="gvp-line is-ref">' +
                  '<span class="gvp-line-badge">Gegenwart · Präsens</span>' +
                  '<div class="gvp-line-sent">' +
                    '<span>' + esc(v.praes.p1) + '</span> ' +
                    '<strong class="gvp-tok-v">' + esc(v.praes.p2) + '</strong> ' +
                    '<span>' + esc(v.praes.mid) + '</span> ' +
                    (v.praes.end ? '<strong class="gvp-tok-end">' + esc(v.praes.end) + '</strong>' : '') +
                  '</div>' +
                  '<button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(v.speakPraes) + '" title="Präsens anhören" aria-label="Präsens anhören">🔊</button>' +
                '</div>' +

                '<div class="gvp-line is-live">' +
                  '<span class="gvp-line-badge">Vergangenheit · Perfekt</span>' +
                  '<div class="gvp-line-sent gvp-seq-sent">' +
                    '<span class="gvp-seq s1">' + esc(v.perf.p1) + '</span> ' +
                    '<strong class="gvp-seq s2 gvp-tok-v">' + esc(v.perf.p2) + '</strong> ' +
                    '<span class="gvp-seq s3">' + esc(v.perf.mid) + '</span> ' +
                    '<strong class="gvp-seq s4 gvp-tok-end">' + esc(v.perf.end) + '</strong>' +
                  '</div>' +
                  '<button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(v.speakPerf) + '" title="Perfekt anhören" aria-label="Perfekt anhören">🔊</button>' +
                '</div>' +

                '<div class="gve-klammer-line gvp-kl-done" aria-hidden="true">' +
                  '<span class="gve-kl-tag">Pos. 2 · ' + esc(v.aux) + '</span>' +
                  '<span class="gve-kl-bar"></span>' +
                  '<span class="gve-kl-cap">Perfekt-Satzklammer</span>' +
                  '<span class="gve-kl-bar"></span>' +
                  '<span class="gve-kl-tag">Ende · ' + esc(v.partizip) + '</span>' +
                '</div>' +
              '</div>' +

              '<div class="gvp-stepper">' +
                '<div class="gve-seg" role="tablist">' +
                  stepLabels.map((lbl, si) =>
                    '<button type="button" class="gve-seg-btn' + (si + 1 === initStep ? ' is-active' : '') + '" data-gvp-step="' + (si + 1) + '">' + esc(lbl) + '</button>'
                  ).join('') +
                '</div>' +
                '<p class="gvp-step-note" id="gvpStepNote">' + esc(v.stepNotes[initStep - 1]) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="gvm-step-nav">' +
          '<button type="button" class="btn btn-soft btn-sm" data-gvb-tab="1">Weiter: ' + esc(data.tabs[1]) + ' →</button>' +
        '</div>' +

        '<section class="gv-panel">' +
          '<h3 class="gv-panel-title">' + esc(data.trapsTitle) + '</h3>' +
          '<div class="gv-trap-list gvm-trap-grid">' +
            data.traps.map(tr =>
              '<div class="gv-trap-item">' +
                '<div><span class="gv-trap-bad">✗ ' + esc(tr.bad) + '</span></div>' +
                '<div><span class="gv-trap-good">✓ ' + esc(tr.good) + '</span></div>' +
                '<span class="gv-trap-why">' + esc(tr.why) + '</span>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</section>' +

        '<div class="work-foot">' +
          (praxisCount
            ? '<button type="button" class="btn btn-soft" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ' freie Sätze)</button>'
            : '<span></span>') +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + totalUeb + ') →</button>' +
        '</div>' +
      '</div>'
    );
  }

  function render(g, esc, opts) {
    const data = VISUAL_TOPICS[g.id];
    if (!data) return '';

    if (data.customType === 'modalverben') {
      return renderModalverben(g, data, esc, opts);
    }
    if (data.customType === 'satzstruktur') {
      return renderSatzstruktur(g, data, esc, opts);
    }
    if (data.customType === 'perfekt') {
      return renderPerfektAnimator(g, data, esc, opts);
    }
    if (data.customType === 'board') {
      return renderVisualBoard(g, data, esc, opts);
    }

    const sIdx = Math.min(st.sceneIdx[g.id] || 0, data.scenes.length - 1);
    const sc = data.scenes[sIdx];
    const hsIdx = sc.hotspots ? Math.min(st.hotspotIdx[g.id] || 0, sc.hotspots.length - 1) : 0;
    const activeHs = sc.hotspots ? sc.hotspots[hsIdx] : null;
    const hasDual = !!sc.imgWo;
    const dMode = hasDual ? (st.dualMode[g.id] || 'wohin') : 'wohin';
    const curImg = (hasDual && dMode === 'wo') ? sc.imgWo : sc.img;
    const curSvg = (hasDual && dMode === 'wohin' && activeHs && activeHs.arrow)
      ? '<defs><marker id="gvDualArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
        '<path class="gv-arrow-dash" d="' + activeHs.arrow + '" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>' +
        '<path class="gv-arrow-dash" d="' + activeHs.arrow + '" fill="none" stroke="#23498a" stroke-width="4.5" stroke-linecap="round" marker-end="url(#gvDualArr)"/>'
      : sc.svg;
    const nextIdx = (sIdx + 1) % data.scenes.length;

    const totalUeb = (opts && opts.totalUeb) || 0;
    const praxisCount = (opts && opts.praxisCount) || 0;

    return (
      '<div class="gv-stage-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">' + (sIdx + 1) + ' / ' + data.scenes.length + ' Szenen</span>' +
        '</div>' +

        renderFormulaHero(g.id, esc) +
        '<div class="gv-scene-tabs" role="tablist">' +
          data.scenes.map((item, idx) =>
            '<button type="button" class="gv-scene-tab' + (idx === sIdx ? ' is-active' : '') + '" data-gv-scene="' + idx + '">' +
              '<span class="gv-scene-tab-num tabular-nums">' + (idx + 1) + '</span>' +
              '<span>' + esc(item.tab) + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +

        '<div class="gv-canvas-card">' +
          '<div class="gv-canvas-frame">' +
            '<img class="gv-scene-img" src="' + esc(curImg + IMG_V) + '" alt="' + esc(sc.alt) + '">' +
            (curSvg
              ? '<svg class="gv-overlay-svg" viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + curSvg + '</svg>'
              : '') +
            (hasDual
              ? '<div class="gv-dual-toggle" role="tablist" aria-label="Bewegung oder Position umschalten">' +
                  '<button type="button" class="gv-dual-btn' + (dMode === 'wohin' ? ' is-active' : '') + '" data-gv-dual="wohin">→ Wohin? (Bewegung · Akk.)</button>' +
                  '<button type="button" class="gv-dual-btn' + (dMode === 'wo' ? ' is-active' : '') + '" data-gv-dual="wo">● Wo? (Ruhe · Dat.)</button>' +
                '</div>'
              : '') +
            (sc.speechHtml
              ? '<div class="gv-bubble" style="' + sc.bubbleStyle + '">' +
                  (sc.speaker ? '<span class="gv-bubble-speaker">' + esc(sc.speaker) + '</span>' : '') +
                  sc.speechHtml +
                '</div>'
              : '') +
            (sc.hotspots
              ? sc.hotspots.map((hs, hi) => {
                  const hx = (hasDual && dMode === 'wo' && typeof hs.xWo === 'number') ? hs.xWo : hs.x;
                  const hy = (hasDual && dMode === 'wo' && typeof hs.yWo === 'number') ? hs.yWo : hs.y;
                  return '<button type="button" class="gv-hotspot-btn' + (hi === hsIdx ? ' is-active' : '') + '" data-gv-hs="' + hi + '" style="left:' + hx + '%;top:' + hy + '%;" title="' + esc(hs.label) + '" aria-label="' + esc(hs.label) + '">' +
                    esc(hs.num) +
                  '</button>';
                }).join('')
              : '') +
          '</div>' +

          (activeHs
            ? '<div class="gv-hotspot-panel">' +
                '<div class="gv-hs-box' + (hasDual && dMode === 'wohin' ? ' is-focus' : '') + '" data-gv-dual="wohin" style="cursor:pointer">' +
                  '<div class="gv-hs-box-kicker">→ Wohin? · Bewegung (Akkusativ)</div>' +
                  '<div class="gv-hs-box-sent">' + activeHs.wohin + '</div>' +
                  '<div class="gv-hs-box-note">' + esc(activeHs.wohinNote) + '</div>' +
                '</div>' +
                '<div class="gv-hs-box' + (hasDual && dMode === 'wo' ? ' is-focus' : '') + '" data-gv-dual="wo" style="cursor:pointer">' +
                  '<div class="gv-hs-box-kicker">● Wo? · Position / Ruhe (Dativ)</div>' +
                  '<div class="gv-hs-box-sent">' + activeHs.wo + '</div>' +
                  '<div class="gv-hs-box-note">' + esc(activeHs.woNote) + '</div>' +
                '</div>' +
              '</div>'
            : '') +

          '<div class="gv-caption-bar">' +
            '<div class="gv-caption-main">' +
              '<span class="gv-caption-tag">' + esc(sc.tag) + '</span>' +
              '<p class="gv-caption-text">' + esc(sc.caption) + '</p>' +
            '</div>' +
            '<div class="gv-caption-actions">' +
              '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(activeHs ? (activeHs.wohin.replace(/<[^>]+>/g, '') + ' ' + activeHs.wo.replace(/<[^>]+>/g, '')) : sc.speakText) + '">🔊 Anhören</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-gv-scene="' + nextIdx + '">' + (sIdx < data.scenes.length - 1 ? 'Nächste Szene →' : 'Szene 1 wiederholen ↺') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        (data.insight
          ? '<section class="gv-insight-box">' +
              '<div class="gv-insight-kicker">' + esc(data.insight.kicker) + '</div>' +
              '<h3 class="gv-insight-title">' + esc(data.insight.title) + '</h3>' +
              '<p class="gv-insight-lead">' + esc(data.insight.lead) + '</p>' +
              '<div class="gv-insight-parts">' +
                data.insight.parts.map(p =>
                  '<div class="gv-insight-part">' +
                    '<span class="gv-insight-role">' + esc(p.role) + '</span>' +
                    '<strong class="gv-insight-word">' + esc(p.text) + '</strong>' +
                    '<span class="gv-insight-note">' + esc(p.note) + '</span>' +
                  '</div>'
                ).join('') +
              '</div>' +
              '<div class="gv-insight-sum">' + esc(data.insight.summary) + '</div>' +
            '</section>'
          : '') +

        '<div class="gv-guide-grid">' +
          '<section class="gv-panel">' +
            '<h3 class="gv-panel-title">' + esc(data.tableTitle) + '</h3>' +
            '<table class="gv-table">' +
              '<thead><tr>' + data.tableHead.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead>' +
              '<tbody>' +
                data.tableRows.map(row =>
                  '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</section>' +

          '<section class="gv-panel">' +
            '<h3 class="gv-panel-title">' + esc(data.trapsTitle) + '</h3>' +
            '<div class="gv-trap-list">' +
              data.traps.map(tr =>
                '<div class="gv-trap-item">' +
                  '<div><span class="gv-trap-bad">✗ ' + esc(tr.bad) + '</span></div>' +
                  '<div><span class="gv-trap-good">✓ ' + esc(tr.good) + '</span></div>' +
                  '<span class="gv-trap-why">' + esc(tr.why) + '</span>' +
                '</div>'
              ).join('') +
            '</div>' +
          '</section>' +
        '</div>' +

        '<div class="work-foot">' +
          (praxisCount
            ? '<button type="button" class="btn btn-soft" id="btnToSatzbauPraxis">✍ Satzbau-Praxis (' + praxisCount + ' freie Sätze)</button>'
            : '<span></span>') +
          '<button type="button" class="btn btn-primary" id="btnToRegel">Weiter: Übungen (' + totalUeb + ') →</button>' +
        '</div>' +
      '</div>'
    );
  }

  function wire(root, g, onRerender, onSpeak, onOpenPraxis) {
    const stage = root.querySelector('#gvVisualStage');
    if (!stage) return;

    stage.querySelectorAll('[data-gv-scene]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.sceneIdx[g.id] = Number(btn.dataset.gvScene) || 0;
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gv-hs]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.hotspotIdx[g.id] = Number(btn.dataset.gvHs) || 0;
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gv-dual]').forEach(el => {
      el.addEventListener('click', () => {
        st.dualMode[g.id] = el.dataset.gvDual === 'wo' ? 'wo' : 'wohin';
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gvm-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.modalTab = Number(btn.dataset.gvmTab) || 0;
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gvm-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.modalFilter = btn.dataset.gvmFilter || 'all';
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gvm-satz]').forEach(row => {
      const selectRow = () => {
        st.modalSatzIdx = Number(row.dataset.gvmSatz) || 0;
        onRerender();
      };
      row.addEventListener('click', (e) => {
        if (e.target && e.target.closest('[data-gv-speak]')) return;
        selectRow();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRow();
        }
      });
    });

    stage.querySelectorAll('[data-gvs-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.satzTab = Number(btn.dataset.gvsTab) || 0;
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gvs-perm]').forEach(el => {
      const pick = () => {
        st.satzPermIdx = Number(el.dataset.gvsPerm) || 0;
        onRerender();
      };
      el.addEventListener('click', (e) => {
        if (e.target && e.target.closest('[data-gv-speak]')) return;
        pick();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    stage.querySelectorAll('[data-gvs-klammer]').forEach(row => {
      const pick = () => {
        st.satzKlammerIdx = Number(row.dataset.gvsKlammer) || 0;
        onRerender();
      };
      row.addEventListener('click', (e) => {
        if (e.target && e.target.closest('[data-gv-speak]')) return;
        pick();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    stage.querySelectorAll('[data-gvb-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.boardTab[g.id] = Number(btn.dataset.gvbTab) || 0;
        onRerender();
      });
    });

    stage.querySelectorAll('[data-gvb-pick]').forEach(row => {
      const pick = () => {
        const tIdx = st.boardTab[g.id] || 0;
        st.boardPick[g.id + '_' + tIdx] = Number(row.dataset.gvbPick) || 0;
        onRerender();
      };
      row.addEventListener('click', (e) => {
        if (e.target && e.target.closest('[data-gv-speak]')) return;
        pick();
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    const perfStage = stage.querySelector('#gvpStage');
    if (perfStage && VISUAL_TOPICS[g.id] && VISUAL_TOPICS[g.id].morphVerbs) {
      clearPerfTimers();
      const vData = VISUAL_TOPICS[g.id].morphVerbs[Math.min(st.perfVerbIdx || 0, VISUAL_TOPICS[g.id].morphVerbs.length - 1)];
      const noteEl = stage.querySelector('#gvpStepNote');
      const pauseBtn = stage.querySelector('#btnPerfPause');
      let isPaused = false;

      const applyStepInPlace = (s) => {
        st.perfStep = s;
        perfStage.dataset.step = String(s);
        stage.querySelectorAll('[data-gvp-step]').forEach(b => {
          b.classList.toggle('is-active', Number(b.dataset.gvpStep) === s);
        });
        if (noteEl && vData.stepNotes[s - 1]) {
          noteEl.textContent = vData.stepNotes[s - 1];
        }
      };

      const stepDelayMs = () => {
        const sp = st.perfSpeed || 1;
        return sp === 0.5 ? 4000 : (sp === 2 ? 1200 : 2400);
      };

      const runSequence = (fromStep) => {
        clearPerfTimers();
        isPaused = false;
        if (pauseBtn) pauseBtn.textContent = '⏸ Pause';
        let cur = fromStep;
        applyStepInPlace(cur);
        perfAnimTimer = setInterval(() => {
          if (!document.body.contains(perfStage)) { clearPerfTimers(); return; }
          cur++;
          if (cur > 4) {
            clearPerfTimers();
            if (pauseBtn) pauseBtn.textContent = '✓ Fertig';
            return;
          }
          applyStepInPlace(cur);
        }, stepDelayMs());
      };

      stage.querySelectorAll('[data-gvp-speed]').forEach(btn => {
        btn.addEventListener('click', () => {
          st.perfSpeed = Number(btn.dataset.gvpSpeed) || 1;
          stage.querySelectorAll('[data-gvp-speed]').forEach(b => {
            b.classList.toggle('is-active', Number(b.dataset.gvpSpeed) === st.perfSpeed);
          });
          if (perfAnimTimer && (st.perfStep || 1) < 4) {
            runSequence(st.perfStep || 1);
          }
        });
      });

      const skipBtn = stage.querySelector('#btnPerfSkip');
      if (skipBtn) {
        skipBtn.addEventListener('click', () => {
          clearPerfTimers();
          isPaused = true;
          if (pauseBtn) pauseBtn.textContent = '✓ Fertig';
          applyStepInPlace(4);
        });
      }

      stage.querySelectorAll('[data-gvp-verb]').forEach(btn => {
        btn.addEventListener('click', () => {
          clearPerfTimers();
          st.perfVerbIdx = Number(btn.dataset.gvpVerb) || 0;
          st.perfStep = 1;
          onRerender();
        });
      });

      stage.querySelectorAll('[data-gvp-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          clearPerfTimers();
          isPaused = true;
          if (pauseBtn) pauseBtn.textContent = '▶ Weiter';
          applyStepInPlace(Number(btn.dataset.gvpStep) || 1);
        });
      });

      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          if (perfAnimTimer || perfAutoTimer) {
            clearPerfTimers();
            isPaused = true;
            pauseBtn.textContent = '▶ Weiter';
          } else {
            const nextS = (st.perfStep || 1) >= 4 ? 1 : (st.perfStep || 1) + 1;
            runSequence(nextS);
          }
        });
      }

      const btnPerfPlay = stage.querySelector('#btnPerfPlay');
      if (btnPerfPlay) {
        btnPerfPlay.addEventListener('click', () => runSequence(1));
      }

      // Autorun quickly (~0.85s) so learners immediately see motion without staring at a blank pause
      if (st.perfStep < 4) {
        perfAutoTimer = setTimeout(() => {
          if (!document.body.contains(perfStage) || isPaused) return;
          runSequence(Math.max(st.perfStep || 1, 1) + 1);
        }, 850);
      }
    }

    stage.querySelectorAll('[data-gv-speak]').forEach(btn => {
      if (typeof onSpeak === 'function') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onSpeak(btn.dataset.gvSpeak);
        });
      }
    });

    const btnPraxis = stage.querySelector('#btnToSatzbauPraxis');
    if (btnPraxis && typeof onOpenPraxis === 'function') {
      btnPraxis.addEventListener('click', onOpenPraxis);
    }
  }

  return { hasTopic, render, wire, VISUAL_TOPICS };
})();
