/* ==========================================================================
   Deutsch Studio v2.0 — Connected Curriculum Data (A1 · A2 · B1)
   Every level links Wortschatz -> Grammatik -> Schreiben -> Merkbox
   ========================================================================== */
window.STUDIO_DATA = {
  levels: ['A1', 'A2', 'B1'],
  paths: {
    A1: {
      code: 'A1',
      badge: 'Grundstufe · Start Deutsch 1',
      title: 'Wohnen, Alltag & Einladungen',
      summary: 'Alltagswörter rund um Wohnung und Termine sichern, Position 2 & Artikel meistern und eine erste A1-E-Mail schreiben.',
      wortschatzLabel: '9 Schlüsselwörter + 6 Kontext-Übungen',
      grammatikLabel: 'Position 2, Akkusativ & denn / deshalb',
      schreibenLabel: 'Goethe & telc A1 · Einladung zur neuen Wohnung',
      vocab: [
        { id: 'a1-v1', word: 'die Wohnung', tag: 'die · Feminin', forms: 'Plural: die Wohnungen', example: 'Unsere neue Wohnung hat zwei helle Zimmer und eine große Küche.', vn: 'căn hộ' },
        { id: 'a1-v2', word: 'die Miete', tag: 'die · Feminin', forms: 'Plural: die Mieten', example: 'Die Miete ist fair, denn das Zimmer liegt nicht direkt im Zentrum.', vn: 'tiền thuê nhà' },
        { id: 'a1-v3', word: 'der Balkon', tag: 'der · Maskulin', forms: 'Plural: die Balkone', example: 'Im Sommer frühstücken wir jeden Sonntag auf dem Balkon.', vn: 'ban công' },
        { id: 'a1-v4', word: 'die Einladung', tag: 'die · Feminin', forms: 'Plural: die Einladungen', example: 'Vielen Dank für deine Einladung zur Einweihungsfeier am Samstag!', vn: 'lời mời' },
        { id: 'a1-v5', word: 'der Termin', tag: 'der · Maskulin', forms: 'Plural: die Termine', example: 'Am Dienstag um 10 Uhr habe ich einen wichtigen Termin beim Arzt.', vn: 'lịch hẹn' },
        { id: 'a1-v6', word: 'das Zimmer', tag: 'das · Neutrum', forms: 'Plural: die Zimmer', example: 'Ich suche ein ruhiges Zimmer in der Nähe von der Sprachschule.', vn: 'căn phòng' },
        { id: 'a1-v7', word: 'einziehen', tag: 'Verb · trennbar', forms: 'zieht ein · ist eingezogen', example: 'Nächste Woche ziehe ich endlich in meine neue Wohnung ein.', vn: 'chuyển vào ở' },
        { id: 'a1-v8', word: 'besuchen', tag: 'Verb · Akkusativ', forms: 'besucht · hat besucht', example: 'Am Wochenende besuche ich meine Freundin in Leipzig.', vn: 'đến thăm' },
        { id: 'a1-v9', word: 'pünktlich', tag: 'Adjektiv', forms: 'Gegenteil: unpünktlich', example: 'Der Zug fährt um 8:15 Uhr pünktlich ab.', vn: 'đúng giờ' }
      ],
      vocabDrills: [
        { id: 'a1-vd1', vocabId: 'a1-v3', prompt: 'Wir haben einen kleinen ___ mit vielen Blumen.', options: ['Balkon', 'Miete', 'Einladung'], answer: 'Balkon', explain: '„der Balkon“ ist maskulin → im Akkusativ: „einen kleinen Balkon“.' },
        { id: 'a1-vd2', vocabId: 'a1-v4', prompt: 'Vielen Dank für deine ___ zum Geburtstag!', options: ['Termin', 'Einladung', 'Zimmer'], answer: 'Einladung', explain: '„die Einladung“ (feminin) passt zu „deine“.' },
        { id: 'a1-vd3', vocabId: 'a1-v7', prompt: 'Am Samstag ___ wir in die neue Wohnung ___.', options: ['ziehen … ein', 'besuchen … ein', 'fahren … ein'], answer: 'ziehen … ein', explain: '„einziehen“ ist ein trennbares Verb: Verb auf Position 2, „ein“ am Satzende.' },
        { id: 'a1-vd4', vocabId: 'a1-v6', prompt: 'Welcher Artikel ist richtig? „___ Zimmer ist sehr hell.“', options: ['Der', 'Die', 'Das'], answer: 'Das', explain: '„das Zimmer“ ist Neutrum (Plural: die Zimmer).' },
        { id: 'a1-vd5', vocabId: 'a1-v5', prompt: 'Ich habe morgen einen ___ bei der Zahnärztin.', options: ['Termin', 'Miete', 'Wohnung'], answer: 'Termin', explain: 'Nach „einen“ (Akkusativ maskulin) steht „Termin“ (der Termin).' },
        { id: 'a1-vd6', vocabId: 'a1-v9', prompt: 'Bitte sei um 16 Uhr ___ vor dem Café!', options: ['pünktlich', 'Miete', 'einziehen'], answer: 'pünktlich', explain: '„pünktlich“ bedeutet genau zur vereinbarten Uhrzeit.' }
      ],
      grammar: {
        title: 'Position 2, Akkusativ & denn / deshalb',
        subtitle: 'Sieh direkt im Satz-Röntgen, warum das Verb im Hauptsatz fest auf Position 2 bleibt.',
        xrays: [
          {
            label: 'Hauptsatz normal',
            slots: [
              { role: 'Position 1 · Subjekt', word: 'Ich', isVerb: false },
              { role: 'Position 2 · Verb', word: 'ziehe', isVerb: true },
              { role: 'Mittelfeld', word: 'am Samstag in die Wohnung', isVerb: false },
              { role: 'Satzende · Präfix', word: 'ein.', isVerb: true }
            ],
            note: 'Bei trennbaren Verben („einziehen“) steht der konjugierte Teil auf Position 2 und die Vorsilbe ganz am Ende.'
          },
          {
            label: 'Zeit auf Position 1',
            slots: [
              { role: 'Position 1 · Zeit', word: 'Am Samstag', isVerb: false },
              { role: 'Position 2 · Verb', word: 'feiere', isVerb: true },
              { role: 'Subjekt (Position 3)', word: 'ich', isVerb: false },
              { role: 'Rest', word: 'meine neue Wohnung.', isVerb: false }
            ],
            note: 'Steht die Zeit vorn (Position 1), rutscht das Subjekt „ich“ hinter das Verb — das Verb bleibt auf Position 2!'
          },
          {
            label: 'denn (Position 0)',
            slots: [
              { role: 'Position 0 · Konnektor', word: '…, denn', isVerb: false },
              { role: 'Position 1 · Subjekt', word: 'die Wohnung', isVerb: false },
              { role: 'Position 2 · Verb', word: 'hat', isVerb: true },
              { role: 'Objekt (Akk.)', word: 'einen Balkon.', isVerb: false }
            ],
            note: '„denn“ zählt als Position 0: Danach kommt ganz normal Subjekt (Pos. 1) + Verb (Pos. 2).'
          },
          {
            label: 'deshalb (Position 1)',
            slots: [
              { role: 'Position 1 · Konnektor', word: '…, deshalb', isVerb: false },
              { role: 'Position 2 · Verb', word: 'lade', isVerb: true },
              { role: 'Position 3 · Subjekt', word: 'ich', isVerb: false },
              { role: 'Rest + Präfix', word: 'alle Freunde ein.', isVerb: false }
            ],
            note: '„deshalb“ besetzt Position 1! Deshalb steht sofort das konjugierte Verb dahinter („deshalb lade ich …“).'
          }
        ],
        rules: [
          { title: '1 · Verb immer auf Position 2', text: 'Im Aussagesatz steht das konjugierte Verb fest auf Position 2 — auch wenn die Zeit oder „deshalb“ auf Position 1 steht.' },
          { title: '2 · Akkusativ bei „der“', text: 'Nach Verben wie „haben, suchen, besuchen“ ändert sich nur Maskulin: der Balkon → einen / den Balkon.' },
          { title: '3 · denn vs. deshalb', text: '„denn“ + Subjekt + Verb („denn ich habe Zeit“). „deshalb“ + Verb + Subjekt („deshalb komme ich gern“).' }
        ],
        builders: [
          { id: 'a1-b1', hint: 'Beginne mit der Zeitangabe „Am Samstag“ (Inversion!).', words: ['Am Samstag', 'feiere', 'ich', 'in', 'meiner', 'neuen', 'Wohnung.'], answer: 'Am Samstag feiere ich in meiner neuen Wohnung.' },
          { id: 'a1-b2', hint: 'Verbinde mit „deshalb“ (Verb direkt nach deshalb!).', words: ['Ich', 'habe', 'frei,', 'deshalb', 'komme', 'ich', 'gern.'], answer: 'Ich habe frei, deshalb komme ich gern.' },
          { id: 'a1-b3', hint: 'Trennbares Verb „einziehen“: Präfix ans Ende.', words: ['Nächste Woche', 'ziehe', 'ich', 'in', 'das', 'Zimmer', 'ein.'], answer: 'Nächste Woche ziehe ich in das Zimmer ein.' }
        ],
        quizzes: [
          { id: 'a1-q1', prompt: 'Ich komme am Samstag, ___ ich muss nicht arbeiten.', options: ['denn', 'deshalb', 'aber'], answer: 'denn', explain: 'Nach „denn“ folgt Subjekt + Verb („ich muss“) als Begründung.' },
          { id: 'a1-q2', prompt: 'Die Wohnung ist groß, deshalb ___ wir eine Party.', options: ['wir machen', 'machen wir', 'gemacht wir'], answer: 'machen wir', explain: 'Nach „deshalb“ steht das konjugierte Verb direkt auf Position 2.' },
          { id: 'a1-q3', prompt: 'Ich suche ___ kleinen Balkon und eine helle Küche.', options: ['ein', 'einen', 'einem'], answer: 'einen', explain: '„suchen“ verlangt Akkusativ; „der Balkon“ → „einen Balkon“.' },
          { id: 'a1-q4', prompt: 'Am Sonntag ___ ich meine Familie in Dresden.', options: ['besuche', 'besuchen', 'besucht'], answer: 'besuche', explain: 'Subjekt ist „ich“ → „besuche“ auf Position 2.' }
        ]
      },
      writingTasks: [
        {
          id: 'a1-w1',
          examBadge: 'Goethe & telc A1 · Start Deutsch 1',
          title: 'Einladung zur neuen Wohnung',
          register: 'informell (du)',
          examMinutes: 15,
          wordTarget: 'ca. 35–45 Wörter',
          scenario: 'Du bist in eine neue Wohnung eingezogen und feierst am Samstag um 16 Uhr eine kleine Party. Schreibe deiner Freundin Frieda eine E-Mail.',
          points: [
            'Erzähle kurz von deiner neuen Wohnung.',
            'Lade Frieda für Samstag um 16 Uhr ein.',
            'Bitte um eine Antwort (ob sie Zeit hat und etwas mitbringt).'
          ],
          anrede: 'Liebe Frieda,',
          gruss: 'Viele Grüße',
          redemittel: ['Ich bin endlich in meine neue Wohnung eingezogen.', 'Die Wohnung hat …', 'Am Samstag um 16 Uhr feiere ich …', 'Hast du Zeit und Lust?', 'Schreib mir bitte kurz!'],
          ideas: [
            { pointTag: 'Punkt 1 · Wohnung', hint: 'Perfekt mit sein', keywords: ['neue Wohnung', 'einziehen'], vi: 'Mình cuối cùng cũng đã chuyển vào căn hộ mới rồi.', answers: ['Ich bin endlich in meine neue Wohnung eingezogen.', 'Ich bin in meine neue Wohnung eingezogen.'] },
            { pointTag: 'Punkt 1 · Detail', hint: 'Akkusativ: einen Balkon', keywords: ['zwei Zimmer', 'heller Balkon', 'haben'], vi: 'Căn hộ có hai phòng và một ban công đầy nắng.', answers: ['Die Wohnung hat zwei Zimmer und einen sonnigen Balkon.', 'Die Wohnung hat zwei Zimmer und einen hellen Balkon.'] },
            { pointTag: 'Punkt 2 · Einladung', hint: 'deshalb + Inversion', keywords: ['deshalb', 'Samstag 16 Uhr', 'Party feiern'], vi: 'Vì vậy thứ Bảy lúc 16 giờ mình tổ chức một bữa tiệc nhỏ.', answers: ['Deshalb feiere ich am Samstag um 16 Uhr eine kleine Party.', 'Am Samstag um 16 Uhr feiere ich deshalb eine kleine Party.'] },
            { pointTag: 'Punkt 2 · Einladung', hint: 'möchte dich einladen', keywords: ['dich', 'gern', 'einladen'], vi: 'Mình rất muốn mời bạn đến chơi.', answers: ['Ich möchte dich sehr gern einladen.', 'Ich lade dich herzlich ein.'] },
            { pointTag: 'Punkt 3 · Frage', hint: 'Hast du …?', keywords: ['Samstag', 'Zeit haben', 'kurz schreiben'], vi: 'Thứ Bảy bạn có rảnh không? Nhắn sớm cho mình nhé!', answers: ['Hast du am Samstag Zeit? Schreib mir bitte kurz!', 'Hast du am Samstag Zeit und Lust? Antworte mir bitte kurz!'] }
          ],
          muster: 'Liebe Frieda,\n\nich bin endlich in meine neue Wohnung eingezogen! Sie hat zwei helle Zimmer und einen kleinen Balkon. Deshalb feiere ich am Samstag um 16 Uhr eine kleine Party und möchte dich sehr gern einladen.\n\nHast du Zeit? Schreib mir bitte kurz!\n\nViele Grüße\n[Dein Name]'
        }
      ]
    },

    A2: {
      code: 'A2',
      badge: 'Aufbau · Goethe & telc A2',
      title: 'Termine, Wege & Pläne',
      summary: 'Alltagsprobleme wie Verspätungen und Terminänderungen souverän lösen — mit weil, dass, wenn und beiden A2-Prüfungsformaten.',
      wortschatzLabel: '9 Schlüsselwörter + 6 Kontext-Übungen',
      grammatikLabel: 'Nebensätze (weil, dass, wenn) vs. deshalb',
      schreibenLabel: 'Goethe A2 (SMS) & telc A2 (Mitteilung 3 aus 4)',
      vocab: [
        { id: 'a2-v1', word: 'die Verspätung', tag: 'die · Feminin', forms: 'Plural: die Verspätungen', example: 'Der Regionalzug hat heute leider 25 Minuten Verspätung.', vn: 'sự chậm trễ' },
        { id: 'a2-v2', word: 'der Stau', tag: 'der · Maskulin', forms: 'Plural: die Staus', example: 'Ich komme später, weil mein Bus auf der Autobahn im Stau steht.', vn: 'tắc đường' },
        { id: 'a2-v3', word: 'die Verbindung', tag: 'die · Feminin', forms: 'Plural: die Verbindungen', example: 'Gibt es heute Abend noch eine direkte Verbindung nach Frankfurt?', vn: 'chuyến nối / kết nối giao thông' },
        { id: 'a2-v4', word: 'verschieben', tag: 'Verb · Akkusativ', forms: 'verschiebt · hat verschoben', example: 'Könnten wir unseren Zahnarzttermin auf Donnerstag verschieben?', vn: 'dời lịch / hoãn sang lúc khác' },
        { id: 'a2-v5', word: 'umsteigen', tag: 'Verb · trennbar', forms: 'steigt um · ist umgestiegen', example: 'In Nürnberg müssen wir in den ICE nach München umsteigen.', vn: 'đổi tàu / đổi xe' },
        { id: 'a2-v6', word: 'vereinbaren', tag: 'Verb · Akkusativ', forms: 'vereinbart · hat vereinbart', example: 'Ich möchte gern einen neuen Beratungstermin vereinbaren.', vn: 'thỏa thuận / đặt hẹn' },
        { id: 'a2-v7', word: 'sich entschuldigen', tag: 'Verb · reflexiv', forms: 'entschuldigt sich · hat sich entschuldigt', example: 'Ich entschuldige mich für die späte Nachricht.', vn: 'xin lỗi' },
        { id: 'a2-v8', word: 'rechtzeitig', tag: 'Adjektiv / Adverb', forms: 'Synonym: früh genug', example: 'Wenn wir um 7 Uhr losfahren, kommen wir rechtzeitig am Bahnhof an.', vn: 'kịp giờ / đúng lúc' },
        { id: 'a2-v9', word: 'bequem', tag: 'Adjektiv', forms: 'Gegenteil: unbequem', example: 'Ich fahre lieber mit dem Zug, weil das viel bequemer ist.', vn: 'thoải mái / tiện lợi' }
      ],
      vocabDrills: [
        { id: 'a2-vd1', vocabId: 'a2-v4', prompt: 'Ich bin krank. Könnten wir den Termin auf nächste Woche ___?', options: ['verschieben', 'umsteigen', 'besuchen'], answer: 'verschieben', explain: 'Einen Termin auf einen anderen Tag legen = „verschieben“.' },
        { id: 'a2-vd2', vocabId: 'a2-v2', prompt: 'Unser Bus steht im ___, deshalb kommen wir später.', options: ['Stau', 'Verbindung', 'Verspätung'], answer: 'Stau', explain: 'Feste Wendung: „im Stau stehen“ (der Stau).' },
        { id: 'a2-vd3', vocabId: 'a2-v5', prompt: 'Es gibt keinen direkten Zug, wir müssen in Köln ___.', options: ['umsteigen', 'vereinbaren', 'verschieben'], answer: 'umsteigen', explain: 'Den Zug oder Bus wechseln = „umsteigen“.' },
        { id: 'a2-vd4', vocabId: 'a2-v6', prompt: 'Ich rufe an, um einen Termin für nächste Woche zu ___.', options: ['vereinbaren', 'entschuldigen', 'einziehen'], answer: 'vereinbaren', explain: 'Feste Nomen-Verb-Verbindung: „einen Termin vereinbaren“.' },
        { id: 'a2-vd5', vocabId: 'a2-v1', prompt: 'Tut mir leid wegen der ___! Mein Bus ist ausgefallen.', options: ['Verspätung', 'Verbindung', 'Bequem'], answer: 'Verspätung', explain: '„wegen der Verspätung“ (die Verspätung).' },
        { id: 'a2-vd6', vocabId: 'a2-v8', prompt: 'Wir fahren früher los, damit wir ___ am Flughafen sind.', options: ['rechtzeitig', 'bequem', 'pünktlich ab'], answer: 'rechtzeitig', explain: '„rechtzeitig“ = früh genug vor Beginn.' }
      ],
      grammar: {
        title: 'Nebensätze mit weil, dass, wenn vs. deshalb',
        subtitle: 'Beobachte im Satz-Röntgen, wie das konjugierte Verb bei Nebensätzen sofort ans Satzende springt.',
        xrays: [
          {
            label: 'weil (Grund)',
            slots: [
              { role: 'Hauptsatz', word: 'Ich komme später,', isVerb: false },
              { role: 'Konnektor', word: 'weil', isVerb: false },
              { role: 'Subjekt + Rest', word: 'mein Bus im Stau', isVerb: false },
              { role: 'Verb am Ende!', word: 'steht.', isVerb: true }
            ],
            note: 'Nach „weil“ wandert das konjugierte Verb („steht“) komplett ans Ende des Nebensatzes!'
          },
          {
            label: 'dass (Aussage / Hoffnung)',
            slots: [
              { role: 'Hauptsatz', word: 'Ich hoffe,', isVerb: false },
              { role: 'Konnektor', word: 'dass', isVerb: false },
              { role: 'Subjekt + Rest', word: 'du morgen Zeit', isVerb: false },
              { role: 'Verb am Ende!', word: 'hast.', isVerb: true }
            ],
            note: 'Nach „ich hoffe / denke / freue mich, dass …“ steht ein Komma und das Verb am Ende.'
          },
          {
            label: 'wenn (Bedingung vorn)',
            slots: [
              { role: 'Nebensatz (Pos. 1)', word: 'Wenn wir früh fahren,', isVerb: false },
              { role: 'Verb sofort! (Pos. 2)', word: 'kommen', isVerb: true },
              { role: 'Subjekt', word: 'wir', isVerb: false },
              { role: 'Rest + Präfix', word: 'rechtzeitig an.', isVerb: true }
            ],
            note: 'Beginnt der Satz mit „Wenn …“, gilt die Regel „Verb–Komma–Verb“: fahren, kommen wir …'
          },
          {
            label: 'deshalb (Kontrast)',
            slots: [
              { role: 'Satz 1', word: 'Der Bus steht im Stau,', isVerb: false },
              { role: 'Pos. 1 · Adverb', word: 'deshalb', isVerb: false },
              { role: 'Pos. 2 · Verb', word: 'komme', isVerb: true },
              { role: 'Subjekt + Rest', word: 'ich 20 Min. später.', isVerb: false }
            ],
            note: 'Achtung Unterschied: Nach „weil“ steht das Verb am Ende; nach „deshalb“ sofort auf Position 2!'
          }
        ],
        rules: [
          { title: '1 · Komma + Verb am Ende', text: 'Nebensätze mit „weil, dass, wenn“ beginnen nach einem Komma; das konjugierte Verb steht ganz am Schluss.' },
          { title: '2 · Modalverb im Nebensatz', text: 'Gibt es ein Modalverb, steht das Modalverb ganz am Ende: „…, weil ich länger arbeiten muss.“' },
          { title: '3 · Verb–Komma–Verb', text: 'Steht der Nebensatz zuerst, folgt direkt nach dem Komma das Verb des Hauptsatzes: „Wenn du Zeit hast, treffen wir uns.“' }
        ],
        builders: [
          { id: 'a2-b1', hint: 'Nebensatz mit „weil“: Verb „steht“ ganz ans Ende!', words: ['Ich', 'komme', 'später,', 'weil', 'mein', 'Bus', 'im Stau', 'steht.'], answer: 'Ich komme später, weil mein Bus im Stau steht.' },
          { id: 'a2-b2', hint: 'Modalverb „muss“ am Ende des weil-Satzes.', words: ['Ich', 'verschiebe', 'den Termin,', 'weil', 'ich', 'arbeiten', 'muss.'], answer: 'Ich verschiebe den Termin, weil ich arbeiten muss.' },
          { id: 'a2-b3', hint: 'Wenn-Satz zuerst → Verb-Komma-Verb!', words: ['Wenn', 'du', 'Zeit', 'hast,', 'trinken', 'wir', 'Kaffee.'], answer: 'Wenn du Zeit hast, trinken wir Kaffee.' }
        ],
        quizzes: [
          { id: 'a2-q1', prompt: 'Ich nehme den Zug, weil er viel bequemer ___.', options: ['ist', 'bin', 'ist bequem'], answer: 'ist', explain: 'Nach „weil“ steht das konjugierte Verb „ist“ am Ende.' },
          { id: 'a2-q2', prompt: 'Ich hoffe, ___ du am Samstag kommen kannst.', options: ['deshalb', 'dass', 'denn'], answer: 'dass', explain: 'Nach „hoffen“ leitet „dass“ den Nebensatz ein.' },
          { id: 'a2-q3', prompt: 'Mein Zug hat Verspätung, deshalb ___ ich den Anschluss.', options: ['ich verpasse', 'verpasse ich', 'verpassen ich'], answer: 'verpasse ich', explain: '„deshalb“ steht auf Position 1 → Verb sofort auf Position 2.' },
          { id: 'a2-q4', prompt: 'Wenn der Bus ausfällt, ___ ich ein Taxi.', options: ['nehme', 'ich nehme', 'genommen'], answer: 'nehme', explain: 'Steht der Wenn-Satz vorn, folgt direkt nach dem Komma das Verb („nehme“).' }
        ]
      },
      writingTasks: [
        {
          id: 'a2-w1',
          examBadge: 'Goethe A2 · Teil 1 (SMS)',
          title: 'Verspätung beim Treffen',
          register: 'informell (du)',
          examMinutes: 10,
          wordTarget: 'ca. 25–35 Wörter',
          scenario: 'Du bist um 17 Uhr mit deiner Freundin Anna im Café verabredet. Dein Bus steht im Stau und du kommst etwa 20 Minuten später. Schreibe Anna eine kurze SMS.',
          points: [
            'Entschuldige dich kurz.',
            'Erkläre den Grund mit „weil“.',
            'Sage, wann du da bist und was Anna schon machen kann.'
          ],
          anrede: 'Hallo Anna,',
          gruss: 'Bis gleich!',
          redemittel: ['Es tut mir sehr leid, aber …', '…, weil mein Bus im Stau steht.', 'Deshalb komme ich …', 'Du kannst schon … bestellen.'],
          ideas: [
            { pointTag: 'Punkt 1 · Entschuldigung', hint: 'Es tut mir leid, aber …', keywords: ['leidtun', 'später kommen'], vi: 'Mình rất xin lỗi nhưng mình sẽ đến muộn một chút.', answers: ['Es tut mir sehr leid, aber ich komme etwas später.', 'Tut mir leid, aber ich komme später.'] },
            { pointTag: 'Punkt 2 · Grund', hint: 'weil + Verb am Ende', keywords: ['Bus', 'im Stau stehen', 'weil'], vi: 'Mình bị trễ vì xe buýt đang tắc đường.', answers: ['Ich habe Verspätung, weil mein Bus im Stau steht.', 'Ich komme später, weil mein Bus im Stau steht.'] },
            { pointTag: 'Punkt 2 · Folge', hint: 'deshalb + Inversion', keywords: ['deshalb', '20 Minuten', 'später da sein'], vi: 'Vì vậy mình sẽ đến chậm khoảng 20 phút.', answers: ['Deshalb bin ich ungefähr 20 Minuten später da.', 'Deshalb komme ich 20 Minuten später an.'] },
            { pointTag: 'Punkt 3 · Zeit & Tipp', hint: 'schon + bestellen', keywords: ['17:20 Uhr', 'Kaffee bestellen'], vi: '17 giờ 20 mình sẽ tới. Bạn cứ gọi cà phê trước nhé!', answers: ['Um 17:20 Uhr bin ich da. Du kannst schon einen Kaffee bestellen!', 'Ich bin um 17:20 Uhr im Café. Bestell gern schon einen Kaffee!'] }
          ],
          muster: 'Hallo Anna,\n\nes tut mir sehr leid, aber ich komme 20 Minuten später, weil mein Bus im Stau steht. Ich bin um 17:20 Uhr im Café. Du kannst schon einen Kaffee bestellen!\n\nBis gleich!\n[Dein Name]'
        },
        {
          id: 'a2-w2',
          examBadge: 'telc A2 · Teil 2 (3 aus 4)',
          title: 'Auf Wohnung & Pflanzen aufpassen',
          register: 'informell (du)',
          examMinutes: 20,
          wordTarget: 'ca. 40 Wörter',
          scenario: 'Deine Freundin Camilla fährt in den Urlaub und bittet dich, auf ihre Wohnung aufzupassen. Wähle im telc-Format 3 von 4 Leitpunkten aus.',
          pointsHeader: 'telc A2 (3 aus 4) — Wähle 3 passende Punkte aus (hier übst du die 3 ersten):',
          points: [
            'Urlaubszeit (wann und wie lange?)',
            'Pflanzen und Briefkasten',
            'Schlüsselübergabe',
            'Haustiere (optional – 4. Punkt)'
          ],
          anrede: 'Liebe Camilla,',
          gruss: 'Liebe Grüße',
          redemittel: ['Ich passe sehr gern auf deine Wohnung auf.', 'Wann genau fährst du …?', 'Ich kann deine Blumen gießen und …', 'Wann können wir uns wegen des Schlüssels treffen?'],
          ideas: [
            { pointTag: 'Einstieg', hint: 'gern aufpassen auf', keywords: ['Nachricht', 'gern aufpassen', 'Wohnung'], vi: 'Cảm ơn tin nhắn của bạn! Mình rất sẵn lòng trông nhà giúp bạn.', answers: ['Vielen Dank für deine Nachricht! Ich passe sehr gern auf deine Wohnung auf.', 'Danke für deine Nachricht, ich helfe dir sehr gern!'] },
            { pointTag: 'Punkt 1 · Dauer', hint: 'wann + wie lange', keywords: ['wann genau', 'Urlaub fahren', 'wie lange'], vi: 'Bạn đi nghỉ chính xác từ ngày nào và đi bao lâu?', answers: ['Wann genau fährst du in den Urlaub und wie lange bleibst du weg?', 'Von wann bis wann bist du im Urlaub?'] },
            { pointTag: 'Punkt 2 · Pflanzen', hint: 'gießen + leeren', keywords: ['Pflanzen gießen', 'Briefkasten leeren'], vi: 'Mình có thể tưới cây và lấy thư trong hòm thư giúp bạn.', answers: ['Ich gieße gern deine Pflanzen und leere den Briefkasten.', 'Ich kann deine Blumen gießen und den Briefkasten leeren.'] },
            { pointTag: 'Punkt 3 · Schlüssel', hint: 'Wann können wir …?', keywords: ['wann', 'sich treffen', 'Schlüssel'], vi: 'Khi nào chúng ta có thể gặp nhau để nhận chìa khóa?', answers: ['Wann können wir uns wegen des Schlüssels treffen?', 'Wann treffen wir uns, damit du mir den Schlüssel gibst?'] }
          ],
          muster: 'Liebe Camilla,\n\nvielen Dank für deine Nachricht! Ich passe sehr gern auf deine Wohnung auf. Wann genau fährst du in den Urlaub und wie lange bleibst du weg?\n\nIch gieße gern deine Pflanzen und leere den Briefkasten. Wann können wir uns wegen des Schlüssels treffen?\n\nLiebe Grüße\n[Dein Name]'
        }
      ]
    },

    B1: {
      code: 'B1',
      badge: 'Mittelstufe · Goethe/ÖSD & telc B1',
      title: 'Arbeit, Meinung & Reisen',
      summary: 'Argumente mit obwohl, trotzdem und damit präzise verknüpfen — fit für Goethe/ÖSD (Forum) und telc B1 (Antwort-E-Mail mit 4 Leitpunkten).',
      wortschatzLabel: '9 Schlüsselwörter + 6 Kontext-Übungen',
      grammatikLabel: 'obwohl, trotzdem, damit & Konjunktiv II',
      schreibenLabel: 'telc B1 (Antwort-E-Mail) & Goethe/ÖSD (Forum)',
      vocab: [
        { id: 'b1-v1', word: 'die Erfahrung', tag: 'die · Feminin', forms: 'Plural: die Erfahrungen', example: 'Ich habe bereits drei Jahre Erfahrung im Kundenservice gesammelt.', vn: 'kinh nghiệm' },
        { id: 'b1-v2', word: 'der Vorteil', tag: 'der · Maskulin', forms: 'Plural: die Vorteile', example: 'Ein großer Vorteil vom Homeoffice ist, dass man viel Fahrzeit spart.', vn: 'ưu điểm / lợi thế' },
        { id: 'b1-v3', word: 'die Rückmeldung', tag: 'die · Feminin', forms: 'Plural: die Rückmeldungen', example: 'Ich freue mich auf Ihre baldige Rückmeldung per E-Mail.', vn: 'sự phản hồi' },
        { id: 'b1-v4', word: 'die Alternative', tag: 'die · Feminin', forms: 'Plural: die Alternativen', example: 'Wenn der Vormittagskurs voll ist, wäre ein Abendkurs eine gute Alternative.', vn: 'phương án thay thế' },
        { id: 'b1-v5', word: 'sich bewerben', tag: 'Verb · um + Akk.', forms: 'bewirbt sich · hat sich beworben', example: 'Nach der B1-Prüfung möchte ich mich um eine Ausbildung bewerben.', vn: 'nộp đơn ứng tuyển' },
        { id: 'b1-v6', word: 'überzeugen', tag: 'Verb · Akkusativ', forms: 'überzeugt · hat überzeugt', example: 'Dieses Argument hat mich sofort überzeugt.', vn: 'thuyết phục' },
        { id: 'b1-v7', word: 'empfehlen', tag: 'Verb · Dativ + Akk.', forms: 'empfiehlt · hat empfohlen', example: 'Ich würde dir unbedingt empfehlen, im Winter nach Hoi An zu reisen.', vn: 'khuyên / gợi ý' },
        { id: 'b1-v8', word: 'zuverlässig', tag: 'Adjektiv', forms: 'Nomen: die Zuverlässigkeit', example: 'Im Team arbeite ich sehr zuverlässig und helfe gern meinen Kollegen.', vn: 'đáng tin cậy' },
        { id: 'b1-v9', word: 'flexibel', tag: 'Adjektiv', forms: 'Komparativ: flexibler', example: 'Durch flexible Arbeitszeiten lassen sich Beruf und Familie besser verbinden.', vn: 'linh hoạt' }
      ],
      vocabDrills: [
        { id: 'b1-vd1', vocabId: 'b1-v5', prompt: 'Ich möchte mich nach dem Kurs ___ eine Stelle als Pflegekraft bewerben.', options: ['um', 'auf', 'mit'], answer: 'um', explain: 'Feste Präposition: „sich bewerben um + Akkusativ“.' },
        { id: 'b1-vd2', vocabId: 'b1-v2', prompt: 'Ein großer ___ der Bahn ist, dass man während der Fahrt lesen kann.', options: ['Vorteil', 'Rückmeldung', 'Erfahrung'], answer: 'Vorteil', explain: '„der Vorteil“ (maskulin) passt zu „ein großer“.' },
        { id: 'b1-vd3', vocabId: 'b1-v7', prompt: 'Welches Restaurant kannst du mir in Berlin ___?', options: ['empfehlen', 'überzeugen', 'bewerben'], answer: 'empfehlen', explain: '„jemandem etwas empfehlen“ = einen guten Tipp geben.' },
        { id: 'b1-vd4', vocabId: 'b1-v3', prompt: 'Vielen Dank im Voraus! Ich freue mich auf Ihre baldige ___.', options: ['Rückmeldung', 'Alternative', 'Vorteil'], answer: 'Rückmeldung', explain: 'Formeller B1-Briefschluss: „auf Ihre baldige Rückmeldung“.' },
        { id: 'b1-vd5', vocabId: 'b1-v9', prompt: 'Viele Arbeitnehmer wünschen sich ___ Arbeitszeiten.', options: ['flexible', 'flexibel', 'flexiblen'], answer: 'flexible', explain: 'Plural ohne Artikel im Akkusativ: „flexible Arbeitszeiten“.' },
        { id: 'b1-vd6', vocabId: 'b1-v8', prompt: 'Meine Kollegin vergisst nie einen Termin — sie ist extrem ___.', options: ['zuverlässig', 'bequem', 'überzeugt'], answer: 'zuverlässig', explain: '„zuverlässig“ = man kann sich auf die Person verlassen.' }
      ],
      grammar: {
        title: 'Konnektoren (obwohl, trotzdem, damit) & Konjunktiv II',
        subtitle: 'Vergleiche Gegensatz und Ziel direkt im Satz-Röntgen — die wichtigste Grammatik für B1-Texte.',
        xrays: [
          {
            label: 'obwohl (Nebensatz)',
            slots: [
              { role: 'Konnektor', word: 'Obwohl', isVerb: false },
              { role: 'Subjekt + Rest', word: 'der Job anstrengend', isVerb: false },
              { role: 'Verb am Ende!', word: 'ist,', isVerb: true },
              { role: 'Hauptsatz (Verb zuerst!)', word: 'macht er mir Spaß.', isVerb: true }
            ],
            note: '„obwohl“ drückt einen Gegensatz aus (Verb am Ende). Steht der obwohl-Satz vorn, beginnt der Hauptsatz sofort mit dem Verb!'
          },
          {
            label: 'trotzdem (Hauptsatz)',
            slots: [
              { role: 'Satz 1', word: 'Der Job ist anstrengend,', isVerb: false },
              { role: 'Pos. 1 · Adverb', word: 'trotzdem', isVerb: false },
              { role: 'Pos. 2 · Verb', word: 'macht', isVerb: true },
              { role: 'Subjekt + Rest', word: 'er mir großen Spaß.', isVerb: false }
            ],
            note: 'Gleiche Bedeutung wie „obwohl“, aber „trotzdem“ ist ein Hauptsatz-Adverb: Verb sofort auf Position 2!'
          },
          {
            label: 'damit (Zweck / Ziel)',
            slots: [
              { role: 'Hauptsatz', word: 'Gib mir kurz Bescheid,', isVerb: false },
              { role: 'Konnektor', word: 'damit', isVerb: false },
              { role: 'Subjekt + Rest', word: 'ich das Ticket buchen', isVerb: false },
              { role: 'Verb am Ende!', word: 'kann.', isVerb: true }
            ],
            note: 'Mit „damit“ nennst du ein Ziel/einen Zweck — das konjugierte Verb steht ganz am Ende.'
          },
          {
            label: 'Konjunktiv II (Höflich)',
            slots: [
              { role: 'Position 1 · Bitte', word: 'Könnten', isVerb: true },
              { role: 'Subjekt', word: 'Sie', isVerb: false },
              { role: 'Mittelfeld', word: 'mir bitte das Programm', isVerb: false },
              { role: 'Infinitiv am Ende', word: 'schicken?', isVerb: true }
            ],
            note: '„Könnten Sie …? / Ich würde gern … / Wäre es möglich …?“ bringt Pluspunkte für Stil & Register auf B1.'
          }
        ],
        rules: [
          { title: '1 · obwohl vs. trotzdem', text: 'Beide zeigen einen Gegensatz. „obwohl“ schickt das Verb ans Ende; „trotzdem“ zieht das Verb direkt auf Position 2.' },
          { title: '2 · damit (Ziel)', text: 'Verwende „damit“ besonders bei verschiedenen Subjekten: „Schreib mir bald, damit ich planen kann.“' },
          { title: '3 · Konjunktiv II', text: 'Nutze „würde + Infinitiv“, „könnte“ und „wäre“ für Vorschläge, Wünsche und höfliche Bitten.' }
        ],
        builders: [
          { id: 'b1-b1', hint: 'Nebensatz mit „obwohl“ (Verb am Ende + Verb-Komma-Verb).', words: ['Obwohl', 'es', 'regnet,', 'gehen', 'wir', 'spazieren.'], answer: 'Obwohl es regnet, gehen wir spazieren.' },
          { id: 'b1-b2', hint: 'Hauptsatz mit „trotzdem“ (Inversion!).', words: ['Ich', 'habe', 'wenig Zeit,', 'trotzdem', 'helfe', 'ich', 'dir', 'gern.'], answer: 'Ich habe wenig Zeit, trotzdem helfe ich dir gern.' },
          { id: 'b1-b3', hint: 'Zielsatz mit „damit“ (Modalverb „kann“ ans Ende).', words: ['Schreib', 'mir', 'bald,', 'damit', 'ich', 'das Ticket', 'buchen', 'kann.'], answer: 'Schreib mir bald, damit ich das Ticket buchen kann.' }
        ],
        quizzes: [
          { id: 'b1-q1', prompt: '___ ich lange gearbeitet habe, bin ich noch fit.', options: ['Obwohl', 'Trotzdem', 'Deshalb'], answer: 'Obwohl', explain: 'Das Verb steht am Ende („gearbeitet habe“) → Nebensatz-Konnektor „Obwohl“.' },
          { id: 'b1-q2', prompt: 'Das Hotel war teuer, ___ hat uns die Reise sehr gefallen.', options: ['obwohl', 'trotzdem', 'damit'], answer: 'trotzdem', explain: 'Nach der Lücke steht direkt das Verb „hat“ → Hauptsatz-Adverb „trotzdem“.' },
          { id: 'b1-q3', prompt: 'Ich lerne jeden Tag Deutsch, ___ ich die B1-Prüfung bestehe.', options: ['damit', 'trotzdem', 'denn'], answer: 'damit', explain: '„damit“ nennt das Ziel/den Zweck und schickt „bestehe“ ans Ende.' },
          { id: 'b1-q4', prompt: '___ Sie mir bitte eine kurze Rückmeldung geben?', options: ['Könnten', 'Können Sie', 'Wären'], answer: 'Könnten', explain: 'Höfliche Bitte im Konjunktiv II: „Könnten Sie mir bitte … geben?“' }
        ]
      },
      writingTasks: [
        {
          id: 'b1-w1',
          examBadge: 'telc B1 · Schriftlicher Ausdruck (30 Min.)',
          title: 'Wochenende in Berlin planen',
          register: 'informell (du)',
          examMinutes: 30,
          wordTarget: 'ca. 100–120 Wörter',
          scenario: 'Du hast folgende E-Mail von deiner Freundin Anna erhalten, die vor Kurzem nach Berlin gezogen ist. Antworte Anna und bearbeite alle 4 Leitpunkte.',
          inputEmail: {
            from: 'Anna Becker <anna.becker@mail.de>',
            subject: 'Kommst du mich endlich in Berlin besuchen?',
            body: 'Hallo!\nwie geht es dir? Seit drei Monaten wohne ich jetzt in Berlin und habe mich schon richtig gut eingelebt. Ich würde mich riesig freuen, wenn du mich im nächsten Monat über ein verlängertes Wochenende besuchen kommst! Platz auf meinem Schlafsofa gibt es genug. Schreib mir doch, wann es dir passt und was du in Berlin gern sehen möchtest.\nLiebe Grüße\nAnna'
          },
          pointsHeader: 'telc B1 — Bearbeite zwingend alle 4 Leitpunkte:',
          points: [
            'Bedanke dich und sage, wann du kommen kannst.',
            'Erkläre, wie du anreist und wie lange du bleibst.',
            'Nenne zwei Dinge, die du in Berlin erleben möchtest.',
            'Frage, was du aus deiner Stadt mitbringen sollst.'
          ],
          anrede: 'Liebe Anna,',
          gruss: 'Liebe Grüße',
          redemittel: ['Vielen Dank für deine liebe E-Mail!', 'Ich würde dich sehr gern vom … bis … besuchen.', 'Ich fahre mit dem ICE, weil …', 'Außerdem könnten wir …', 'Gib mir kurz Bescheid, damit ich das Ticket buchen kann.'],
          ideas: [
            { pointTag: 'Punkt 1 · Reaktion', hint: 'sich freuen + dass', keywords: ['Vielen Dank', 'sich freuen', 'dass', 'gut eingelebt'], vi: 'Cảm ơn email dễ thương của bạn! Mình rất vui khi biết bạn đã quen sống ở Berlin.', answers: ['Vielen Dank für deine liebe E-Mail! Ich freue mich sehr, dass du dich in Berlin gut eingelebt hast.', 'Danke für deine E-Mail! Ich freue mich sehr, dass es dir in Berlin gefällt.'] },
            { pointTag: 'Punkt 1 · Termin', hint: 'Konjunktiv II: könnte', keywords: ['15. bis 18.', 'frei nehmen', 'besuchen kommen'], vi: 'Mình có thể xin nghỉ từ ngày 15 đến 18 tháng tới để sang thăm bạn.', answers: ['Ich könnte mir vom 15. bis 18. nächsten Monats frei nehmen und dich besuchen kommen.', 'Vom 15. bis 18. nächsten Monats habe ich frei und komme dich sehr gern besuchen.'] },
            { pointTag: 'Punkt 2 · Anreise', hint: 'weil + Verb am Ende', keywords: ['ICE fahren', 'weil', 'bequem und schnell'], vi: 'Mình sẽ đi tàu ICE vì đi tàu vừa nhanh vừa thoải mái.', answers: ['Ich fahre mit dem ICE, weil der Zug schnell und bequem ist.', 'Ich plane, mit dem ICE zu fahren, weil die Fahrt sehr bequem ist.'] },
            { pointTag: 'Punkt 3 · Programm', hint: 'Besonders gern + Außerdem', keywords: ['Brandenburger Tor', 'Museumsinsel', 'besichtigen'], vi: 'Ở Berlin mình đặc biệt muốn tham quan Cổng Brandenburg và Đảo Bảo tàng.', answers: ['In Berlin möchte ich besonders gern das Brandenburger Tor und die Museumsinsel besichtigen.', 'Ich würde gern das Brandenburger Tor und die Museumsinsel besuchen.'] },
            { pointTag: 'Punkt 4 · Mitbringsel', hint: 'Soll ich … mitbringen?', keywords: ['Spezialität', 'Heimatstadt', 'mitbringen'], vi: 'Bạn muốn mình mang đặc sản gì từ thành phố mình sang không?', answers: ['Soll ich dir eine Spezialität aus meiner Stadt mitbringen?', 'Was soll ich dir aus meiner Heimatstadt mitbringen?'] },
            { pointTag: 'Schluss · damit', hint: 'damit + Verb am Ende', keywords: ['kurz Bescheid geben', 'damit', 'Ticket buchen können'], vi: 'Báo sớm cho mình biết lịch đó có tiện không để mình đặt vé tàu nhé!', answers: ['Gib mir bitte kurz Bescheid, ob es passt, damit ich das Ticket buchen kann.', 'Schreib mir bald, damit ich die Fahrkarte buchen kann.'] }
          ],
          muster: 'Betreff: Besuch in Berlin – ich freue mich riesig!\n\nLiebe Anna,\n\nvielen Dank für deine liebe E-Mail! Ich freue mich sehr, dass du dich in Berlin schon so gut eingelebt hast. Natürlich komme ich dich sehr gern besuchen!\n\nIch könnte mir vom 15. bis 18. nächsten Monats frei nehmen. Ich fahre am Donnerstagabend mit dem ICE und bleibe bis Sonntagabend, weil die Zugfahrt schnell und bequem ist. In Berlin möchte ich besonders gern das Brandenburger Tor und die Museumsinsel besichtigen. Außerdem könnten wir abends in einem gemütlichen Café sitzen und lange plaudern.\n\nSoll ich dir eine Spezialität aus meiner Stadt mitbringen? Gib mir bitte kurz Bescheid, ob der Termin passt, damit ich das Ticket buchen kann.\n\nLiebe Grüße\n[Dein Name]'
        },
        {
          id: 'b1-w2',
          examBadge: 'Goethe / ÖSD B1 · Teil 2 (Forum)',
          title: 'Homeoffice – Vorteil oder Nachteil?',
          register: 'Forum · sachlich',
          examMinutes: 25,
          wordTarget: 'ca. 80 Wörter',
          scenario: 'In einem Online-Forum wird diskutiert: „Sollten Firmen ihren Mitarbeitern ermöglichen, regelmäßig im Homeoffice zu arbeiten?“ Schreibe deinen Forumsbeitrag.',
          points: [
            'Äußere klar deine eigene Meinung.',
            'Nenne einen Vorteil und einen Nachteil (mit obwohl / andererseits).',
            'Gib ein Beispiel aus deiner Erfahrung und formuliere ein Fazit.'
          ],
          anrede: 'Klare Meinung (kein Brief-Anfang)',
          gruss: 'Kurzes Fazit',
          redemittel: ['Ich bin der Meinung, dass …', 'Ein großer Vorteil ist, dass …', 'Obwohl …, darf man nicht vergessen, dass …', 'Zusammenfassend finde ich, dass …'],
          ideas: [
            { pointTag: 'Punkt 1 · Meinung', hint: 'Ich bin der Meinung, dass …', keywords: ['Meinung', 'Homeoffice', 'sehr sinnvoll'], vi: 'Tôi cho rằng việc làm việc tại nhà một vài ngày mỗi tuần là rất hợp lý.', answers: ['Ich bin der Meinung, dass Homeoffice an einigen Tagen pro Woche sehr sinnvoll ist.', 'Meiner Meinung nach ist Homeoffice eine sehr gute Lösung.'] },
            { pointTag: 'Punkt 2 · Vorteil', hint: 'weil / dass + Fahrzeit sparen', keywords: ['großer Vorteil', 'Fahrzeit sparen', 'flexibel arbeiten'], vi: 'Một ưu điểm lớn là người ta tiết kiệm được thời gian đi lại và làm việc linh hoạt hơn.', answers: ['Ein großer Vorteil ist, dass man viel Fahrzeit spart und flexibler arbeiten kann.', 'Man spart viel Zeit im Verkehr und kann flexibler arbeiten.'] },
            { pointTag: 'Punkt 2 · Nachteil', hint: 'Obwohl + Verb am Ende', keywords: ['obwohl', 'praktisch sein', 'persönlicher Kontakt fehlen'], vi: 'Mặc dù làm việc tại nhà rất tiện lợi, nhưng nhiều người lại thiếu sự giao tiếp trực tiếp với đồng nghiệp.', answers: ['Obwohl das Homeoffice sehr praktisch ist, fehlt vielen Menschen der persönliche Kontakt zu Kollegen.', 'Obwohl Homeoffice bequem ist, fehlt manchmal der Kontakt im Team.'] },
            { pointTag: 'Punkt 3 · Fazit', hint: 'Deshalb + Hybrid-Lösung', keywords: ['deshalb', 'Mischung', 'Büro und Homeoffice', 'empfehlen'], vi: 'Vì vậy tôi khuyên nên kết hợp cả hai: hai ngày ở nhà và ba ngày ở văn phòng.', answers: ['Deshalb empfehle ich eine Mischung aus Büro und Homeoffice.', 'Zusammenfassend finde ich eine Mischung aus zwei Tagen Homeoffice und drei Tagen im Büro ideal.'] }
          ],
          muster: 'Ich bin der Meinung, dass regelmäßiges Homeoffice eine sehr sinnvolle Alternative zum täglichen Büroalltag ist.\n\nEin großer Vorteil ist, dass man viel Fahrzeit spart und Beruf und Familie flexibler verbinden kann. Obwohl das Arbeiten zu Hause sehr praktisch ist, fehlt manchmal der persönliche Kontakt zu den Kollegen. Aus eigener Erfahrung weiß ich, dass man wichtige Fragen im Team oft schneller direkt klärt.\n\nDeshalb finde ich eine Mischung aus zwei Tagen Homeoffice und drei Tagen im Büro ideal.'
        }
      ]
    }
  }
};
