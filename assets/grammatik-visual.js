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
    boardPick: {}    // topicId + '_' + tab -> number
  };

  const VISUAL_TOPICS = {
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
            '<svg class="gvs-move-svg" viewBox="0 0 800 72" preserveAspectRatio="none" aria-hidden="true">' +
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
        { bad: 'Ich habe nicht ein Auto.', good: 'Ich habe kein Auto.', why: '„nicht + ein“ wird im Deutschen immer zu „kein“ zusammengezogen!' },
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
      customType: 'board',
      kicker: 'Visuelles System · Perfekt: haben vs. sein & Partizip II (A2)',
      tabs: [
        'Satzklammer (Präsens → Perfekt)',
        'haben vs. sein (Entscheidung)',
        'Partizip II (Die 4 Baupläne)'
      ],
      steps: [
        {
          title: 'Präsens → Perfekt: Die Satzklammer im Alltag',
          sub: 'Im Perfekt steht „haben“ oder „sein“ konjugiert auf Position 2 — das Partizip II schließt den Satz ganz am Ende. Klicke auf eine Zeile!',
          pickRows: [
            { label: 'Regelmäßig (haben)', p1: 'Ich', p2: 'habe', mid: 'gestern zwei Stunden Deutsch', focus: '—', end: 'gelernt.', note: 'Präsens: „Ich lerne Deutsch.“ → Perfekt: Hilfsverb „habe“ auf Pos. 2 + Partizip II „gelernt“ (ge-…-t) am Ende.', speak: 'Ich habe gestern zwei Stunden Deutsch gelernt.' },
            { label: 'Unregelmäßig (haben)', p1: 'Er', p2: 'hat', mid: 'eine lange E-Mail', focus: '—', end: 'geschrieben.', note: 'Unregelmäßige Verben enden im Partizip II auf „-en“ (oft mit Vokalwechsel: schreiben → geschrieben).', speak: 'Er hat eine lange E-Mail geschrieben.' },
            { label: 'Trennbares Verb', p1: 'Wir', p2: 'haben', mid: 'am Samstag im Markt', focus: '—', end: 'eingekauft.', note: 'Bei trennbaren Verben rutscht „-ge-“ genau zwischen Präfix und Stamm: ein + ge + kauft!', speak: 'Wir haben am Samstag im Markt eingekauft.' },
            { label: 'Untrennbar / -ieren', p1: 'Sie', p2: 'hat', mid: 'ihre Großeltern in Wien', focus: '—', end: 'besucht.', note: 'Verben mit be-, ver-, er-, ent-, ge- sowie Verben auf „-ieren“ (studiert) bilden das Partizip II OHNE „ge-“!', speak: 'Sie hat ihre Großeltern in Wien besucht.' },
            { label: 'Bewegung A → B (sein)', p1: 'Am Sonntag', p2: 'sind', mid: 'wir mit dem Zug nach München', focus: '—', end: 'gefahren.', note: 'Ortswechsel von A nach B → Hilfsverb „sein“ (sind) auf Pos. 2 + Partizip II (gefahren) am Satzende!', speak: 'Am Sonntag sind wir mit dem Zug nach München gefahren.' }
          ]
        },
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
            { title: 'Dativ-Merkwort: m-r-m-n', text: 'Im Dativ enden die Artikel auf <strong>-m</strong> (mask./neutr.: dem/einem), <strong>-r</strong> (fem.: der/einer) und <strong>-n</strong> (Plural: den Kindern).' },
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
              { text: 'ich', role: 'Subjekt → Pos. 3', isSubj: true },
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
              { text: 'ich', role: 'Subjekt → Pos. 3', isSubj: true },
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
          why: 'Auf Position 1 darf nur EIN Satzglied stehen — sonst rutscht das Verb falsch auf Position 3!'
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
              '<svg class="gvm-klammer-svg" viewBox="0 0 800 54" preserveAspectRatio="none">' +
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

      const arrowSvg = cur.arrowMode === 'base'
        ? '<svg class="gvs-move-svg" viewBox="0 0 800 66" preserveAspectRatio="none" aria-hidden="true">' +
            '<defs><marker id="gvsArrB" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#23498a"/></marker></defs>' +
            '<rect x="205" y="6" width="160" height="24" rx="12" fill="#23498a"/>' +
            '<text x="285" y="22" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ANKER · POS. 2 FEST</text>' +
            '<path d="M 365 20 Q 545 4 715 52" fill="none" stroke="#23498a" stroke-width="2.8" stroke-dasharray="7 5" marker-end="url(#gvsArrB)"/>' +
            '<rect x="492" y="18" width="118" height="20" rx="10" fill="#edf4ff" stroke="#93b8ea" stroke-width="1.2"/>' +
            '<text x="551" y="32" text-anchor="middle" fill="#173a78" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">SATZKLAMMER</text>' +
          '</svg>'
        : '<svg class="gvs-move-svg" viewBox="0 0 800 66" preserveAspectRatio="none" aria-hidden="true">' +
            '<defs>' +
              '<marker id="gvsArrMain" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#23498a"/></marker>' +
              '<marker id="gvsArrSub" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,1 L8,4.5 L0,8 Z" fill="#3b6dbb"/></marker>' +
            '</defs>' +
            '<path d="M ' + (cur.arrowMode === 'zeit' ? '505' : '585') + ' 56 Q 315 2 108 52" fill="none" stroke="#23498a" stroke-width="3" marker-end="url(#gvsArrMain)"/>' +
            '<rect x="242" y="4" width="198" height="22" rx="11" fill="#23498a"/>' +
            '<text x="341" y="19" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">' + (cur.arrowMode === 'zeit' ? 'ZEIT → POS. 1 (TAUSCH)' : 'ORT → POS. 1 (TAUSCH)') + '</text>' +
            '<path d="M 118 56 Q 275 30 430 54" fill="none" stroke="#3b6dbb" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#gvsArrSub)"/>' +
            '<rect x="218" y="34" width="144" height="20" rx="10" fill="#edf4ff" stroke="#93b8ea" stroke-width="1.2"/>' +
            '<text x="290" y="48" text-anchor="middle" fill="#173a78" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Subjekt → hinter Pos. 2</text>' +
          '</svg>';

      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Die Umstellprobe · Was darf auf Position 1?</h3>' +
              '<p class="gvm-card-sub">Schalte zwischen Subjekt, Zeit und Ort vorn um — und vergleiche alle 3 Varianten direkt untereinander. <strong>Position 2 bewegt sich niemals!</strong></p>' +
            '</div>' +
            '<div class="gvm-filter-bar" role="tablist">' +
              variants.map((v, i) =>
                '<button type="button" class="gvm-filter-btn' + (i === pIdx ? ' is-active' : '') + '" data-gvs-perm="' + i + '">' +
                  esc(v.btn) +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>' +

          '<div class="gvm-klammer-stage">' +
            '<div class="gvs-move-wrap">' + arrowSvg + '</div>' +
            '<div class="gvm-klammer-slots">' +
              '<div class="gvm-slot gvs-slot-p1' + (cur.arrowMode !== 'base' ? ' is-swapped' : '') + '">' +
                '<span class="gvm-slot-label">Position 1 · ' + esc(cur.pos1Role) + '</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.pos1) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-verb">' +
                '<span class="gvm-slot-label">Position 2 · Verb (Anker)</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.verb) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-mid">' +
                '<span class="gvm-slot-label">Mittelfeld</span>' +
                '<div class="gvs-mid-chips">' +
                  cur.midParts.map(mp =>
                    '<span class="gvs-mid-chip' + (mp.isSubj ? ' is-subj' : '') + '">' +
                      '<strong>' + esc(mp.text) + '</strong>' +
                      '<em>' + esc(mp.role) + '</em>' +
                    '</span>'
                  ).join('') +
                '</div>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-end">' +
                '<span class="gvm-slot-label">Ende · Klammer</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.end) + '</strong>' +
              '</div>' +
            '</div>' +
            '<div class="gvm-klammer-note">' +
              '<p class="gvm-klammer-note-text" style="flex:1">' + esc(cur.moveNote) + '</p>' +
              '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(cur.speak) + '">🔊 Anhören</button>' +
            '</div>' +
          '</div>' +

          '<div class="gvs-stack-head">Direktvergleich untereinander · Position 2 bleibt immer in derselben Spalte!</div>' +
          '<div class="gvm-table-scroll">' +
            '<table class="gvm-satz-table gvs-compare-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Fokus</th>' +
                  '<th>Position 1</th>' +
                  '<th class="gvs-pillar-head">Position 2 (Verb)</th>' +
                  '<th>Mittelfeld</th>' +
                  '<th>Ende</th>' +
                  '<th class="gvm-col-audio">Audio</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                variants.map((v, i) =>
                  '<tr class="gvm-satz-row' + (i === pIdx ? ' is-active' : '') + '" data-gvs-perm="' + i + '" tabindex="0">' +
                    '<td><span class="gvm-use-badge">' + esc(v.btn.split(' (')[0]) + '</span></td>' +
                    '<td><strong>' + esc(v.pos1) + '</strong></td>' +
                    '<td class="gvs-pillar-cell"><strong>' + esc(v.verb) + '</strong></td>' +
                    '<td>' + v.midParts.map(mp => mp.isSubj ? '<span class="gvs-subj-inline">' + esc(mp.text) + '</span>' : esc(mp.text)).join(' · ') + '</td>' +
                    '<td class="gvm-cell-end"><strong>' + esc(v.end) + '</strong></td>' +
                    '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(v.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button></td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="gvs-vs-box">' +
            '<div class="gvs-vs-item is-bad">' +
              '<span class="gvs-vs-tag">✗ Falsch · Verb auf Pos. 3!</span>' +
              '<div class="gvs-vs-sent"><span class="gvs-tok">1: Am Samstag</span> <span class="gvs-tok">2: ich</span> <span class="gvs-tok is-err">3: kaufe</span> im Supermarkt ein.</div>' +
            '</div>' +
            '<div class="gvs-vs-item is-good">' +
              '<span class="gvs-vs-tag">✓ Richtig · Verb bleibt auf Pos. 2!</span>' +
              '<div class="gvs-vs-sent"><span class="gvs-tok">1: Am Samstag</span> <span class="gvs-tok is-ok">2: kaufe</span> <span class="gvs-tok">3: ich</span> im Supermarkt ein.</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (tabIdx === 1) {
      const rows = data.klammer;
      const kIdx = Math.min(Math.max(st.satzKlammerIdx || 0, 0), rows.length - 1);
      const cur = rows[kIdx];

      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Die deutsche Satzklammer · Alle 3 Typen im Vergleich</h3>' +
              '<p class="gvm-card-sub">Zwei Verbteile umrahmen das Mittelfeld wie eine Klammer: <strong>Verb 1 auf Position 2</strong> und <strong>Verb 2 / Präfix am Satzende</strong>. Klicke auf eine Zeile!</p>' +
            '</div>' +
            '<button type="button" class="btn btn-soft btn-sm" data-gv-speak="' + esc(cur.speak) + '">🔊 Beispiel anhören</button>' +
          '</div>' +

          '<div class="gvm-klammer-stage">' +
            '<div class="gvm-klammer-arc-wrap" aria-hidden="true">' +
              '<svg class="gvm-klammer-svg" viewBox="0 0 800 54" preserveAspectRatio="none">' +
                '<defs><marker id="gvsKlamArr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto"><path d="M0,1 L8,5 L0,9 Z" fill="#23498a"/></marker></defs>' +
                '<path d="M 270 46 Q 485 4 700 42" fill="none" stroke="#23498a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#gvsKlamArr)"/>' +
                '<rect x="395" y="4" width="180" height="22" rx="11" fill="#23498a"/>' +
                '<text x="485" y="19" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">' + esc(cur.typ.toUpperCase()) + '</text>' +
              '</svg>' +
            '</div>' +

            '<div class="gvm-klammer-slots">' +
              '<div class="gvm-slot">' +
                '<span class="gvm-slot-label">Position 1</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.pos1) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-verb">' +
                '<span class="gvm-slot-label">Position 2 · Verb 1</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.verb) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-mid">' +
                '<span class="gvm-slot-label">Mittelfeld (eingerahmt)</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.mid) + '</strong>' +
              '</div>' +
              '<div class="gvm-slot gvm-slot-end">' +
                '<span class="gvm-slot-label">Ende · ' + esc(cur.endRole) + '</span>' +
                '<strong class="gvm-slot-word">' + esc(cur.end) + '</strong>' +
              '</div>' +
            '</div>' +

            '<div class="gvm-klammer-note">' +
              '<span class="gv-caption-tag">' + esc(cur.typ) + '</span>' +
              '<p class="gvm-klammer-note-text">' + esc(cur.note) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="gvm-table-scroll">' +
            '<table class="gvm-satz-table gvs-compare-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Klammer-Typ</th>' +
                  '<th>Position 1</th>' +
                  '<th class="gvs-pillar-head">Position 2</th>' +
                  '<th>Mittelfeld</th>' +
                  '<th>Ende (Klammer)</th>' +
                  '<th class="gvm-col-audio">Audio</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                rows.map((r, i) =>
                  '<tr class="gvm-satz-row' + (i === kIdx ? ' is-active' : '') + '" data-gvs-klammer="' + i + '" tabindex="0">' +
                    '<td><span class="gvm-use-badge">' + esc(r.typ) + '</span></td>' +
                    '<td>' + esc(r.pos1) + '</td>' +
                    '<td class="gvs-pillar-cell"><strong>' + esc(r.verb) + '</strong></td>' +
                    '<td>' + esc(r.mid) + '</td>' +
                    '<td class="gvm-cell-end"><strong>' + esc(r.end) + '</strong></td>' +
                    '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button></td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';
    } else {
      tabBody =
        '<div class="gvm-card">' +
          '<div class="gvm-card-head">' +
            '<div>' +
              '<h3 class="gvm-card-title">Alle Hauptsatz-Typen & Position 0 auf einen Blick</h3>' +
              '<p class="gvm-card-sub">Vergleiche direkt untereinander: Wo steht das Verb in Aussage, W-Frage, Ja/Nein-Frage und nach <strong>und · aber · oder · denn · sondern</strong>?</p>' +
            '</div>' +
          '</div>' +

          '<div class="gvm-table-scroll">' +
            '<table class="gvm-satz-table gvs-compare-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Satztyp</th>' +
                  '<th>Pos. 0</th>' +
                  '<th>Pos. 1</th>' +
                  '<th class="gvs-pillar-head">Verb (Pos. 2 / 1)</th>' +
                  '<th>Mittelfeld</th>' +
                  '<th>Ende</th>' +
                  '<th class="gvm-col-audio">Audio</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                data.satztypen.map(r =>
                  '<tr>' +
                    '<td><strong>' + esc(r.typ) + '</strong><br><span class="gvm-use-badge">' + esc(r.badge) + '</span></td>' +
                    '<td>' + (r.p0 !== '—' ? '<span class="gvs-subj-inline">' + esc(r.p0) + '</span>' : '—') + '</td>' +
                    '<td>' + esc(r.p1) + '</td>' +
                    '<td class="gvs-pillar-cell"><strong>' + esc(r.p2) + '</strong>' + (r.isPos1 ? ' <span class="gvm-pos-pill">Pos. 1</span>' : '') + '</td>' +
                    '<td>' + esc(r.mid) + '</td>' +
                    '<td class="gvm-cell-end"><strong>' + esc(r.end) + '</strong></td>' +
                    '<td class="gvm-col-audio"><button type="button" class="gvm-mini-speak" data-gv-speak="' + esc(r.speak) + '" title="Satz anhören" aria-label="Satz anhören">🔊</button></td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +

          '<div class="gvm-rule-grid">' +
            '<div class="gvm-rule-box">' +
              '<div class="gvm-rule-title">Position 0 zählt nicht als Position 1!</div>' +
              '<p class="gvm-rule-text">Nach <strong>und · aber · oder · denn · sondern</strong> beginnt die Zählung ganz normal bei Position 1: <em>Aber (0) + am Samstag (1) + kaufe (2) + ich ein.</em></p>' +
            '</div>' +
            '<div class="gvm-rule-box">' +
              '<div class="gvm-rule-title">Antworten: Ja · Nein · Doch</div>' +
              '<p class="gvm-rule-text">Auf eine <strong>negative Frage</strong> („Kaufst du heute <em>nicht</em> ein?“) antwortet man bei Widerspruch mit <strong>Doch!</strong> (= doch, ich kaufe ein!), bei Zustimmung mit <strong>Nein</strong>.</p>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="gv-stage-wrap gvm-wrap" id="gvVisualStage" data-topic="' + esc(g.id) + '">' +
        '<div class="work-top">' +
          '<span class="kicker">' + esc(data.kicker) + '</span>' +
          '<span class="badge tabular-nums">' + (tabIdx + 1) + ' / ' + data.tabs.length + ' Schritte</span>' +
        '</div>' +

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

  function render(g, esc, opts) {
    const data = VISUAL_TOPICS[g.id];
    if (!data) return '';

    if (data.customType === 'modalverben') {
      return renderModalverben(g, data, esc, opts);
    }
    if (data.customType === 'satzstruktur') {
      return renderSatzstruktur(g, data, esc, opts);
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
