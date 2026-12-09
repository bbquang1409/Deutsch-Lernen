/* ==========================================================================
   Deutsch-Lernen Studio v2 — Complete Bilingual Contextual Guides (Anleitung)
   Covers all 21 screens & sub-sections with clear, actionable German guidance
   and full Vietnamese explanations (shown when "Vietnamesisch" toggle is ON).
   ========================================================================== */
window.DLTutorial = (function () {
  'use strict';

  const GUIDES = {
    hub: {
      badge: 'Startseite · Orientierung',
      badgeVi: 'Trang chủ · Định hướng',
      title: 'Willkommen bei Deutsch-Lernen',
      titleVi: 'Chào mừng đến với Deutsch-Lernen',
      goal: 'Auf der Startseite findest du alle Lernbereiche (A1–B2), deinen Fortschritt und die Sofortsuche an einem Ort.',
      goalVi: 'Tại trang chủ bạn có đầy đủ tất cả kỹ năng (A1–B2), bảng thống kê tiến độ và thanh tìm kiếm nhanh trên cùng một màn hình.',
      dos: [
        { de: 'Nutze die Suchleiste (oder An), um direkt zu einem Grammatikthema, Wort oder Test zu springen.', vi: 'Dùng thanh tìm kiếm (hoặc trợ lý An) để nhảy thẳng tới bài ngữ pháp, từ vựng hoặc đề thi cần học.' },
        { de: 'Lerne lieber täglich 15–20 Minuten gezielt in 1–2 Bereichen statt unregelmäßig stundenlang.', vi: 'Nên học đều 15–20 phút mỗi ngày ở 1–2 kỹ năng thay vì học dồn quá lâu rồi bỏ quãng.' },
        { de: 'Melde dich oben rechts mit Google an, damit deine Ergebnisse auf allen Geräten erhalten bleiben.', vi: 'Đăng nhập Google ở góc trên phải để lưu kết quả học tập đồng bộ trên mọi thiết bị.' }
      ],
      donts: [
        { de: 'Springe nicht wahllos zwischen zu vielen Niveaus hin und her — festige erst deine aktuelle Stufe.', vi: 'Đừng nhảy qua lại quá nhiều trình độ cùng lúc — hãy nắm chắc trình độ hiện tại trước.' }
      ],
      tip: 'Über das QR-Symbol oben rechts kannst du Deutsch-Lernen direkt auf deinen Startbildschirm speichern.',
      tipVi: 'Bấm biểu tượng QR ở góc trên phải để lưu ứng dụng ra Màn hình chính điện thoại, lần sau chạm vào là học ngay.'
    },

    grammatik: {
      badge: 'Grammatik · Regeln & Übungen',
      badgeVi: 'Ngữ pháp · Quy tắc & Bài tập',
      title: 'Grammatik systematisch von A1 bis B2',
      titleVi: 'Học ngữ pháp bài bản từ A1 đến B2',
      goal: 'Wähle dein Niveau (A1–B2) und arbeite jedes Grammatik-Modul Schritt für Schritt von der visuellen Erklärung bis zum Schnelltest durch.',
      goalVi: 'Chọn đúng trình độ (A1–B2) và đi qua từng chuyên đề ngữ pháp theo trình tự từ hiểu trực quan đến làm bài kiểm tra nhanh.',
      dos: [
        { de: 'Beginne bei unsicheren Themen ruhig eine Stufe tiefer (z. B. A1/A2 für Artikel, Kasus & Satzbau).', vi: 'Nếu thấy lúng túng ở B1, hãy ôn nhanh lại nền tảng A1–A2 (mạo từ, cách 3/4, trật tự từ).' },
        { de: 'Wechsle oben rechts zum Tab „Interaktiv“, wenn du schwierige Themen visuell mit Animation erleben willst.', vi: 'Chuyển sang tab „Interaktiv“ để học trực quan bằng hình ảnh và hoạt ảnh cho các chủ điểm khó.' }
      ],
      donts: [
        { de: 'Lerne keine isolierten Tabellen auswendig — merke dir Regeln immer mit einem echten Beispielsatz.', vi: 'Đừng học vẹt bảng chia khô khan — luôn gắn quy tắc với một câu ví dụ thực tế.' }
      ],
      tip: 'Jedes Modul hat 4 feste Schritte: 1. Verstehen → 2. Übungen → 3. Praxis → 4. Schnelltest.',
      tipVi: 'Mỗi chuyên đề đều có 4 bước chuẩn: 1. Hiểu quy tắc → 2. Bài tập ngắn → 3. Thực hành → 4. Kiểm tra nhanh.'
    },

    'gram-topic': {
      badge: 'Grammatik · 4-Schritte-Lektion',
      badgeVi: 'Ngữ pháp · Bài học 4 bước',
      title: 'So arbeitest du eine Grammatik-Lektion durch',
      titleVi: 'Cách học hiệu quả một bài ngữ pháp',
      goal: 'Erst die Satzlogik visuell verstehen, dann gezielt üben und am Ende im Schnelltest ohne Hilfe prüfen.',
      goalVi: 'Hiểu rõ logic câu bằng hình ảnh trước, sau đó làm bài tập và cuối cùng tự kiểm tra không cần gợi ý.',
      dos: [
        { de: 'Schritt 1 (Verstehen): Achte auf die Farbsignale im Satz und klicke auf „▶ Satzbau animieren“, um die Verbposition zu sehen.', vi: 'Bước 1 (Verstehen): Chú ý màu sắc đánh dấu trong câu và bấm „▶ Satzbau animieren“ để thấy vị trí động từ dịch chuyển.' },
        { de: 'Schritt 2 & 3 (Übungen & Praxis): Löse zuerst selbst, prüfe sofort und lies die kurze Begründung bei Fehlern.', vi: 'Bước 2 & 3 (Übungen & Praxis): Tự chọn đáp án trước, bấm kiểm tra ngay và đọc giải thích cho các câu sai.' },
        { de: 'Schritt 4 (Schnelltest): Teste dich mit 10 gemischten Fragen ohne Hilfestellung.', vi: 'Bước 4 (Schnelltest): Tự kiểm tra với 10 câu trộn ngẫu nhiên không có gợi ý.' }
      ],
      donts: [
        { de: 'Klicke nicht sofort auf „Lösung zeigen“, bevor du selbst eine Antwort ausprobiert hast.', vi: 'Đừng vội bấm „Lösung zeigen“ khi chưa tự thử trả lời.' }
      ],
      tip: 'Falsche Fragen im Schnelltest werden automatisch unter „Meine Ergebnisse → Gespeichert“ abgelegt.',
      tipVi: 'Mọi câu làm sai trong Schnelltest sẽ tự động lưu vào „Meine Ergebnisse → Gespeichert“ để bạn ôn lại.'
    },

    'gram-interaktiv': {
      badge: 'Grammatik · Interaktive Labore',
      badgeVi: 'Ngữ pháp · Phòng thí nghiệm tương tác',
      title: 'Schwierige Grammatik visuell & interaktiv erleben',
      titleVi: 'Hiểu ngữ pháp khó bằng tương tác trực quan',
      goal: 'Vier Speziallabore machen klassische Stolpersteine (Präfixe, Adjektivendungen, Uhrzeiten, du/dich/dir) mit Bildern, Bewegung und Audio greifbar.',
      goalVi: 'Bốn phòng thí nghiệm giúp bạn nắm chắc 4 điểm ngữ pháp hay nhầm nhất (tiền tố tách, đuôi tính từ, giờ giấc, đại từ nhân xưng) qua hình ảnh và âm thanh.',
      dos: [
        { de: 'Probiere alle Schalter, Schieberegler und Hörbeispiele aus — sprich die Beispielsätze laut nach.', vi: 'Bấm thử các nút tương tác, đồng hồ, đoàn tàu ICE và đọc to theo các câu mẫu có âm thanh.' },
        { de: 'Löse nach dem Ausprobieren unbedingt die integrierten Übungen direkt im Labor.', vi: 'Sau khi xem minh họa, hãy làm ngay phần bài tập thực hành tích hợp bên trong từng mô-đun.' }
      ],
      donts: [
        { de: 'Schau dir die Animationen nicht nur passiv an — erst durch eigenes Auswählen prägt sich die Regel ein.', vi: 'Đừng chỉ xem hoạt ảnh thụ động — tự tay chọn đáp án mới giúp nhớ lâu quy tắc.' }
      ],
      tip: 'Besonders hilfreich: der ICE-Zug für Adjektivdeklination und die interaktive Uhr für „Viertel vor / nach“.',
      tipVi: 'Rất đáng thử: mô hình tàu ICE cho đuôi tính từ và đồng hồ tương tác cho „Viertel vor / nach“.'
    },

    wortschatz: {
      badge: 'Wortschatz · Themen & Übungen',
      badgeVi: 'Từ vựng · Chủ đề & Bài tập',
      title: 'Wortschatz im Kontext statt isolierter Listen',
      titleVi: 'Học từ vựng theo ngữ cảnh thay vì học thuộc danh sách rời',
      goal: '52 alltags- und prüfungsnahe Themen (A1–B2) trainieren jedes Wort mit Artikel, deutscher Erklärung, Audio und echten Anwendungsübungen.',
      goalVi: '52 chủ đề thực tế (A1–B2) giúp bạn học trọn vẹn từng từ kèm mạo từ, giải thích tiếng Đức, phát âm và bài tập ứng dụng.',
      dos: [
        { de: 'Wähle ein Thema deines Niveaus und arbeite alle Trainingsphasen von den Karten bis zum Test durch.', vi: 'Chọn một chủ đề đúng trình độ và đi lần lượt từ thẻ từ đến bài tập điền khuyết và kiểm tra.' },
        { de: 'Lerne Nomen konsequent mit Artikel und Plural (z. B. „die Erfahrung, -en“).', vi: 'Luôn học danh từ kèm mạo từ (der/die/das) và dạng số nhiều.' }
      ],
      donts: [
        { de: 'Decke nicht sofort alle vietnamesischen Übersetzungen auf — versuche zuerst die deutsche Erklärung zu verstehen.', vi: 'Đừng vội mở sẵn toàn bộ nghĩa tiếng Việt — hãy đọc giải thích tiếng Đức để đoán nghĩa trước.' }
      ],
      tip: 'Schwierige Wörter kannst du mit „☆ Merken“ speichern und später unter „Meine Ergebnisse → Gespeichert“ abfragen.',
      tipVi: 'Từ nào khó nhớ hãy bấm „☆ Merken“ để gom vào „Meine Ergebnisse → Gespeichert“ ôn lại sau.'
    },

    'wort-topic': {
      badge: 'Wortschatz · 6 Trainingsphasen',
      badgeVi: 'Từ vựng · 6 bước luyện sâu',
      title: 'Vom ersten Kennenlernen zum aktiven Beherrschen',
      titleVi: 'Từ nhận mặt từ đến sử dụng thành thạo',
      goal: 'Jedes Thema führt dich über Wortkarten, Liste, Lückentext, Zuordnung, Kreuzworträtsel und Schnelltest zum sicheren Abruf.',
      goalVi: 'Mỗi chủ đề đi qua 6 bước: thẻ từ, danh sách, điền khuyết, nối cặp, ô chữ và kiểm tra nhanh để ghi nhớ sâu.',
      dos: [
        { de: 'Höre dir auf jeder Karte das Wort mit 🔊 an und sprich es zweimal laut nach.', vi: 'Bấm 🔊 nghe phát âm trên từng thẻ từ và đọc to theo 2 lần.' },
        { de: 'Nutze „3 · Lückentext“ und „5 · Kreuzwort“, um die Wörter aktiv aus dem Gedächtnis zu schreiben.', vi: 'Làm phần „3 · Lückentext“ và „5 · Kreuzwort“ để tự viết lại từ thay vì chỉ nhìn lướt.' }
      ],
      donts: [
        { de: 'Höre nicht schon nach den Wortkarten auf — erst beim Lückentext zeigt sich, ob das Wort wirklich sitzt.', vi: 'Đừng dừng lại sau khi xem thẻ từ — phải làm bài điền khuyết mới biết từ đã thực sự nhớ hay chưa.' }
      ],
      tip: 'Klicke „Bedeutung einblenden“ nur bei Wörtern, die du aus der deutschen Erklärung noch nicht erschließen kannst.',
      tipVi: 'Chỉ bấm „Bedeutung einblenden“ với những từ bạn chưa đoán ra qua giải thích tiếng Đức.'
    },

    raetsel: {
      badge: 'Wortschatz · Rätsel & Denkspiele',
      badgeVi: 'Từ vựng · Đố vui & Ô chữ',
      title: 'Spielerisch auf Deutsch denken',
      titleVi: 'Rèn tư duy trực tiếp bằng tiếng Đức qua câu đố',
      goal: 'Trainiere Wortfamilien, Zusammensetzungen (Komposita), Logik und Rechtschreibung mit 40 abwechslungsreichen Rätseln.',
      goalVi: 'Luyện từ ghép (Komposita), nhóm từ, tư duy logic và chính tả qua 40 câu đố đa dạng.',
      dos: [
        { de: 'Lies die deutschen Hinweise genau und probiere erst eigene Ideen, bevor du Tipps nutzt.', vi: 'Đọc kỹ gợi ý tiếng Đức và tự suy đoán trước khi mở trợ giúp.' },
        { de: 'Bei Wordle & Verbindungen: Achte auf typische deutsche Buchstabenkombinationen (ch, sch, ei, ie, ä, ö, ü).', vi: 'Ở Wordle & Verbindungen: chú ý các cụm chữ đặc trưng tiếng Đức (ch, sch, ei, ie, ä, ö, ü).' }
      ],
      donts: [
        { de: 'Rate nicht blind alle Buchstaben durch — überlege kurz nach Wortart und Bedeutung.', vi: 'Đừng đoán mò ngẫu nhiên — hãy nghĩ nhanh về loại từ và ngữ nghĩa.' }
      ],
      tip: 'Perfekt für 5 Minuten zwischendurch, um deinen Wortschatz locker wachzuhalten.',
      tipVi: 'Rất hợp để luyện nhanh 5 phút mỗi ngày giúp đầu óc phản xạ tiếng Đức tự nhiên hơn.'
    },

    lesen: {
      badge: 'Lesen · Texte (Split-Pane)',
      badgeVi: 'Đọc hiểu · Bài đọc song song',
      title: 'Effektiv Leseverstehen trainieren',
      titleVi: 'Luyện kỹ năng đọc hiểu hiệu quả',
      goal: 'Links bleibt der Text ruhig im Blick, rechts löst du Verständnisfragen (Multiple Choice, Richtig/Falsch, Reihenfolge).',
      goalVi: 'Bên trái giữ nguyên văn bản để dễ dò, bên phải là câu hỏi đọc hiểu (trắc nghiệm, Đúng/Sai, sắp xếp).',
      dos: [
        { de: 'Überfliege den Text zuerst einmal komplett, um das Hauptthema zu erfassen (globales Lesen).', vi: 'Đọc lướt toàn bài một lượt trước để nắm chủ đề chính (đọc tổng quát).' },
        { de: 'Lies dann eine konkrete Frage rechts und suche gezielt die passende Textstelle links.', vi: 'Sau đó đọc từng câu hỏi bên phải rồi quay sang dò đúng câu chứa thông tin bên trái.' }
      ],
      donts: [
        { de: 'Schlage nicht sofort jedes einzelne unbekannte Wort nach — erschließe vieles aus dem Kontext.', vi: 'Đừng tra từ điển từng chữ một — hãy tập đoán nghĩa dựa trên ngữ cảnh cả câu.' }
      ],
      tip: 'Auf dem Handy wechselst du oben bequem zwischen den Tabs „Lesetext“ und „Aufgaben“.',
      tipVi: 'Trên điện thoại, bạn chuyển nhanh giữa hai tab „Lesetext“ (bài đọc) và „Aufgaben“ (câu hỏi) ở phía trên.'
    },

    'lesen-pruefung': {
      badge: 'Lesen · Prüfungssimulator',
      badgeVi: 'Đọc hiểu · Thi thử tính giờ',
      title: 'Prüfungstraining Lesen (Goethe / telc / ÖSD)',
      titleVi: 'Luyện đề thi đọc hiểu chuẩn Goethe / telc / ÖSD',
      goal: 'Übe echte Prüfungsformate (A2–B2) mit laufendem Timer, damit du in der Prüfung sicher mit der Zeit auskommst.',
      goalVi: 'Luyện đúng cấu trúc đề thi thật (A2–B2) kèm đồng hồ đếm ngược để kiểm soát tốt thời gian làm bài.',
      dos: [
        { de: 'Beantworte zuerst die sicheren Fragen und markiere schwierige Stellen für den zweiten Durchgang.', vi: 'Làm trước các câu chắc chắn, đánh dấu câu phân vân để quay lại kiểm tra lượt hai.' },
        { de: 'Achte bei Richtig/Falsch streng auf Signalwörter wie „immer“, „nie“, „nur“, „kaum“ oder „nicht mehr“.', vi: 'Với câu Đúng/Sai, cực kỳ cảnh giác các từ khóa tuyệt đối như „immer“, „nie“, „nur“, „kaum“.' }
      ],
      donts: [
        { de: 'Entscheide nicht nach eigenem Allgemeinwissen — allein die Aussage im Text zählt.', vi: 'Không chọn theo kiến thức ngoài đời — chỉ căn cứ đúng vào thông tin có trong bài đọc.' }
      ],
      tip: 'Nach der Auswertung siehst du zu jeder Aufgabe die genaue Begründung aus dem Text.',
      tipVi: 'Sau khi bấm chấm điểm, bạn xem được giải thích chi tiết trích từ bài đọc cho từng câu.'
    },

    hoeren: {
      badge: 'Hören · Training',
      badgeVi: 'Nghe hiểu · Luyện nghe theo bước',
      title: 'Hörverstehen Schritt für Schritt aufbauen',
      titleVi: 'Xây dựng kỹ năng nghe hiểu từng bước',
      goal: 'Trainiere dein Ohr mit authentischen D–A–CH Stimmen in drei klaren Phasen: erst Global, dann Detail, erst ganz zum Schluss das Transkript.',
      goalVi: 'Luyện tai nghe với giọng Đức – Áo – Thụy Sĩ qua 3 bước rõ ràng: nghe ý chính → nghe chi tiết → đối chiếu lời thoại.',
      dos: [
        { de: 'Lies vor dem Abspielen kurz die Aufgaben, damit dein Ohr weiß, wonach es sucht.', vi: 'Đọc lướt câu hỏi trước khi bấm phát để tai biết cần bắt thông tin nào.' },
        { de: 'Nutze in Schritt 2 bei Bedarf die Taste −5s oder Tempo 0,9× und achte auf Selbstkorrekturen („nein, doch lieber …“).', vi: 'Ở bước 2 có thể dùng nút tua lùi −5s hoặc tốc độ 0,9×; chú ý các câu tự sửa ý („nein, doch lieber …“).' }
      ],
      donts: [
        { de: 'Öffne das Transkript NICHT schon beim ersten Hören — sonst trainierst du Lesen statt Hören.', vi: 'KHÔNG mở lời thoại ngay lần nghe đầu — mở sớm sẽ biến bài nghe thành bài đọc.' }
      ],
      tip: 'Bleib bei einem verpassten Wort nicht hängen — höre sofort weiter, sonst verpasst du den nächsten Satz.',
      tipVi: 'Nếu lỡ một từ hãy bỏ qua nghe tiếp ngay, đừng khựng lại kẻo mất luôn câu sau.'
    },

    diktat: {
      badge: 'Hören · Diktat (4 Schritte)',
      badgeVi: 'Nghe hiểu · Nghe chép chính tả',
      title: 'Hören, Rechtschreibung & Satzgefühl gleichzeitig schärfen',
      titleVi: 'Rèn cùng lúc nghe tinh, chính tả và cảm giác câu',
      goal: 'Höre zuerst den ganzen Text, löse kurze Verständnisfragen und schreibe dann Satz für Satz mit direkter Wort-für-Wort-Korrektur.',
      goalVi: 'Nghe trọn đoạn trước, trả lời câu hỏi hiểu ý, sau đó nghe từng câu và chép lại kèm chấm lỗi chi tiết từng từ.',
      dos: [
        { de: 'Höre jeden Satz zuerst im Normaltempo („▶ Satz hören“), erst bei Bedarf „🐢 Diktat-Pause ×2“ oder Tempo 0,7×.', vi: 'Nghe câu ở tốc độ chuẩn trước, nếu nhanh mới bật „🐢 Diktat-Pause ×2“ hoặc tốc độ 0,7×.' },
        { de: 'Prüfe vor dem Absenden bewusst Großschreibung von Nomen, Umlaute (ä/ö/ü) und ß.', vi: 'Trước khi chấm, kiểm tra kỹ viết hoa danh từ, dấu umlaut (ä/ö/ü) và chữ ß.' }
      ],
      donts: [
        { de: 'Überspringe keinen Satz sofort — auch teilweise erkannte Wörter helfen dir beim Lernen.', vi: 'Đừng vội bỏ qua câu khó — viết được bao nhiêu từ cứ gõ vào để hệ thống chỉ rõ chỗ còn thiếu.' }
      ],
      tip: 'Lies am Ende deinen korrigierten Satz einmal laut vor, damit sich Klang und Schreibweise verknüpfen.',
      tipVi: 'Sau khi sửa lỗi xong, đọc to lại câu đúng một lần để gắn kết âm thanh với mặt chữ.'
    },

    'hoeren-pruefung': {
      badge: 'Hören · Prüfungssimulator',
      badgeVi: 'Nghe hiểu · Thi thử chuẩn đề',
      title: 'Realistische Hörprüfung (Goethe / telc / ÖSD)',
      titleVi: 'Mô phỏng kỳ thi nghe thật (Goethe / telc / ÖSD)',
      goal: 'Trainiere vollständige Modelltests mit originaler Abspielanzahl (NUR 1× oder 2× hören) wie im echten Prüfungsraum.',
      goalVi: 'Luyện trọn bộ đề thi thử với đúng số lần phát của kỳ thi thật (chỉ 1 lần hoặc 2 lần nghe).',
      dos: [
        { de: 'Lies vor dem Start jedes Teils alle Fragen und unterstreiche im Kopf die Schlüsselwörter.', vi: 'Đọc kỹ toàn bộ câu hỏi của từng Teil trước khi bấm Play và chú ý các từ khóa chính.' },
        { de: 'Vergleiche nach dem Abgeben falsche Aufgaben direkt mit dem aufklappbaren Hörtext.', vi: 'Sau khi nộp bài, mở phần „Hörtext anzeigen“ để đối chiếu chính xác câu bị sai.' }
      ],
      donts: [
        { de: 'Pausiere im Prüfungsmodus nicht nach jedem Satz — gewöhne dich an das echte Tempo.', vi: 'Đừng bấm dừng liên tục từng câu khi thi thử — hãy tập quen với nhịp chạy liền mạch của đề thi.' }
      ],
      tip: 'Fehler aus dem Prüfungssimulator werden automatisch in „Meine Ergebnisse → Gespeichert“ gesammelt.',
      tipVi: 'Các câu làm sai trong đề thi thử sẽ được lưu tự động vào „Meine Ergebnisse → Gespeichert“.'
    },

    schreiben: {
      badge: 'Schreiben · Prüfung & Ideen',
      badgeVi: 'Luyện viết · Đề thi & Dàn ý',
      title: 'Strukturiert schreiben für Goethe, telc & ÖSD (A1–B2)',
      titleVi: 'Viết bài mạch lạc chuẩn kỳ thi Goethe, telc & ÖSD',
      goal: 'Jede Prüfungsaufgabe führt dich von der Aufgabenanalyse über Leitpunkt-Sätze bis zum vollständigen Text mit Musterlösung.',
      goalVi: 'Mỗi đề viết dẫn dắt bạn từ phân tích đề, luyện viết từng ý (Leitpunkt) cho tới hoàn thiện bài và đối chiếu bài mẫu.',
      dos: [
        { de: 'Prüfe zuerst das Register: informell (du / ihr) oder formell (Sie / Ihr / Ihnen großgeschrieben)?', vi: 'Kiểm tra ngôi xưng hô trước khi viết: thân mật (du/ihr) hay trang trọng (Sie/Ihr/Ihnen viết hoa)?' },
        { de: 'Hake jeden einzelnen Leitpunkt der Aufgabe ab — ein fehlender Punkt kostet in der Prüfung viele Punkte.', vi: 'Viết đủ tất cả các Leitpunkte của đề — bỏ sót dù 1 ý sẽ bị trừ điểm rất nặng khi thi.' },
        { de: 'Nutze „🔑 Wort-Hilfe“ und Redemittel, wenn dir die passende Formulierung fehlt.', vi: 'Dùng „🔑 Wort-Hilfe“ và khung Redemittel khi bí cách diễn đạt.' }
      ],
      donts: [
        { de: 'Schreibe die Musterlösung nicht einfach ab — formuliere zuerst deinen eigenen Satz.', vi: 'Đừng chép nguyên bài mẫu — hãy tự viết câu của bạn trước rồi mới so sánh.' }
      ],
      tip: 'Ab B1/B2 heben Konnektoren (obwohl, während, dennoch, sodass, darüber hinaus) deine Punktzahl deutlich an.',
      tipVi: 'Từ B1–B2, sử dụng linh hoạt các từ nối (obwohl, während, dennoch, sodass, darüber hinaus) sẽ tăng điểm rõ rệt.'
    },

    'schreiben-werkstatt': {
      badge: 'Schreiben · Schreibwerkstatt (VN → DE)',
      badgeVi: 'Luyện viết · Dịch câu Việt → Đức',
      title: 'Satzbau & Übersetzen gezielt trainieren',
      titleVi: 'Luyện cấu trúc câu & dịch chuẩn Việt → Đức',
      goal: 'Übe 200 alltagsnahe Sätze (A1–B1) mit sofortiger Wort-für-Wort-Prüfung für Verbposition, Nebensätze und Te·Mo·Lo.',
      goalVi: 'Thực hành 200 câu sát đời sống (A1–B1) với hệ thống chấm chi tiết từng từ cho vị trí động từ, mệnh đề phụ và quy tắc Te·Mo·Lo.',
      dos: [
        { de: 'Lies oben die kurze Grammatikregel der Übung und wende sie direkt auf alle 5 Sätze an.', vi: 'Đọc nhanh quy tắc ngữ pháp ở đầu bài rồi áp dụng ngay vào cả 5 câu bên dưới.' },
        { de: 'Achte genau auf Umlaute (ä/ö/ü) — z. B. bedeuten „möchte“ und „mochte“ oder „würde“ und „wurde“ etwas völlig anderes.', vi: 'Chú ý viết đúng dấu umlaut (ä/ö/ü) — vì „möchte“ và „mochte“ hay „würde“ và „wurde“ khác hẳn nghĩa.' }
      ],
      donts: [
        { de: 'Übersetze nicht Wort für Wort aus dem Vietnamesischen — denke an die deutsche Verbklammer und Position 2.', vi: 'Đừng dịch từng chữ theo trật tự tiếng Việt — luôn đặt động từ chia ở vị trí số 2 (hoặc cuối mệnh đề phụ).' }
      ],
      tip: 'Wenn dein Satz grammatisch korrekt, aber anders formuliert ist, kannst du ihn mit „Meine Variante ist richtig“ werten.',
      tipVi: 'Nếu câu bạn viết đúng ngữ pháp nhưng diễn đạt khác đáp án mẫu, bạn có thể bấm „Meine Variante ist richtig“.'
    },

    phonetik: {
      badge: 'Sprechen · Phonetik',
      badgeVi: 'Luyện nói · Phát âm chuẩn',
      title: 'Deutsche Laute sauber hören & aussprechen',
      titleVi: 'Nghe phân biệt và phát âm chuẩn các âm tiếng Đức',
      goal: 'Trainiere typische Problem-Laute (ich/ach, sch, ü/ö, r, lange & kurze Vokale) mit klaren Hörvergleichen und Übungen.',
      goalVi: 'Luyện các âm người Việt dễ nhầm nhất (ch/sch, ü/u, ö/o, r, nguyên âm dài/ngắn) qua cặp âm so sánh và bài tập nghe.',
      dos: [
        { de: 'Höre Minimalpaare (z. B. „schon / schön“, „Mutter / Mütter“) mehrfach und sprich sie übertrieben deutlich nach.', vi: 'Nghe kỹ các cặp âm tối thiểu (như „schon / schön“) nhiều lần rồi phát âm lại thật rõ khẩu hình.' },
        { de: 'Achte bei „ü“ und „ö“ auf stark gerundete Lippen — wie beim Pfeifen.', vi: 'Khi đọc „ü“ và „ö“, chú ý tròn môi rõ ràng (giống khẩu hình huýt sáo).' }
      ],
      donts: [
        { de: 'Lies Phonetik-Übungen nicht nur leise im Kopf — Muskeln im Mund brauchen echtes Lautsprechen.', vi: 'Đừng đọc thầm trong đầu — cơ miệng cần luyện phát âm ra tiếng mới tạo được phản xạ.' }
      ],
      tip: 'Ein paar Minuten Phonetik vor dem Shadowing machen deine Aussprache sofort klarer.',
      tipVi: 'Luyện phát âm vài phút trước khi tập Shadowing sẽ giúp giọng đọc rõ ràng hơn hẳn.'
    },

    sprechen: {
      badge: 'Sprechen · Phonetik, Shadowing & Stimme',
      badgeVi: 'Luyện nói · Phát âm, Shadowing & Ghi âm',
      title: 'Aktiv sprechen statt nur passiv verstehen',
      titleVi: 'Chủ động luyện nói thay vì chỉ hiểu thụ động',
      goal: 'Kombiniere Phonetik (saubere Laute), Shadowing (natürlicher Rhythmus) und Meine Stimme (freies Aufnehmen).',
      goalVi: 'Kết hợp đủ 3 bước: Phonetik (chuẩn âm) → Shadowing (chuẩn nhịp & ngữ điệu) → Meine Stimme (tự nói và ghi âm).',
      dos: [
        { de: 'Sprich immer laut in ganzen Sätzen und achte auf die Satzmelodie am Ende (Frage steigt, Aussage fällt).', vi: 'Luôn đọc to thành câu hoàn chỉnh, chú ý ngữ điệu cuối câu (câu hỏi lên giọng, câu kể xuống giọng).' },
        { de: 'Nutze „Meine Stimme“, um dich selbst zu hören — eigene kleine Fehler fallen beim Abhören sofort auf.', vi: 'Dùng mục „Meine Stimme“ để tự thu âm và nghe lại — bạn sẽ tự nhận ra lỗi phát âm rất nhanh.' }
      ],
      donts: [
        { de: 'Warte nicht auf perfekte Grammatik, bevor du sprichst — flüssiges Üben kommt vor Perfektion.', vi: 'Đừng đợi giỏi hết ngữ pháp mới dám nói — cứ nói thành tiếng trước rồi chỉnh dần.' }
      ],
      tip: 'Schon 5 Minuten lautes Nachsprechen pro Tag verbessern dein Sprechgefühl spürbar.',
      tipVi: 'Chỉ cần 5 phút đọc to mỗi ngày, độ tự tin và trôi chảy khi nói tiếng Đức sẽ tăng rõ rệt.'
    },

    shadowing: {
      badge: 'Sprechen · Shadowing-Studio',
      badgeVi: 'Luyện nói · Shadowing (Nói đuổi)',
      title: 'Flüssigkeit & Intonation durch Nachsprechen trainieren',
      titleVi: 'Luyện độ trôi chảy & ngữ điệu tự nhiên',
      goal: 'Sprich authentische Dialoge und Monologe direkt mit der Vorlage mit (Echo, Synchron oder Rollenwechsel).',
      goalVi: 'Nói đuổi theo các đoạn hội thoại và độc thoại chuẩn Đức ở 3 chế độ: Echo (nhại lại), Synchron (nói song song) hoặc đổi vai.',
      dos: [
        { de: 'Starte im Modus „Echo“ oder mit Tempo 0,85×, wenn ein Satz neu ist.', vi: 'Bắt đầu ở chế độ „Echo“ hoặc tốc độ 0,85× khi mới làm quen với bài.' },
        { de: 'Steigere danach auf „Synchron“ bei 1,0× und imitiere genau Pausen, Betonung und Tempo.', vi: 'Sau đó nâng lên „Synchron“ tốc độ 1,0×, bắt chước sát chỗ ngắt nghỉ và trọng âm câu.' }
      ],
      donts: [
        { de: 'Flüstere nicht — sprich in normaler Gesprächslautstärke.', vi: 'Đừng nói lí nhí — hãy nói với âm lượng bình thường như khi trò chuyện thật.' }
      ],
      tip: 'Im Rollen-Modus übernimmst du einen Sprecher selbst — ideal zur Vorbereitung auf mündliche Prüfungen.',
      tipVi: 'Chế độ đổi vai (Rollen) giúp bạn tự đóng một nhân vật trong hội thoại — cực tốt để luyện thi nói.'
    },

    'sprechen-aufnehmen': {
      badge: 'Sprechen · Meine Stimme',
      badgeVi: 'Luyện nói · Tự ghi âm',
      title: 'Freies Sprechen aufnehmen & selbst prüfen',
      titleVi: 'Tự ghi âm bài nói và nghe lại đánh giá',
      goal: 'Wähle ein Alltagsthema, sprich frei ins Mikrofon und vergleiche deine Aufnahme mit den Leitfragen und Redemitteln.',
      goalVi: 'Chọn một chủ đề quen thuộc, nói tự do vào micro rồi nghe lại để đối chiếu với các ý gợi ý và mẫu câu.',
      dos: [
        { de: 'Strukturiere deine Antwort kurz (Einleitung → 2 Punkte → kurzes Fazit) und nutze Redemittel.', vi: 'Chia bài nói ngắn gọn 3 phần (Mở đầu → 2 ý chính → Kết ngắn) và dùng các mẫu câu nối ý.' },
        { de: 'Nimm dasselbe Thema ein zweites Mal auf — der zweite Versuch klingt fast immer deutlich flüssiger.', vi: 'Ghi âm lại cùng chủ đề thêm một lần thứ hai — lần 2 hầu như luôn trôi chảy hơn hẳn.' }
      ],
      donts: [
        { de: 'Schreibe keinen kompletten Aufsatz zum Ablesen — Stichpunkte reichen für natürliches Sprechen.', vi: 'Đừng viết thành bài văn dài rồi đọc thuộc — chỉ gạch vài từ khóa để nói tự nhiên.' }
      ],
      tip: 'Deine Aufnahme bleibt privat im Browser und wird nirgendwo hochgeladen.',
      tipVi: 'Bản ghi âm chỉ lưu cục bộ trên trình duyệt của bạn, không tải lên máy chủ nên hoàn toàn riêng tư.'
    },

    spiele: {
      badge: 'Spiele · Lernspiele',
      badgeVi: 'Trò chơi · Học mà chơi',
      title: 'Wortschatz & Reaktion spielerisch festigen',
      titleVi: 'Củng cố từ vựng & phản xạ qua trò chơi',
      goal: 'Vier interaktive Lernspiele (inkl. Wort-Paar mit Online-Duell) machen das Wiederholen kurzweilig.',
      goalVi: 'Bốn trò chơi tương tác (trong đó có Wort-Paar đấu online cùng bạn học) giúp ôn từ vựng hào hứng hơn.',
      dos: [
        { de: 'Nutze Spiele idealerweise am Ende einer Lernsitzung als lockere Wiederholung.', vi: 'Chơi vào cuối buổi học như một cách ôn nhanh và thư giãn.' },
        { de: 'Bei Wort-Paar kannst du über einen Raumcode live gegen Mitschülerinnen und Mitschüler antreten.', vi: 'Ở trò Wort-Paar, bạn có thể tạo mã phòng để đấu trực tiếp online cùng bạn học.' }
      ],
      donts: [
        { de: 'Ersetze nicht das komplette Grammatik- oder Hörtraining durch Spiele allein.', vi: 'Đừng chỉ chơi game mà bỏ qua phần luyện ngữ pháp, nghe và viết chính.' }
      ],
      tip: 'Sprich gefundene Wortpaare kurz laut mit Artikel aus — doppelter Lerneffekt!',
      tipVi: 'Mỗi khi ghép đúng một cặp từ, đọc nhẩm kèm mạo từ để nhân đôi hiệu quả ghi nhớ!'
    },

    sonstiges: {
      badge: 'Sonstiges · Extras & Ausdruck',
      badgeVi: 'Mục mở rộng · Diễn đạt nâng cao',
      title: 'Redewendungen, Synonyme & Diskussions-Redemittel',
      titleVi: 'Thành ngữ, từ đồng nghĩa & mẫu câu thảo luận',
      goal: 'Hebe dein Deutsch auf B1–B2-Niveau mit echten Idiomen, der Wortschatz-Leiter und dem Vergleich Umgangssprache vs. Gehoben.',
      goalVi: 'Nâng tầm diễn đạt tiếng Đức B1–B2 qua thành ngữ đời sống, thang từ đồng nghĩa và so sánh văn nói – văn viết trang trọng.',
      dos: [
        { de: 'Pick dir pro Sitzung nur 3–5 Ausdrücke heraus und bilde je einen eigenen Satz dazu.', vi: 'Mỗi buổi chỉ chọn 3–5 cụm hay nhất và tự đặt một câu ví dụ cho mỗi cụm.' },
        { de: 'Nutze die Redemittel-Sammlung gezielt vor mündlichen B2-Prüfungen oder Forumsbeiträgen.', vi: 'Dùng bộ Redemittel ngay trước khi luyện viết bài luận hoặc luyện thi nói B2.' }
      ],
      donts: [
        { de: 'Versuche nicht, alle Redewendungen auf einmal auswendig zu lernen — arbeite Thema für Thema mit den Lernkarten.', vi: 'Đừng cố học thuộc hết thành ngữ trong một ngày — hãy ôn theo từng chủ đề bằng chế độ Flashcard.' }
      ],
      tip: 'Die Wortschatz-Leiter zeigt dir, wie du einfache A2-Wörter (z. B. „gut“, „machen“) elegant auf B2-Niveau hebst.',
      tipVi: 'Wortschatz-Leiter chỉ cách nâng cấp từ đơn giản A2 (như „gut“, „machen“) lên cách diễn đạt đắt giá ở B2.'
    },

    results: {
      badge: 'Meine Ergebnisse · Verlauf',
      badgeVi: 'Kết quả học tập · Lịch sử',
      title: 'Deinen Lernfortschritt klar im Blick',
      titleVi: 'Theo dõi rõ ràng tiến độ học của bạn',
      goal: 'Sieh auf einen Blick, in welchen Bereichen du stark bist, wo noch Lücken liegen und welche Übungen du zuletzt abgeschlossen hast.',
      goalVi: 'Xem tổng quan bạn đang mạnh ở kỹ năng nào, yếu ở đâu và lịch sử các bài vừa hoàn thành.',
      dos: [
        { de: 'Tippe auf eine Bereichskarte, um den Verlauf gezielt nach Grammatik, Hören, Lesen usw. zu filtern.', vi: 'Chạm vào từng thẻ kỹ năng để lọc nhanh lịch sử theo Ngữ pháp, Nghe, Đọc...' },
        { de: 'Wechsle oben zum Tab „Gespeichert“, um alle gemerkten Wörter und Fehler gezielt zu wiederholen.', vi: 'Chuyển sang tab „Gespeichert“ ở góc trên để ôn lại toàn bộ từ đã đánh dấu và câu làm sai.' }
      ],
      donts: [
        { de: 'Ignoriere Bereiche mit niedriger Trefferquote nicht — gerade dort bringt Wiederholen am meisten.', vi: 'Đừng bỏ qua những mảng có tỷ lệ đúng thấp — ôn lại đúng chỗ đó sẽ giúp lên trình nhanh nhất.' }
      ],
      tip: 'Mit Google-Anmeldung bleibt dein kompletter Verlauf auch beim Gerätewechsel erhalten.',
      tipVi: 'Đăng nhập Google để giữ trọn vẹn lịch sử học tập kể cả khi bạn đổi điện thoại hoặc máy tính.'
    },

    merkbox: {
      badge: 'Meine Ergebnisse · Gespeichert',
      badgeVi: 'Kết quả học tập · Đã lưu để xem lại',
      title: 'Fehler & gemerkte Wörter gezielt wiederholen',
      titleVi: 'Ôn tập có trọng tâm các câu sai & từ đã lưu',
      goal: 'Alle Wörter mit „☆ Merken“ und alle Fehler aus Schnelltests & Prüfungen landen automatisch hier zum späteren Wiederholen.',
      goalVi: 'Toàn bộ từ bạn đánh dấu ☆ và các câu từng làm sai đều tự động gom về đây để bạn xem lại sau.',
      dos: [
        { de: 'Filtere nach „Fehler“ oder „Gemerkt“ und wechsle zwischen „Übersicht“ (schnell durchsehen) und „Lernkarten“ (aktiv testen).', vi: 'Lọc theo „Fehler“ (câu sai) hoặc „Gemerkt“ (từ đã lưu), và chuyển giữa „Übersicht“ (xem nhanh) với „Lernkarten“ (thẻ ôn tập).' },
        { de: 'Markiere eine Karte erst dann als „✓ Erledigt“, wenn du sie beim ersten Versuch sicher gewusst hast.', vi: 'Chỉ bấm „✓ Erledigt“ xóa thẻ khi bạn đã nhớ chắc chắn ngay từ lần thử đầu tiên.' }
      ],
      donts: [
        { de: 'Lass nicht zu viele offene Einträge ansammeln — 5 Karten am Tag halten deine Liste sauber.', vi: 'Đừng để dồn quá nhiều mục chưa ôn — chỉ cần xử lý 5 thẻ mỗi ngày là danh sách luôn gọn nhẹ.' }
      ],
      tip: 'Nutze das 🔊-Symbol in der Übersicht, um schwierige Wörter beim Wiederholen direkt noch einmal zu hören.',
      tipVi: 'Bấm nút loa 🔊 trong danh sách để nghe lại phát âm của những từ khó nhớ khi ôn tập.'
    }
  };

  function resolveGuideKey(view) {
    const v = String(view || 'hub');
    if (GUIDES[v]) return v;
    if (v === 'gram-praefixe' || v === 'gram-lab') return 'gram-interaktiv';
    if (v.startsWith('gram')) return 'grammatik';
    if (v === 'wort-topic') return 'wort-topic';
    if (v.startsWith('wort')) return 'wortschatz';
    if (v === 'schreiben-werkstatt') return 'schreiben-werkstatt';
    if (v.startsWith('schr')) return 'schreiben';
    if (v === 'hoer-exam' || v === 'hoer-exam-a2b1') return 'hoeren-pruefung';
    if (v === 'diktat-lesson') return 'diktat';
    if (v.startsWith('hoer')) return 'hoeren';
    if (v.startsWith('les')) return 'lesen';
    if (v.startsWith('phon')) return 'phonetik';
    if (v.startsWith('shadow')) return 'shadowing';
    if (v.startsWith('sprech')) return 'sprechen';
    if (v.startsWith('spiele')) return 'spiele';
    if (v.startsWith('raetsel')) return 'raetsel';
    return 'hub';
  }

  function getGuide(keyOrView) {
    const k = resolveGuideKey(keyOrView);
    return GUIDES[k] || GUIDES.hub;
  }

  function close() {
    const modal = document.getElementById('tutorialModal');
    if (modal) modal.hidden = true;
  }

  function open(view) {
    if (window.DLAssistant && window.DLAssistant.open) {
      window.DLAssistant.open('tip');
    }
  }

  return { open, close, resolveGuideKey, getGuide, getGuideByKey: k => GUIDES[k] || getGuide(k) };
})();
