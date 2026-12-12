/* ==========================================================================
   Deutsch-Lernen Studio v2 — Neue Denk-Rätsel (A1–C1)
   1. 4×4 Wort-Verbindung (12 handgefertigte Connections-Boards A1–C1)
   2. Komposita-Labor (36 zusammengesetzte Nomen + Artikel-Logik A1–C1)
   3. Kuckucksei-Logik (30 knifflige „Was passt nicht?“-Rätsel A1–C1)
   (4. Wort-Knacker / Deutsches Wordle nutzt direkt alle 3.746 DL_WORTSCHATZ-Wörter)
   ========================================================================== */
window.DL_RAETSEL_DENK = {
  verbindungen: [
    /* ── A1–A2 (4 Boards) ──────────────────────────────────────────────── */
    {
      id: 'conn-a1-alltag',
      level: 'A1–A2',
      title: 'Alltag, Essen & Artikel-Spürsinn',
      groups: [
        { name: 'Im Frühstückskorb', tier: 1, words: ['Joghurt', 'Butter', 'Marmelade', 'Käse'], note: 'Klassische Lebensmittel auf dem deutschen Frühstückstisch.' },
        { name: 'Verkehrsmittel', tier: 2, words: ['Straßenbahn', 'U-Bahn', 'Fahrrad', 'Fähre'], note: 'Öffentliche und private Verkehrsmittel.' },
        { name: 'Unregelmäßige Verben (e → i)', tier: 3, words: ['sprechen', 'helfen', 'essen', 'nehmen'], note: 'Vokalwechsel im Präsens (du sprichst, hilfst, isst, nimmst).' },
        { name: 'Wörter mit Artikel „das“ (auf -chen)', tier: 4, words: ['Mädchen', 'Häuschen', 'Tischchen', 'Kätzchen'], note: 'Alle Verkleinerungen auf „-chen“ sind im Deutschen immer Neutrum (das).' }
      ]
    },
    {
      id: 'conn-a1-stadt',
      level: 'A1–A2',
      title: 'Unterwegs in der Stadt',
      groups: [
        { name: 'Orte zum Einkaufen', tier: 1, words: ['Bäckerei', 'Apotheke', 'Buchhandlung', 'Metzgerei'], note: 'Typische Fachgeschäfte in der Stadt.' },
        { name: 'Möbel im Wohnzimmer', tier: 2, words: ['Sofa', 'Sessel', 'Regal', 'Teppich'], note: 'Einrichtung im Wohnbereich.' },
        { name: 'Wetter-Wörter', tier: 3, words: ['Gewitter', 'Nebel', 'Hagel', 'Sonnenschein'], note: 'Wettererscheinungen in den Jahreszeiten.' },
        { name: 'Trennbare Verben mit „auf-“', tier: 4, words: ['aufstehen', 'aufmachen', 'aufräumen', 'aufwachen'], note: 'Im Hauptsatz wandert die Vorsilbe „auf“ ans Satzende.' }
      ]
    },
    {
      id: 'conn-a2-gesundheit',
      level: 'A1–A2',
      title: 'Körper, Arzt & Zeit',
      groups: [
        { name: 'Beim Arzt & in der Apotheke', tier: 1, words: ['Rezept', 'Salbe', 'Hustensaft', 'Verband'], note: 'Typische Wörter rund um Behandlung und Medikamente.' },
        { name: 'Körperteile am Kopf', tier: 2, words: ['Stirn', 'Kinn', 'Wange', 'Ohr'], note: 'Alle vier gehören direkt zum Gesicht bzw. Kopf.' },
        { name: 'Zeitangaben ohne Artikel', tier: 3, words: ['vorgestern', 'übermorgen', 'neulich', 'demnächst'], note: 'Zeitadverbien für Vergangenheit und Zukunft.' },
        { name: 'Modalverben', tier: 4, words: ['dürfen', 'müssen', 'sollen', 'wollen'], note: 'Stehen auf Position 2, der Infinitiv steht am Satzende.' }
      ]
    },
    {
      id: 'conn-a2-reisen',
      level: 'A1–A2',
      title: 'Reisen, Post & Beruf',
      groups: [
        { name: 'Am Bahnhof', tier: 1, words: ['Gleis', 'Verspätung', 'Anschluss', 'Fahrkarte'], note: 'Zentrale Begriffe beim Zugfahren.' },
        { name: 'Rund um Briefe & Pakete', tier: 2, words: ['Briefmarke', 'Absender', 'Empfänger', 'Umschlag'], note: 'Alles, was man beim Verschicken von Post braucht.' },
        { name: 'Wörter für „klein, schwach, gering“', tier: 3, words: ['winzig', 'schwach', 'schmal', 'niedrig'], note: 'Adjektive für geringe Größe, Kraft, Breite oder Höhe.' },
        { name: 'Wechselpräpositionen', tier: 4, words: ['zwischen', 'hinter', 'neben', 'unter'], note: 'Antworten auf „Wo?“ mit Dativ und auf „Wohin?“ mit Akkusativ.' }
      ]
    },

    /* ── B1 (4 Boards) ─────────────────────────────────────────────────── */
    {
      id: 'conn-b1-beruf',
      level: 'B1',
      title: 'Beruf, Verben & Wortbildung',
      groups: [
        { name: 'Rund um die Bewerbung', tier: 1, words: ['Lebenslauf', 'Anschreiben', 'Zeugnis', 'Vorstellungsgespräch'], note: 'Die vier wichtigsten Stationen einer Bewerbung.' },
        { name: 'Wörter mit Endung „-ung“ (immer die)', tier: 2, words: ['Erfahrung', 'Entscheidung', 'Wohnung', 'Fortbildung'], note: 'Nomen auf „-ung“ sind ausnahmslos feminin (die).' },
        { name: 'Reine Dativverben', tier: 3, words: ['danken', 'gehören', 'gefallen', 'vertrauen'], note: 'Diese Verben verlangen im Deutschen immer den Dativ.' },
        { name: 'Untrennbare Vorsilben (kein „ge-“ im Partizip II)', tier: 4, words: ['verstehen', 'bezahlen', 'entscheiden', 'erklären'], note: 'Verben mit ver-, be-, ent-, er- bilden das Partizip II ohne „ge-“.' }
      ]
    },
    {
      id: 'conn-b1-umwelt',
      level: 'B1',
      title: 'Umwelt, Medien & Konnektoren',
      groups: [
        { name: 'Erneuerbare Energien', tier: 1, words: ['Windkraft', 'Solarenergie', 'Wasserkraft', 'Biogas'], note: 'Klimafreundliche Energiequellen.' },
        { name: 'Im Internet & in den Medien', tier: 2, words: ['Suchmaschine', 'Passwort', 'Datenschutz', 'Nachricht'], note: 'Digitale Grundbegriffe auf B1-Niveau.' },
        { name: 'Nebensatz-Konnektoren (Verb am Ende)', tier: 3, words: ['obwohl', 'während', 'sobald', 'damit'], note: 'Leiten Nebensätze ein: Das konjugierte Verb wandert ans Ende.' },
        { name: 'Komposita mit „Haus-“', tier: 4, words: ['Haustür', 'Hausmeister', 'Haushalt', 'Hausaufgabe'], note: 'Alle vier beginnen mit dem Bestimmungswort „Haus-“.' }
      ]
    },
    {
      id: 'conn-b1-kultur',
      level: 'B1',
      title: 'D–A–CH & Gefühle',
      groups: [
        { name: 'Typisch Österreich (ÖSD B1!)', tier: 1, words: ['Jänner', 'Erdapfel', 'Paradeiser', 'Sackerl'], note: 'Januar, Kartoffel, Tomate, Tüte — typischer österreichischer Wortschatz.' },
        { name: 'Positive Charaktereigenschaften', tier: 2, words: ['zuverlässig', 'hilfsbereit', 'geduldig', 'aufmerksam'], note: 'Häufige B1-Adjektive zur Personenbeschreibung.' },
        { name: 'Verben mit Präposition „auf + Akk.“', tier: 3, words: ['warten', 'achten', 'sich freuen', 'hoffen'], note: 'Feste Verb-Präposition-Verbindungen mit „auf + Akkusativ“.' },
        { name: 'Nomen auf „-heit / -keit“ (immer die)', tier: 4, words: ['Freiheit', 'Gesundheit', 'Höflichkeit', 'Möglichkeit'], note: 'Abstrakte Nomen aus Adjektiven — immer feminin (die).' }
      ]
    },
    {
      id: 'conn-b1-konflikt',
      level: 'B1',
      title: 'Wohnen, Recht & Alltag',
      groups: [
        { name: 'Rund um den Mietvertrag', tier: 1, words: ['Kaution', 'Nebenkosten', 'Kündigungsfrist', 'Vermieter'], note: 'Zentrale Begriffe beim Mieten einer Wohnung.' },
        { name: 'Wörter für „Streit & Lösung“', tier: 2, words: ['Kompromiss', 'Einigung', 'Missverständnis', 'Vorwurf'], note: 'Vokabular für Konfliktgespräche und Diskussionen.' },
        { name: 'Adjektive mit Präfix „un-“ (Gegenteil)', tier: 3, words: ['ungeduldig', 'unpünktlich', 'unzufrieden', 'unmöglich'], note: 'Das Präfix „un-“ kehrt die Bedeutung ins Gegenteil um.' },
        { name: 'Genitiv-Präpositionen', tier: 4, words: ['trotz', 'während', 'wegen', 'statt'], note: 'Verlangen in der Standardsprache den Genitiv (wegen des Regens).' }
      ]
    },

    /* ── B2–C1 (4 Boards) ──────────────────────────────────────────────── */
    {
      id: 'conn-b2-argument',
      level: 'B2–C1',
      title: 'Prüfungssprache & Stil-Nuancen',
      groups: [
        { name: 'Zweiteilige Konnektoren (Paare)', tier: 1, words: ['einerseits', 'sowohl', 'weder', 'zwar'], note: 'Verlangen jeweils einen zweiten Teil (andererseits, als auch, noch, aber).' },
        { name: 'Gehobene Synonyme für „wichtig“', tier: 2, words: ['entscheidend', 'wesentlich', 'maßgeblich', 'zentral'], note: 'Ideal für B2/C1-Erörterungen statt immer nur „wichtig“.' },
        { name: 'Nomen-Verb-Verbindungen mit „stellen“', tier: 3, words: ['Antrag', 'Frage', 'Bedingung', 'Verfügung'], note: 'Einen Antrag / eine Frage / eine Bedingung stellen; zur Verfügung stellen.' },
        { name: 'Falsche Freunde (Englisch ≠ Deutsch)', tier: 4, words: ['bekommen', 'aktuell', 'sensibel', 'Gymnasium'], note: 'Bedeuten NICHT become, actual, sensible, gym!' }
      ]
    },
    {
      id: 'conn-b2-forschung',
      level: 'B2–C1',
      title: 'Wissenschaft, Wirtschaft & Kritik',
      groups: [
        { name: 'Wissenschaftliche Methoden', tier: 1, words: ['Hypothese', 'Erhebung', 'Auswertung', 'Nachweis'], note: 'Kernbegriffe aus Studium und Forschung.' },
        { name: 'Konjunktiv-I-Formen (Indirekte Rede)', tier: 2, words: ['sei', 'habe', 'könne', 'werde'], note: 'Typisch für Nachrichten und Zitate in der Presse.' },
        { name: 'Wörter mit „Kopf“', tier: 3, words: ['Kopfsache', 'Dickkopf', 'Hitzkopf', 'Kopfzerbrechen'], note: 'Zusammengesetzte Nomen rund um Denken, Charakter und Sorgen.' },
        { name: 'Verben der Meinungsäußerung (Skepsis)', tier: 4, words: ['bezweifeln', 'hinterfragen', 'misstrauen', 'anzweifeln'], note: 'Präzise B2/C1-Verben für kritische Distanz und Zweifel.' }
      ]
    },
    {
      id: 'conn-c1-nuancen',
      level: 'B2–C1',
      title: 'C1-Präzision & Modalpartikeln',
      groups: [
        { name: 'Modalpartikeln (Tönung im Gespräch)', tier: 1, words: ['doch', 'halt', 'eben', 'wohl'], note: 'Verändern die emotionale Färbung einer Aussage, ohne den Sachinhalt zu ändern.' },
        { name: 'Funktionsverbgefüge mit „treffen“', tier: 2, words: ['Entscheidung', 'Maßnahme', 'Vereinbarung', 'Vorbereitungen'], note: 'Eine Entscheidung / Maßnahme / Vereinbarung sowie Vorbereitungen treffen.' },
        { name: 'Verben für „steigern / erhöhen“', tier: 3, words: ['ankurbeln', 'ausweiten', 'intensivieren', 'forcieren'], note: 'Gehobener Wortschatz für Wirtschaft & Politik.' },
        { name: 'Adjektive auf „-bar“ (= kann man …)', tier: 4, words: ['nachvollziehbar', 'umsetzbar', 'vermeidbar', 'erkennbar'], note: 'Entsprechen einem Passiv mit „können“ (kann vermieden werden = vermeidbar).' }
      ]
    },
    {
      id: 'conn-c1-gesellschaft',
      level: 'B2–C1',
      title: 'Gesellschaft, Recht & Logik',
      groups: [
        { name: 'Demokratie & Rechtsstaat', tier: 1, words: ['Verfassung', 'Gewaltenteilung', 'Wahlrecht', 'Meinungsfreiheit'], note: 'Zentrale Begriffe der politischen Bildung.' },
        { name: 'Kausale Präpositionen (+ Genitiv/Dativ)', tier: 2, words: ['aufgrund', 'infolge', 'angesichts', 'dank'], note: 'Drücken Ursache, Grund oder Anlass auf gehobenem Niveau aus.' },
        { name: 'Nomen-Verb-Verbindungen mit „nehmen“', tier: 3, words: ['Einfluss', 'Rücksicht', 'Stellung', 'Abschied'], note: 'Einfluss / Rücksicht / Stellung / Abschied nehmen.' },
        { name: 'Nomen auf „-ismus“ (immer der)', tier: 4, words: ['Optimismus', 'Tourismus', 'Journalismus', 'Realismus'], note: 'Fremdwörter auf „-ismus“ sind im Deutschen immer maskulin (der).' }
      ]
    }
  ],

  komposita: [
    /* ── A1–A2 (12) ────────────────────────────────────────────────────── */
    { level: 'A1–A2', clue: 'Ein Buch, in dem man unbekannte Wörter nachschlägt.', p1: 'Wörter', p2: 'Buch', art: 'das', word: 'Wörterbuch', rule: 'das Buch → das Wörterbuch' },
    { level: 'A1–A2', clue: 'Ein großes Gebäude, in dem kranke Menschen behandelt werden.', p1: 'Kranken', p2: 'Haus', art: 'das', word: 'Krankenhaus', rule: 'das Haus → das Krankenhaus' },
    { level: 'A1–A2', clue: 'Ein Schlüssel speziell für die eigene Wohnung.', p1: 'Wohnungs', p2: 'Schlüssel', art: 'der', word: 'Wohnungsschlüssel', rule: 'Fugen-s + der Schlüssel → der Wohnungsschlüssel' },
    { level: 'A1–A2', clue: 'Eine kleine Marke, die man auf einen Brief klebt.', p1: 'Brief', p2: 'Marke', art: 'die', word: 'Briefmarke', rule: 'die Marke → die Briefmarke' },
    { level: 'A1–A2', clue: 'Der Tisch, an dem man im Büro oder zu Hause arbeitet.', p1: 'Schreib', p2: 'Tisch', art: 'der', word: 'Schreibtisch', rule: 'der Tisch → der Schreibtisch' },
    { level: 'A1–A2', clue: 'Die Karte, die man für Bus oder Zug kaufen muss.', p1: 'Fahr', p2: 'Karte', art: 'die', word: 'Fahrkarte', rule: 'die Karte → die Fahrkarte' },
    { level: 'A1–A2', clue: 'Ein großer Raum in der Schule, in dem der Unterricht stattfindet.', p1: 'Klassen', p2: 'Zimmer', art: 'das', word: 'Klassenzimmer', rule: 'das Zimmer → das Klassenzimmer' },
    { level: 'A1–A2', clue: 'Ein Geschäft, in dem man Bücher kaufen kann.', p1: 'Buch', p2: 'Handlung', art: 'die', word: 'Buchhandlung', rule: 'die Handlung → die Buchhandlung' },
    { level: 'A1–A2', clue: 'Ein Plan mit allen Abfahrtszeiten von Bussen und Zügen.', p1: 'Fahr', p2: 'Plan', art: 'der', word: 'Fahrplan', rule: 'der Plan → der Fahrplan' },
    { level: 'A1–A2', clue: 'Das Zimmer, in dem man schläft.', p1: 'Schlaf', p2: 'Zimmer', art: 'das', word: 'Schlafzimmer', rule: 'das Zimmer → das Schlafzimmer' },
    { level: 'A1–A2', clue: 'Eine Tasche, die man beim Einkaufen mitnimmt.', p1: 'Einkaufs', p2: 'Tasche', art: 'die', word: 'Einkaufstasche', rule: 'Fugen-s + die Tasche → die Einkaufstasche' },
    { level: 'A1–A2', clue: 'Ein Platz, an dem Flugzeuge starten und landen.', p1: 'Flug', p2: 'Hafen', art: 'der', word: 'Flughafen', rule: 'der Hafen → der Flughafen' },

    /* ── B1 (12) ───────────────────────────────────────────────────────── */
    { level: 'B1', clue: 'Der feste Ort, an dem jemand beruflich tätig ist.', p1: 'Arbeits', p2: 'Platz', art: 'der', word: 'Arbeitsplatz', rule: 'Fugen-s + der Platz → der Arbeitsplatz' },
    { level: 'B1', clue: 'Alle Maßnahmen, um Natur, Luft und Wasser zu bewahren.', p1: 'Umwelt', p2: 'Schutz', art: 'der', word: 'Umweltschutz', rule: 'der Schutz → der Umweltschutz' },
    { level: 'B1', clue: 'Das erste Kennenlerngespräch nach einer Bewerbung.', p1: 'Vorstellungs', p2: 'Gespräch', art: 'das', word: 'Vorstellungsgespräch', rule: 'Fugen-s nach -ung + das Gespräch → das Vorstellungsgespräch' },
    { level: 'B1', clue: 'Die monatlichen Kosten für Heizung, Wasser und Müll zur Miete.', p1: 'Neben', p2: 'Kosten', art: 'die', word: 'Nebenkosten', rule: 'Plural: die Kosten → die Nebenkosten' },
    { level: 'B1', clue: 'Das starke Gefühl, weit weg reisen zu wollen.', p1: 'Fern', p2: 'Weh', art: 'das', word: 'Fernweh', rule: 'das Weh → das Fernweh (Gegenteil: das Heimweh)' },
    { level: 'B1', clue: 'Die Zeit, die man morgens und abends im Auto oder Zug zur Arbeit braucht.', p1: 'Arbeits', p2: 'Weg', art: 'der', word: 'Arbeitsweg', rule: 'Fugen-s + der Weg → der Arbeitsweg' },
    { level: 'B1', clue: 'Ein Dokument, das Mieter und Vermieter unterschreiben.', p1: 'Miet', p2: 'Vertrag', art: 'der', word: 'Mietvertrag', rule: 'der Vertrag → der Mietvertrag' },
    { level: 'B1', clue: 'Ein Kurs, in dem man eine neue Sprache lernt.', p1: 'Sprach', p2: 'Kurs', art: 'der', word: 'Sprachkurs', rule: 'der Kurs → der Sprachkurs' },
    { level: 'B1', clue: 'Die Frist, bis zu der man einen Vertrag spätestens beenden muss.', p1: 'Kündigungs', p2: 'Frist', art: 'die', word: 'Kündigungsfrist', rule: 'Fugen-s nach -ung + die Frist → die Kündigungsfrist' },
    { level: 'B1', clue: 'Ein Zug, in dem man über Nacht schläft und morgens ankommt.', p1: 'Nacht', p2: 'Zug', art: 'der', word: 'Nachtzug', rule: 'der Zug → der Nachtzug' },
    { level: 'B1', clue: 'Der Schutz persönlicher Informationen im Internet.', p1: 'Daten', p2: 'Schutz', art: 'der', word: 'Datenschutz', rule: 'der Schutz → der Datenschutz' },
    { level: 'B1', clue: 'Die gemeinsame Pause am Mittag während der Arbeit.', p1: 'Mittags', p2: 'Pause', art: 'die', word: 'Mittagspause', rule: 'Fugen-s + die Pause → die Mittagspause' },

    /* ── B2–C1 (12) ────────────────────────────────────────────────────── */
    { level: 'B2–C1', clue: 'Das Grundrecht, seine eigene Ansicht offen äußern zu dürfen.', p1: 'Meinungs', p2: 'Freiheit', art: 'die', word: 'Meinungsfreiheit', rule: 'Fugen-s nach -ung + die Freiheit → die Meinungsfreiheit' },
    { level: 'B2–C1', clue: 'Die langfristige weltweite Veränderung von Temperaturen und Wetter.', p1: 'Klima', p2: 'Wandel', art: 'der', word: 'Klimawandel', rule: 'der Wandel → der Klimawandel' },
    { level: 'B2–C1', clue: 'Die Fähigkeit, sich schnell und sinnvoll in eine neue Umgebung einzufügen.', p1: 'Anpassungs', p2: 'Fähigkeit', art: 'die', word: 'Anpassungsfähigkeit', rule: 'Fugen-s nach -ung + die Fähigkeit → die Anpassungsfähigkeit' },
    { level: 'B2–C1', clue: 'Die Qualität des Lebens in einer Stadt oder Region.', p1: 'Lebens', p2: 'Qualität', art: 'die', word: 'Lebensqualität', rule: 'Fugen-s + die Qualität → die Lebensqualität' },
    { level: 'B2–C1', clue: 'Das Bewusstsein dafür, Verantwortung für die Gemeinschaft zu tragen.', p1: 'Verantwortungs', p2: 'Bewusstsein', art: 'das', word: 'Verantwortungsbewusstsein', rule: 'Fugen-s + das Bewusstsein → das Verantwortungsbewusstsein' },
    { level: 'B2–C1', clue: 'Ein Mangel an qualifizierten Arbeitnehmern in bestimmten Branchen.', p1: 'Fachkräfte', p2: 'Mangel', art: 'der', word: 'Fachkräftemangel', rule: 'der Mangel → der Fachkräftemangel' },
    { level: 'B2–C1', clue: 'Das Gleichgewicht zwischen Beruf und Privatleben.', p1: 'Berufs', p2: 'Alltag', art: 'der', word: 'Berufsalltag', rule: 'Fugen-s + der Alltag → der Berufsalltag' },
    { level: 'B2–C1', clue: 'Die Aufteilung der staatlichen Macht auf Parlament, Regierung und Gerichte.', p1: 'Gewalten', p2: 'Teilung', art: 'die', word: 'Gewaltenteilung', rule: 'die Teilung → die Gewaltenteilung' },
    { level: 'B2–C1', clue: 'Eine wissenschaftliche Untersuchung zu einem bestimmten Thema.', p1: 'Forschungs', p2: 'Ergebnis', art: 'das', word: 'Forschungsergebnis', rule: 'Fugen-s + das Ergebnis → das Forschungsergebnis' },
    { level: 'B2–C1', clue: 'Die Freiheit der Medien, unabhängig und ohne Zensur zu berichten.', p1: 'Presse', p2: 'Freiheit', art: 'die', word: 'Pressefreiheit', rule: 'die Freiheit → die Pressefreiheit' },
    { level: 'B2–C1', clue: 'Das Wachstum der wirtschaftlichen Leistung eines Landes.', p1: 'Wirtschafts', p2: 'Wachstum', art: 'das', word: 'Wirtschaftswachstum', rule: 'Fugen-s + das Wachstum → das Wirtschaftswachstum' },
    { level: 'B2–C1', clue: 'Ein System, das Verkehrsmittel umweltfreundlicher umgestaltet.', p1: 'Verkehrs', p2: 'Wende', art: 'die', word: 'Verkehrswende', rule: 'Fugen-s + die Wende → die Verkehrswende' }
  ],

  kuckucksei: [
    /* ── A1–A2 (10) ────────────────────────────────────────────────────── */
    { level: 'A1–A2', words: ['abfahren', 'aufstehen', 'einkaufen', 'verstehen'], odd: 3, category: 'Trennbare vs. untrennbare Verben', explain: '„verstehen“ ist untrennbar (ich verstehe) — die anderen drei sind trennbar (ich fahre ab, stehe auf, kaufe ein).' },
    { level: 'A1–A2', words: ['das Mädchen', 'das Brötchen', 'das Fenster', 'die Tasche'], odd: 3, category: 'Artikel (Genus)', explain: '„die Tasche“ ist feminin — die anderen drei sind Neutrum (das).' },
    { level: 'A1–A2', words: ['gestern', 'vorgestern', 'damals', 'übermorgen'], odd: 3, category: 'Zeitrichtung', explain: '„übermorgen“ zeigt in die Zukunft — die anderen drei beziehen sich auf die Vergangenheit.' },
    { level: 'A1–A2', words: ['mit', 'bei', 'von', 'für'], odd: 3, category: 'Kasus-Präpositionen', explain: '„für“ verlangt immer den Akkusativ — mit, bei und von verlangen immer den Dativ.' },
    { level: 'A1–A2', words: ['gegangen', 'gefahren', 'geflogen', 'gelesen'], odd: 3, category: 'Perfekt mit „sein“ vs. „haben“', explain: '„gelesen“ bildet das Perfekt mit „haben“ (ich habe gelesen) — die anderen drei Bewegungsverben nutzen „sein“.' },
    { level: 'A1–A2', words: ['Bäcker', 'Arzt', 'Kellner', 'Krankenhaus'], odd: 3, category: 'Person vs. Ort', explain: '„Krankenhaus“ ist ein Ort — Bäcker, Arzt und Kellner sind Berufe/Personen.' },
    { level: 'A1–A2', words: ['billig', 'günstig', 'preiswert', 'teuer'], odd: 3, category: 'Bedeutungsfeld', explain: '„teuer“ ist das Gegenteil — die anderen drei bedeuten „kostet wenig“.' },
    { level: 'A1–A2', words: ['und', 'aber', 'oder', 'weil'], odd: 3, category: 'Satzbau (Position 0 vs. Nebensatz)', explain: 'Nach „weil“ steht das Verb am Satzende (Nebensatz) — und, aber, oder lassen die Wortstellung unverändert (Position 0).' },
    { level: 'A1–A2', words: ['Januar', 'März', 'Frühling', 'Oktober'], odd: 2, category: 'Kategorie Zeit', explain: '„Frühling“ ist eine Jahreszeit — Januar, März und Oktober sind Monate.' },
    { level: 'A1–A2', words: ['können', 'müssen', 'dürfen', 'lernen'], odd: 3, category: 'Modalverben', explain: '„lernen“ ist ein normales Vollverb — können, müssen und dürfen sind Modalverben.' },

    /* ── B1 (10) ───────────────────────────────────────────────────────── */
    { level: 'B1', words: ['danken', 'helfen', 'gehören', 'besuchen'], odd: 3, category: 'Dativ- vs. Akkusativverb', explain: '„besuchen“ verlangt den Akkusativ (ich besuche dich) — danken, helfen und gehören verlangen den Dativ.' },
    { level: 'B1', words: ['obwohl', 'trotzdem', 'weil', 'damit'], odd: 1, category: 'Nebensatz vs. Konjunktionaladverb', explain: '„trotzdem“ steht im Hauptsatz mit Verb direkt auf Position 2 (Trotzdem gehe ich ...) — die anderen drei leiten Nebensätze ein.' },
    { level: 'B1', words: ['Freiheit', 'Wohnung', 'Möglichkeit', 'Lehrling'], odd: 3, category: 'Genus-Endungen', explain: '„der Lehrling“ (-ling) ist maskulin — Endungen auf -heit, -ung und -keit sind immer feminin (die).' },
    { level: 'B1', words: ['während', 'wegen', 'trotz', 'gegen'], odd: 3, category: 'Genitiv- vs. Akkusativpräposition', explain: '„gegen“ verlangt immer den Akkusativ — während, wegen und trotz sind typische B1-Genitivpräpositionen.' },
    { level: 'B1', words: ['Kaution', 'Kaltmiete', 'Nebenkosten', 'Trinkgeld'], odd: 3, category: 'Wortfeld Wohnen vs. Restaurant', explain: '„Trinkgeld“ gibt man im Restaurant/Service — die anderen drei gehören zum Mietvertrag.' },
    { level: 'B1', words: ['überweisen', 'entscheiden', 'vergleichen', 'mitbringen'], odd: 3, category: 'Partizip II mit/ohne „ge-“', explain: '„mitbringen → mitgebracht“ ist trennbar mit „ge-“ — die anderen drei sind untrennbar (überwiesen, entschieden, verglichen).' },
    { level: 'B1', words: ['zuverlässig', 'pünktlich', 'sorgfältig', 'schlampig'], odd: 3, category: 'Wertung (positiv vs. negativ)', explain: '„schlampig“ beschreibt unordentliches Arbeiten — die anderen drei sind positive Arbeitseigenschaften.' },
    { level: 'B1', words: ['Jänner', 'Erdapfel', 'Sackerl', 'Brötchen'], odd: 3, category: 'D–A–CH Regionalwortschatz', explain: '„Brötchen“ ist typisch bundesdeutsch (in Österreich: Semmel) — Jänner, Erdapfel und Sackerl sind österreichische Wörter.' },
    { level: 'B1', words: ['vermuten', 'hoffen', 'glauben', 'beweisen'], odd: 3, category: 'Sicherheit vs. Vermutung', explain: '„beweisen“ steht für 100 % gesicherte Fakten — vermuten, hoffen und glauben drücken Unsicherheit aus.' },
    { level: 'B1', words: ['der Student', 'der Kollege', 'der Nachbar', 'der Lehrer'], odd: 3, category: 'n-Deklination', explain: '„der Lehrer“ gehört NICHT zur n-Deklination — Student, Kollege und Nachbar bekommen im Akk./Dat./Gen. ein -(e)n (den Studenten, den Kollegen, den Nachbarn).' },

    /* ── B2–C1 (10) ────────────────────────────────────────────────────── */
    { level: 'B2–C1', words: ['infolge', 'aufgrund', 'angesichts', 'entgegen'], odd: 3, category: 'Bedeutung (kausal vs. konzessiv)', explain: '„entgegen“ drückt einen Gegensatz aus (entgegen den Erwartungen) — infolge, aufgrund und angesichts geben Gründe/Ursachen an.' },
    { level: 'B2–C1', words: ['Antrag stellen', 'Frage stellen', 'Entscheidung treffen', 'Bedingung stellen'], odd: 2, category: 'Funktionsverbgefüge', explain: 'Man „trifft“ eine Entscheidung — die anderen drei verbinden sich mit dem Funktionsverb „stellen“.' },
    { level: 'B2–C1', words: ['behaupten', 'bezweifeln', 'hinterfragen', 'anzweifeln'], odd: 0, category: 'Sprechabsicht', explain: '„behaupten“ stellt eine These auf — die anderen drei drücken Zweifel oder Kritik aus.' },
    { level: 'B2–C1', words: ['umsetzbar', 'machbar', 'realisierbar', 'undurchführbar'], odd: 3, category: 'Bedeutungsrichtung', explain: '„undurchführbar“ bedeutet „nicht möglich“ — die anderen drei sind Synonyme für „lässt sich umsetzen“.' },
    { level: 'B2–C1', words: ['zwar … aber', 'einerseits … andererseits', 'nicht … sondern', 'sowohl … als auch'], odd: 3, category: 'Gegensatz vs. Aufzählung', explain: '„sowohl … als auch“ zählt zwei Dinge gleichwertig auf (additiv) — die anderen drei stellen einen Gegensatz (adversativ) dar.' },
    { level: 'B2–C1', words: ['kriegen', 'kapieren', 'quatschen', 'erörtern'], odd: 3, category: 'Stilebene (Register)', explain: '„erörtern“ gehört zur gehobenen Schriftsprache (C1) — kriegen, kapieren und quatschen sind Umgangssprache.' },
    { level: 'B2–C1', words: ['er sei', 'er habe', 'er werde', 'er wäre'], odd: 3, category: 'Konjunktiv I vs. Konjunktiv II', explain: '„er wäre“ ist Konjunktiv II (Irrealis) — sei, habe und werde sind Konjunktiv I (indirekte Rede).' },
    { level: 'B2–C1', words: ['umfahren (trennbar)', 'durchqueren', 'übersetzen (Sprache)', 'unterbrechen'], odd: 0, category: 'Betonung & Trennbarkeit', explain: '„UMfahren“ (etwas anfahren) ist auf dem Präfix betont und trennbar — durchqueren, überSETzen und unterBREchen sind untrennbar.' },
    { level: 'B2–C1', words: ['erheblich', 'beträchtlich', 'wesentlich', 'geringfügig'], odd: 3, category: 'Ausmaß (groß vs. klein)', explain: '„geringfügig“ bedeutet „sehr klein / unbedeutend“ — die anderen drei stehen für ein großes Ausmaß.' },
    { level: 'B2–C1', words: ['Optimismus', 'Realismus', 'Journalismus', 'Ergebnis'], odd: 3, category: 'Genus (-ismus vs. -nis)', explain: '„das Ergebnis“ ist Neutrum — alle Nomen auf „-ismus“ sind im Deutschen immer maskulin (der).' }
  ]
};
