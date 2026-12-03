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
    dualMode: {}     // topicId -> 'wohin' | 'wo'
  };

  const VISUAL_TOPICS = {
    'a1-artikel-best-unbest': {
      kicker: 'Visuelles Verstehen · Bildergeschichte',
      scenes: [
        {
          tab: 'Neu im Gespräch (ein)',
          img: 'assets/img/grammatik/artikel-1-neu.jpg',
          alt: 'Lina zeigt im Park auf einen Hund, den sie zum ersten Mal sieht.',
          speaker: 'Lina',
          bubbleStyle: 'left:24%;top:5%;',
          speechHtml: 'Schau mal! Da läuft <span class="gv-hl">ein</span> Hund!',
          speakText: 'Schau mal! Da läuft ein Hund!',
          tag: '1 · Neu & unbestimmt',
          caption: 'Lina sieht den Hund zum ersten Mal. Niemand weiß noch, welcher Hund es ist → unbestimmter Artikel (ein / eine / einen).',
          svg:
            '<ellipse class="gv-ring-pulse" cx="694" cy="404" rx="68" ry="84" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="694" cy="404" rx="68" ry="84" fill="none" stroke="#23498a" stroke-width="3" stroke-dasharray="10 6"/>' +
            '<rect x="642" y="284" width="104" height="30" rx="15" fill="#23498a"/>' +
            '<text x="694" y="304" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">? ein Hund</text>'
        },
        {
          tab: 'Schon bekannt (der)',
          img: 'assets/img/grammatik/artikel-2-bekannt.jpg',
          alt: 'Lina streichelt denselben Hund, der jetzt direkt bei ihr sitzt.',
          speaker: 'Lina',
          bubbleStyle: 'right:4%;top:7%;',
          speechHtml: '<span class="gv-hl">Der</span> Hund ist so freundlich!',
          speakText: 'Der Hund ist so freundlich!',
          tag: '2 · Schon bekannt',
          caption: 'Jetzt sprechen beide über genau diesen Hund aus Szene 1 → bestimmter Artikel (der / die / das / den).',
          svg:
            '<ellipse class="gv-ring-pulse" cx="614" cy="364" rx="134" ry="164" fill="rgba(41,86,163,0.06)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="614" cy="364" rx="134" ry="164" fill="none" stroke="#23498a" stroke-width="3"/>' +
            '<rect x="654" y="154" width="128" height="30" rx="15" fill="#23498a"/>' +
            '<text x="718" y="174" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">✓ der Hund</text>'
        },
        {
          tab: 'Ohne Artikel (∅)',
          img: 'assets/img/grammatik/artikel-3-null.jpg',
          alt: 'Herr Weber sitzt im Café mit einer Tasse Kaffee und einem Notizbuch.',
          speaker: 'Herr Weber',
          bubbleStyle: 'left:4%;top:7%;',
          speechHtml: 'Ich bin <span class="gv-hl">∅</span> Lehrer und trinke gern <span class="gv-hl">∅</span> Kaffee.',
          speakText: 'Ich bin Lehrer und trinke gern Kaffee.',
          tag: '3 · Nullartikel (∅)',
          caption: 'Berufe nach „sein“ (Lehrer), unzählbare Getränke & Stoffe (Kaffee, Wasser, Zeit) sowie unbestimmter Plural stehen ohne Artikel.',
          svg:
            '<ellipse class="gv-ring-pulse" cx="722" cy="436" rx="56" ry="44" fill="rgba(41,86,163,0.09)" stroke="#ffffff" stroke-width="4.5"/>' +
            '<ellipse cx="722" cy="436" rx="56" ry="44" fill="none" stroke="#23498a" stroke-width="2.8"/>' +
            '<rect x="662" y="356" width="120" height="28" rx="14" fill="#23498a"/>' +
            '<text x="722" y="375" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">∅ Kaffee</text>'
        }
      ],
      tableTitle: 'Auf einen Blick · Wann welcher Artikel?',
      tableHead: ['Situation', 'Artikel', 'Beispiel'],
      tableRows: [
        ['Zum ersten Mal erwähnt / egal welches', 'ein · eine · einen', 'Herr Weber kauft <strong>einen</strong> Tisch und <strong>eine</strong> Lampe.'],
        ['Schon bekannt / genau dieses Ding', 'der · die · das · den', '<strong>Der</strong> Tisch steht im Wohnzimmer.'],
        ['Einmalig auf der Welt', 'der · die · das', '<strong>Die</strong> Sonne scheint heute warm.'],
        ['Beruf · Nationalität · Stoff · Plural (unbestimmt)', '∅ (kein Artikel)', 'Frau Weber ist <strong>∅</strong> Ärztin. Sie kauft <strong>∅</strong> Blumen.']
      ],
      trapsTitle: 'Typische Fehler bei Artikeln',
      traps: [
        {
          bad: 'Frau Weber ist eine Ärztin.',
          good: 'Frau Weber ist Ärztin.',
          why: 'Berufe nach „sein / werden / arbeiten als“ stehen ohne Artikel (Nullartikel).'
        },
        {
          bad: 'Ich kaufe ein Blumen und ein Kaffee.',
          good: 'Ich kaufe Blumen und Kaffee.',
          why: 'Unbestimmter Plural („Blumen“) und unzählbare Getränke/Stoffe („Kaffee“) haben KEINEN unbestimmten Artikel.'
        },
        {
          bad: 'Ich sehe ein Hund. Ein Hund ist groß.',
          good: 'Ich sehe einen Hund. Der Hund ist groß.',
          why: 'Akkusativ maskulin: ein → einen. Bei der 2. Erwähnung ist der Hund bekannt → Der Hund!'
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

    'a1-nom-akk': {
      kicker: 'Visuelles Verstehen · Wer handelt? Wen oder was?',
      scenes: [
        {
          tab: 'Subjekt (Nom.) → Objekt (Akk.)',
          img: 'assets/img/grammatik/nomakk-1-wer-wen.jpg',
          alt: 'Herr Weber kauft in einer Bäckerei einen Kaffee und ein Baguette.',
          speaker: 'In der Bäckerei',
          bubbleStyle: 'left:44%;top:4%;max-width:40%;',
          speechHtml: '<span class="gv-hl">Der Mann</span> kauft <span class="gv-hl">einen Kaffee</span>.',
          speakText: 'Der Mann kauft einen Kaffee.',
          tag: '1 · Nominativ (Wer?) → Akkusativ (Was?)',
          caption: 'Wer handelt? → Der Mann (Nominativ, Subjekt). Was kauft er? → einen Kaffee (Akkusativ, Direktobjekt: maskulin ein → einen!).',
          svg:
            '<defs><marker id="gvNomArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<ellipse class="gv-ring-pulse" cx="680" cy="318" rx="44" ry="48" fill="rgba(41,86,163,0.10)" stroke="#ffffff" stroke-width="4.5"/>' +
            '<ellipse cx="680" cy="318" rx="44" ry="48" fill="none" stroke="#23498a" stroke-width="2.8"/>' +
            '<rect x="596" y="230" width="168" height="28" rx="14" fill="#23498a"/>' +
            '<text x="680" y="249" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Akk. · einen Kaffee</text>' +
            '<path class="gv-arrow-dash" d="M 435 280 Q 535 255 628 292" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 435 280 Q 535 255 628 292" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvNomArr)"/>'
        },
        {
          tab: 'Nur der Artikel zeigt die Rolle!',
          img: 'assets/img/grammatik/nomakk-2-rollentausch.jpg',
          alt: 'Ein Golden Retriever schaut im Park fröhlich zu einem lächelnden Mann hinüber.',
          speaker: 'Wortstellung & Kasus',
          bubbleStyle: 'left:3%;top:3%;max-width:52%;',
          speechHtml: '<span class="gv-hl">Der Hund</span> sieht <span class="gv-hl">den Mann</span>. = <span class="gv-hl">Den Mann</span> sieht <span class="gv-hl">der Hund</span>!',
          speakText: 'Der Hund sieht den Mann. Den Mann sieht der Hund.',
          tag: '2 · Warum der Artikel so wichtig ist',
          caption: 'Im Deutschen kann das Objekt auch auf Position 1 stehen! Nicht der Platz, sondern der Artikel („der“ = Subjekt, „den“ = Objekt) zeigt, wer handelt.',
          svg:
            '<defs><marker id="gvNomArr2" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<rect x="108" y="514" width="174" height="30" rx="15" fill="#23498a"/>' +
            '<text x="195" y="534" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Nom. · der Hund</text>' +
            '<rect x="712" y="514" width="174" height="30" rx="15" fill="#23498a"/>' +
            '<text x="799" y="534" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Akk. · den Mann</text>' +
            '<path class="gv-arrow-dash" d="M 382 262 Q 515 225 650 232" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 382 262 Q 515 225 650 232" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvNomArr2)"/>'
        }
      ],
      tableTitle: 'Auf einen Blick · Nur maskulin ändert sich!',
      tableHead: ['Genus', 'Nominativ (Wer? / Was?)', 'Akkusativ (Wen? / Was?)'],
      tableRows: [
        ['<strong>maskulin</strong>', 'der · ein · kein · mein', '<strong>den · einen · keinen · meinen</strong>'],
        ['neutral', 'das · ein · kein · mein', 'das · ein · kein · mein (bleibt gleich)'],
        ['feminin', 'die · eine · keine · meine', 'die · eine · keine · meine (bleibt gleich)'],
        ['Plural', 'die · — · keine · meine', 'die · — · keine · meine (bleibt gleich)']
      ],
      trapsTitle: 'Typische Fehler bei Nominativ & Akkusativ',
      traps: [
        {
          bad: 'Herr Weber nimmt der Bus zur Arbeit.',
          good: 'Herr Weber nimmt den Bus zur Arbeit.',
          why: '„nehmen“ verlangt Akkusativ — maskulin: der Bus → den Bus!'
        },
        {
          bad: 'Das ist einen neuen Tisch.',
          good: 'Das ist ein neuer Tisch.',
          why: 'Nach „sein / werden / bleiben“ steht IMMER Nominativ, niemals Akkusativ!'
        },
        {
          bad: 'Diesen Tisch kauft Herr und Frau Weber.',
          good: 'Diesen Tisch kaufen Herr und Frau Weber.',
          why: '„Diesen Tisch“ ist Akkusativ (Objekt auf Pos. 1); das Subjekt ist „Herr und Frau Weber“ (Plural → kaufen)!'
        }
      ]
    },

    'a1-nomen-artikel': {
      kicker: 'Visuelles Verstehen · Genus & Komposita',
      scenes: [
        {
          tab: '3 Genera (der · die · das)',
          img: 'assets/img/grammatik/genus-1-dinge.jpg',
          alt: 'Ein Holzstuhl, eine Keramiklampe und ein aufgeschlagenes Buch auf einem Schreibtisch.',
          speaker: 'Immer mit Artikel lernen!',
          bubbleStyle: 'right:4%;top:6%;',
          speechHtml: '<span class="gv-hl">der</span> Stuhl · <span class="gv-hl">die</span> Lampe · <span class="gv-hl">das</span> Buch',
          speakText: 'der Stuhl, die Lampe, das Buch.',
          tag: '1 · Jedes Nomen hat ein festes Genus',
          caption: 'Im Deutschen hat jedes Ding ein grammatisches Geschlecht (maskulin, feminin, neutral). Lerne jedes neue Nomen immer zusammen mit seinem Artikel!',
          svg:
            '<rect x="64" y="346" width="128" height="30" rx="15" fill="#23498a"/>' +
            '<text x="128" y="366" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">der Stuhl</text>' +
            '<rect x="394" y="114" width="132" height="30" rx="15" fill="#23498a"/>' +
            '<text x="460" y="134" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">die Lampe</text>' +
            '<rect x="682" y="328" width="126" height="30" rx="15" fill="#23498a"/>' +
            '<text x="745" y="348" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">das Buch</text>'
        },
        {
          tab: 'Komposita · Letztes Wort gewinnt!',
          img: 'assets/img/grammatik/genus-2-komposita.jpg',
          alt: 'Eine Hand hält einen Messingschlüssel vor einer geöffneten Hotelzimmertür.',
          speaker: 'Goldene Komposita-Regel',
          bubbleStyle: 'left:34%;top:5%;',
          speechHtml: 'das Zimmer + <span class="gv-hl">der</span> Schlüssel = <span class="gv-hl">der</span> Zimmerschlüssel',
          speakText: 'das Zimmer plus der Schlüssel ist der Zimmerschlüssel.',
          tag: '2 · Das letzte Wort bestimmt den Artikel',
          caption: 'Bei zusammengesetzten Nomen (Komposita) zählt immer NUR das letzte Wort: „Schlüssel“ ist maskulin → also „der Zimmerschlüssel“!',
          svg:
            '<ellipse class="gv-ring-pulse" cx="622" cy="316" rx="64" ry="104" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="622" cy="316" rx="64" ry="104" fill="none" stroke="#23498a" stroke-width="3"/>' +
            '<rect x="136" y="458" width="138" height="30" rx="15" fill="rgba(20,43,80,0.85)"/>' +
            '<text x="205" y="478" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">das Zimmer</text>' +
            '<rect x="540" y="438" width="164" height="30" rx="15" fill="#23498a"/>' +
            '<text x="622" y="458" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">✓ der Schlüssel</text>'
        }
      ],
      tableTitle: 'Sichere Endungs-Signale (Merkhilfen)',
      tableHead: ['Artikel', 'Typische Endungen & Gruppen', 'Beispiele'],
      tableRows: [
        ['<strong>der</strong> (mask.)', '-er · -ig · -ling · -or · Tage · Monate · Jahreszeiten', 'der Lehr<strong>er</strong> · der Hon<strong>ig</strong> · der Montag'],
        ['<strong>die</strong> (fem.)', '-ung · -heit · -keit · -schaft · -tion · -tät · oft -e', 'die Wohn<strong>ung</strong> · die Frei<strong>heit</strong> · die Lamp<strong>e</strong>'],
        ['<strong>das</strong> (neut.)', '-chen · -lein · -ment · -um · Ge- · Infinitive als Nomen', 'das Mäd<strong>chen</strong> · das Doku<strong>ment</strong> · das Essen'],
        ['<strong>die</strong> (Plural)', 'Im Plural haben ALLE Genera denselben Artikel: <strong>die</strong>', 'die Stühle · die Lampen · die Bücher']
      ],
      trapsTitle: 'Typische Fehler bei Nomen & Artikeln',
      traps: [
        {
          bad: 'die Mädchen spielt im Park.',
          good: 'das Mädchen spielt im Park.',
          why: 'Alle Nomen auf „-chen“ und „-lein“ sind IMMER neutral (das) — auch bei Personen!'
        },
        {
          bad: 'das Zimmerschlüssel liegt auf dem Tisch.',
          good: 'der Zimmerschlüssel liegt auf dem Tisch.',
          why: 'Bei Komposita bestimmt immer das LETZTE Wort („der Schlüssel“) den Artikel!'
        },
        {
          bad: 'der Blume · das Zeitung',
          good: 'die Blume · die Zeitung',
          why: 'Endung „-ung“ ist zu 100% feminin (die), und die meisten Nomen auf „-e“ sind feminin.'
        }
      ]
    },

    'a1-kasus-training': {
      kicker: 'Visuelles Verstehen · Nominativ · Akkusativ · Dativ',
      scenes: [
        {
          tab: 'Das Kasus-Dreieck (Nom. + Dat. + Akk.)',
          img: 'assets/img/grammatik/kasus-1-dreieck.jpg',
          alt: 'Herr Weber schenkt seiner Frau ein verpacktes Geburtstagsgeschenk.',
          speaker: '3 Rollen in einem Satz',
          bubbleStyle: 'left:35%;top:4%;max-width:58%;',
          speechHtml: '<span class="gv-hl">Herr Weber</span> schenkt <span class="gv-hl">seiner Frau</span> <span class="gv-hl">ein Geschenk</span>.',
          speakText: 'Herr Weber schenkt seiner Frau ein Geschenk.',
          tag: '1 · Wer? (Nom.) · Wem? (Dat.) · Was? (Akk.)',
          caption: 'Bei Geben-Verben (schenken, geben, zeigen, bringen) gibt es drei klare Rollen: Subjekt (Nom.), Empfänger/Person (Dativ) und Ding (Akkusativ)!',
          svg:
            '<defs><marker id="gvKasArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<rect x="74" y="486" width="176" height="30" rx="15" fill="#23498a"/>' +
            '<text x="162" y="506" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Nom. · Wer?</text>' +
            '<ellipse class="gv-ring-pulse" cx="550" cy="390" rx="108" ry="66" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="4.5"/>' +
            '<ellipse cx="550" cy="390" rx="108" ry="66" fill="none" stroke="#23498a" stroke-width="2.8"/>' +
            '<rect x="462" y="282" width="176" height="30" rx="15" fill="#23498a"/>' +
            '<text x="550" y="302" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Akk. · Was? (Ding)</text>' +
            '<rect x="730" y="486" width="194" height="30" rx="15" fill="#23498a"/>' +
            '<text x="827" y="506" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Dat. · Wem? (Person)</text>' +
            '<path class="gv-arrow-dash" d="M 652 355 Q 705 335 745 340" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 652 355 Q 705 335 745 340" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvKasArr)"/>'
        },
        {
          tab: 'Reine Dativverben (helfen · danken)',
          img: 'assets/img/grammatik/kasus-2-helfen.jpg',
          alt: 'Ein junger Mann hilft einer älteren Frau, die Einkaufstasche die Treppe hochzutragen.',
          speaker: 'Dativverb · Wem?',
          bubbleStyle: 'left:2%;top:3%;max-width:44%;',
          speechHtml: '<span class="gv-hl">Der junge Mann</span> hilft <span class="gv-hl">der älteren Frau</span>.',
          speakText: 'Der junge Mann hilft der älteren Frau.',
          tag: '2 · Verben, die IMMER Dativ verlangen',
          caption: 'Wichtige Verben wie helfen, danken, gehören, gefallen, passen und schmecken haben KEIN Akkusativobjekt — ihr Objekt steht immer im Dativ!',
          svg:
            '<defs><marker id="gvKasArr2" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<rect x="652" y="468" width="198" height="30" rx="15" fill="#23498a"/>' +
            '<text x="751" y="488" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Dativ · der Frau</text>' +
            '<path class="gv-arrow-dash" d="M 432 232 Q 515 198 590 218" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 432 232 Q 515 198 590 218" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvKasArr2)"/>'
        }
      ],
      tableTitle: 'Alle 3 Fälle auf einen Blick (bestimmter Artikel)',
      tableHead: ['Fall & Frage', 'mask.', 'neut.', 'fem.', 'Plural'],
      tableRows: [
        ['<strong>Nominativ</strong> (Wer? Was?)', 'der', 'das', 'die', 'die'],
        ['<strong>Akkusativ</strong> (Wen? Was?)', '<strong>den</strong>', 'das', 'die', 'die'],
        ['<strong>Dativ</strong> (Wem?)', '<strong>dem</strong>', '<strong>dem</strong>', '<strong>der</strong>', '<strong>den + -n</strong>']
      ],
      trapsTitle: 'Typische Kasus-Fehler vermeiden',
      traps: [
        {
          bad: 'Ich helfe die Frau. / Ich danke dich.',
          good: 'Ich helfe der Frau. / Ich danke dir.',
          why: '„helfen“ und „danken“ verlangen immer Dativ (die → der, du → dir)!'
        },
        {
          bad: 'Die Lehrerin erklärt den Schüler die Regel.',
          good: 'Die Lehrerin erklärt den Schülern die Regel.',
          why: 'Im Dativ Plural bekommt das Nomen fast immer ein „-n“ (den Schülern, den Kindern)!'
        },
        {
          bad: 'Er schenkt ein Buch seiner Mutter.',
          good: 'Er schenkt seiner Mutter ein Buch.',
          why: 'Standard-Reihenfolge bei zwei Nomen: zuerst Dativ (Person), dann Akkusativ (Sache)!'
        }
      ]
    },

    'a1-personalpronomen': {
      kicker: 'Visuelles Verstehen · Perspektive & Stellvertreter',
      scenes: [
        {
          tab: 'Im Gespräch: ich ↔ du',
          img: 'assets/img/grammatik/pronomen-1-ich-du.jpg',
          alt: 'Lukas und Mia stehen im sonnigen Universitäts-Innenhof und sprechen freundlich miteinander.',
          speaker: 'Lukas spricht mit Mia',
          bubbleStyle: 'left:38%;top:4%;max-width:56%;',
          speechHtml: '<span class="gv-hl">Ich</span> sehe <span class="gv-hl">dich</span> und helfe <span class="gv-hl">dir</span> gern!',
          speakText: 'Ich sehe dich und helfe dir gern!',
          tag: '1 · Perspektivwechsel: Wer spricht? Mit wem?',
          caption: '„ich / mich / mir“ zeigt immer auf den Sprecher. „du / dich / dir“ zeigt auf das Gegenüber — und ändert sich je nach Fall (Nom. / Akk. / Dat.)!',
          svg:
            '<defs><marker id="gvProArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<rect x="140" y="486" width="150" height="30" rx="15" fill="#23498a"/>' +
            '<text x="215" y="506" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ich · Sprecher</text>' +
            '<rect x="650" y="486" width="194" height="30" rx="15" fill="#23498a"/>' +
            '<text x="747" y="506" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">du → dich / dir</text>' +
            '<path class="gv-arrow-dash" d="M 358 242 Q 490 205 628 242" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 358 242 Q 490 205 628 242" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvProArr)"/>'
        },
        {
          tab: 'Dinge ersetzen: er · sie · es',
          img: 'assets/img/grammatik/pronomen-2-er-sie-es.jpg',
          alt: 'Zwei Freundinnen im Café mit einer Handtasche, einer Kaffeetasse und einem blauen Buch auf dem Tisch.',
          speaker: 'Pronomen ersetzen Nomen',
          bubbleStyle: 'left:42%;top:4%;max-width:52%;',
          speechHtml: 'der Kaffee → <span class="gv-hl">er / ihn</span> · die Tasche → <span class="gv-hl">sie</span> · das Buch → <span class="gv-hl">es</span>',
          speakText: 'Der Kaffee, ich trinke ihn. Die Tasche, ich mag sie. Das Buch, ich lese es.',
          tag: '2 · Auch Dinge sind er / sie / es (nicht alles „es“!)',
          caption: 'Achtung für Lernende: Im Deutschen richtet sich das Pronomen nach dem ARTIKEL (der → er/ihn, die → sie, das → es) — nicht danach, ob es ein Mensch oder ein Ding ist!',
          svg:
            '<rect x="36" y="346" width="152" height="28" rx="14" fill="#23498a"/>' +
            '<text x="112" y="365" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">die Tasche → sie</text>' +
            '<rect x="292" y="406" width="174" height="28" rx="14" fill="#23498a"/>' +
            '<text x="379" y="425" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">der Kaffee → ihn</text>' +
            '<rect x="526" y="426" width="146" height="28" rx="14" fill="#23498a"/>' +
            '<text x="599" y="445" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">das Buch → es</text>'
        }
      ],
      tableTitle: 'Personalpronomen in allen 3 Fällen',
      tableHead: ['Nominativ', 'Akkusativ (Wen?)', 'Dativ (Wem?)'],
      tableRows: [
        ['ich · du', '<strong>mich · dich</strong>', '<strong>mir · dir</strong>'],
        ['er · sie · es', '<strong>ihn</strong> · sie · es', '<strong>ihm · ihr · ihm</strong>'],
        ['wir · ihr', 'uns · euch', 'uns · euch'],
        ['sie (Pl.) · Sie', 'sie · Sie', '<strong>ihnen · Ihnen</strong>']
      ],
      trapsTitle: 'Typische Fehler bei Personalpronomen',
      traps: [
        {
          bad: 'Wo ist der Kaffee? — Es steht auf dem Tisch.',
          good: 'Wo ist der Kaffee? — Er steht auf dem Tisch.',
          why: '„der Kaffee“ ist maskulin → das Pronomen ist „er“ (Akk.: „ihn“), NICHT „es“!'
        },
        {
          bad: 'Kannst du mich bitte helfen?',
          good: 'Kannst du mir bitte helfen?',
          why: '„helfen“ verlangt Dativ → ich → mir (nicht mich!).'
        },
        {
          bad: 'Wie geht es dich?',
          good: 'Wie geht es dir? / Wie geht es Ihnen?',
          why: 'Die feste Wendung „es geht + Dativ“ braucht immer mir / dir / ihm / ihr / Ihnen.'
        }
      ]
    },

    'a1-possessiv': {
      kicker: 'Visuelles Verstehen · Besitzer & Endung (2 Schritte)',
      scenes: [
        {
          tab: 'sein (er) vs. ihr (sie)',
          img: 'assets/img/grammatik/possessiv-1-sein-ihr.jpg',
          alt: 'Lukas hält sein Fahrrad, Mia trägt ihre braune Tasche und ihren roten Regenschirm.',
          speaker: 'Wem gehört es?',
          bubbleStyle: 'left:37%;top:4%;max-width:32%;',
          speechHtml: 'Lukas → <span class="gv-hl">sein</span> Fahrrad · Mia → <span class="gv-hl">ihre</span> Tasche &amp; <span class="gv-hl">ihr</span> Schirm',
          speakText: 'Das ist Lukas und sein Fahrrad. Das ist Mia mit ihrer Tasche und ihrem Schirm.',
          tag: '1 · Erst der Besitzer (sein / ihr), dann die Endung!',
          caption: 'Der Stamm zeigt den BESITZER (er → sein, sie → ihr). Die Endung (-e / -en / -em / -er) richtet sich nach dem folgenden NOMEN (die Tasche → ihre Tasche)!',
          svg:
            '<rect x="92" y="484" width="154" height="30" rx="15" fill="#23498a"/>' +
            '<text x="169" y="504" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">sein Fahrrad</text>' +
            '<rect x="594" y="484" width="144" height="30" rx="15" fill="#23498a"/>' +
            '<text x="666" y="504" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ihre Tasche</text>' +
            '<rect x="780" y="484" width="136" height="30" rx="15" fill="#23498a"/>' +
            '<text x="848" y="504" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ihr Schirm</text>'
        },
        {
          tab: 'unser / euer / ihr (Familie)',
          img: 'assets/img/grammatik/possessiv-2-familie.jpg',
          alt: 'Eine glückliche Familie sitzt zusammen auf dem Sofa im hellen Wohnzimmer.',
          speaker: 'Familie Weber',
          bubbleStyle: 'left:15%;top:5%;',
          speechHtml: 'Das ist <span class="gv-hl">unsere</span> Familie — das sind <span class="gv-hl">unsere</span> Kinder und <span class="gv-hl">unser</span> Wohnzimmer.',
          speakText: 'Das ist unsere Familie. Das sind unsere Kinder und unser Wohnzimmer.',
          tag: '2 · Gleiche Endungen wie „ein / kein“',
          caption: 'Possessivartikel funktionieren genau wie „ein / kein“: vor feminin und Plural steht im Nominativ immer „-e“ (unsere Familie, unsere Kinder), vor maskulin/neutral keine Endung (unser Haus).',
          svg:
            '<rect x="206" y="488" width="166" height="30" rx="15" fill="#23498a"/>' +
            '<text x="289" y="508" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">unser Sohn</text>' +
            '<rect x="536" y="488" width="176" height="30" rx="15" fill="#23498a"/>' +
            '<text x="624" y="508" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">unsere Tochter</text>'
        }
      ],
      tableTitle: '2-Schritt-System: Besitzer + Endung',
      tableHead: ['Besitzer', 'Stamm', 'mask. / neut. (Nom.)', 'fem. / Plural (Nom.)'],
      tableRows: [
        ['ich · du', 'mein- · dein-', 'mein · dein', 'mein<strong>e</strong> · dein<strong>e</strong>'],
        ['er / es · sie (Sg.)', '<strong>sein- · ihr-</strong>', 'sein · ihr', 'sein<strong>e</strong> · ihr<strong>e</strong>'],
        ['wir · ihr', 'unser- · euer-', 'unser · euer', 'unser<strong>e</strong> · eur<strong>e</strong>'],
        ['sie (Pl.) · Sie', 'ihr- · Ihr-', 'ihr · Ihr', 'ihr<strong>e</strong> · Ihr<strong>e</strong>']
      ],
      trapsTitle: 'Typische Fehler bei Possessivartikeln',
      traps: [
        {
          bad: 'Das ist Lukas und ihr Fahrrad.',
          good: 'Das ist Lukas und sein Fahrrad.',
          why: 'Der Besitzer ist Lukas (er) → immer „sein-“ (auch bei „seine Mutter“!).'
        },
        {
          bad: 'Das ist Mia und sein Bruder.',
          good: 'Das ist Mia und ihr Bruder.',
          why: 'Die Besitzerin ist Mia (sie) → immer „ihr-“ (auch bei „ihr Vater / ihr Bruder“!).'
        },
        {
          bad: 'Herr Weber sucht sein Schlüssel.',
          good: 'Herr Weber sucht seinen Schlüssel.',
          why: 'Im Akkusativ maskulin bekommt der Possessivartikel die Endung „-en“: seinen Schlüssel!'
        }
      ]
    },

    'a2-welche-diese': {
      kicker: 'Visuelles Verstehen · Auswählen & Zeigen (welche- / diese-)',
      scenes: [
        {
          tab: 'Nominativ · Welche Jacke? Diese!',
          img: 'assets/img/grammatik/welchediese-1-laden.jpg',
          alt: 'Eine Kundin zeigt im Kleidungsgeschäft gezielt auf eine dunkelblaue Jacke zwischen drei Jacken.',
          speaker: 'Im Geschäft',
          bubbleStyle: 'left:40%;top:4%;max-width:54%;',
          speechHtml: '„<span class="gv-hl">Welche</span> Jacke gefällt dir?“ — „<span class="gv-hl">Diese</span> Jacke hier!“',
          speakText: 'Welche Jacke gefällt dir? Diese Jacke hier!',
          tag: '1 · Auswahl aus einer Gruppe (feminin: die → welche / diese)',
          caption: '„welch-“ fragt nach einer bestimmten Sache aus mehreren Möglichkeiten. „dies-“ zeigt genau darauf — beide bekommen die Endung des bestimmten Artikels!',
          svg:
            '<ellipse class="gv-ring-pulse" cx="602" cy="348" rx="118" ry="152" fill="rgba(41,86,163,0.06)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="602" cy="348" rx="118" ry="152" fill="none" stroke="#23498a" stroke-width="3"/>' +
            '<rect x="524" y="486" width="156" height="30" rx="15" fill="#23498a"/>' +
            '<text x="602" y="506" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">✓ diese Jacke</text>'
        },
        {
          tab: 'Akkusativ · Welchen Kuchen? Diesen!',
          img: 'assets/img/grammatik/welchediese-2-baecker.jpg',
          alt: 'Eine Kundin zeigt in einer Konditorei durch die Vitrine auf einen Schokoladenkuchen.',
          speaker: 'In der Konditorei',
          bubbleStyle: 'left:40%;top:4%;max-width:30%;',
          speechHtml: '„<span class="gv-hl">Welchen</span> Kuchen möchten Sie?“ — „<span class="gv-hl">Diesen</span> Kuchen, bitte!“',
          speakText: 'Welchen Kuchen möchten Sie? Diesen Kuchen, bitte!',
          tag: '2 · Gleiche Endung wie der / die / das / den / dem',
          caption: '„der Kuchen“ steht nach „möchten“ im Akkusativ → den Kuchen → also „welchen Kuchen?“ und „diesen Kuchen!“ (Endung -en!).',
          svg:
            '<ellipse class="gv-ring-pulse" cx="504" cy="402" rx="84" ry="52" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="4.5"/>' +
            '<ellipse cx="504" cy="402" rx="84" ry="52" fill="none" stroke="#23498a" stroke-width="2.8"/>' +
            '<rect x="406" y="468" width="196" height="30" rx="15" fill="#23498a"/>' +
            '<text x="504" y="488" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Akk. · diesen Kuchen</text>'
        }
      ],
      tableTitle: 'Endungs-Spiegel: genau wie der / die / das!',
      tableHead: ['Fall', 'mask. (der)', 'neut. (das)', 'fem. (die)', 'Plural (die)'],
      tableRows: [
        ['<strong>Nominativ</strong>', 'welch<strong>er</strong> / dies<strong>er</strong>', 'welch<strong>es</strong> / dies<strong>es</strong>', 'welch<strong>e</strong> / dies<strong>e</strong>', 'welch<strong>e</strong> / dies<strong>e</strong>'],
        ['<strong>Akkusativ</strong>', '<strong>welchen / diesen</strong>', 'welch<strong>es</strong> / dies<strong>es</strong>', 'welch<strong>e</strong> / dies<strong>e</strong>', 'welch<strong>e</strong> / dies<strong>e</strong>'],
        ['<strong>Dativ</strong>', '<strong>welchem / diesem</strong>', '<strong>welchem / diesem</strong>', '<strong>welcher / dieser</strong>', '<strong>welchen / diesen</strong>']
      ],
      trapsTitle: 'Typische Fehler bei welche- & diese-',
      traps: [
        {
          bad: 'Welche Kuchen möchten Sie? — Diese Kuchen!',
          good: 'Welchen Kuchen möchten Sie? — Diesen Kuchen!',
          why: '„der Kuchen“ im Akkusativ → den → welchen / diesen!'
        },
        {
          bad: 'Mit welche Bus fahren wir? — Mit diese Bus.',
          good: 'Mit welchem Bus fahren wir? — Mit diesem Bus.',
          why: '„mit“ verlangt immer Dativ (der Bus → dem Bus → welchem / diesem Bus)!'
        },
        {
          bad: 'Welches Schuhe kaufst du?',
          good: 'Welche Schuhe kaufst du? — Diese Schuhe!',
          why: '„die Schuhe“ ist Plural → im Nominativ & Akkusativ immer „welche / diese“.'
        }
      ]
    },

    'a2-reflexiv': {
      kicker: 'Visuelles Verstehen · Aktion zurück zu sich selbst',
      scenes: [
        {
          tab: 'Reflexiv · Aktion zurück (sich / mir)',
          img: 'assets/img/grammatik/reflexiv-1-sich.jpg',
          alt: 'Lukas wäscht sich morgens im hellen Badezimmer das Gesicht.',
          speaker: 'Spiegel-Prinzip',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Er wäscht <span class="gv-hl">sich</span>. · Ich wasche <span class="gv-hl">mir</span> das Gesicht.',
          speakText: 'Er wäscht sich. Ich wasche mir das Gesicht.',
          tag: '1 · Subjekt = Objekt (Bumerang-Pfeil!)',
          caption: 'Ohne zweites Objekt steht das Reflexivpronomen im Akkusativ („Ich wasche mich“). Kommt ein Körperteil dazu, wechselt es bei ich/du in den Dativ („Ich wasche mir das Gesicht“)!',
          svg:
            '<defs><marker id="gvRefArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<path class="gv-arrow-dash" d="M 555 292 C 430 278, 435 162, 578 164" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 555 292 C 430 278, 435 162, 578 164" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvRefArr)"/>' +
            '<rect x="336" y="218" width="144" height="30" rx="15" fill="#23498a"/>' +
            '<text x="408" y="238" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">↺ zurück zu sich</text>'
        },
        {
          tab: 'Kontrast · Nicht reflexiv (das Auto)',
          img: 'assets/img/grammatik/reflexiv-2-kontrast.jpg',
          alt: 'Mia wäscht auf der Einfahrt ein blaues Auto mit einem Schwamm.',
          speaker: 'Kontrast: anderes Objekt',
          bubbleStyle: 'left:3%;top:5%;max-width:38%;',
          speechHtml: 'Sie wäscht <span class="gv-hl">das Auto</span>. (kein „sich“!)',
          speakText: 'Sie wäscht das Auto.',
          tag: '2 · Subjekt ≠ Objekt (Pfeil geht nach außen →)',
          caption: 'Wenn die Handlung auf ein anderes Ding oder eine andere Person geht („das Auto“), steht KEIN Reflexivpronomen — nur das normale Objekt!',
          svg:
            '<defs><marker id="gvRefArr2" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
            '<path class="gv-arrow-dash" d="M 595 272 Q 665 245 732 252" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 595 272 Q 665 245 732 252" fill="none" stroke="#23498a" stroke-width="4" stroke-linecap="round" marker-end="url(#gvRefArr2)"/>' +
            '<rect x="742" y="232" width="154" height="30" rx="15" fill="#23498a"/>' +
            '<text x="819" y="252" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">→ das Auto</text>'
        }
      ],
      tableTitle: 'Akkusativ vs. Dativ — nur bei „ich“ und „du“ anders!',
      tableHead: ['Person', 'Akkusativ (Standard)', 'Dativ (mit extra Akk.-Objekt)'],
      tableRows: [
        ['<strong>ich · du</strong>', '<strong>mich · dich</strong> (Ich wasche mich.)', '<strong>mir · dir</strong> (Ich wasche mir die Hände.)'],
        ['er / sie / es', '<strong>sich</strong>', '<strong>sich</strong> (bleibt gleich!)'],
        ['wir · ihr', 'uns · euch', 'uns · euch (bleibt gleich!)'],
        ['sie (Pl.) · Sie', '<strong>sich</strong>', '<strong>sich</strong> (bleibt gleich!)']
      ],
      trapsTitle: 'Typische Fehler bei Reflexivpronomen',
      traps: [
        {
          bad: 'Ich putze mich die Zähne.',
          good: 'Ich putze mir die Zähne.',
          why: '„die Zähne“ ist schon das Akkusativobjekt → deshalb steht das Reflexivpronomen im Dativ („mir“)!'
        },
        {
          bad: 'Er freut ihm auf das Wochenende.',
          good: 'Er freut sich auf das Wochenende.',
          why: 'In der 3. Person Singular/Plural und bei „Sie“ heißt das Reflexivpronomen IMMER „sich“!'
        },
        {
          bad: 'Du musst dich eine Jacke anziehen.',
          good: 'Du musst dir eine Jacke anziehen.',
          why: '„eine Jacke“ ist das Akkusativobjekt → deshalb „dir“ (Dativ), nicht „dich“!'
        }
      ]
    },

    'a1-negation': {
      kicker: 'Visuelles Verstehen · kein (Nomen) vs. nicht (Rest)',
      scenes: [
        {
          tab: 'kein · Nomen ohne / mit „ein“',
          img: 'assets/img/grammatik/negation-1-kein.jpg',
          alt: 'Lukas blickt überrascht in seine völlig leere braune Geldbörse im Café.',
          speaker: 'Lukas im Café',
          bubbleStyle: 'left:3%;top:5%;max-width:44%;',
          speechHtml: 'Oh nein! Ich habe <span class="gv-hl">kein</span> Geld und <span class="gv-hl">keine</span> Karte!',
          speakText: 'Oh nein! Ich habe kein Geld und keine Karte!',
          tag: '1 · Nomen mit ein/eine oder Nullartikel → immer „kein-“',
          caption: 'Steht vor dem Nomen ein unbestimmter Artikel (ein/eine) oder gar kein Artikel (Geld, Zeit, Hunger), verneint man im Deutschen IMMER mit „kein-“!',
          svg:
            '<ellipse class="gv-ring-pulse" cx="556" cy="382" rx="146" ry="74" fill="rgba(41,86,163,0.08)" stroke="#ffffff" stroke-width="5"/>' +
            '<ellipse cx="556" cy="382" rx="146" ry="74" fill="none" stroke="#23498a" stroke-width="3"/>' +
            '<rect x="468" y="472" width="176" height="30" rx="15" fill="#23498a"/>' +
            '<text x="556" y="492" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">∅ → kein Geld</text>'
        },
        {
          tab: 'nicht · Verben, Adjektive & Bestimmtes',
          img: 'assets/img/grammatik/negation-2-nicht.jpg',
          alt: 'Mia schaut mit einem Lächeln nach draußen auf den Regen vor dem Fenster und bleibt drinnen.',
          speaker: 'Mia am Fenster',
          bubbleStyle: 'left:3%;top:11%;max-width:31%;',
          speechHtml: 'Es regnet — ich gehe heute <span class="gv-hl">nicht</span> raus. Das Wetter ist <span class="gv-hl">nicht</span> schön.',
          speakText: 'Es regnet, ich gehe heute nicht raus. Das Wetter ist nicht schön.',
          tag: '2 · Verben, Adjektive, Namen & bestimmte Nomen → „nicht“',
          caption: '„nicht“ verneint Verben (gehe nicht raus), Adjektive (nicht schön), Adverbien (nicht heute), Präpositionalgruppen (nicht im Park) und Nomen mit „der/die/das/mein“!',
          svg:
            '<rect x="646" y="468" width="210" height="30" rx="15" fill="#23498a"/>' +
            '<text x="751" y="488" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">nicht raus · nicht schön</text>'
        }
      ],
      tableTitle: 'Entscheidungshilfe: kein oder nicht?',
      tableHead: ['Was verneinst du?', 'Wort', 'Beispiel'],
      tableRows: [
        ['Nomen mit <strong>ein / eine</strong>', '<strong>kein-</strong>', 'Er hat einen Hund. → Er hat <strong>keinen</strong> Hund.'],
        ['Nomen <strong>ohne Artikel</strong> (Zeit, Geld, Plural)', '<strong>kein-</strong>', 'Sie hat Zeit. → Sie hat <strong>keine</strong> Zeit.'],
        ['<strong>Verb</strong> · <strong>Adjektiv</strong> · <strong>Adverb</strong>', '<strong>nicht</strong>', 'Der Film ist <strong>nicht</strong> langweilig. Er kommt <strong>nicht</strong>.'],
        ['Nomen mit <strong>der / die / das / mein</strong>', '<strong>nicht</strong>', 'Das ist <strong>nicht</strong> mein Schlüssel.']
      ],
      trapsTitle: 'Typische Fehler bei nicht & kein',
      traps: [
        {
          bad: 'Ich habe nicht Geld. / Ich habe nicht ein Auto.',
          good: 'Ich habe kein Geld. / Ich habe kein Auto.',
          why: '„nicht ein“ gibt es im Deutschen nicht — es verschmilzt immer zu „kein-“!'
        },
        {
          bad: 'Das ist kein mein Buch.',
          good: 'Das ist nicht mein Buch.',
          why: 'Vor Possessivartikeln („mein/dein“) oder „der/die/das“ steht IMMER „nicht“!'
        },
        {
          bad: 'Ich fahre nicht morgen nach Berlin. (Satznegation)',
          good: 'Ich fahre morgen nicht nach Berlin.',
          why: 'Bei Satznegation steht „nicht“ vor der Ortsangabe / am Ende — aber vor Infinitiv & Partizip II.'
        }
      ]
    },

    'a1-satzstruktur': {
      kicker: 'Visuelles Verstehen · Verb auf Pos. 2 & Satzklammer',
      scenes: [
        {
          tab: 'Satzklammer (macht … auf)',
          img: 'assets/img/grammatik/satzbau-1-trennbar.jpg',
          alt: 'Herr Weber öffnet morgens ein großes helles Fenster in der Wohnung.',
          speaker: 'Die deutsche Satzklammer',
          bubbleStyle: 'left:3%;top:6%;',
          speechHtml: 'Herr Weber <span class="gv-hl">macht</span> morgens das Fenster <span class="gv-hl">auf</span>.',
          speakText: 'Herr Weber macht morgens das Fenster auf.',
          tag: '1 · Zweiteilige Verben bilden eine Klammer',
          caption: 'Bei trennbaren Verben (aufmachen), Modalverben (kann … öffnen) und Perfekt (hat … aufgemacht) steht Teil 1 auf Position 2 und Teil 2 ganz am Satzende!',
          svg:
            '<rect x="34" y="196" width="124" height="32" rx="16" fill="#23498a"/>' +
            '<text x="96" y="217" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · macht</text>' +
            '<path class="gv-arrow-dash" d="M 164 212 Q 225 180 286 212" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>' +
            '<path class="gv-arrow-dash" d="M 164 212 Q 225 180 286 212" fill="none" stroke="#23498a" stroke-width="3.5" stroke-linecap="round"/>' +
            '<rect x="292" y="196" width="112" height="32" rx="16" fill="#23498a"/>' +
            '<text x="348" y="217" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Ende · auf</text>'
        },
        {
          tab: 'Inversion · Verb bleibt auf Pos. 2!',
          img: 'assets/img/grammatik/satzbau-2-inversion.jpg',
          alt: 'Familie Weber steigt am Samstag aus dem Auto und läuft Richtung Meer.',
          speaker: 'Eiserne Regel: Verb = Pos. 2',
          bubbleStyle: 'right:3%;top:6%;',
          speechHtml: 'Am Samstag <span class="gv-hl">fährt</span> meine Familie ans Meer.',
          speakText: 'Am Samstag fährt meine Familie ans Meer.',
          tag: '2 · Steht Zeit/Ort auf Pos. 1 → Subjekt rutscht hinter das Verb!',
          caption: 'Im Aussagesatz steht das konjugierte Verb IMMER auf Position 2. Beginnt der Satz mit „Am Samstag“, „Heute“ oder „Dort“, steht das Subjekt direkt HINTER dem Verb!',
          svg:
            '<rect x="466" y="170" width="144" height="32" rx="16" fill="rgba(20,43,80,0.84)"/>' +
            '<text x="538" y="191" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Pos. 1 · Am Samstag</text>' +
            '<rect x="622" y="170" width="128" height="32" rx="16" fill="#23498a"/>' +
            '<text x="686" y="191" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · fährt</text>' +
            '<rect x="762" y="170" width="166" height="32" rx="16" fill="rgba(20,43,80,0.84)"/>' +
            '<text x="845" y="191" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Pos. 3 · meine Familie</text>'
        }
      ],
      tableTitle: 'Die 3 Satzklammer-Typen auf einen Blick',
      tableHead: ['Typ', 'Position 2 (konjugiert)', 'Mittelfeld', 'Satzende (Teil 2)'],
      tableRows: [
        ['Trennbares Verb', 'Herr Weber <strong>macht</strong>', 'das Fenster', '<strong>auf.</strong>'],
        ['Modalverb', 'Meine Familie <strong>möchte</strong>', 'ans Meer', '<strong>fahren.</strong>'],
        ['Perfekt', 'Herr und Frau Schmidt <strong>sind</strong>', 'nach Berlin', '<strong>gefahren.</strong>']
      ],
      trapsTitle: 'Typische Satzbau-Fehler vermeiden',
      traps: [
        {
          bad: 'Am Samstag meine Familie fährt ans Meer.',
          good: 'Am Samstag fährt meine Familie ans Meer.',
          why: 'Das Verb muss IMMER auf Position 2 bleiben — „Am Samstag“ belegt schon Position 1!'
        },
        {
          bad: 'Herr Weber aufmacht das Fenster.',
          good: 'Herr Weber macht das Fenster auf.',
          why: 'Im Hauptsatz trennt sich „aufmachen“: das Präfix „auf“ wandert ganz ans Ende!'
        },
        {
          bad: 'Ich möchte fahren morgen nach Hamburg.',
          good: 'Ich möchte morgen nach Hamburg fahren.',
          why: 'Der Infinitiv („fahren“) schließt die Satzklammer am Satzende!'
        }
      ]
    },

    'a1-modalverben': {
      kicker: 'Visuelles Verstehen · Modalverben & Satzklammer',
      scenes: [
        {
          tab: 'müssen / sollen (Pflicht)',
          img: 'assets/img/grammatik/modal-1-duerfen-muessen.jpg',
          alt: 'Eine Studentin lernt konzentriert am Schreibtisch mit Büchern und einem Wecker.',
          speaker: 'Pflicht · müssen',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Ich <span class="gv-hl">muss</span> heute für die Prüfung <span class="gv-hl">lernen</span>!',
          speakText: 'Ich muss heute für die Prüfung lernen!',
          tag: '1 · Modalverb (Pos. 2) + Infinitiv (Satzende)',
          caption: 'Modalverben zeigen die Haltung zur Handlung (müssen = Pflicht, dürfen = Erlaubnis, sollen = Auftrag). Im Singular gilt immer: ich = er/sie/es (ohne -e und ohne -t)!',
          svg:
            '<rect x="44" y="182" width="136" height="30" rx="15" fill="#23498a"/>' +
            '<text x="112" y="202" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · muss</text>' +
            '<rect x="196" y="182" width="144" height="30" rx="15" fill="rgba(20,43,80,0.85)"/>' +
            '<text x="268" y="202" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Ende · lernen</text>'
        },
        {
          tab: 'können / wollen / möchten',
          img: 'assets/img/grammatik/modal-2-koennen-wollen.jpg',
          alt: 'Eine junge Frau spielt lächelnd Akustikgitarre in einem sonnigen Zimmer.',
          speaker: 'Fähigkeit · können',
          bubbleStyle: 'left:3%;top:5%;max-width:39%;',
          speechHtml: 'Mia <span class="gv-hl">kann</span> sehr gut Gitarre <span class="gv-hl">spielen</span>!',
          speakText: 'Mia kann sehr gut Gitarre spielen!',
          tag: '2 · Vokalwechsel im Singular, normal im Plural!',
          caption: 'Achte auf den Vokalwechsel im Singular: ich/er kann (wir können), ich/er will (wir wollen), ich/er darf (wir dürfen), ich/er muss (wir müssen).',
          svg:
            '<rect x="44" y="182" width="140" height="30" rx="15" fill="#23498a"/>' +
            '<text x="114" y="202" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · kann</text>' +
            '<rect x="200" y="182" width="148" height="30" rx="15" fill="rgba(20,43,80,0.85)"/>' +
            '<text x="274" y="202" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Ende · spielen</text>'
        }
      ],
      tableTitle: 'Die 6 Modalverben im Überblick (Präsens)',
      tableHead: ['Infinitiv', 'ich / er / sie / es', 'du', 'Bedeutung'],
      tableRows: [
        ['<strong>können</strong>', '<strong>kann</strong>', 'kannst', 'Fähigkeit / Möglichkeit'],
        ['<strong>müssen</strong>', '<strong>muss</strong>', 'musst', 'Pflicht / Notwendigkeit'],
        ['<strong>dürfen</strong>', '<strong>darf</strong>', 'darfst', 'Erlaubnis (nicht dürfen = Verbot!)'],
        ['<strong>wollen / möchten</strong>', '<strong>will / möchte</strong>', 'willst / möchtest', 'fester Plan / höflicher Wunsch'],
        ['<strong>sollen</strong>', '<strong>soll</strong>', 'sollst', 'Auftrag / Rat von anderen']
      ],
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

    'a2-perfekt': {
      kicker: 'Visuelles Verstehen · Perfekt (haben vs. sein) & Zeitformen',
      scenes: [
        {
          tab: 'Perfekt mit haben (Standard)',
          img: 'assets/img/grammatik/zeitformen-1-haben.jpg',
          alt: 'Frau Weber lächelt stolz hinter einem frisch gebackenen, noch dampfenden Apfelkuchen.',
          speaker: 'Vergangenheit im Alltag',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Frau Weber <span class="gv-hl">hat</span> einen Apfelkuchen <span class="gv-hl">gebacken</span>.',
          speakText: 'Frau Weber hat einen Apfelkuchen gebacken.',
          tag: '1 · haben (Pos. 2) + Partizip II (Ende)',
          caption: 'Die meisten Verben (besonders alle Verben mit Akkusativobjekt wie backen, kaufen, lesen, trinken) bilden das Perfekt mit „haben“!',
          svg:
            '<rect x="42" y="180" width="144" height="30" rx="15" fill="#23498a"/>' +
            '<text x="114" y="200" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Pos. 2 · hat</text>' +
            '<rect x="200" y="180" width="166" height="30" rx="15" fill="rgba(20,43,80,0.85)"/>' +
            '<text x="283" y="200" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Ende · gebacken</text>'
        },
        {
          tab: 'Perfekt mit sein (A → B / Wechsel)',
          img: 'assets/img/grammatik/zeitformen-2-sein.jpg',
          alt: 'Herr und Frau Schmidt gehen mit Koffern am Bahnhof neben einem Schnellzug entlang.',
          speaker: 'Ortswechsel A → B',
          bubbleStyle: 'left:2%;top:4%;max-width:29%;',
          speechHtml: 'Herr und Frau Schmidt <span class="gv-hl">sind</span> nach Berlin <span class="gv-hl">gefahren</span>.',
          speakText: 'Herr und Frau Schmidt sind nach Berlin gefahren.',
          tag: '2 · Ortswechsel (A → B) oder Zustandswechsel → „sein“!',
          caption: 'Bewegung von A nach B (fahren, gehen, fliegen, kommen, laufen) oder Zustandswechsel (aufstehen, einschlafen, werden) sowie „sein & bleiben“ bilden das Perfekt mit „sein“!',
          svg:
            '<rect x="652" y="42" width="212" height="32" rx="16" fill="#23498a"/>' +
            '<text x="758" y="63" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">A → B · Bewegung → sein</text>'
        }
      ],
      tableTitle: 'Die 4 wichtigsten Zeitformen im Überblick',
      tableHead: ['Zeitform', 'Bildung', 'Wann benutzt man sie?'],
      tableRows: [
        ['<strong>Präsens</strong>', 'Stamm + -e/-st/-t/-en', 'Gegenwart, Gewohnheit & nahe Zukunft („Morgen fahre ich…“)'],
        ['<strong>Perfekt</strong>', '<strong>haben / sein + Partizip II</strong>', 'Gesprochene Vergangenheit im Alltag & in E-Mails'],
        ['<strong>Präteritum</strong>', 'Stamm + -te / unregelmäßig', 'Schriftliche Berichte — im Alltag immer für <strong>war, hatte, konnte</strong>!'],
        ['<strong>Futur I</strong>', '<strong>werden + Infinitiv</strong>', 'Pläne, Versprechen & Vermutungen']
      ],
      trapsTitle: 'Typische Fehler bei Perfekt & Zeitformen',
      traps: [
        {
          bad: 'Ich habe nach Berlin gefahren.',
          good: 'Ich bin nach Berlin gefahren.',
          why: '„fahren“ ist eine Bewegung von A nach B → Perfekt mit „sein“!'
        },
        {
          bad: 'Er hat gestern müde gewesen.',
          good: 'Er war gestern müde.',
          why: 'Für „sein, haben“ und Modalverben benutzt man im Alltag fast immer Präteritum (war, hatte, konnte)!'
        },
        {
          bad: 'Sie hat das Buch ge-lesen / ge-besucht.',
          good: 'Sie hat das Buch gelesen. / Sie hat ihn besucht.',
          why: 'Untrennbare Präfixe (be-, ver-, er-, ent-, ge-, miss-, zer-) und Verben auf „-ieren“ bekommen KEIN „ge-“!'
        }
      ]
    },

    'a2-verben-akk-dat': {
      kicker: 'Visuelles Verstehen · Verben mit Dativ & Akkusativ',
      scenes: [
        {
          tab: 'bringen / empfehlen (Dat. + Akk.)',
          img: 'assets/img/grammatik/verbenad-1-empfehlen.jpg',
          alt: 'Ein freundlicher Kellner serviert zwei lächelnden Gästen Schnitzel und Bratwurst auf einer sonnigen Terrasse.',
          speaker: 'Im Restaurant',
          bubbleStyle: 'left:2%;top:3%;max-width:38%;',
          speechHtml: 'Der Kellner bringt <span class="gv-hl">den Gästen</span> <span class="gv-hl">das Essen</span>.',
          speakText: 'Der Kellner bringt den Gästen das Essen.',
          tag: '1 · Geben-Verben: Person (Dativ) + Sache (Akkusativ)',
          caption: 'Verben wie bringen, geben, schenken, empfehlen, zeigen und verkaufen brauchen zwei Objekte: zuerst die Person (Dativ: den Gästen), dann die Sache (Akkusativ: das Essen)!',
          svg:
            '<rect x="64" y="486" width="184" height="30" rx="15" fill="#23498a"/>' +
            '<text x="156" y="506" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Dat. · den Gästen</text>' +
            '<rect x="572" y="486" width="168" height="30" rx="15" fill="rgba(20,43,80,0.88)"/>' +
            '<text x="656" y="506" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Akk. · das Essen</text>'
        },
        {
          tab: 'erklären / zeigen (im Unterricht)',
          img: 'assets/img/grammatik/verbenad-2-erklaeren.jpg',
          alt: 'Eine Lehrerin zeigt lächelnd auf ein weißes Whiteboard und erklärt zwei Kursteilnehmern die Grammatik.',
          speaker: 'Im Deutschkurs',
          bubbleStyle: 'right:2%;top:6%;max-width:28%;',
          speechHtml: 'Die Lehrerin erklärt <span class="gv-hl">den Schülern</span> <span class="gv-hl">die Regel</span>.',
          speakText: 'Die Lehrerin erklärt den Schülern die Regel.',
          tag: '2 · Wem erklärt sie etwas? (Dativ) · Was erklärt sie? (Akkusativ)',
          caption: 'Achtung bei Pronomen: Wenn die Sache ein Pronomen ist („sie“), rutscht das Pronomen NACH VORNE: „Die Lehrerin erklärt sie ihnen!“',
          svg:
            '<rect x="86" y="486" width="212" height="30" rx="15" fill="#23498a"/>' +
            '<text x="192" y="506" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Dat. Pl. · den Schülern (-n)</text>'
        }
      ],
      tableTitle: 'Die 3 Verbgruppen sicher unterscheiden',
      tableHead: ['Gruppe', 'Wichtige Verben', 'Satzbau-Muster'],
      tableRows: [
        ['<strong>Nur Akkusativ</strong>', 'kaufen · sehen · suchen · besuchen · nehmen · finden', 'Subjekt + Verb + <strong>Akk.</strong>'],
        ['<strong>Nur Dativ</strong>', 'helfen · danken · gefallen · gehören · passen · schmecken', 'Subjekt + Verb + <strong>Dat.</strong>'],
        ['<strong>Dativ + Akkusativ</strong>', 'geben · schenken · bringen · zeigen · erklären · empfehlen', 'Subjekt + Verb + <strong>Dat. (Person)</strong> + <strong>Akk. (Sache)</strong>']
      ],
      trapsTitle: 'Typische Fehler bei Dativ- & Akkusativverben',
      traps: [
        {
          bad: 'Meine neuen Schuhe passen mich sehr gut.',
          good: 'Meine neuen Schuhe passen mir sehr gut.',
          why: '„passen“ ist ein reines Dativverb → ich → mir (nicht mich!).'
        },
        {
          bad: 'Der Kellner empfiehlt die Gäste den Fisch.',
          good: 'Der Kellner empfiehlt den Gästen den Fisch.',
          why: 'Der Empfänger steht im Dativ (Plural: die Gäste → den Gästen)!'
        },
        {
          bad: 'Ich gebe dir es. (beide als Pronomen)',
          good: 'Ich gebe es dir.',
          why: 'Bei ZWEI Personalpronomen steht immer Akkusativ („es“) VOR Dativ („dir“)!'
        }
      ]
    },

    'a2-praepositionen': {
      kicker: 'Visuelles Verstehen · Feste Präpositionen (Akk. & Dat.)',
      scenes: [
        {
          tab: 'IMMER Akkusativ (durch · für · ohne)',
          img: 'assets/img/grammatik/praep-1-akk.jpg',
          alt: 'Mia spaziert mit einem kleinen Geschenk durch einen sonnigen Herbstpark.',
          speaker: 'Akkusativ-Präpositionen',
          bubbleStyle: 'left:3%;top:6%;',
          speechHtml: 'Mia geht <span class="gv-hl">durch den</span> Park — das Geschenk ist <span class="gv-hl">für ihren</span> Bruder.',
          speakText: 'Mia geht durch den Park. Das Geschenk ist für ihren Bruder.',
          tag: '1 · FUDGO: für · um · durch · gegen · ohne → IMMER Akkusativ!',
          caption: 'Nach „für, um, durch, gegen, ohne, bis, entlang“ steht das Nomen zu 100% im Akkusativ — egal ob Bewegung oder Ruhe!',
          svg:
            '<rect x="618" y="484" width="212" height="30" rx="15" fill="#23498a"/>' +
            '<text x="724" y="504" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">für + Akk. · ihren Bruder</text>'
        },
        {
          tab: 'IMMER Dativ (mit · zu · bei · aus)',
          img: 'assets/img/grammatik/praep-2-dat.jpg',
          alt: 'Lukas fährt bei Sonnenschein mit dem Fahrrad auf einem Radweg Richtung Bahnhof.',
          speaker: 'Dativ-Präpositionen',
          bubbleStyle: 'left:3%;top:6%;',
          speechHtml: 'Lukas fährt <span class="gv-hl">mit dem</span> Fahrrad <span class="gv-hl">zum</span> Bahnhof.',
          speakText: 'Lukas fährt mit dem Fahrrad zum Bahnhof.',
          tag: '2 · aus · bei · mit · nach · seit · von · zu → IMMER Dativ!',
          caption: 'Auch wenn „fahren“ eine Bewegung ist: „mit“ und „zu“ sind feste Dativ-Präpositionen (mit dem Fahrrad, zu + dem → zum Bahnhof)!',
          svg:
            '<rect x="44" y="484" width="246" height="30" rx="15" fill="#23498a"/>' +
            '<text x="167" y="504" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">mit dem Fahrrad · zum Bahnhof</text>'
        }
      ],
      tableTitle: 'Feste Kasus-Präpositionen im Überblick',
      tableHead: ['Kasus', 'Präpositionen', 'Kurzformen & Beispiele'],
      tableRows: [
        ['<strong>Immer Akkusativ</strong>', '<strong>für · um · durch · gegen · ohne</strong> · bis', 'für <strong>den</strong> Freund · ohne <strong>einen</strong> Schirm · durch <strong>die</strong> Stadt'],
        ['<strong>Immer Dativ</strong>', '<strong>aus · bei · mit · nach · seit · von · zu</strong> · gegenüber', 'mit <strong>dem</strong> Bus · seit <strong>einem</strong> Jahr · bei <strong>der</strong> Arbeit'],
        ['Wichtige Kurzformen', 'zu + dem = <strong>zum</strong> · zu + der = <strong>zur</strong> · bei + dem = <strong>beim</strong> · von + dem = <strong>vom</strong>', 'Er geht <strong>zum</strong> Arzt und <strong>zur</strong> Post.']
      ],
      trapsTitle: 'Typische Fehler bei Präpositionen',
      traps: [
        {
          bad: 'Ich fahre mit den Bus zur Arbeit.',
          good: 'Ich fahre mit dem Bus zur Arbeit.',
          why: '„mit“ verlangt IMMER Dativ (der Bus → dem Bus) — auch bei Bewegung!'
        },
        {
          bad: 'Das Geschenk ist für meinem Vater.',
          good: 'Das Geschenk ist für meinen Vater.',
          why: '„für“ verlangt IMMER Akkusativ (mein Vater → meinen Vater)!'
        },
        {
          bad: 'Ich gehe nach dem Arzt. / Ich fahre zu Berlin.',
          good: 'Ich gehe zum Arzt. / Ich fahre nach Berlin.',
          why: 'Städte/Länder ohne Artikel → „nach“ (nach Berlin). Personen/Orte in der Stadt → „zu“ (zum Arzt)!'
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

    'a1-zeitangaben': {
      kicker: 'Visuelles Verstehen · Zeitangaben (um · am · im)',
      scenes: [
        {
          tab: 'um (Uhrzeit) & am (Tag / Tageszeit)',
          img: 'assets/img/grammatik/zeit-1-alltag.jpg',
          alt: 'Mia schaut beim Frühstück lächelnd auf ihre Armbanduhr neben einem offenen Terminkalender.',
          speaker: 'Uhrzeit & Wochentag',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: '<span class="gv-hl">Am</span> Montag frühstücke ich <span class="gv-hl">um</span> 8 Uhr!',
          speakText: 'Am Montag frühstücke ich um acht Uhr!',
          tag: '1 · Uhrzeit = „um“ · Tag / Datum / Tageszeit = „am“',
          caption: 'Für genaue Uhrzeiten steht immer „um“ (um 8 Uhr, um halb neun). Für Wochentage, Daten und Tageszeiten steht „am“ (am Montag, am Morgen — Ausnahme: in der Nacht!).',
          svg:
            '<rect x="652" y="256" width="128" height="30" rx="15" fill="#23498a"/>' +
            '<text x="716" y="276" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">um 8 Uhr</text>' +
            '<rect x="572" y="476" width="152" height="30" rx="15" fill="#23498a"/>' +
            '<text x="648" y="496" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">am Montag</text>'
        },
        {
          tab: 'im (Monate & Jahreszeiten)',
          img: 'assets/img/grammatik/zeit-2-jahreszeiten.jpg',
          alt: 'Ein sonniger deutscher See mit Holzsteg und grünen Bäumen im Sommer.',
          speaker: 'Monate & Jahreszeiten',
          bubbleStyle: 'left:34%;top:6%;',
          speechHtml: '<span class="gv-hl">Im</span> Sommer und <span class="gv-hl">im</span> Juli fahren wir an den See!',
          speakText: 'Im Sommer und im Juli fahren wir an den See!',
          tag: '2 · Große Zeiträume: Monate & Jahreszeiten = „im“',
          caption: 'Alle Monate (im Januar, im Juli) und alle vier Jahreszeiten (im Frühling, im Sommer, im Herbst, im Winter) stehen mit „im“ (in + dem)!',
          svg:
            '<rect x="412" y="176" width="218" height="32" rx="16" fill="#23498a"/>' +
            '<text x="521" y="197" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">im Sommer · im Juli</text>'
        }
      ],
      tableTitle: 'Die 3 Zeit-Präpositionen auf einen Blick',
      tableHead: ['Präposition', 'Wann?', 'Beispiele'],
      tableRows: [
        ['<strong>um</strong>', 'Genaue Uhrzeit', '<strong>um</strong> 7 Uhr · <strong>um</strong> Viertel nach acht · <strong>um</strong> Mitternacht'],
        ['<strong>am</strong>', 'Wochentage · Datum · Tageszeiten · Wochenende', '<strong>am</strong> Montag · <strong>am</strong> 3. Mai · <strong>am</strong> Abend · <strong>am</strong> Wochenende'],
        ['<strong>im</strong>', 'Monate · Jahreszeiten', '<strong>im</strong> Mai · <strong>im</strong> Sommer · <strong>im</strong> Winter'],
        ['<strong>Ausnahme!</strong>', 'Nacht & Jahreszahlen', '<strong>in der Nacht</strong> · <strong>2026</strong> (ohne Präposition: „2026 fahre ich…“)']
      ],
      trapsTitle: 'Typische Fehler bei Zeitangaben',
      traps: [
        {
          bad: 'Am Nacht schlafe ich gut.',
          good: 'In der Nacht schlafe ich gut.',
          why: 'Alle Tageszeiten nehmen „am“ (am Morgen/Abend) — NUR die Nacht nimmt „in der Nacht“!'
        },
        {
          bad: 'In 2026 lerne ich Deutsch.',
          good: '2026 lerne ich Deutsch. / Im Jahr 2026 lerne ich Deutsch.',
          why: 'Jahreszahlen stehen im Deutschen OHNE „in“ — oder mit „im Jahr 2026“!'
        },
        {
          bad: 'Ich komme im Montag um Sommer.',
          good: 'Ich komme am Montag im Sommer.',
          why: 'Klein nach Groß: Uhrzeit = um, Tag = am, Monat/Jahreszeit = im!'
        }
      ]
    },

    'a1-zahlen': {
      kicker: 'Visuelles Verstehen · Kardinal- & Ordinalzahlen',
      scenes: [
        {
          tab: 'Kardinalzahlen · Preise & Mengen',
          img: 'assets/img/grammatik/zahlen-1-markt.jpg',
          alt: 'Auf einem sonnigen deutschen Wochenmarkt reicht ein Verkäufer einer Kundin eine Tüte rote Äpfel.',
          speaker: 'Auf dem Wochenmarkt',
          bubbleStyle: 'left:2%;top:4%;max-width:29%;',
          speechHtml: '<span class="gv-hl">Fünf</span> Äpfel kosten <span class="gv-hl">zwei Euro fünfzig</span> (2,50 €)!',
          speakText: 'Fünf Äpfel kosten zwei Euro fünfzig!',
          tag: '1 · Einer VOR Zehner (25 = fünfundzwanzig!)',
          caption: 'Achtung ab 21: Im Deutschen nennt man zuerst die Einer, dann „und“, dann die Zehner (24 = vier-und-zwanzig, 38 = acht-und-dreißig)!',
          svg:
            '<rect x="462" y="148" width="212" height="32" rx="16" fill="#23498a"/>' +
            '<text x="568" y="169" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2,50 € · zwei Euro fünfzig</text>'
        },
        {
          tab: 'Ordinalzahlen · Stockwerk & Datum',
          img: 'assets/img/grammatik/zahlen-2-kalender.jpg',
          alt: 'Ein helles deutsches Altbau-Treppenhaus mit Holztreppen über mehrere Stockwerke.',
          speaker: 'Stockwerk & Datum',
          bubbleStyle: 'left:4%;top:6%;',
          speechHtml: 'Meine Familie wohnt im <span class="gv-hl">zweiten</span> Stock — am <span class="gv-hl">dritten</span> Mai feiern wir!',
          speakText: 'Meine Familie wohnt im zweiten Stock. Am dritten Mai feiern wir!',
          tag: '2 · Bis 19: + „-te“ · Ab 20: + „-ste“ (mit Punkt: 1. · 2. · 3.)',
          caption: 'Ordinalzahlen erkennt man am Punkt (1. = erste, 2. = zweite, 3. = dritte, 20. = zwanzigste). Nach „am / im“ bekommen sie im Dativ immer „-n“ (am dritten Mai, im zweiten Stock)!',
          svg:
            '<rect x="744" y="456" width="154" height="28" rx="14" fill="rgba(20,43,80,0.84)"/>' +
            '<text x="821" y="475" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">1. · im ersten Stock</text>' +
            '<rect x="424" y="294" width="166" height="30" rx="15" fill="#23498a"/>' +
            '<text x="507" y="314" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">2. · im zweiten Stock</text>' +
            '<rect x="652" y="88" width="160" height="28" rx="14" fill="rgba(20,43,80,0.84)"/>' +
            '<text x="732" y="107" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">3. · im dritten Stock</text>'
        }
      ],
      tableTitle: 'Kardinal- & Ordinalzahlen · Die wichtigsten Sonderformen',
      tableHead: ['Zahl', 'Kardinalzahl', 'Ordinalzahl (Nom.)', 'Mit „am / im“ (Dativ)'],
      tableRows: [
        ['1 / 1.', 'eins', 'der <strong>erste</strong>', 'am / im <strong>ersten</strong>'],
        ['3 / 3.', 'drei', 'der <strong>dritte</strong>', 'am / im <strong>dritten</strong>'],
        ['7 / 7.', 'sieben', 'der <strong>siebte</strong>', 'am / im <strong>siebten</strong>'],
        ['8 / 8.', 'acht', 'der <strong>achte</strong> (nur 1× t!)', 'am / im <strong>achten</strong>'],
        ['20 / 20.', 'zwanzig', 'der zwanzig<strong>ste</strong>', 'am / im zwanzig<strong>sten</strong>']
      ],
      trapsTitle: 'Typische Fehler bei Zahlen & Daten',
      traps: [
        {
          bad: 'Heute ist der drei Mai. / Am drei Mai.',
          good: 'Heute ist der dritte Mai. / Am dritten Mai.',
          why: 'Bei Daten benutzt man IMMER Ordinalzahlen (der dritte / am dritten)!'
        },
        {
          bad: 'zwanzigundvier (24)',
          good: 'vierundzwanzig (24)',
          why: 'Im Deutschen stehen ab 21 die Einer VOR den Zehnern (4 + und + 20)!'
        },
        {
          bad: 'der einste · der dreite · der achtte',
          good: 'der erste · der dritte · der achte',
          why: 'Merke die 4 unregelmäßigen Ordinalzahlen: erste (1.), dritte (3.), siebte (7.), achte (8.)!'
        }
      ]
    }
  };

  const IMG_V = '?v=20261202u';

  function hasTopic(id) {
    return !!VISUAL_TOPICS[id];
  }

  function render(g, esc, opts) {
    const data = VISUAL_TOPICS[g.id];
    if (!data) return '';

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

    const btnSpeak = stage.querySelector('[data-gv-speak]');
    if (btnSpeak && typeof onSpeak === 'function') {
      btnSpeak.addEventListener('click', () => onSpeak(btnSpeak.dataset.gvSpeak));
    }

    const btnPraxis = stage.querySelector('#btnToSatzbauPraxis');
    if (btnPraxis && typeof onOpenPraxis === 'function') {
      btnPraxis.addEventListener('click', onOpenPraxis);
    }
  }

  return { hasTopic, render, wire, VISUAL_TOPICS };
})();
