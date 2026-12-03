/* ==========================================================================
   Deutsch-Lernen Studio v2 — Satzbau-Praxis (Integratives Satztraining)
   100% Deutsch · Inspiriert von authentischen DaF-Satzbildungsbögen
   - Einzelsätze: komplexe Subjekte (Herr Weber, meine Familie, meine Schuhe,
     Herr und Frau Schmidt ...) + Verbkonjugation + Kasus + Artikel + Wortstellung
   - Mini-Geschichte: zusammenhängende Sätze mit Kontextwechsel (ein → der, Wohin → Wo)
   - Schritt-für-Schritt-Analysehilfe + intelligente Fehlerdiagnose
   ========================================================================== */
window.DLSatzbauPraxis = (function () {
  'use strict';

  const TOPICS = {
    'a1-artikel-best-unbest': {
      badge: 'A1+ · Satzbau-Praxis',
      title: 'Freie Sätze bilden · Artikel, Subjekt & Verb zusammen',
      intro: 'Bilde vollständige, korrekte Sätze aus den Vorgaben. Achte gleichzeitig auf Subjekt (Singular/Plural!), Verbkonjugation, Artikelwahl (ein / der / kein Artikel) und Wortstellung.',
      einzel: [
        {
          id: 'art-e1',
          ctx: 'Alltag · Erste Erwähnung & Nullartikel',
          cues: ['Jeden Morgen', 'Herr Weber', 'trinken', 'Kaffee', 'und', 'lesen', 'Zeitung'],
          answers: [
            'Jeden Morgen trinkt Herr Weber Kaffee und liest eine Zeitung.',
            'Jeden Morgen trinkt Herr Weber Kaffee und liest die Zeitung.',
            'Herr Weber trinkt jeden Morgen Kaffee und liest eine Zeitung.',
            'Herr Weber trinkt jeden Morgen Kaffee und liest die Zeitung.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'Herr Weber = 3. Person Singular (er)'],
            ['Verben (Pos. 2)', 'trinken → trinkt · lesen → liest (Vokalwechsel e → ie!)'],
            ['Artikel & Kasus', 'Kaffee = Getränk allgemein → Nullartikel · eine/die Zeitung (fem., Akk.)'],
            ['Wortstellung', '„Jeden Morgen“ auf Pos. 1 → Verb sofort auf Pos. 2 (Inversion!)']
          ],
          hint: 'Achte auf „liest“ (e → ie), Nullartikel bei „Kaffee“ und Inversion nach „Jeden Morgen“.'
        },
        {
          id: 'art-e2',
          ctx: 'Falle: „meine Familie“ = Singular!',
          cues: ['meine Familie', 'wohnen', 'in', 'Haus', 'mit', 'Garten'],
          answers: [
            'Meine Familie wohnt in einem Haus mit Garten.',
            'Meine Familie wohnt in einem Haus mit einem Garten.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'meine Familie = Singular (sie)! Nicht Plural!'],
            ['Verb (Pos. 2)', 'wohnen → wohnt (nicht „wohnen“!)'],
            ['Artikel & Kasus', 'in + Dativ (Wo?): das Haus → in einem Haus · mit (einem) Garten'],
            ['Wortstellung', 'Subjekt auf Pos. 1 → Verb auf Pos. 2']
          ],
          hint: '„meine Familie“ ist im Deutschen Singular → „wohnt“! Und „in + das Haus (Wo?)“ → „in einem Haus“.'
        },
        {
          id: 'art-e3',
          ctx: 'Plural-Subjekt + Einkaufen',
          cues: ['Am Samstag', 'Herr und Frau Schmidt', 'kaufen', 'Tisch (neu)', 'und', 'Stühle (vier)'],
          answers: [
            'Am Samstag kaufen Herr und Frau Schmidt einen neuen Tisch und vier Stühle.',
            'Herr und Frau Schmidt kaufen am Samstag einen neuen Tisch und vier Stühle.',
            'Am Samstag kaufen Herr und Frau Schmidt einen Tisch und vier Stühle.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'Herr und Frau Schmidt = 2 Personen → Plural (sie)!'],
            ['Verb (Pos. 2)', 'kaufen → kaufen (Plural)'],
            ['Artikel & Kasus', 'der Tisch (mask., Akk., neu erwähnt) → einen neuen Tisch · vier Stühle (Pl., Nullartikel)'],
            ['Wortstellung', '„Am Samstag“ auf Pos. 1 → Verb „kaufen“ auf Pos. 2']
          ],
          hint: '„Herr und Frau Schmidt“ = Plural → „kaufen“. „der Tisch“ im Akkusativ → „einen (neuen) Tisch“.'
        },
        {
          id: 'art-e4',
          ctx: 'Beruf & Herkunft (Nullartikel)',
          cues: ['Frau Weber', 'sein', 'Ärztin', 'und', 'arbeiten', 'in', 'Krankenhaus'],
          answers: [
            'Frau Weber ist Ärztin und arbeitet in einem Krankenhaus.',
            'Frau Weber ist Ärztin und arbeitet im Krankenhaus.',
            'Frau Weber ist Ärztin und arbeitet in dem Krankenhaus.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'Frau Weber = 3. Person Singular (sie)'],
            ['Verben', 'sein → ist · arbeiten → arbeitet (-et nach -t!)'],
            ['Artikel & Kasus', 'Beruf nach „sein“ → Nullartikel („ist Ärztin“, nicht „eine Ärztin“!) · in einem/im Krankenhaus'],
            ['Wortstellung', 'Hauptsatz + „und“ + zweites Verb (gleiches Subjekt)']
          ],
          hint: 'Bei Berufen nach „sein“ steht KEIN Artikel: „Frau Weber ist Ärztin“! Und „arbeiten“ → „arbeitet“.'
        },
        {
          id: 'art-e5',
          ctx: 'Plural-Subjekt „meine Schuhe“',
          cues: ['meine Schuhe', 'sein', 'sehr bequem', 'aber', 'Jacke', 'sein', 'zu klein'],
          answers: [
            'Meine Schuhe sind sehr bequem, aber die Jacke ist zu klein.',
            'Meine Schuhe sind sehr bequem, aber meine Jacke ist zu klein.'
          ],
          analysis: [
            ['Subjekte', 'meine Schuhe = Plural → sind · die Jacke = Singular → ist'],
            ['Verben', 'sind (Pl.) vs. ist (Sg.)'],
            ['Artikel', 'die Jacke = eine ganz bestimmte Jacke, die man gerade anhat → bestimmter Artikel!'],
            ['Wortstellung', '„aber“ steht auf Position 0 → danach normal Subjekt + Verb']
          ],
          hint: '„meine Schuhe“ ist Plural → „sind“. „die Jacke“ ist bestimmt und Singular → „ist“.'
        },
        {
          id: 'art-e6',
          ctx: 'Plural-Subjekt „meine Eltern“ + trennbares Verb',
          cues: ['Heute Abend', 'meine Eltern', 'mitbringen', 'Kuchen', 'und', 'Blumen (Pl.)'],
          answers: [
            'Heute Abend bringen meine Eltern einen Kuchen und Blumen mit.',
            'Meine Eltern bringen heute Abend einen Kuchen und Blumen mit.',
            'Heute Abend bringen meine Eltern Kuchen und Blumen mit.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'meine Eltern = Plural (sie)'],
            ['Trennbares Verb', 'mitbringen → bringen (Pos. 2) ... mit (Satzende!)'],
            ['Artikel & Kasus', 'der Kuchen (mask., Akk.) → einen Kuchen · Blumen (Pl., unbestimmt) → Nullartikel!'],
            ['Wortstellung', 'Satzklammer: „bringen ... mit“ umschließt das ganze Mittelfeld.']
          ],
          hint: '„mitbringen“ ist trennbar („bringen ... mit“). Im Plural gibt es keinen unbestimmten Artikel: „Blumen“!'
        },
        {
          id: 'art-e7',
          ctx: 'Starkes Verb + Dativ/Akkusativ',
          cues: ['das Kind', 'essen', 'Apfel', 'und', 'trinken', 'Glas Wasser'],
          answers: [
            'Das Kind isst einen Apfel und trinkt ein Glas Wasser.',
            'Das Kind isst den Apfel und trinkt ein Glas Wasser.'
          ],
          analysis: [
            ['Subjekt (Wer?)', 'das Kind = 3. Person Singular (es)'],
            ['Verben', 'essen → isst (Vokalwechsel e → i!) · trinken → trinkt'],
            ['Artikel & Kasus', 'der Apfel (mask., Akk.) → einen Apfel · das Glas Wasser (neut., Akk.) → ein Glas Wasser (Wasser ohne Artikel!)'],
            ['Wortstellung', 'Subjekt auf Pos. 1 → Verb auf Pos. 2']
          ],
          hint: '„essen“ wechselt den Vokal: „das Kind isst“. „der Apfel“ im Akkusativ → „einen Apfel“.'
        },
        {
          id: 'art-e8',
          ctx: 'Unbestimmt → Bestimmt im selben Satz',
          cues: ['Lukas und Mia', 'sehen', 'Hund', '—', 'Hund', 'tragen', 'Ball'],
          answers: [
            'Lukas und Mia sehen einen Hund. Der Hund trägt einen Ball.',
            'Lukas und Mia sehen einen Hund, und der Hund trägt einen Ball.',
            'Lukas und Mia sehen einen Hund. Der Hund trägt den Ball.'
          ],
          analysis: [
            ['Subjekte', 'Lukas und Mia = Plural (sehen) · Der Hund = Singular (trägt, a → ä!)'],
            ['Artikelwechsel', '1. Erwähnung: „einen Hund“ (Akk., unbestimmt) → 2. Erwähnung: „Der Hund“ (Nom., bestimmt)!'],
            ['Objekt', 'der Ball (mask., Akk.) → einen Ball'],
            ['Tipp', 'Zwei Sätze mit Punkt oder mit „und“ verbinden.']
          ],
          hint: 'Erst „einen Hund“ (neu!), dann „Der Hund“ (schon bekannt!). Und „tragen“ → „trägt“ (a → ä).'
        }
      ],
      storyTitle: 'Mini-Geschichte · Ein Samstag bei Familie Weber',
      storyLead: 'Schreibe die 5 zusammenhängenden Sätze. Achte darauf, wann etwas zum ERSTEN Mal vorkommt (ein/eine) und wann es SCHON BEKANNT ist (der/die/das)!',
      story: [
        {
          id: 'art-s1',
          ctx: 'Satz 1 · Einstieg',
          cues: ['Am Samstagmorgen', 'meine Familie', 'gehen', 'in', 'Park'],
          answers: [
            'Am Samstagmorgen geht meine Familie in einen Park.',
            'Am Samstagmorgen geht meine Familie in den Park.',
            'Am Samstagmorgen geht meine Familie ins Park.'
          ].slice(0, 2),
          analysis: [
            ['Subjekt', 'meine Familie = Singular → geht!'],
            ['Präposition', 'gehen + Wohin? (der Park, mask., Akk.) → in den Park / in einen Park']
          ],
          hint: '„meine Familie“ ist Singular → „geht“. Wohin? → „in den Park“ (oder „in einen Park“).'
        },
        {
          id: 'art-s2',
          ctx: 'Satz 2 · Etwas Neues erscheint',
          cues: ['Dort', 'Herr Weber', 'sehen', 'Hund (klein)', 'auf', 'Wiese'],
          answers: [
            'Dort sieht Herr Weber einen kleinen Hund auf der Wiese.',
            'Dort sieht Herr Weber einen kleinen Hund auf einer Wiese.',
            'Dort sieht Herr Weber einen Hund auf der Wiese.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr Weber (Sg.) → sehen → sieht (e → ie!)'],
            ['Artikel', 'Zum ersten Mal erwähnt → einen (kleinen) Hund (mask., Akk.)']
          ],
          hint: '„sehen“ → „sieht“ (e → ie). Der Hund ist neu im Gespräch → „einen kleinen Hund“.'
        },
        {
          id: 'art-s3',
          ctx: 'Satz 3 · Schon bekannt!',
          cues: ['Hund', 'sein', 'sehr freundlich', 'und', 'laufen', 'zu', 'Kinder (Pl.)'],
          answers: [
            'Der Hund ist sehr freundlich und läuft zu den Kindern.',
            'Der Hund ist sehr freundlich und läuft zu Kindern.'
          ],
          analysis: [
            ['Artikelwechsel', 'Wir kennen den Hund aus Satz 2 → „Der Hund“ (bestimmt)!'],
            ['Verben & Dativ Pl.', 'laufen → läuft (au → äu!) · zu + Dativ Plural → zu den Kindern (-n im Dativ Plural!)']
          ],
          hint: 'Jetzt ist der Hund bekannt → „Der Hund“. „laufen“ → „läuft“ (au → äu), „zu den Kindern“ (Dativ Plural!).'
        },
        {
          id: 'art-s4',
          ctx: 'Satz 4 · Einkaufen (Nullartikel)',
          cues: ['Danach', 'Frau Weber', 'kaufen', 'Brötchen (Pl.)', 'und', 'Kaffee', 'in', 'Bäckerei'],
          answers: [
            'Danach kauft Frau Weber Brötchen und Kaffee in einer Bäckerei.',
            'Danach kauft Frau Weber Brötchen und Kaffee in der Bäckerei.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Frau Weber (Sg.) → kauft · „Danach“ auf Pos. 1 → Verb auf Pos. 2'],
            ['Nullartikel', 'Brötchen (Pl., unbestimmt) + Kaffee (Stoff) → beide OHNE Artikel! · in der/einer Bäckerei (fem., Dat.)']
          ],
          hint: 'Unbestimmter Plural („Brötchen“) und Getränke („Kaffee“) stehen ohne Artikel!'
        },
        {
          id: 'art-s5',
          ctx: 'Satz 5 · Abschluss',
          cues: ['die Kinder', 'essen', 'Brötchen', 'und', 'sein', 'sehr glücklich'],
          answers: [
            'Die Kinder essen die Brötchen und sind sehr glücklich.',
            'Die Kinder essen Brötchen und sind sehr glücklich.'
          ],
          analysis: [
            ['Subjekt', 'die Kinder = Plural → essen · sind'],
            ['Artikel', 'Die Brötchen wurden in Satz 4 schon gekauft → „die Brötchen“ (bestimmt)!']
          ],
          hint: '„die Kinder“ = Plural → „essen“ und „sind“. Die Brötchen sind jetzt bekannt → „die Brötchen“.'
        }
      ]
    },

    'a2-wechselpraep': {
      badge: 'A2 · Satzbau-Praxis',
      title: 'Freie Sätze bilden · Wo? (Dativ) & Wohin? (Akkusativ) gemischt',
      intro: 'Hier sind Wo-Sätze und Wohin-Sätze absichtlich gemischt! Analysiere zuerst das Verb (Bewegung oder Ruhe?), das Subjekt (Singular/Plural) und dann erst den Kasus nach der Präposition.',
      einzel: [
        {
          id: 'wp-e1',
          ctx: 'Wohin? (Bewegung) · Subjekt: Herr Weber',
          cues: ['Herr Weber', 'legen', 'Zeitung', 'auf', 'Tisch'],
          answers: [
            'Herr Weber legt die Zeitung auf den Tisch.',
            'Herr Weber legt eine Zeitung auf den Tisch.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr Weber (Sg.) → legen → legt'],
            ['Wo oder Wohin?', '„legen“ = Bewegung/Richtung (Wohin?) → Akkusativ!'],
            ['Kasus & Artikel', 'die Zeitung (Akk.) · auf + der Tisch (mask., Akk.) → auf den Tisch']
          ],
          hint: '„legen“ fragt WOHIN? → Akkusativ: „auf den Tisch“ (maskulin: der → den!).'
        },
        {
          id: 'wp-e2',
          ctx: 'Wo? (Ruhe) · Plural-Subjekt: meine Schuhe',
          cues: ['meine Schuhe', 'stehen', 'immer', 'neben', 'Tür'],
          answers: [
            'Meine Schuhe stehen immer neben der Tür.',
            'Neben der Tür stehen immer meine Schuhe.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Schuhe = Plural → stehen!'],
            ['Wo oder Wohin?', '„stehen“ = Position/Ruhe (Wo?) → Dativ!'],
            ['Kasus & Artikel', 'die Tür (fem., Dativ) → neben der Tür']
          ],
          hint: '„meine Schuhe“ ist Plural → „stehen“. „stehen“ fragt WO? → Dativ: „neben der Tür“ (die → der).'
        },
        {
          id: 'wp-e3',
          ctx: 'Wohin? · Plural-Subjekt: Herr und Frau Schmidt',
          cues: ['Am Sonntag', 'Herr und Frau Schmidt', 'fahren', 'mit', 'Auto', 'in', 'Berge (Pl.)'],
          answers: [
            'Am Sonntag fahren Herr und Frau Schmidt mit dem Auto in die Berge.',
            'Herr und Frau Schmidt fahren am Sonntag mit dem Auto in die Berge.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr und Frau Schmidt = Plural → fahren (kein Umlaut im Plural!)'],
            ['Präposition 1', 'mit + IMMER Dativ → mit dem Auto'],
            ['Präposition 2', 'fahren + Wohin? (die Berge, Pl., Akk.) → in die Berge']
          ],
          hint: '„Herr und Frau Schmidt“ = Plural → „fahren“. „mit dem Auto“ (Dativ) + „in die Berge“ (Wohin? Akk. Pl.).'
        },
        {
          id: 'wp-e4',
          ctx: 'Wo? · Falle: „meine Familie“ = Singular!',
          cues: ['Abends', 'meine Familie', 'sitzen', 'zusammen', 'an', 'Esstisch'],
          answers: [
            'Abends sitzt meine Familie zusammen am Esstisch.',
            'Abends sitzt meine Familie zusammen an dem Esstisch.',
            'Meine Familie sitzt abends zusammen am Esstisch.',
            'Meine Familie sitzt abends zusammen an dem Esstisch.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Familie = Singular → sitzt! (nicht „sitzen“!)'],
            ['Wo oder Wohin?', '„sitzen“ = Ruhe (Wo?) → Dativ!'],
            ['Kasus & Kurzform', 'an + dem Esstisch (mask., Dativ) → am Esstisch']
          ],
          hint: '„meine Familie“ ist Singular → „sitzt“! Und „sitzen“ = Wo? → Dativ: „am Esstisch“.'
        },
        {
          id: 'wp-e5',
          ctx: 'Wohin? · Verb „hängen“ (aktiv!)',
          cues: ['Frau Weber', 'hängen', 'Bild (neu)', 'über', 'Sofa'],
          answers: [
            'Frau Weber hängt das neue Bild über das Sofa.',
            'Frau Weber hängt ein neues Bild über das Sofa.',
            'Frau Weber hängt das Bild über das Sofa.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Frau Weber (Sg.) → hängt'],
            ['Wo oder Wohin?', 'Sie bewegt das Bild an einen neuen Platz (Wohin?) → Akkusativ!'],
            ['Kasus & Artikel', 'das Sofa (neut., Akk.) → über das Sofa']
          ],
          hint: 'Wenn jemand ein Bild aktiv bewegt, fragt „hängen“ WOHIN? → Akkusativ: „über das Sofa“.'
        },
        {
          id: 'wp-e6',
          ctx: 'Wo? · Verb „hängen“ (Zustand!)',
          cues: ['Jetzt', 'Bild', 'hängen', 'schön', 'über', 'Sofa'],
          answers: [
            'Jetzt hängt das Bild schön über dem Sofa.',
            'Das Bild hängt jetzt schön über dem Sofa.'
          ],
          analysis: [
            ['Subjekt & Verb', 'das Bild (Sg.) → hängt · „Jetzt“ auf Pos. 1 → Verb auf Pos. 2'],
            ['Wo oder Wohin?', 'Das Bild bewegt sich nicht mehr (Wo?) → Dativ!'],
            ['Kasus & Artikel', 'das Sofa (neut., Dativ) → über dem Sofa']
          ],
          hint: 'Das Bild ist schon dort (Zustand = WO?) → Dativ: „über dem Sofa“ (das → dem!).'
        },
        {
          id: 'wp-e7',
          ctx: 'Wohin? + Wo? in EINEM Satz!',
          cues: ['die Katze', 'springen', 'unter', 'Bett', 'und', 'schlafen', 'dort'],
          answers: [
            'Die Katze springt unter das Bett und schläft dort.',
            'Die Katze springt unters Bett und schläft dort.'
          ],
          analysis: [
            ['Subjekt & Verben', 'die Katze (Sg.) → springt · schlafen → schläft (a → ä!)'],
            ['Wo oder Wohin?', '„springen“ = Bewegung (Wohin?) → Akkusativ!'],
            ['Kasus & Artikel', 'das Bett (neut., Akk.) → unter das Bett']
          ],
          hint: '„springen“ = Wohin? → „unter das Bett“ (Akk.). Und „schlafen“ → „schläft“ (a → ä).'
        },
        {
          id: 'wp-e8',
          ctx: 'Plural-Subjekt „meine Eltern“ + stellen (Wohin?)',
          cues: ['meine Eltern', 'stellen', 'Blumen (Pl.)', 'in', 'Vase', 'auf', 'Balkon'],
          answers: [
            'Meine Eltern stellen die Blumen in die Vase auf dem Balkon.',
            'Meine Eltern stellen Blumen in eine Vase auf dem Balkon.',
            'Meine Eltern stellen die Blumen in eine Vase auf dem Balkon.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Eltern = Plural → stellen'],
            ['Wohin? (Aktion)', 'stellen + in + die Vase (fem., Akk.) → in die Vase'],
            ['Wo? (Ort der Vase)', 'Die Vase steht schon auf dem Balkon (Wo?) → auf dem Balkon (mask., Dativ)!']
          ],
          hint: 'Doppel-Test! „in die Vase“ = Wohin (Akk.), aber „auf dem Balkon“ = Wo ist die Vase (Dativ)!'
        }
      ],
      storyTitle: 'Mini-Geschichte · Umzug bei Herr und Frau Schmidt',
      storyLead: 'Erzähle den Umzug in 5 Sätzen. Erst bringen Herr und Frau Schmidt alles an seinen Platz (Wohin? → Akkusativ), danach steht alles ruhig dort (Wo? → Dativ)!',
      story: [
        {
          id: 'wp-s1',
          ctx: 'Satz 1 · Wohin?',
          cues: ['Heute', 'Herr und Frau Schmidt', 'ziehen', 'in', 'Wohnung (neu)'],
          answers: [
            'Heute ziehen Herr und Frau Schmidt in eine neue Wohnung.',
            'Heute ziehen Herr und Frau Schmidt in die neue Wohnung.',
            'Herr und Frau Schmidt ziehen heute in eine neue Wohnung.',
            'Herr und Frau Schmidt ziehen heute in die neue Wohnung.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr und Frau Schmidt = Plural → ziehen'],
            ['Wohin?', 'in + die Wohnung (fem., Akk.) → in eine neue Wohnung']
          ],
          hint: '„Herr und Frau Schmidt“ = Plural → „ziehen“. Wohin? → „in eine neue Wohnung“ (Akk.).'
        },
        {
          id: 'wp-s2',
          ctx: 'Satz 2 · Wohin?',
          cues: ['Zuerst', 'Herr Schmidt', 'stellen', 'Schreibtisch', 'vor', 'Fenster'],
          answers: [
            'Zuerst stellt Herr Schmidt den Schreibtisch vor das Fenster.',
            'Zuerst stellt Herr Schmidt einen Schreibtisch vor das Fenster.',
            'Zuerst stellt Herr Schmidt den Schreibtisch vors Fenster.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr Schmidt (Sg.) → stellt · „Zuerst“ auf Pos. 1 → Verb auf Pos. 2'],
            ['Wohin?', 'der Schreibtisch (Akk. → den Schreibtisch) + vor das Fenster (neut., Akk.)']
          ],
          hint: '„stellen“ = Wohin? → „den Schreibtisch“ (mask., Akk.) + „vor das Fenster“ (neut., Akk.).'
        },
        {
          id: 'wp-s3',
          ctx: 'Satz 3 · Wohin?',
          cues: ['Frau Schmidt', 'legen', 'Teppich', 'unter', 'Tisch'],
          answers: [
            'Frau Schmidt legt den Teppich unter den Tisch.',
            'Frau Schmidt legt einen Teppich unter den Tisch.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Frau Schmidt (Sg.) → legt'],
            ['Wohin?', 'der Teppich → den Teppich · unter + der Tisch (mask., Akk.) → unter den Tisch']
          ],
          hint: 'Beide Nomen sind maskulin im Akkusativ: „den Teppich“ und „unter den Tisch“!'
        },
        {
          id: 'wp-s4',
          ctx: 'Satz 4 · Jetzt Wo? (Ruhe!)',
          cues: ['Am Abend', 'alles', 'stehen', 'an', 'richtig_ Platz'],
          answers: [
            'Am Abend steht alles am richtigen Platz.',
            'Am Abend steht alles an dem richtigen Platz.',
            'Alles steht am Abend am richtigen Platz.'
          ],
          analysis: [
            ['Subjekt & Verb', 'alles = Singular → steht!'],
            ['Wo?', 'stehen = Ruhe (Dativ!) → an + dem richtigen Platz → am richtigen Platz']
          ],
          hint: '„alles“ ist Singular → „steht“! „stehen“ fragt WO? → Dativ: „am richtigen Platz“.'
        },
        {
          id: 'wp-s5',
          ctx: 'Satz 5 · Ruhe im Wohnzimmer',
          cues: ['die Familie', 'sitzen', 'müde', 'auf', 'Sofa', 'in', 'Wohnzimmer'],
          answers: [
            'Die Familie sitzt müde auf dem Sofa im Wohnzimmer.',
            'Die Familie sitzt müde auf dem Sofa in dem Wohnzimmer.'
          ],
          analysis: [
            ['Subjekt & Verb', 'die Familie = Singular → sitzt!'],
            ['Wo? (2× Dativ!)', 'auf dem Sofa (neut., Dat.) + im Wohnzimmer (in + dem Wohnzimmer, Dat.)']
          ],
          hint: '„die Familie“ = Singular → „sitzt“. Zweimal WO? (Dativ): „auf dem Sofa im Wohnzimmer“!'
        }
      ]
    },

    'a1-nom-akk': {
      badge: 'A1+ · Satzbau-Praxis',
      title: 'Freie Sätze bilden · Nominativ (Subjekt) & Akkusativ (Direktobjekt)',
      intro: 'Bestimme zuerst klar das Subjekt (Wer handelt? → Nominativ, Verbkonjugation!) und dann das Direktobjekt (Wen oder was? → Akkusativ: der → den, ein → einen).',
      einzel: [
        {
          id: 'na-e1',
          ctx: 'Subjekt: Herr Weber · starkes Verb „nehmen“',
          cues: ['Jeden Tag', 'Herr Weber', 'nehmen', 'Bus', 'zur Arbeit'],
          answers: [
            'Jeden Tag nimmt Herr Weber den Bus zur Arbeit.',
            'Herr Weber nimmt jeden Tag den Bus zur Arbeit.'
          ],
          analysis: [
            ['Subjekt (Nom.)', 'Herr Weber (3. Pers. Sg.)'],
            ['Verb (Pos. 2)', 'nehmen → nimmt (e → i, Doppel-m!)'],
            ['Direktobjekt (Akk.)', 'der Bus → den Bus (mask., Akk.)'],
            ['Wortstellung', '„Jeden Tag“ auf Pos. 1 → Verb sofort auf Pos. 2']
          ],
          hint: '„nehmen“ → „nimmt“! Und „der Bus“ als Direktobjekt im Akkusativ → „den Bus“.'
        },
        {
          id: 'na-e2',
          ctx: 'Plural-Subjekt: Herr und Frau Schmidt',
          cues: ['Herr und Frau Schmidt', 'suchen', 'Wohnung (groß)', 'und', 'Garten (klein)'],
          answers: [
            'Herr und Frau Schmidt suchen eine große Wohnung und einen kleinen Garten.',
            'Herr und Frau Schmidt suchen eine Wohnung und einen Garten.'
          ],
          analysis: [
            ['Subjekt (Nom.)', 'Herr und Frau Schmidt = Plural → suchen'],
            ['Direktobjekt 1', 'die Wohnung (fem., Akk.) → eine (große) Wohnung'],
            ['Direktobjekt 2', 'der Garten (mask., Akk.) → einen (kleinen) Garten']
          ],
          hint: '„Herr und Frau Schmidt“ = Plural → „suchen“. Achte auf „einen (kleinen) Garten“ (mask., Akk.)!'
        },
        {
          id: 'na-e3',
          ctx: 'Falle: „meine Familie“ = Singular!',
          cues: ['Am Wochenende', 'meine Familie', 'besuchen', 'Onkel', 'in München'],
          answers: [
            'Am Wochenende besucht meine Familie den Onkel in München.',
            'Am Wochenende besucht meine Familie meinen Onkel in München.',
            'Meine Familie besucht am Wochenende den Onkel in München.',
            'Meine Familie besucht am Wochenende meinen Onkel in München.'
          ],
          analysis: [
            ['Subjekt (Nom.)', 'meine Familie = Singular → besucht!'],
            ['Direktobjekt (Akk.)', 'der Onkel (mask., Akk.) → den / meinen Onkel']
          ],
          hint: '„meine Familie“ ist Singular → „besucht“! Und „der Onkel“ im Akkusativ → „den/meinen Onkel“.'
        },
        {
          id: 'na-e4',
          ctx: 'Plural-Subjekt: meine Eltern + trennbares Verb',
          cues: ['meine Eltern', 'einladen', 'Nachbar (neu)', 'zum Abendessen'],
          answers: [
            'Meine Eltern laden den neuen Nachbarn zum Abendessen ein.',
            'Meine Eltern laden den Nachbarn zum Abendessen ein.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Eltern = Plural → laden ... ein (trennbar!)'],
            ['Direktobjekt (Akk.)', 'der Nachbar (n-Deklination, Akk.) → den (neuen) Nachbarn']
          ],
          hint: '„einladen“ ist trennbar („laden ... ein“). „der Nachbar“ bekommt im Akkusativ „den Nachbarn“.'
        },
        {
          id: 'na-e5',
          ctx: 'Negation + Plural-Subjekt „meine Schuhe“',
          cues: ['Frau Weber', 'finden', 'Schlüssel (mask.)', 'nicht', 'aber', 'meine Schuhe', 'sein', 'da'],
          answers: [
            'Frau Weber findet den Schlüssel nicht, aber meine Schuhe sind da.',
            'Frau Weber findet ihren Schlüssel nicht, aber meine Schuhe sind da.'
          ],
          analysis: [
            ['Teil 1', 'Frau Weber (Sg.) → findet (-et!) · der Schlüssel (Akk.) → den/ihren Schlüssel'],
            ['Teil 2', 'meine Schuhe = Plural → sind!']
          ],
          hint: '„finden“ → „findet“, „der Schlüssel“ → „den Schlüssel“, „meine Schuhe“ (Pl.) → „sind“.'
        },
        {
          id: 'na-e6',
          ctx: 'Starkes Verb „lesen“ + „sehen“',
          cues: ['das Kind', 'lesen', 'Buch', 'und', 'sehen', 'Film (lustig)'],
          answers: [
            'Das Kind liest ein Buch und sieht einen lustigen Film.',
            'Das Kind liest das Buch und sieht einen lustigen Film.',
            'Das Kind liest ein Buch und sieht den lustigen Film.'
          ],
          analysis: [
            ['Subjekt & Verben', 'das Kind (Sg.) → liest (e → ie) · sieht (e → ie)'],
            ['Direktobjekte', 'das Buch (neut.) · der Film (mask., Akk.) → einen (lustigen) Film']
          ],
          hint: 'Zwei Vokalwechsel: „liest“ und „sieht“! Und „der Film“ im Akkusativ → „einen/den Film“.'
        },
        {
          id: 'na-e7',
          ctx: 'Objekt auf Position 1 (Betonung!)',
          cues: ['Tisch (dieser)', 'kaufen', 'Herr und Frau Weber', 'sofort'],
          answers: [
            'Diesen Tisch kaufen Herr und Frau Weber sofort.',
            'Herr und Frau Weber kaufen diesen Tisch sofort.'
          ],
          analysis: [
            ['Wer kauft? (Nom.)', 'Herr und Frau Weber = Subjekt (Plural → kaufen)'],
            ['Was? (Akk. auf Pos. 1)', 'der Tisch → Diesen Tisch (bleibt Akkusativ, auch auf Pos. 1!)']
          ],
          hint: 'Auch auf Position 1 bleibt das Objekt im Akkusativ: „Diesen Tisch kaufen Herr und Frau Weber sofort.“'
        },
        {
          id: 'na-e8',
          ctx: 'Präposition mit Akkusativ (für) + Direktobjekt',
          cues: ['Lukas und Mia', 'kaufen', 'Kuchen', 'für', 'Lehrer'],
          answers: [
            'Lukas und Mia kaufen einen Kuchen für den Lehrer.',
            'Lukas und Mia kaufen den Kuchen für den Lehrer.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Lukas und Mia = Plural → kaufen'],
            ['2× Akkusativ', 'einen Kuchen (Direktobjekt) + für den Lehrer (für + immer Akkusativ!)']
          ],
          hint: '„kaufen“ braucht Akkusativ („einen Kuchen“) UND „für“ braucht immer Akkusativ („für den Lehrer“)!'
        }
      ],
      storyTitle: 'Mini-Geschichte · Einkauf vor dem Geburtstag',
      storyLead: 'Schreibe die 5 Sätze über den Geburtstagseinkauf. Achte auf jedes Subjekt (Singular/Plural) und jedes maskuline Direktobjekt (den / einen)!',
      story: [
        {
          id: 'na-s1',
          ctx: 'Satz 1',
          cues: ['Heute', 'meine Familie', 'planen', 'Geburtstag (groß)'],
          answers: [
            'Heute plant meine Familie einen großen Geburtstag.',
            'Heute plant meine Familie den großen Geburtstag.',
            'Meine Familie plant heute einen großen Geburtstag.'
          ],
          analysis: [
            ['Subjekt', 'meine Familie = Singular → plant!'],
            ['Direktobjekt', 'der Geburtstag (mask., Akk.) → einen großen Geburtstag']
          ],
          hint: '„meine Familie“ = Singular → „plant“. „der Geburtstag“ → „einen großen Geburtstag“.'
        },
        {
          id: 'na-s2',
          ctx: 'Satz 2',
          cues: ['Herr Weber', 'backen', 'Kuchen', 'und', 'kaufen', 'Wein'],
          answers: [
            'Herr Weber bäckt einen Kuchen und kauft Wein.',
            'Herr Weber backt einen Kuchen und kauft Wein.',
            'Herr Weber backt einen Kuchen und kauft einen Wein.'
          ],
          analysis: [
            ['Subjekt & Verben', 'Herr Weber (Sg.) → backt/bäckt · kauft'],
            ['Objekte', 'der Kuchen (Akk.) → einen Kuchen · Wein (Stoff → Nullartikel)']
          ],
          hint: '„der Kuchen“ im Akkusativ → „einen Kuchen“. „Wein“ steht ohne Artikel.'
        },
        {
          id: 'na-s3',
          ctx: 'Satz 3',
          cues: ['Frau Weber', 'bestellen', 'Tisch', 'in einem Restaurant'],
          answers: [
            'Frau Weber bestellt einen Tisch in einem Restaurant.',
            'Frau Weber bestellt den Tisch in einem Restaurant.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Frau Weber (Sg.) → bestellt'],
            ['Direktobjekt', 'der Tisch (mask., Akk.) → einen Tisch']
          ],
          hint: '„der Tisch“ im Akkusativ → „einen Tisch“.'
        },
        {
          id: 'na-s4',
          ctx: 'Satz 4',
          cues: ['meine Eltern', 'mitbringen', 'Geschenk', 'und', 'Salat'],
          answers: [
            'Meine Eltern bringen ein Geschenk und einen Salat mit.',
            'Meine Eltern bringen ein Geschenk und Salat mit.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Eltern = Plural → bringen ... mit (trennbar!)'],
            ['Objekte', 'das Geschenk → ein Geschenk · der Salat → einen Salat']
          ],
          hint: '„mitbringen“ trennt sich: „bringen ... mit“. „der Salat“ → „einen Salat“.'
        },
        {
          id: 'na-s5',
          ctx: 'Satz 5',
          cues: ['Am Abend', 'die Kinder', 'singen', 'Lied', 'für', 'Opa'],
          answers: [
            'Am Abend singen die Kinder ein Lied für den Opa.',
            'Am Abend singen die Kinder ein Lied für Opa.'
          ],
          analysis: [
            ['Subjekt & Verb', 'die Kinder = Plural → singen'],
            ['Objekte', 'das Lied → ein Lied · für + der Opa (Akk.) → für den Opa']
          ],
          hint: '„die Kinder“ = Plural → „singen“. „für“ + Akkusativ → „für den Opa“.'
        }
      ]
    },

    'a2-verben-akk-dat': {
      badge: 'A2 · Satzbau-Praxis',
      title: 'Freie Sätze bilden · Dativverben & Verben mit Dativ + Akkusativ',
      intro: 'Unterscheide sicher zwischen reinen Dativverben (helfen, danken, gehören, passen) und Verben mit Empfänger (Dativ) + Sache (Akkusativ) wie geben, schenken, zeigen, erklären!',
      einzel: [
        {
          id: 'vd-e1',
          ctx: 'Dativverb „helfen“ (e → i!)',
          cues: ['Herr Weber', 'helfen', 'Nachbarin (alt)', 'mit der Tasche'],
          answers: [
            'Herr Weber hilft der alten Nachbarin mit der Tasche.',
            'Herr Weber hilft einer alten Nachbarin mit der Tasche.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr Weber (Sg.) → helfen → hilft (e → i!)'],
            ['Dativ-Objekt', 'helfen + Dativ: die Nachbarin → der (alten) Nachbarin']
          ],
          hint: '„helfen“ wechselt zu „hilft“ und verlangt immer Dativ: „der alten Nachbarin“.'
        },
        {
          id: 'vd-e2',
          ctx: 'Dativ + Akkusativ: „schenken“',
          cues: ['meine Eltern', 'schenken', 'Kind', 'Fahrrad (neu)'],
          answers: [
            'Meine Eltern schenken dem Kind ein neues Fahrrad.',
            'Meine Eltern schenken dem Kind das neue Fahrrad.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Eltern = Plural → schenken'],
            ['Empfänger (Dativ)', 'das Kind → dem Kind (Wem?)'],
            ['Sache (Akkusativ)', 'das Fahrrad → ein neues Fahrrad (Was?)']
          ],
          hint: 'Wem? → „dem Kind“ (Dativ). Was? → „ein neues Fahrrad“ (Akkusativ). Dativ steht vor Akkusativ!'
        },
        {
          id: 'vd-e3',
          ctx: 'Plural-Subjekt „meine Schuhe“ + Dativverb „passen“',
          cues: ['meine Schuhe (neu)', 'passen', 'ich', 'sehr gut'],
          answers: [
            'Meine neuen Schuhe passen mir sehr gut.',
            'Meine Schuhe passen mir sehr gut.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine (neuen) Schuhe = Plural → passen!'],
            ['Dativ-Objekt', 'passen + Dativ: ich → mir']
          ],
          hint: '„meine Schuhe“ = Plural → „passen“. Und „passen“ verlangt Dativ: „mir“ (nicht „mich“!).'
        },
        {
          id: 'vd-e4',
          ctx: 'Dativ + Akkusativ: „erklären“',
          cues: ['die Lehrerin', 'erklären', 'Schüler (Pl.)', 'Regel'],
          answers: [
            'Die Lehrerin erklärt den Schülern die Regel.',
            'Die Lehrerin erklärt den Schülern eine Regel.'
          ],
          analysis: [
            ['Subjekt & Verb', 'die Lehrerin (Sg.) → erklärt'],
            ['Dativ Plural!', 'die Schüler → den Schülern (-n im Dativ Plural!)'],
            ['Akkusativ', 'die Regel (fem., Akk.)']
          ],
          hint: 'Dativ Plural bekommt ein „-n“: „den Schülern“! Und „die Regel“ ist Direktobjekt (Akk.).'
        },
        {
          id: 'vd-e5',
          ctx: 'Falle: „meine Familie“ (Sg.) + „danken“',
          cues: ['meine Familie', 'danken', 'Arzt', 'für die Hilfe'],
          answers: [
            'Meine Familie dankt dem Arzt für die Hilfe.'
          ],
          analysis: [
            ['Subjekt & Verb', 'meine Familie = Singular → dankt!'],
            ['Dativ-Objekt', 'danken + Dativ: der Arzt → dem Arzt']
          ],
          hint: '„meine Familie“ ist Singular → „dankt“! „danken“ verlangt Dativ: „dem Arzt“.'
        },
        {
          id: 'vd-e6',
          ctx: 'Dativ + Akkusativ: „geben“ (e → i!)',
          cues: ['Frau Weber', 'geben', 'Gast', 'Schlüssel'],
          answers: [
            'Frau Weber gibt dem Gast den Schlüssel.',
            'Frau Weber gibt dem Gast einen Schlüssel.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Frau Weber (Sg.) → geben → gibt (e → i!)'],
            ['Wem? (Dativ)', 'der Gast → dem Gast'],
            ['Was? (Akkusativ)', 'der Schlüssel → den Schlüssel']
          ],
          hint: '„geben“ → „gibt“! Wem? → „dem Gast“ (Dat.). Was? → „den Schlüssel“ (Akk.).'
        },
        {
          id: 'vd-e7',
          ctx: 'Dativverb „gehören“ + Plural',
          cues: ['Haus (dieses)', 'gehören', 'Herr und Frau Schmidt'],
          answers: [
            'Dieses Haus gehört Herr und Frau Schmidt.',
            'Dieses Haus gehört Herrn und Frau Schmidt.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Dieses Haus = Singular → gehört!'],
            ['Wem? (Dativ)', 'gehören + Dativ: Herrn und Frau Schmidt']
          ],
          hint: 'Das Subjekt ist „Dieses Haus“ (Singular → „gehört“), nicht „Herr und Frau Schmidt“!'
        },
        {
          id: 'vd-e8',
          ctx: 'Dativ + Akkusativ: „empfehlen“ (e → ie!)',
          cues: ['der Kellner', 'empfehlen', 'Gäste (Pl.)', 'Fisch (frisch)'],
          answers: [
            'Der Kellner empfiehlt den Gästen den frischen Fisch.',
            'Der Kellner empfiehlt den Gästen einen frischen Fisch.',
            'Der Kellner empfiehlt den Gästen frischen Fisch.'
          ],
          analysis: [
            ['Subjekt & Verb', 'der Kellner (Sg.) → empfehlen → empfiehlt (e → ie!)'],
            ['Wem? (Dativ Pl.)', 'die Gäste → den Gästen'],
            ['Was? (Akkusativ)', 'der Fisch → den frischen Fisch']
          ],
          hint: '„empfehlen“ → „empfiehlt“! Dativ Plural: „den Gästen“ + Akkusativ: „den frischen Fisch“.'
        }
      ],
      storyTitle: 'Mini-Geschichte · Ein Nachmittag im Café',
      storyLead: 'Verbinde 5 Alltagssätze mit Dativverben (schmecken, gefallen, danken) und Verben mit Dativ + Akkusativ (bringen, geben)!',
      story: [
        {
          id: 'vd-s1',
          ctx: 'Satz 1',
          cues: ['Am Nachmittag', 'Herr und Frau Schmidt', 'besuchen', 'Café (neu)'],
          answers: [
            'Am Nachmittag besuchen Herr und Frau Schmidt ein neues Café.',
            'Am Nachmittag besuchen Herr und Frau Schmidt das neue Café.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr und Frau Schmidt = Plural → besuchen'],
            ['Akkusativ', 'das Café → ein neues Café']
          ],
          hint: '„Herr und Frau Schmidt“ = Plural → „besuchen“.'
        },
        {
          id: 'vd-s2',
          ctx: 'Satz 2',
          cues: ['das Café', 'gefallen', 'beide (Dat.)', 'sofort'],
          answers: [
            'Das Café gefällt beiden sofort.'
          ],
          analysis: [
            ['Subjekt & Verb', 'das Café (Sg.) → gefallen → gefällt (a → ä!)'],
            ['Dativ', 'gefallen + Dativ → beiden']
          ],
          hint: '„gefallen“ → „gefällt“ (a → ä) + Dativ: „beiden“.'
        },
        {
          id: 'vd-s3',
          ctx: 'Satz 3',
          cues: ['der Kellner', 'bringen', 'Frau Schmidt', 'Tee', 'und', 'Herr Schmidt', 'Kaffee'],
          answers: [
            'Der Kellner bringt Frau Schmidt einen Tee und Herrn Schmidt einen Kaffee.',
            'Der Kellner bringt Frau Schmidt Tee und Herrn Schmidt Kaffee.',
            'Der Kellner bringt Frau Schmidt Tee und Herr Schmidt Kaffee.'
          ],
          analysis: [
            ['Subjekt & Verb', 'der Kellner (Sg.) → bringt'],
            ['Dativ + Akkusativ', 'Frau Schmidt / Herrn Schmidt (Dat.) + (einen) Tee / Kaffee (Akk.)']
          ],
          hint: '„bringen“ hat Empfänger (Dativ) + Getränk (Akkusativ).'
        },
        {
          id: 'vd-s4',
          ctx: 'Satz 4',
          cues: ['der Kuchen', 'schmecken', 'die Gäste (Pl.)', 'sehr gut'],
          answers: [
            'Der Kuchen schmeckt den Gästen sehr gut.'
          ],
          analysis: [
            ['Subjekt & Verb', 'der Kuchen (Sg.) → schmeckt'],
            ['Dativ Plural', 'schmecken + Dativ Plural → den Gästen']
          ],
          hint: '„schmecken“ verlangt Dativ: „den Gästen“!'
        },
        {
          id: 'vd-s5',
          ctx: 'Satz 5',
          cues: ['Am Ende', 'Herr Schmidt', 'geben', 'Kellner', 'Trinkgeld'],
          answers: [
            'Am Ende gibt Herr Schmidt dem Kellner Trinkgeld.',
            'Am Ende gibt Herr Schmidt dem Kellner ein Trinkgeld.'
          ],
          analysis: [
            ['Subjekt & Verb', 'Herr Schmidt (Sg.) → geben → gibt (e → i!)'],
            ['Wem? + Was?', 'dem Kellner (Dativ) + (ein) Trinkgeld (Akkusativ)']
          ],
          hint: '„geben“ → „gibt“! Wem? → „dem Kellner“ (Dat.). Was? → „Trinkgeld“ (Akk.).'
        }
      ]
    }
  };

  /* ── State per topic ───────────────────────────────────────────────────── */
  const state = {
    mode: {},      // topicId -> 'einzel' | 'story'
    inputs: {},    // itemId -> string
    checked: {},   // itemId -> boolean
    openAna: {}    // itemId -> boolean
  };

  function hasTopic(id) {
    return !!TOPICS[id];
  }

  function countForTopic(id) {
    const t = TOPICS[id];
    return t ? (t.einzel.length + t.story.length) : 0;
  }

  function normClean(s) {
    return String(s || '')
      .trim()
      .replace(/[„“”"‚‘’]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s+([.,!?;:])/g, '$1')
      .replace(/[.!?]+$/, '')
      .toLowerCase();
  }

  function tokenize(s) {
    return String(s || '')
      .trim()
      .replace(/[.!?]+$/, '')
      .split(/\s+/)
      .filter(Boolean);
  }

  function evaluateSentence(userRaw, answers) {
    const uNorm = normClean(userRaw);
    if (!uNorm) return { ok: false, empty: true, best: answers[0], diff: [] };

    for (const ans of answers) {
      if (normClean(ans) === uNorm) {
        return { ok: true, exact: ans, best: ans, diff: [] };
      }
    }

    // Pick closest model answer by token overlap
    const uToks = tokenize(userRaw);
    const uLow = uToks.map(w => w.toLowerCase().replace(/[,;:]$/, ''));
    let bestAns = answers[0];
    let bestScore = -1;
    for (const ans of answers) {
      const aLow = tokenize(ans).map(w => w.toLowerCase().replace(/[,;:]$/, ''));
      const setA = new Set(aLow);
      let hits = 0;
      uLow.forEach(w => { if (setA.has(w)) hits++; });
      const score = hits / Math.max(aLow.length, uLow.length, 1);
      if (score > bestScore) { bestScore = score; bestAns = ans; }
    }

    // Token-level comparison against bestAns
    const aToks = tokenize(bestAns);
    const aLow = aToks.map(w => w.toLowerCase().replace(/[,;:]$/, ''));
    const diff = uToks.map((w, idx) => {
      const lw = w.toLowerCase().replace(/[,;:]$/, '');
      if (aLow[idx] === lw) return { w, status: 'ok' };
      if (aLow.includes(lw)) return { w, status: 'pos' };
      return { w, status: 'err' };
    });

    return { ok: false, empty: false, best: bestAns, diff };
  }

  function renderItem(it, idx, esc) {
    const val = state.inputs[it.id] || '';
    const isChecked = !!state.checked[it.id];
    const anaOpen = !!state.openAna[it.id];
    const res = isChecked ? evaluateSentence(val, it.answers) : null;

    const statusCls = isChecked ? (res.ok ? ' is-good' : ' is-bad') : '';

    return (
      '<article class="sbp-card' + statusCls + '" data-sbp-id="' + esc(it.id) + '">' +
        '<div class="sbp-card-head">' +
          '<span class="sbp-num tabular-nums">' + (idx + 1) + '</span>' +
          '<span class="sbp-ctx">' + esc(it.ctx) + '</span>' +
          (isChecked
            ? '<span class="sbp-badge ' + (res.ok ? 'is-good' : 'is-bad') + '">' + (res.ok ? '✓ Richtig' : '✗ Prüfen') + '</span>'
            : '') +
        '</div>' +

        '<div class="sbp-cues" aria-label="Satzbausteine">' +
          it.cues.map((c, ci) =>
            '<span class="sbp-cue">' + esc(c) + '</span>' +
            (ci < it.cues.length - 1 ? '<span class="sbp-slash" aria-hidden="true">/</span>' : '')
          ).join('') +
        '</div>' +

        '<div class="sbp-input-wrap">' +
          '<input type="text" class="text-input sbp-input' + statusCls + '" data-sbp-input="' + esc(it.id) + '" value="' + esc(val) + '" placeholder="Vollständigen deutschen Satz schreiben …" autocomplete="off" spellcheck="false">' +
          '<div class="sbp-tools">' +
            '<div class="sbp-umlauts" aria-label="Sonderzeichen einfügen">' +
              ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
                '<button type="button" class="sbp-uml" data-sbp-uml="' + ch + '" data-sbp-target="' + esc(it.id) + '" title="' + ch + ' einfügen">' + ch + '</button>'
              ).join('') +
            '</div>' +
            '<div class="sbp-actions">' +
              '<button type="button" class="btn btn-soft btn-sm" data-sbp-ana="' + esc(it.id) + '">' + (anaOpen ? 'Analyse ausblenden' : 'Satz analysieren') + '</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-sbp-check="' + esc(it.id) + '">Prüfen</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        (anaOpen
          ? '<div class="sbp-analysis">' +
              '<div class="sbp-analysis-title">Schritt-für-Schritt-Analyse</div>' +
              '<div class="sbp-analysis-grid">' +
                it.analysis.map(([k, v]) =>
                  '<div class="sbp-ana-row"><strong>' + esc(k) + '</strong><span>' + esc(v) + '</span></div>'
                ).join('') +
              '</div>' +
            '</div>'
          : '') +

        (isChecked
          ? '<div class="sbp-feedback ' + (res.ok ? 'is-good' : 'is-bad') + '">' +
              (res.ok
                ? '<strong>Sehr gut!</strong> Dein Satz ist grammatisch korrekt.'
                : (res.empty
                    ? '<strong>Noch leer:</strong> Schreibe zuerst deinen eigenen Satz oder nutze „Satz analysieren“.'
                    : '<div class="sbp-diff-row"><span>Deine Eingabe:</span> ' +
                        res.diff.map(d => '<span class="sbp-tok is-' + d.status + '">' + esc(d.w) + '</span>').join(' ') +
                      '</div>' +
                      '<div class="sbp-sol-row"><strong>Musterlösung:</strong> ' + esc(res.best) + '</div>' +
                      '<div class="sbp-hint-row">' + esc(it.hint) + '</div>'
                  )
              ) +
            '</div>'
          : '') +
      '</article>'
    );
  }

  function render(g, esc) {
    const data = TOPICS[g.id];
    if (!data) return '';
    const mode = state.mode[g.id] || 'einzel';
    const list = mode === 'story' ? data.story : data.einzel;

    let doneOk = 0;
    list.forEach(it => {
      if (state.checked[it.id] && evaluateSentence(state.inputs[it.id] || '', it.answers).ok) doneOk++;
    });

    return (
      '<section class="sbp-shell" id="sbpShell" data-topic="' + esc(g.id) + '">' +
        '<div class="sbp-head">' +
          '<div>' +
            '<div class="kicker">' + esc(data.badge) + '</div>' +
            '<h3 class="sbp-title">' + esc(data.title) + '</h3>' +
            '<p class="sbp-intro">' + esc(data.intro) + '</p>' +
          '</div>' +
          '<div class="sbp-score tabular-nums">' + doneOk + ' / ' + list.length + ' richtig</div>' +
        '</div>' +

        '<div class="sbp-mode-bar" role="tablist">' +
          '<button type="button" class="sbp-mode-btn' + (mode === 'einzel' ? ' is-active' : '') + '" data-sbp-mode="einzel">1 · Einzelsätze (' + data.einzel.length + ')</button>' +
          '<button type="button" class="sbp-mode-btn' + (mode === 'story' ? ' is-active' : '') + '" data-sbp-mode="story">2 · Mini-Geschichte (' + data.story.length + ')</button>' +
        '</div>' +

        (mode === 'story'
          ? '<div class="sbp-story-banner"><strong>' + esc(data.storyTitle) + '</strong><span>' + esc(data.storyLead) + '</span></div>'
          : '') +

        '<div class="sbp-list">' +
          list.map((it, idx) => renderItem(it, idx, esc)).join('') +
        '</div>' +

        '<div class="sbp-foot">' +
          '<button type="button" class="btn btn-primary" data-sbp-checkall="1">Alle Sätze prüfen</button>' +
          '<button type="button" class="btn btn-soft" data-sbp-reset="1">Zurücksetzen</button>' +
        '</div>' +
      '</section>'
    );
  }

  function wire(root, g, onRerender) {
    const shell = root.querySelector('#sbpShell');
    if (!shell) return;
    const data = TOPICS[g.id];
    if (!data) return;

    shell.querySelectorAll('[data-sbp-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode[g.id] = btn.dataset.sbpMode;
        onRerender();
      });
    });

    shell.querySelectorAll('[data-sbp-input]').forEach(inp => {
      const id = inp.dataset.sbpInput;
      inp.addEventListener('input', () => {
        state.inputs[id] = inp.value;
        if (state.checked[id]) {
          state.checked[id] = false;
          inp.classList.remove('is-good', 'is-bad');
        }
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          state.inputs[id] = inp.value;
          state.checked[id] = true;
          onRerender();
        }
      });
    });

    shell.querySelectorAll('[data-sbp-uml]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sbpTarget;
        const ch = btn.dataset.sbpUml;
        const inp = shell.querySelector('[data-sbp-input="' + id + '"]');
        if (!inp) return;
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
        state.inputs[id] = inp.value;
        inp.focus();
        inp.setSelectionRange(start + ch.length, start + ch.length);
      });
    });

    shell.querySelectorAll('[data-sbp-ana]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sbpAna;
        state.openAna[id] = !state.openAna[id];
        onRerender();
      });
    });

    shell.querySelectorAll('[data-sbp-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sbpCheck;
        const inp = shell.querySelector('[data-sbp-input="' + id + '"]');
        if (inp) state.inputs[id] = inp.value;
        state.checked[id] = true;
        onRerender();
      });
    });

    const btnAll = shell.querySelector('[data-sbp-checkall]');
    if (btnAll) {
      btnAll.addEventListener('click', () => {
        const mode = state.mode[g.id] || 'einzel';
        const list = mode === 'story' ? data.story : data.einzel;
        list.forEach(it => {
          const inp = shell.querySelector('[data-sbp-input="' + it.id + '"]');
          if (inp) state.inputs[it.id] = inp.value;
          state.checked[it.id] = true;
        });
        onRerender();
      });
    }

    const btnReset = shell.querySelector('[data-sbp-reset]');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        const mode = state.mode[g.id] || 'einzel';
        const list = mode === 'story' ? data.story : data.einzel;
        list.forEach(it => {
          delete state.inputs[it.id];
          delete state.checked[it.id];
          delete state.openAna[it.id];
        });
        onRerender();
      });
    }
  }

  return { hasTopic, countForTopic, render, wire, TOPICS };
})();
