/* Verified 10-Step DaF Grammatik Lessons (lint-grammatik.js PASS) */
window.DL_GRAMMATIK_LESSONS = {
 "a1-nom-akk": {
  "id": "a1-nom-akk",
  "level": "A1",
  "title": "Wer oder wen? Nominativ und Akkusativ",
  "goal": {
   "de": "Ich kann sagen, wer etwas tut und wen oder was jemand sieht, kauft oder hat.",
   "vi": "Tôi nói được ai làm gì và ai/cái gì là đối tượng của hành động."
  },
  "scenario": {
   "de": "Du bist im Café. Du beschreibst, wer dort ist und was du bestellst.",
   "vi": "Bạn đang ở quán cà phê. Bạn tả ai có mặt ở đó và bạn gọi món gì.",
   "facts": [
    "Der Kaffee ist heiß.",
    "Ich trinke einen Kaffee."
   ]
  },
  "aha": {
   "de": "Im Akkusativ ändert sich nur ein einziger Artikel: maskulin (der → den, ein → einen).",
   "vi": "Ở cách Akkusativ chỉ có duy nhất một giống đổi mạo từ: giống đực (der → den, ein → einen)."
  },
  "scenes": [
   {
    "id": "s1",
    "sentence": "Der Kellner bringt das Wasser.",
    "caption": {
     "de": "Wer handelt? „Der Kellner“ ist das Subjekt und steht im Nominativ.",
     "vi": "Ai thực hiện hành động? „Der Kellner” là chủ ngữ và đứng ở Nominativ."
    },
    "motion": "„Der Kellner“ leuchtet vorn auf Position 1 mit dem Etikett „Wer? → Nominativ“ auf."
   },
   {
    "id": "s2",
    "sentence": "Ich sehe den Kellner.",
    "caption": {
     "de": "Jetzt ist der Kellner das Objekt (Wen sehe ich?). „der“ wird zu „den“.",
     "vi": "Bây giờ người phục vụ là tân ngữ (Tôi thấy ai?). „der” đổi thành „den”."
    },
    "motion": "„Der Kellner“ wandert hinter das Verb „sehe“. Dabei tauscht „der“ das Ende „-r“ gegen „-n“ aus und wird zu „den“."
   },
   {
    "id": "s3",
    "sentence": "Ich kaufe einen Kaffee und habe keinen Zucker.",
    "caption": {
     "de": "Auch „ein“ und „kein“ bekommen bei maskulinen Nomen im Akkusativ die Endung „-en“.",
     "vi": "Cả „ein” và „kein” đi với danh từ giống đực ở Akkusativ đều thêm đuôi „-en”."
    },
    "motion": "An „ein“ und „kein“ hängt sich sichtbar die Endung „-en“ an: „einen Kaffee“, „keinen Zucker“."
   },
   {
    "id": "s4",
    "sentence": "Ich trinke die Milch und das Wasser.",
    "caption": {
     "de": "Bei feminin, neutral und Plural bewegt sich nichts: die, das und eine bleiben gleich.",
     "vi": "Với giống cái, giống trung và số nhiều không có gì thay đổi: die, das và eine giữ nguyên."
    },
    "motion": "„die Milch“ und „das Wasser“ gleiten ins Objektfeld und bleiben ruhig unverändert. Ein Häkchen zeigt: keine Änderung."
   }
  ],
  "contrast": {
   "headline": {
    "de": "Nominativ vs. Akkusativ auf einen Blick",
    "vi": "Nominativ và Akkusativ trên một bảng"
   },
   "columns": [
    "Genus",
    "Nominativ (Wer? / Was?)",
    "Akkusativ (Wen? / Was?)",
    "Beispiel im Akkusativ"
   ],
   "rows": [
    [
     "maskulin",
     "der / ein / kein",
     "den / einen / keinen",
     "Ich trinke den Kaffee."
    ],
    [
     "neutral",
     "das / ein / kein",
     "das / ein / kein",
     "Ich trinke das Wasser."
    ],
    [
     "feminin",
     "die / eine / keine",
     "die / eine / keine",
     "Ich trinke die Milch."
    ],
    [
     "Plural",
     "die / – / keine",
     "die / – / keine",
     "Ich kaufe die Äpfel."
    ]
   ]
  },
  "rules": [
   {
    "id": "r1",
    "rule": {
     "de": "Das Subjekt antwortet auf „Wer?“ oder „Was?“ und steht immer im Nominativ.",
     "vi": "Chủ ngữ trả lời cho „Wer?” hoặc „Was?” và luôn đứng ở Nominativ."
    },
    "signal": {
     "de": "Das Verb richtet seine Endung nach diesem Wort.",
     "vi": "Động từ chia đuôi theo từ này."
    },
    "why": {
     "de": "Jeder deutsche Satz braucht eine handelnde Person oder Sache als Subjekt im Nominativ.",
     "vi": "Mỗi câu tiếng Đức đều cần một chủ ngữ thực hiện hành động ở Nominativ."
    },
    "example": "Der Mann trinkt Kaffee."
   },
   {
    "id": "r2",
    "rule": {
     "de": "Nach Verben wie „haben“, „sehen“ oder „kaufen“ steht das Objekt im Akkusativ.",
     "vi": "Sau các động từ như „haben”, „sehen”, „kaufen”, tân ngữ đứng ở Akkusativ."
    },
    "signal": {
     "de": "Du fragst nach der Handlung: „Wen?“ oder „Was?“.",
     "vi": "Bạn hỏi cho hành động: „Wen?” (ai) hoặc „Was?” (cái gì)."
    },
    "why": {
     "de": "Das direkte Ziel der Handlung bekommt im Deutschen den Akkusativ, damit klar ist, wer handelt und wen es trifft.",
     "vi": "Đối tượng trực tiếp của hành động đứng ở Akkusativ để phân biệt rõ ai làm và ai/cái gì chịu tác động."
    },
    "example": "Ich kaufe einen Tisch."
   },
   {
    "id": "r3",
    "rule": {
     "de": "Nur maskuline Artikel wechseln im Akkusativ auf „-en“; alle anderen bleiben unverändert.",
     "vi": "Chỉ mạo từ giống đực đổi sang „-en” ở Akkusativ; các giống còn lại giữ nguyên."
    },
    "signal": {
     "de": "der → den, ein → einen, kein → keinen, mein → meinen.",
     "vi": "der → den, ein → einen, kein → keinen, mein → meinen."
    },
    "why": {
     "de": "Feminin, neutral und Plural haben im Nominativ und im Akkusativ genau dieselbe Form.",
     "vi": "Giống cái, giống trung và số nhiều có hình thức hoàn toàn giống nhau ở cả Nominativ và Akkusativ."
    },
    "example": "Ich habe einen Bruder, eine Schwester und ein Auto."
   }
  ],
  "traps": [
   {
    "id": "t1",
    "bad": "Ich sehe der Mann im Park.",
    "good": "Ich sehe den Mann im Park.",
    "why": {
     "de": "„der Mann“ ist maskulin und hier das Objekt nach „sehen“ (Wen sehe ich?). Deshalb wird „der“ zu „den“.",
     "vi": "Tiếng Việt không có biến cách danh từ („Tôi thấy người đàn ông” giữ nguyên dạng), nên người Việt hay để nguyên „der” thay vì đổi sang „den” ở Akkusativ."
    }
   },
   {
    "id": "t2",
    "bad": "Er hat ein neuen Laptop.",
    "good": "Er hat einen neuen Laptop.",
    "why": {
     "de": "„der Laptop“ ist maskulin. Nach „haben“ steht immer der Akkusativ, also „einen“ statt „ein“.",
     "vi": "Tiếng Việt không phân biệt giống đực/cái/trung nên hay quên kiểm tra giống của danh từ trước khi chia „ein → einen”."
    }
   },
   {
    "id": "t3",
    "bad": "Das ist den Tisch.",
    "good": "Das ist der Tisch.",
    "why": {
     "de": "Nach „sein“ (ist, sind, bin) steht niemals Akkusativ, sondern immer der Nominativ.",
     "vi": "Sau động từ „sein” (là) luôn là Nominativ, không dùng Akkusativ dù danh từ đứng sau động từ."
    }
   }
  ],
  "practice": [
   {
    "id": "p1",
    "type": "choose",
    "skill": "Maskulin im Akkusativ erkennen",
    "q": "Ich trinke morgens ___ Kaffee.",
    "options": [
     "ein",
     "einen",
     "eine"
    ],
    "answer": 1,
    "explain": {
     "de": "„der Kaffee“ ist maskulin, und „trinken“ verlangt den Akkusativ → ein wird zu „einen“.",
     "vi": "„der Kaffee” là giống đực, sau „trinken” dùng Akkusativ → „einen”."
    }
   },
   {
    "id": "p2",
    "type": "choose",
    "skill": "Nominativ nach sein erkennen",
    "q": "Das ist ___ Lehrer aus Berlin.",
    "options": [
     "der",
     "den",
     "dem"
    ],
    "answer": 0,
    "explain": {
     "de": "Das Signalwort ist „ist“ (sein). Nach „sein“ steht immer der Nominativ → „der“ Lehrer.",
     "vi": "Từ tín hiệu là „ist” (sein). Sau „sein” luôn dùng Nominativ → „der”."
    }
   },
   {
    "id": "p3",
    "type": "choose",
    "skill": "Neutral im Akkusativ",
    "q": "Wir kaufen ___ Buch für den Kurs.",
    "options": [
     "einen",
     "ein",
     "eine"
    ],
    "answer": 1,
    "explain": {
     "de": "„das Buch“ ist neutral. Im Akkusativ bleibt neutral unverändert → „ein“ Buch.",
     "vi": "„das Buch” là giống trung. Ở Akkusativ giống trung không đổi → „ein”."
    }
   },
   {
    "id": "p4",
    "type": "choose",
    "skill": "Feminin im Akkusativ",
    "q": "Sie hat heute ___ Zeit.",
    "options": [
     "keinen",
     "kein",
     "keine"
    ],
    "answer": 2,
    "explain": {
     "de": "„die Zeit“ ist feminin. Bei feminin bleibt die Negation im Akkusativ unverändert → „keine“.",
     "vi": "„die Zeit” là giống cái. Phủ định giống cái ở Akkusativ giữ nguyên → „keine”."
    }
   },
   {
    "id": "p5",
    "type": "choose",
    "skill": "Subjekt vs. Objekt unterscheiden",
    "q": "___ Hund sucht ___ Ball.",
    "options": [
     "Der … den",
     "Den … der",
     "Der … der"
    ],
    "answer": 0,
    "explain": {
     "de": "„Der Hund“ handelt (Wer? → Nominativ „Der“). „den Ball“ ist das Ziel (Was? → Akkusativ „den“).",
     "vi": "„Der Hund” là chủ ngữ (Nominativ → „Der”), „den Ball” là tân ngữ (Akkusativ → „den”)."
    }
   },
   {
    "id": "p6",
    "type": "build",
    "skill": "Satz mit Akkusativ bauen",
    "prompt": "Baue den Satz mit „haben“ und „der Schlüssel“ (verneint).",
    "chips": [
     "Ich",
     "habe",
     "keinen",
     "Schlüssel."
    ],
    "accepted": [
     "Ich habe keinen Schlüssel."
    ],
    "explain": {
     "de": "„der Schlüssel“ ist maskulin. Nach „habe“ steht der Akkusativ → „keinen“ Schlüssel.",
     "vi": "„der Schlüssel” là giống đực. Sau „habe” dùng Akkusativ → „keinen”."
    }
   },
   {
    "id": "p7",
    "type": "build",
    "skill": "Satz mit Objekt bauen",
    "prompt": "Baue den Satz: „kaufen“ + „der Tisch“.",
    "chips": [
     "Wir",
     "kaufen",
     "den",
     "Tisch."
    ],
    "accepted": [
     "Wir kaufen den Tisch."
    ],
    "explain": {
     "de": "„Wir“ ist Subjekt auf Position 1, „kaufen“ auf Position 2, und „den Tisch“ steht als maskulines Objekt im Akkusativ → „den“.",
     "vi": "„Wir” là chủ ngữ ở vị trí 1, „kaufen” ở vị trí 2, và „den Tisch” là tân ngữ giống đực ở Akkusativ → „den”."
    }
   },
   {
    "id": "p8",
    "type": "choose",
    "skill": "Fehler finden",
    "q": "Welcher Satz ist richtig?",
    "options": [
     "Ich brauche ein Stift.",
     "Ich brauche einen Stift.",
     "Ich brauche eine Stift."
    ],
    "answer": 1,
    "explain": {
     "de": "„der Stift“ ist maskulin, und „brauchen“ verlangt den Akkusativ → nur „einen“ Stift ist richtig.",
     "vi": "„der Stift” là giống đực và sau „brauchen” phải dùng Akkusativ → chỉ „einen” đúng."
    }
   }
  ],
  "summary": [
   "Nominativ (Wer?/Was?) = Subjekt und immer nach „sein“.",
   "Akkusativ (Wen?/Was?) = direktes Objekt nach Verben wie „haben“, „sehen“, „kaufen“.",
   "Nur maskulin ändert sich: der → den, ein → einen, kein → keinen."
  ],
  "glossary": {
   "Subjekt": {
    "de": "Die Person oder Sache, die im Satz handelt (Wer oder was?).",
    "example": "Der Kellner bringt das Wasser."
   },
   "Akkusativ": {
    "de": "Der Fall für das direkte Ziel einer Handlung (Wen oder was?).",
    "example": "Ich sehe den Kellner."
   },
   "Genus": {
    "de": "Das grammatische Geschlecht eines Nomens: maskulin (der), neutral (das), feminin (die).",
    "example": "der Tisch, das Buch, die Lampe"
   }
  }
 },
 "a2-perfekt": {
  "id": "a2-perfekt",
  "level": "A2",
  "title": "Über gestern sprechen: Perfekt mit haben und sein",
  "goal": {
   "de": "Ich kann im Gespräch erzählen, was ich gestern gemacht habe und wohin ich gefahren bin.",
   "vi": "Tôi kể lại được trong giao tiếp hôm qua mình đã làm gì và đi đâu."
  },
  "scenario": {
   "de": "Am Montag fragt dich eine Kollegin, was du am Wochenende gemacht hast.",
   "vi": "Sáng thứ Hai đồng nghiệp hỏi cuối tuần bạn đã làm gì.",
   "facts": [
    "Ich koche am Sonntag Suppe.",
    "Ich fahre am Sonntag nach Da Lat."
   ]
  },
  "aha": {
   "de": "Das Verb teilt sich in eine Klammer: „haben/sein“ steht auf Position 2, das Partizip II springt ans Ende.",
   "vi": "Động từ tách thành khung câu: „haben/sein” đứng ở vị trí 2, còn Partizip II nhảy xuống cuối câu."
  },
  "scenes": [
   {
    "id": "s1",
    "sentence": "Ich koche am Sonntag Suppe.",
    "caption": {
     "de": "Ausgangslage im Präsens: Es gibt nur ein Verb auf Position 2.",
     "vi": "Câu gốc ở hiện tại: chỉ có một động từ ở vị trí 2."
    },
    "motion": "„koche“ steht allein auf Position 2. Der Satz bekommt das Etikett „Jetzt / Präsens“."
   },
   {
    "id": "s2",
    "sentence": "Ich habe am Sonntag Suppe gekocht.",
    "caption": {
     "de": "Im Perfekt übernimmt „habe“ Position 2, und „gekocht“ fliegt ganz ans Satzende.",
     "vi": "Ở thì Perfekt, „habe” chiếm vị trí 2, còn „gekocht” bay xuống cuối câu."
    },
    "motion": "„habe“ landet auf Position 2. „koche“ verwandelt sich in „gekocht“ und fliegt in einem Bogen ans Ende. Eine Klammer verbindet beide Teile."
   },
   {
    "id": "s3",
    "sentence": "Ich bin am Sonntag nach Da Lat gefahren.",
    "caption": {
     "de": "Bei Bewegung von A nach B („fahren“) nimmst du „sein“ statt „haben“.",
     "vi": "Với động từ di chuyển từ A sang B („fahren”), bạn dùng „sein” thay cho „haben”."
    },
    "motion": "Ein Wegpfeil von A nach B erscheint. „bin“ rückt auf Position 2, und „gefahren“ springt ans Satzende."
   },
   {
    "id": "s4",
    "sentence": "Am Sonntag habe ich Suppe gekocht.",
    "caption": {
     "de": "Steht die Zeit auf Position 1, bleibt „habe“ auf Position 2 und „gekocht“ bleibt fest am Ende.",
     "vi": "Nếu thời gian lên vị trí 1, „habe” vẫn giữ vị trí 2 và „gekocht” đứng chặt ở cuối câu."
    },
    "motion": "„Am Sonntag“ rückt nach vorn auf Position 1. „ich“ rutscht hinter „habe“, aber die Klammer „habe … gekocht“ bleibt stabil."
   }
  ],
  "contrast": {
   "headline": {
    "de": "Wann „haben“ und wann „sein“?",
    "vi": "Khi nào dùng „haben”, khi nào dùng „sein”?"
   },
   "columns": [
    "Hilfsverb",
    "Wann benutze ich es?",
    "Signal-Verben",
    "Beispiel"
   ],
   "rows": [
    [
     "haben (meistens)",
     "normale Handlungen und Verben mit Objekt",
     "kochen, lernen, kaufen, essen",
     "Ich habe Deutsch gelernt."
    ],
    [
     "sein (Bewegung A → B)",
     "Ortswechsel von einem Ort zum anderen",
     "gehen, fahren, fliegen, kommen",
     "Wir sind nach Wien gefahren."
    ],
    [
     "sein (Zustandswechsel)",
     "etwas verändert seinen Zustand",
     "aufwachen, einschlafen, werden, bleiben",
     "Er ist früh aufgewacht."
    ]
   ]
  },
  "rules": [
   {
    "id": "r1",
    "rule": {
     "de": "Das konjugierte Hilfsverb („haben“ oder „sein“) steht auf Position 2, das Partizip II steht am Satzende.",
     "vi": "Trợ động từ chia („haben” hoặc „sein”) đứng ở vị trí 2, Partizip II đứng ở cuối câu."
    },
    "signal": {
     "de": "Zwei Verbteile bilden eine Klammer um das Mittelfeld.",
     "vi": "Hai phần động từ tạo thành khung kẹp giữa câu."
    },
    "why": {
     "de": "Im deutschen Hauptsatz trägt Position 2 die Personenendung, während das Partizip II die eigentliche Handlung am Ende abschließt.",
     "vi": "Trong câu chính tiếng Đức, vị trí 2 mang đuôi chia ngôi, còn Partizip II chốt ý hành động ở cuối câu."
    },
    "example": "Ich habe gestern lange gearbeitet."
   },
   {
    "id": "r2",
    "rule": {
     "de": "Die meisten Verben bilden das Perfekt mit „haben“, besonders wenn sie ein Akkusativ-Objekt haben.",
     "vi": "Đa số động từ chia Perfekt với „haben”, đặc biệt khi có tân ngữ Akkusativ."
    },
    "signal": {
     "de": "Du kannst fragen: „Wen?“ oder „Was?“ (z. B. Kaffee trinken).",
     "vi": "Bạn hỏi được „Wen?” hoặc „Was?” (vd: uống cà phê)."
    },
    "why": {
     "de": "Handlungen, die sich auf ein Objekt richten oder am selben Ort bleiben, verlangen im Deutschen das Hilfsverb „haben“.",
     "vi": "Các hành động tác động lên đối tượng hoặc diễn ra tại chỗ đều dùng trợ động từ „haben”."
    },
    "example": "Sie hat einen Film gesehen."
   },
   {
    "id": "r3",
    "rule": {
     "de": "Bei Bewegung von A nach B oder bei einem Zustandswechsel steht das Perfekt mit „sein“.",
     "vi": "Khi có di chuyển từ A sang B hoặc thay đổi trạng thái, Perfekt dùng với „sein”."
    },
    "signal": {
     "de": "Ortswechsel (fahren, gehen, fliegen) oder Wechsel (aufwachen, einschlafen) + sein/bleiben.",
     "vi": "Di chuyển địa điểm (fahren, gehen, fliegen) hoặc đổi trạng thái (aufwachen, einschlafen) + sein/bleiben."
    },
    "why": {
     "de": "„sein“ zeigt, dass sich der Ort oder der Zustand des Subjekts selbst verändert hat.",
     "vi": "„sein” báo hiệu vị trí hoặc trạng thái của chính chủ ngữ đã thay đổi."
    },
    "example": "Er ist nach Hause gegangen."
   }
  ],
  "traps": [
   {
    "id": "t1",
    "bad": "Ich habe gegessen gestern Pizza.",
    "good": "Ich habe gestern Pizza gegessen.",
    "why": {
     "de": "Das Partizip II („gegessen“) darf nicht direkt nach „habe“ stehen; es gehört ganz ans Satzende.",
     "vi": "Tiếng Việt đặt „đã ăn” liền nhau ngay sau chủ ngữ („Tôi đã ăn pizza hôm qua”), nên người Việt hay đặt Partizip II sát „habe” thay vì đẩy xuống cuối câu."
    }
   },
   {
    "id": "t2",
    "bad": "Ich habe gestern nach Berlin gefahren.",
    "good": "Ich bin gestern nach Berlin gefahren.",
    "why": {
     "de": "„fahren“ ist eine Bewegung von A nach B ohne Akkusativ-Objekt. Deshalb brauchst du „bin“ statt „habe“.",
     "vi": "Tiếng Việt chỉ dùng một từ „đã” cho mọi động từ, nên người Việt hay quen tay dùng „haben” cho cả động từ di chuyển như „fahren, gehen, kommen”."
    }
   },
   {
    "id": "t3",
    "bad": "Ich gestern Deutsch gelernt.",
    "good": "Ich habe gestern Deutsch gelernt.",
    "why": {
     "de": "Ohne Hilfsverb auf Position 2 fehlt dem Satz das konjugierte Verb. Das Perfekt braucht immer „haben“ oder „sein“.",
     "vi": "Tiếng Việt có thể lược „đã” khi đã có „hôm qua”, nhưng tiếng Đức bắt buộc luôn có trợ động từ „haben/sein” ở vị trí 2."
    }
   }
  ],
  "practice": [
   {
    "id": "p1",
    "type": "choose",
    "skill": "haben oder sein wählen",
    "q": "Gestern ___ wir mit dem Zug nach Hamburg gefahren.",
    "options": [
     "haben",
     "sind",
     "waren"
    ],
    "answer": 1,
    "explain": {
     "de": "„gefahren“ zeigt eine Bewegung von A nach B → das Perfekt braucht das Hilfsverb „sind“ (sein).",
     "vi": "„gefahren” chỉ sự di chuyển từ A sang B → Perfekt phải dùng „sind” (sein)."
    }
   },
   {
    "id": "p2",
    "type": "choose",
    "skill": "haben bei Objekt erkennen",
    "q": "Maria ___ eine neue Jacke gekauft.",
    "options": [
     "ist",
     "hat",
     "wird"
    ],
    "answer": 1,
    "explain": {
     "de": "„gekauft“ hat ein Akkusativ-Objekt („eine neue Jacke“) → das Perfekt steht mit „hat“ (haben).",
     "vi": "„gekauft” có tân ngữ Akkusativ („eine neue Jacke”) → Perfekt dùng với „hat” (haben)."
    }
   },
   {
    "id": "p3",
    "type": "choose",
    "skill": "Zustandswechsel erkennen",
    "q": "Heute Morgen ___ ich schon um 6 Uhr aufgewacht.",
    "options": [
     "habe",
     "bin",
     "hatte"
    ],
    "answer": 1,
    "explain": {
     "de": "„aufgewacht“ beschreibt einen Zustandswechsel (vom Schlafen zum Wachsein) → Perfekt mit „bin“.",
     "vi": "„aufgewacht” là thay đổi trạng thái (từ ngủ sang thức) → dùng „bin”."
    }
   },
   {
    "id": "p4",
    "type": "choose",
    "skill": "Ausnahme bleiben erkennen",
    "q": "Am Sonntag ___ wir den ganzen Tag zu Hause geblieben.",
    "options": [
     "haben",
     "sind",
     "werden"
    ],
    "answer": 1,
    "explain": {
     "de": "„bleiben“ ist ein festes Signalverb für „sein“ → deshalb heißt es „sind … geblieben“.",
     "vi": "„bleiben” là động từ cố định đi với „sein” → phải dùng „sind … geblieben”."
    }
   },
   {
    "id": "p5",
    "type": "build",
    "skill": "Satzklammer mit haben bauen",
    "prompt": "Baue den Perfekt-Satz mit „gestern“, „Deutsch“ und „gelernt“.",
    "chips": [
     "Ich",
     "habe",
     "gestern",
     "Deutsch",
     "gelernt."
    ],
    "accepted": [
     "Ich habe gestern Deutsch gelernt."
    ],
    "explain": {
     "de": "„habe“ steht auf Position 2 und „gelernt“ schließt die Satzklammer ganz am Ende → „habe … gelernt“.",
     "vi": "„habe” ở vị trí 2 còn „gelernt” chốt khung câu ở cuối cùng → „habe … gelernt”."
    }
   },
   {
    "id": "p6",
    "type": "build",
    "skill": "Satzklammer mit sein und Zeit vorn",
    "prompt": "Beginne mit „Am Samstag“ und bilde das Perfekt mit „gegangen“.",
    "chips": [
     "Am Samstag",
     "bin",
     "ich",
     "ins Kino",
     "gegangen."
    ],
    "accepted": [
     "Am Samstag bin ich ins Kino gegangen."
    ],
    "explain": {
     "de": "„Am Samstag“ belegt Position 1, „bin“ bleibt auf Position 2 vor „ich“, und „gegangen“ steht am Ende → Klammer „bin … gegangen“.",
     "vi": "„Am Samstag” chiếm vị trí 1, „bin” giữ vị trí 2 trước „ich”, còn „gegangen” ở cuối → khung „bin … gegangen”."
    }
   },
   {
    "id": "p7",
    "type": "choose",
    "skill": "Satzklammer prüfen",
    "q": "Welcher Satz ist richtig?",
    "options": [
     "Er hat gegessen heute Nudeln.",
     "Er hat heute Nudeln gegessen.",
     "Er gegessen hat heute Nudeln."
    ],
    "answer": 1,
    "explain": {
     "de": "Im Perfekt steht „hat“ auf Position 2 und das Partizip II „gegessen“ immer am Satzende → „hat … gegessen“.",
     "vi": "Trong Perfekt, „hat” ở vị trí 2 và Partizip II „gegessen” luôn ở cuối câu → „hat … gegessen”."
    }
   },
   {
    "id": "p8",
    "type": "choose",
    "skill": "Partizip ohne ge- erkennen",
    "q": "Wir haben letzte Woche unsere Oma ___.",
    "options": [
     "gebesucht",
     "besucht",
     "besuchen"
    ],
    "answer": 1,
    "explain": {
     "de": "Verben mit dem untrennbaren Präfix „be-“ bekommen kein „ge-“ → das Partizip II heißt „besucht“.",
     "vi": "Động từ có tiền tố không tách „be-” không thêm „ge-” → Partizip II là „besucht”."
    }
   }
  ],
  "summary": [
   "Satzklammer: haben/sein steht auf Position 2, das Partizip II steht am Ende.",
   "haben = normale Handlungen und Verben mit Akkusativ-Objekt.",
   "sein = Bewegung von A nach B, Zustandswechsel und „sein/bleiben“."
  ],
  "glossary": {
   "Partizip II": {
    "de": "Die Vergangenheitsform des Verbs am Satzende im Perfekt.",
    "example": "gelernt, gekocht, gefahren, besucht"
   },
   "Satzklammer": {
    "de": "Zwei Verbteile, die den Rest des Satzes in die Mitte nehmen.",
    "example": "Ich habe gestern Pizza gegessen."
   },
   "Hilfsverb": {
    "de": "Das Verb „haben“ oder „sein“ auf Position 2, das das Perfekt bildet.",
    "example": "Ich habe gelernt. / Ich bin gefahren."
   }
  }
 },
 "b1-konnektoren": {
  "id": "b1-grund-denn-deshalb-weil",
  "level": "A2–B1",
  "title": "Einen Grund nennen: denn, deshalb, weil",
  "goal": {
   "de": "Ich kann sagen, warum etwas passiert, und ich setze das Verb an die richtige Stelle.",
   "vi": "Tôi nói được vì sao một việc xảy ra và đặt động từ đúng chỗ."
  },
  "scenario": {
   "de": "Draußen regnet es stark. Du erklärst, warum ihr zu Hause bleibt.",
   "vi": "Ngoài trời mưa to. Bạn giải thích vì sao cả nhà ở nhà.",
   "facts": [
    "Es regnet heute stark.",
    "Wir bleiben zu Hause."
   ]
  },
  "aha": {
   "de": "Die Bedeutung bleibt gleich. Nur ein Wort wandert: das Verb.",
   "vi": "Nghĩa không đổi. Chỉ có một từ di chuyển: động từ."
  },
  "scenes": [
   {
    "id": "s1",
    "sentence": "Es regnet heute stark.  Wir bleiben zu Hause.",
    "caption": {
     "de": "Zwei Fakten. Der erste ist der Grund, der zweite die Folge.",
     "vi": "Hai sự việc. Việc đầu là lý do, việc sau là kết quả."
    },
    "motion": "Zwei Sätze erscheinen. Satz 1 bekommt das Etikett „Grund“, Satz 2 das Etikett „Folge“."
   },
   {
    "id": "s2",
    "sentence": "Wir bleiben zu Hause, denn es regnet heute stark.",
    "caption": {
     "de": "Mit „denn“ bewegt sich nichts. Das Verb bleibt auf Position 2.",
     "vi": "Với „denn” không có gì di chuyển. Động từ vẫn ở vị trí 2."
    },
    "motion": "„denn“ fällt von oben zwischen die Sätze. Das Wort „regnet“ wird markiert und bleibt ruhig stehen. Ein Häkchen zeigt: Subjekt, dann Verb wie immer."
   },
   {
    "id": "s3",
    "sentence": "Es regnet heute stark. Deshalb bleiben wir zu Hause.",
    "caption": {
     "de": "Mit „deshalb“ steht die Folge im zweiten Satz. Das Verb kommt direkt nach „deshalb“.",
     "vi": "Với „deshalb” kết quả nằm ở câu sau. Động từ đứng ngay sau „deshalb”."
    },
    "motion": "„deshalb“ landet auf Position 1. „bleiben“ springt mit einem Bogen vor „wir“. Die Positionsleiste (1 · 2 · Rest) wird gezeigt."
   },
   {
    "id": "s4",
    "sentence": "Wir bleiben zu Hause, weil es heute stark regnet.",
    "caption": {
     "de": "Mit „weil“ springt das Verb ans Ende.",
     "vi": "Với „weil” động từ nhảy xuống cuối câu."
    },
    "motion": "Gleicher Satz wie in s2. „regnet“ löst sich von Position 2 und fliegt in einem Bogen ans Satzende. Beschriftung am Pfeil: „Verb → Ende“. „heute stark“ rutschen nach vorn."
   },
   {
    "id": "s5",
    "sentence": "Weil es heute stark regnet, bleiben wir zu Hause.",
    "caption": {
     "de": "Steht der Weil-Satz zuerst, folgt direkt hinter dem Komma das Verb des Hauptsatzes.",
     "vi": "Nếu mệnh đề weil đứng đầu, động từ của mệnh đề chính đứng ngay sau dấu phẩy."
    },
    "motion": "Der ganze Weil-Satz klappt als Block nach vorn und belegt Position 1. „bleiben“ ist damit auf Position 2."
   }
  ],
  "contrast": {
   "headline": {
    "de": "Gleiche Bedeutung, drei Bauweisen",
    "vi": "Cùng nghĩa, ba cách xây câu"
   },
   "columns": [
    "Wort",
    "Wie verbindet es?",
    "Wo steht das Verb?",
    "Beispiel"
   ],
   "rows": [
    [
     "denn",
     "verbindet zwei vollständige Sätze",
     "bleibt auf Position 2",
     "Wir bleiben zu Hause, denn es regnet heute stark."
    ],
    [
     "deshalb",
     "steht am Anfang des zweiten Satzes",
     "direkt hinter „deshalb“",
     "Es regnet heute stark. Deshalb bleiben wir zu Hause."
    ],
    [
     "weil",
     "macht den Grund zum Nebensatz",
     "am Satzende",
     "Wir bleiben zu Hause, weil es heute stark regnet."
    ]
   ]
  },
  "rules": [
   {
    "id": "r1",
    "rule": {
     "de": "Nach „denn“ bleibt die Wortstellung normal: Subjekt, dann Verb.",
     "vi": "Sau „denn” trật tự bình thường: chủ ngữ rồi động từ."
    },
    "signal": {
     "de": "Zwei vollständige Sätze stehen nebeneinander.",
     "vi": "Hai câu đầy đủ đứng cạnh nhau."
    },
    "why": {
     "de": "„denn“ steht vor dem Satz, zählt aber nicht als erstes Satzglied.",
     "vi": "„denn” đứng trước câu nhưng không tính là thành phần đầu câu."
    },
    "example": "…, denn es regnet heute stark."
   },
   {
    "id": "r2",
    "rule": {
     "de": "Nach „deshalb“ steht sofort das Verb, dann erst das Subjekt.",
     "vi": "Sau „deshalb” động từ đứng ngay, rồi mới đến chủ ngữ."
    },
    "signal": {
     "de": "Das Verb steht vor dem Subjekt: „bleiben wir“.",
     "vi": "Động từ đứng trước chủ ngữ: „bleiben wir”."
    },
    "why": {
     "de": "Im Hauptsatz steht das Verb immer auf Position 2. „deshalb“ besetzt Position 1, also rutscht das Subjekt dahinter.",
     "vi": "Trong mệnh đề chính động từ luôn ở vị trí 2. „deshalb” chiếm vị trí 1 nên chủ ngữ lùi xuống sau."
    },
    "example": "Deshalb bleiben wir zu Hause."
   },
   {
    "id": "r3",
    "rule": {
     "de": "Nach „weil“ steht das konjugierte Verb am Ende.",
     "vi": "Sau „weil” động từ chia ở cuối câu."
    },
    "signal": {
     "de": "Die Frage ist „Warum?“, und die Antwort beginnt mit „weil“.",
     "vi": "Câu hỏi là „Warum?” và câu trả lời bắt đầu bằng „weil”."
    },
    "why": {
     "de": "„weil“ macht aus dem Satz einen Nebensatz, und im Nebensatz steht das konjugierte Verb am Ende.",
     "vi": "„weil” biến câu thành mệnh đề phụ, và trong mệnh đề phụ động từ chia đứng cuối."
    },
    "example": "Warum bleibt ihr zu Hause? – Weil es heute stark regnet."
   }
  ],
  "traps": [
   {
    "id": "t1",
    "bad": "Wir bleiben zu Hause, weil es regnet heute stark.",
    "good": "Wir bleiben zu Hause, weil es heute stark regnet.",
    "why": {
     "de": "Nach „weil“ muss „regnet“ ans Ende. Im Gespräch hört man oft „weil es regnet heute“, aber in Schrift und Prüfung ist nur die Endstellung richtig.",
     "vi": "Tiếng Việt („vì trời mưa to nên…”) không đổi trật tự từ, nên người Việt hay giữ động từ ở vị trí 2. Tiếng Đức bắt buộc đưa động từ xuống cuối sau „weil”."
    }
   },
   {
    "id": "t2",
    "bad": "Es regnet. Deshalb wir bleiben zu Hause.",
    "good": "Es regnet. Deshalb bleiben wir zu Hause.",
    "why": {
     "de": "„deshalb“ steht auf Position 1, deshalb muss das Verb auf Position 2 stehen.",
     "vi": "„deshalb” ở vị trí 1 nên động từ phải ở vị trí 2, trước chủ ngữ."
    }
   },
   {
    "id": "t3",
    "bad": "Denn es regnet, bleiben wir zu Hause.",
    "good": "Wir bleiben zu Hause, denn es regnet.",
    "why": {
     "de": "„denn“ leitet nur den Grund ein, und der Grund steht danach. Soll der Grund zuerst stehen, nimmst du „weil“.",
     "vi": "„denn” chỉ mở đầu phần lý do và lý do phải đứng sau. Muốn đưa lý do lên đầu thì dùng „weil”."
    }
   }
  ],
  "practice": [
   {
    "id": "p1",
    "type": "choose",
    "skill": "Wortstellung erkennen",
    "q": "Es regnet stark, ___ bleiben wir zu Hause.",
    "options": [
     "denn",
     "deshalb",
     "weil"
    ],
    "answer": 1,
    "explain": {
     "de": "Nach der Lücke steht zuerst das Verb („bleiben“), dann das Subjekt („wir“). Diese Reihenfolge gibt es nur nach „deshalb“.",
     "vi": "Sau chỗ trống động từ đứng trước chủ ngữ. Thứ tự này chỉ có sau „deshalb”."
    }
   },
   {
    "id": "p2",
    "type": "choose",
    "skill": "Verb am Ende erkennen",
    "q": "Wir bleiben zu Hause, ___ es heute stark regnet.",
    "options": [
     "denn",
     "weil",
     "deshalb"
    ],
    "answer": 1,
    "explain": {
     "de": "„regnet“ steht am Satzende. Das Verb am Ende ist das Signal für „weil“; nach „denn“ stünde es auf Position 2.",
     "vi": "„regnet” ở cuối câu. Động từ ở cuối là dấu hiệu của „weil”; sau „denn” nó sẽ ở vị trí 2."
    }
   },
   {
    "id": "p3",
    "type": "choose",
    "skill": "denn erkennen",
    "q": "Ich bin müde, ___ ich habe schlecht geschlafen.",
    "options": [
     "weil",
     "denn",
     "deshalb"
    ],
    "answer": 1,
    "explain": {
     "de": "Nach der Lücke steht „ich habe“: Subjekt, dann Verb auf Position 2. Das passt nur zu „denn“. Mit „weil“ müsste „habe“ ans Ende.",
     "vi": "Sau chỗ trống là „ich habe”: chủ ngữ rồi động từ ở vị trí 2. Chỉ „denn” hợp. Với „weil” thì „habe” phải xuống cuối."
    }
   },
   {
    "id": "p4",
    "type": "choose",
    "skill": "Antwort auf Warum?",
    "q": "Warum kommst du zu spät? – ___ der Bus ausgefallen ist.",
    "options": [
     "Denn",
     "Weil",
     "Deshalb"
    ],
    "answer": 1,
    "explain": {
     "de": "Auf eine Warum-Frage antwortet man mit „weil“. Das Verb „ist“ steht am Ende, wie im Nebensatz üblich.",
     "vi": "Câu trả lời cho câu hỏi „Warum?” mở đầu bằng „weil”. Động từ „ist” đứng cuối như trong mệnh đề phụ."
    }
   },
   {
    "id": "p5",
    "type": "build",
    "skill": "weil-Satz bauen",
    "prompt": "Verbinde: „Ich lerne Deutsch.“ und „Ich möchte in Deutschland arbeiten.“ mit „weil“.",
    "chips": [
     "Ich lerne Deutsch,",
     "weil",
     "ich",
     "in Deutschland",
     "arbeiten",
     "möchte."
    ],
    "accepted": [
     "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte."
    ],
    "explain": {
     "de": "Nach „weil“ kommen Subjekt und Angaben, und das konjugierte Verb „möchte“ steht ganz am Ende. Der Infinitiv „arbeiten“ steht direkt davor.",
     "vi": "Sau „weil” là chủ ngữ và các thành phần khác, động từ chia „möchte” đứng cuối cùng. Động từ nguyên mẫu „arbeiten” đứng ngay trước nó."
    }
   },
   {
    "id": "p6",
    "type": "build",
    "skill": "deshalb-Satz bauen",
    "prompt": "„Ich möchte in Deutschland arbeiten.“ Setze die Folge mit „deshalb“ davor.",
    "chips": [
     "Deshalb",
     "lerne",
     "ich",
     "Deutsch."
    ],
    "accepted": [
     "Deshalb lerne ich Deutsch."
    ],
    "explain": {
     "de": "„Deshalb“ steht auf Position 1. Danach folgt sofort das Verb „lerne“, erst dann das Subjekt „ich“.",
     "vi": "„Deshalb” ở vị trí 1. Ngay sau đó là động từ „lerne”, rồi mới đến chủ ngữ „ich”."
    }
   },
   {
    "id": "p7",
    "type": "choose",
    "skill": "Fehler finden",
    "q": "Welcher Satz ist richtig?",
    "options": [
     "Wir bleiben zu Hause, weil es regnet heute stark.",
     "Wir bleiben zu Hause, weil es heute stark regnet.",
     "Wir bleiben zu Hause, weil regnet es heute stark."
    ],
    "answer": 1,
    "explain": {
     "de": "Nach „weil“ gehört das Verb „regnet“ ans Ende. In den anderen Sätzen steht es auf Position 2 oder direkt nach „weil“.",
     "vi": "Sau „weil” động từ „regnet” phải ở cuối. Hai câu kia đặt nó ở vị trí 2 hoặc ngay sau „weil”."
    }
   },
   {
    "id": "p8",
    "type": "choose",
    "skill": "Fehler finden",
    "q": "Welcher Satz ist richtig?",
    "options": [
     "Es ist spät. Deshalb wir gehen nach Hause.",
     "Es ist spät. Deshalb gehen wir nach Hause.",
     "Es ist spät. Wir deshalb gehen nach Hause."
    ],
    "answer": 1,
    "explain": {
     "de": "Nach „deshalb“ auf Position 1 muss das Verb „gehen“ auf Position 2 stehen, vor dem Subjekt „wir“.",
     "vi": "„deshalb” ở vị trí 1 nên động từ „gehen” phải ở vị trí 2, trước chủ ngữ „wir”."
    }
   },
   {
    "id": "p9",
    "type": "choose",
    "skill": "weil am Satzanfang",
    "q": "___ es heute stark regnet, bleiben wir zu Hause.",
    "options": [
     "Denn",
     "Weil",
     "Deshalb"
    ],
    "answer": 1,
    "explain": {
     "de": "Das Verb „regnet“ steht am Ende des ersten Teils, und hinter dem Komma folgt gleich „bleiben“. Das ist ein Nebensatz auf Position 1, und den leitet nur „weil“ ein.",
     "vi": "„regnet” ở cuối phần đầu và sau dấu phẩy là „bleiben” ngay. Đây là mệnh đề phụ ở vị trí 1, chỉ „weil” mở đầu được."
    }
   },
   {
    "id": "p10",
    "type": "choose",
    "skill": "Regel verstehen",
    "q": "Welche Aussage stimmt?",
    "options": [
     "Nach „denn“ steht das konjugierte Verb am Ende.",
     "Nach „weil“ steht das konjugierte Verb am Ende.",
     "Nach „deshalb“ steht das konjugierte Verb am Ende."
    ],
    "answer": 1,
    "explain": {
     "de": "Nur „weil“ macht einen Nebensatz, und im Nebensatz steht das konjugierte Verb am Ende. „denn“ lässt das Verb auf Position 2, „deshalb“ zieht es direkt hinter sich.",
     "vi": "Chỉ „weil” tạo mệnh đề phụ, trong đó động từ chia đứng cuối. „denn” giữ động từ ở vị trí 2, „deshalb” kéo nó ngay phía sau."
    }
   }
  ],
  "summary": [
   "denn: Das Verb bleibt auf Position 2.",
   "deshalb: Das Verb folgt direkt dahinter.",
   "weil: Das Verb springt ans Ende."
  ],
  "glossary": {
   "Position 1 und 2": {
    "de": "Position 1 ist das erste Satzglied, Position 2 ist das konjugierte Verb.",
    "example": "Wir (1) bleiben (2) zu Hause."
   },
   "Nebensatz": {
    "de": "Ein Satz, der nicht allein stehen kann.",
    "example": "…, weil es regnet."
   },
   "konjugiertes Verb": {
    "de": "Das Verb mit Personenendung.",
    "example": "ich lerne, er lernt"
   }
  }
 }
};
