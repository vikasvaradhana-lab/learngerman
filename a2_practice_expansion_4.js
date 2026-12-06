/* ============================================================
   A2 PRACTICE EXPANSION BUNDLE 4 (Goethe Deutsch A2)
   - 15 Fresh Reading Passages (Passages 61-75, Grand Total: 75)
   - 15 Fresh Interactive Listening Topics (Topics 61-75, Grand Total: 75 / 150 Dialogues)
   - 15 Fresh Writing Studio Tasks (Tasks 56-70: 8 SMS + 7 Emails, Grand Total: 70)
   - 45 Fresh Speaking Studio Sessions (15 Cue Cards + 15 Monologues with Malayalam + 15 Planning)
   ============================================================ */

(function() {
    "use strict";

    console.log("Loading A2 Practice Expansion Pack 4 (+15 Reading, +15 Listening, +15 Writing, +45 Speaking)...");

    /* ============================================================
       PART 1: 15 NEW READING PASSAGES (a2_read_61 to a2_read_75)
       ============================================================ */
    const NEW_A2_READING_PASSAGES_4 = [
    {
        "id": "a2_read_61",
        "title": "Apotheke am Markt: Nachtdienst & Rezeptservice",
        "titleEN": "Market Pharmacy: Night Duty & Prescription Service",
        "emoji": "💊",
        "type": "Aushang / Service-Info",
        "warmup": {
            "vocab": [
                {
                    "word": "der Notdienst",
                    "gender": "der",
                    "translation": "emergency duty",
                    "example": "Am Sonntag hat die Apotheke Notdienst.",
                    "exampleEN": "The pharmacy has emergency duty on Sunday."
                },
                {
                    "word": "das E-Rezept",
                    "gender": "das",
                    "translation": "electronic prescription",
                    "example": "Mit der Gesundheitskarte lösen Sie Ihr E-Rezept ein.",
                    "exampleEN": "You redeem your e-prescription with your health card."
                },
                {
                    "word": "der Botendienst",
                    "gender": "der",
                    "translation": "courier / delivery service",
                    "example": "Unser Botendienst liefert Medikamente bis 19 Uhr.",
                    "exampleEN": "Our delivery service delivers medicine until 7 PM."
                },
                {
                    "word": "die Gebühr",
                    "gender": "die",
                    "translation": "fee / charge",
                    "example": "Im Nachtdienst fällt eine kleine Gebühr an.",
                    "exampleEN": "A small fee applies during night duty."
                }
            ],
            "readingTip": "Achten Sie auf Öffnungszeiten, Telefonnummern und Kosten für den Botendienst.",
            "readingTipEN": "Pay attention to opening hours, phone numbers, and costs for the delivery service."
        },
        "text": "**Apotheke am Markt – Ihre Gesundheitsberatung**\nMarktplatz 4 · 80331 München · Tel: 089 / 44 12 90\n\n**Reguläre Öffnungszeiten:**\nMontag bis Freitag: 08:00 – 19:00 Uhr\nSamstag: 08:30 – 14:00 Uhr\n\n**E-Rezept per Gesundheitskarte oder App:**\nAb sofort können Sie Ihre verschreibungspflichtigen Medikamente ganz einfach mit Ihrer elektronischen Gesundheitskarte abholen. Falls ein Präparat nicht vorrätig ist, bestellen wir es innerhalb von drei Stunden nach.\n\n**Kostenloser Botendienst im Stadtgebiet:**\nSie sind krank und können das Haus nicht verlassen? Bestellen Sie bis 15:00 Uhr telefonisch oder über unsere Website – unser Fahrradkurier bringt Ihnen die Medikamente noch am selben Abend zwischen 17:30 und 20:00 Uhr kostenlos nach Hause.\n\n**Apotheken-Notdienst:**\nAußerhalb der regulären Zeiten und an Feiertagen finden Sie die nächstgelegene Notdienst-Apotheke im Schaukasten rechts neben dem Eingang oder unter der kostenlosen Rufnummer 0800 00 22 8 33. Bitte beachten Sie: Zwischen 20:00 und 06:00 Uhr wird gesetzlich eine Notdienstgebühr von 2,50 Euro erhoben.",
        "textEN": "Market Pharmacy – Your Health Advice\nMarktplatz 4 · 80331 Munich · Tel: 089 / 44 12 90\nRegular hours: Mon–Fri 08:00–19:00, Sat 08:30–14:00.\nE-Prescription: Pick up prescription medicine with your electronic health card. Out-of-stock items are ordered within 3 hours.\nFree delivery service: Order by 3 PM by phone or website; our bike courier delivers for free the same evening between 5:30 PM and 8:00 PM.\nEmergency duty: Check the display case right of the entrance or call 0800 00 22 8 33. Between 8 PM and 6 AM a statutory fee of €2.50 is charged.",
        "questions": [
            {
                "id": "a2_read_61_q1",
                "question": "Wann liefert der Fahrradkurier bestellte Medikamente nach Hause?",
                "questionEN": "When does the bike courier deliver ordered medicine to your home?",
                "options": [
                    "Immer am nächsten Morgen ab 08:00 Uhr.",
                    "Noch am selben Abend zwischen 17:30 und 20:00 Uhr, wenn man bis 15:00 Uhr bestellt.",
                    "Nur am Samstagvormittag zwischen 08:30 und 14:00 Uhr.",
                    "Innerhalb von drei Stunden rund um die Uhr."
                ],
                "correct": 1,
                "explanation": "Im Text steht: 'Bestellen Sie bis 15:00 Uhr ... bringt Ihnen die Medikamente noch am selben Abend zwischen 17:30 und 20:00 Uhr kostenlos nach Hause.'"
            },
            {
                "id": "a2_read_61_q2",
                "question": "Was kostet der Botendienst innerhalb des Stadtgebiets?",
                "questionEN": "How much does the delivery service within the city area cost?",
                "options": [
                    "Er ist komplett kostenlos.",
                    "2,50 Euro pro Lieferung.",
                    "3,00 Euro bei E-Rezepten.",
                    "5,00 Euro am Wochenende."
                ],
                "correct": 0,
                "explanation": "Der Abschnitt trägt die Überschrift 'Kostenloser Botendienst im Stadtgebiet'."
            },
            {
                "id": "a2_read_61_q3",
                "question": "Wann muss man eine gesetzliche Gebühr von 2,50 Euro bezahlen?",
                "questionEN": "When do you have to pay a statutory fee of 2.50 euros?",
                "options": [
                    "Bei jeder Bestellung per Website.",
                    "Wenn ein Medikament nachbestellt werden muss.",
                    "Wenn man den Notdienst zwischen 20:00 und 06:00 Uhr nutzt.",
                    "Wenn man am Samstag nach 12:00 Uhr kommt."
                ],
                "correct": 2,
                "explanation": "Im letzten Satz steht: 'Zwischen 20:00 und 06:00 Uhr wird gesetzlich eine Notdienstgebühr von 2,50 Euro erhoben.'"
            }
        ]
    },
    {
        "id": "a2_read_62",
        "title": "Hausordnung der Wohnanlage Grüner Weg",
        "titleEN": "House Rules of the Green Way Residential Complex",
        "emoji": "🏢",
        "type": "Hausordnung",
        "warmup": {
            "vocab": [
                {
                    "word": "die Ruhezeit",
                    "gender": "die",
                    "translation": "quiet hours",
                    "example": "Die mittägliche Ruhezeit gilt von 13 bis 15 Uhr.",
                    "exampleEN": "Midday quiet hours apply from 1 to 3 PM."
                },
                {
                    "word": "das Treppenhaus",
                    "gender": "das",
                    "translation": "stairwell / hallway",
                    "example": "Bitte stellen Sie keine Schuhe ins Treppenhaus.",
                    "exampleEN": "Please do not leave shoes in the stairwell."
                },
                {
                    "word": "die Wertstofftonne",
                    "gender": "die",
                    "translation": "recycling bin",
                    "example": "Plastikverpackungen gehören in die gelbe Wertstofftonne.",
                    "exampleEN": "Plastic packaging belongs in the yellow recycling bin."
                },
                {
                    "word": "der Kinderwagen",
                    "gender": "der",
                    "translation": "stroller / pram",
                    "example": "Für Kinderwagen gibt es einen eigenen Abstellraum.",
                    "exampleEN": "There is a separate storage room for strollers."
                }
            ],
            "readingTip": "Achten Sie auf Verbote, Uhrzeiten für Ruhezeiten und Regeln für Flure.",
            "readingTipEN": "Pay attention to prohibitions, quiet hours, and rules for hallways."
        },
        "text": "**Hausordnung – Wohnanlage Grüner Weg 12–18**\n\nLiebe Mieterinnen und Mieter,\nfür ein angenehmes Zusammenleben bitten wir um Beachtung folgender Regeln:\n\n1. **Ruhezeiten:**\n   Zimmerlautstärke gilt von **22:00 bis 06:00 Uhr** sowie während der Mittagsruhe von **13:00 bis 15:00 Uhr**. Sonn- und feiertags sind laute Arbeiten (z. B. Bohren, Hämmern, Rasenmähen) ganztägig untersagt.\n\n2. **Flure und Treppenhaus:**\n   Aus Brandschutzgründen müssen alle Flure und Treppen frei bleiben. Fahrräder, Schuhregale, Müllbeutel oder Möbel dürfen dort nicht abgestellt werden. Kinderwagen können im abgeschlossenen Raum im Erdgeschoss geparkt werden.\n\n3. **Grillen auf dem Balkon:**\n   Das Grillen mit Holzkohle ist wegen der Rauchentwicklung verboten. Elektrogrills sind bis 21:30 Uhr erlaubt.\n\n4. **Mülltrennung:**\n   Bitte trennen Sie Papier (blaue Tonne), Bioabfall (braune Tonne), Verpackungen (gelbe Tonne) und Restmüll (schwarze Tonne). Kartons müssen vor dem Einwerfen flach zusammengefaltet werden.",
        "textEN": "House Rules – Green Way 12–18\n1. Quiet hours: Room volume applies from 22:00 to 06:00 and midday 13:00 to 15:00. No loud work on Sundays and public holidays.\n2. Hallways & stairwell: Must remain clear for fire safety. No bikes, shoe racks, trash bags, or furniture. Strollers can be parked in the locked ground floor room.\n3. Grilling on the balcony: Charcoal grilling is forbidden due to smoke. Electric grills are allowed until 21:30.\n4. Waste separation: Blue = paper, brown = organic, yellow = packaging, black = residual. Cardboard boxes must be folded flat.",
        "questions": [
            {
                "id": "a2_read_62_q1",
                "question": "Was darf man im Treppenhaus auf keinen Fall abstellen?",
                "questionEN": "What must under no circumstances be placed in the stairwell?",
                "options": [
                    "Briefkästen der Hausverwaltung.",
                    "Fahrräder, Schuhregale oder Müllbeutel.",
                    "Fußmatten vor der Wohnungstür.",
                    "Blumenkästen auf dem eigenen Balkon."
                ],
                "correct": 1,
                "explanation": "Unter Punkt 2 steht: 'Fahrräder, Schuhregale, Müllbeutel oder Möbel dürfen dort nicht abgestellt werden.'"
            },
            {
                "id": "a2_read_62_q2",
                "question": "Wie darf man auf dem Balkon grillen?",
                "questionEN": "How are you allowed to grill on the balcony?",
                "options": [
                    "Mit einem Holzkohlegrill bis 22:00 Uhr.",
                    "Gar nicht, jeder Grill ist verboten.",
                    "Nur sonntags nachmittags.",
                    "Mit einem Elektrogrill bis 21:30 Uhr."
                ],
                "correct": 3,
                "explanation": "Unter Punkt 3 steht: 'Das Grillen mit Holzkohle ist ... verboten. Elektrogrills sind bis 21:30 Uhr erlaubt.'"
            },
            {
                "id": "a2_read_62_q3",
                "question": "Was muss man mit großen Pappkartons vor dem Wegwerfen machen?",
                "questionEN": "What must you do with large cardboard boxes before throwing them away?",
                "options": [
                    "Sie flach zusammenfalten.",
                    "Sie in die braune Tonne legen.",
                    "Sie neben die Mülltonnen stellen.",
                    "Sie mit Klebeband verschließen."
                ],
                "correct": 0,
                "explanation": "Unter Punkt 4 steht: 'Kartons müssen vor dem Einwerfen flach zusammengefaltet werden.'"
            }
        ]
    },
    {
        "id": "a2_read_63",
        "title": "Flohmarkt am Hafen: Standanmeldung & Tipps",
        "titleEN": "Harbor Flea Market: Booth Registration & Tips",
        "emoji": "🛍️",
        "type": "Veranstaltungshinweis",
        "warmup": {
            "vocab": [
                {
                    "word": "die Standgebühr",
                    "gender": "die",
                    "translation": "stall fee",
                    "example": "Die Standgebühr beträgt zehn Euro pro Meter.",
                    "exampleEN": "The stall fee is ten euros per meter."
                },
                {
                    "word": "der Aufbau",
                    "gender": "der",
                    "translation": "setup / assembly",
                    "example": "Der Aufbau beginnt am Samstag um 6 Uhr.",
                    "exampleEN": "Setup begins on Saturday at 6 AM."
                },
                {
                    "word": "gebraucht",
                    "gender": "adj",
                    "translation": "second-hand / used",
                    "example": "Hier werden nur gebrauchte Waren verkauft.",
                    "exampleEN": "Only second-hand goods are sold here."
                },
                {
                    "word": "die Überdachung",
                    "gender": "die",
                    "translation": "roof / canopy",
                    "example": "Bei Regen ist ein Pavillon als Überdachung praktisch.",
                    "exampleEN": "In rain, a pavilion as a canopy is practical."
                }
            ],
            "readingTip": "Prüfen Sie Uhrzeiten für Aufbau, erlaubte Waren und Preise pro Meter.",
            "readingTipEN": "Check setup times, permitted goods, and prices per meter."
        },
        "text": "**Großer Hafenkai-Flohmarkt – Jeden 1. Samstag im Monat**\n\nSie möchten Ihren Keller aufräumen und gut erhaltene Dinge verkaufen? Dann sichern Sie sich einen Standplatz beim beliebten Flohmarkt am alten Hafen!\n\n**Wichtige Informationen für Verkäufer:**\n*   **Verkaufszeit:** 08:00 bis 15:00 Uhr\n*   **Aufbau:** ab 06:30 Uhr möglich. Das Befahren der Promenade mit dem Auto zum Ausladen ist nur bis 07:45 Uhr erlaubt. Danach müssen die Fahrzeuge auf dem Parkplatz Nord abgestellt werden.\n*   **Standgebühr:** **9,- Euro pro laufendem Meter** (Mindestlänge: 2 Meter). Tische, Decken oder Pavillons müssen selbst mitgebracht werden.\n*   **Erlaubte Waren:** Ausschließlich gebrauchte Privatwaren wie Kleidung, Bücher, Geschirr, Spielzeug oder Schallplatten. Neuware und Lebensmittel sind nicht gestattet.\n\n**Anmeldung:**\nEine Reservierung vorab ist nur bei überdachten Plätzen nötig. Für normale Freiluft-Plätze kommen Sie einfach morgens ab 06:30 Uhr vorbei – unser Team weist Ihnen vor Ort einen Platz zu.",
        "textEN": "Large Harbor Quay Flea Market – Every 1st Saturday of the month\nSelling hours: 08:00 to 15:00.\nSetup: From 06:30. Driving onto the promenade to unload is allowed only until 07:45. Afterwards park at Parkplatz Nord.\nStall fee: €9 per running meter (minimum 2 meters). Bring your own tables, blankets, or pavilions.\nAllowed goods: Only used private items (clothes, books, dishes, toys, records). New goods and food are not allowed.\nRegistration: Advance reservation only needed for covered spots. For open-air spots, just arrive from 06:30.",
        "questions": [
            {
                "id": "a2_read_63_q1",
                "question": "Was kostet ein normaler Standplatz mit einer Länge von 3 Metern?",
                "questionEN": "How much does a regular stall with a length of 3 meters cost?",
                "options": [
                    "18 Euro.",
                    "27 Euro.",
                    "9 Euro.",
                    "30 Euro."
                ],
                "correct": 1,
                "explanation": "Die Standgebühr beträgt 9 Euro pro Meter. 3 Meter × 9 Euro = 27 Euro."
            },
            {
                "id": "a2_read_63_q2",
                "question": "Was darf man auf diesem Flohmarkt NICHT verkaufen?",
                "questionEN": "What are you NOT allowed to sell at this flea market?",
                "options": [
                    "Selbstgebackenen Kuchen und neue Handyhüllen.",
                    "Alte Bücher und Schallplatten.",
                    "Gebrauchte Kinderkleidung.",
                    "Geschirr und Spielzeug aus dem Keller."
                ],
                "correct": 0,
                "explanation": "Im Text steht: 'Neuware und Lebensmittel sind nicht gestattet.'"
            },
            {
                "id": "a2_read_63_q3",
                "question": "Bis wann darf man mit dem Auto zum Ausladen auf die Promenade fahren?",
                "questionEN": "Until when may you drive onto the promenade by car to unload?",
                "options": [
                    "Bis 08:00 Uhr.",
                    "Bis 15:00 Uhr.",
                    "Bis 07:45 Uhr.",
                    "Gar nicht, man muss immer am Parkplatz Nord ausladen."
                ],
                "correct": 2,
                "explanation": "Im Text steht: 'Das Befahren der Promenade mit dem Auto zum Ausladen ist nur bis 07:45 Uhr erlaubt.'"
            }
        ]
    },
    {
        "id": "a2_read_64",
        "title": "E-Mail vom Arbeitgeber: Sommerfest & Betriebsausflug",
        "titleEN": "Email from Employer: Summer Party & Company Outing",
        "emoji": "🥂",
        "type": "E-Mail",
        "warmup": {
            "vocab": [
                {
                    "word": "der Betriebsausflug",
                    "gender": "der",
                    "translation": "company outing",
                    "example": "Unser Betriebsausflug geht dieses Jahr an den See.",
                    "exampleEN": "Our company outing goes to the lake this year."
                },
                {
                    "word": "die Rückmeldung",
                    "gender": "die",
                    "translation": "feedback / RSVP",
                    "example": "Wir bitten um eine kurze Rückmeldung bis Freitag.",
                    "exampleEN": "We ask for a brief RSVP by Friday."
                },
                {
                    "word": "vegetarisch",
                    "gender": "adj",
                    "translation": "vegetarian",
                    "example": "Es gibt auch viele vegetarische Gerichte.",
                    "exampleEN": "There are also many vegetarian dishes."
                },
                {
                    "word": "der Reisebus",
                    "gender": "der",
                    "translation": "coach / tour bus",
                    "example": "Der Reisebus wartet vor dem Haupteingang.",
                    "exampleEN": "The coach is waiting in front of the main entrance."
                }
            ],
            "readingTip": "Beachten Sie Treffpunkt, Uhrzeit für die Abfahrt und die Frist für die Anmeldung.",
            "readingTipEN": "Note the meeting point, departure time, and registration deadline."
        },
        "text": "**Betreff: Einladung zum diesjährigen Betriebsausflug am 18. Juli**\n\nLiebe Kolleginnen und Kollegen,\n\nunser jährlicher Betriebsausflug steht vor der Tür! Am **Freitag, den 18. Juli**, möchten wir mit Ihnen gemeinsam einen entspannten Tag am Chiemsee verbringen.\n\n**Unser Programm:**\n*   **08:30 Uhr:** Gemeinsame Abfahrt mit zwei Reisebussen direkt vor dem Firmengebäude.\n*   **10:15 Uhr:** Schifffahrt zur Fraueninsel mit anschließendem kleinem Spaziergang.\n*   **13:00 Uhr:** Gemeinsames Mittagessen im Gasthof Seeblick (die Kosten für Essen und zwei alkoholfreie Getränke übernimmt die Firma).\n*   **16:00 Uhr:** Freizeit am Ufer – Tretbootfahren oder Kaffee trinken.\n*   **18:00 Uhr:** Rückfahrt nach München.\n\n**Wichtige Bitte:**\nBitte tragen Sie sich bis spätestens **Mittwoch, 2. Juli**, in die Liste im Intranet ein und geben Sie dort an, ob Sie ein normales, vegetarisches oder veganes Menü wünschen. Partner oder Kinder können leider aus Platzgründen nicht mitfahren.\n\nWir freuen uns auf einen schönen Tag mit Ihnen!\nHerzliche Grüße\nSabine Hartmann (Personalabteilung)",
        "textEN": "Subject: Invitation to this year's company outing on July 18\nDear Colleagues,\nOn Friday, July 18, we want to spend a relaxed day at Lake Chiemsee.\n08:30: Departure with two coaches in front of the company building.\n10:15: Boat trip to Fraueninsel.\n13:00: Lunch at Gasthof Seeblick (company pays for food and 2 non-alcoholic drinks).\n16:00: Free time at the shore.\n18:00: Return trip to Munich.\nPlease register in the intranet list by Wednesday, July 2 at the latest and indicate your menu preference (regular, vegetarian, vegan). Partners or children cannot join due to limited space.",
        "questions": [
            {
                "id": "a2_read_64_q1",
                "question": "Was bezahlt die Firma beim Mittagessen?",
                "questionEN": "What does the company pay for at lunch?",
                "options": [
                    "Nur die Schifffahrt, das Essen zahlt jeder selbst.",
                    "Das Essen und zwei alkoholfreie Getränke.",
                    "Alle Getränke inklusive Wein und Bier.",
                    "Die Miete für die Tretboote."
                ],
                "correct": 1,
                "explanation": "Im Programm steht bei 13:00 Uhr: 'die Kosten für Essen und zwei alkoholfreie Getränke übernimmt die Firma'."
            },
            {
                "id": "a2_read_64_q2",
                "question": "Dürfen Familienmitglieder mit zum Ausflug kommen?",
                "questionEN": "Are family members allowed to come on the outing?",
                "options": [
                    "Ja, aber nur Kinder unter 12 Jahren.",
                    "Ja, Partner zahlen 20 Euro extra.",
                    "Nein, wegen begrenzter Plätze können Partner und Kinder nicht mitfahren.",
                    "Nur zum Abendessen ab 18:00 Uhr."
                ],
                "correct": 2,
                "explanation": "In der E-Mail steht: 'Partner oder Kinder können leider aus Platzgründen nicht mitfahren.'"
            },
            {
                "id": "a2_read_64_q3",
                "question": "Bis wann müssen sich die Mitarbeiter anmelden?",
                "questionEN": "By when must employees register?",
                "options": [
                    "Bis Mittwoch, 2. Juli.",
                    "Am Morgen des 18. Juli direkt am Bus.",
                    "Bis Freitag, 18. Juli um 08:30 Uhr.",
                    "Eine Anmeldung ist nicht erforderlich."
                ],
                "correct": 0,
                "explanation": "Im Text steht: 'Bitte tragen Sie sich bis spätestens Mittwoch, 2. Juli, in die Liste im Intranet ein'."
            }
        ]
    },
    {
        "id": "a2_read_65",
        "title": "Fitnessstudio Kraftwerk: Probetraining & Tarifwechsel",
        "titleEN": "Kraftwerk Gym: Trial Workout & Plan Change",
        "emoji": "🏋️",
        "type": "Werbeflyer",
        "warmup": {
            "vocab": [
                {
                    "word": "das Probetraining",
                    "gender": "das",
                    "translation": "trial workout",
                    "example": "Das erste Probetraining ist unverbindlich.",
                    "exampleEN": "The first trial workout is non-binding."
                },
                {
                    "word": "die Laufzeit",
                    "gender": "die",
                    "translation": "contract duration",
                    "example": "Dieser Tarif hat eine Laufzeit von zwölf Monaten.",
                    "exampleEN": "This plan has a duration of twelve months."
                },
                {
                    "word": "die Kündigungsfrist",
                    "gender": "die",
                    "translation": "notice period",
                    "example": "Die Kündigungsfrist beträgt einen Monat.",
                    "exampleEN": "The notice period is one month."
                },
                {
                    "word": "das Handtuch",
                    "gender": "das",
                    "translation": "towel",
                    "example": "Beim Training ist ein großes Handtuch Pflicht.",
                    "exampleEN": "A large towel is mandatory during training."
                }
            ],
            "readingTip": "Vergleichen Sie die Preise und Vertragslaufzeiten der beiden Tarife.",
            "readingTipEN": "Compare the prices and contract durations of both plans."
        },
        "text": "**Fitnessstudio KRAFTWERK – Trainiere, wann du willst!**\n\nUnser Studio hat täglich von **06:00 bis 23:00 Uhr** für Sie geöffnet – auch an Sonn- und Feiertagen!\n\n**Unsere Tarife:**\n*   **Tarif Flex (monatlich kündbar):** **39,90 € / Monat**\n    Ideal für alle, die flexibel bleiben möchten. Inklusive aller Kraft- und Ausdauergeräte sowie der Duschbenutzung.\n*   **Tarif Smart (12 Monate Laufzeit):** **29,90 € / Monat**\n    Inklusive aller Geräte, über 40 Fitnesskurse pro Woche (Yoga, Zumba, Rückenfit) und kostenloser Mineralgetränke-Flatrate.\n\n**Einmalige Anmeldegebühr:** 25,- Euro (bei Anmeldung bis Ende des Monats entfällt diese Gebühr!).\n\n**Gratis Probetraining:**\nTesten Sie uns ganz unverbindlich! Bringen Sie einfach saubere Hallenschuhe, Sportkleidung und ein großes Handtuch mit. Ein Trainer erstellt kostenlos Ihren ersten Trainingsplan.",
        "textEN": "Kraftwerk Gym – Open daily 06:00–23:00, including Sundays & holidays.\nPlans:\n- Flex (monthly cancellable): €39.90/month. Includes strength & cardio machines and showers.\n- Smart (12-month term): €29.90/month. Includes all machines, 40+ weekly classes (Yoga, Zumba, Back Fit), and free mineral drink flatrate.\nRegistration fee: €25 (waived if registering by month-end).\nFree trial workout: Bring clean indoor shoes, sportswear, and a large towel.",
        "questions": [
            {
                "id": "a2_read_65_q1",
                "question": "Was ist nur im Tarif 'Smart' enthalten, aber nicht im Tarif 'Flex'?",
                "questionEN": "What is included only in the 'Smart' plan, and not in 'Flex'?",
                "options": [
                    "Die Nutzung der Duschen.",
                    "Kraft- und Ausdauergeräte.",
                    "Zutritt an Sonntagen.",
                    "Über 40 Fitnesskurse und die Mineralgetränke-Flatrate."
                ],
                "correct": 3,
                "explanation": "Beim Tarif Smart steht: 'über 40 Fitnesskurse pro Woche ... und kostenloser Mineralgetränke-Flatrate.'"
            },
            {
                "id": "a2_read_65_q2",
                "question": "Wann muss man die Anmeldegebühr von 25 Euro nicht bezahlen?",
                "questionEN": "When do you not have to pay the 25-euro registration fee?",
                "options": [
                    "Wenn man sich bis Ende des Monats anmeldet.",
                    "Wenn man nur am Vormittag trainiert.",
                    "Wenn man bereits ein eigenes Handtuch mitbringt.",
                    "Im Tarif Flex entfällt sie immer."
                ],
                "correct": 0,
                "explanation": "Im Text steht: '(bei Anmeldung bis Ende des Monats entfällt diese Gebühr!)'"
            },
            {
                "id": "a2_read_65_q3",
                "question": "Was muss man zum kostenlosen Probetraining mitbringen?",
                "questionEN": "What must you bring to the free trial workout?",
                "options": [
                    "25 Euro Kaution in bar.",
                    "Saubere Hallenschuhe, Sportkleidung und ein großes Handtuch.",
                    "Eine ärztliche Bescheinigung.",
                    "Eigene Mineralgetränke für den Trainer."
                ],
                "correct": 1,
                "explanation": "Im letzten Abschnitt steht: 'Bringen Sie einfach saubere Hallenschuhe, Sportkleidung und ein großes Handtuch mit.'"
            }
        ]
    },
    {
        "id": "a2_read_66",
        "title": "Kleinanzeige: Gebrauchtes Damenrad zu verkaufen",
        "titleEN": "Classified Ad: Used Ladies' Bike for Sale",
        "emoji": "🚲",
        "type": "Kleinanzeige",
        "warmup": {
            "vocab": [
                {
                    "word": "die Gangschaltung",
                    "gender": "die",
                    "translation": "gear shift",
                    "example": "Das Fahrrad hat eine 7-Gang-Schaltung.",
                    "exampleEN": "The bike has a 7-speed gear shift."
                },
                {
                    "word": "der Gepäckträger",
                    "gender": "der",
                    "translation": "luggage rack",
                    "example": "Auf dem Gepäckträger ist ein Korb montiert.",
                    "exampleEN": "A basket is mounted on the luggage rack."
                },
                {
                    "word": "die Probefahrt",
                    "gender": "die",
                    "translation": "test ride",
                    "example": "Eine kurze Probefahrt im Hof ist möglich.",
                    "exampleEN": "A short test ride in the yard is possible."
                },
                {
                    "word": "Verhandlungsbasis (VB)",
                    "gender": "die",
                    "translation": "negotiable price",
                    "example": "Der Preis von 180 Euro ist Verhandlungsbasis.",
                    "exampleEN": "The price of 180 euros is negotiable."
                }
            ],
            "readingTip": "Prüfen Sie Zustand, Zubehör und Abholbedingungen in Kleinanzeigen.",
            "readingTipEN": "Check condition, accessories, and pickup conditions in classified ads."
        },
        "text": "**Verkaufe gut erhaltenes City-Damenfahrrad (28 Zoll)**\n\nWegen Umzugs ins Ausland verkaufe ich mein zuverlässiges Stadtrad der Marke *Bergamont* in Dunkelgrün.\n\n**Technische Details:**\n*   Rahmengröße: 50 cm (ideal für Personen zwischen 1,62 m und 1,75 m)\n*   7-Gang-Nabenschaltung mit Rücktrittbremse und zwei Handbremsen\n*   Nabendynamo mit hellem LED-Licht vorne und hinten\n*   Bequemer Gelsattel und stabiler Fahrradkorb auf dem Gepäckträger\n\nDas Fahrrad wurde vor zwei Jahren neu gekauft, stand immer trocken im Keller und war im letzten Monat noch bei der Inspektion. Die Kette und beide Reifen sind fast wie neu. Ein stabiles Kettenschloss (mit zwei Schlüsseln) gebe ich kostenlos dazu.\n\n**Preis:** **190,- Euro (Verhandlungsbasis)**\nNur Selbstabholung in Köln-Ehrenfeld (Nähe U-Bahn Venloer Straße). Eine Probefahrt ist nach Terminabsprache abends ab 18:00 Uhr möglich. Bei Interesse schreiben Sie mir bitte eine Nachricht!",
        "textEN": "Selling well-maintained City Ladies' Bike (28 inch)\nDue to moving abroad, selling my reliable Bergamont city bike in dark green.\nDetails: Frame 50 cm (1.62–1.75 m), 7-speed hub gear with coaster brake and two hand brakes, hub dynamo with LED lights, gel saddle, basket on rack.\nBought 2 years ago, always kept dry in cellar, inspected last month. Chain & tires almost like new. Free chain lock with 2 keys.\nPrice: €190 (negotiable). Pickup only in Cologne-Ehrenfeld. Test ride possible after 6 PM by appointment.",
        "questions": [
            {
                "id": "a2_read_66_q1",
                "question": "Warum möchte die Verkäuferin das Fahrrad abgeben?",
                "questionEN": "Why does the seller want to sell the bike?",
                "options": [
                    "Weil die Gangschaltung kaputt ist.",
                    "Weil sie ins Ausland umzieht.",
                    "Weil sie ein neues E-Bike gekauft hat.",
                    "Weil im Keller kein Platz mehr ist."
                ],
                "correct": 1,
                "explanation": "Im ersten Satz steht: 'Wegen Umzugs ins Ausland verkaufe ich mein zuverlässiges Stadtrad...'"
            },
            {
                "id": "a2_read_66_q2",
                "question": "Was bekommt der Käufer kostenlos zum Fahrrad dazu?",
                "questionEN": "What does the buyer get for free with the bike?",
                "options": [
                    "Einen Fahrradhelm und eine Luftpumpe.",
                    "Eine kostenlose Lieferung nach Hause.",
                    "Einen zweiten Gelsattel.",
                    "Ein stabiles Kettenschloss mit zwei Schlüsseln."
                ],
                "correct": 3,
                "explanation": "Im Text steht: 'Ein stabiles Kettenschloss (mit zwei Schlüsseln) gebe ich kostenlos dazu.'"
            },
            {
                "id": "a2_read_66_q3",
                "question": "Wann kann man das Fahrrad Probe fahren?",
                "questionEN": "When can you test ride the bike?",
                "options": [
                    "Abends ab 18:00 Uhr nach Terminabsprache.",
                    "Jeden Tag vormittags zwischen 09:00 und 12:00 Uhr.",
                    "Nur am Sonntagmorgen.",
                    "Eine Probefahrt ist leider nicht möglich."
                ],
                "correct": 0,
                "explanation": "Am Ende steht: 'Eine Probefahrt ist nach Terminabsprache abends ab 18:00 Uhr möglich.'"
            }
        ]
    },
    {
        "id": "a2_read_67",
        "title": "Elternbrief der Grundschule: Wandertag im Oktober",
        "titleEN": "School Letter to Parents: Hiking Day in October",
        "emoji": "🎒",
        "type": "Elternbrief",
        "warmup": {
            "vocab": [
                {
                    "word": "der Wandertag",
                    "gender": "der",
                    "translation": "school hiking / excursion day",
                    "example": "Am Donnerstag macht unsere Klasse einen Wandertag.",
                    "exampleEN": "On Thursday our class is having a hiking day."
                },
                {
                    "word": "festes Schuhwerk",
                    "gender": "das",
                    "translation": "sturdy footwear",
                    "example": "Im Wald braucht man festes Schuhwerk.",
                    "exampleEN": "In the forest you need sturdy footwear."
                },
                {
                    "word": "die Einverständniserklärung",
                    "gender": "die",
                    "translation": "consent form",
                    "example": "Bitte unterschreiben Sie die Einverständniserklärung.",
                    "exampleEN": "Please sign the consent form."
                },
                {
                    "word": "die Verpflegung",
                    "gender": "die",
                    "translation": "food and drink / provisions",
                    "example": "Jedes Kind bringt seine Verpflegung selbst mit.",
                    "exampleEN": "Each child brings their own provisions."
                }
            ],
            "readingTip": "Achten Sie auf Abfahrtszeit, Ausrüstung und was die Kinder mitbringen müssen.",
            "readingTipEN": "Pay attention to departure time, gear, and what the children must bring."
        },
        "text": "**Grundschule Am Park – Klasse 3b**\nLiebe Eltern,\n\nam **Donnerstag, den 16. Oktober**, unternimmt unsere Klasse 3b einen gemeinsamen Herbst-Wandertag in den nahegelegenen Wildpark.\n\n**Ablauf:**\n*   Wir treffen uns pünktlich um **08:15 Uhr** auf dem Schulhof (bitte keine Verspätung, der Linienbus fährt um 08:28 Uhr ab!).\n*   Gegen 10:00 Uhr machen wir eine Führung bei den Hirschen und Wildschweinen.\n*   Die Rückkehr an der Schule ist für ca. **14:30 Uhr** geplant. Die Betreuung im Hort findet danach wie gewohnt statt.\n\n**Was Ihr Kind mitbringen sollte:**\n*   Wetterfeste Kleidung (Regenjacke) und **festes, wasserdichtes Schuhwerk**.\n*   Einen kleinen Rucksack mit ausreichend **Verpflegung** (belegte Brote, Obst) und mindestens einem Liter Wasser oder Tee.\n*   Bitte geben Sie Ihrem Kind **keine Süßigkeiten und kein Handy** mit!\n\nDer Eintritt und die Busfahrt kosten zusammen **7,50 Euro** pro Kind. Bitte geben Sie Ihrem Kind das Geld zusammen mit dem unterschriebenen Abschnitt bis spätestens Montag im Umschlag mit.",
        "textEN": "Am Park Primary School – Class 3b\nDear Parents, on Thursday Oct 16, Class 3b has an autumn hiking day to the wildlife park.\nMeet at 08:15 in the schoolyard (bus leaves at 08:28). Return around 14:30. After-school care continues as usual.\nBring: Weatherproof clothes, sturdy waterproof shoes, small backpack with sandwiches, fruit, and at least 1 liter of water/tea. Please NO sweets and NO mobile phones!\nCost: €7.50 for entry and bus. Send money with signed slip in an envelope by Monday.",
        "questions": [
            {
                "id": "a2_read_67_q1",
                "question": "Wann müssen die Kinder am Donnerstag auf dem Schulhof sein?",
                "questionEN": "When must the children be in the schoolyard on Thursday?",
                "options": [
                    "Um 08:28 Uhr.",
                    "Pünktlich um 08:15 Uhr.",
                    "Um 10:00 Uhr.",
                    "Erst um 14:30 Uhr."
                ],
                "correct": 1,
                "explanation": "Im Ablauf steht: 'Wir treffen uns pünktlich um 08:15 Uhr auf dem Schulhof'."
            },
            {
                "id": "a2_read_67_q2",
                "question": "Was dürfen die Kinder ausdrücklich NICHT mitnehmen?",
                "questionEN": "What are the children explicitly NOT allowed to bring?",
                "options": [
                    "Obst und belegte Brote.",
                    "Eine Regenjacke.",
                    "Süßigkeiten und ein Handy.",
                    "Einen kleinen Rucksack."
                ],
                "correct": 2,
                "explanation": "Im Text steht fett gedruckt: 'Bitte geben Sie Ihrem Kind keine Süßigkeiten und kein Handy mit!'"
            },
            {
                "id": "a2_read_67_q3",
                "question": "Wofür sind die 7,50 Euro gedacht?",
                "questionEN": "What is the 7.50 euros for?",
                "options": [
                    "Für den Eintritt in den Wildpark und die Busfahrt.",
                    "Für das Mittagessen im Restaurant.",
                    "Für die Betreuung im Hort am Nachmittag.",
                    "Für neue Wanderschuhe."
                ],
                "correct": 0,
                "explanation": "Im letzten Absatz steht: 'Der Eintritt und die Busfahrt kosten zusammen 7,50 Euro pro Kind.'"
            }
        ]
    },
    {
        "id": "a2_read_68",
        "title": "Stadtwerke Info: Wasserabstellung wegen Rohrarbeiten",
        "titleEN": "Municipal Utilities Info: Water Shutoff Due to Pipe Work",
        "emoji": "🚰",
        "type": "Mitteilung",
        "warmup": {
            "vocab": [
                {
                    "word": "die Wasserversorgung",
                    "gender": "die",
                    "translation": "water supply",
                    "example": "Die Wasserversorgung wird für vier Stunden unterbrochen.",
                    "exampleEN": "The water supply will be interrupted for four hours."
                },
                {
                    "word": "der Vorrat",
                    "gender": "der",
                    "translation": "supply / reserve",
                    "example": "Bitte legen Sie einen kleinen Wasservorrat an.",
                    "exampleEN": "Please store a small supply of water."
                },
                {
                    "word": "die Trübung",
                    "gender": "die",
                    "translation": "cloudiness / discoloration",
                    "example": "Eine leichte Trübung des Wassers ist ungefährlich.",
                    "exampleEN": "A slight cloudiness of the water is harmless."
                },
                {
                    "word": "die Waschmaschine",
                    "gender": "die",
                    "translation": "washing machine",
                    "example": "Schalten Sie die Waschmaschine während der Arbeit nicht ein.",
                    "exampleEN": "Do not turn on the washing machine during the work."
                }
            ],
            "readingTip": "Achten Sie auf Datum, Uhrzeit der Unterbrechung und Vorsichtsmaßnahmen.",
            "readingTipEN": "Pay attention to the date, shutoff times, and precautionary measures."
        },
        "text": "**Wichtige Kundeninformation Ihrer Stadtwerke**\n\nSehr geehrte Anwohnerinnen und Anwohner der **Bahnhofstraße 1 bis 35**,\n\naufgrund notwendiger Reparaturarbeiten an der Hauptwasserleitung muss die Wasserversorgung in Ihrem Straßenabschnitt am kommenden **Dienstag, den 21. Mai, in der Zeit von 09:00 bis 13:30 Uhr** vollständig abgestellt werden.\n\n**Bitte beachten Sie folgende Hinweise:**\n1. Füllen Sie sich rechtzeitig vor 09:00 Uhr einen ausreichenden Vorrat an Trink- und Brauchwasser in Eimer oder Töpfe ab.\n2. Lassen Sie während der Abstellzeit **alle Wasserhähne geschlossen** und schalten Sie keine Wasch- oder Spülmaschinen ein, um Schäden an den Geräten zu vermeiden.\n3. Nach Abschluss der Arbeiten kann es kurzzeitig zu einer leichten bräunlichen Verfärbung oder zu Luft im Leitungswasser kommen. Dies ist gesundheitlich völlig unbedenklich. Lassen Sie den Wasserhahn einfach ein bis zwei Minuten laufen, bis das Wasser wieder klar ist.\n\nBei Fragen erreichen Sie unseren Störungsdienst rund um die Uhr unter 0221 / 11 22 33.\nVielen Dank für Ihr Verständnis!",
        "textEN": "Important Customer Info from Municipal Utilities\nResidents of Bahnhofstraße 1–35:\nDue to pipe repairs, water will be shut off on Tuesday, May 21 from 09:00 to 13:30.\n1. Store sufficient drinking and utility water before 09:00.\n2. Keep all taps closed and do not run washing machines or dishwashers.\n3. Afterwards, brief brownish discoloration or air in pipes may occur; this is harmless. Run the tap for 1–2 minutes until clear.",
        "questions": [
            {
                "id": "a2_read_68_q1",
                "question": "Wie lange gibt es am Dienstag kein Wasser?",
                "questionEN": "How long will there be no water on Tuesday?",
                "options": [
                    "Den ganzen Tag von 06:00 bis 20:00 Uhr.",
                    "Von 09:00 bis 13:30 Uhr (4,5 Stunden).",
                    "Nur eine Stunde am Nachmittag.",
                    "Von Montagabend bis Dienstagmorgen."
                ],
                "correct": 1,
                "explanation": "Im Text steht: 'am kommenden Dienstag, den 21. Mai, in der Zeit von 09:00 bis 13:30 Uhr vollständig abgestellt'."
            },
            {
                "id": "a2_read_68_q2",
                "question": "Was soll man tun, wenn das Wasser nach der Reparatur leicht braun aussieht?",
                "questionEN": "What should you do if the water looks slightly brown after the repair?",
                "options": [
                    "Sofort einen Arzt rufen, weil es giftig ist.",
                    "Das Wasser abkochen und nicht zum Duschen nehmen.",
                    "Den Wasserhahn ein bis zwei Minuten laufen lassen, bis es klar ist.",
                    "Den Störungsdienst anrufen und einen Techniker bestellen."
                ],
                "correct": 2,
                "explanation": "Unter Punkt 3 steht: 'Dies ist gesundheitlich völlig unbedenklich. Lassen Sie den Wasserhahn einfach ein bis zwei Minuten laufen...'"
            },
            {
                "id": "a2_read_68_q3",
                "question": "Warum soll man während der Bauarbeiten die Waschmaschine nicht einschalten?",
                "questionEN": "Why should you not turn on the washing machine during the work?",
                "options": [
                    "Weil der Strom ebenfalls abgestellt wird.",
                    "Weil es zu laut für die Bauarbeiter ist.",
                    "Weil die Wäsche sonst zu teuer wird.",
                    "Um Schäden an den Geräten zu vermeiden."
                ],
                "correct": 3,
                "explanation": "Unter Punkt 2 steht: 'schalten Sie keine Wasch- oder Spülmaschinen ein, um Schäden an den Geräten zu vermeiden.'"
            }
        ]
    },
    {
        "id": "a2_read_69",
        "title": "Rezept & Kochkurs: Mediterrane Küche für Anfänger",
        "titleEN": "Recipe & Cooking Class: Mediterranean Cuisine for Beginners",
        "emoji": "🍝",
        "type": "Kursangebot",
        "warmup": {
            "vocab": [
                {
                    "word": "die Zutat",
                    "gender": "die",
                    "translation": "ingredient",
                    "example": "Alle frischen Zutaten sind im Preis enthalten.",
                    "exampleEN": "All fresh ingredients are included in the price."
                },
                {
                    "word": "die Schürze",
                    "gender": "die",
                    "translation": "apron",
                    "example": "Eine Kochschürze wird für den Abend ausgeliehen.",
                    "exampleEN": "A cooking apron is lent out for the evening."
                },
                {
                    "word": "die Allergie",
                    "gender": "die",
                    "translation": "allergy",
                    "example": "Bitte nennen Sie mögliche Allergien bei der Anmeldung.",
                    "exampleEN": "Please mention possible allergies when registering."
                },
                {
                    "word": "der Vorratsbehälter",
                    "gender": "der",
                    "translation": "storage container",
                    "example": "Bringen Sie Behälter für übrig gebliebenes Essen mit.",
                    "exampleEN": "Bring containers for leftover food."
                }
            ],
            "readingTip": "Prüfen Sie Kursgebühr, Teilnehmerzahl und was man selbst mitbringen muss.",
            "readingTipEN": "Check the course fee, number of participants, and what you need to bring yourself."
        },
        "text": "**Kochstudio Genuss – Abendkurs: Sommerliche Pasta & Antipasti**\n\nSie kochen gerne, möchten aber neue italienische Rezepte ohne großen Aufwand ausprobieren? In diesem dreistündigen Praxiskurs bereiten wir gemeinsam ein 3-Gänge-Menü zu: gegrilltes Gemüse mit Kräuteröl, hausgemachte Pasta mit frischer Tomatensauce und ein leichtes Tiramisu.\n\n*   **Termin:** Freitag, 12. Juni, 18:00 – 21:00 Uhr\n*   **Teilnehmerzahl:** maximal 10 Personen (mindestens 6 Personen)\n*   **Kursgebühr:** **58,- Euro** pro Person\n    Im Preis inbegriffen sind alle Bio-Zutaten, ein Begrüßungsgetränk, Mineralwasser, ein Glas Wein zum Essen sowie das gedruckte Rezeptheft für zu Hause.\n*   **Leihgabe:** Kochschürzen und scharfe Messer stellen wir Ihnen kostenlos zur Verfügung.\n\n**Bitte mitbringen:** Ein paar verschließbare Vorratsdosen, falls vom leckeren Essen etwas übrig bleibt, sowie bequeme Schuhe.\n**Hinweis:** Bitte teilen Sie uns Lebensmittelallergien oder Unverträglichkeiten mindestens drei Tage vor Kursbeginn mit.",
        "textEN": "Genuss Cooking Studio – Evening Course: Summer Pasta & Antipasti\n3-hour hands-on class: 3-course menu (grilled veggies, homemade pasta, tiramisu).\nDate: Friday, June 12, 18:00–21:00. Max 10 participants (min 6).\nFee: €58/person, including all organic ingredients, welcome drink, water, a glass of wine, and printed recipe booklet. Aprons and knives provided.\nBring: Closable food containers for leftovers and comfortable shoes.\nNote: Report food allergies at least 3 days in advance.",
        "questions": [
            {
                "id": "a2_read_69_q1",
                "question": "Was muss man in diesem Kochkurs extra bezahlen?",
                "questionEN": "What do you have to pay extra for in this cooking class?",
                "options": [
                    "Nichts, Zutaten, Rezeptheft und ein Glas Wein sind im Preis von 58 Euro enthalten.",
                    "Die Leihgebühr für die Kochschürze und das Messer.",
                    "Die Bio-Zutaten werden am Ende extra abgerechnet.",
                    "Das gedruckte Rezeptheft kostet 5 Euro."
                ],
                "correct": 0,
                "explanation": "Im Text steht: 'Im Preis inbegriffen sind alle Bio-Zutaten, ein Begrüßungsgetränk, Mineralwasser, ein Glas Wein ... sowie das gedruckte Rezeptheft' und Schürzen/Messer sind kostenlos."
            },
            {
                "id": "a2_read_69_q2",
                "question": "Was sollten die Teilnehmer selbst zum Kurs mitbringen?",
                "questionEN": "What should participants bring to the class themselves?",
                "options": [
                    "Ein eigenes scharfes Küchenmesser.",
                    "Verschließbare Vorratsdosen und bequeme Schuhe.",
                    "Frische Tomaten und Olivenöl.",
                    "Eine eigene Kochschürze."
                ],
                "correct": 1,
                "explanation": "Unter 'Bitte mitbringen' steht: 'Ein paar verschließbare Vorratsdosen ... sowie bequeme Schuhe.'"
            },
            {
                "id": "a2_read_69_q3",
                "question": "Wann muss man das Studio über eine Lebensmittelallergie informieren?",
                "questionEN": "When must you inform the studio about a food allergy?",
                "options": [
                    "Erst direkt um 18:00 Uhr zu Kursbeginn.",
                    "Eine Woche nach dem Kurs.",
                    "Mindestens drei Tage vor Kursbeginn.",
                    "Nur wenn mehr als 10 Personen teilnehmen."
                ],
                "correct": 2,
                "explanation": "Im Hinweis steht: 'Bitte teilen Sie uns Lebensmittelallergien ... mindestens drei Tage vor Kursbeginn mit.'"
            }
        ]
    },
    {
        "id": "a2_read_70",
        "title": "Bank-Mitteilung: Neue Öffnungszeiten & Geldautomat",
        "titleEN": "Bank Notice: New Opening Hours & ATM",
        "emoji": "🏦",
        "type": "Kundeninformation",
        "warmup": {
            "vocab": [
                {
                    "word": "die Beratung",
                    "gender": "die",
                    "translation": "consultation / advice",
                    "example": "Für eine Kreditberatung braucht man einen Termin.",
                    "exampleEN": "For loan advice you need an appointment."
                },
                {
                    "word": "der Kontoauszug",
                    "gender": "der",
                    "translation": "bank statement",
                    "example": "Kontoauszüge druckt man am Automaten im Foyer.",
                    "exampleEN": "You print bank statements at the machine in the foyer."
                },
                {
                    "word": "die Filiale",
                    "gender": "die",
                    "translation": "branch",
                    "example": "Unsere Filiale wird im Juli renoviert.",
                    "exampleEN": "Our branch is being renovated in July."
                },
                {
                    "word": "bargeldlos",
                    "gender": "adj",
                    "translation": "cashless",
                    "example": "Überweisungen erledigen Sie bequem am Terminal.",
                    "exampleEN": "You do transfers conveniently at the terminal."
                }
            ],
            "readingTip": "Unterscheiden Sie zwischen den Zeiten für das Service-Foyer und denen für persönliche Beratung.",
            "readingTipEN": "Distinguish between the hours for the service foyer and those for personal consultation."
        },
        "text": "**Volksbank West – Änderung der Servicezeiten ab 1. September**\n\nSehr geehrte Kundinnen und Kunden,\n\num unsere Beratungsqualität weiter zu verbessern, passen wir ab dem **1. September** die Öffnungszeiten unserer Filiale in der Lindenallee an:\n\n*   **Schalterservice (Ein- und Auszahlungen, Auskünfte):**\n    Montag, Dienstag, Donnerstag: 09:00 – 16:00 Uhr\n    Mittwoch und Freitag: 09:00 – 13:00 Uhr\n*   **Persönliche Finanzberatung (auch abends):**\n    Montag bis Freitag von **08:00 bis 19:30 Uhr** nach vorheriger Terminvereinbarung (telefonisch oder online).\n\n**24-Stunden-SB-Foyer:**\nUnser Selbstbedienungsbereich mit zwei Geldautomaten (Ein- und Auszahlung), Überweisungsterminal und Kontoauszugsdrucker bleibt für Sie rund um die Uhr mit Ihrer Girokarte zugänglich.\n\n**Wichtiger Sicherheitshinweis:** Bitte verdecken Sie bei der Eingabe Ihrer PIN immer die Tastatur und lassen Sie sich beim Abheben nicht ablenken.",
        "textEN": "Volksbank West – New Service Hours from Sept 1\nCounter service (deposits/withdrawals/inquiries): Mon, Tue, Thu 09:00–16:00; Wed, Fri 09:00–13:00.\nPersonal financial advice: Mon–Fri 08:00–19:30 by prior appointment.\n24-hour self-service foyer: Two ATMs (deposit & withdrawal), transfer terminal, and statement printer remain accessible 24/7 with your Girocard.\nSecurity note: Always cover the keypad when entering your PIN.",
        "questions": [
            {
                "id": "a2_read_70_q1",
                "question": "Wann hat der normale Schalterservice am Mittwoch geöffnet?",
                "questionEN": "When is the regular counter service open on Wednesday?",
                "options": [
                    "Von 09:00 bis 16:00 Uhr.",
                    "Von 08:00 bis 19:30 Uhr.",
                    "Am Mittwoch ist der Schalter geschlossen.",
                    "Von 09:00 bis 13:00 Uhr."
                ],
                "correct": 3,
                "explanation": "Beim Schalterservice steht: 'Mittwoch und Freitag: 09:00 – 13:00 Uhr'."
            },
            {
                "id": "a2_read_70_q2",
                "question": "Wie kann man um 18:30 Uhr ein persönliches Beratungsgespräch bekommen?",
                "questionEN": "How can you get a personal consultation at 6:30 PM?",
                "options": [
                    "Mit einer vorherigen Terminvereinbarung (telefonisch oder online).",
                    "Man geht einfach ohne Termin an den Schalter.",
                    "Das ist nicht möglich, die Bank schließt um 16:00 Uhr.",
                    "Nur am Geldautomaten im SB-Foyer."
                ],
                "correct": 0,
                "explanation": "Bei der Finanzberatung steht: 'Montag bis Freitag von 08:00 bis 19:30 Uhr nach vorheriger Terminvereinbarung'."
            },
            {
                "id": "a2_read_70_q3",
                "question": "Was braucht man, um nachts das SB-Foyer zu betreten?",
                "questionEN": "What do you need to enter the self-service foyer at night?",
                "options": [
                    "Einen Personalausweis.",
                    "Die Girokarte.",
                    "Einen Termin beim Berater.",
                    "Das SB-Foyer ist nachts geschlossen."
                ],
                "correct": 1,
                "explanation": "Im Text steht: 'bleibt für Sie rund um die Uhr mit Ihrer Girokarte zugänglich.'"
            }
        ]
    },
    {
        "id": "a2_read_71",
        "title": "Ferienwohnung Ostseeblick: Buchung & Anreise",
        "titleEN": "Holiday Apartment Baltic View: Booking & Arrival",
        "emoji": "🌊",
        "type": "Gästeinformation",
        "warmup": {
            "vocab": [
                {
                    "word": "die Endreinigung",
                    "gender": "die",
                    "translation": "final cleaning",
                    "example": "Die Endreinigung kostet einmalig 60 Euro.",
                    "exampleEN": "Final cleaning costs a one-time fee of 60 euros."
                },
                {
                    "word": "die Bettwäsche",
                    "gender": "die",
                    "translation": "bed linen",
                    "example": "Frische Bettwäsche liegt im Schrank bereit.",
                    "exampleEN": "Fresh bed linen is ready in the wardrobe."
                },
                {
                    "word": "die Kurtaxe",
                    "gender": "die",
                    "translation": "tourist / spa tax",
                    "example": "In vielen Kurorten zahlt man eine tägliche Kurtaxe.",
                    "exampleEN": "In many resort towns you pay a daily tourist tax."
                },
                {
                    "word": "der Schlüsselkasten",
                    "gender": "der",
                    "translation": "key lockbox",
                    "example": "Den Code für den Schlüsselkasten bekommen Sie per SMS.",
                    "exampleEN": "You receive the code for the key box via SMS."
                }
            ],
            "readingTip": "Achten Sie auf Check-in/Check-out-Zeiten und Zusatzkosten vor Ort.",
            "readingTipEN": "Pay attention to check-in/check-out times and extra costs on site."
        },
        "text": "**Herzlich willkommen in der Ferienwohnung 'Ostseeblick'!**\n\nLiebe Gäste, wir freuen uns auf Ihren Aufenthalt in Warnemünde. Hier finden Sie alle wichtigen Informationen für Ihre Anreise:\n\n*   **An- und Abreise:** Die Wohnung steht Ihnen am Anreisetag ab **15:00 Uhr** zur Verfügung. Am Abreisetag bitten wir Sie, die Wohnung bis spätestens **10:00 Uhr** besenrein zu verlassen.\n*   **Schlüsselübergabe:** Sie reisen flexibel an! Neben der Haustür befindet sich ein Schlüsselkasten. Den 4-stelligen Zahlencode senden wir Ihnen einen Tag vor Anreise per E-Mail.\n*   **Ausstattung:** Bettwäsche und Handtücher sind für bis zu 4 Personen inklusive. Ein kostenloser PKW-Stellplatz (Nr. 7) liegt direkt hinter dem Haus.\n*   **Zusatzkosten vor Ort:** Die einmalige Endreinigung beträgt **65,- Euro** (falls noch nicht überwiesen). Zudem erhebt die Stadt eine Kurtaxe von **2,20 Euro pro Erwachsenem und Tag** (Kinder unter 16 Jahren sind frei). Dafür erhalten Sie Ihre Gästekarte für kostenlosen Busverkehr in der Region.\n*   **Haustiere:** Hunde sind in dieser Wohnung leider nicht erlaubt.",
        "textEN": "Welcome to Holiday Apartment 'Ostseeblick' in Warnemünde!\nArrival from 15:00; departure by 10:00 (broom-clean).\nKey handover: Flexible via key lockbox next to the front door; 4-digit code sent by email 1 day before arrival.\nEquipment: Bed linen & towels for up to 4 people included; free parking space #7 behind the house.\nExtra costs: Final cleaning €65; tourist tax €2.20 per adult/day (children under 16 free) — includes guest card for free regional buses.\nPets: Dogs are not allowed.",
        "questions": [
            {
                "id": "a2_read_71_q1",
                "question": "Wie bekommen die Gäste den Wohnungsschlüssel?",
                "questionEN": "How do the guests get the apartment key?",
                "options": [
                    "Im Tourismusbüro am Bahnhof.",
                    "Per Post eine Woche vor dem Urlaub.",
                    "Aus einem Schlüsselkasten mit einem 4-stelligen Code.",
                    "Die Vermieterin wartet persönlich bis 15:00 Uhr."
                ],
                "correct": 2,
                "explanation": "Im Text steht: 'Neben der Haustür befindet sich ein Schlüsselkasten. Den 4-stelligen Zahlencode senden wir Ihnen einen Tag vor Anreise per E-Mail.'"
            },
            {
                "id": "a2_read_71_q2",
                "question": "Welchen Vorteil bietet die Kurtaxe?",
                "questionEN": "What advantage does the tourist tax offer?",
                "options": [
                    "Man bekommt ein kostenloses Frühstück im Café.",
                    "Man darf die Wohnung bis 14:00 Uhr behalten.",
                    "Hunde dürfen kostenlos mitgebracht werden.",
                    "Man erhält eine Gästekarte für kostenlosen Busverkehr in der Region."
                ],
                "correct": 3,
                "explanation": "Unter Zusatzkosten steht: 'Dafür erhalten Sie Ihre Gästekarte für kostenlosen Busverkehr in der Region.'"
            },
            {
                "id": "a2_read_71_q3",
                "question": "Wer muss keine Kurtaxe bezahlen?",
                "questionEN": "Who does not have to pay the tourist tax?",
                "options": [
                    "Kinder unter 16 Jahren.",
                    "Personen mit eigenem PKW.",
                    "Gäste, die kürzer als drei Tage bleiben.",
                    "Alle Personen über 60 Jahre."
                ],
                "correct": 0,
                "explanation": "Im Text steht: '(Kinder unter 16 Jahren sind frei)'."
            }
        ]
    },
    {
        "id": "a2_read_72",
        "title": "Krankenhaus-Besuchszeiten & Hygienehinweise",
        "titleEN": "Hospital Visiting Hours & Hygiene Guidelines",
        "emoji": "🏥",
        "type": "Besucherinfo",
        "warmup": {
            "vocab": [
                {
                    "word": "die Station",
                    "gender": "die",
                    "translation": "hospital ward",
                    "example": "Ihre Mutter liegt auf Station 4B.",
                    "exampleEN": "Your mother is on Ward 4B."
                },
                {
                    "word": "die Intensivstation",
                    "gender": "die",
                    "translation": "intensive care unit",
                    "example": "Auf der Intensivstation gelten strengere Zeiten.",
                    "exampleEN": "Stricter hours apply in the intensive care unit."
                },
                {
                    "word": "desinfizieren",
                    "gender": "verb",
                    "translation": "to disinfect",
                    "example": "Bitte desinfizieren Sie Ihre Hände am Eingang.",
                    "exampleEN": "Please disinfect your hands at the entrance."
                },
                {
                    "word": "die Schnittblumen",
                    "gender": "die (pl.)",
                    "translation": "cut flowers",
                    "example": "Schnittblumen in einer Vase sind erlaubt.",
                    "exampleEN": "Cut flowers in a vase are allowed."
                }
            ],
            "readingTip": "Achten Sie auf Unterschiede zwischen normalen Stationen und der Intensivstation.",
            "readingTipEN": "Pay attention to differences between regular wards and the intensive care unit."
        },
        "text": "**Städtisches Klinikum – Informationen für Besucherinnen und Besucher**\n\nHerzlich willkommen! Besuche tragen wesentlich zur schnellen Genesung unserer Patientinnen und Patienten bei. Bitte beachten Sie dabei folgende Regeln:\n\n*   **Allgemeine Besuchszeiten (Stationen 1 bis 6):**\n    Täglich von **14:00 bis 19:30 Uhr**. Pro Patient dürfen sich maximal zwei Besucher gleichzeitig im Zimmer aufhalten, um die Ruhe der Mitpatienten nicht zu stören.\n*   **Intensivstation:**\n    Besuche sind hier nur für engste Familienangehörige zwischen **16:00 und 18:00 Uhr** nach kurzer Anmeldung an der Stationstür möglich.\n*   **Hygiene & Gesundheit:**\n    Bitte nutzen Sie vor dem Betreten und beim Verlassen des Zimmers die Desinfektionsspender auf dem Flur. Wenn Sie selbst erkältet sind, Fieber oder Husten haben, verzichten Sie bitte zum Schutz der Patienten auf einen Besuch.\n*   **Blumen & Geschenke:**\n    Schnittblumen sind auf Normalstationen willkommen (Vasen stehen in der Stationsküche bereit). **Topfpflanzen mit Blumenerde sind aus hygienischen Gründen im gesamten Krankenhaus verboten.**",
        "textEN": "Municipal Hospital – Visitor Info\nGeneral visiting hours (Wards 1–6): Daily 14:00–19:30. Max 2 visitors at a time per patient.\nIntensive care: Closest family only, 16:00–18:00, after brief check-in at ward door.\nHygiene: Use hand sanitizer dispensers before entering and leaving. Do not visit if you have a cold, fever, or cough.\nFlowers: Cut flowers welcome on regular wards; potted plants with soil are forbidden throughout the hospital for hygiene reasons.",
        "questions": [
            {
                "id": "a2_read_72_q1",
                "question": "Wie viele Besucher dürfen gleichzeitig im Zimmer auf einer normalen Station sein?",
                "questionEN": "How many visitors may be in a regular ward room at the same time?",
                "options": [
                    "So viele wie möchten.",
                    "Maximal zwei Besucher pro Patient.",
                    "Nur eine Person pro Tag.",
                    "Maximal vier Besucher bis 18:00 Uhr."
                ],
                "correct": 1,
                "explanation": "Im Text steht: 'Pro Patient dürfen sich maximal zwei Besucher gleichzeitig im Zimmer aufhalten'."
            },
            {
                "id": "a2_read_72_q2",
                "question": "Welches Geschenk darf man NICHT ins Krankenhaus mitbringen?",
                "questionEN": "Which gift are you NOT allowed to bring to the hospital?",
                "options": [
                    "Einen Strauß Schnittblumen.",
                    "Eine Zeitschrift oder ein Buch.",
                    "Eine Topfpflanze mit Blumenerde.",
                    "Obst für den Patienten."
                ],
                "correct": 2,
                "explanation": "Im letzten Satz steht: 'Topfpflanzen mit Blumenerde sind aus hygienischen Gründen im gesamten Krankenhaus verboten.'"
            },
            {
                "id": "a2_read_72_q3",
                "question": "Wann darf man jemanden auf der Intensivstation besuchen?",
                "questionEN": "When may you visit someone in the intensive care unit?",
                "options": [
                    "Zwischen 16:00 und 18:00 Uhr als enger Familienangehöriger.",
                    "Täglich von 14:00 bis 19:30 Uhr.",
                    "Nur sonntags vormittags.",
                    "Rund um die Uhr ohne Anmeldung."
                ],
                "correct": 0,
                "explanation": "Bei Intensivstation steht: 'nur für engste Familienangehörige zwischen 16:00 und 18:00 Uhr'."
            }
        ]
    },
    {
        "id": "a2_read_73",
        "title": "Bahn-Durchsage & Baustelleninfo: Schienenersatzverkehr",
        "titleEN": "Train Notice & Construction Info: Rail Replacement Bus",
        "emoji": "🚌",
        "type": "Verkehrsmeldung",
        "warmup": {
            "vocab": [
                {
                    "word": "der Schienenersatzverkehr (SEV)",
                    "gender": "der",
                    "translation": "rail replacement bus service",
                    "example": "Wegen Gleisarbeiten fährt ein Schienenersatzverkehr.",
                    "exampleEN": "Due to track work, a rail replacement bus is running."
                },
                {
                    "word": "die Umleitung",
                    "gender": "die",
                    "translation": "detour / diversion",
                    "example": "Die Fahrt dauert wegen der Umleitung länger.",
                    "exampleEN": "The trip takes longer due to the detour."
                },
                {
                    "word": "die Fahrradmitnahme",
                    "gender": "die",
                    "translation": "bringing bicycles on board",
                    "example": "Im Ersatzbus ist die Fahrradmitnahme nicht möglich.",
                    "exampleEN": "Bringing bicycles on the replacement bus is not possible."
                },
                {
                    "word": "der Vorplatz",
                    "gender": "der",
                    "translation": "forecourt / square in front",
                    "example": "Der Bus hält direkt auf dem Bahnhofsvorplatz.",
                    "exampleEN": "The bus stops directly on the station forecourt."
                }
            ],
            "readingTip": "Beachten Sie die Abfahrtsorte der Ersatzbusse und die verlängerte Fahrzeit.",
            "readingTipEN": "Note the departure points of the replacement buses and the extended travel time."
        },
        "text": "**Fahrgastinformation: Gleisbauarbeiten auf der Strecke S3 (10.–14. November)**\n\nSehr geehrte Fahrgäste,\n\nwegen dringender Reparaturen an den Schienen wird die S-Bahn-Linie S3 zwischen **Hauptbahnhof** und **Flughafen Süd** von **Montag, 10. November (04:00 Uhr) bis Freitag, 14. November (22:00 Uhr)** komplett gesperrt.\n\n**So kommen Sie ans Ziel:**\n*   Zwischen beiden Bahnhöfen verkehren alle **15 Minuten** moderne Gelenkbusse als Schienenersatzverkehr (SEV).\n*   **Abfahrt am Hauptbahnhof:** Bussteig 4 auf dem nördlichen Bahnhofsvorplatz (lila Beschilderung 'SEV S3').\n*   **Fahrzeit:** Rechnen Sie bitte mit einer um **20 Minuten längeren Reisezeit** (Gesamtdauer ca. 45 Minuten statt 25 Minuten).\n*   **Wichtiger Hinweis:** In den Ersatzbussen ist die Mitnahme von Fahrrädern leider **nicht möglich**. Rollstühle und Kinderwagen werden selbstverständlich befördert. Ihr reguläres S-Bahn-Ticket gilt auch im SEV-Bus.",
        "textEN": "Passenger Info: Track Work on Line S3 (Nov 10–14)\nS3 closed between Hauptbahnhof and Airport South from Mon Nov 10 (04:00) to Fri Nov 14 (22:00).\nReplacement buses (SEV) run every 15 minutes.\nDeparture at Hauptbahnhof: Bus bay 4 on northern forecourt (purple 'SEV S3' signs).\nTravel time: 20 minutes longer (approx. 45 min instead of 25 min).\nNote: Bicycles cannot be taken on replacement buses; wheelchairs and strollers are transported. Regular S-Bahn ticket is valid.",
        "questions": [
            {
                "id": "a2_read_73_q1",
                "question": "Wie oft fahren die Ersatzbusse zwischen Hauptbahnhof und Flughafen Süd?",
                "questionEN": "How often do the replacement buses run between Central Station and Airport South?",
                "options": [
                    "Einmal pro Stunde.",
                    "Alle 30 Minuten.",
                    "Nur morgens und abends.",
                    "Alle 15 Minuten."
                ],
                "correct": 3,
                "explanation": "Im Text steht: 'verkehren alle 15 Minuten moderne Gelenkbusse als Schienenersatzverkehr'."
            },
            {
                "id": "a2_read_73_q2",
                "question": "Was darf man in den Ersatzbussen NICHT mitnehmen?",
                "questionEN": "What are you NOT allowed to bring on the replacement buses?",
                "options": [
                    "Fahrräder.",
                    "Kinderwagen.",
                    "Rollstühle.",
                    "Normale S-Bahn-Tickets."
                ],
                "correct": 0,
                "explanation": "Im Hinweis steht: 'In den Ersatzbussen ist die Mitnahme von Fahrrädern leider nicht möglich.'"
            },
            {
                "id": "a2_read_73_q3",
                "question": "Wie lange dauert die Fahrt mit dem Bus ungefähr?",
                "questionEN": "Roughly how long does the bus trip take?",
                "options": [
                    "20 Minuten.",
                    "Etwa 45 Minuten.",
                    "25 Minuten.",
                    "Eine Stunde."
                ],
                "correct": 1,
                "explanation": "Unter Fahrzeit steht: '(Gesamtdauer ca. 45 Minuten statt 25 Minuten)'."
            }
        ]
    },
    {
        "id": "a2_read_74",
        "title": "Kleingartenverein Sonnenschein: Sommerregeln",
        "titleEN": "Allotment Garden Association Sunshine: Summer Rules",
        "emoji": "🌻",
        "type": "Vereinsrundbrief",
        "warmup": {
            "vocab": [
                {
                    "word": "der Rasenmäher",
                    "gender": "der",
                    "translation": "lawnmower",
                    "example": "Den Rasenmäher darf man am Sonntag nicht benutzen.",
                    "exampleEN": "You may not use the lawnmower on Sunday."
                },
                {
                    "word": "die Hecke",
                    "gender": "die",
                    "translation": "hedge",
                    "example": "Die Hecke am Weg muss regelmäßig geschnitten werden.",
                    "exampleEN": "The hedge along the path must be trimmed regularly."
                },
                {
                    "word": "das Unkraut",
                    "gender": "das",
                    "translation": "weeds",
                    "example": "Bitte entfernen Sie das Unkraut ohne Chemie.",
                    "exampleEN": "Please remove the weeds without chemicals."
                },
                {
                    "word": "die Wasseruhr",
                    "gender": "die",
                    "translation": "water meter",
                    "example": "Im Herbst wird jede Wasseruhr abgelesen.",
                    "exampleEN": "In autumn every water meter is read."
                }
            ],
            "readingTip": "Prüfen Sie die erlaubten Zeiten zum Rasenmähen und Regeln zum Wasserverbrauch.",
            "readingTipEN": "Check the permitted times for mowing and rules on water consumption."
        },
        "text": "**Rundbrief an alle Mitglieder – Kleingartenverein Sonnenschein e. V.**\n\nLiebe Gartenfreundinnen und Gartenfreunde,\n\nder Sommer steht in voller Blüte! Damit wir uns alle in unserer Anlage wohlfühlen, erinnern wir an drei wichtige Punkte:\n\n1. **Lärmschutz & Rasenmähen:**\n   Elektrische und benzinbetriebene Gartengeräte dürfen nur **montags bis samstags von 08:00 bis 12:30 Uhr** sowie von **15:00 bis 19:00 Uhr** benutzt werden. In der Mittagszeit (12:30–15:00 Uhr) und am gesamten Sonntag herrscht strikte Ruhe.\n\n2. **Heckenpflege:**\n   Bitte schneiden Sie Ihre Hecken an den Hauptwegen bis zum **30. Juni** so zurück, dass sie nicht in die Gehwege ragen (maximale Höhe: 1,20 Meter).\n\n3. **Gießwasser sparen:**\n   Wegen der Trockenheit bitten wir Sie, Beete und Blumen möglichst früh morgens (vor 09:00 Uhr) oder spät abends (ab 20:00 Uhr) zu gießen. So verdunstet weniger Wasser. Die Benutzung von Rasensprengern ist bis auf Weiteres nicht erlaubt.\n\nAm **Samstag, 25. Juli ab 17:00 Uhr**, laden wir herzlich zum gemeinsamen Grillabend am Vereinshaus ein!",
        "textEN": "Newsletter – Allotment Garden Association Sunshine\n1. Noise & mowing: Electric/petrol tools allowed Mon–Sat 08:00–12:30 and 15:00–19:00. Strict quiet 12:30–15:00 and all Sunday.\n2. Hedge care: Trim hedges along main paths by June 30 so they don't overhang (max height 1.20 m).\n3. Saving water: Water beds early morning (before 09:00) or late evening (after 20:00). Lawn sprinklers are currently not allowed.\nBBQ evening at the clubhouse on Saturday July 25 from 17:00.",
        "questions": [
            {
                "id": "a2_read_74_q1",
                "question": "Wann darf man samstags nachmittags den Rasen mähen?",
                "questionEN": "When are you allowed to mow the lawn on Saturday afternoons?",
                "options": [
                    "Schon ab 13:00 Uhr.",
                    "Samstags ist das Rasenmähen ganz verboten.",
                    "Von 15:00 bis 19:00 Uhr.",
                    "Bis 21:00 Uhr abends."
                ],
                "correct": 2,
                "explanation": "Unter Punkt 1 steht: 'montags bis samstags von 08:00 bis 12:30 Uhr sowie von 15:00 bis 19:00 Uhr'."
            },
            {
                "id": "a2_read_74_q2",
                "question": "Was ist wegen der Trockenheit momentan verboten?",
                "questionEN": "What is currently forbidden due to the dryness?",
                "options": [
                    "Das Gießen der Blumen am Abend.",
                    "Das Schneiden von Hecken.",
                    "Das Grillen am Vereinshaus.",
                    "Die Benutzung von Rasensprengern."
                ],
                "correct": 3,
                "explanation": "Unter Punkt 3 steht: 'Die Benutzung von Rasensprengern ist bis auf Weiteres nicht erlaubt.'"
            },
            {
                "id": "a2_read_74_q3",
                "question": "Wie hoch dürfen die Hecken an den Hauptwegen maximal sein?",
                "questionEN": "What is the maximum height allowed for hedges along the main paths?",
                "options": [
                    "1,20 Meter.",
                    "1,50 Meter.",
                    "2,00 Meter.",
                    "0,80 Meter."
                ],
                "correct": 0,
                "explanation": "Unter Punkt 2 steht: '(maximale Höhe: 1,20 Meter)'."
            }
        ]
    },
    {
        "id": "a2_read_75",
        "title": "Online-Bestellung: Rücksendung & Umtausch",
        "titleEN": "Online Order: Return & Exchange",
        "emoji": "📦",
        "type": "Kundenservice-Info",
        "warmup": {
            "vocab": [
                {
                    "word": "die Rücksendung",
                    "gender": "die",
                    "translation": "return shipment",
                    "example": "Die Rücksendung ist innerhalb von 30 Tagen gratis.",
                    "exampleEN": "Return shipping is free within 30 days."
                },
                {
                    "word": "das Etikett",
                    "gender": "das",
                    "translation": "label / tag",
                    "example": "Bitte entfernen Sie das Preisetikett nicht.",
                    "exampleEN": "Please do not remove the price tag."
                },
                {
                    "word": "die Erstattung",
                    "gender": "die",
                    "translation": "refund",
                    "example": "Die Erstattung erfolgt auf Ihr Bankkonto.",
                    "exampleEN": "The refund is made to your bank account."
                },
                {
                    "word": "der Paketshop",
                    "gender": "der",
                    "translation": "parcel shop",
                    "example": "Geben Sie das Paket im nächsten Paketshop ab.",
                    "exampleEN": "Drop off the parcel at the nearest parcel shop."
                }
            ],
            "readingTip": "Achten Sie auf Fristen für Rücksendungen und wie man das Rücksende-Etikett bekommt.",
            "readingTipEN": "Pay attention to return deadlines and how to get the return label."
        },
        "text": "**Modehaus Nord – Anleitung für Ihre Rücksendung**\n\nEin bestellter Artikel passt nicht oder gefällt Ihnen nicht? Kein Problem – bei uns haben Sie **30 Tage Rückgaberecht** ab Erhalt der Ware!\n\n**So funktioniert die kostenlose Rücksendung in 3 Schritten:**\n1. **Online anmelden:** Loggen Sie sich in Ihrem Kundenkonto unter *'Meine Bestellungen'* ein, wählen Sie die Artikel aus und geben Sie einen kurzen Rücksendegrund an.\n2. **Etikett drucken oder QR-Code nutzen:** Laden Sie den kostenlosen DHL-Retourenschein herunter. Sie haben keinen Drucker? Zeigen Sie einfach den **QR-Code** auf Ihrem Smartphone direkt in einer DHL-Filiale oder einem Paketshop vor – das Etikett wird dort für Sie ausgedruckt.\n3. **Verpacken:** Legen Sie die ungetragene Ware mit allen Originaletiketten in das Paket und geben Sie es innerhalb von 7 Tagen ab.\n\n**Rückerstattung & Umtausch:**\nSobald Ihr Paket in unserem Lager geprüft wurde (ca. 3–5 Werktage), erstatten wir den Kaufbetrag automatisch über Ihre ursprüngliche Zahlungsart. Ein direkter Umtausch in eine andere Größe ist aus technischen Gründen leider nicht möglich – bitte bestellen Sie die gewünschte Größe einfach neu.",
        "textEN": "Modehaus Nord – Return Instructions\n30-day return right from receipt.\n3 steps:\n1. Register online under 'My Orders' and state a brief return reason.\n2. Print DHL return label or show the QR code on your smartphone at a DHL branch/parcel shop.\n3. Pack unworn items with original tags and drop off within 7 days.\nRefunds take 3–5 business days via original payment method. Direct exchange for another size is not possible; please place a new order.",
        "questions": [
            {
                "id": "a2_read_75_q1",
                "question": "Was kann man tun, wenn man zu Hause keinen Drucker hat?",
                "questionEN": "What can you do if you do not have a printer at home?",
                "options": [
                    "Man muss das Paket persönlich in Hamburg abgeben.",
                    "Man zeigt den QR-Code auf dem Handy in der DHL-Filiale vor.",
                    "Man schreibt die Adresse mit der Hand auf den Karton und zahlt selbst.",
                    "Ohne Drucker ist eine Rücksendung leider nicht möglich."
                ],
                "correct": 1,
                "explanation": "Unter Schritt 2 steht: 'Zeigen Sie einfach den QR-Code auf Ihrem Smartphone direkt in einer DHL-Filiale oder einem Paketshop vor'."
            },
            {
                "id": "a2_read_75_q2",
                "question": "Was muss man tun, wenn man ein T-Shirt lieber in Größe L statt M möchte?",
                "questionEN": "What must you do if you prefer a T-shirt in size L instead of M?",
                "options": [
                    "Auf dem Retourenschein einfach 'Größe L' ankreuzen.",
                    "Beim Kundenservice anrufen und das Paket tauschen lassen.",
                    "Die Größe M zurücksenden und Größe L einfach neu bestellen.",
                    "Zwei Wochen warten, bis Größe L automatisch geliefert wird."
                ],
                "correct": 2,
                "explanation": "Im letzten Satz steht: 'Ein direkter Umtausch ... ist leider nicht möglich – bitte bestellen Sie die gewünschte Größe einfach neu.'"
            },
            {
                "id": "a2_read_75_q3",
                "question": "Wie lange dauert die Erstattung nach Prüfung des Pakets im Lager?",
                "questionEN": "How long does the refund take after the parcel is checked in the warehouse?",
                "options": [
                    "Etwa 3 bis 5 Werktage.",
                    "Mindestens 30 Tage.",
                    "Sofort bei Abgabe im Paketshop.",
                    "Genau 14 Kalendertage."
                ],
                "correct": 0,
                "explanation": "Im Text steht: 'Sobald Ihr Paket in unserem Lager geprüft wurde (ca. 3–5 Werktage), erstatten wir den Kaufbetrag automatisch'."
            }
        ]
    }
];

    /* ============================================================
       PART 2: 15 NEW INTERACTIVE HOEREN TOPICS (Topics 61 to 75)
       ============================================================ */
    const NEW_A2_HOEREN_TOPICS_4 = {
    "apotheke_notdienst": {
        "title": "Apotheke & Rezeptberatung",
        "titleEN": "Pharmacy & Prescription Advice",
        "emoji": "💊",
        "warmup": {
            "vocab": [
                {
                    "word": "das Rezept",
                    "gender": "das",
                    "translation": "prescription",
                    "example": "Haben Sie ein Rezept vom Arzt?",
                    "exampleEN": "Do you have a prescription from the doctor?"
                },
                {
                    "word": "die Tablette",
                    "gender": "die",
                    "translation": "tablet / pill",
                    "example": "Nehmen Sie morgens eine Tablette.",
                    "exampleEN": "Take one tablet in the morning."
                },
                {
                    "word": "der Hustensaft",
                    "gender": "der",
                    "translation": "cough syrup",
                    "example": "Dieser Hustensaft hilft bei Reizhusten.",
                    "exampleEN": "This cough syrup helps with dry cough."
                },
                {
                    "word": "die Nebenwirkung",
                    "gender": "die",
                    "translation": "side effect",
                    "example": "Das Medikament hat kaum Nebenwirkungen.",
                    "exampleEN": "The medication has hardly any side effects."
                },
                {
                    "word": "die Zuzahlung",
                    "gender": "die",
                    "translation": "co-payment",
                    "example": "Die gesetzliche Zuzahlung beträgt 5 Euro.",
                    "exampleEN": "The statutory co-payment is 5 euros."
                }
            ],
            "phrases": [
                {
                    "de": "Wie oft muss ich diese Tropfen einnehmen?",
                    "en": "How often do I need to take these drops?"
                },
                {
                    "de": "Soll man das Medikament vor oder nach dem Essen nehmen?",
                    "en": "Should you take the medication before or after eating?"
                },
                {
                    "de": "Haben Sie etwas Pflanzliches gegen Halsschmerzen?",
                    "en": "Do you have something herbal for a sore throat?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_apo3_1",
                "title": "E-Rezept einlösen",
                "titleEN": "Redeeming an E-Prescription",
                "script": "Guten Tag, wie kann ich Ihnen helfen? - Guten Tag. Mein Arzt hat mir heute Morgen ein E-Rezept für Antibiotika ausgestellt. Hier ist meine Gesundheitskarte. - Einen Moment bitte, ich lese die Karte ein. Ja, ich sehe das Rezept. Wir haben die Packung direkt da. Nehmen Sie bitte alle acht Stunden eine Tablette mit viel Wasser ein. - Muss ich dazu etwas essen? - Ja, am besten nehmen Sie die Tablette nach einer Mahlzeit, das schont den Magen. Die Zuzahlung beträgt fünf Euro.",
                "translation": "Good day, how can I help you? - Good day. My doctor issued me an e-prescription for antibiotics this morning. Here is my health card. - One moment please, I'll scan the card. Yes, I see the prescription. We have the pack right here. Please take one tablet every eight hours with plenty of water. - Do I need to eat something with it? - Yes, it's best to take the tablet after a meal, that is gentle on the stomach. The co-payment is five euros.",
                "vocabSupport": [
                    {
                        "word": "einlesen",
                        "translation": "to scan / read in"
                    },
                    {
                        "word": "schonen",
                        "translation": "to protect / go easy on"
                    },
                    {
                        "word": "die Mahlzeit",
                        "translation": "meal"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Kundin soll alle _____ Stunden eine Tablette einnehmen.",
                    "sentenceEN": "The customer should take one tablet every _____ hours.",
                    "target": "acht",
                    "options": [
                        "acht",
                        "vier",
                        "zwölf"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie noch Fragen zur Einnahme der Tabletten?",
                    "speaker1EN": "Do you have any more questions about taking the tablets?",
                    "options": [
                        "Ja, darf ich währenddessen Sport im Park machen?",
                        "Danke, jetzt ist alles klar. Ich zahle die fünf Euro mit Karte.",
                        "Nein, ich möchte lieber ein neues Fahrrad kaufen."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Die Kundin muss für das Rezept fünf Euro zuzahlen.",
                    "statementEN": "The customer has to pay a five-euro co-payment for the prescription.",
                    "correct": true,
                    "explanation": "Richtig: Die Apothekerin sagt: 'Die Zuzahlung beträgt fünf Euro.'"
                }
            },
            {
                "id": "a2_hoer_apo3_2",
                "title": "Beratung bei Erkältung",
                "titleEN": "Advice for a Cold",
                "script": "Hallo, ich suche ein Mittel gegen starken Husten und Schnupfen, besonders für die Nacht. - Gerne! Haben Sie auch Fieber? - Nein, kein Fieber, aber ich kann wegen des Hustens kaum schlafen. - Dann empfehle ich Ihnen diesen pflanzlichen Hustensaft mit Thymian sowie ein mildes Nasenspray. Den Saft nehmen Sie dreimal täglich nach den Mahlzeiten. Das Nasenspray sollten Sie aber höchstens sieben Tage lang benutzen.",
                "translation": "Hello, I am looking for a remedy for a bad cough and runny nose, especially for the night. - Gladly! Do you also have a fever? - No, no fever, but I can barely sleep because of the cough. - Then I recommend this herbal cough syrup with thyme and a mild nasal spray. Take the syrup three times daily after meals. However, you should use the nasal spray for at most seven days.",
                "vocabSupport": [
                    {
                        "word": "der Schnupfen",
                        "translation": "runny nose / cold"
                    },
                    {
                        "word": "pflanzlich",
                        "translation": "herbal / plant-based"
                    },
                    {
                        "word": "höchstens",
                        "translation": "at most"
                    }
                ],
                "fillBlank": {
                    "sentence": "Das Nasenspray darf man höchstens _____ Tage lang benutzen.",
                    "sentenceEN": "You may use the nasal spray for at most _____ days.",
                    "target": "sieben",
                    "options": [
                        "drei",
                        "sieben",
                        "vierzehn"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie noch Halstabletten oder Erkältungstee dazu?",
                    "speaker1EN": "Would you also like throat lozenges or cold tea with that?",
                    "options": [
                        "Ja, eine Packung Kräutertee nehme ich gerne noch mit.",
                        "Gestern hat es den ganzen Tag geregnet.",
                        "Mein Zug fährt leider schon um 14 Uhr ab."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Kunde hat seit gestern hohes Fieber.",
                    "statementEN": "The customer has had a high fever since yesterday.",
                    "correct": false,
                    "explanation": "Falsch: Der Kunde sagt ausdrücklich 'Nein, kein Fieber'."
                }
            }
        ]
    },
    "handyvertrag": {
        "title": "Mobilfunkladen & Handyvertrag",
        "titleEN": "Mobile Phone Shop & Contract",
        "emoji": "📱",
        "warmup": {
            "vocab": [
                {
                    "word": "das Datenvolumen",
                    "gender": "das",
                    "translation": "mobile data allowance",
                    "example": "Mir reichen 15 Gigabyte Datenvolumen.",
                    "exampleEN": "15 gigabytes of data are enough for me."
                },
                {
                    "word": "die Rufnummer",
                    "gender": "die",
                    "translation": "phone number",
                    "example": "Kann ich meine alte Rufnummer mitnehmen?",
                    "exampleEN": "Can I keep my old phone number?"
                },
                {
                    "word": "die Laufzeit",
                    "gender": "die",
                    "translation": "contract term",
                    "example": "Der Tarif hat 24 Monate Laufzeit.",
                    "exampleEN": "The plan has a 24-month term."
                },
                {
                    "word": "die SIM-Karte",
                    "gender": "die",
                    "translation": "SIM card",
                    "example": "Die neue SIM-Karte ist sofort aktiv.",
                    "exampleEN": "The new SIM card is active immediately."
                },
                {
                    "word": "kündigen",
                    "gender": "verb",
                    "translation": "to cancel",
                    "example": "Ich möchte meinen alten Vertrag kündigen.",
                    "exampleEN": "I want to cancel my old contract."
                }
            ],
            "phrases": [
                {
                    "de": "Wie hoch ist die monatliche Grundgebühr?",
                    "en": "How high is the monthly base fee?"
                },
                {
                    "de": "Ist EU-Roaming im Preis schon enthalten?",
                    "en": "Is EU roaming already included in the price?"
                },
                {
                    "de": "Ich brauche einen Tarif ohne lange Vertragsbindung.",
                    "en": "I need a plan without a long contract commitment."
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_handy_1",
                "title": "Neuen Tarif auswählen",
                "titleEN": "Choosing a New Plan",
                "script": "Guten Tag! Mein alter Handyvertrag läuft nächsten Monat aus und ich suche einen günstigeren Tarif. - Sehr gerne! Wie viel Datenvolumen brauchen Sie ungefähr im Monat? - Ich surfe unterwegs viel und schaue Videos, also wären 20 Gigabyte gut. - Da haben wir aktuell ein Angebot für 19,99 Euro pro Monat inklusive Allnet-Flat und EU-Roaming. - Kann ich meine bisherige Handynummer behalten? - Ja, die Rufnummernmitnahme ist kostenlos und dauert nur wenige Tage.",
                "translation": "Good day! My old mobile contract expires next month and I am looking for a cheaper plan. - Gladly! About how much data do you need per month? - I surf a lot on the go and watch videos, so 20 gigabytes would be good. - We currently have an offer for 19.99 euros per month including all-net flatrate and EU roaming. - Can I keep my current mobile number? - Yes, number porting is free and only takes a few days.",
                "vocabSupport": [
                    {
                        "word": "auslaufen",
                        "translation": "to expire"
                    },
                    {
                        "word": "die Rufnummernmitnahme",
                        "translation": "keeping/porting one's phone number"
                    },
                    {
                        "word": "bisherig",
                        "translation": "previous / current"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der angebotene Tarif mit 20 GB kostet _____ Euro im Monat.",
                    "sentenceEN": "The offered plan with 20 GB costs _____ euros per month.",
                    "target": "19,99",
                    "options": [
                        "9,99",
                        "19,99",
                        "29,99"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie eine klassische Plastik-SIM-Karte oder lieber eine digitale eSIM?",
                    "speaker1EN": "Would you like a classic plastic SIM card or rather a digital eSIM?",
                    "options": [
                        "Mein Fernseher hat leider keinen HDMI-Anschluss.",
                        "Ich fahre morgen mit der S-Bahn ins Büro.",
                        "Eine digitale eSIM wäre super, mein Smartphone unterstützt das."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Die Mitnahme der alten Handynummer kostet 25 Euro Gebühr.",
                    "statementEN": "Keeping the old mobile number costs a 25-euro fee.",
                    "correct": false,
                    "explanation": "Falsch: Der Berater sagt, die Rufnummernmitnahme ist kostenlos."
                }
            },
            {
                "id": "a2_hoer_handy_2",
                "title": "Display-Reparatur anfragen",
                "titleEN": "Inquiring About Screen Repair",
                "script": "Hallo, mir ist gestern mein Handy heruntergefallen und das Display hat jetzt einen Riss. Reparieren Sie das hier? - Zeigen Sie mal her. Oh ja, das Glas ist gesprungen, aber der Touchscreen funktioniert noch. Für dieses Modell haben wir Ersatzdisplays auf Lager. - Wie teuer wird das und wie lange dauert es? - Der Austausch kostet 110 Euro und Sie können das Gerät in zwei Stunden wieder abholen.",
                "translation": "Hello, I dropped my phone yesterday and the screen now has a crack. Do you repair that here? - Let me see. Oh yes, the glass is cracked, but the touchscreen still works. For this model we have replacement screens in stock. - How expensive will that be and how long does it take? - The replacement costs 110 euros and you can pick up the device again in two hours.",
                "vocabSupport": [
                    {
                        "word": "der Riss",
                        "translation": "crack"
                    },
                    {
                        "word": "auf Lager",
                        "translation": "in stock"
                    },
                    {
                        "word": "der Austausch",
                        "translation": "replacement"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Reparatur des Displays dauert _____ Stunden.",
                    "sentenceEN": "The screen repair takes _____ hours.",
                    "target": "zwei",
                    "options": [
                        "zwei",
                        "sechs",
                        "zehn"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie vorher ein Backup Ihrer wichtigen Fotos gemacht?",
                    "speaker1EN": "Did you make a backup of your important photos beforehand?",
                    "options": [
                        "Ja, alle Daten sind bereits in der Cloud gesichert.",
                        "Nein, ich trinke meinen Kaffee ohne Zucker.",
                        "Das Restaurant macht erst um 18 Uhr auf."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Das Handy muss für die Reparatur eine ganze Woche im Laden bleiben.",
                    "statementEN": "The phone has to stay in the shop for a whole week for the repair.",
                    "correct": false,
                    "explanation": "Falsch: Der Kunde kann das Gerät schon in zwei Stunden wieder abholen."
                }
            }
        ]
    },
    "buchhandlung": {
        "title": "Buchhandlung & Bestellung",
        "titleEN": "Bookstore & Ordering",
        "emoji": "📚",
        "warmup": {
            "vocab": [
                {
                    "word": "das Taschenbuch",
                    "gender": "das",
                    "translation": "paperback",
                    "example": "Gibt es den Roman schon als Taschenbuch?",
                    "exampleEN": "Is the novel already available as a paperback?"
                },
                {
                    "word": "das Hörbuch",
                    "gender": "das",
                    "translation": "audiobook",
                    "example": "Auf langen Autofahrten höre ich gern Hörbücher.",
                    "exampleEN": "On long car trips I like listening to audiobooks."
                },
                {
                    "word": "der Gutschein",
                    "gender": "der",
                    "translation": "gift voucher",
                    "example": "Ich möchte einen Gutschein über 20 Euro kaufen.",
                    "exampleEN": "I want to buy a 20-euro voucher."
                },
                {
                    "word": "einpacken",
                    "gender": "verb",
                    "translation": "to gift-wrap",
                    "example": "Können Sie das Buch als Geschenk einpacken?",
                    "exampleEN": "Can you gift-wrap the book?"
                },
                {
                    "word": "bestellen",
                    "gender": "verb",
                    "translation": "to order",
                    "example": "Wir können das Buch bis morgen bestellen.",
                    "exampleEN": "We can order the book by tomorrow."
                }
            ],
            "phrases": [
                {
                    "de": "Ich suche ein Geschenk für meine Schwester, sie liest gern Krimis.",
                    "en": "I'm looking for a gift for my sister; she likes reading crime novels."
                },
                {
                    "de": "Ab wann kann ich die Bestellung hier abholen?",
                    "en": "From when can I pick up the order here?"
                },
                {
                    "de": "Haben Sie auch Wörterbücher für Deutsch als Fremdsprache?",
                    "en": "Do you also have dictionaries for German as a foreign language?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_buch_1",
                "title": "Ein Fachbuch bestellen",
                "titleEN": "Ordering a Textbook",
                "script": "Guten Tag, ich suche ein Übungsbuch für die Prüfung Goethe-Zertifikat A2. Haben Sie das vorrätig? - Einen Moment, ich schaue im Computer nach. Leider haben wir gestern das letzte Exemplar verkauft. - Oh schade, ich brauche es ziemlich dringend. - Kein Problem! Wenn ich es jetzt bestelle, ist es morgen früh ab 9:30 Uhr abholbereit. Soll ich es für Sie reservieren? - Ja, sehr gerne! Kostet es genauso viel wie im Internet? - Ja, in Deutschland gibt es die Buchpreisbindung, es kostet überall 18,50 Euro.",
                "translation": "Good day, I'm looking for a workbook for the Goethe-Zertifikat A2 exam. Do you have it in stock? - One moment, I'll check the computer. Unfortunately we sold the last copy yesterday. - Oh too bad, I need it quite urgently. - No problem! If I order it now, it will be ready for pickup tomorrow morning from 9:30 AM. Shall I reserve it for you? - Yes, please! Does it cost as much as online? - Yes, in Germany there is fixed book pricing; it costs 18.50 euros everywhere.",
                "vocabSupport": [
                    {
                        "word": "vorrätig",
                        "translation": "in stock"
                    },
                    {
                        "word": "das Exemplar",
                        "translation": "copy"
                    },
                    {
                        "word": "die Buchpreisbindung",
                        "translation": "fixed book price law"
                    }
                ],
                "fillBlank": {
                    "sentence": "Das bestellte Übungsbuch kostet _____ Euro.",
                    "sentenceEN": "The ordered workbook costs _____ euros.",
                    "target": "18,50",
                    "options": [
                        "12,50",
                        "18,50",
                        "24,00"
                    ]
                },
                "role": {
                    "speaker1": "Darf ich mir Ihren Namen und Ihre Telefonnummer für die Abholung notieren?",
                    "speaker1EN": "May I note down your name and phone number for the pickup?",
                    "options": [
                        "Mein Name ist Patel, hier ist meine Handynummer.",
                        "Ich wohne erst seit Mai in dieser Straße.",
                        "Das Buch hat insgesamt zweihundert Seiten."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Kunde muss eine Woche auf das bestellte Buch warten.",
                    "statementEN": "The customer has to wait a week for the ordered book.",
                    "correct": false,
                    "explanation": "Falsch: Das Buch ist bereits morgen früh ab 9:30 Uhr abholbereit."
                }
            },
            {
                "id": "a2_hoer_buch_2",
                "title": "Geschenkgutschein und Verpackung",
                "titleEN": "Gift Voucher and Wrapping",
                "script": "Hallo! Ich brauche ein Geburtstagsgeschenk für meinen Kollegen. Ich weiß aber nicht genau, welche Romane er schon gelesen hat. - Dann empfehle ich Ihnen unseren schönen Geschenkgutschein. Sie können jeden beliebigen Betrag wählen. - Das ist eine gute Idee! Machen Sie bitte einen Gutschein über 25 Euro. - Sehr gerne. Möchten Sie dazu noch eine kleine Grußkarte? - Ja, nehmen wir die blaue Karte mit den Luftballons. Können Sie beides hübsch einpacken? - Natürlich, das mache ich Ihnen sofort fertig!",
                "translation": "Hello! I need a birthday present for my colleague. However, I don't know exactly which novels he has already read. - Then I recommend our nice gift voucher. You can choose any amount you like. - That's a good idea! Please make a voucher for 25 euros. - Gladly. Would you also like a small greeting card with that? - Yes, let's take the blue card with the balloons. Can you wrap both nicely? - Of course, I'll get that ready for you right away!",
                "vocabSupport": [
                    {
                        "word": "beliebig",
                        "translation": "any / arbitrary"
                    },
                    {
                        "word": "die Grußkarte",
                        "translation": "greeting card"
                    },
                    {
                        "word": "hübsch",
                        "translation": "pretty / nicely"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der Kunde kauft einen Geschenkgutschein über _____ Euro.",
                    "sentenceEN": "The customer buys a gift voucher for _____ euros.",
                    "target": "25",
                    "options": [
                        "15",
                        "20",
                        "25"
                    ]
                },
                "role": {
                    "speaker1": "Soll ich den Gutschein in einen bunten Umschlag stecken?",
                    "speaker1EN": "Should I put the voucher into a colorful envelope?",
                    "options": [
                        "Ja, der rote Umschlag sieht sehr festlich aus, danke!",
                        "Ich habe meinen Regenschirm im Bus vergessen.",
                        "Wir treffen uns am Freitag vor dem Kino."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Kunde kauft einen Krimi und eine blaue Grußkarte.",
                    "statementEN": "The customer buys a crime novel and a blue greeting card.",
                    "correct": false,
                    "explanation": "Falsch: Er kauft keinen Krimi, sondern einen Geschenkgutschein über 25 Euro."
                }
            }
        ]
    },
    "krankenhaus_besuch": {
        "title": "Krankenhaus & Aufnahme",
        "titleEN": "Hospital & Admissions",
        "emoji": "🏥",
        "warmup": {
            "vocab": [
                {
                    "word": "die Aufnahme",
                    "gender": "die",
                    "translation": "admissions / reception",
                    "example": "Melden Sie sich zuerst bei der Patientenaufnahme.",
                    "exampleEN": "Check in at patient admissions first."
                },
                {
                    "word": "der Aufzug",
                    "gender": "der",
                    "translation": "elevator",
                    "example": "Nehmen Sie den Aufzug in den dritten Stock.",
                    "exampleEN": "Take the elevator to the third floor."
                },
                {
                    "word": "die Einweisung",
                    "gender": "die",
                    "translation": "hospital referral",
                    "example": "Hier ist die Einweisung meines Hausarztes.",
                    "exampleEN": "Here is the referral from my family doctor."
                },
                {
                    "word": "das Zimmer",
                    "gender": "das",
                    "translation": "room",
                    "example": "Herr Weber liegt in Zimmer 312.",
                    "exampleEN": "Mr. Weber is in room 312."
                },
                {
                    "word": "nüchtern",
                    "gender": "adj",
                    "translation": "on an empty stomach / fasting",
                    "example": "Vor der Untersuchung müssen Sie nüchtern bleiben.",
                    "exampleEN": "Before the examination you must stay fasting."
                }
            ],
            "phrases": [
                {
                    "de": "Auf welcher Station liegt Frau Sommer?",
                    "en": "Which ward is Ms. Sommer on?"
                },
                {
                    "de": "Wann darf ich heute wieder nach Hause gehen?",
                    "en": "When am I allowed to go home today?"
                },
                {
                    "de": "Wo finde ich hier die Cafeteria?",
                    "en": "Where can I find the cafeteria here?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_kh_1",
                "title": "Nach einem Patienten fragen",
                "titleEN": "Asking About a Patient",
                "script": "Guten Tag, ich möchte meinen Onkel besuchen, er wurde gestern operiert. Sein Name ist Markus Keller. - Guten Tag! Ich schaue kurz im System nach. Herr Keller liegt auf Station 2B in Zimmer 208. - Wie komme ich am schnellsten dorthin? - Gehen Sie hier den grünen Flur entlang bis zum Aufzug und fahren Sie in den zweiten Stock. Dort links abbiegen. Bitte denken Sie daran, sich vor dem Zimmer die Hände zu desinfizieren.",
                "translation": "Good day, I would like to visit my uncle; he had surgery yesterday. His name is Markus Keller. - Good day! I'll check the system briefly. Mr. Keller is on Ward 2B in room 208. - How do I get there fastest? - Walk along the green corridor here to the elevator and go up to the second floor. Turn left there. Please remember to disinfect your hands before entering the room.",
                "vocabSupport": [
                    {
                        "word": "operiert werden",
                        "translation": "to have surgery"
                    },
                    {
                        "word": "abbiegen",
                        "translation": "to turn"
                    },
                    {
                        "word": "desinfizieren",
                        "translation": "to disinfect"
                    }
                ],
                "fillBlank": {
                    "sentence": "Herr Keller liegt auf Station 2B in Zimmer _____.",
                    "sentenceEN": "Mr. Keller is on Ward 2B in room _____.",
                    "target": "208",
                    "options": [
                        "108",
                        "208",
                        "308"
                    ]
                },
                "role": {
                    "speaker1": "Darf ich fragen, ob Sie Blumen mitgebracht haben?",
                    "speaker1EN": "May I ask if you brought flowers?",
                    "options": [
                        "Ja, eine große Topfpflanze mit viel Erde.",
                        "Nein, nur ein paar Zeitschriften und frisches Obst.",
                        "Ich habe mein Auto in der Tiefgarage geparkt."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Der Besucher muss mit dem Aufzug in den dritten Stock fahren.",
                    "statementEN": "The visitor has to take the elevator to the third floor.",
                    "correct": false,
                    "explanation": "Falsch: Die Mitarbeiterin sagt, er soll in den zweiten Stock fahren."
                }
            },
            {
                "id": "a2_hoer_kh_2",
                "title": "Anmeldung zur ambulanten Untersuchung",
                "titleEN": "Checking In for Outpatient Exam",
                "script": "Guten Tag, ich habe um 10:15 Uhr einen Termin zur Ultraschalluntersuchung. - Herzlich willkommen. Haben Sie die Einweisung Ihres Hausarztes und Ihre Versichertenkarte dabei? - Ja, beides liegt hier. Muss ich lange warten? - Im Moment ist es ruhig, Sie kommen voraussichtlich in zehn Minuten dran. Bitte nehmen Sie im Wartebereich B Platz, Frau Dr. Weiß ruft Sie gleich auf.",
                "translation": "Good day, I have an appointment for an ultrasound exam at 10:15 AM. - Welcome. Do you have the referral from your family doctor and your insurance card with you? - Yes, both are right here. Do I have to wait long? - At the moment it is quiet; you will probably be seen in ten minutes. Please take a seat in waiting area B; Dr. Weiß will call you shortly.",
                "vocabSupport": [
                    {
                        "word": "die Ultraschalluntersuchung",
                        "translation": "ultrasound examination"
                    },
                    {
                        "word": "voraussichtlich",
                        "translation": "presumably / expected"
                    },
                    {
                        "word": "aufrufen",
                        "translation": "to call (someone's name)"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Patientin kommt voraussichtlich in _____ Minuten dran.",
                    "sentenceEN": "The patient will probably be seen in _____ minutes.",
                    "target": "zehn",
                    "options": [
                        "zehn",
                        "dreißig",
                        "sechzig"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie heute Morgen schon gefrühstückt oder sind Sie nüchtern?",
                    "speaker1EN": "Did you already have breakfast this morning or are you fasting?",
                    "options": [
                        "Ich habe heute Morgen nur etwas Wasser getrunken, wie besprochen.",
                        "Ich fahre nächste Woche in die Berge.",
                        "Die Apotheke schließt heute um 18 Uhr."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Die Patientin soll im Wartebereich B Platz nehmen.",
                    "statementEN": "The patient should take a seat in waiting area B.",
                    "correct": true,
                    "explanation": "Richtig: Die Mitarbeiterin sagt: 'Bitte nehmen Sie im Wartebereich B Platz'."
                }
            }
        ]
    },
    "fahrradladen": {
        "title": "Fahrradladen & Reparaturservice",
        "titleEN": "Bike Shop & Repair Service",
        "emoji": "🚲",
        "warmup": {
            "vocab": [
                {
                    "word": "der Platten",
                    "gender": "der",
                    "translation": "flat tire",
                    "example": "Ich habe hinten einen Platten.",
                    "exampleEN": "I have a flat tire in the back."
                },
                {
                    "word": "der Schlauch",
                    "gender": "der",
                    "translation": "inner tube",
                    "example": "Der Schlauch muss gewechselt werden.",
                    "exampleEN": "The inner tube has to be changed."
                },
                {
                    "word": "die Bremse",
                    "gender": "die",
                    "translation": "brake",
                    "example": "Die Vorderbremse greift nicht mehr richtig.",
                    "exampleEN": "The front brake isn't gripping properly anymore."
                },
                {
                    "word": "das Licht",
                    "gender": "das",
                    "translation": "light",
                    "example": "Mein Rücklicht geht manchmal aus.",
                    "exampleEN": "My taillight sometimes goes out."
                },
                {
                    "word": "ausleihen",
                    "gender": "verb",
                    "translation": "to rent / borrow",
                    "example": "Kann man hier für das Wochenende E-Bikes ausleihen?",
                    "exampleEN": "Can you rent e-bikes here for the weekend?"
                }
            ],
            "phrases": [
                {
                    "de": "Können Sie das Fahrrad noch heute reparieren?",
                    "en": "Can you repair the bike today?"
                },
                {
                    "de": "Wie viel kostet ein neuer Fahrradschlauch inklusive Montage?",
                    "en": "How much does a new inner tube including fitting cost?"
                },
                {
                    "de": "Ich brauche das Rad morgen früh für den Weg zur Arbeit.",
                    "en": "I need the bike tomorrow morning for my commute to work."
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_rad_1",
                "title": "Platter Reifen am Hinterrad",
                "titleEN": "Flat Rear Tire",
                "script": "Hallo, ich bin vorhin über eine Glasscherbe gefahren und jetzt ist mein Hinterreifen komplett platt. - Oh je, lassen Sie uns kurz schauen. Ja, im Mantel steckt ein kleines Stück Glas, da brauchen wir einen neuen Schlauch. - Wie teuer ist das und wann kann ich es abholen? - Ein neuer Schlauch kostet mit Einbau 22 Euro. Da es ein Notfall ist, machen wir das bis 17:30 Uhr fertig. - Super, vielen Dank!",
                "translation": "Hello, I rode over a piece of broken glass earlier and now my rear tire is completely flat. - Oh dear, let's take a quick look. Yes, there's a small piece of glass in the tire casing; we'll need a new inner tube. - How expensive is that and when can I pick it up? - A new inner tube with installation costs 22 euros. Since it's an emergency, we'll have it ready by 5:30 PM. - Great, thank you very much!",
                "vocabSupport": [
                    {
                        "word": "die Glasscherbe",
                        "translation": "shard of glass"
                    },
                    {
                        "word": "der Mantel",
                        "translation": "tire casing / outer tire"
                    },
                    {
                        "word": "der Einbau",
                        "translation": "installation / fitting"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der neue Schlauch kostet inklusive Einbau _____ Euro.",
                    "sentenceEN": "The new inner tube costs _____ euros including fitting.",
                    "target": "22",
                    "options": [
                        "12",
                        "22",
                        "35"
                    ]
                },
                "role": {
                    "speaker1": "Sollen wir bei der Gelegenheit auch gleich die Fahrradkette ölen?",
                    "speaker1EN": "Should we also oil the bike chain while we're at it?",
                    "options": [
                        "Nein, ich esse heute Abend eine Pizza.",
                        "Meine Wohnung liegt im vierten Stock.",
                        "Ja bitte, die quietscht seit ein paar Tagen ein bisschen."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Der Kunde kann das reparierte Fahrrad erst in drei Tagen abholen.",
                    "statementEN": "The customer can only pick up the repaired bike in three days.",
                    "correct": false,
                    "explanation": "Falsch: Die Werkstatt macht es noch am selben Tag bis 17:30 Uhr fertig."
                }
            },
            {
                "id": "a2_hoer_rad_2",
                "title": "E-Bike für den Ausflug mieten",
                "titleEN": "Renting an E-Bike for a Trip",
                "script": "Guten Tag! Wir möchten am kommenden Samstag zu zweit eine Radtour am Fluss machen und zwei E-Bikes ausleihen. Haben Sie noch welche frei? - Ja, am Samstag sind noch vier Räder verfügbar. Die Tagesmiete beträgt 28 Euro pro E-Bike. - Sind Helme und Schlösser im Preis dabei? - Schlösser sind immer inklusive, Helme kosten 3 Euro extra. Vergessen Sie bitte Ihren Personalausweis für die Kaution nicht!",
                "translation": "Good day! The two of us would like to do a bike tour along the river next Saturday and rent two e-bikes. Do you still have any available? - Yes, four bikes are still available on Saturday. The daily rent is 28 euros per e-bike. - Are helmets and locks included in the price? - Locks are always included; helmets cost 3 euros extra. Please don't forget your ID card for the deposit!",
                "vocabSupport": [
                    {
                        "word": "zu zweit",
                        "translation": "as a pair / two of us"
                    },
                    {
                        "word": "die Tagesmiete",
                        "translation": "daily rental fee"
                    },
                    {
                        "word": "die Kaution",
                        "translation": "security deposit"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Tagesmiete für ein E-Bike beträgt _____ Euro.",
                    "sentenceEN": "The daily rental for one e-bike is _____ euros.",
                    "target": "28",
                    "options": [
                        "18",
                        "28",
                        "38"
                    ]
                },
                "role": {
                    "speaker1": "Um wie viel Uhr möchten Sie die E-Bikes am Samstag abholen?",
                    "speaker1EN": "At what time would you like to pick up the e-bikes on Saturday?",
                    "options": [
                        "Gerne direkt um 9:30 Uhr morgens, dann haben wir den ganzen Tag Zeit.",
                        "Ich habe meinen Führerschein zu Hause gelassen.",
                        "Im Kino läuft heute Abend ein guter Film."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Fahrradschlösser sind bei der Miete kostenlos dabei.",
                    "statementEN": "Bike locks are included for free with the rental.",
                    "correct": true,
                    "explanation": "Richtig: Der Mitarbeiter sagt: 'Schlösser sind immer inklusive'."
                }
            }
        ]
    },
    "umzugsfirma": {
        "title": "Umzugsfirma & Möbeltransport",
        "titleEN": "Moving Company & Furniture Transport",
        "emoji": "🚚",
        "warmup": {
            "vocab": [
                {
                    "word": "der Umzug",
                    "gender": "der",
                    "translation": "move / relocation",
                    "example": "Unser Umzug findet am 1. August statt.",
                    "exampleEN": "Our move takes place on August 1st."
                },
                {
                    "word": "der Karton",
                    "gender": "der",
                    "translation": "moving box",
                    "example": "Wir brauchen noch zwanzig Umzugskartons.",
                    "exampleEN": "We still need twenty moving boxes."
                },
                {
                    "word": "das Stockwerk",
                    "gender": "das",
                    "translation": "floor / story",
                    "example": "Die neue Wohnung liegt im dritten Stockwerk.",
                    "exampleEN": "The new apartment is on the third floor."
                },
                {
                    "word": "abbauen",
                    "gender": "verb",
                    "translation": "to disassemble",
                    "example": "Können die Helfer auch den Kleiderschrank abbauen?",
                    "exampleEN": "Can the helpers also disassemble the wardrobe?"
                },
                {
                    "word": "das Halteverbot",
                    "gender": "das",
                    "translation": "no-parking zone",
                    "example": "Wir beantragen vor dem Haus ein Halteverbot.",
                    "exampleEN": "We are applying for a no-parking zone in front of the house."
                }
            ],
            "phrases": [
                {
                    "de": "Gibt es im alten Haus einen großen Aufzug?",
                    "en": "Is there a large elevator in the old building?"
                },
                {
                    "de": "Wir ziehen innerhalb der Stadt um.",
                    "en": "We are moving within the city."
                },
                {
                    "de": "Sind alle Möbel während des Transports versichert?",
                    "en": "Is all furniture insured during transport?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_umzug_1",
                "title": "Umzugstermin telefonisch anfragen",
                "titleEN": "Inquiring About Moving Date by Phone",
                "script": "Umzugsservice Blitz, guten Tag! - Guten Tag, mein Name ist Becker. Ich ziehe am 15. September um und brauche ein Angebot für eine Zweizimmerwohnung. - Gerne! Von welchem Stadtteil in welchen Stadtteil ziehen Sie? - Von der Südstadt in die Nordstadt, ungefähr fünf Kilometer. - Alles klar. Gibt es in beiden Häusern einen Aufzug? - In der alten Wohnung leider nicht, sie ist im zweiten Stock. In der neuen Wohnung gibt es einen Aufzug.",
                "translation": "Blitz Moving Service, good day! - Good day, my name is Becker. I am moving on September 15 and need a quote for a two-room apartment. - Gladly! From which district to which district are you moving? - From Südstadt to Nordstadt, about five kilometers. - Alright. Is there an elevator in both buildings? - Unfortunately not in the old apartment, it's on the second floor. In the new apartment there is an elevator.",
                "vocabSupport": [
                    {
                        "word": "das Angebot",
                        "translation": "quote / offer"
                    },
                    {
                        "word": "der Stadtteil",
                        "translation": "city district"
                    },
                    {
                        "word": "ungefähr",
                        "translation": "approximately"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die alte Wohnung liegt im _____ Stock ohne Aufzug.",
                    "sentenceEN": "The old apartment is on the _____ floor without an elevator.",
                    "target": "zweiten",
                    "options": [
                        "ersten",
                        "zweiten",
                        "vierten"
                    ]
                },
                "role": {
                    "speaker1": "Sollen wir Ihnen vorab 30 stabile Umzugskartons vorbeibringen?",
                    "speaker1EN": "Should we drop off 30 sturdy moving boxes for you in advance?",
                    "options": [
                        "Mein Bruder spielt am Samstag Fußball.",
                        "Ja gerne, am besten schon nächste Woche Mittwoch.",
                        "Der Zug nach Berlin hat zehn Minuten Verspätung."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Beide Wohnungen haben einen großen Aufzug.",
                    "statementEN": "Both apartments have a large elevator.",
                    "correct": false,
                    "explanation": "Falsch: In der alten Wohnung gibt es keinen Aufzug."
                }
            },
            {
                "id": "a2_hoer_umzug_2",
                "title": "Möbelaufbau am Umzugstag",
                "titleEN": "Furniture Assembly on Moving Day",
                "script": "Guten Morgen, wir sind vom Umzugsteam! Wo sollen die schweren Kisten mit den Büchern stehen? - Guten Morgen! Stellen Sie die Bücherkisten bitte direkt ins Arbeitszimmer links. - In Ordnung. Und der große Kleiderschrank kommt ins Schlafzimmer? - Ja genau. Können Sie ihn dort gleich wieder aufbauen, wie vereinbart? - Klar, mein Kollege holt schon das Werkzeug aus dem LKW. In einer Stunde steht der Schrank wieder.",
                "translation": "Good morning, we are from the moving team! Where should the heavy boxes with books go? - Good morning! Please put the book boxes directly in the study on the left. - Alright. And the large wardrobe goes into the bedroom? - Yes, exactly. Can you reassemble it there right away, as agreed? - Sure, my colleague is already getting the tools from the truck. In one hour the wardrobe will be standing again.",
                "vocabSupport": [
                    {
                        "word": "das Arbeitszimmer",
                        "translation": "study / home office"
                    },
                    {
                        "word": "vereinbart",
                        "translation": "agreed upon"
                    },
                    {
                        "word": "das Werkzeug",
                        "translation": "tools"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der große Kleiderschrank steht in einer _____ wieder.",
                    "sentenceEN": "The large wardrobe will be standing again in one _____.",
                    "target": "Stunde",
                    "options": [
                        "Minute",
                        "Stunde",
                        "Woche"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie für unser Team vielleicht noch ein Glas Wasser da?",
                    "speaker1EN": "Do you perhaps have a glass of water for our team?",
                    "options": [
                        "Mein Handy ist leider heruntergefallen.",
                        "Ich habe gestern ein neues Buch gekauft.",
                        "Natürlich, im Kühlschrank steht kaltes Wasser und ich habe auch Kaffee gekocht."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Die Bücherkisten sollen ins Arbeitszimmer links gestellt werden.",
                    "statementEN": "The book boxes should be placed in the study on the left.",
                    "correct": true,
                    "explanation": "Richtig: Die Kundin sagt: 'Stellen Sie die Bücherkisten bitte direkt ins Arbeitszimmer links.'"
                }
            }
        ]
    },
    "volkshochschule": {
        "title": "Volkshochschule & Kursanmeldung",
        "titleEN": "Adult Education Center & Registration",
        "emoji": "🎓",
        "warmup": {
            "vocab": [
                {
                    "word": "der Einstufungstest",
                    "gender": "der",
                    "translation": "placement test",
                    "example": "Vor dem Kurs machen Sie einen Einstufungstest.",
                    "exampleEN": "Before the course you take a placement test."
                },
                {
                    "word": "die Kursgebühr",
                    "gender": "die",
                    "translation": "course fee",
                    "example": "Die Kursgebühr beträgt 140 Euro.",
                    "exampleEN": "The course fee is 140 euros."
                },
                {
                    "word": "der Abendkurs",
                    "gender": "der",
                    "translation": "evening course",
                    "example": "Ich besuche zweimal pro Woche einen Abendkurs.",
                    "exampleEN": "I attend an evening course twice a week."
                },
                {
                    "word": "das Zertifikat",
                    "gender": "das",
                    "translation": "certificate",
                    "example": "Am Ende bekommen alle ein Zertifikat.",
                    "exampleEN": "At the end everyone receives a certificate."
                },
                {
                    "word": "ermäßigt",
                    "gender": "adj",
                    "translation": "reduced / discounted",
                    "example": "Studierende zahlen einen ermäßigten Preis.",
                    "exampleEN": "Students pay a reduced price."
                }
            ],
            "phrases": [
                {
                    "de": "Gibt es noch freie Plätze im Spanischkurs für Anfänger?",
                    "en": "Are there still free spots in the Spanish course for beginners?"
                },
                {
                    "de": "Welches Lehrbuch brauchen wir für diesen Kurs?",
                    "en": "Which textbook do we need for this course?"
                },
                {
                    "de": "Findet der Unterricht auch in den Schulferien statt?",
                    "en": "Do classes also take place during school holidays?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_vhs_1",
                "title": "Beratung zum Deutsch-Abendkurs",
                "titleEN": "Advice on Evening German Course",
                "script": "Guten Tag, ich arbeite tagsüber und suche einen Deutschkurs B1 am Abend. - Guten Tag! Unser neuer B1-Abendkurs startet am 4. November. Der Unterricht ist immer dienstags und donnerstags von 18:30 bis 20:45 Uhr. - Das passt zeitlich perfekt! Wie viel kostet der Kurs? - Für zehn Wochen zahlen Sie 165 Euro plus 22 Euro für das Kursbuch. Vor der Anmeldung machen wir noch einen kurzen kostenlosen Einstufungstest am Computer.",
                "translation": "Good day, I work during the day and am looking for a German B1 course in the evening. - Good day! Our new B1 evening course starts on November 4. Classes are always Tuesdays and Thursdays from 6:30 PM to 8:45 PM. - That fits my schedule perfectly! How much does the course cost? - For ten weeks you pay 165 euros plus 22 euros for the textbook. Before registering we also do a short free placement test on the computer.",
                "vocabSupport": [
                    {
                        "word": "tagsüber",
                        "translation": "during the day"
                    },
                    {
                        "word": "starten",
                        "translation": "to start"
                    },
                    {
                        "word": "zeitlich",
                        "translation": "time-wise / schedule-wise"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der B1-Abendkurs findet dienstags und _____ statt.",
                    "sentenceEN": "The B1 evening course takes place on Tuesdays and _____.",
                    "target": "donnerstags",
                    "options": [
                        "montags",
                        "mittwochs",
                        "donnerstags"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie den kurzen Einstufungstest gleich hier im Büro machen?",
                    "speaker1EN": "Would you like to do the short placement test right here in the office?",
                    "options": [
                        "Ja gerne, ich habe jetzt zwanzig Minuten Zeit.",
                        "Ich trinke am liebsten grünen Tee.",
                        "Das Schwimmbad ist heute leider geschlossen."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Einstufungstest am Computer kostet 22 Euro.",
                    "statementEN": "The placement test on the computer costs 22 euros.",
                    "correct": false,
                    "explanation": "Falsch: Der Einstufungstest ist kostenlos; 22 Euro kostet das Kursbuch."
                }
            },
            {
                "id": "a2_hoer_vhs_2",
                "title": "Anmeldung zum Fotokurs",
                "titleEN": "Registering for a Photography Class",
                "script": "Hallo, ich möchte mich gerne für den Wochenend-Fotokurs 'Besser fotografieren mit dem Smartphone' anmelden. Ist noch ein Platz frei? - Ja, es gibt genau noch zwei freie Plätze! Der Kurs geht über zwei Samstage, jeweils von 10 bis 15 Uhr. - Muss ich eine spezielle App installieren? - Nein, Sie brauchen nur Ihr aufgeladenes Smartphone und ein Ladekabel. Als Studentin bekommen Sie übrigens 20 Prozent Ermäßigung.",
                "translation": "Hello, I would like to register for the weekend photo course 'Taking Better Photos with Your Smartphone'. Is there still a spot free? - Yes, there are exactly two free spots left! The course runs over two Saturdays, each from 10 AM to 3 PM. - Do I need to install a special app? - No, you only need your charged smartphone and a charging cable. By the way, as a student you get a 20 percent discount.",
                "vocabSupport": [
                    {
                        "word": "jeweils",
                        "translation": "each time / respectively"
                    },
                    {
                        "word": "aufgeladen",
                        "translation": "charged"
                    },
                    {
                        "word": "die Ermäßigung",
                        "translation": "discount / reduction"
                    }
                ],
                "fillBlank": {
                    "sentence": "Studierende erhalten _____ Prozent Ermäßigung auf den Fotokurs.",
                    "sentenceEN": "Students receive a _____ percent discount on the photography course.",
                    "target": "20",
                    "options": [
                        "10",
                        "20",
                        "50"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie Ihren gültigen Studentenausweis für den Rabatt dabei?",
                    "speaker1EN": "Do you have your valid student ID with you for the discount?",
                    "options": [
                        "Ja, hier ist mein Ausweis.",
                        "Die Pizza kommt in zwanzig Minuten.",
                        "Ich fahre im Sommer nach Italien."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Fotokurs ist bereits komplett ausgebucht.",
                    "statementEN": "The photography course is already completely booked.",
                    "correct": false,
                    "explanation": "Falsch: Es gibt noch genau zwei freie Plätze."
                }
            }
        ]
    },
    "mietwagen": {
        "title": "Autovermietung am Bahnhof",
        "titleEN": "Car Rental at the Train Station",
        "emoji": "🚗",
        "warmup": {
            "vocab": [
                {
                    "word": "der Führerschein",
                    "gender": "der",
                    "translation": "driver's license",
                    "example": "Bitte zeigen Sie Ihren gültigen Führerschein.",
                    "exampleEN": "Please show your valid driver's license."
                },
                {
                    "word": "die Vollkasko",
                    "gender": "die",
                    "translation": "comprehensive insurance",
                    "example": "Ich möchte das Auto mit Vollkasko mieten.",
                    "exampleEN": "I want to rent the car with comprehensive insurance."
                },
                {
                    "word": "der Tank",
                    "gender": "der",
                    "translation": "fuel tank",
                    "example": "Bitte geben Sie das Auto mit vollem Tank zurück.",
                    "exampleEN": "Please return the car with a full tank."
                },
                {
                    "word": "die Kreditkarte",
                    "gender": "die",
                    "translation": "credit card",
                    "example": "Für die Kaution brauchen Sie eine Kreditkarte.",
                    "exampleEN": "For the deposit you need a credit card."
                },
                {
                    "word": "das Navigationsgerät",
                    "gender": "das",
                    "translation": "GPS / sat-nav",
                    "example": "Hat der Wagen ein eingebautes Navigationsgerät?",
                    "exampleEN": "Does the car have a built-in GPS?"
                }
            ],
            "phrases": [
                {
                    "de": "Sind unbegrenzte Kilometer im Preis enthalten?",
                    "en": "Are unlimited kilometers included in the price?"
                },
                {
                    "de": "Wo muss ich das Fahrzeug am Sonntagabend abstellen?",
                    "en": "Where do I need to park the vehicle on Sunday evening?"
                },
                {
                    "de": "Kann man eine zweite Fahrerin kostenlos eintragen?",
                    "en": "Can a second driver be registered for free?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_miet_1",
                "title": "Mietwagen für das Wochenende abholen",
                "titleEN": "Picking Up a Rental Car for the Weekend",
                "script": "Guten Tag, ich habe online einen Kleinwagen auf den Namen Weber reserviert. - Willkommen! Darf ich bitte Ihren Führerschein, Personalausweis und Ihre Kreditkarte sehen? - Hier, bitte schön. - Danke. Wir blocken 300 Euro Kaution auf der Karte. Ihr weißer VW Polo steht auf Parkplatz B12 im Parkhaus nebenan. Bitte denken Sie daran, dass Sie den Wagen am Montag bis 9 Uhr vollgetankt zurückbringen.",
                "translation": "Good day, I reserved a small car online under the name Weber. - Welcome! May I please see your driver's license, ID card, and credit card? - Here you go. - Thank you. We will block a 300-euro deposit on the card. Your white VW Polo is parked in space B12 in the parking garage next door. Please remember to return the car with a full tank by 9 AM on Monday.",
                "vocabSupport": [
                    {
                        "word": "blocken",
                        "translation": "to put a hold on (card)"
                    },
                    {
                        "word": "vollgetankt",
                        "translation": "with a full tank"
                    },
                    {
                        "word": "nebenan",
                        "translation": "next door"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der Mietwagen steht auf Parkplatz _____ im Parkhaus.",
                    "sentenceEN": "The rental car is parked in space _____ in the parking garage.",
                    "target": "B12",
                    "options": [
                        "A04",
                        "B12",
                        "C19"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie noch unsere günstige Glas- und Reifenversicherung dazubuchen?",
                    "speaker1EN": "Would you also like to add our affordable glass and tire insurance?",
                    "options": [
                        "Mein Gepäck ist schon im Zug.",
                        "Nein danke, ich bin bereits über meine Kreditkarte voll versichert.",
                        "Ich esse gern italienisch."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Der Kunde muss das Auto mit leerem Tank zurückgeben.",
                    "statementEN": "The customer must return the car with an empty tank.",
                    "correct": false,
                    "explanation": "Falsch: Er muss den Wagen vollgetankt zurückbringen."
                }
            },
            {
                "id": "a2_hoer_miet_2",
                "title": "Schaden bei der Rückgabe melden",
                "titleEN": "Reporting Damage Upon Return",
                "script": "Guten Morgen, ich gebe den Mietwagen zurück. Der Tank ist voll und ich habe den Schlüssel hier. - Danke, Herr Weber! Ich gehe kurz ums Auto herum und prüfe es. - Ich möchte fair sein: Auf dem Parkplatz im Einkaufszentrum hat mir leider jemand einen kleinen Kratzer an der hinteren Stoßstange gemacht. - Danke für Ihre Ehrlichkeit. Da Sie die Vollkasko ohne Selbstbeteiligung gebucht haben, entstehen für Sie keine zusätzlichen Kosten.",
                "translation": "Good morning, I am returning the rental car. The tank is full and I have the key here. - Thank you, Mr. Weber! I will walk around the car briefly and inspect it. - I want to be fair: in the shopping center parking lot someone unfortunately left a small scratch on the rear bumper. - Thank you for your honesty. Since you booked comprehensive insurance with zero deductible, there are no additional costs for you.",
                "vocabSupport": [
                    {
                        "word": "der Kratzer",
                        "translation": "scratch"
                    },
                    {
                        "word": "die Stoßstange",
                        "translation": "bumper"
                    },
                    {
                        "word": "die Selbstbeteiligung",
                        "translation": "deductible / excess"
                    }
                ],
                "fillBlank": {
                    "sentence": "Für den Kunden entstehen keine _____ Kosten, weil er Vollkasko gebucht hat.",
                    "sentenceEN": "There are no _____ costs for the customer because he booked comprehensive insurance.",
                    "target": "zusätzlichen",
                    "options": [
                        "günstigen",
                        "zusätzlichen",
                        "monatlichen"
                    ]
                },
                "role": {
                    "speaker1": "Soll ich Ihnen die Abschlussrechnung direkt per E-Mail zusenden?",
                    "speaker1EN": "Should I send you the final invoice directly by email?",
                    "options": [
                        "Ich wohne in München-Schwabing.",
                        "Die Bäckerei macht gleich zu.",
                        "Ja bitte, senden Sie sie an meine hinterlegte Adresse."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Herr Weber muss wegen des Kratzers 300 Euro Strafe zahlen.",
                    "statementEN": "Mr. Weber has to pay a 300-euro penalty because of the scratch.",
                    "correct": false,
                    "explanation": "Falsch: Wegen Vollkasko ohne Selbstbeteiligung entstehen keine zusätzlichen Kosten."
                }
            }
        ]
    },
    "pizzeria": {
        "title": "Pizzeria & Lieferservice",
        "titleEN": "Pizzeria & Delivery Service",
        "emoji": "🍕",
        "warmup": {
            "vocab": [
                {
                    "word": "die Bestellung",
                    "gender": "die",
                    "translation": "order",
                    "example": "Ihre Bestellung kommt in dreißig Minuten.",
                    "exampleEN": "Your order will arrive in thirty minutes."
                },
                {
                    "word": "die Vorspeise",
                    "gender": "die",
                    "translation": "starter / appetizer",
                    "example": "Als Vorspeise nehmen wir Bruschetta.",
                    "exampleEN": "As a starter we'll have bruschetta."
                },
                {
                    "word": "glutenfrei",
                    "gender": "adj",
                    "translation": "gluten-free",
                    "example": "Haben Sie auch glutenfreien Pizzateig?",
                    "exampleEN": "Do you also have gluten-free pizza dough?"
                },
                {
                    "word": "die Lieferzeit",
                    "gender": "die",
                    "translation": "delivery time",
                    "example": "Wie lange ist die aktuelle Lieferzeit?",
                    "exampleEN": "How long is the current delivery time?"
                },
                {
                    "word": "das Trinkgeld",
                    "gender": "das",
                    "translation": "tip",
                    "example": "Stimmt so, der Rest ist Trinkgeld.",
                    "exampleEN": "Keep the change, the rest is a tip."
                }
            ],
            "phrases": [
                {
                    "de": "Kann ich für heute Abend um 19 Uhr einen Tisch für vier Personen reservieren?",
                    "en": "Can I reserve a table for four for tonight at 7 PM?"
                },
                {
                    "de": "Bitte liefern Sie die Pizza ohne Zwiebeln und extra knusprig.",
                    "en": "Please deliver the pizza without onions and extra crispy."
                },
                {
                    "de": "Kann ich beim Fahrer mit Karte bezahlen?",
                    "en": "Can I pay the driver by card?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_pizza_1",
                "title": "Essen telefonisch nach Hause bestellen",
                "titleEN": "Ordering Food Home by Phone",
                "script": "Pizzeria Bella Italia, guten Abend! - Guten Abend, ich möchte gerne etwas zum Liefern bestellen. - Sehr gerne, was darf es sein? - Einmal die Pizza Margherita groß, einmal Pasta Carbonara und einen gemischten Salat mit Essig-Öl-Dressing. - Kommt sofort! Wohin geht die Lieferung? - In die Schillerstraße 14, dritter Stock bei Schmidt. Wie lange dauert es ungefähr? - Heute Abend ist viel los, rechnen Sie bitte mit etwa 40 Minuten. Zahlen Sie bar oder mit Karte? - Ich zahle bar, zusammen sind das 29 Euro, richtig? - Genau, 29 Euro inklusive Lieferung!",
                "translation": "Pizzeria Bella Italia, good evening! - Good evening, I would like to order something for delivery. - Gladly, what would you like? - One large Pizza Margherita, one Pasta Carbonara, and a mixed salad with vinegar-and-oil dressing. - Coming right up! Where is the delivery going? - To Schillerstraße 14, third floor at Schmidt's. About how long will it take? - It's busy tonight, please expect about 40 minutes. Cash or card? - I'll pay cash; together that's 29 euros, right? - Exactly, 29 euros including delivery!",
                "vocabSupport": [
                    {
                        "word": "zum Liefern",
                        "translation": "for delivery"
                    },
                    {
                        "word": "viel los sein",
                        "translation": "to be very busy"
                    },
                    {
                        "word": "bar zahlen",
                        "translation": "to pay in cash"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Lieferung dauert heute Abend ungefähr _____ Minuten.",
                    "sentenceEN": "The delivery will take about _____ minutes tonight.",
                    "target": "40",
                    "options": [
                        "15",
                        "40",
                        "75"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie noch eine Flasche Limonade oder ein Tiramisu dazu bestellen?",
                    "speaker1EN": "Would you like to order a bottle of lemonade or a tiramisu as well?",
                    "options": [
                        "Ja, ein Tiramisu nehme ich sehr gerne noch dazu!",
                        "Mein Fahrrad steht vor dem Supermarkt.",
                        "Ich fahre am Montag nach Frankfurt."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Die Kundin bezahlt die Bestellung online per Kreditkarte.",
                    "statementEN": "The customer pays for the order online by credit card.",
                    "correct": false,
                    "explanation": "Falsch: Sie sagt deutlich 'Ich zahle bar'."
                }
            },
            {
                "id": "a2_hoer_pizza_2",
                "title": "Einen Tisch auf der Terrasse reservieren",
                "titleEN": "Reserving a Table on the Terrace",
                "script": "Hallo, hier ist Lukas Braun. Haben Sie am Freitagabend um 19:30 Uhr noch einen Tisch für sechs Personen frei? - Einen Moment, ich schaue ins Reservierungsbuch. Drinnen ist alles voll, aber auf unserer überdachten Terrasse haben wir noch einen schönen großen Tisch frei. - Perfekt, den nehmen wir! Eine Freundin verträgt kein Gluten – haben Sie glutenfreie Pizza? - Ja, gegen einen kleinen Aufpreis von zwei Euro backen wir jede Pizza auch mit glutenfreiem Teig.",
                "translation": "Hello, this is Lukas Braun. Do you still have a table for six people free on Friday evening at 7:30 PM? - One moment, I'll check the reservation book. Everything inside is full, but on our covered terrace we still have a nice big table free. - Perfect, we'll take it! A friend cannot tolerate gluten – do you have gluten-free pizza? - Yes, for a small surcharge of two euros we also bake every pizza with gluten-free dough.",
                "vocabSupport": [
                    {
                        "word": "überdacht",
                        "translation": "covered / roofed"
                    },
                    {
                        "word": "vertragen",
                        "translation": "to tolerate (food)"
                    },
                    {
                        "word": "der Aufpreis",
                        "translation": "surcharge / extra charge"
                    }
                ],
                "fillBlank": {
                    "sentence": "Für glutenfreien Pizzateig zahlt man _____ Euro Aufpreis.",
                    "sentenceEN": "For gluten-free pizza dough you pay a _____ euro surcharge.",
                    "target": "zwei",
                    "options": [
                        "zwei",
                        "fünf",
                        "zehn"
                    ]
                },
                "role": {
                    "speaker1": "Darf ich mir Ihre Handynummer notieren, falls das Wetter doch sehr kalt wird?",
                    "speaker1EN": "May I note your mobile number in case the weather gets very cold?",
                    "options": [
                        "Das Wetter in Spanien ist im Sommer sehr heiß.",
                        "Na klar, meine Nummer ist 0176 445566.",
                        "Wir haben schon gestern gegessen."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Die Gruppe bekommt am Freitag einen Tisch drinnen im Restaurant.",
                    "statementEN": "The group gets a table inside the restaurant on Friday.",
                    "correct": false,
                    "explanation": "Falsch: Drinnen ist alles voll; sie bekommen einen Tisch auf der überdachten Terrasse."
                }
            }
        ]
    },
    "schluesseldienst": {
        "title": "Hausmeister & Schlüsseldienst",
        "titleEN": "Caretaker & Locksmith Service",
        "emoji": "🔑",
        "warmup": {
            "vocab": [
                {
                    "word": "aussperren (sich)",
                    "gender": "verb",
                    "translation": "to lock oneself out",
                    "example": "Ich habe mich aus meiner Wohnung ausgesperrt.",
                    "exampleEN": "I locked myself out of my apartment."
                },
                {
                    "word": "der Ersatzschlüssel",
                    "gender": "der",
                    "translation": "spare key",
                    "example": "Meine Nachbarin hat meinen Ersatzschlüssel.",
                    "exampleEN": "My neighbor has my spare key."
                },
                {
                    "word": "das Schloss",
                    "gender": "das",
                    "translation": "lock",
                    "example": "Das Türschloss klemmt seit gestern.",
                    "exampleEN": "The door lock has been jamming since yesterday."
                },
                {
                    "word": "der Festpreis",
                    "gender": "der",
                    "translation": "fixed price",
                    "example": "Wir arbeiten mit einem transparenten Festpreis.",
                    "exampleEN": "We work with a transparent fixed price."
                },
                {
                    "word": "die Hausverwaltung",
                    "gender": "die",
                    "translation": "property management",
                    "example": "Informieren Sie zuerst die Hausverwaltung.",
                    "exampleEN": "Inform the property management first."
                }
            ],
            "phrases": [
                {
                    "de": "Die Wohnungstür ist zugefallen und der Schlüssel steckt innen.",
                    "en": "The apartment door slammed shut and the key is inside."
                },
                {
                    "de": "Wie lange dauert es, bis ein Monteur hier ist?",
                    "en": "How long will it take until a technician gets here?"
                },
                {
                    "de": "Wie hoch sind die genauen Kosten inklusive Anfahrt?",
                    "en": "How high are the exact costs including travel?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_schl_1",
                "title": "Tür ist zugefallen",
                "titleEN": "Door Slammed Shut",
                "script": "Schlüsseldienst Meyer, Notruf, guten Tag! - Guten Tag, mir ist gerade ein Missgeschick passiert: Ich wollte nur kurz den Müll rausbringen und die Tür ist zugefallen. Mein Schlüssel liegt auf dem Küchentisch. - Keine Sorge, das passiert oft! Ist die Tür nur zugefallen oder abgeschlossen? - Sie ist zum Glück nur zugefallen. Was kostet die Öffnung? - Werktags bis 18 Uhr haben wir einen Festpreis von 79 Euro inklusive Anfahrt. Unser Techniker ist in etwa 25 Minuten bei Ihnen.",
                "translation": "Meyer Locksmith, emergency line, good day! - Good day, I just had a mishap: I only wanted to take out the trash briefly and the door slammed shut. My key is on the kitchen table. - Don't worry, that happens often! Did the door just slam shut or is it locked? - Luckily it just slammed shut. What does opening it cost? - On weekdays until 6 PM we have a fixed price of 79 euros including call-out. Our technician will be with you in about 25 minutes.",
                "vocabSupport": [
                    {
                        "word": "das Missgeschick",
                        "translation": "mishap / accident"
                    },
                    {
                        "word": "zufallen",
                        "translation": "to slam shut (without locking)"
                    },
                    {
                        "word": "die Anfahrt",
                        "translation": "travel / call-out"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die Türöffnung kostet werktags einen Festpreis von _____ Euro.",
                    "sentenceEN": "Opening the door costs a fixed price of _____ euros on weekdays.",
                    "target": "79",
                    "options": [
                        "49",
                        "79",
                        "129"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie Ihren Personalausweis in der Tasche, damit wir wissen, dass Sie dort wohnen?",
                    "speaker1EN": "Do you have your ID card in your pocket so we know you live there?",
                    "options": [
                        "Der Ausweis liegt leider auch drinnen, aber meine Nachbarin im Erdgeschoss kann es bestätigen.",
                        "Ich kaufe heute Nachmittag neue Schuhe.",
                        "Der Bus fährt alle zehn Minuten."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Die Wohnungstür war zweimal abgeschlossen.",
                    "statementEN": "The apartment door was locked twice.",
                    "correct": false,
                    "explanation": "Falsch: Die Kundin sagt, die Tür ist zum Glück nur zugefallen."
                }
            },
            {
                "id": "a2_hoer_schl_2",
                "title": "Neues Schloss nach Schlüsselverlust",
                "titleEN": "New Lock After Losing Key",
                "script": "Guten Tag, Herr Hausmeister! Ich habe heute Morgen beim Joggen meinen Wohnungsschlüssel verloren. Was muss ich jetzt tun? - Oh, das ist ärgerlich. Haben Sie schon im Fundbüro nachgefragt? - Ja, aber bisher wurde nichts abgegeben. Muss ich das Schloss austauschen lassen? - Zur Sicherheit ja. Ich kann morgen früh um 8 Uhr einen neuen Schließzylinder einbauen, das dauert nur zwanzig Minuten. Die Kosten klären wir danach direkt mit der Hausverwaltung.",
                "translation": "Good day, Mr. Caretaker! I lost my apartment key while jogging this morning. What do I need to do now? - Oh, that's annoying. Have you already asked at the lost-and-found office? - Yes, but nothing has been turned in so far. Do I have to have the lock replaced? - For safety, yes. I can install a new lock cylinder tomorrow morning at 8 AM; that only takes twenty minutes. We'll settle the costs directly with the property management afterwards.",
                "vocabSupport": [
                    {
                        "word": "ärgerlich",
                        "translation": "annoying"
                    },
                    {
                        "word": "der Schließzylinder",
                        "translation": "lock cylinder"
                    },
                    {
                        "word": "klären",
                        "translation": "to settle / clarify"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der Einbau des neuen Schließzylinders dauert nur _____ Minuten.",
                    "sentenceEN": "Installing the new lock cylinder takes only _____ minutes.",
                    "target": "zwanzig",
                    "options": [
                        "fünf",
                        "zwanzig",
                        "neunzig"
                    ]
                },
                "role": {
                    "speaker1": "Sind Sie morgen früh um 8 Uhr in der Wohnung, wenn ich vorbeikomme?",
                    "speaker1EN": "Will you be in the apartment tomorrow morning at 8 AM when I come by?",
                    "options": [
                        "Nein, ich fliege gestern nach London.",
                        "Das Restaurant hat sehr gute Pasta.",
                        "Ja, ich bleibe extra zu Hause und warte auf Sie."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Der Schlüssel wurde bereits im Fundbüro abgegeben.",
                    "statementEN": "The key has already been turned in at the lost-and-found office.",
                    "correct": false,
                    "explanation": "Falsch: Im Fundbüro wurde bisher nichts abgegeben."
                }
            }
        ]
    },
    "kindergarten_fest": {
        "title": "Kita-Sommerfest & Planung",
        "titleEN": "Daycare Summer Party & Planning",
        "emoji": "🎈",
        "warmup": {
            "vocab": [
                {
                    "word": "das Buffet",
                    "gender": "das",
                    "translation": "buffet",
                    "example": "Jede Familie bringt etwas für das Buffet mit.",
                    "exampleEN": "Each family brings something for the buffet."
                },
                {
                    "word": "das Kinderschminken",
                    "gender": "das",
                    "translation": "face painting for kids",
                    "example": "Beim Kinderschminken stehen viele Kinder an.",
                    "exampleEN": "Many children queue up for face painting."
                },
                {
                    "word": "die Erzieherin",
                    "gender": "die",
                    "translation": "preschool teacher",
                    "example": "Die Erzieherin organisiert die Spiele im Garten.",
                    "exampleEN": "The preschool teacher organizes the games in the garden."
                },
                {
                    "word": "allergikerfreundlich",
                    "gender": "adj",
                    "translation": "allergy-friendly",
                    "example": "Bitte schreiben Sie die Zutaten auf ein Schild.",
                    "exampleEN": "Please write the ingredients on a sign."
                },
                {
                    "word": "aufbauen",
                    "gender": "verb",
                    "translation": "to set up",
                    "example": "Wir bauen ab 13 Uhr die Tische im Hof auf.",
                    "exampleEN": "We set up the tables in the yard from 1 PM."
                }
            ],
            "phrases": [
                {
                    "de": "Wer kann am Samstag einen Kuchen oder Obstsalat mitbringen?",
                    "en": "Who can bring a cake or fruit salad on Saturday?"
                },
                {
                    "de": "Findet das Sommerfest bei Regen im Turnraum statt?",
                    "en": "Does the summer party take place in the gym if it rains?"
                },
                {
                    "de": "Ich kann gerne eine Stunde lang am Getränkestand helfen.",
                    "en": "I can gladly help at the drinks stall for an hour."
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_kita2_1",
                "title": "Mithilfe beim Sommerfest",
                "titleEN": "Helping Out at the Summer Party",
                "script": "Hallo Frau Krüger! Nächste Woche Samstag ist ja unser großes Kita-Sommerfest. Können Sie uns noch irgendwo helfen? - Hallo Frau Weber! Sehr gerne, ich habe am Samstagvormittag Zeit. Was wird noch gebraucht? - Wir suchen noch Eltern für den Aufbau der Bänke ab 13 Uhr oder für den Waffelstand von 15 bis 16 Uhr. - Dann übernehme ich gerne den Waffelstand um 15 Uhr! Soll ich auch noch Waffelteig vorbereiten? - Oh, das wäre fantastisch! Eine Schüssel Teig würde uns sehr helfen.",
                "translation": "Hello Ms. Krüger! Next week Saturday is our big daycare summer party. Can you still help us somewhere? - Hello Ms. Weber! Very gladly, I have time on Saturday morning. What is still needed? - We are still looking for parents to set up the benches from 1 PM or for the waffle stall from 3 to 4 PM. - Then I'll gladly take the waffle stall at 3 PM! Should I also prepare waffle batter? - Oh, that would be fantastic! A bowl of batter would help us a lot.",
                "vocabSupport": [
                    {
                        "word": "übernehmen",
                        "translation": "to take over / handle"
                    },
                    {
                        "word": "der Waffelstand",
                        "translation": "waffle stall"
                    },
                    {
                        "word": "vorbereiten",
                        "translation": "to prepare"
                    }
                ],
                "fillBlank": {
                    "sentence": "Frau Krüger hilft von 15 bis 16 Uhr am _____.",
                    "sentenceEN": "Ms. Krüger helps at the _____ from 3 to 4 PM.",
                    "target": "Waffelstand",
                    "options": [
                        "Getränkestand",
                        "Waffelstand",
                        "Büchertisch"
                    ]
                },
                "role": {
                    "speaker1": "Können Sie auf einen kleinen Zettel schreiben, ob im Teig Nüsse oder Milch sind?",
                    "speaker1EN": "Can you write on a small note whether there are nuts or milk in the batter?",
                    "options": [
                        "Mein Sohn hat heute eine neue Jacke an.",
                        "Ja klar, das ist wegen der Allergien sehr wichtig.",
                        "Der Supermarkt schließt um 20 Uhr."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Frau Krüger baut ab 13 Uhr die Bänke im Garten auf.",
                    "statementEN": "Ms. Krüger sets up the benches in the garden from 1 PM.",
                    "correct": false,
                    "explanation": "Falsch: Sie übernimmt den Waffelstand von 15 bis 16 Uhr."
                }
            },
            {
                "id": "a2_hoer_kita2_2",
                "title": "Abholen und Regenplan besprechen",
                "titleEN": "Discussing Pickup and Rain Plan",
                "script": "Guten Morgen! Ich wollte kurz fragen: Was passiert am Samstag, wenn es regnet? - Guten Morgen! Wir beobachten den Wetterbericht genau. Bei leichtem Regen spannen wir große Pavillons im Garten auf. Falls es stark gewittert, gehen wir mit allen Stationen in die Turnhalle nebenan. - Gut zu wissen! Und ab wie viel Uhr endet das Fest offiziell? - Um 18 Uhr räumen wir gemeinsam auf, danach können alle Familien gemütlich nach Hause gehen.",
                "translation": "Good morning! I wanted to ask briefly: What happens on Saturday if it rains? - Good morning! We are watching the weather forecast closely. In light rain we set up large pavilions in the garden. If there is a heavy thunderstorm, we move all stations into the gym next door. - Good to know! And at what time does the party officially end? - At 6 PM we tidy up together, after which all families can head home comfortably.",
                "vocabSupport": [
                    {
                        "word": "beobachten",
                        "translation": "to watch / monitor"
                    },
                    {
                        "word": "gewittern",
                        "translation": "to have a thunderstorm"
                    },
                    {
                        "word": "aufräumen",
                        "translation": "to tidy up"
                    }
                ],
                "fillBlank": {
                    "sentence": "Bei starkem Gewitter findet das Fest in der _____ nebenan statt.",
                    "sentenceEN": "In a heavy thunderstorm, the party takes place in the _____ next door.",
                    "target": "Turnhalle",
                    "options": [
                        "Bibliothek",
                        "Küche",
                        "Turnhalle"
                    ]
                },
                "role": {
                    "speaker1": "Bringen Sie am Samstag auch die Großeltern Ihres Sohnes mit?",
                    "speaker1EN": "Are you also bringing your son's grandparents on Saturday?",
                    "options": [
                        "Ja, Oma und Opa freuen sich schon sehr auf das Kinderprogramm.",
                        "Ich habe meine Brille im Büro liegen lassen.",
                        "Am Dienstag fahren wir nach Hamburg."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Bei leichtem Regen wird das Sommerfest sofort abgesagt.",
                    "statementEN": "In light rain, the summer party is cancelled immediately.",
                    "correct": false,
                    "explanation": "Falsch: Bei leichtem Regen werden große Pavillons im Garten aufgespannt."
                }
            }
        ]
    },
    "jugendherberge": {
        "title": "Jugendherberge & Check-in",
        "titleEN": "Youth Hostel & Check-in",
        "emoji": "🛏️",
        "warmup": {
            "vocab": [
                {
                    "word": "das Mehrbettzimmer",
                    "gender": "das",
                    "translation": "dormitory / shared room",
                    "example": "Wir schlafen in einem Vierbettzimmer.",
                    "exampleEN": "We are sleeping in a four-bed room."
                },
                {
                    "word": "die Bettwäsche",
                    "gender": "die",
                    "translation": "bed linen",
                    "example": "Die Bettwäsche liegt im Schrank bereit.",
                    "exampleEN": "The bed linen is ready in the wardrobe."
                },
                {
                    "word": "der Mitgliedsausweis",
                    "gender": "der",
                    "translation": "membership card",
                    "example": "Für Jugendherbergen braucht man einen Mitgliedsausweis.",
                    "exampleEN": "For youth hostels you need a membership card."
                },
                {
                    "word": "die Nachtruhe",
                    "gender": "die",
                    "translation": "lights out / quiet hours",
                    "example": "Ab 22 Uhr beginnt hier die Nachtruhe.",
                    "exampleEN": "Quiet hours start here at 10 PM."
                },
                {
                    "word": "das Schließfach",
                    "gender": "das",
                    "translation": "locker",
                    "example": "Wertsachen schließen Sie im Schließfach ein.",
                    "exampleEN": "Lock valuables in the locker."
                }
            ],
            "phrases": [
                {
                    "de": "Von wann bis wann gibt es morgen früh Frühstück?",
                    "en": "From when to when is breakfast served tomorrow morning?"
                },
                {
                    "de": "Kann ich mein Gepäck nach dem Check-out hier unterstellen?",
                    "en": "Can I store my luggage here after check-out?"
                },
                {
                    "de": "Haben wir im Zimmer ein eigenes Bad oder eine Gemeinschaftsdusche?",
                    "en": "Do we have a private bathroom in the room or a shared shower?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_jh_1",
                "title": "Ankunft in der Jugendherberge",
                "titleEN": "Arriving at the Youth Hostel",
                "script": "Herzlich willkommen in der Jugendherberge Heidelberg! Haben Sie eine Reservierung? - Ja, auf den Namen Singh für drei Nächte im Zweibettzimmer. - Super, ich sehe Ihre Buchung. Darf ich bitte Ihren Ausweis sehen? - Hier bitte. Ist das Frühstück im Preis enthalten? - Ja, das Frühstücksbuffet ist von 7:00 bis 9:30 Uhr inklusive. Hier ist Ihre Zimmerkarte für Raum 204 im zweiten Stock. Bettwäsche finden Sie auf dem Bett, bitte beziehen Sie es selbst.",
                "translation": "Welcome to the Heidelberg Youth Hostel! Do you have a reservation? - Yes, under the name Singh for three nights in a twin room. - Great, I see your booking. May I please see your ID? - Here you go. Is breakfast included in the price? - Yes, the breakfast buffet from 7:00 to 9:30 AM is included. Here is your room keycard for room 204 on the second floor. You'll find bed linen on the bed; please make the bed yourself.",
                "vocabSupport": [
                    {
                        "word": "enthalten",
                        "translation": "included"
                    },
                    {
                        "word": "die Zimmerkarte",
                        "translation": "room keycard"
                    },
                    {
                        "word": "beziehen",
                        "translation": "to put sheets on (a bed)"
                    }
                ],
                "fillBlank": {
                    "sentence": "Das Frühstücksbuffet gibt es morgens von 7:00 bis _____ Uhr.",
                    "sentenceEN": "The breakfast buffet is served in the morning from 7:00 to _____.",
                    "target": "9:30",
                    "options": [
                        "8:30",
                        "9:30",
                        "11:00"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie auch noch den WLAN-Zugangscode für die Lobby und die Zimmer?",
                    "speaker1EN": "Would you also like the Wi-Fi access code for the lobby and the rooms?",
                    "options": [
                        "Ich esse mittags am liebsten Suppe.",
                        "Der Bahnhof liegt drei Kilometer entfernt.",
                        "Ja bitte, den nehme ich gerne mit."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Die Betten im Zimmer sind bei Ankunft bereits fertig bezogen.",
                    "statementEN": "The beds in the room are already made upon arrival.",
                    "correct": false,
                    "explanation": "Falsch: Die Mitarbeiterin sagt 'bitte beziehen Sie es selbst'."
                }
            },
            {
                "id": "a2_hoer_jh_2",
                "title": "Gepäckaufbewahrung am Abreisetag",
                "titleEN": "Luggage Storage on Departure Day",
                "script": "Guten Morgen! Ich checke jetzt aus, mein Zug fährt aber erst heute Nachmittag um 16 Uhr. Kann ich meinen Rucksack bis dahin hier lassen? - Natürlich! Dafür haben wir unseren kostenlosen Gepäckraum direkt hinter der Rezeption. - Das ist sehr praktisch. Bis wie viel Uhr muss die Bettwäsche abgezogen sein? - Bitte ziehen Sie die Laken bis 10 Uhr ab und werfen Sie sie in den großen Wäschekorb auf dem Flur.",
                "translation": "Good morning! I am checking out now, but my train doesn't leave until 4 PM this afternoon. Can I leave my backpack here until then? - Of course! For that we have our free luggage room right behind reception. - That is very practical. By what time does the bed linen have to be stripped? - Please strip the sheets by 10 AM and drop them in the large laundry basket in the hallway.",
                "vocabSupport": [
                    {
                        "word": "der Gepäckraum",
                        "translation": "luggage room"
                    },
                    {
                        "word": "abziehen",
                        "translation": "to strip (bed linen)"
                    },
                    {
                        "word": "der Wäschekorb",
                        "translation": "laundry basket"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der Gast kann seinen Rucksack kostenlos im _____ hinter der Rezeption lassen.",
                    "sentenceEN": "The guest can leave his backpack for free in the _____ behind reception.",
                    "target": "Gepäckraum",
                    "options": [
                        "Speisesaal",
                        "Gepäckraum",
                        "Fahrradkeller"
                    ]
                },
                "role": {
                    "speaker1": "Hier ist Ihre Gepäckmarke mit der Nummer 14. Verlieren Sie sie bitte nicht!",
                    "speaker1EN": "Here is your luggage tag with number 14. Please don't lose it!",
                    "options": [
                        "Danke, ich stecke die Marke direkt sicher in meinen Geldbeutel.",
                        "Morgen scheint den ganzen Tag die Sonne.",
                        "Ich habe gestern ein Museum besucht."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Die Gepäckaufbewahrung kostet 5 Euro pro Rucksack.",
                    "statementEN": "Luggage storage costs 5 euros per backpack.",
                    "correct": false,
                    "explanation": "Falsch: Die Mitarbeiterin sagt 'unseren kostenlosen Gepäckraum'."
                }
            }
        ]
    },
    "versicherungsmakler": {
        "title": "Versicherung & Schadensmeldung",
        "titleEN": "Insurance & Claim Report",
        "emoji": "🛡️",
        "warmup": {
            "vocab": [
                {
                    "word": "die Haftpflichtversicherung",
                    "gender": "die",
                    "translation": "personal liability insurance",
                    "example": "Eine private Haftpflichtversicherung ist sehr wichtig.",
                    "exampleEN": "Private liability insurance is very important."
                },
                {
                    "word": "der Schaden",
                    "gender": "der",
                    "translation": "damage",
                    "example": "Bitte melden Sie den Schaden innerhalb einer Woche.",
                    "exampleEN": "Please report the damage within one week."
                },
                {
                    "word": "die Versicherungsnummer",
                    "gender": "die",
                    "translation": "policy number",
                    "example": "Halten Sie Ihre Versicherungsnummer bereit.",
                    "exampleEN": "Have your policy number ready."
                },
                {
                    "word": "der Kostenvoranschlag",
                    "gender": "der",
                    "translation": "repair estimate",
                    "example": "Schicken Sie uns den Kostenvoranschlag per Mail.",
                    "exampleEN": "Send us the repair estimate by email."
                },
                {
                    "word": "übernehmen",
                    "gender": "verb",
                    "translation": "to cover (costs)",
                    "example": "Die Versicherung übernimmt die vollen Kosten.",
                    "exampleEN": "The insurance covers the full costs."
                }
            ],
            "phrases": [
                {
                    "de": "Mir ist aus Versehen die Vase meiner Freundin heruntergefallen.",
                    "en": "I accidentally dropped my friend's vase."
                },
                {
                    "de": "Welche Dokumente muss ich für die Erstattung einreichen?",
                    "en": "Which documents do I have to submit for reimbursement?"
                },
                {
                    "de": "Wie hoch ist meine jährliche Selbstbeteiligung?",
                    "en": "How high is my annual deductible?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_vers2_1",
                "title": "Einen Unfallschaden melden",
                "titleEN": "Reporting Accidental Damage",
                "script": "Versicherung SicherPlus, guten Tag! - Guten Tag, hier ist Hannah Vogel. Ich habe eine private Haftpflichtversicherung bei Ihnen und möchte einen kleinen Schaden melden. - Gerne, Frau Vogel. Was ist denn genau passiert? - Ich habe gestern bei einer Bekannten versehentlich Kaffee über ihren Laptop geschüttet. Jetzt funktioniert die Tastatur nicht mehr. - Oh, das ist unangenehm, aber genau dafür haben Sie die Haftpflicht! Schicken Sie uns bitte ein kurzes Foto des Geräts und die Rechnung von der Reparaturwerkstatt per E-Mail.",
                "translation": "SicherPlus Insurance, good day! - Good day, this is Hannah Vogel. I have personal liability insurance with you and would like to report minor damage. - Gladly, Ms. Vogel. What happened exactly? - Yesterday at an acquaintance's place I accidentally spilled coffee over her laptop. Now the keyboard no longer works. - Oh, that's unpleasant, but that's exactly why you have liability insurance! Please send us a short photo of the device and the invoice from the repair shop by email.",
                "vocabSupport": [
                    {
                        "word": "versehentlich",
                        "translation": "accidentally"
                    },
                    {
                        "word": "schütten",
                        "translation": "to spill / pour"
                    },
                    {
                        "word": "unangenehm",
                        "translation": "unpleasant"
                    }
                ],
                "fillBlank": {
                    "sentence": "Frau Vogel hat versehentlich _____ über den Laptop einer Bekannten geschüttet.",
                    "sentenceEN": "Ms. Vogel accidentally spilled _____ over an acquaintance's laptop.",
                    "target": "Kaffee",
                    "options": [
                        "Wasser",
                        "Kaffee",
                        "Saft"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie Ihre achtstellige Versicherungsnummer gerade zur Hand?",
                    "speaker1EN": "Do you have your eight-digit policy number handy right now?",
                    "options": [
                        "Mein Laptop ist schon fünf Jahre alt.",
                        "Ja, sie lautet 4488-2211.",
                        "Ich trinke meinen Kaffee immer schwarz."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Die Haftpflichtversicherung zahlt niemals bei Schäden an fremden Laptops.",
                    "statementEN": "Liability insurance never pays for damage to other people's laptops.",
                    "correct": false,
                    "explanation": "Falsch: Der Berater sagt 'genau dafür haben Sie die Haftpflicht!'."
                }
            },
            {
                "id": "a2_hoer_vers2_2",
                "title": "Neue Adresse und Tarif prüfen",
                "titleEN": "Checking New Address and Policy",
                "script": "Hallo, ich ziehe nächste Woche um und möchte meine neue Wohnadresse für meine Hausratversicherung durchgeben. - Sehr gerne! Wie lautet Ihre neue Anschrift und wie groß ist die neue Wohnung? - Ich ziehe in die Hauptstraße 22, und die Wohnung hat 75 Quadratmeter – vorher hatte ich nur 55. - Danke für die Info! Da die Wohnung größer ist, passen wir die Versicherungssumme leicht an. Der Monatsbeitrag steigt dann um drei Euro auf insgesamt 14 Euro.",
                "translation": "Hello, I am moving next week and would like to give you my new home address for my household contents insurance. - Gladly! What is your new address and how big is the new apartment? - I am moving to Hauptstraße 22, and the apartment is 75 square meters – previously I only had 55. - Thanks for the info! Since the apartment is larger, we'll adjust the insured sum slightly. The monthly premium then increases by three euros to a total of 14 euros.",
                "vocabSupport": [
                    {
                        "word": "die Hausratversicherung",
                        "translation": "household contents insurance"
                    },
                    {
                        "word": "die Anschrift",
                        "translation": "address"
                    },
                    {
                        "word": "anpassen",
                        "translation": "to adjust"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der neue Monatsbeitrag beträgt insgesamt _____ Euro.",
                    "sentenceEN": "The new monthly premium is _____ euros in total.",
                    "target": "14",
                    "options": [
                        "11",
                        "14",
                        "25"
                    ]
                },
                "role": {
                    "speaker1": "Ab welchem genauen Datum wohnen Sie in der Hauptstraße 22?",
                    "speaker1EN": "From which exact date will you be living at Hauptstraße 22?",
                    "options": [
                        "Mein Sofa ist leider sehr schwer.",
                        "Die Miete bezahle ich immer am Monatsanfang.",
                        "Ab dem 1. November beginnt mein neuer Mietvertrag."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Die neue Wohnung ist kleiner als die alte Wohnung.",
                    "statementEN": "The new apartment is smaller than the old apartment.",
                    "correct": false,
                    "explanation": "Falsch: Die neue Wohnung hat 75 Quadratmeter, vorher waren es nur 55."
                }
            }
        ]
    },
    "gartenmarkt": {
        "title": "Gartencenter & Pflanzenpflege",
        "titleEN": "Garden Center & Plant Care",
        "emoji": "🪴",
        "warmup": {
            "vocab": [
                {
                    "word": "die Balkonpflanze",
                    "gender": "die",
                    "translation": "balcony plant",
                    "example": "Welche Balkonpflanze braucht wenig Sonne?",
                    "exampleEN": "Which balcony plant needs little sun?"
                },
                {
                    "word": "die Blumenerde",
                    "gender": "die",
                    "translation": "potting soil",
                    "example": "Ich brauche einen 20-Liter-Sack Blumenerde.",
                    "exampleEN": "I need a 20-liter bag of potting soil."
                },
                {
                    "word": "der Blumentopf",
                    "gender": "der",
                    "translation": "flowerpot",
                    "example": "Dieser Blumentopf hat ein Loch für Wasser.",
                    "exampleEN": "This flowerpot has a drainage hole."
                },
                {
                    "word": "gießen",
                    "gender": "verb",
                    "translation": "to water",
                    "example": "Im Sommer muss man die Blumen abends gießen.",
                    "exampleEN": "In summer you must water the flowers in the evening."
                },
                {
                    "word": "frostfest",
                    "gender": "adj",
                    "translation": "frost-resistant",
                    "example": "Sind diese Töpfe auch im Winter frostfest?",
                    "exampleEN": "Are these pots also frost-resistant in winter?"
                }
            ],
            "phrases": [
                {
                    "de": "Mein Balkon liegt auf der Nordseite und hat fast nur Schatten.",
                    "en": "My balcony faces north and has almost only shade."
                },
                {
                    "de": "Wie oft muss ich diesen Ficus umtopfen?",
                    "en": "How often do I need to repot this ficus?"
                },
                {
                    "de": "Gibt es hier auch frische Küchenkräuter wie Basilikum?",
                    "en": "Are there also fresh kitchen herbs like basil here?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_gart_1",
                "title": "Pflanzen für einen schattigen Balkon",
                "titleEN": "Plants for a Shady Balcony",
                "script": "Guten Tag! Ich möchte meinen Balkon bepflanzen, aber er bekommt leider fast keine direkte Sonne. Was wächst dort gut? - Da sind Hortensien, Farne oder Fuchsien perfekt geeignet! Sie blühen den ganzen Sommer über auch im Schatten. - Das klingt schön! Welche Erde soll ich dazu nehmen? - Am besten nehmen Sie unsere hochwertige Balkonpflanzenerde, ein 20-Liter-Sack kostet 6,50 Euro. Und vergessen Sie nicht, alle zwei Wochen ein bisschen Flüssigdünger ins Gießwasser zu geben.",
                "translation": "Good day! I would like to plant my balcony, but unfortunately it gets almost no direct sun. What grows well there? - Hydrangeas, ferns, or fuchsias are perfectly suited there! They bloom all summer long even in the shade. - That sounds nice! Which soil should I use for that? - It's best to take our high-quality balcony plant soil; a 20-liter bag costs 6.50 euros. And don't forget to add a little liquid fertilizer to the watering water every two weeks.",
                "vocabSupport": [
                    {
                        "word": "der Schatten",
                        "translation": "shade"
                    },
                    {
                        "word": "blühen",
                        "translation": "to bloom"
                    },
                    {
                        "word": "der Flüssigdünger",
                        "translation": "liquid fertilizer"
                    }
                ],
                "fillBlank": {
                    "sentence": "Ein 20-Liter-Sack Balkonpflanzenerde kostet _____ Euro.",
                    "sentenceEN": "A 20-liter bag of balcony plant soil costs _____ euros.",
                    "target": "6,50",
                    "options": [
                        "3,50",
                        "6,50",
                        "12,00"
                    ]
                },
                "role": {
                    "speaker1": "Soll ich Ihnen den schweren Sack Erde gleich bis zu Ihrem Auto tragen helfen?",
                    "speaker1EN": "Should I help carry the heavy bag of soil to your car right away?",
                    "options": [
                        "Das ist sehr nett von Ihnen, vielen Dank!",
                        "Mein Balkon ist im dritten Stock.",
                        "Ich trinke morgens immer Orangensaft."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Fuchsien brauchen unbedingt den ganzen Tag pralle Sonne.",
                    "statementEN": "Fuchsias definitely need full sun all day long.",
                    "correct": false,
                    "explanation": "Falsch: Der Berater empfiehlt Fuchsien gerade für einen schattigen Balkon."
                }
            },
            {
                "id": "a2_hoer_gart_2",
                "title": "Kräutertöpfe für die Küche",
                "titleEN": "Herb Pots for the Kitchen",
                "script": "Hallo, ich suche frische Kräuter für meine sonnige Fensterbank in der Küche – am liebsten Basilikum, Rosmarin und Minze. - Gerne! Alle drei Kräuter stehen gleich vorne im Gewächshaus in Bio-Qualität. Ein Topf kostet 2,90 Euro. - Super, brauche ich dafür besondere Töpfe? - Ja, setzen Sie sie zu Hause in etwas größere Tontöpfe mit Untersetzer um. Wichtig ist, dass keine Staunässe entsteht, sonst faulen die Wurzeln.",
                "translation": "Hello, I am looking for fresh herbs for my sunny kitchen windowsill – preferably basil, rosemary, and mint. - Gladly! All three herbs are right up front in the greenhouse in organic quality. One pot costs 2.90 euros. - Great, do I need special pots for them? - Yes, repot them at home into slightly larger clay pots with saucers. It is important that waterlogging doesn't occur, otherwise the roots rot.",
                "vocabSupport": [
                    {
                        "word": "die Fensterbank",
                        "translation": "windowsill"
                    },
                    {
                        "word": "der Untersetzer",
                        "translation": "saucer / drip tray"
                    },
                    {
                        "word": "die Staunässe",
                        "translation": "waterlogging"
                    }
                ],
                "fillBlank": {
                    "sentence": "Ein Topf Bio-Kräuter kostet _____ Euro.",
                    "sentenceEN": "One pot of organic herbs costs _____ euros.",
                    "target": "2,90",
                    "options": [
                        "1,50",
                        "2,90",
                        "4,90"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie gleich noch drei passende Tontöpfe mitnehmen?",
                    "speaker1EN": "Would you like to take three matching clay pots as well?",
                    "options": [
                        "Ich koche heute Abend Nudeln mit Tomatensauce.",
                        "Ja gerne, zeigen Sie mir bitte die mittelgroßen Töpfe.",
                        "Die S-Bahn kommt in fünf Minuten."
                    ],
                    "correct": 1
                },
                "trueFalse": {
                    "statement": "Staunässe ist sehr gut für die Wurzeln von Kräutern.",
                    "statementEN": "Waterlogging is very good for herb roots.",
                    "correct": false,
                    "explanation": "Falsch: Bei Staunässe faulen die Wurzeln."
                }
            }
        ]
    },
    "musikschule": {
        "title": "Musikschule & Probestunde",
        "titleEN": "Music School & Trial Lesson",
        "emoji": "🎸",
        "warmup": {
            "vocab": [
                {
                    "word": "die Probestunde",
                    "gender": "die",
                    "translation": "trial lesson",
                    "example": "Die erste Probestunde ist bei uns gratis.",
                    "exampleEN": "The first trial lesson is free with us."
                },
                {
                    "word": "das Leihinstrument",
                    "gender": "das",
                    "translation": "rental instrument",
                    "example": "Anfänger können ein Leihinstrument mieten.",
                    "exampleEN": "Beginners can rent an instrument."
                },
                {
                    "word": "der Einzelunterricht",
                    "gender": "der",
                    "translation": "one-on-one lesson",
                    "example": "Ich möchte 45 Minuten Einzelunterricht.",
                    "exampleEN": "I would like 45 minutes of one-on-one lessons."
                },
                {
                    "word": "die Noten",
                    "gender": "die (pl.)",
                    "translation": "sheet music",
                    "example": "Kannst du schon Noten lesen?",
                    "exampleEN": "Can you already read sheet music?"
                },
                {
                    "word": "üben",
                    "gender": "verb",
                    "translation": "to practice",
                    "example": "Man sollte täglich zwanzig Minuten üben.",
                    "exampleEN": "You should practice twenty minutes daily."
                }
            ],
            "phrases": [
                {
                    "de": "Bieten Sie auch Gitarrenunterricht für erwachsene Anfänger an?",
                    "en": "Do you also offer guitar lessons for adult beginners?"
                },
                {
                    "de": "Kann man ein Klavier oder eine Geige für zu Hause ausleihen?",
                    "en": "Can you rent a piano or a violin for home?"
                },
                {
                    "de": "Wie lange dauert eine Unterrichtseinheit?",
                    "en": "How long does one lesson last?"
                }
            ]
        },
        "dialogues": [
            {
                "id": "a2_hoer_musik_1",
                "title": "Gitarrenkurs für Erwachsene",
                "titleEN": "Guitar Course for Adults",
                "script": "Musikschule Klangwelt, guten Tag! - Guten Tag, ich heiße Amir und bin 28 Jahre alt. Ich habe noch nie ein Instrument gespielt, möchte aber gerne Akustikgitarre lernen. Bieten Sie Kurse für Erwachsene an? - Natürlich! Viele unserer Schülerinnen und Schüler fangen erst als Erwachsene an. Sie können gerne nächste Woche Mittwoch um 18 Uhr zu einer kostenlosen Probestunde kommen. - Muss ich dafür schon eine eigene Gitarre kaufen? - Nein, für die Probestunde stellen wir Ihnen ein Leihinstrument bereit.",
                "translation": "Klangwelt Music School, good day! - Good day, my name is Amir and I am 28 years old. I have never played an instrument before, but would like to learn acoustic guitar. Do you offer courses for adults? - Of course! Many of our students only start as adults. You are welcome to come next Wednesday at 6 PM for a free trial lesson. - Do I have to buy my own guitar for that already? - No, for the trial lesson we will provide a loaner instrument for you.",
                "vocabSupport": [
                    {
                        "word": "Akustikgitarre",
                        "translation": "acoustic guitar"
                    },
                    {
                        "word": "anfangen",
                        "translation": "to start / begin"
                    },
                    {
                        "word": "bereitstellen",
                        "translation": "to provide"
                    }
                ],
                "fillBlank": {
                    "sentence": "Die kostenlose Probestunde findet am Mittwoch um _____ Uhr statt.",
                    "sentenceEN": "The free trial lesson takes place on Wednesday at _____ o'clock.",
                    "target": "18",
                    "options": [
                        "15",
                        "18",
                        "21"
                    ]
                },
                "role": {
                    "speaker1": "Möchten Sie nach der Probestunde lieber Einzelunterricht oder in einer kleinen Dreiergruppe lernen?",
                    "speaker1EN": "After the trial lesson, would you prefer one-on-one lessons or learning in a small group of three?",
                    "options": [
                        "Das Konzert gestern Abend war fantastisch.",
                        "Ich spiele am Wochenende gerne Tennis.",
                        "Eine kleine Dreiergruppe klingt toll, da lernt man auch andere Leute kennen."
                    ],
                    "correct": 2
                },
                "trueFalse": {
                    "statement": "Amir muss für die Probestunde bereits eine eigene Gitarre mitbringen.",
                    "statementEN": "Amir must already bring his own guitar for the trial lesson.",
                    "correct": false,
                    "explanation": "Falsch: Die Musikschule stellt für die Probestunde ein Leihinstrument bereit."
                }
            },
            {
                "id": "a2_hoer_musik_2",
                "title": "Klavierunterricht für die Tochter",
                "titleEN": "Piano Lessons for Daughter",
                "script": "Hallo! Meine siebenjährige Tochter Mia möchte gerne Klavier lernen. Haben Sie am Nachmittag noch freie Termine? - Hallo! Ja, donnerstags um 15:30 Uhr hat unsere Klavierlehrerin Frau Klein noch 30 Minuten frei. Für Kinder im Grundschulalter ist eine halbe Stunde Einzelunterricht ideal. - Wie viel kostet der Unterricht im Monat? - Der Monatsbeitrag liegt bei 68 Euro. In den Schulferien findet kein Unterricht statt.",
                "translation": "Hello! My seven-year-old daughter Mia would like to learn piano. Do you still have free slots in the afternoon? - Hello! Yes, on Thursdays at 3:30 PM our piano teacher Ms. Klein still has 30 minutes free. For primary school children, half an hour of one-on-one lessons is ideal. - How much do the lessons cost per month? - The monthly fee is 68 euros. During school holidays there are no classes.",
                "vocabSupport": [
                    {
                        "word": "siebenjährig",
                        "translation": "seven-year-old"
                    },
                    {
                        "word": "das Grundschulalter",
                        "translation": "primary school age"
                    },
                    {
                        "word": "der Monatsbeitrag",
                        "translation": "monthly fee"
                    }
                ],
                "fillBlank": {
                    "sentence": "Der 30-minütige Einzelunterricht kostet _____ Euro im Monat.",
                    "sentenceEN": "The 30-minute one-on-one lesson costs _____ euros per month.",
                    "target": "68",
                    "options": [
                        "48",
                        "68",
                        "98"
                    ]
                },
                "role": {
                    "speaker1": "Haben Sie zu Hause schon ein Klavier oder ein Digitalpiano zum Üben?",
                    "speaker1EN": "Do you already have a piano or digital piano at home for practicing?",
                    "options": [
                        "Ja, wir haben letztes Jahr ein gutes Digitalpiano mit Kopfhörern gekauft.",
                        "Meine Tochter geht in die zweite Klasse.",
                        "Wir fahren im August an die Nordsee."
                    ],
                    "correct": 0
                },
                "trueFalse": {
                    "statement": "Der Klavierunterricht findet auch während der Schulferien statt.",
                    "statementEN": "Piano lessons also take place during school holidays.",
                    "correct": false,
                    "explanation": "Falsch: Es wird ausdrücklich gesagt: 'In den Schulferien findet kein Unterricht statt.'"
                }
            }
        ]
    }
};

    /* ============================================================
       PART 3: 15 NEW WRITING STUDIO TASKS (a2_write_56 to a2_write_70)
       ============================================================ */
    const NEW_A2_WRITING_TASKS_4 = [
    {
        "id": "a2_write_56",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🚄",
        "title": "Verspätung am Bahnhof wegen Zugausfall",
        "titleEN": "Delay at Train Station Due to Cancellation",
        "situation": "Sie wollten Ihre Freundin Sara um 17 Uhr am Hauptbahnhof treffen. Ihr Zug hat aber 35 Minuten Verspätung.",
        "situationEN": "You wanted to meet your friend Sara at 5 PM at the main station. However, your train is 35 minutes delayed.",
        "leitpunkte": [
            {
                "de": "Sagen Sie Bescheid, dass Sie sich verspäten.",
                "en": "Let her know that you will be late."
            },
            {
                "de": "Erklären Sie den Grund (Zugausfall / Verspätung).",
                "en": "Explain the reason (train cancellation / delay)."
            },
            {
                "de": "Schlagen Sie einen Treffpunkt (z. B. im Café am Gleis) vor.",
                "en": "Suggest a meeting point (e.g., at the café by the track)."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Liebe Sara,",
                "Hi Sara,"
            ],
            "einleitung": [
                "ich habe leider eine schlechte Nachricht.",
                "es tut mir leid, aber ich komme heute später."
            ],
            "leitpunktePhrases": [
                "Mein Zug hat leider 35 Minuten Verspätung.",
                "Warte bitte nicht in der Kälte draußen.",
                "Lass uns doch direkt im Café neben Gleis 5 treffen."
            ],
            "schluss": [
                "Bis gleich!",
                "Liebe Grüße,"
            ]
        },
        "sampleAnswer": "Liebe Sara,\n\nes tut mir leid, aber ich komme leider 35 Minuten später. Mein Zug hatte eine Störung. Geh bitte schon ins warme Café neben Gleis 5, ich komme direkt dorthin!\n\nBis gleich,\nLukas",
        "sampleAnswerEN": "Dear Sara,\n\nI'm sorry, but I'm unfortunately arriving 35 minutes late. My train had a disruption. Please go into the warm café next to platform 5 already, I'll come straight there!\n\nSee you soon,\nLukas",
        "sampleBreakdown": "✅ 33 Wörter. Klar, freundlich und alle drei Leitpunkte (Verspätung, Grund, Treffpunkt) sind vollständig enthalten."
    },
    {
        "id": "a2_write_57",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🎂",
        "title": "Einladung zur spontanen Geburtstagsparty",
        "titleEN": "Invitation to a Spontaneous Birthday Party",
        "situation": "Sie haben am kommenden Samstag Geburtstag und möchten Ihren Freund Tim spontan zu sich nach Hause einladen.",
        "situationEN": "Your birthday is next Saturday and you want to spontaneously invite your friend Tim to your home.",
        "leitpunkte": [
            {
                "de": "Laden Sie Tim für Samstagabend ein (Uhrzeit nennen).",
                "en": "Invite Tim for Saturday evening (state time)."
            },
            {
                "de": "Schreiben Sie, was es zu essen und zu trinken gibt.",
                "en": "Write what there will be to eat and drink."
            },
            {
                "de": "Bitten Sie Tim um eine kurze Antwort, ob er kommt.",
                "en": "Ask Tim for a quick reply whether he is coming."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Lieber Tim,",
                "Hallo Tim,"
            ],
            "einleitung": [
                "ich feiere am Samstag meinen Geburtstag!",
                "hast du am Samstagabend schon etwas vor?"
            ],
            "leitpunktePhrases": [
                "Ab 19 Uhr gibt es bei mir Pizza und kühle Getränke.",
                "Du musst nichts mitbringen, nur gute Laune.",
                "Gib mir bitte bis Donnerstag kurz Bescheid."
            ],
            "schluss": [
                "Ich würde mich riesig freuen!",
                "Bis Samstag,"
            ]
        },
        "sampleAnswer": "Hallo Tim,\n\nam Samstag feiere ich ab 19 Uhr meinen Geburtstag bei mir! Es gibt selbstgemachte Pizza und kalte Getränke. Bitte gib mir bis Donnerstag kurz Bescheid, ob du Zeit hast.\n\nLiebe Grüße,\nMaya",
        "sampleAnswerEN": "Hello Tim,\n\non Saturday from 7 PM I'm celebrating my birthday at my place! There will be homemade pizza and cold drinks. Please let me know briefly by Thursday if you have time.\n\nBest regards,\nMaya",
        "sampleBreakdown": "✅ 33 Wörter. Alle 3 Punkte (Einladung mit Uhrzeit, Essen/Trinken, Bitte um Rückmeldung) abgedeckt."
    },
    {
        "id": "a2_write_58",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🔑",
        "title": "Wohnungsschlüssel beim Nachbarn abholen",
        "titleEN": "Picking Up Apartment Key from Neighbor",
        "situation": "Sie sind im Büro, aber ein Handwerker kommt um 14 Uhr. Ihr Nachbar Herr Klein hat Ihren Ersatzschlüssel.",
        "situationEN": "You are at the office, but a technician is coming at 2 PM. Your neighbor Mr. Klein has your spare key.",
        "leitpunkte": [
            {
                "de": "Erklären Sie die Situation (Handwerker kommt um 14 Uhr).",
                "en": "Explain the situation (technician coming at 2 PM)."
            },
            {
                "de": "Bitten Sie Herrn Klein, die Tür zu öffnen.",
                "en": "Ask Mr. Klein to open the door."
            },
            {
                "de": "Bedanken Sie sich herzlich und bieten Sie ein Dankeschön an.",
                "en": "Thank him warmly and offer a thank-you gesture."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Hallo Herr Klein,",
                "Lieber Herr Klein,"
            ],
            "einleitung": [
                "ich bin heute leider lange im Büro.",
                "könnten Sie mir heute bitte kurz helfen?"
            ],
            "leitpunktePhrases": [
                "Um 14 Uhr kommt ein Elektriker zu mir.",
                "Könnten Sie ihm bitte mit meinem Ersatzschlüssel aufschließen?",
                "Als Dankeschön bringe ich Ihnen heute Abend Kuchen mit."
            ],
            "schluss": [
                "Vielen lieben Dank!",
                "Beste Grüße,"
            ]
        },
        "sampleAnswer": "Hallo Herr Klein,\n\nich sitze noch im Büro, aber um 14 Uhr kommt ein Elektriker. Könnten Sie ihm bitte mit meinem Ersatzschlüssel die Tür öffnen? Ich bringe Ihnen heute Abend gern Kuchen als Dankeschön!\n\nViele Grüße,\nPaul",
        "sampleAnswerEN": "Hello Mr. Klein,\n\nI'm still at the office, but an electrician is coming at 2 PM. Could you please open the door for him with my spare key? I'll gladly bring you cake tonight as a thank-you!\n\nBest regards,\nPaul",
        "sampleBreakdown": "✅ 36 Wörter. Höflich, klar strukturiert und deckt Situation, Bitte und Dankeschön perfekt ab."
    },
    {
        "id": "a2_write_59",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🛒",
        "title": "Mitbewohner um Einkauf bitten",
        "titleEN": "Asking Roommate to Do Grocery Shopping",
        "situation": "Sie müssen heute Überstunden machen und schaffen es nicht rechtzeitig in den Supermarkt vor Ladenschluss.",
        "situationEN": "You have to work overtime today and won't make it to the supermarket before closing time.",
        "leitpunkte": [
            {
                "de": "Schreiben Sie, warum Sie später nach Hause kommen.",
                "en": "Write why you are coming home later."
            },
            {
                "de": "Bitten Sie Ihren Mitbewohner, zwei Dinge einzukaufen.",
                "en": "Ask your roommate to buy two things."
            },
            {
                "de": "Schreiben Sie, wann Sie das Geld zurückgeben.",
                "en": "Write when you will pay the money back."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Hey Alex,",
                "Hallo Alex,"
            ],
            "einleitung": [
                "ich muss heute leider Überstunden machen.",
                "ich schaffe es heute nicht mehr rechtzeitig."
            ],
            "leitpunktePhrases": [
                "Könntest du bitte noch Milch und frisches Brot mitbringen?",
                "Ich gebe dir das Geld sofort heute Abend zurück.",
                "Bin gegen 20:30 Uhr zu Hause."
            ],
            "schluss": [
                "Danke dir!",
                "Bis später,"
            ]
        },
        "sampleAnswer": "Hey Alex,\n\nich muss heute leider länger arbeiten und schaffe den Supermarkt nicht mehr. Könntest du mir bitte Milch und Vollkornbrot mitbringen? Ich gebe dir das Geld sofort heute Abend bar zurück!\n\nDanke,\nNina",
        "sampleAnswerEN": "Hey Alex,\n\nI unfortunately have to work longer today and won't make it to the supermarket. Could you please bring me milk and whole-grain bread? I'll give you the money back in cash right away tonight!\n\nThanks,\nNina",
        "sampleBreakdown": "✅ 35 Wörter. Natürlicher WG-Ton mit allen drei geforderten Informationen."
    },
    {
        "id": "a2_write_60",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🕶️",
        "title": "Sonnenbrille bei Freunden vergessen",
        "titleEN": "Forgot Sunglasses at Friends' Place",
        "situation": "Sie waren gestern bei Ihrer Freundin Julia zu Besuch und haben dort Ihre teure Sonnenbrille liegen lassen.",
        "situationEN": "You visited your friend Julia yesterday and left your expensive sunglasses there.",
        "leitpunkte": [
            {
                "de": "Bedanken Sie sich für den schönen Abend gestern.",
                "en": "Thank her for the lovely evening yesterday."
            },
            {
                "de": "Fragen Sie, ob Ihre Sonnenbrille bei ihr liegt.",
                "en": "Ask if your sunglasses are at her place."
            },
            {
                "de": "Schlagen Sie vor, wann Sie die Brille abholen können.",
                "en": "Suggest when you can pick up the glasses."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Liebe Julia,",
                "Hi Julia,"
            ],
            "einleitung": [
                "danke nochmals für den tollen Abend gestern!",
                "es war gestern wunderschön bei dir."
            ],
            "leitpunktePhrases": [
                "Ich habe wohl meine schwarze Sonnenbrille bei dir vergessen.",
                "Kannst du bitte kurz auf dem Küchentisch nachschauen?",
                "Ich könnte sie morgen nach der Arbeit um 18 Uhr abholen."
            ],
            "schluss": [
                "Liebe Grüße,",
                "Bis morgen,"
            ]
        },
        "sampleAnswer": "Liebe Julia,\n\ndanke für den schönen Abend gestern! Ich glaube, ich habe meine Sonnenbrille bei dir auf dem Tisch vergessen. Hast du sie gefunden? Ich könnte sie morgen um 18 Uhr kurz abholen.\n\nLG,\nSven",
        "sampleAnswerEN": "Dear Julia,\n\nthanks for the lovely evening yesterday! I think I forgot my sunglasses on your table. Did you find them? I could pick them up briefly tomorrow at 6 PM.\n\nBest,\nSven",
        "sampleBreakdown": "✅ 35 Wörter. Alle drei Leitpunkte (Dank, Frage nach Brille, Abholvorschlag) prägnant umgesetzt."
    },
    {
        "id": "a2_write_61",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🏊",
        "title": "Schwimmbad-Besuch am Sonntag",
        "titleEN": "Swimming Pool Visit on Sunday",
        "situation": "Am Sonntag soll die Sonne scheinen. Sie möchten mit Ihrem Freund Max ins Freibad gehen.",
        "situationEN": "The sun is supposed to shine on Sunday. You want to go to the outdoor pool with your friend Max.",
        "leitpunkte": [
            {
                "de": "Machen Sie den Vorschlag für Sonntag (Uhrzeit & Ort).",
                "en": "Make the suggestion for Sunday (time & place)."
            },
            {
                "de": "Schreiben Sie, was Sie mitbringen (z. B. Snacks, Ball).",
                "en": "Write what you will bring (e.g., snacks, ball)."
            },
            {
                "de": "Fragen Sie, ob ihr zusammen mit dem Fahrrad fahrt.",
                "en": "Ask if you will ride there together by bike."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Hallo Max,",
                "Hey Max,"
            ],
            "einleitung": [
                "am Sonntag wird das Wetter super!",
                "hast du Lust auf eine Abkühlung?"
            ],
            "leitpunktePhrases": [
                "Wollen wir um 11 Uhr ins Freibad gehen?",
                "Ich bringe Obst, Wasser und einen Volleyball mit.",
                "Sollen wir gemeinsam mit dem Fahrrad dorthin fahren?"
            ],
            "schluss": [
                "Schreib mir kurz!",
                "Viele Grüße,"
            ]
        },
        "sampleAnswer": "Hey Max,\n\nam Sonntag soll es 28 Grad werden! Wollen wir um 11 Uhr ins Freibad gehen? Ich bringe Obst und kalte Getränke mit. Sollen wir zusammen mit dem Fahrrad hinfahren?\n\nBis dann,\nTom",
        "sampleAnswerEN": "Hey Max,\n\nit's supposed to be 28 degrees on Sunday! Shall we go to the outdoor pool at 11 AM? I'll bring fruit and cold drinks. Should we ride there together by bike?\n\nSee you,\nTom",
        "sampleBreakdown": "✅ 33 Wörter. Motivierend, kurz und deckt Zeit/Ort, Mitbringsel und Anreise per Fahrrad ab."
    },
    {
        "id": "a2_write_62",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🐶",
        "title": "Hund für ein Wochenende betreuen",
        "titleEN": "Looking After a Dog for a Weekend",
        "situation": "Ihre Schwester fährt am Wochenende weg und hat gefragt, ob Sie auf ihren kleinen Hund Bello aufpassen können.",
        "situationEN": "Your sister is going away for the weekend and asked if you can look after her small dog Bello.",
        "leitpunkte": [
            {
                "de": "Sagen Sie zu, dass Sie auf Bello aufpassen.",
                "en": "Agree to look after Bello."
            },
            {
                "de": "Fragen Sie nach Fressen und Gassizeiten.",
                "en": "Ask about food and walking times."
            },
            {
                "de": "Vereinbaren Sie eine Uhrzeit für die Übergabe am Freitag.",
                "en": "Agree on a time for handover on Friday."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Liebe Anna,",
                "Hi Anna,"
            ],
            "einleitung": [
                "sehr gerne passe ich am Wochenende auf Bello auf!",
                "klar kann ich Bello nehmen."
            ],
            "leitpunktePhrases": [
                "Wie oft bekommt er Futter und wann muss er Gassi gehen?",
                "Wann bringst du ihn am Freitagabend vorbei?",
                "Passt dir 17 Uhr bei mir?"
            ],
            "schluss": [
                "Freue mich schon!",
                "Alles Liebe,"
            ]
        },
        "sampleAnswer": "Liebe Anna,\n\nklar passe ich am Wochenende gern auf Bello auf! Wann bekommt er sein Futter und wie oft muss er Gassi gehen? Passt es dir, wenn du ihn am Freitag um 17 Uhr vorbeibringst?\n\nLiebe Grüße,\nLisa",
        "sampleAnswerEN": "Dear Anna,\n\nof course I'll gladly look after Bello this weekend! When does he get his food and how often does he need to go for a walk? Does it suit you to drop him off Friday at 5 PM?\n\nBest regards,\nLisa",
        "sampleBreakdown": "✅ 36 Wörter. Freundlicher Geschwister-Stil, alle 3 Punkte sind sauber enthalten."
    },
    {
        "id": "a2_write_63",
        "part": "teil1",
        "partBadge": "Teil 1: Informelle SMS",
        "emoji": "🚗",
        "title": "Mitfahrgelegenheit zur Hochzeit anbieten",
        "titleEN": "Offering a Ride to a Wedding",
        "situation": "Ihr Bekannter David und Sie sind am Samstag auf die Hochzeit von Laura eingeladen. Sie fahren mit Ihrem Auto.",
        "situationEN": "Your acquaintance David and you are invited to Laura's wedding on Saturday. You are driving your car.",
        "leitpunkte": [
            {
                "de": "Bieten Sie David an, ihn im Auto mitzunehmen.",
                "en": "Offer David a ride in your car."
            },
            {
                "de": "Nennen Sie die Abfahrtszeit am Samstag.",
                "en": "State the departure time on Saturday."
            },
            {
                "de": "Fragen Sie nach seiner genauen Adresse zum Abholen.",
                "en": "Ask for his exact address for pickup."
            }
        ],
        "targetWords": {
            "min": 20,
            "max": 35,
            "optimal": "25–30"
        },
        "redemittel": {
            "anrede": [
                "Hallo David,",
                "Lieber David,"
            ],
            "einleitung": [
                "ich fahre am Samstag mit dem Auto zu Lauras Hochzeit.",
                "möchtest du am Samstag bei mir mitfahren?"
            ],
            "leitpunktePhrases": [
                "Ich habe noch Platz im Auto und nehme dich gern mit.",
                "Wir müssten spätestens um 13:30 Uhr losfahren.",
                "Schick mir bitte noch deine genaue Straße und Hausnummer."
            ],
            "schluss": [
                "Bis Samstag!",
                "Viele Grüße,"
            ]
        },
        "sampleAnswer": "Hallo David,\n\nich fahre am Samstag mit dem Auto zu Lauras Hochzeit. Möchtest du mitfahren? Ich fahre um 13:30 Uhr los. Schick mir bitte noch deine genaue Adresse, dann hole ich dich ab!\n\nGrüße,\nJan",
        "sampleAnswerEN": "Hello David,\n\nI'm driving to Laura's wedding on Saturday. Would you like a ride? I'm leaving at 1:30 PM. Please send me your exact address, then I'll pick you up!\n\nRegards,\nJan",
        "sampleBreakdown": "✅ 35 Wörter. Alle drei Leitpunkte (Mitfahrgelegenheit, Abfahrtszeit, Adresse) komplett."
    },
    {
        "id": "a2_write_64",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "🦷",
        "title": "Zahnarzttermin wegen Dienstreise verschieben",
        "titleEN": "Rescheduling Dentist Appointment Due to Business Trip",
        "situation": "Sie haben am kommenden Dienstag um 10 Uhr einen Kontrolltermin bei Ihrer Zahnärztin Dr. Bauer. Sie müssen aber kurzfristig auf eine Dienstreise.",
        "situationEN": "You have a checkup appointment with your dentist Dr. Bauer next Tuesday at 10 AM. However, you have to go on a business trip at short notice.",
        "leitpunkte": [
            {
                "de": "Sagen Sie den alten Termin am Dienstag ab und nennen Sie den Grund.",
                "en": "Cancel the old appointment on Tuesday and state the reason."
            },
            {
                "de": "Entschuldigen Sie sich für die kurzfristige Änderung.",
                "en": "Apologize for the short-notice change."
            },
            {
                "de": "Bitten Sie um einen neuen Termin in der nächsten Woche (nachmittags).",
                "en": "Ask for a new appointment next week (in the afternoon)."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrte Frau Dr. Bauer,",
                "Sehr geehrtes Praxisteam,"
            ],
            "einleitung": [
                "vielen Dank für die Terminerinnerung, leider muss ich um eine Änderung bitten.",
                "ich schreibe Ihnen wegen meines Kontrolltermins am kommenden Dienstag um 10:00 Uhr."
            ],
            "leitpunktePhrases": [
                "Leider muss ich diesen Termin absagen, da ich kurzfristig auf eine Dienstreise fahren muss.",
                "Bitte entschuldigen Sie die kurzfristige Absage.",
                "Hätten Sie in der nächsten Woche am Nachmittag ab 16:00 Uhr einen freien Ersatztermin für mich?"
            ],
            "schluss": [
                "Mit freundlichen Grüßen",
                "Vielen Dank für Ihr Verständnis."
            ]
        },
        "sampleAnswer": "Sehr geehrtes Praxisteam,\n\nleider muss ich meinen Kontrolltermin am Dienstag um 10:00 Uhr absagen, da ich kurzfristig auf eine Dienstreise fahren muss. Bitte entschuldigen Sie die späte Nachricht.\n\nKönnten Sie mir bitte einen neuen Termin in der nächsten Woche nachmittags ab 16:00 Uhr geben?\n\nMit freundlichen Grüßen\nKatrin Weber",
        "sampleAnswerEN": "Dear Practice Team,\n\nunfortunately I have to cancel my checkup appointment on Tuesday at 10:00 AM as I have to go on a business trip at short notice. Please excuse the late notice.\n\nCould you please give me a new appointment next week in the afternoon from 4:00 PM?\n\nYours sincerely,\nKatrin Weber",
        "sampleBreakdown": "✅ 48 Wörter. Formell einwandfrei (Sie-Form, klare Begründung, Entschuldigung und konkreter Wunschtermin)."
    },
    {
        "id": "a2_write_65",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "🏋️",
        "title": "Kündigung der Mitgliedschaft im Fitnessstudio",
        "titleEN": "Canceling Gym Membership",
        "situation": "Sie ziehen in eine andere Stadt um und möchten Ihren Vertrag beim Fitnessstudio 'FitAktiv' zum nächstmöglichen Termin kündigen.",
        "situationEN": "You are moving to another city and want to cancel your contract at the 'FitAktiv' gym at the next possible date.",
        "leitpunkte": [
            {
                "de": "Erklären Sie die Kündigung und nennen Sie Ihre Mitgliedsnummer (Nr. 8492).",
                "en": "State the cancellation and give your membership number (#8492)."
            },
            {
                "de": "Nennen Sie den Grund (Umzug in eine andere Stadt).",
                "en": "State the reason (moving to another city)."
            },
            {
                "de": "Bitten Sie um eine schriftliche Bestätigung der Kündigung.",
                "en": "Ask for a written confirmation of the cancellation."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrte Damen und Herren,"
            ],
            "einleitung": [
                "hiermit kündige ich meine Mitgliedschaft in Ihrem Fitnessstudio fristgerecht.",
                "ich wende mich heute mit einer Kündigung an Sie."
            ],
            "leitpunktePhrases": [
                "Meine Mitgliedsnummer lautet 8492.",
                "Der Grund für meine Kündigung ist ein beruflicher Umzug nach Hamburg am 1. Oktober.",
                "Bitte senden Sie mir eine schriftliche Bestätigung mit dem genauen Vertragsende per E-Mail zu."
            ],
            "schluss": [
                "Mit freundlichen Grüßen",
                "Vielen Dank im Voraus."
            ]
        },
        "sampleAnswer": "Sehr geehrte Damen und Herren,\n\nhiermit kündige ich meine Mitgliedschaft (Mitgliedsnummer 8492) zum nächstmöglichen Termin. Der Grund ist mein beruflicher Umzug in eine andere Stadt ab dem 1. Oktober.\n\nBitte senden Sie mir eine kurze schriftliche Kündigungsbestätigung per E-Mail zu.\n\nMit freundlichen Grüßen\nDaniel Richter",
        "sampleAnswerEN": "Dear Sir or Madam,\n\nhereby I cancel my membership (membership number 8492) at the next possible date. The reason is my work-related move to another city from October 1st.\n\nPlease send me a brief written cancellation confirmation by email.\n\nYours sincerely,\nDaniel Richter",
        "sampleBreakdown": "✅ 44 Wörter. Klar, rechtssicher formuliert und deckt alle drei Leitpunkte präzise ab."
    },
    {
        "id": "a2_write_66",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "📦",
        "title": "Reklamation: Falsches Produkt geliefert",
        "titleEN": "Complaint: Wrong Product Delivered",
        "situation": "Sie haben online eine schwarze Winterjacke in Größe M bestellt, aber ein weißes Hemd in Größe XL erhalten.",
        "situationEN": "You ordered a black winter jacket in size M online, but received a white shirt in size XL.",
        "leitpunkte": [
            {
                "de": "Nennen Sie Ihre Bestellnummer (#4021) und das Problem.",
                "en": "State your order number (#4021) and the problem."
            },
            {
                "de": "Beschreiben Sie genau, was geliefert wurde und was Sie bestellt haben.",
                "en": "Describe exactly what was delivered and what you ordered."
            },
            {
                "de": "Bitten Sie um kostenlosen Umtausch und ein Rücksende-Etikett.",
                "en": "Ask for a free exchange and a return label."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrte Damen und Herren,"
            ],
            "einleitung": [
                "ich habe heute mein Paket zur Bestellung #4021 erhalten.",
                "leider gab es bei meiner Online-Bestellung (#4021) einen Fehler."
            ],
            "leitpunktePhrases": [
                "Statt der bestellten schwarzen Winterjacke in Größe M lag ein weißes Hemd in XL im Paket.",
                "Ich möchte das Hemd natürlich zurücksenden und die richtige Jacke erhalten.",
                "Bitte schicken Sie mir ein kostenloses Rücksende-Etikett per E-Mail."
            ],
            "schluss": [
                "Mit freundlichen Grüßen"
            ]
        },
        "sampleAnswer": "Sehr geehrte Damen und Herren,\n\nbei meiner Bestellung #4021 ist leider ein Fehler passiert: Ich habe eine schwarze Winterjacke in Größe M bestellt, aber ein weißes Hemd in Größe XL erhalten.\n\nBitte schicken Sie mir ein kostenloses Rücksende-Etikett und senden Sie mir die richtige Jacke zu.\n\nMit freundlichen Grüßen\nElena Koch",
        "sampleAnswerEN": "Dear Sir or Madam,\n\nunfortunately an error occurred with my order #4021: I ordered a black winter jacket in size M, but received a white shirt in size XL.\n\nPlease send me a free return label and ship me the correct jacket.\n\nYours sincerely,\nElena Koch",
        "sampleBreakdown": "✅ 48 Wörter. Sachlich, höflich und alle Details klar benannt."
    },
    {
        "id": "a2_write_67",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "🏨",
        "title": "Anfrage für Familienzimmer im Hotel",
        "titleEN": "Inquiry for Family Room at a Hotel",
        "situation": "Sie planen einen Urlaub vom 12. bis 16. August in Österreich und schreiben dem Hotel 'Alpenblick' wegen eines Zimmers.",
        "situationEN": "You are planning a vacation from August 12 to 16 in Austria and are writing to Hotel 'Alpenblick' regarding a room.",
        "leitpunkte": [
            {
                "de": "Fragen Sie nach einem Familienzimmer (2 Erwachsene, 2 Kinder) vom 12.–16. August.",
                "en": "Ask for a family room (2 adults, 2 children) from Aug 12–16."
            },
            {
                "de": "Fragen Sie nach Frühstück und Parkplatz für Ihr Auto.",
                "en": "Ask about breakfast and parking for your car."
            },
            {
                "de": "Bitten Sie um den Gesamtpreis für alle vier Nächte.",
                "en": "Ask for the total price for all four nights."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrte Damen und Herren,"
            ],
            "einleitung": [
                "wir planen im August einen Familienurlaub in Ihrer Region.",
                "wir interessieren uns für einen Aufenthalt in Ihrem Hotel."
            ],
            "leitpunktePhrases": [
                "Haben Sie vom 12. bis 16. August noch ein Familienzimmer für zwei Erwachsene und zwei Kinder frei?",
                "Ist das Frühstücksbuffet inklusive und gibt es einen kostenlosen Parkplatz?",
                "Wie hoch wäre der Gesamtpreis für die vier Übernachtungen?"
            ],
            "schluss": [
                "Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen"
            ]
        },
        "sampleAnswer": "Sehr geehrte Damen und Herren,\n\nhaben Sie vom 12. bis 16. August noch ein Familienzimmer für zwei Erwachsene und zwei Kinder frei? Außerdem möchten wir wissen, ob Frühstück und ein Parkplatz inklusive sind.\n\nKönnten Sie uns bitte den Gesamtpreis für vier Nächte nennen?\n\nMit freundlichen Grüßen\nMarkus Stein",
        "sampleAnswerEN": "Dear Sir or Madam,\n\ndo you still have a family room free from August 12 to 16 for two adults and two children? We would also like to know if breakfast and a parking space are included.\n\nCould you please tell us the total price for four nights?\n\nYours sincerely,\nMarkus Stein",
        "sampleBreakdown": "✅ 48 Wörter. Perfekt strukturierte Reiseanfrage mit allen drei Leitpunkten."
    },
    {
        "id": "a2_write_68",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "💼",
        "title": "Urlaubsantrag an den Chef schreiben",
        "titleEN": "Writing a Vacation Request to Boss",
        "situation": "Sie möchten im September zwei Wochen Urlaub nehmen und schreiben Ihrem Vorgesetzten Herrn Wagner eine E-Mail.",
        "situationEN": "You want to take two weeks' vacation in September and are writing an email to your supervisor Mr. Wagner.",
        "leitpunkte": [
            {
                "de": "Nennen Sie das genaue Datum für Ihren Urlaubswunsch.",
                "en": "State the exact dates for your vacation request."
            },
            {
                "de": "Schreiben Sie, wer Sie während dieser Zeit vertritt (Kollegin Frau Becker).",
                "en": "Write who will cover for you during this time (colleague Ms. Becker)."
            },
            {
                "de": "Bitten Sie um Genehmigung des Antrags.",
                "en": "Ask for approval of the request."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrter Herr Wagner,"
            ],
            "einleitung": [
                "ich möchte hiermit meinen Sommerurlaub beantragen.",
                "ich schreibe Ihnen bezüglich meines Urlaubs im September."
            ],
            "leitpunktePhrases": [
                "Ich würde gerne vom 7. bis 18. September zwei Wochen Urlaub nehmen.",
                "Meine Kollegin Frau Becker ist in dieser Zeit im Büro und übernimmt meine Vertretung.",
                "Ich hoffe, Sie können diesen Zeitraum genehmigen."
            ],
            "schluss": [
                "Vielen Dank im Voraus. Mit freundlichen Grüßen"
            ]
        },
        "sampleAnswer": "Sehr geehrter Herr Wagner,\n\nich möchte gerne vom 7. bis einschließlich 18. September zwei Wochen Urlaub nehmen. Meine Kollegin Frau Becker hat sich bereits bereit erklärt, mich in dieser Zeit zu vertreten.\n\nIch würde mich sehr freuen, wenn Sie diesen Urlaubsantrag genehmigen könnten.\n\nMit freundlichen Grüßen\nAnja Schuster",
        "sampleAnswerEN": "Dear Mr. Wagner,\n\nI would like to take two weeks of vacation from September 7 through 18. My colleague Ms. Becker has already agreed to cover for me during this time.\n\nI would be very pleased if you could approve this vacation request.\n\nYours sincerely,\nAnja Schuster",
        "sampleBreakdown": "✅ 46 Wörter. Professioneller Ton, genaue Daten und klare Vertretungsregelung."
    },
    {
        "id": "a2_write_69",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "📚",
        "title": "Anfrage an Stadtbibliothek wegen Leihfrist",
        "titleEN": "Inquiry to City Library About Loan Period",
        "situation": "Sie haben drei Bücher ausgeliehen, sind aber diese Woche krank und können sie nicht pünktlich zurückbringen.",
        "situationEN": "You borrowed three books, but are sick this week and cannot return them on time.",
        "leitpunkte": [
            {
                "de": "Erklären Sie das Problem (krank, Rückgabe am Freitag nicht möglich).",
                "en": "Explain the problem (sick, return on Friday not possible)."
            },
            {
                "de": "Nennen Sie Ihre Ausweisnummer (#2290) und bitten Sie um Verlängerung.",
                "en": "State your library card number (#2290) and ask for an extension."
            },
            {
                "de": "Fragen Sie, ob dabei Versäumnisgebühren entstehen.",
                "en": "Ask whether late fees will apply."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrtes Bibliotheksteam,",
                "Sehr geehrte Damen und Herren,"
            ],
            "einleitung": [
                "ich schreibe Ihnen wegen meiner aktuell ausgeliehenen Bücher."
            ],
            "leitpunktePhrases": [
                "Leider bin ich diese Woche krank und kann die drei Bücher am Freitag nicht zurückbringen.",
                "Meine Ausweisnummer lautet 2290. Könnten Sie die Leihfrist bitte um eine Woche verlängern?",
                "Fallen bei dieser Verlängerung zusätzliche Gebühren an?"
            ],
            "schluss": [
                "Vielen Dank für Ihre Hilfe! Mit freundlichen Grüßen"
            ]
        },
        "sampleAnswer": "Sehr geehrtes Bibliotheksteam,\n\nleider bin ich diese Woche krank und kann meine drei Bücher am Freitag nicht zurückbringen. Könnten Sie die Leihfrist für meine Ausweisnummer 2290 bitte um eine Woche verlängern? Entstehen dadurch Gebühren?\n\nVielen Dank und mit freundlichen Grüßen\nTobias Frank",
        "sampleAnswerEN": "Dear Library Team,\n\nunfortunately I am sick this week and cannot return my three books on Friday. Could you please extend the loan period for my card number 2290 by one week? Will any fees apply?\n\nThank you and kind regards,\nTobias Frank",
        "sampleBreakdown": "✅ 43 Wörter. Höflich, kompakt und alle 3 Leitpunkte sauber beantwortet."
    },
    {
        "id": "a2_write_70",
        "part": "teil2",
        "partBadge": "Teil 2: Formelle E-Mail",
        "emoji": "🚌",
        "title": "Nachfrage wegen vergessener Tasche im Bus",
        "titleEN": "Inquiry About Forgotten Bag on the Bus",
        "situation": "Sie haben gestern Abend Ihre blaue Sporttasche im Stadtbus (Linie 12) vergessen und schreiben dem Fundbüro der Verkehrsbetriebe.",
        "situationEN": "You forgot your blue sports bag on the city bus (Line 12) yesterday evening and are writing to the transit authority lost-and-found office.",
        "leitpunkte": [
            {
                "de": "Nennen Sie Linie, Datum und Uhrzeit der Busfahrt.",
                "en": "State line, date, and time of the bus ride."
            },
            {
                "de": "Beschreiben Sie die Tasche genau (Farbe, Inhalt).",
                "en": "Describe the bag accurately (color, contents)."
            },
            {
                "de": "Geben Sie Ihre Telefonnummer an und fragen Sie nach den Abholzeiten.",
                "en": "Give your phone number and ask about pickup hours."
            }
        ],
        "targetWords": {
            "min": 30,
            "max": 50,
            "optimal": "38–45"
        },
        "redemittel": {
            "anrede": [
                "Sehr geehrte Damen und Herren,"
            ],
            "einleitung": [
                "ich habe gestern Abend etwas im Stadtbus verloren."
            ],
            "leitpunktePhrases": [
                "Ich bin gestern gegen 19:15 Uhr mit der Linie 12 Richtung Hauptbahnhof gefahren.",
                "Dabei habe ich meine blaue Sporttasche (mit Sportschuhen und einem Handtuch) vergessen.",
                "Sie erreichen mich unter 0171 998877. Wann könnte ich die Tasche gegebenenfalls abholen?"
            ],
            "schluss": [
                "Mit freundlichen Grüßen"
            ]
        },
        "sampleAnswer": "Sehr geehrte Damen und Herren,\n\ngestern gegen 19:15 Uhr habe ich im Bus der Linie 12 meine blaue Sporttasche (mit Sportschuhen und einem grünen Handtuch) vergessen. Wurde sie gefunden?\n\nMeine Telefonnummer ist 0171 998877. Wann sind Ihre Abholzeiten?\n\nMit freundlichen Grüßen\nMiriam Vogel",
        "sampleAnswerEN": "Dear Sir or Madam,\n\nyesterday around 7:15 PM I forgot my blue sports bag (with sports shoes and a green towel) on bus line 12. Was it found?\n\nMy phone number is 0171 998877. What are your pickup hours?\n\nYours sincerely,\nMiriam Vogel",
        "sampleBreakdown": "✅ 44 Wörter. Alle drei Leitpunkte (Linie/Zeit, Beschreibung, Telefon/Abholzeiten) vollständig enthalten."
    }
];

    /* ============================================================
       PART 4: 45 NEW SPEAKING PRACTICE SESSIONS
       - 15 Teil 1 Cue Cards (card_54 to card_68)
       - 15 Teil 2 Monologues (mono_52 to mono_66) with Malayalam Phonetics
       - 15 Teil 3 Planning Scenarios (plan_48 to plan_62)
       ============================================================ */
    const NEW_A2_SPEAKING_DATA_4 = {
    "teil1_cue_cards": [
        {
            "id": "card_54",
            "theme": "Einkaufen & Preise",
            "themeEN": "Shopping & Prices",
            "keyword": "Rabatt",
            "keywordEN": "discount",
            "emoji": "🏷️",
            "modelQuestion": "Achten Sie beim Einkaufen von Kleidung oft auf einen Rabatt?",
            "modelQuestionEN": "Do you often look out for a discount when buying clothes?",
            "modelAnswer": "Ja, im Sommerschlussverkauf kaufe ich gerne Jacken mit 30 Prozent Rabatt.",
            "modelAnswerEN": "Yes, during the summer sale I like buying jackets with a 30 percent discount.",
            "tip": "Nutzen Sie 'auf etwas achten' oder fragen Sie mit 'Wann gibt es...?'"
        },
        {
            "id": "card_55",
            "theme": "Wohnen & Haushalt",
            "themeEN": "Living & Household",
            "keyword": "Geschirrspüler",
            "keywordEN": "dishwasher",
            "emoji": "🍽️",
            "modelQuestion": "Haben Sie in Ihrer Küche einen Geschirrspüler oder spülen Sie mit der Hand?",
            "modelQuestionEN": "Do you have a dishwasher in your kitchen or do you wash by hand?",
            "modelAnswer": "Zum Glück haben wir einen Geschirrspüler, das spart jeden Abend viel Zeit.",
            "modelAnswerEN": "Luckily we have a dishwasher, that saves a lot of time every evening.",
            "tip": "Fragen Sie nach der Ausstattung der Küche mit 'Haben Sie...?'"
        },
        {
            "id": "card_56",
            "theme": "Gesundheit & Alltag",
            "themeEN": "Health & Daily Life",
            "keyword": "Kopfschmerzen",
            "keywordEN": "headache",
            "emoji": "🤕",
            "modelQuestion": "Was machen Sie, wenn Sie nach der Arbeit Kopfschmerzen haben?",
            "modelQuestionEN": "What do you do when you have a headache after work?",
            "modelAnswer": "Ich trinke zuerst ein großes Glas Wasser und gehe kurz an die frische Luft.",
            "modelAnswerEN": "First I drink a large glass of water and go out into the fresh air briefly.",
            "tip": "Verwenden Sie einen Nebensatz mit 'wenn' für Bedingungen."
        },
        {
            "id": "card_57",
            "theme": "Arbeit & Beruf",
            "themeEN": "Work & Profession",
            "keyword": "Mittagspause",
            "keywordEN": "lunch break",
            "emoji": "🥗",
            "modelQuestion": "Wie lange dauert Ihre Mittagspause im Büro normalerweise?",
            "modelQuestionEN": "How long does your lunch break at the office usually last?",
            "modelAnswer": "Meine Mittagspause dauert 45 Minuten und ich esse meistens mit Kollegen.",
            "modelAnswerEN": "My lunch break lasts 45 minutes and I usually eat with colleagues.",
            "tip": "Fragen Sie nach der Dauer mit 'Wie lange...?' oder dem Ort mit 'Wo...?'."
        },
        {
            "id": "card_58",
            "theme": "Medien & Technik",
            "themeEN": "Media & Technology",
            "keyword": "Kopfhörer",
            "keywordEN": "headphones",
            "emoji": "🎧",
            "modelQuestion": "Benutzen Sie in der U-Bahn oft Kopfhörer zum Musikhören?",
            "modelQuestionEN": "Do you often use headphones in the subway to listen to music?",
            "modelAnswer": "Ja, unterwegs höre ich mit meinen Bluetooth-Kopfhörern immer Podcasts oder Musik.",
            "modelAnswerEN": "Yes, on the go I always listen to podcasts or music with my Bluetooth headphones.",
            "tip": "Denken Sie an das Wort 'benutzen' oder 'tragen'."
        },
        {
            "id": "card_59",
            "theme": "Reisen & Verkehr",
            "themeEN": "Travel & Transport",
            "keyword": "Verspätung",
            "keywordEN": "delay",
            "emoji": "⏱️",
            "modelQuestion": "Hat Ihr Zug auf dem Weg zur Arbeit manchmal Verspätung?",
            "modelQuestionEN": "Is your train sometimes delayed on the way to work?",
            "modelAnswer": "Leider ja, besonders im Winter hat die S-Bahn manchmal zehn Minuten Verspätung.",
            "modelAnswerEN": "Unfortunately yes, especially in winter the S-Bahn is sometimes ten minutes late.",
            "tip": "Verwenden Sie die feste Wendung 'Verspätung haben'."
        },
        {
            "id": "card_60",
            "theme": "Freizeit & Kultur",
            "themeEN": "Leisure & Culture",
            "keyword": "Stadtpark",
            "keywordEN": "city park",
            "emoji": "🌳",
            "modelQuestion": "Gehen Sie am Wochenende gerne im Stadtpark spazieren?",
            "modelQuestionEN": "Do you like going for a walk in the city park on the weekend?",
            "modelAnswer": "Ja, bei schönem Wetter treffe ich dort Freunde oder lese auf einer Bank.",
            "modelAnswerEN": "Yes, in nice weather I meet friends there or read on a bench.",
            "tip": "Kombinieren Sie 'gern' mit einer Aktivität im Park."
        },
        {
            "id": "card_61",
            "theme": "Essen & Kochen",
            "themeEN": "Food & Cooking",
            "keyword": "Nachtisch",
            "keywordEN": "dessert",
            "emoji": "🍨",
            "modelQuestion": "Was essen Sie nach einem guten Abendessen am liebsten als Nachtisch?",
            "modelQuestionEN": "What do you like eating best for dessert after a good dinner?",
            "modelAnswer": "Ich liebe frisches Schokoladeneis oder einen kleinen Obstsalat.",
            "modelAnswerEN": "I love fresh chocolate ice cream or a small fruit salad.",
            "tip": "Fragen Sie mit 'Was...?' und nutzen Sie 'als Nachtisch'."
        },
        {
            "id": "card_62",
            "theme": "Lernen & Sprache",
            "themeEN": "Learning & Language",
            "keyword": "Wörterbuch",
            "keywordEN": "dictionary",
            "emoji": "📖",
            "modelQuestion": "Benutzen Sie beim Deutschlernen ein digitales Wörterbuch auf dem Handy?",
            "modelQuestionEN": "Do you use a digital dictionary on your phone when learning German?",
            "modelAnswer": "Ja, ich schaue neue Wörter sofort in einer App nach und schreibe sie auf.",
            "modelAnswerEN": "Yes, I look up new words immediately in an app and write them down.",
            "tip": "Nutzen Sie 'benutzen' oder 'nachschauen'."
        },
        {
            "id": "card_63",
            "theme": "Wetter & Kleidung",
            "themeEN": "Weather & Clothing",
            "keyword": "Regenschirm",
            "keywordEN": "umbrella",
            "emoji": "☂️",
            "modelQuestion": "Nehmen Sie heute einen Regenschirm mit oder bleibt es trocken?",
            "modelQuestionEN": "Are you taking an umbrella today or will it stay dry?",
            "modelAnswer": "Ich stecke lieber einen kleinen Regenschirm ein, weil Wolken am Himmel sind.",
            "modelAnswerEN": "I'd rather pack a small umbrella because there are clouds in the sky.",
            "tip": "Das trennbare Verb 'mitnehmen' steht am Ende der Frage."
        },
        {
            "id": "card_64",
            "theme": "Feste & Geschenke",
            "themeEN": "Celebrations & Gifts",
            "keyword": "Blumenstrauß",
            "keywordEN": "bouquet of flowers",
            "emoji": "💐",
            "modelQuestion": "Schenken Sie zum Geburtstag oder zum Muttertag gerne einen Blumenstrauß?",
            "modelQuestionEN": "Do you like giving a bouquet of flowers for a birthday or Mother's Day?",
            "modelAnswer": "Ja, meine Mutter freut sich immer sehr über frische rote Rosen oder Tulpen.",
            "modelAnswerEN": "Yes, my mother is always very happy about fresh red roses or tulips.",
            "tip": "Verwenden Sie Dativ bei der Person ('Wem schenken Sie...?')."
        },
        {
            "id": "card_65",
            "theme": "Bank & Geld",
            "themeEN": "Bank & Money",
            "keyword": "Bargeld",
            "keywordEN": "cash",
            "emoji": "💶",
            "modelQuestion": "Bezahlen Sie beim Bäcker lieber mit Bargeld oder mit Karte?",
            "modelQuestionEN": "Do you prefer paying with cash or by card at the bakery?",
            "modelAnswer": "Kleine Beträge unter zehn Euro bezahle ich meistens mit Bargeld.",
            "modelAnswerEN": "I mostly pay small amounts under ten euros with cash.",
            "tip": "Alternativfrage mit 'lieber ... oder ...' klingt sehr natürlich."
        },
        {
            "id": "card_66",
            "theme": "Umwelt & Alltag",
            "themeEN": "Environment & Daily Life",
            "keyword": "Stofftasche",
            "keywordEN": "cloth bag",
            "emoji": "🛍️",
            "modelQuestion": "Bringen Sie in den Supermarkt immer Ihre eigene Stofftasche mit?",
            "modelQuestionEN": "Do you always bring your own cloth bag to the supermarket?",
            "modelAnswer": "Ja, das schont die Umwelt und ich spare jedes Mal Geld für Tüten.",
            "modelAnswerEN": "Yes, that protects the environment and I save money on bags every time.",
            "tip": "Nutzen Sie 'mitbringen' mit Akkusativ."
        },
        {
            "id": "card_67",
            "theme": "Familie & Kinder",
            "themeEN": "Family & Children",
            "keyword": "Spielplatz",
            "keywordEN": "playground",
            "emoji": "🛝",
            "modelQuestion": "Gibt es in der Nähe Ihrer Wohnung einen schönen Spielplatz?",
            "modelQuestionEN": "Is there a nice playground near your apartment?",
            "modelAnswer": "Ja, direkt hinter unserem Haus gibt es einen modernen Spielplatz mit Schaukel.",
            "modelAnswerEN": "Yes, right behind our building there is a modern playground with a swing.",
            "tip": "Klassische Frage mit 'Gibt es in der Nähe...?'."
        },
        {
            "id": "card_68",
            "theme": "Post & Pakete",
            "themeEN": "Post & Parcels",
            "keyword": "Briefmarke",
            "keywordEN": "postage stamp",
            "emoji": "📮",
            "modelQuestion": "Wo kaufen Sie Ihre Briefmarken, wenn Sie eine Postkarte verschicken?",
            "modelQuestionEN": "Where do you buy your stamps when you send a postcard?",
            "modelAnswer": "Ich kaufe sie entweder am Automaten oder direkt in der Postfiliale.",
            "modelAnswerEN": "I buy them either at the machine or directly at the post office branch.",
            "tip": "Fragen Sie nach dem Ort mit 'Wo...?'."
        }
    ],
    "teil2_monologues": [
        {
            "id": "mono_52",
            "title": "Mein Lieblingsfrühstück am Sonntag",
            "titleEN": "My Favorite Sunday Breakfast",
            "emoji": "🥐",
            "cues": [
                {
                    "de": "Wann frühstücke ich?",
                    "en": "When do I have breakfast?"
                },
                {
                    "de": "Was esse und trinke ich?",
                    "en": "What do I eat and drink?"
                },
                {
                    "de": "Mit wem frühstücke ich?",
                    "en": "Who do I have breakfast with?"
                },
                {
                    "de": "Warum mag ich das?",
                    "en": "Why do I like it?"
                }
            ],
            "sentences": [
                {
                    "de": "Am Sonntag schlafe ich lange und frühstücke erst um zehn Uhr.",
                    "en": "On Sunday I sleep in and only have breakfast at ten o'clock.",
                    "mal": "അം സോൺടാഗ് ഷ്ലാഫെ ഇഹ് ലാങ്ഗെ ഉണ്ട് ഫ്ര്യൂഷ്ട്യൂക്കെ എർസ്റ്റ് ഉം സെഹ്ൻ ഉവർ."
                },
                {
                    "de": "Ich hole frische Brötchen und Croissants von der Bäckerei um die Ecke.",
                    "en": "I get fresh rolls and croissants from the bakery around the corner.",
                    "mal": "ഇഹ് ഹോലെ ഫ്രിഷെ ബ്രോട്ട്ഹെൻ ഉണ്ട് ക്രൊവാസോൺസ് ഫോൺ ഡെർ ബെക്കറൈ ഉം ദീ എക്കെ."
                },
                {
                    "de": "Dazu gibt es Rührei, Käse, Marmelade und einen großen Kaffee mit Milch.",
                    "en": "With that there is scrambled eggs, cheese, jam, and a large coffee with milk.",
                    "mal": "ദാത്സു ഗിബ്റ്റ് എസ് റ്യൂർഐ, കേസെ, മാർമലാഡെ ഉണ്ട് ഐനെൻ ഗ്രോസെൻ കാഫേ മിറ്റ് മിൽഹ്."
                },
                {
                    "de": "Meine Familie sitzt lange am Tisch und wir sprechen über die Woche.",
                    "en": "My family sits at the table for a long time and we talk about the week.",
                    "mal": "മൈനെ ഫാമീലിയെ സിറ്റ്സ്റ്റ് ലാങ്ഗെ അം ടിഷ് ഉണ്ട് വിയർ ഷ്‌പ്രെഹെൻ യൂബർ ദീ വോഹെ."
                },
                {
                    "de": "Dieses ruhige Frühstück ist für mich die schönste Zeit am Wochenende.",
                    "en": "This quiet breakfast is the nicest time of the weekend for me.",
                    "mal": "ദീസെസ് രൂയിഗെ ഫ്ര്യൂഷ്ട്യൂക്ക് ഇസ്റ്റ് ഫ്യൂർ മിഹ് ദീ ഷോൺസ്റ്റെ സൈറ്റ് അം വോഹെനെൻഡെ."
                }
            ]
        },
        {
            "id": "mono_53",
            "title": "Mein Weg zur Arbeit / zum Kurs",
            "titleEN": "My Commute to Work / Class",
            "emoji": "🚇",
            "cues": [
                {
                    "de": "Welches Verkehrsmittel?",
                    "en": "Which means of transport?"
                },
                {
                    "de": "Wie lange dauert der Weg?",
                    "en": "How long does it take?"
                },
                {
                    "de": "Was mache ich unterwegs?",
                    "en": "What do I do on the way?"
                },
                {
                    "de": "Vor- und Nachteile",
                    "en": "Pros and cons"
                }
            ],
            "sentences": [
                {
                    "de": "Jeden Morgen fahre ich mit der U-Bahn und der Straßenbahn zur Arbeit.",
                    "en": "Every morning I take the subway and the tram to work.",
                    "mal": "യേഡെൻ മോർഗെൻ ഫാഹ്രെ ഇഹ് മിറ്റ് ഡെർ ഉ-ബാൻ ഉണ്ട് ഡെർ ഷ്‌ട്രാസെൻബാൻ സുർ അർബൈറ്റ്."
                },
                {
                    "de": "Die gesamte Fahrt dauert ungefähr dreißig Minuten von Tür zu Tür.",
                    "en": "The entire trip takes about thirty minutes door to door.",
                    "mal": "ദീ ഗെസാംടെ ഫാർട്ട് ദൗവെർട്ട് ഉംഗെഫേർ ഡ്രൈസിഗ് മിനൂട്ടെൻ ഫോൺ ട്യൂർ സു ട്യൂർ."
                },
                {
                    "de": "Während der Fahrt höre ich meistens einen deutschen Podcast oder lerne Vokabeln.",
                    "en": "During the ride I usually listen to a German podcast or learn vocabulary.",
                    "mal": "വേറെൻഡ് ഡെർ ഫാർട്ട് ഹോറെ ഇഹ് മൈസ്റ്റെൻസ് ഐനെൻ ഡോയിറ്റ്ഷെൻ പോഡ്‌കാസ്റ്റ് ഓഡർ ലെർനെ വൊകാബെൽൻ."
                },
                {
                    "de": "Ein Vorteil ist, dass ich keinen Parkplatz suchen muss und kein Benzin bezahle.",
                    "en": "One advantage is that I don't have to look for parking and pay no petrol.",
                    "mal": "ഐൻ ഫോർടൈൽ ഇസ്റ്റ്, ദാസ് ഇഹ് കൈനെൻ പാർക്പ്ലാറ്റ്സ് സൂഹെൻ മുസ് ഉണ്ട് കൈൻ ബെൻസീൻ ബെത്സാലെ."
                },
                {
                    "de": "Nur morgens um acht Uhr ist die Bahn manchmal sehr voll.",
                    "en": "Only at eight in the morning the train is sometimes very crowded.",
                    "mal": "നൂർ മോർഗെൻസ് ഉം അഹ്റ്റ് ഉവർ ഇസ്റ്റ് ദീ ബാൻ മാൻഹ്മാൽ സെഹർ ഫോൾ."
                }
            ]
        },
        {
            "id": "mono_54",
            "title": "Meine Nachbarschaft & Umgebung",
            "titleEN": "My Neighborhood & Surroundings",
            "emoji": "🏘️",
            "cues": [
                {
                    "de": "Wo wohne ich genau?",
                    "en": "Where exactly do I live?"
                },
                {
                    "de": "Geschäfte & Verkehr",
                    "en": "Shops & transport"
                },
                {
                    "de": "Wie sind die Nachbarn?",
                    "en": "How are the neighbors?"
                },
                {
                    "de": "Was gefällt mir besonders?",
                    "en": "What do I like especially?"
                }
            ],
            "sentences": [
                {
                    "de": "Ich wohne seit zwei Jahren in einer ruhigen Seitenstraße im Westen der Stadt.",
                    "en": "I have lived for two years on a quiet side street in the west of the city.",
                    "mal": "ഇഹ് വോഹ്നെ സൈറ്റ് സ്വൈ യാഹ്രെൻ ഇൻ ഐനർ രൂയിഗെൻ സൈറ്റെൻഷ്‌ട്രാസെ ഇം വെസ്റ്റെൻ ഡെർ ഷ്ടാട്ട്."
                },
                {
                    "de": "Gleich um die Ecke gibt es einen Supermarkt, eine Apotheke und eine Haltestelle.",
                    "en": "Right around the corner there is a supermarket, a pharmacy, and a bus stop.",
                    "mal": "ഗ്ലൈഹ് ഉം ദീ എക്കെ ഗിബ്റ്റ് എസ് ഐനെൻ സൂപ്പർമാർക്റ്റ്, ഐനെ അപ്പോത്തേക്കെ ഉണ്ട് ഐനെ ഹാൾട്ടെഷ്ടെല്ലെ."
                },
                {
                    "de": "Meine Nachbarn im Haus sind sehr freundlich und nehmen oft Pakete für mich an.",
                    "en": "My neighbors in the building are very friendly and often accept parcels for me.",
                    "mal": "മൈനെ നാഹ്‌ബാർൻ ഇം ഹൗസ് സിൻഡ് സെഹർ ഫ്രോയിൻഡ്‌ലിഹ് ഉണ്ട് നേഹ്മെൻ ഓഫ്റ്റ് പാക്കെറ്റെ ഫ്യൂർ മിഹ് ആൻ."
                },
                {
                    "de": "In fünf Minuten zu Fuß bin ich in einem großen Park mit alten Bäumen.",
                    "en": "In five minutes on foot I am in a large park with old trees.",
                    "mal": "ഇൻ ഫ്യുൻഫ് മിനൂട്ടെൻ സു ഫുസ് ബിൻ ഇഹ് ഇൻ ഐനെം ഗ്രോസെൻ പാർക്ക് മിറ്റ് ആൾട്ടെൻ ബോയ്‌മെൻ."
                },
                {
                    "de": "Deshalb fühle ich mich in meiner Nachbarschaft rundum wohl.",
                    "en": "That is why I feel completely at home in my neighborhood.",
                    "mal": "ദെസ്ഹാൽബ് ഫ്യൂലെ ഇഹ് മിഹ് ഇൻ മൈനർ നാഹ്‌ബാർഷാഫ്റ്റ് റുണ്ട്ഉം വോൾ."
                }
            ]
        },
        {
            "id": "mono_55",
            "title": "Mein Lieblingsfest im Jahr",
            "titleEN": "My Favorite Celebration of the Year",
            "emoji": "🎉",
            "cues": [
                {
                    "de": "Welches Fest ist es?",
                    "en": "Which celebration is it?"
                },
                {
                    "de": "Wann und mit wem?",
                    "en": "When and with whom?"
                },
                {
                    "de": "Was essen und machen wir?",
                    "en": "What do we eat and do?"
                },
                {
                    "de": "Schöne Erinnerungen",
                    "en": "Fond memories"
                }
            ],
            "sentences": [
                {
                    "de": "Mein schönstes Fest im ganzen Jahr ist das Lichterfest mit meiner Familie.",
                    "en": "My nicest celebration of the whole year is the Festival of Lights with my family.",
                    "mal": "മൈൻ ഷോൺസ്റ്റെസ് ഫെസ്റ്റ് ഇം ഗാൻസെൻ യാഹർ ഇസ്റ്റ് ദാസ് ലിഹ്റ്റർഫെസ്റ്റ് മിറ്റ് മൈനർ ഫാമീലിയെ."
                },
                {
                    "de": "Wir feiern es meistens im Herbst und schmücken die ganze Wohnung mit Kerzen.",
                    "en": "We usually celebrate it in autumn and decorate the whole apartment with candles.",
                    "mal": "വിയർ ഫൈയേൺ എസ് മൈസ്റ്റെൻസ് ഇം ഹെർബ്സ്റ്റ് ഉണ്ട് ഷ്‌മ്യുക്കെൻ ദീ ഗാൻസെ വോഹ്‌നുങ് മിറ്റ് കെർത്സെൻ."
                },
                {
                    "de": "Schon am Morgen kochen wir zusammen viele traditionelle Gerichte und Süßigkeiten.",
                    "en": "Already in the morning we cook many traditional dishes and sweets together.",
                    "mal": "ഷോൺ അം മോർഗെൻ കൊഹെൻ വിയർ സുസമ്മെൻ ഫീലെ ട്രാഡിറ്റ്സിയൊനേലെ ഗെരിഹ്റ്റെ ഉണ്ട് സ്യൂസിഗ്കൈറ്റെൻ."
                },
                {
                    "de": "Am Abend besuchen uns gute Freunde und wir schenken uns kleine Überraschungen.",
                    "en": "In the evening good friends visit us and we give each other small surprises.",
                    "mal": "അം ആബെൻഡ് ബെസൂഹെൻ ഉൻസ് ഗൂട്ടെ ഫ്രോയിൻഡെ ഉണ്ട് വിയർ ഷെൻകെൻ ഉൻസ് ക്ലൈനെ യൂബർറാഷുങ്ഗെൻ."
                },
                {
                    "de": "Dieses Fest erinnert mich immer an meine Heimat und macht mich sehr glücklich.",
                    "en": "This festival always reminds me of my homeland and makes me very happy.",
                    "mal": "ദീസെസ് ഫെസ്റ്റ് എറിന്നർട്ട് മിഹ് ഇമ്മർ ആൻ മൈനെ ഹൈമാറ്റ് ഉണ്ട് മാഹ്റ്റ് മിഹ് സെഹർ ഗ്ല്യുക്ലിഹ്."
                }
            ]
        },
        {
            "id": "mono_56",
            "title": "Mein Handy & meine Lieblings-Apps",
            "titleEN": "My Phone & My Favorite Apps",
            "emoji": "📱",
            "cues": [
                {
                    "de": "Wie oft nutze ich das Handy?",
                    "en": "How often do I use the phone?"
                },
                {
                    "de": "Welche Apps sind wichtig?",
                    "en": "Which apps are important?"
                },
                {
                    "de": "Wie hilft es beim Deutschlernen?",
                    "en": "How does it help with German?"
                },
                {
                    "de": "Digital-Pause machen",
                    "en": "Taking a digital break"
                }
            ],
            "sentences": [
                {
                    "de": "Mein Smartphone ist im Alltag ein sehr praktisches Werkzeug für mich.",
                    "en": "My smartphone is a very practical tool for me in daily life.",
                    "mal": "മൈൻ സ്മാർട്ട്ഫോൺ ഇസ്റ്റ് ഇം ആൾടാഗ് ഐൻ സെഹർ പ്രാക്ടിഷെസ് വെർക്ത്സോയ്ഗ് ഫ്യൂർ മിഹ്."
                },
                {
                    "de": "Ich benutze täglich eine Karten-App für Bus und Bahn sowie ein Online-Wörterbuch.",
                    "en": "Every day I use a maps app for bus and train as well as an online dictionary.",
                    "mal": "ഇഹ് ബെനുത്സെ ടേഗ്‌ലിഹ് ഐനെ കാർട്ടെൻ-ആപ്പ് ഫ്യൂർ ബുസ് ഉണ്ട് ബാൻ സൊവീ ഐൻ ഓൺലൈൻ-വോർട്ടർബുഹ്."
                },
                {
                    "de": "Außerdem habe ich Lernkarten auf dem Handy und übe jeden Abend zehn Minuten Deutsch.",
                    "en": "Besides, I have flashcards on my phone and practice German for ten minutes every evening.",
                    "mal": "ഔസർഡെം ഹാബെ ഇഹ് ലെർൺകാർട്ടെൻ ഔഫ് ഡെം ഹാൻഡി ഉണ്ട് യൂബെ യേഡെൻ ആബെൻഡ് സെഹ്ൻ മിനൂട്ടെൻ ഡോയിറ്റ്ഷ്."
                },
                {
                    "de": "Mit meiner Familie in der Heimat mache ich am Sonntag oft einen Videoanruf.",
                    "en": "With my family back home I often make a video call on Sunday.",
                    "mal": "മിറ്റ് മൈനർ ഫാമീലിയെ ഇൻ ഡെർ ഹൈമാറ്റ് മാഹെ ഇഹ് അം സോൺടാഗ് ഓഫ്റ്റ് ഐനെൻ വീഡിയോ-ആൻറൂഫ്."
                },
                {
                    "de": "Abends nach 21 Uhr schalte ich aber das Handy oft aus, um gut zu schlafen.",
                    "en": "In the evening after 9 PM, however, I often turn off my phone to sleep well.",
                    "mal": "ആബെൻഡ്സ് നാഹ് 21 ഉവർ ഷാൾട്ടെ ഇഹ് ആബർ ദാസ് ഹാൻഡി ഓഫ്റ്റ് ഔസ്, ഉം ഗൂട്ട് സു ഷ്ലാഫെൻ."
                }
            ]
        },
        {
            "id": "mono_57",
            "title": "Ein Besuch beim Arzt in Deutschland",
            "titleEN": "A Visit to the Doctor in Germany",
            "emoji": "🩺",
            "cues": [
                {
                    "de": "Warum ging ich zum Arzt?",
                    "en": "Why did I go to the doctor?"
                },
                {
                    "de": "Termin vereinbaren",
                    "en": "Making an appointment"
                },
                {
                    "de": "Was hat der Arzt gesagt?",
                    "en": "What did the doctor say?"
                },
                {
                    "de": "Medikamente & Besserung",
                    "en": "Medicine & recovery"
                }
            ],
            "sentences": [
                {
                    "de": "Vor einem Monat hatte ich starke Halsschmerzen und leichtes Fieber.",
                    "en": "A month ago I had a bad sore throat and a slight fever.",
                    "mal": "ഫോർ ഐനെം മൊണാട്ട് ഹാറ്റെ ഇഹ് ഷ്ടാർക്കെ ഹാൾസ്‌ഷ്മെർത്സെൻ ഉണ്ട് ലൈഹ്റ്റെസ് ഫീബർ."
                },
                {
                    "de": "Ich habe morgens sofort bei meiner Hausarztpraxis angerufen und einen Termin bekommen.",
                    "en": "In the morning I immediately called my family doctor's office and got an appointment.",
                    "mal": "ഇഹ് ഹാബെ മോർഗെൻസ് സോഫോർട്ട് ബൈ മൈനർ ഹൗസ്ആർട്ട്‌സ്‌പ്രാക്സിസ് ആംഗെറൂഫെൻ ഉണ്ട് ഐനെൻ ടെർമീൻ ബെക്കൊമ്മെൻ."
                },
                {
                    "de": "An der Rezeption musste ich nur meine elektronische Gesundheitskarte zeigen.",
                    "en": "At reception I only had to show my electronic health card.",
                    "mal": "ആൻ ഡെർ റെസെപ്റ്റ്സിയോൺ മുസ്റ്റെ ഇഹ് നൂർ മൈനെ ഇലക്ട്രോണിഷെ ഗെസുൻഡ്ഹൈറ്റ്സ്‌കാർട്ടെ സൈഗെൻ."
                },
                {
                    "de": "Die Ärztin hat mich freundlich untersucht und mir viel Tee und Ruhe empfohlen.",
                    "en": "The doctor examined me kindly and recommended plenty of tea and rest.",
                    "mal": "ദീ എർട്ട്‌സ്റ്റിൻ ഹാറ്റ് മിഹ് ഫ്രോയിൻഡ്‌ലിഹ് ഉന്റർസൂഹ്റ്റ് ഉണ്ട് മിയർ ഫീൽ തേ ഉണ്ട് രൂहे എംപ്‌ഫോലെൻ."
                },
                {
                    "de": "Nach drei Tagen zu Hause im Bett ging es mir zum Glück schon wieder viel besser.",
                    "en": "After three days at home in bed I luckily felt much better already.",
                    "mal": "നാഹ് ഡ്രൈ ടാഗെൻ സു ഹൗസെ ഇം ബെറ്റ് ഗിംഗ് എസ് മിയർ സും ഗ്ല്യുക്ക് ഷോൺ വീഡർ ഫീൽ ബെസ്സർ."
                }
            ]
        },
        {
            "id": "mono_58",
            "title": "Meine Lieblingsjahreszeit: Der Herbst",
            "titleEN": "My Favorite Season: Autumn",
            "emoji": "🍂",
            "cues": [
                {
                    "de": "Warum der Herbst?",
                    "en": "Why autumn?"
                },
                {
                    "de": "Wie ist das Wetter?",
                    "en": "What is the weather like?"
                },
                {
                    "de": "Kleidung & Aktivitäten",
                    "en": "Clothing & activities"
                },
                {
                    "de": "Essen & Gemütlichkeit",
                    "en": "Food & coziness"
                }
            ],
            "sentences": [
                {
                    "de": "Meine Lieblingsjahreszeit in Deutschland ist eindeutig der goldene Herbst.",
                    "en": "My favorite season in Germany is clearly golden autumn.",
                    "mal": "മൈനെ ലീബ്ലിങ്സ്‌യാഹ്രെസ്സൈറ്റ് ഇൻ ഡോയിറ്റ്ഷ്ലാൻഡ് ഇസ്റ്റ് ഐൻഡോയിറ്റിഗ് ഡെർ ഗോൾഡെനെ ഹെർബ്സ്റ്റ്."
                },
                {
                    "de": "Ich finde es wunderschön, wenn sich die Blätter an den Bäumen bunt färben.",
                    "en": "I find it wonderful when the leaves on the trees turn colorful.",
                    "mal": "ഇഹ് ഫിൻഡെ എസ് വുണ്ടർഷോൺ, വെൻ സിഹ് ദീ ബ്ലെറ്റർ ആൻ ഡെൻ ബോയ്‌മെൻ ബുണ്ട് ഫെർബെൻ."
                },
                {
                    "de": "Die Temperaturen sind angenehm kühl, nicht zu heiß und noch nicht eisig kalt.",
                    "en": "The temperatures are pleasantly cool, not too hot and not icy cold yet.",
                    "mal": "ദീ ടെംപറാറ്റൂറെൻ സിൻഡ് ആംഗെനേഹ്മ് ക്യൂൽ, നിഹ്റ്റ് സു ഹൈസ് ഉണ്ട് നോഹ് നിഹ്റ്റ് ഐസിഗ് കാൾട്ട്."
                },
                {
                    "de": "Am Nachmittag ziehe ich meine warme Jacke an und gehe gern im Wald wandern.",
                    "en": "In the afternoon I put on my warm jacket and enjoy hiking in the forest.",
                    "mal": "അം നാഹ്‌മിറ്റാഗ് സീഹെ ഇഹ് മൈനെ വാർമെ യക്കെ ആൻ ഉണ്ട് ഗേഹെ ഗേൺ ഇം വാൾഡ് വാൻഡേൺ."
                },
                {
                    "de": "Danach koche ich zu Hause eine heiße Kürbissuppe und trinke einen Apfeltee.",
                    "en": "Afterwards I cook a hot pumpkin soup at home and drink an apple tea.",
                    "mal": "ദാനാഹ് കൊഹെ ഇഹ് സു ഹൗസെ ഐനെ ഹൈസെ ക്യുർബിസ്‌സുപ്പെ ഉണ്ട് ട്രിൻക്കെ ഐനെൻ അപ്‌ഫെൽതേ."
                }
            ]
        },
        {
            "id": "mono_59",
            "title": "Geld sparen & Einkaufen in Deutschland",
            "titleEN": "Saving Money & Shopping in Germany",
            "emoji": "🛒",
            "cues": [
                {
                    "de": "Wo kaufe ich ein?",
                    "en": "Where do I shop?"
                },
                {
                    "de": "Wie plane ich den Einkauf?",
                    "en": "How do I plan shopping?"
                },
                {
                    "de": "Angebote & Flohmarkt",
                    "en": "Deals & flea market"
                },
                {
                    "de": "Pfand-System",
                    "en": "Bottle deposit system"
                }
            ],
            "sentences": [
                {
                    "de": "Bevor ich in den Supermarkt gehe, schreibe ich mir immer eine genaue Einkaufsliste.",
                    "en": "Before I go to the supermarket, I always write myself an exact shopping list.",
                    "mal": "ബെഫോർ ഇഹ് ഇൻ ഡെൻ സൂപ്പർമാർക്റ്റ് ഗേഹെ, ഷ്‌റൈബെ ഇഹ് മിയർ ഇമ്മർ ഐനെ ഗെനൗവെ ഐൻകൗഫ്‌സ്‌ലിസ്റ്റെ."
                },
                {
                    "de": "So kaufe ich nur die Lebensmittel ein, die ich in dieser Woche wirklich brauche.",
                    "en": "That way I only buy the groceries that I really need this week.",
                    "mal": "സോ കൗഫെ ഇഹ് നൂർ ദീ ലെബെൻസ്മിറ്റെൽ ഐൻ, ദീ ഇഹ് ഇൻ ദീസർ വോഹെ വിർക്ലിഹ് ബ്രൗഹെ."
                },
                {
                    "de": "Frisches Gemüse und Obst kaufe ich samstags manchmal günstig auf dem Wochenmarkt.",
                    "en": "I sometimes buy fresh vegetables and fruit cheaply at the weekly market on Saturdays.",
                    "mal": "ഫ്രിഷെസ് ഗെമ്യൂസെ ഉണ്ട് ഓബ്സ്റ്റ് കൗഫെ ഇഹ് സാംസ്റ്റാഗ്സ് മാൻഹ്മാൽ ഗ്യുൻസ്റ്റീഗ് ഔഫ് ഡെം വോഹെൻമാർക്റ്റ്."
                },
                {
                    "de": "Leere Plastikflaschen und Glasflaschen sammle ich für den Pfandautomaten.",
                    "en": "I collect empty plastic and glass bottles for the deposit return machine.",
                    "mal": "ലേറെ പ്ലാസ്റ്റിക്‌ഫ്ലാഷെൻ ഉണ്ട് ഗ്ലാസ്‌ഫ്ലാഷെൻ സാംലെ ഇഹ് ഫ്യൂർ ഡെൻ ഫാൻഡ്‌ഔട്ടോമാറ്റെൻ."
                },
                {
                    "de": "Für Möbel oder Bücher schaue ich oft nach guten gebrauchten Sachen im Internet.",
                    "en": "For furniture or books I often look for good second-hand items on the internet.",
                    "mal": "ഫ്യൂർ മോബെൽ ഓഡർ ബ്യൂഹർ ഷൗവെ ഇഹ് ഓഫ്റ്റ് നാഹ് ഗൂട്ടെൻ ഗെബ്രൗഹ്റ്റെൻ സാഹെൻ ഇം ഇന്റർനെറ്റ്."
                }
            ]
        },
        {
            "id": "mono_60",
            "title": "Mein Traumurlaub am Meer",
            "titleEN": "My Dream Vacation by the Sea",
            "emoji": "🏖️",
            "cues": [
                {
                    "de": "Wohin möchte ich reisen?",
                    "en": "Where do I want to travel?"
                },
                {
                    "de": "Mit wem und wie lange?",
                    "en": "With whom and how long?"
                },
                {
                    "de": "Was möchte ich dort tun?",
                    "en": "What do I want to do there?"
                },
                {
                    "de": "Unterkunft & Essen",
                    "en": "Accommodation & food"
                }
            ],
            "sentences": [
                {
                    "de": "Nächsten Sommer möchte ich gerne zwei Wochen Urlaub auf einer griechischen Insel machen.",
                    "en": "Next summer I would like to take two weeks' vacation on a Greek island.",
                    "mal": "നേഹ്‌സ്റ്റെൻ സോമ്മർ മൊഹ്റ്റെ ഇഹ് ഗേർണെ സ്വൈ വോഹെൻ ഉർലൗബ് ഔഫ് ഐനർ ഗ്രീഹിഷെൻ ഇൻസെൽ മാഹെൻ."
                },
                {
                    "de": "Ich reise zusammen mit meinem Partner und wir mieten ein kleines Apartment am Strand.",
                    "en": "I am traveling together with my partner and we are renting a small apartment by the beach.",
                    "mal": "ഇഹ് റൈസെ സുസമ്മെൻ മിറ്റ് മൈനെം പാർട്ട്ണർ ഉണ്ട് വിയർ മീറ്റെൻ ഐൻ ക്ലൈനെസ് അപ്പാർട്ട്‌മെന്റ് അം ഷ്‌ട്രാൻഡ്."
                },
                {
                    "de": "Tagsüber möchte ich viel im klaren Wasser schwimmen und am Strand ein Buch lesen.",
                    "en": "During the day I want to swim a lot in the clear water and read a book on the beach.",
                    "mal": "ടാഗ്സ്‌യൂബർ മൊഹ്റ്റെ ഇഹ് ഫീൽ ഇം ക്ലാരെൻ വാസ്സർ ഷ്വിമ്മെൻ ഉണ്ട് അം ഷ്‌ട്രാൻഡ് ഐൻ ബുഹ് ലേസെൻ."
                },
                {
                    "de": "Am Nachmittag erkunden wir kleine Dörfer und fotografieren die alten Häuser.",
                    "en": "In the afternoon we explore small villages and photograph the old houses.",
                    "mal": "അം നാഹ്‌മിറ്റാഗ് എർക്കുൻഡെൻ വിയർ ക്ലൈനെ ഡോർഫർ ഉണ്ട് ഫോട്ടോഗ്രാഫീറെൻ ദീ ആൾട്ടെൻ ഹോയ്സർ."
                },
                {
                    "de": "Abends essen wir in einer Taverne frischen Fisch mit Salat und Blick aufs Meer.",
                    "en": "In the evening we eat fresh fish with salad in a tavern overlooking the sea.",
                    "mal": "ആബെൻഡ്സ് എസ്സെൻ വിയർ ഇൻ ഐനർ താവേർണെ ഫ്രിഷെൻ ഫിഷ് മിറ്റ് സാലാട്ട് ഉണ്ട് ബ്ലിക്ക് ഔഫ്സ് മേർ."
                }
            ]
        },
        {
            "id": "mono_61",
            "title": "Kochen für Freunde am Wochenende",
            "titleEN": "Cooking for Friends on the Weekend",
            "emoji": "🍲",
            "cues": [
                {
                    "de": "Wen lade ich ein?",
                    "en": "Who do I invite?"
                },
                {
                    "de": "Was koche ich?",
                    "en": "What do I cook?"
                },
                {
                    "de": "Vorbereitung & Einkauf",
                    "en": "Preparation & shopping"
                },
                {
                    "de": "Wie verbringen wir den Abend?",
                    "en": "How do we spend the evening?"
                }
            ],
            "sentences": [
                {
                    "de": "Am Samstagabend lade ich oft drei oder vier Freunde zum Essen zu mir ein.",
                    "en": "On Saturday evening I often invite three or four friends to my place for dinner.",
                    "mal": "അം സാംസ്റ്റാഗ്‌ആബെൻഡ് ലാഡെ ഇഹ് ഓഫ്റ്റ് ഡ്രൈ ഓഡർ ഫിയർ ഫ്രോയിൻഡെ സും എസ്സെൻ സു മിയർ ഐൻ."
                },
                {
                    "de": "Meistens koche ich ein aromatisches Gemüsecurry mit Reis oder eine große Lasagne.",
                    "en": "Usually I cook an aromatic vegetable curry with rice or a big lasagna.",
                    "mal": "മൈസ്റ്റെൻസ് കൊഹെ ഇഹ് ഐൻ ആരോമാറ്റിഷെസ് ഗെമ്യൂസെക്കറി മിറ്റ് റൈസ് ഓഡർ ഐനെ ഗ്രോസെ ലസാന്യെ."
                },
                {
                    "de": "Dafür kaufe ich schon am Vormittag frische Kräuter und Gewürze auf dem Markt.",
                    "en": "For that I already buy fresh herbs and spices at the market in the morning.",
                    "mal": "ദാഫ്യൂർ കൗഫെ ഇഹ് ഷോൺ അം ഫോർമിറ്റാഗ് ഫ്രിഷെ ക്രോയ്റ്റർ ഉണ്ട് ഗെവ്യൂർത്സെ ഔഫ് ഡെം മാർക്റ്റ്."
                },
                {
                    "de": "Beim Kochen hören wir gute Musik und jeder hilft ein bisschen beim Schneiden.",
                    "en": "While cooking we listen to good music and everyone helps a bit with chopping.",
                    "mal": "ബൈം കൊഹെൻ ഹോറെൻ വിയർ ഗൂട്ടെ മൂസിക്ക് ഉണ്ട് യേഡർ ഹിൽഫ്റ്റ് ഐൻ ബിസ്‌ഹെൻ ബൈം ഷ്നൈഡെൻ."
                },
                {
                    "de": "Nach dem Dessert spielen wir zusammen ein lustiges Kartenspiel bis Mitternacht.",
                    "en": "After dessert we play a fun card game together until midnight.",
                    "mal": "നാഹ് ഡെം ദെസ്സെർട്ട് ഷ്‌പീലൻ വിയർ സുസമ്മെൻ ഐൻ ലുസ്റ്റിഗെസ് കാർട്ടെൻഷ്‌പീൽ ബിസ് മിറ്റർനാഹ്റ്റ്."
                }
            ]
        },
        {
            "id": "mono_62",
            "title": "Meine Erfahrungen in einer Wohngemeinschaft (WG)",
            "titleEN": "My Experiences in a Shared Flat (WG)",
            "emoji": "🏠",
            "cues": [
                {
                    "de": "Wer wohnt in der WG?",
                    "en": "Who lives in the shared flat?"
                },
                {
                    "de": "Aufgaben & Putzplan",
                    "en": "Tasks & cleaning schedule"
                },
                {
                    "de": "Gemeinsame Zeit",
                    "en": "Time together"
                },
                {
                    "de": "Vorteile einer WG",
                    "en": "Advantages of a WG"
                }
            ],
            "sentences": [
                {
                    "de": "Ich wohne zusammen mit zwei Studenten in einer hellen Dreizimmer-WG.",
                    "en": "I live together with two students in a bright three-room shared flat.",
                    "mal": "ഇഹ് വോഹ്നെ സുസമ്മെൻ മിറ്റ് സ്വൈ ഷ്ടുഡെന്റെൻ ഇൻ ഐനർ ഹെല്ലെൻ ഡ്രൈസിമ്മർ-വേഗെ."
                },
                {
                    "de": "Jeder hat sein eigenes Schlafzimmer, aber die Küche und das Bad teilen wir uns.",
                    "en": "Everyone has their own bedroom, but we share the kitchen and the bathroom.",
                    "mal": "യേഡർ ഹാറ്റ് സൈൻ ഐഗെനെസ് ഷ്ലാഫ്സിമ്മർ, ആബർ ദീ ക്യുഹെ ഉണ്ട് ദാസ് ബാദ് ടൈലെൻ വിയർ ഉൻസ്."
                },
                {
                    "de": "Wir haben einen festen Putzplan an der Tür, damit alles immer sauber bleibt.",
                    "en": "We have a fixed cleaning schedule on the door so everything always stays clean.",
                    "mal": "വിയർ ഹാബെൻ ഐനെൻ ഫെസ്റ്റെൻ പുട്ട്‌സ്‌പ്ലാൻ ആൻ ഡെർ ട്യൂർ, ദാമിറ്റ് അല്ലെസ് ഇമ്മർ സൗബർ ബ്ലൈബ്റ്റ്."
                },
                {
                    "de": "Ein großer Vorteil ist, dass man abends nie allein ist und Deutsch sprechen kann.",
                    "en": "A big advantage is that in the evening you are never alone and can speak German.",
                    "mal": "ഐൻ ഗ്രോസർ ഫോർടൈൽ ഇസ്റ്റ്, ദാസ് മാൻ ആബെൻഡ്സ് നീ അല്ലൈൻ ഇസ്റ്റ് ഉണ്ട് ഡോയിറ്റ്ഷ് ഷ്‌പ്രെഹെൻ കാൻ."
                },
                {
                    "de": "Außerdem teilen wir die Kosten für Internet und Strom und sparen so viel Geld.",
                    "en": "Besides, we split the costs for internet and electricity and save a lot of money that way.",
                    "mal": "ഔസർഡെം ടൈലെൻ വിയർ ദീ കൊസ്റ്റെൻ ഫ്യൂർ ഇന്റർനെറ്റ് ഉണ്ട് ഷ്‌ട്രോം ഉണ്ട് ഷ്‌പാറെൻ സോ ഫീൽ ഗെൽഡ്."
                }
            ]
        },
        {
            "id": "mono_63",
            "title": "Mein Besuch im Museum oder Schloss",
            "titleEN": "My Visit to a Museum or Castle",
            "emoji": "🏛️",
            "cues": [
                {
                    "de": "Welches Museum habe ich besucht?",
                    "en": "Which museum did I visit?"
                },
                {
                    "de": "Mit wem und wann?",
                    "en": "With whom and when?"
                },
                {
                    "de": "Was habe ich dort gesehen?",
                    "en": "What did I see there?"
                },
                {
                    "de": "Mein Eindruck",
                    "en": "My impression"
                }
            ],
            "sentences": [
                {
                    "de": "Letzten Sonntag habe ich mit meiner Sprachgruppe das historische Stadtmuseum besucht.",
                    "en": "Last Sunday I visited the historical city museum with my language group.",
                    "mal": "ലെറ്റ്സ്റ്റെൻ സോൺടാഗ് ഹാബെ ഇഹ് മിറ്റ് മൈനർ ഷ്‌പ്രാഹ്‌ഗ്രുപ്പെ ദാസ് ഹിസ്റ്റോറിഷെ ഷ്ടാട്ട്‌മുസെയും ബെസൂഹ്റ്റ്."
                },
                {
                    "de": "Sonntags kostet der Eintritt in vielen Museen hier nur einen Euro pro Person.",
                    "en": "On Sundays admission in many museums here costs only one euro per person.",
                    "mal": "സോൺടാഗ്സ് കൊസ്റ്റെറ്റ് ഡെർ ഐൻട്രിറ്റ് ഇൻ ഫീലെൻ മുസെയെൻ ഹിയർ നൂർ ഐനെൻ ഒയ്‌റോ പ്രൊ പെർസോൺ."
                },
                {
                    "de": "Wir haben uns eine Ausstellung über das Leben vor hundert Jahren angeschaut.",
                    "en": "We looked at an exhibition about life a hundred years ago.",
                    "mal": "വിയർ ഹാബെൻ ഉൻസ് ഐനെ ഔസ്‌ഷ്ടെല്ലുങ് യൂബർ ദാസ് ലേബെൻ ഫോർ ഹുണ്ടർട്ട് യാഹ്രെൻ ആംഗെഷൗട്ട്."
                },
                {
                    "de": "Besonders interessant fand ich die alten Fotos, Briefe und historischen Straßenbahnen.",
                    "en": "I found the old photos, letters, and historical trams especially interesting.",
                    "mal": "ബെസോണ്ടേഴ്സ് ഇന്റെറെസ്സാന്റ് ഫാൻഡ് ഇഹ് ദീ ആൾട്ടെൻ ഫോട്ടോസ്, ബ്രീഫെ ഉണ്ട് ഹിസ്റ്റോറിഷെൻ ഷ്‌ട്രാസെൻബാനെൻ."
                },
                {
                    "de": "Danach haben wir im Museumscafé noch einen heißen Kakao getrunken und diskutiert.",
                    "en": "Afterwards we drank hot cocoa in the museum café and discussed it.",
                    "mal": "ദാനാഹ് ഹാബെൻ വിയർ ഇം മുസെയുംസ്‌കാഫേ നോഹ് ഐനെൻ ഹൈസെൻ കക്കാവോ ഗെട്രുൻകെൻ ഉണ്ട് ഡിസ്കുടീർട്ട്."
                }
            ]
        },
        {
            "id": "mono_64",
            "title": "Umweltschutz im eigenen Alltag",
            "titleEN": "Environmental Protection in Daily Life",
            "emoji": "♻️",
            "cues": [
                {
                    "de": "Mülltrennung zu Hause",
                    "en": "Waste sorting at home"
                },
                {
                    "de": "Wasser & Strom sparen",
                    "en": "Saving water & electricity"
                },
                {
                    "de": "Mobilität ohne Auto",
                    "en": "Mobility without a car"
                },
                {
                    "de": "Warum ist das wichtig?",
                    "en": "Why is this important?"
                }
            ],
            "sentences": [
                {
                    "de": "Umweltschutz beginnt für mich jeden Tag bei den kleinen Dingen zu Hause.",
                    "en": "For me, environmental protection begins every day with the small things at home.",
                    "mal": "ഉംവെൽറ്റ്‌ഷുട്സ് ബെഗിന്റ് ഫ്യൂർ മിഹ് യേഡെൻ ടാഗ് ബൈ ഡെൻ ക്ലൈനെൻ ഡിംഗെൻ സു ഹൗസെ."
                },
                {
                    "de": "In unserer Küche trennen wir Papier, Plastik, Biomüll und Glas sehr sorgfältig.",
                    "en": "In our kitchen we separate paper, plastic, organic waste, and glass very carefully.",
                    "mal": "ഇൻ ഉൻസെറർ ക്യുഹെ ട്രെന്നെൻ വിയർ പപ്പിയർ, പ്ലാസ്റ്റിക്, ബിയോമ്യുൽ ഉണ്ട് ഗ്ലാസ് സെഹർ സോർഗ്ഫാൾട്ടിഗ്."
                },
                {
                    "de": "Wenn ich ein Zimmer verlasse, mache ich immer sofort das Licht und die Heizung aus.",
                    "en": "When I leave a room, I always immediately turn off the light and the heating.",
                    "mal": "വെൻ ഇഹ് ഐൻ സിമ്മർ ഫെർലാസ്സെ, മാഹെ ഇഹ് ഇമ്മർ സോഫോർട്ട് ദാസ് ലിഹ്റ്റ് ഉണ്ട് ദീ ഹൈറ്റ്‌സുങ് ഔസ്."
                },
                {
                    "de": "Kurze Strecken in der Stadt erledige ich fast immer zu Fuß oder mit dem Fahrrad.",
                    "en": "I do short distances in the city almost always on foot or by bicycle.",
                    "mal": "കുർത്സെ ഷ്‌ട്രെക്കെൻ ഇൻ ഡെർ ഷ്ടാട്ട് എർലെഡിഗെ ഇഹ് ഫാസ്റ്റ് ഇമ്മർ സു ഫുസ് ഓഡർ മിറ്റ് ഡെം ഫാഹ്‌റാഡ്."
                },
                {
                    "de": "So bleiben unsere Luft und unsere Natur auch für die Zukunft sauber.",
                    "en": "That way our air and our nature stay clean for the future too.",
                    "mal": "സോ ബ്ലൈബെൻ ഉൻസെറെ ലുഫ്റ്റ് ഉണ്ട് ഉൻസെറെ നാടൂർ ഔഹ് ഫ്യൂർ ദീ സൂക്കുൻഫ്റ്റ് സൗബർ."
                }
            ]
        },
        {
            "id": "mono_65",
            "title": "Mein Lieblingsfilm & Kinobesuch",
            "titleEN": "My Favorite Movie & Cinema Visit",
            "emoji": "🎬",
            "cues": [
                {
                    "de": "Wie oft gehe ich ins Kino?",
                    "en": "How often do I go to the cinema?"
                },
                {
                    "de": "Welche Filme mag ich?",
                    "en": "Which movies do I like?"
                },
                {
                    "de": "Originalton oder Deutsch?",
                    "en": "Original audio or German?"
                },
                {
                    "de": "Mit wem schaue ich Filme?",
                    "en": "Who do I watch movies with?"
                }
            ],
            "sentences": [
                {
                    "de": "Ich gehe ungefähr einmal im Monat am Freitagabend mit Freunden ins Kino.",
                    "en": "I go to the cinema with friends about once a month on Friday evening.",
                    "mal": "ഇഹ് ഗേഹെ ഉംഗെഫേർ ഐൻമാൽ ഇം മൊണാട്ട് അം ഫ്രൈടാഗ്ആബെൻഡ് മിറ്റ് ഫ്രോയിൻഡെൻ ഇൻസ് കീനോ."
                },
                {
                    "de": "Am liebsten schaue ich lustige Komödien oder spannende Dokumentationen über die Natur.",
                    "en": "I like watching funny comedies or exciting nature documentaries best.",
                    "mal": "അം ലീബ്സ്റ്റെൻ ഷൗവെ ഇഹ് ലുസ്റ്റിഗെ കൊമോഡിയെൻ ഓഡർ ഷ്‌പന്നൻഡെ ഡോക്കുമെന്റാറ്റ്സിയോനെൻ യൂബർ ദീ നാടൂർ."
                },
                {
                    "de": "Manchmal wähle ich deutsche Filme mit Untertiteln, um mein Hörverstehen zu trainieren.",
                    "en": "Sometimes I choose German films with subtitles to train my listening comprehension.",
                    "mal": "മാൻഹ്മാൽ വേലെ ഇഹ് ഡോയിറ്റ്ഷെ ഫിൽമെ മിറ്റ് ഉന്റർടൈറ്റെൽൻ, ഉം മൈൻ ഹോർഫെർഷ്ടേഹെൻ സു ട്രൈനീറെൻ."
                },
                {
                    "de": "Vor dem Film kaufen wir uns immer eine große Portion süßes Popcorn.",
                    "en": "Before the movie we always buy ourselves a large portion of sweet popcorn.",
                    "mal": "ഫോർ ഡെം ഫിൽം കൗഫെൻ വിയർ ഉൻസ് ഇമ്മർ ഐനെ ഗ്രോസെ പോർറ്റ്സിയോൻ സ്യൂസെസ് പോപ്പ്‌കോൺ."
                },
                {
                    "de": "Danach sitzen wir noch im Café und reden darüber, wie uns der Film gefallen hat.",
                    "en": "Afterwards we sit in a café and talk about how we liked the movie.",
                    "mal": "ദാനാഹ് സിറ്റ്സെൻ വിയർ നോഹ് ഇം കാഫേ ഉണ്ട് റേഡെൻ ദാര്യൂബർ, വീ ഉൻസ് ഡെർ ഫിൽം ഗെഫാല്ലെൻ ഹാറ്റ്."
                }
            ]
        },
        {
            "id": "mono_66",
            "title": "Meine Zukunftspläne in Deutschland",
            "titleEN": "My Future Plans in Germany",
            "emoji": "🚀",
            "cues": [
                {
                    "de": "Sprachziele (B1 / B2)",
                    "en": "Language goals (B1 / B2)"
                },
                {
                    "de": "Berufliche Pläne",
                    "en": "Professional plans"
                },
                {
                    "de": "Wohnung & Alltag",
                    "en": "Apartment & daily life"
                },
                {
                    "de": "Neue Kontakte knüpfen",
                    "en": "Making new contacts"
                }
            ],
            "sentences": [
                {
                    "de": "In diesem Jahr möchte ich zuerst die Deutschprüfung A2 sehr gut bestehen.",
                    "en": "This year I first want to pass the German A2 exam very well.",
                    "mal": "ഇൻ ദീസെം യാഹർ മൊഹ്റ്റെ ഇഹ് സുഎർസ്റ്റ് ദീ ഡോയിറ്റ്ഷ്‌പ്ര്യൂഫുങ് ആ2 സെഹർ ഗൂട്ട് ബെഷ്ടേഹെൻ."
                },
                {
                    "de": "Danach melde ich mich sofort für einen B1-Kurs an, um noch sicherer zu sprechen.",
                    "en": "Afterwards I will immediately register for a B1 course to speak even more confidently.",
                    "mal": "ദാനാഹ് മെൽഡെ ഇഹ് മിഹ് സോഫോർട്ട് ഫ്യൂർ ഐനെൻ ബേ1-കുർസ് ആൻ, ഉം നോഹ് സിഹറർ സു ഷ്‌പ്രെഹെൻ."
                },
                {
                    "de": "Beruflich wünsche ich mir eine feste Stelle in einem internationalen Team.",
                    "en": "Professionally I wish for a permanent position in an international team.",
                    "mal": "ബെറൂഫ്‌ലിഹ് വ്യുൻഷെ ഇഹ് മിയർ ഐനെ ഫെസ്റ്റെ ഷ്ടെല്ലെ ഇൻ ഐനെം ഇന്റർനാറ്റ്സിയൊനാലെൻ ടീം."
                },
                {
                    "de": "Außerdem möchte ich einem lokalen Sportverein beitreten und neue Freunde finden.",
                    "en": "Besides, I want to join a local sports club and find new friends.",
                    "mal": "ഔസർഡെം മൊഹ്റ്റെ ഇഹ് ഐനെം ലോക്കാലെൻ ഷ്‌പോർട്ട്‌ഫെർഐൻ ബൈട്രെറ്റെൻ ഉണ്ട് നോയെ ഫ്രോയിൻഡെ ഫിൻഡെൻ."
                },
                {
                    "de": "Ich bin optimistisch, dass mir das Leben hier bald noch leichter fällt.",
                    "en": "I am optimistic that life here will soon become even easier for me.",
                    "mal": "ഇഹ് ബിൻ ഒപ്തിമിസ്റ്റിഷ്, ദാസ് മിയർ ദാസ് ലേബെൻ ഹിയർ ബാൾഡ് നോഹ് ലൈഹ്റ്റർ ഫെൽറ്റ്."
                }
            ]
        }
    ],
    "teil3_planning": [
        {
            "id": "plan_48",
            "title": "Wohnung für einen Freund renovieren",
            "titleEN": "Renovating an Apartment for a Friend",
            "emoji": "🎨",
            "situation": "Ihr gemeinsamer Freund Jonas zieht um. Sie beide möchten am Samstag sein Wohnzimmer streichen.",
            "situationEN": "Your mutual friend Jonas is moving. You both want to paint his living room on Saturday.",
            "points": [
                {
                    "de": "Wann treffen und wie lange arbeiten?",
                    "en": "When to meet and how long to work?"
                },
                {
                    "de": "Wer kauft Farbe, Pinsel und Abdeckfolie?",
                    "en": "Who buys paint, brushes, and drop cloths?"
                },
                {
                    "de": "Mittagessen & Getränke organisieren",
                    "en": "Organize lunch & drinks"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Hallo! Sollen wir am Samstagmorgen um 9 Uhr bei Jonas sein, um das Wohnzimmer zu streichen?",
                    "partnerSpeechEN": "Hello! Shall we be at Jonas's place on Saturday morning at 9 AM to paint the living room?",
                    "options": [
                        {
                            "text": "Ja, 9 Uhr ist super! Dann schaffen wir beide Anstriche noch bei Tageslicht.",
                            "type": "agree",
                            "note": "9 Uhr zusagen"
                        },
                        {
                            "text": "Können wir erst um 10 Uhr anfangen? Ich muss vorher noch meine Kinder zum Sport bringen.",
                            "type": "counter",
                            "note": "10 Uhr vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich habe noch zwei alte Malerrollen im Keller. Kannst du die weiße Wandfarbe im Baumarkt besorgen?",
                    "partnerSpeechEN": "I still have two old paint rollers in the cellar. Can you get the white wall paint at the hardware store?",
                    "options": [
                        {
                            "text": "Klar, ich fahre am Freitag nach der Arbeit zum Baumarkt und kaufe Farbe und Klebeband.",
                            "type": "agree",
                            "note": "Farbe & Klebeband kaufen"
                        },
                        {
                            "text": "Ich habe kein Auto für die schweren Eimer. Wollen wir am Freitagabend zusammen fahren?",
                            "type": "counter",
                            "note": "Gemeinsam einkaufen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Was machen wir mittags? Sollen wir einfach zwei große Pizzen bestellen?",
                    "partnerSpeechEN": "What shall we do for lunch? Should we just order two large pizzas?",
                    "options": [
                        {
                            "text": "Super Idee! Pizza geht schnell und wir müssen kein Geschirr spülen.",
                            "type": "agree",
                            "note": "Pizza zustimmen"
                        },
                        {
                            "text": "Ich mache lieber zu Hause belegte Brötchen und bringe eine Thermoskanne Kaffee mit.",
                            "type": "counter",
                            "note": "Brötchen & Kaffee"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_49",
            "title": "Gemeinsames Picknick im Stadtpark",
            "titleEN": "Joint Picnic in the City Park",
            "emoji": "🧺",
            "situation": "Am Sonntag soll die Sonne scheinen. Sie planen mit Ihrer Kollegin ein Picknick im Park.",
            "situationEN": "The sun is supposed to shine on Sunday. You are planning a picnic in the park with your colleague.",
            "points": [
                {
                    "de": "Uhrzeit und genauer Treffpunkt im Park",
                    "en": "Time and exact meeting spot in the park"
                },
                {
                    "de": "Wer bringt Decke, Essen und Getränke mit?",
                    "en": "Who brings blanket, food, and drinks?"
                },
                {
                    "de": "Aktivitäten (Badminton, Musik, Kartenspiel)",
                    "en": "Activities (badminton, music, card game)"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Wollen wir uns am Sonntag um 14 Uhr direkt am Haupteingang vom Stadtpark treffen?",
                    "partnerSpeechEN": "Shall we meet on Sunday at 2 PM right at the main entrance of the city park?",
                    "options": [
                        {
                            "text": "Ja, 14 Uhr am Haupteingang passt perfekt. Von dort gehen wir zusammen zur großen Wiese.",
                            "type": "agree",
                            "note": "Treffpunkt bestätigen"
                        },
                        {
                            "text": "Um 14 Uhr ist es sehr heiß. Lass uns lieber erst um 16 Uhr am kleinen See treffen.",
                            "type": "counter",
                            "note": "16 Uhr am See"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich bringe eine große Picknickdecke und selbstgemachten Nudelsalat mit. Was bringst du mit?",
                    "partnerSpeechEN": "I'll bring a large picnic blanket and homemade pasta salad. What will you bring?",
                    "options": [
                        {
                            "text": "Dann kümmere ich mich um frisches Obst, Baguette und gekühlte Limonade.",
                            "type": "agree",
                            "note": "Obst, Baguette & Getränke"
                        },
                        {
                            "text": "Ich backe gerne einen Schokoladenkuchen und bringe Becher und Servietten mit.",
                            "type": "counter",
                            "note": "Kuchen & Geschirr"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Sollen wir auch Badmintonschläger einpacken, falls wir Lust auf Bewegung haben?",
                    "partnerSpeechEN": "Should we also pack badminton rackets in case we feel like moving around?",
                    "options": [
                        {
                            "text": "Unbedingt! Ich bringe auch noch ein lustiges Kartenspiel für später mit.",
                            "type": "agree",
                            "note": "Badminton + Kartenspiel"
                        },
                        {
                            "text": "Bei Wind ist Badminton schwierig. Ein Frisbee oder ein kleiner Fußball wäre praktischer.",
                            "type": "counter",
                            "note": "Frisbee vorschlagen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_50",
            "title": "Kleinen Ausflug mit dem Zug planen",
            "titleEN": "Planning a Short Trip by Train",
            "emoji": "🚆",
            "situation": "Sie und Ihr Freund möchten am Samstag einen Tagesausflug in eine schöne Nachbarstadt machen.",
            "situationEN": "You and your friend want to take a day trip to a nice neighboring town on Saturday.",
            "points": [
                {
                    "de": "Welcher Zug und welche Tickets?",
                    "en": "Which train and which tickets?"
                },
                {
                    "de": "Was wollen wir dort besichtigen?",
                    "en": "What do we want to sightsee there?"
                },
                {
                    "de": "Wann fahren wir abends zurück?",
                    "en": "When do we travel back in the evening?"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Sollen wir am Samstag um 9:15 Uhr den Regionalzug nach Heidelberg nehmen? Mit dem Gruppenticket sparen wir Geld.",
                    "partnerSpeechEN": "Shall we take the regional train to Heidelberg on Saturday at 9:15 AM? With the group ticket we save money.",
                    "options": [
                        {
                            "text": "Super Idee! Ich kaufe das Gruppenticket schon am Freitagabend am Automaten.",
                            "type": "agree",
                            "note": "9:15 Uhr + Gruppenticket"
                        },
                        {
                            "text": "9:15 Uhr ist mir etwas früh. Fährt um 10:15 Uhr auch ein direkter Zug?",
                            "type": "counter",
                            "note": "10:15 Uhr vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Was wollen wir in Heidelberg zuerst anschauen? Das berühmte Schloss oder die Altstadt?",
                    "partnerSpeechEN": "What should we see first in Heidelberg? The famous castle or the old town?",
                    "options": [
                        {
                            "text": "Lass uns vormittags zum Schloss hochgehen, solange es noch nicht so voll ist.",
                            "type": "agree",
                            "note": "Zuerst Schloss"
                        },
                        {
                            "text": "Wir können zuerst gemütlich in der Altstadt Kaffee trinken und danach hochfahren.",
                            "type": "counter",
                            "note": "Zuerst Altstadt"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wollen wir abends um 19 Uhr zurückfahren, oder noch dort zu Abend essen?",
                    "partnerSpeechEN": "Should we take the train back at 7 PM, or have dinner there first?",
                    "options": [
                        {
                            "text": "Lass uns dort noch in einem schönen Restaurant essen und den Zug um 20:30 Uhr nehmen.",
                            "type": "agree",
                            "note": "Essen + 20:30 Uhr"
                        },
                        {
                            "text": "19 Uhr zurück wäre mir lieber, damit wir nicht so spät zu Hause sind.",
                            "type": "counter",
                            "note": "19 Uhr zurück"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_51",
            "title": "Gemeinsames Geschenk zur Hochzeit kaufen",
            "titleEN": "Buying a Joint Wedding Gift",
            "emoji": "🎁",
            "situation": "Ihre gemeinsame Kollegin Lisa heiratet nächsten Monat. Sie beide möchten ein schönes Geschenk zusammen kaufen.",
            "situationEN": "Your mutual colleague Lisa is getting married next month. You both want to buy a nice gift together.",
            "points": [
                {
                    "de": "Was schenken? (Gutschein, Haushaltsgerät, Fotos)",
                    "en": "What to gift? (Voucher, appliance, photos)"
                },
                {
                    "de": "Wie viel Geld gibt jeder?",
                    "en": "How much money does each give?"
                },
                {
                    "de": "Wann zusammen einkaufen & Karte schreiben?",
                    "en": "When to shop together & write card?"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Was sollen wir Lisa zur Hochzeit schenken? Vielleicht eine schöne Kaffeemaschine oder einen Reisegutschein?",
                    "partnerSpeechEN": "What should we give Lisa for her wedding? Maybe a nice coffee machine or a travel voucher?",
                    "options": [
                        {
                            "text": "Ein Reisegutschein ist toll, sie fährt doch bald nach Italien in die Flitterwochen!",
                            "type": "agree",
                            "note": "Reisegutschein wählen"
                        },
                        {
                            "text": "Eine Kaffeemaschine hat sie schon. Wie wäre es mit einem schicken Kochtopf-Set?",
                            "type": "counter",
                            "note": "Kochtopf-Set vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich dachte, jeder von uns gibt 25 Euro dazu, dann haben wir 50 Euro zusammen. Passt das für dich?",
                    "partnerSpeechEN": "I thought each of us could put in 25 euros, then we have 50 euros together. Does that work for you?",
                    "options": [
                        {
                            "text": "Ja, 25 Euro pro Person ist ein sehr fairer und passender Betrag.",
                            "type": "agree",
                            "note": "25 Euro zustimmen"
                        },
                        {
                            "text": "Sollen wir auch noch die anderen drei Kollegen fragen? Dann wird das Geschenk größer.",
                            "type": "counter",
                            "note": "Kollegen einbeziehen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wollen wir am Donnerstag nach der Arbeit das Geschenk kaufen und zusammen eine Karte schreiben?",
                    "partnerSpeechEN": "Shall we buy the gift after work on Thursday and write a card together?",
                    "options": [
                        {
                            "text": "Gerne! Ich besorge schon eine schöne Glückwunschkarte und wir treffen uns um 17 Uhr.",
                            "type": "agree",
                            "note": "Donnerstag 17 Uhr"
                        },
                        {
                            "text": "Am Donnerstag habe ich Deutschkurs. Geht es bei dir auch am Freitagvormittag?",
                            "type": "counter",
                            "note": "Freitag vorschlagen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_52",
            "title": "Kleinen Deutsch-Lernabend organisieren",
            "titleEN": "Organizing a Small German Study Evening",
            "emoji": "📖",
            "situation": "Sie und Ihr Kurspartner möchten nächste Woche zusammen für die A2-Prüfung sprechen und schreiben üben.",
            "situationEN": "You and your course partner want to practice speaking and writing together next week for the A2 exam.",
            "points": [
                {
                    "de": "Tag, Uhrzeit und Ort (Bibliothek oder Café)",
                    "en": "Day, time, and place (library or café)"
                },
                {
                    "de": "Welche Übungen machen? (Dialoge, E-Mails)",
                    "en": "Which exercises to do? (dialogues, emails)"
                },
                {
                    "de": "Materialien mitbringen",
                    "en": "Materials to bring"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Sollen wir uns am Mittwoch um 18 Uhr in der Stadtbibliothek zum Lernen treffen?",
                    "partnerSpeechEN": "Shall we meet on Wednesday at 6 PM in the city library to study?",
                    "options": [
                        {
                            "text": "Ja, in der Bibliothek ist es ruhig und wir können dort sehr konzentriert arbeiten.",
                            "type": "agree",
                            "note": "Bibliothek zusagen"
                        },
                        {
                            "text": "In der Bibliothek darf man nicht laut sprechen. Gehen wir lieber zu mir nach Hause?",
                            "type": "counter",
                            "note": "Zu Hause lernen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Womit wollen wir anfangen – zuerst zwei Prüfungs-E-Mails schreiben oder Dialoge üben?",
                    "partnerSpeechEN": "What should we start with – writing two exam emails first or practicing dialogues?",
                    "options": [
                        {
                            "text": "Lass uns zuerst zusammen die Dialoge üben, danach schreiben wir in Ruhe eine E-Mail.",
                            "type": "agree",
                            "note": "Erst Dialoge, dann E-Mail"
                        },
                        {
                            "text": "Ich finde Schreiben schwieriger. Wollen wir erst 30 Minuten E-Mails korrigieren?",
                            "type": "counter",
                            "note": "Erst Schreiben üben"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich bringe mein A2-Übungsbuch und alte Modelltests mit. Was bringst du mit?",
                    "partnerSpeechEN": "I'll bring my A2 workbook and old mock tests. What will you bring?",
                    "options": [
                        {
                            "text": "Ich bringe meine Grammatik-Notizen, Karteikarten und eine Timer-Uhr mit.",
                            "type": "agree",
                            "note": "Notizen & Karten"
                        },
                        {
                            "text": "Ich drucke noch fünf neue Stichwortkarten für den Sprechteil aus.",
                            "type": "counter",
                            "note": "Stichwortkarten drucken"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_53",
            "title": "Radtour am Fluss entlang planen",
            "titleEN": "Planning a Bike Tour Along the River",
            "emoji": "🚴",
            "situation": "Sie und Ihr Nachbar möchten am Sonntag eine schöne Fahrradtour am Fluss machen.",
            "situationEN": "You and your neighbor want to go on a nice bike tour along the river on Sunday.",
            "points": [
                {
                    "de": "Strecke und Länge der Tour",
                    "en": "Route and length of the tour"
                },
                {
                    "de": "Startzeit und Pausen / Einkehr",
                    "en": "Start time and breaks / stopover"
                },
                {
                    "de": "Was bei einer Panne oder Regen tun?",
                    "en": "What to do in case of breakdown or rain?"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Wollen wir am Sonntag eine 30-Kilometer-Tour bis zum alten Schloss fahren?",
                    "partnerSpeechEN": "Shall we ride a 30-kilometer tour to the old castle on Sunday?",
                    "options": [
                        {
                            "text": "30 Kilometer ist eine ideale Länge! Der Radweg dort ist schön flach.",
                            "type": "agree",
                            "note": "30 km zustimmen"
                        },
                        {
                            "text": "30 Kilometer hin und zurück sind mir etwas viel. Wie wäre es mit 20 Kilometern bis zum Biergarten?",
                            "type": "counter",
                            "note": "20 km vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wann sollen wir losfahren? Ich schlage 10 Uhr morgens vor.",
                    "partnerSpeechEN": "When should we set off? I suggest 10 AM.",
                    "options": [
                        {
                            "text": "10 Uhr ist perfekt, dann sind wir mittags am Ziel und können Pause machen.",
                            "type": "agree",
                            "note": "10 Uhr zusagen"
                        },
                        {
                            "text": "Lieber schon um 9 Uhr, dann ist der Radweg noch nicht so voll mit Spaziergängern.",
                            "type": "counter",
                            "note": "9 Uhr vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich packe eine kleine Luftpumpe und Flickzeug ein. Denkst du an genug Wasser?",
                    "partnerSpeechEN": "I'll pack a small air pump and repair kit. Will you remember enough water?",
                    "options": [
                        {
                            "text": "Klar, ich nehme zwei Liter Wasser, Müsliriegel und Regenjacken für uns mit.",
                            "type": "agree",
                            "note": "Wasser & Regenjacken"
                        },
                        {
                            "text": "Und falls es stark regnet, nehmen wir einfach die S-Bahn zurück in die Stadt.",
                            "type": "counter",
                            "note": "S-Bahn als Plan B"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_54",
            "title": "Kleiderschrank über Kleinanzeigen abholen",
            "titleEN": "Picking Up a Wardrobe via Classifieds",
            "emoji": "🛋️",
            "situation": "Sie haben einen gebrauchten Schrank günstig gekauft. Sie bitten Ihren Freund um Hilfe beim Transport.",
            "situationEN": "You bought a used wardrobe cheaply. You ask your friend for help with transport.",
            "points": [
                {
                    "de": "Transporter mieten oder großes Auto?",
                    "en": "Rent a van or large car?"
                },
                {
                    "de": "Wann abholen (Tag und Uhrzeit)?",
                    "en": "When to pick up (day and time)?"
                },
                {
                    "de": "Werkzeug & Dankeschön für die Hilfe",
                    "en": "Tools & thank-you for the help"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Hey! Ich helfe dir gern beim Schrank. Passt er in meinen Kombi oder brauchen wir einen Transporter?",
                    "partnerSpeechEN": "Hey! I'll gladly help you with the wardrobe. Does it fit in my station wagon or do we need a van?",
                    "options": [
                        {
                            "text": "Der Verkäufer hat ihn schon abgebaut, die Bretter passen locker in deinen Kombi!",
                            "type": "agree",
                            "note": "Passt in Kombi"
                        },
                        {
                            "text": "Er ist über zwei Meter lang. Ich miete für drei Stunden einen kleinen Lieferwagen.",
                            "type": "counter",
                            "note": "Lieferwagen mieten"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Der Verkäufer hat nur am Freitag ab 17 Uhr Zeit. Geht das bei dir?",
                    "partnerSpeechEN": "The seller only has time on Friday from 5 PM. Does that work for you?",
                    "options": [
                        {
                            "text": "Ja, Freitag um 17 Uhr ist perfekt. Ich fahre direkt nach der Arbeit hin.",
                            "type": "agree",
                            "note": "Freitag 17 Uhr"
                        },
                        {
                            "text": "Am Freitag um 17 Uhr stehe ich im Stau. Besser wäre Samstagvormittag um 10 Uhr.",
                            "type": "counter",
                            "note": "Samstag 10 Uhr"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Sollen wir danach bei dir den Schrank sofort wieder aufbauen?",
                    "partnerSpeechEN": "Should we reassemble the wardrobe at your place right after?",
                    "options": [
                        {
                            "text": "Ja bitte! Ich habe schon meinen Akkuschrauber bereitgelegt und bestelle uns danach Burger.",
                            "type": "agree",
                            "note": "Aufbauen + Burger"
                        },
                        {
                            "text": "Lass uns ihn nur hochtragen. Aufbauen können wir in Ruhe am Samstag.",
                            "type": "counter",
                            "note": "Nur hochtragen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_55",
            "title": "Kranken Kollegen im Krankenhaus besuchen",
            "titleEN": "Visiting a Sick Colleague in the Hospital",
            "emoji": "🏥",
            "situation": "Ihr Kollege Herr Becker liegt nach einer kleinen Knie-OP im Krankenhaus. Sie beide wollen ihn besuchen.",
            "situationEN": "Your colleague Mr. Becker is in the hospital after a minor knee operation. You both want to visit him.",
            "points": [
                {
                    "de": "Besuchszeit prüfen & Tag wählen",
                    "en": "Check visiting hours & choose day"
                },
                {
                    "de": "Was mitbringen? (Zeitschriften, Obst, Karte)",
                    "en": "What to bring? (magazines, fruit, card)"
                },
                {
                    "de": "Gemeinsame Anfahrt",
                    "en": "Traveling there together"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Die Besuchszeit im Klinikum ist täglich von 14 bis 19 Uhr. Wollen wir morgen direkt nach der Arbeit um 17:30 Uhr gehen?",
                    "partnerSpeechEN": "Visiting hours at the hospital are daily from 2 to 7 PM. Shall we go tomorrow right after work at 5:30 PM?",
                    "options": [
                        {
                            "text": "Ja, 17:30 Uhr ist ideal. Dann haben wir noch genug Zeit vor 19 Uhr.",
                            "type": "agree",
                            "note": "17:30 Uhr zusagen"
                        },
                        {
                            "text": "Morgen hat er vielleicht noch Schmerzen. Gehen wir lieber übermorgen am Donnerstag?",
                            "type": "counter",
                            "note": "Donnerstag vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Was sollen wir ihm mitbringen? Eine schöne Zeitschrift und frisches Obst?",
                    "partnerSpeechEN": "What should we bring him? A nice magazine and fresh fruit?",
                    "options": [
                        {
                            "text": "Gute Idee! Ich bringe noch eine Karte mit Unterschriften von allen Kollegen mit.",
                            "type": "agree",
                            "note": "Zeitschrift, Obst + Karte"
                        },
                        {
                            "text": "Obst hat er sicher genug. Ein spannender Krimi und ein paar Schokoladenkekse freuen ihn mehr.",
                            "type": "counter",
                            "note": "Krimi & Kekse"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wollen wir zusammen mit der Straßenbahnlinie 4 bis zur Haltestelle Klinikum fahren?",
                    "partnerSpeechEN": "Shall we take tram line 4 together to the Hospital stop?",
                    "options": [
                        {
                            "text": "Ja, wir treffen uns um 17:10 Uhr an der Haltestelle vor dem Büro.",
                            "type": "agree",
                            "note": "Gemeinsam Straßenbahn"
                        },
                        {
                            "text": "Ich wohne in der Nähe vom Krankenhaus und komme direkt dorthin.",
                            "type": "counter",
                            "note": "Direkt treffen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_56",
            "title": "Neuen Sportkurs gemeinsam ausprobieren",
            "titleEN": "Trying a New Sports Class Together",
            "emoji": "🧘",
            "situation": "Sie und Ihre Freundin möchten mehr Sport machen und suchen einen gemeinsamen Abendkurs.",
            "situationEN": "You and your friend want to do more sports and are looking for a joint evening class.",
            "points": [
                {
                    "de": "Welche Sportart? (Yoga, Badminton, Schwimmen)",
                    "en": "Which sport? (Yoga, badminton, swimming)"
                },
                {
                    "de": "Welcher Wochentag passt?",
                    "en": "Which weekday fits?"
                },
                {
                    "de": "Probestunde buchen & Ausrüstung",
                    "en": "Book trial lesson & gear"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Ich habe gesehen, das Sportzentrum bietet dienstags einen Anfängerkurs für Badminton an. Hast du Lust?",
                    "partnerSpeechEN": "I saw the sports center offers a beginner's badminton course on Tuesdays. Do you feel like it?",
                    "options": [
                        {
                            "text": "Ja, Badminton macht richtig Spaß und man bewegt sich viel!",
                            "type": "agree",
                            "note": "Badminton zustimmen"
                        },
                        {
                            "text": "Nach der Arbeit bin ich oft müde. Ein ruhiger Yoga- oder Rückenkurs wäre mir lieber.",
                            "type": "counter",
                            "note": "Yoga vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Der Kurs geht von 19 bis 20:30 Uhr. Passt dir der Dienstagabend?",
                    "partnerSpeechEN": "The class runs from 7 to 8:30 PM. Does Tuesday evening suit you?",
                    "options": [
                        {
                            "text": "Perfekt, dienstags habe ich sonst nichts vor.",
                            "type": "agree",
                            "note": "Dienstag bestätigen"
                        },
                        {
                            "text": "Dienstags habe ich leider Deutschunterricht. Gibt es den Kurs auch am Donnerstag?",
                            "type": "counter",
                            "note": "Donnerstag anfragen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Soll ich uns beide gleich online für eine kostenlose Probestunde anmelden?",
                    "partnerSpeechEN": "Should I sign both of us up online for a free trial session right away?",
                    "options": [
                        {
                            "text": "Ja bitte! Ich schaue nachher, ob wir Hallenschuhe mit hellen Sohlen brauchen.",
                            "type": "agree",
                            "note": "Anmelden + Schuhe prüfen"
                        },
                        {
                            "text": "Warte kurz, ich rufe zuerst an und frage, ob man Schläger kostenlos ausleihen kann.",
                            "type": "counter",
                            "note": "Erst wegen Leihschlägern fragen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_57",
            "title": "Kindergeburtstag im Garten vorbereiten",
            "titleEN": "Preparing a Children's Birthday in the Garden",
            "emoji": "🎈",
            "situation": "Ihr kleiner Neffe wird sechs Jahre alt. Sie und Ihre Schwester planen die Feier am Nachmittag.",
            "situationEN": "Your little nephew is turning six. You and your sister are planning the party in the afternoon.",
            "points": [
                {
                    "de": "Dauer der Party & Einladungen",
                    "en": "Duration of party & invitations"
                },
                {
                    "de": "Kuchen, Snacks & Getränke",
                    "en": "Cake, snacks & drinks"
                },
                {
                    "de": "Spiele im Garten (Schatzsuche)",
                    "en": "Garden games (treasure hunt)"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Sollen wir die sechs Kinder für Samstag von 14:30 bis 17:30 Uhr einladen?",
                    "partnerSpeechEN": "Should we invite the six children for Saturday from 2:30 to 5:30 PM?",
                    "options": [
                        {
                            "text": "Drei Stunden sind für Sechsjährige genau richtig, sonst werden sie zu müde.",
                            "type": "agree",
                            "note": "14:30–17:30 zusagen"
                        },
                        {
                            "text": "Können wir erst um 15 Uhr starten? Dann habe ich mehr Zeit zum Dekorieren.",
                            "type": "counter",
                            "note": "15 Uhr vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich backe einen großen Schokoladenkuchen. Kannst du Obstspieße und Apfelschorle vorbereiten?",
                    "partnerSpeechEN": "I'll bake a big chocolate cake. Can you prepare fruit skewers and apple spritzer?",
                    "options": [
                        {
                            "text": "Sehr gerne! Bunte Obstspieße mit Erdbeeren und Trauben mögen alle Kinder.",
                            "type": "agree",
                            "note": "Obst & Getränke"
                        },
                        {
                            "text": "Muffins kann man im Garten noch besser aus der Hand essen als einen großen Kuchen.",
                            "type": "counter",
                            "note": "Muffins vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Als Höhepunkt habe ich an eine kleine Schatzsuche im Garten gedacht. Hilfst du mir beim Verstecken?",
                    "partnerSpeechEN": "As a highlight I thought of a little treasure hunt in the garden. Will you help me hide things?",
                    "options": [
                        {
                            "text": "Klar, wir verstecken kleine Süßigkeiten und Seifenblasen hinter den Büschen!",
                            "type": "agree",
                            "note": "Schatzsuche helfen"
                        },
                        {
                            "text": "Und falls es regnet, machen wir drinnen einfach ein lustiges Topfschlagen-Spiel.",
                            "type": "counter",
                            "note": "Regen-Plan B"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_58",
            "title": "Alte Möbel zum Wertstoffhof bringen",
            "titleEN": "Taking Old Furniture to the Recycling Center",
            "emoji": "♻️",
            "situation": "Sie räumen den Keller auf und müssen ein altes Regal und Kartons zum Recyclinghof fahren.",
            "situationEN": "You are cleaning out the cellar and have to drive an old shelf and boxes to the recycling center.",
            "points": [
                {
                    "de": "Öffnungszeiten des Wertstoffhofs prüfen",
                    "en": "Check recycling center opening hours"
                },
                {
                    "de": "Wer trägt und fährt?",
                    "en": "Who carries and drives?"
                },
                {
                    "de": "Müll vorher richtig sortieren",
                    "en": "Sort waste properly beforehand"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Der Wertstoffhof hat am Samstag von 8 bis 13 Uhr geöffnet. Sollen wir schon um 8:30 Uhr losfahren?",
                    "partnerSpeechEN": "The recycling center is open Saturday from 8 AM to 1 PM. Should we leave at 8:30 AM?",
                    "options": [
                        {
                            "text": "Ja, früh morgens gibt es noch keine lange Autoschlange vor dem Tor!",
                            "type": "agree",
                            "note": "8:30 Uhr zustimmen"
                        },
                        {
                            "text": "Um 8:30 Uhr ist es etwas früh. Schaffen wir es auch um 10 Uhr?",
                            "type": "counter",
                            "note": "10 Uhr vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich habe gehört, man muss Holz, Metall und Pappe schon zu Hause trennen. Stimmst du zu?",
                    "partnerSpeechEN": "I heard you have to separate wood, metal, and cardboard at home already. Do you agree?",
                    "options": [
                        {
                            "text": "Genau! Dann können wir dort alles direkt in die richtigen Container werfen.",
                            "type": "agree",
                            "note": "Vorher sortieren"
                        },
                        {
                            "text": "Wichtiger ist, dass wir Arbeitshandschuhe anziehen, damit wir uns nicht verletzen.",
                            "type": "counter",
                            "note": "Handschuhe mitnehmen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wenn wir fertig sind, lade ich dich zum Dank auf ein zweites Frühstück beim Bäcker ein.",
                    "partnerSpeechEN": "When we're done, I'll treat you to a second breakfast at the bakery as a thank-you.",
                    "options": [
                        {
                            "text": "Das klingt hervorragend – ein frisches Käsebrötchen und ein Kaffee danach!",
                            "type": "agree",
                            "note": "Bäcker annehmen"
                        },
                        {
                            "text": "Sehr nett, aber wir können auch einfach zusammen bei mir Kaffee trinken.",
                            "type": "counter",
                            "note": "Kaffee zu Hause"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_59",
            "title": "Gemeinsamen Foto-Spaziergang machen",
            "titleEN": "Going on a Joint Photo Walk",
            "emoji": "📷",
            "situation": "Sie und Ihr Freund fotografieren gern. Sie planen einen Fotospaziergang durch die Altstadt.",
            "situationEN": "You and your friend like taking photos. You are planning a photo walk through the old town.",
            "points": [
                {
                    "de": "Beste Tageszeit (Licht am Nachmittag/Abend)",
                    "en": "Best time of day (afternoon/evening light)"
                },
                {
                    "de": "Route durch die Altstadt",
                    "en": "Route through the old town"
                },
                {
                    "de": "Danach Fotos gemeinsam anschauen",
                    "en": "Look at photos together afterwards"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Wollen wir am Freitag gegen 17 Uhr losgehen? Kurz vor Sonnenuntergang ist das Licht für Fotos am schönsten.",
                    "partnerSpeechEN": "Shall we head out on Friday around 5 PM? Shortly before sunset the light is prettiest for photos.",
                    "options": [
                        {
                            "text": "Ja, die goldene Stunde am späten Nachmittag ist perfekt für Stadtbilder!",
                            "type": "agree",
                            "note": "17 Uhr Licht zusagen"
                        },
                        {
                            "text": "Am Freitag arbeite ich bis 18 Uhr. Geht es am Samstagmorgen um 8 Uhr?",
                            "type": "counter",
                            "note": "Samstagmorgen vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wo starten wir? Am alten Rathausplatz und dann runter zur historischen Steinbrücke?",
                    "partnerSpeechEN": "Where do we start? At the old town hall square and then down to the historic stone bridge?",
                    "options": [
                        {
                            "text": "Super Route! Von der Brücke hat man auch einen tollen Blick auf den Fluss.",
                            "type": "agree",
                            "note": "Route bestätigen"
                        },
                        {
                            "text": "Am Hafen gibt es auch tolle bunte Schiffe. Sollen wir dort anfangen?",
                            "type": "counter",
                            "note": "Hafen vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Nach dem Spaziergang könnten wir uns in eine Bar setzen und unsere besten Bilder vergleichen.",
                    "partnerSpeechEN": "After the walk we could sit in a bar and compare our best pictures.",
                    "options": [
                        {
                            "text": "Ja gerne, ich bringe ein kleines Tablet mit, dann sieht man die Details besser.",
                            "type": "agree",
                            "note": "Fotos vergleichen"
                        },
                        {
                            "text": "Ich muss um 20 Uhr leider nach Hause, aber wir können die Fotos per Chat teilen.",
                            "type": "counter",
                            "note": "Per Chat teilen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_60",
            "title": "Kleinen Garten auf dem Balkon anlegen",
            "titleEN": "Creating a Small Garden on the Balcony",
            "emoji": "🍅",
            "situation": "Sie und Ihre Mitbewohnerin möchten im Mai auf Ihrem großen Balkon Kräuter und Tomaten pflanzen.",
            "situationEN": "You and your roommate want to plant herbs and tomatoes on your large balcony in May.",
            "points": [
                {
                    "de": "Welche Pflanzen kaufen? (Tomaten, Basilikum)",
                    "en": "Which plants to buy? (tomatoes, basil)"
                },
                {
                    "de": "Wann ins Gartencenter fahren?",
                    "en": "When to go to the garden center?"
                },
                {
                    "de": "Kosten teilen & Gießplan machen",
                    "en": "Share costs & make watering plan"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Ich würde gerne Cocktailtomaten und viel Basilikum für unsere Pasta pflanzen. Was meinst du?",
                    "partnerSpeechEN": "I would like to plant cherry tomatoes and lots of basil for our pasta. What do you think?",
                    "options": [
                        {
                            "text": "Oh ja! Cocktailtomaten und Minze für Tee wären fantastisch auf dem Balkon.",
                            "type": "agree",
                            "note": "Tomaten & Kräuter"
                        },
                        {
                            "text": "Tomaten brauchen sehr viel Wasser. Vielleicht sind bunte Geranien und Rosmarin pflegeleichter.",
                            "type": "counter",
                            "note": "Pflegeleichte Pflanzen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wollen wir am Samstagnachmittag ins Gartencenter fahren und Erde und Töpfe kaufen?",
                    "partnerSpeechEN": "Shall we drive to the garden center on Saturday afternoon and buy soil and pots?",
                    "options": [
                        {
                            "text": "Super, am Samstag habe ich Zeit und wir teilen alle Kosten einfach durch zwei.",
                            "type": "agree",
                            "note": "Samstag + Kosten teilen"
                        },
                        {
                            "text": "Samstagnachmittag ist es dort sehr voll. Lieber direkt morgens um 9 Uhr?",
                            "type": "counter",
                            "note": "Morgens um 9 Uhr"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Wer gießt die Pflanzen im Sommer, wenn einer von uns im Urlaub ist?",
                    "partnerSpeechEN": "Who waters the plants in summer when one of us is on vacation?",
                    "options": [
                        {
                            "text": "Wir wechseln uns ab – und wenn wir beide weg sind, fragen wir unseren netten Nachbarn.",
                            "type": "agree",
                            "note": "Abwechseln + Nachbar"
                        },
                        {
                            "text": "Wir können kleine Wasserspeicher für die Töpfe kaufen, die halten drei Tage.",
                            "type": "counter",
                            "note": "Wasserspeicher kaufen"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_61",
            "title": "Erste-Hilfe-Kurs für den Führerschein buchen",
            "titleEN": "Booking a First Aid Course for Driver's License",
            "emoji": "🚑",
            "situation": "Sie und Ihr Freund machen gerade den Führerschein und brauchen beide einen Erste-Hilfe-Kurs.",
            "situationEN": "You and your friend are currently getting your driver's license and both need a first aid course.",
            "points": [
                {
                    "de": "Anbieter & Preis vergleichen",
                    "en": "Compare providers & price"
                },
                {
                    "de": "Samstag oder Sonntag wählen",
                    "en": "Choose Saturday or Sunday"
                },
                {
                    "de": "Sehtest & Passfotos gleich mitmachen?",
                    "en": "Do eye test & passport photos too?"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Das Rote Kreuz bietet nächste Woche einen Tageskurs für 50 Euro an. Sollen wir den zusammen buchen?",
                    "partnerSpeechEN": "The Red Cross offers a one-day course next week for 50 euros. Should we book it together?",
                    "options": [
                        {
                            "text": "Ja, 50 Euro ist ein normaler Preis und die Lage mitten in der Stadt ist gut.",
                            "type": "agree",
                            "note": "Kurs zusagen"
                        },
                        {
                            "text": "In der Nähe vom Bahnhof gibt es ein Paket mit Sehtest und Fotos für 65 Euro. Das spart Zeit!",
                            "type": "counter",
                            "note": "Kombi-Paket vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Passt dir der Samstag von 9 bis 16 Uhr besser, oder der Sonntag?",
                    "partnerSpeechEN": "Does Saturday from 9 AM to 4 PM suit you better, or Sunday?",
                    "options": [
                        {
                            "text": "Samstag ist perfekt, dann haben wir den Sonntag noch frei zum Ausruhen.",
                            "type": "agree",
                            "note": "Samstag wählen"
                        },
                        {
                            "text": "Samstags muss ich vormittags arbeiten. Sonntag wäre für mich viel besser.",
                            "type": "counter",
                            "note": "Sonntag wählen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Denkst du daran, deinen Personalausweis und ein paar Snacks für die Mittagspause mitzunehmen?",
                    "partnerSpeechEN": "Will you remember to bring your ID card and some snacks for the lunch break?",
                    "options": [
                        {
                            "text": "Ja klar, ich mache uns Brote und bringe Wasser mit.",
                            "type": "agree",
                            "note": "Ausweis + Snacks"
                        },
                        {
                            "text": "Neben dem Kursraum ist eine gute Bäckerei, dort können wir mittags etwas Warmes holen.",
                            "type": "counter",
                            "note": "Bäckerei nebenan"
                        }
                    ]
                }
            ]
        },
        {
            "id": "plan_62",
            "title": "Weihnachtsmarkt-Besuch mit Freunden planen",
            "titleEN": "Planning a Christmas Market Visit with Friends",
            "emoji": "🎄",
            "situation": "Es ist Dezember und Sie möchten mit Ihrem Kollegen abends auf den Weihnachtsmarkt gehen.",
            "situationEN": "It is December and you want to go to the Christmas market in the evening with your colleague.",
            "points": [
                {
                    "de": "Tag & Uhrzeit (nach der Arbeit)",
                    "en": "Day & time (after work)"
                },
                {
                    "de": "Welcher Markt? (Altstadt oder Schlossplatz)",
                    "en": "Which market? (Old town or castle square)"
                },
                {
                    "de": "Warme Kleidung & was probieren?",
                    "en": "Warm clothes & what to try?"
                }
            ],
            "turns": [
                {
                    "partnerSpeech": "Wollen wir am Donnerstag direkt nach dem Büro um 18 Uhr auf den Weihnachtsmarkt gehen?",
                    "partnerSpeechEN": "Shall we go to the Christmas market on Thursday right after the office at 6 PM?",
                    "options": [
                        {
                            "text": "Ja, um 18 Uhr leuchten alle Lichter schon wunderschön!",
                            "type": "agree",
                            "note": "Donnerstag 18 Uhr"
                        },
                        {
                            "text": "Donnerstags ist es sehr voll. Sollen wir lieber schon am Dienstagabend gehen?",
                            "type": "counter",
                            "note": "Dienstag vorschlagen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Gehen wir auf den großen Markt auf dem Rathausplatz oder den kleinen am Schloss?",
                    "partnerSpeechEN": "Shall we go to the big market at City Hall Square or the small one at the Castle?",
                    "options": [
                        {
                            "text": "Der kleine Markt am Schloss ist viel gemütlicher und man findet leichter einen Stehtisch.",
                            "type": "agree",
                            "note": "Schlossmarkt wählen"
                        },
                        {
                            "text": "Auf dem Rathausplatz gibt es mehr Stände mit Kunsthandwerk – lass uns dorthin gehen!",
                            "type": "counter",
                            "note": "Rathausplatz wählen"
                        }
                    ]
                },
                {
                    "partnerSpeech": "Ich freue mich schon auf heißen Kinderpunsch und gebrannte Mandeln!",
                    "partnerSpeechEN": "I'm already looking forward to hot non-alcoholic punch and roasted almonds!",
                    "options": [
                        {
                            "text": "Oh ja, und ich probiere unbedingt eine frische Kartoffelsuppe im Brotlaib.",
                            "type": "agree",
                            "note": "Punsch & Suppe"
                        },
                        {
                            "text": "Zieh auf jeden Fall dicke Socken und Handschuhe an, heute Nacht wird es minus drei Grad!",
                            "type": "counter",
                            "note": "Warme Kleidung erinnern"
                        }
                    ]
                }
            ]
        }
    ]
};

    /* ============================================================
       SAFE MERGE INTO EXISTING A2 DATABASES
       ============================================================ */
    function applyA2Expansion4() {
        // 1. Reading
        if (typeof A2_READING_DATABASE !== "undefined" && Array.isArray(A2_READING_DATABASE)) {
            if (!A2_READING_DATABASE.some(r => r.id === "a2_read_61")) {
                A2_READING_DATABASE.push(...NEW_A2_READING_PASSAGES_4);
                console.log(`✅ A2_READING_DATABASE expanded: ${A2_READING_DATABASE.length} passages active.`);
            }
        }

        // 2. Interactive Hoeren
        if (typeof A2_INTERACTIVE_HOEREN_DATABASE !== "undefined" && typeof A2_INTERACTIVE_HOEREN_DATABASE === "object") {
            Object.assign(A2_INTERACTIVE_HOEREN_DATABASE, NEW_A2_HOEREN_TOPICS_4);
            console.log(`✅ A2_INTERACTIVE_HOEREN_DATABASE expanded: ${Object.keys(A2_INTERACTIVE_HOEREN_DATABASE).length} topics active.`);
        }

        // 3. Writing
        if (typeof A2_WRITING_DATABASE !== "undefined" && Array.isArray(A2_WRITING_DATABASE)) {
            if (!A2_WRITING_DATABASE.some(w => w.id === "a2_write_56")) {
                A2_WRITING_DATABASE.push(...NEW_A2_WRITING_TASKS_4);
                console.log(`✅ A2_WRITING_DATABASE expanded: ${A2_WRITING_DATABASE.length} tasks active.`);
            }
        }

        // 4. Speaking
        if (typeof A2_SPEAKING_DATABASE !== "undefined" && typeof A2_SPEAKING_DATABASE === "object") {
            if (Array.isArray(A2_SPEAKING_DATABASE.teil1_cue_cards) && !A2_SPEAKING_DATABASE.teil1_cue_cards.some(c => c.id === "card_54")) {
                A2_SPEAKING_DATABASE.teil1_cue_cards.push(...NEW_A2_SPEAKING_DATA_4.teil1_cue_cards);
            }
            if (Array.isArray(A2_SPEAKING_DATABASE.teil2_monologues) && !A2_SPEAKING_DATABASE.teil2_monologues.some(m => m.id === "mono_52")) {
                A2_SPEAKING_DATABASE.teil2_monologues.push(...NEW_A2_SPEAKING_DATA_4.teil2_monologues);
            }
            if (Array.isArray(A2_SPEAKING_DATABASE.teil3_planning) && !A2_SPEAKING_DATABASE.teil3_planning.some(p => p.id === "plan_48")) {
                A2_SPEAKING_DATABASE.teil3_planning.push(...NEW_A2_SPEAKING_DATA_4.teil3_planning);
            }
            console.log(`✅ A2_SPEAKING_DATABASE expanded: ${A2_SPEAKING_DATABASE.teil1_cue_cards.length} cards, ${A2_SPEAKING_DATABASE.teil2_monologues.length} monologues, ${A2_SPEAKING_DATABASE.teil3_planning.length} planning scenarios active.`);
        }
    }

    // Apply immediately if already loaded
    applyA2Expansion4();

    // Also register on DOMContentLoaded / window load in case scripts load asynchronously
    if (typeof document !== "undefined" && document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyA2Expansion4);
    } else if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("load", applyA2Expansion4);
    }

    // Export variables to window
    if (typeof window !== "undefined") {
        window.NEW_A2_READING_PASSAGES_4 = NEW_A2_READING_PASSAGES_4;
        window.NEW_A2_HOEREN_TOPICS_4 = NEW_A2_HOEREN_TOPICS_4;
        window.NEW_A2_WRITING_TASKS_4 = NEW_A2_WRITING_TASKS_4;
        window.NEW_A2_SPEAKING_DATA_4 = NEW_A2_SPEAKING_DATA_4;
        window.applyA2Expansion4 = applyA2Expansion4;
    }
})();
