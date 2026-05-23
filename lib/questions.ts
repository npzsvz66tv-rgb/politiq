export type Party = "SPD" | "CDU" | "GRU" | "FDP" | "AFD" | "LNK" | "BSW";

export interface Question {
  id: number;
  text: string;
  party: Party;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  explanation: string;
  source?: string;
}

export const PARTIES: Record<Party, { name: string; color: string; shortName: string }> = {
  SPD: { name: "SPD",     color: "#E3000F", shortName: "SPD"  },
  CDU: { name: "CDU/CSU", color: "#1a1a2e", shortName: "CDU"  },
  GRU: { name: "Grüne",   color: "#3a7d23", shortName: "Grüne"},
  FDP: { name: "FDP",     color: "#C9A000", shortName: "FDP"  },
  AFD: { name: "AfD",     color: "#0088cc", shortName: "AfD"  },
  LNK: { name: "Linke",   color: "#BE3075", shortName: "Linke"},
  BSW: { name: "BSW",     color: "#7B2D9B", shortName: "BSW"  },
};

export const QUESTIONS: Question[] = [
  // ── ARBEIT & SOZIALES ──────────────────────────────────────────────────────
  {
    id: 1,
    text: "Wir wollen den gesetzlichen Mindestlohn auf 15 Euro pro Stunde anheben.",
    party: "SPD", category: "Arbeit", difficulty: "easy",
    explanation: "Die SPD forderte in ihrem Wahlprogramm 2025 eine Anhebung auf 15 Euro – ein klares Abgrenzungsmerkmal gegenüber FDP und CDU."
  },
  {
    id: 2,
    text: "Die Rente mit 63 bleibt. Wer lange gearbeitet hat, soll früher in Rente gehen dürfen.",
    party: "SPD", category: "Soziales", difficulty: "easy",
    explanation: "Die SPD verteidigte die Rente mit 63 für langjährig Versicherte als Anerkennung der Lebensarbeitsleistung."
  },
  {
    id: 3,
    text: "Ein Bürgergeld soll Menschen würdevoll absichern – ohne Sanktionen bei kleinen Verstößen.",
    party: "SPD", category: "Soziales", difficulty: "medium",
    explanation: "Die SPD stand hinter dem Bürgergeld-Konzept mit sanfteren Sanktionen, während CDU/FDP härtere Anforderungen forderten."
  },
  {
    id: 4,
    text: "Wir wollen ein bedingungsloses Grundeinkommen für alle Menschen in Deutschland einführen.",
    party: "LNK", category: "Soziales", difficulty: "easy",
    explanation: "Das bedingungslose Grundeinkommen ist ein langjähriges Kernprojekt der Linken."
  },
  {
    id: 5,
    text: "Bürgergeld-Empfänger, die zumutbare Arbeit ablehnen, müssen mit Leistungskürzungen rechnen.",
    party: "CDU", category: "Soziales", difficulty: "medium",
    explanation: "CDU/CSU forderte ein härteres Sanktionssystem beim Bürgergeld als Gegenentwurf zur SPD-Linie."
  },
  {
    id: 6,
    text: "Selbständige und Freiberufler sollen weniger Bürokratie und eine einfachere Sozialversicherung bekommen.",
    party: "FDP", category: "Arbeit", difficulty: "medium",
    explanation: "Die FDP setzt auf Entbürokratisierung und Eigenverantwortung – besonders für Selbständige."
  },
  {
    id: 7,
    text: "Wir wollen die 4-Tage-Woche bei vollem Lohnausgleich als Modell fördern.",
    party: "SPD", category: "Arbeit", difficulty: "hard",
    explanation: "Die SPD unterstützte Pilotprojekte zur 4-Tage-Woche als Antwort auf veränderte Arbeitswelten."
  },
  {
    id: 8,
    text: "Hartz IV war falsch. Wir wollen zurück zu einer aktiven Arbeitsmarktpolitik ohne Sanktionen.",
    party: "LNK", category: "Arbeit", difficulty: "medium",
    explanation: "Die Linke lehnte das Sanktionssystem der Hartz-Reformen grundsätzlich ab."
  },

  // ── KLIMA & UMWELT ────────────────────────────────────────────────────────
  {
    id: 9,
    text: "Das Verbrenner-Aus ab 2035 muss rückgängig gemacht werden. Deutschland braucht technologische Offenheit.",
    party: "CDU", category: "Klima", difficulty: "easy",
    explanation: "CDU/CSU lehnte das europäische Verbrenner-Aus ab und plädierte für E-Fuels als Alternative."
  },
  {
    id: 10,
    text: "Wir wollen ein Tempolimit von 130 km/h auf Autobahnen einführen.",
    party: "GRU", category: "Verkehr", difficulty: "easy",
    explanation: "Die Grünen setzen sich seit Jahren für ein Autobahn-Tempolimit ein – Klimaschutz und Verkehrssicherheit."
  },
  {
    id: 11,
    text: "Den Kohleausstieg wollen wir auf 2030 vorziehen und erneuerbare Energien massiv ausbauen.",
    party: "GRU", category: "Klima", difficulty: "easy",
    explanation: "Die Grünen wollten den Kohleausstieg beschleunigen; der Koalitionsvertrag 2021 sah 2030 vor."
  },
  {
    id: 12,
    text: "Wir wollen Plastikmüll drastisch reduzieren – weg von Einwegplastik, hin zur Kreislaufwirtschaft.",
    party: "GRU", category: "Umwelt", difficulty: "easy",
    explanation: "Die Grünen fordern konsequente Maßnahmen gegen Plastikverschmutzung als Teil ihrer Umweltpolitik."
  },
  {
    id: 13,
    text: "Der CO₂-Preis ist das effektivste Klimaschutzinstrument – wir wollen ihn stärken statt deckeln.",
    party: "FDP", category: "Klima", difficulty: "hard",
    explanation: "Die FDP favorisierte marktbasierte CO₂-Bepreisung gegenüber ordnungsrechtlichen Verboten."
  },
  {
    id: 14,
    text: "Kernkraft ist klimafreundlich – wir wollen die abgeschalteten Kraftwerke wieder ans Netz nehmen.",
    party: "CDU", category: "Energie", difficulty: "medium",
    explanation: "CDU/CSU plädierte für eine Rückkehr zur Kernkraft, nachdem die letzten Meiler 2023 abgeschaltet wurden."
  },
  {
    id: 15,
    text: "Windkraft und Solar reichen nicht – wir brauchen Atomkraft für eine stabile Stromversorgung.",
    party: "AFD", category: "Energie", difficulty: "medium",
    explanation: "Die AfD spricht sich für Kernkraft aus und lehnt die Energiewende in ihrer bisherigen Form ab."
  },
  {
    id: 16,
    text: "Klimaschutz darf nicht auf dem Rücken der Arbeiterklasse ausgetragen werden. Soziale Abfederung ist Pflicht.",
    party: "LNK", category: "Klima", difficulty: "hard",
    explanation: "Die Linke verknüpft Klimapolitik stets mit sozialer Gerechtigkeit."
  },

  // ── STEUERN & FINANZEN ────────────────────────────────────────────────────
  {
    id: 17,
    text: "Steuern rauf, Leistung belohnen – das passt nicht zusammen. Wir senken die Einkommensteuer.",
    party: "FDP", category: "Steuern", difficulty: "easy",
    explanation: "Die FDP steht für niedrigere Steuern und wirtschaftliche Eigenverantwortung – ein Kernpunkt ihres Wahlprogramms."
  },
  {
    id: 18,
    text: "Milliardäre sollen durch eine Vermögenssteuer stärker zur Finanzierung des Gemeinwesens beitragen.",
    party: "LNK", category: "Steuern", difficulty: "easy",
    explanation: "Die Linke fordert eine Vermögenssteuer auf sehr hohe Vermögen als Instrument zur Umverteilung."
  },
  {
    id: 19,
    text: "Wir wollen die Schuldenbremse reformieren, um in Infrastruktur, Bildung und Verteidigung zu investieren.",
    party: "SPD", category: "Finanzen", difficulty: "medium",
    explanation: "SPD und Grüne sprachen sich für eine Reform der Schuldenbremse aus; CDU/FDP waren dagegen."
  },
  {
    id: 20,
    text: "Die Schuldenbremse ist ein Garant für solide Staatsfinanzen. Wir verteidigen sie gegen jeden Angriff.",
    party: "FDP", category: "Finanzen", difficulty: "medium",
    explanation: "Die FDP war der entschiedenste Verteidiger der Schuldenbremse in der Ampelkoalition."
  },
  {
    id: 21,
    text: "Eine Erbschaftsteuerreform soll sicherstellen, dass riesige Vermögen nicht steuerfrei weitergegeben werden.",
    party: "GRU", category: "Steuern", difficulty: "hard",
    explanation: "Die Grünen wollten die Erbschaftsteuer für sehr große Vermögen reformieren."
  },
  {
    id: 22,
    text: "Unternehmenssteuern runter – Deutschland muss als Wirtschaftsstandort wieder attraktiver werden.",
    party: "CDU", category: "Steuern", difficulty: "medium",
    explanation: "CDU/CSU und FDP wollten die Unternehmenssteuer senken, um Investitionen anzulocken."
  },
  {
    id: 23,
    text: "Wir wollen eine Finanztransaktionssteuer einführen, damit auch Spekulanten zum Gemeinwohl beitragen.",
    party: "SPD", category: "Steuern", difficulty: "hard",
    explanation: "Die SPD befürwortet eine Finanztransaktionssteuer zur Eindämmung von Hochfrequenzhandel."
  },

  // ── MIGRATION ────────────────────────────────────────────────────────────
  {
    id: 24,
    text: "Wir wollen die Migration nach Deutschland auf null reduzieren und alle abgelehnten Asylbewerber abschieben.",
    party: "AFD", category: "Migration", difficulty: "easy",
    explanation: "Migrationsbeschränkung ist das Kernthema der AfD – ihr Programm fordert konsequente Abschiebungen."
  },
  {
    id: 25,
    text: "Wer unser Land braucht, bekommt Schutz. Wer hier arbeitet, soll einen klaren Weg zu Aufenthaltsrechten haben.",
    party: "SPD", category: "Migration", difficulty: "medium",
    explanation: "Die SPD verbindet humanitären Schutz mit einem klaren Einwanderungsweg für Arbeitskräfte."
  },
  {
    id: 26,
    text: "Wir brauchen ein modernes Einwanderungsgesetz nach kanadischem Vorbild – qualifizierte Zuwanderung erwünscht.",
    party: "FDP", category: "Migration", difficulty: "medium",
    explanation: "Die FDP setzt auf gesteuerte Arbeitsmigration nach dem Punktesystem."
  },
  {
    id: 27,
    text: "Keine Abschiebungen in Kriegsgebiete. Wir wollen ein menschenwürdiges Asylrecht erhalten.",
    party: "GRU", category: "Migration", difficulty: "easy",
    explanation: "Die Grünen lehnen Abschiebungen in Länder mit bewaffneten Konflikten grundsätzlich ab."
  },
  {
    id: 28,
    text: "Irreguläre Migration ist einzudämmen. Grenzkontrollen und schnellere Abschiebungen sind unerlässlich.",
    party: "CDU", category: "Migration", difficulty: "medium",
    explanation: "CDU/CSU forderte nach 2023 deutlich schärfere Grenzkontrollen und Abschiebungen."
  },
  {
    id: 29,
    text: "Wer Zuflucht sucht, ist willkommen – Fluchtursachen bekämpfen wir durch gerechte Welthandelspolitik.",
    party: "LNK", category: "Migration", difficulty: "hard",
    explanation: "Die Linke betont die strukturellen Ursachen von Migration und lehnt Abschottung ab."
  },

  // ── AUẞENPOLITIK & SICHERHEIT ────────────────────────────────────────────
  {
    id: 30,
    text: "Deutschland braucht eine starke Bundeswehr und muss das 2-Prozent-Ziel der NATO dauerhaft erfüllen.",
    party: "CDU", category: "Verteidigung", difficulty: "medium",
    explanation: "CDU/CSU setzt auf starke Landesverteidigung und das NATO-Ziel."
  },
  {
    id: 31,
    text: "Wir wollen keine weiteren Waffenlieferungen in die Ukraine und setzen auf Diplomatie und Verhandlungen.",
    party: "BSW", category: "Außenpolitik", difficulty: "easy",
    explanation: "Das BSW lehnte Waffenlieferungen an die Ukraine ab und forderte diplomatische Lösungen."
  },
  {
    id: 32,
    text: "Die NATO-Osterweiterung war ein Fehler. Deutschland soll sich aus militärischen Auslandseinsätzen heraushalten.",
    party: "BSW", category: "Außenpolitik", difficulty: "medium",
    explanation: "Das BSW kritisiert die NATO-Erweiterung und lehnt Bundeswehr-Einsätze im Ausland grundsätzlich ab."
  },
  {
    id: 33,
    text: "Deutschland soll die Ukraine so lange wie nötig mit Waffen und Geld unterstützen.",
    party: "GRU", category: "Außenpolitik", difficulty: "medium",
    explanation: "Die Grünen waren in der Ampel die entschiedensten Befürworter umfangreicher Ukraine-Hilfe."
  },
  {
    id: 34,
    text: "Wir treten aus der NATO aus. Deutschland soll keine Atomwaffen auf seinem Territorium dulden.",
    party: "LNK", category: "Außenpolitik", difficulty: "easy",
    explanation: "Die Linke fordert den NATO-Austritt und den Abzug aller Atomwaffen aus Deutschland."
  },
  {
    id: 35,
    text: "Ein europäisches Verteidigungsbündnis ohne die USA – Europa muss strategisch autonom werden.",
    party: "BSW", category: "Außenpolitik", difficulty: "hard",
    explanation: "Das BSW setzt auf europäische Eigenständigkeit statt transatlantischer Bindung."
  },

  // ── BILDUNG ───────────────────────────────────────────────────────────────
  {
    id: 36,
    text: "Kita-Plätze und Bildung müssen kostenlos sein – von der Krippe bis zum Studium.",
    party: "LNK", category: "Bildung", difficulty: "easy",
    explanation: "Die Linke fordert gebührenfreie Bildung auf allen Stufen als Grundrecht."
  },
  {
    id: 37,
    text: "Schulen brauchen mehr Geld, mehr Lehrkräfte und flächendeckend schnelles Internet.",
    party: "SPD", category: "Bildung", difficulty: "medium",
    explanation: "Die SPD macht Bildungsinvestitionen zu einem Kernversprechen – besonders Digitalisierung und Lehrermangel."
  },
  {
    id: 38,
    text: "Das Bildungswesen ist Ländersache – Bundeseinmischung lehnen wir ab.",
    party: "CDU", category: "Bildung", difficulty: "hard",
    explanation: "CDU/CSU verteidigt den Bildungsföderalismus und lehnt ein nationales Schulsystem ab."
  },
  {
    id: 39,
    text: "Wir wollen Bildungsstandards bundesweit vereinheitlichen, um Chancengleichheit zu sichern.",
    party: "GRU", category: "Bildung", difficulty: "medium",
    explanation: "Die Grünen wollen dem Flickenteppich im deutschen Bildungssystem mit bundesweiten Standards begegnen."
  },
  {
    id: 40,
    text: "MINT-Fächer und Berufsausbildung stärken – Deutschland braucht Fachkräfte, keine Ideologiefächer.",
    party: "AFD", category: "Bildung", difficulty: "medium",
    explanation: "Die AfD setzt auf technische Bildung und lehnt Gender- und Diversitätsinhalte in Schulen ab."
  },

  // ── WIRTSCHAFT ────────────────────────────────────────────────────────────
  {
    id: 41,
    text: "Der Staat soll sich aus dem Wirtschaftsleben zurückziehen. Privatisierung statt staatlicher Beteiligung.",
    party: "FDP", category: "Wirtschaft", difficulty: "medium",
    explanation: "Die FDP betont wirtschaftliche Freiheit und lehnt staatliche Eingriffe ins Unternehmertum ab."
  },
  {
    id: 42,
    text: "Strategisch wichtige Industrien sollen (teil)verstaatlicht werden, um sie vor Ausverkauf zu schützen.",
    party: "LNK", category: "Wirtschaft", difficulty: "medium",
    explanation: "Die Linke fordert staatliche Kontrolle über Schlüsselindustrien wie Energie und Verkehr."
  },
  {
    id: 43,
    text: "Wir wollen mit Deutschlandpakt und Industriestrategie gezielt in Zukunftsbranchen investieren.",
    party: "SPD", category: "Wirtschaft", difficulty: "hard",
    explanation: "Die SPD verfolgte unter Scholz eine aktive Industriepolitik mit staatlichen Subventionen."
  },
  {
    id: 44,
    text: "Bürokratieabbau ist unser wichtigstes Wirtschaftsprogramm. Genehmigungen dauern viel zu lang.",
    party: "FDP", category: "Wirtschaft", difficulty: "medium",
    explanation: "Die FDP machte Bürokratieabbau und schnellere Verwaltungsverfahren zu einem zentralen Wahlkampfthema."
  },
  {
    id: 45,
    text: "Deutsche Unternehmen sollen vor billiger Konkurrenz aus China und dem Ausland geschützt werden.",
    party: "AFD", category: "Wirtschaft", difficulty: "medium",
    explanation: "Die AfD setzt auf wirtschaftlichen Nationalismus und Schutz heimischer Industrie."
  },

  // ── GESELLSCHAFT & DEMOKRATIE ─────────────────────────────────────────────
  {
    id: 46,
    text: "Der Islam gehört nicht zu Deutschland. Moschee-Neubauten sollen verboten werden.",
    party: "AFD", category: "Gesellschaft", difficulty: "easy",
    explanation: "Die AfD lehnt den Islam als Teil der deutschen Gesellschaft ab – ein Alleinstellungsmerkmal."
  },
  {
    id: 47,
    text: "Wir wollen gleichgeschlechtliche Paare in allen Rechten mit heterosexuellen Paaren gleichstellen.",
    party: "SPD", category: "Gesellschaft", difficulty: "medium",
    explanation: "Die SPD stand hinter der Öffnung der Ehe und weiterer Gleichstellung für LGBTQ+-Personen."
  },
  {
    id: 48,
    text: "Gender-Ideologie hat in Schulen nichts zu suchen. Wir setzen auf biologische Fakten.",
    party: "AFD", category: "Gesellschaft", difficulty: "easy",
    explanation: "Die AfD lehnt Genderforschung und -pädagogik grundsätzlich ab."
  },
  {
    id: 49,
    text: "Das Selbstbestimmungsgesetz für Transidentität war richtig. Menschen entscheiden selbst über ihre Identität.",
    party: "GRU", category: "Gesellschaft", difficulty: "medium",
    explanation: "Die Grünen waren treibende Kraft hinter dem Selbstbestimmungsgesetz."
  },
  {
    id: 50,
    text: "Wir wollen die direkte Demokratie stärken – mehr Volksabstimmungen auf Bundesebene einführen.",
    party: "LNK", category: "Demokratie", difficulty: "hard",
    explanation: "Die Linke fordert Volksbegehren und -entscheide auf Bundesebene als Ergänzung zur repräsentativen Demokratie."
  },
  {
    id: 51,
    text: "Parteienfinanzierung muss transparenter werden – Spenden über 10.000 Euro sofort veröffentlichen.",
    party: "GRU", category: "Demokratie", difficulty: "hard",
    explanation: "Die Grünen wollten die Transparenz bei Parteispenden deutlich erhöhen."
  },
  {
    id: 52,
    text: "Wahlrecht ab 16 Jahren – junge Menschen sollen bei Bundestagswahlen mitbestimmen dürfen.",
    party: "SPD", category: "Demokratie", difficulty: "medium",
    explanation: "SPD und Grüne befürworten das Wahlrecht ab 16, CDU/FDP und AfD lehnen es ab."
  },

  // ── WOHNEN ────────────────────────────────────────────────────────────────
  {
    id: 53,
    text: "Wir wollen 400.000 neue Wohnungen pro Jahr bauen – mit starker staatlicher Förderung.",
    party: "SPD", category: "Wohnen", difficulty: "medium",
    explanation: "Das Ziel von 400.000 neuen Wohnungen war das Wohnungsbauziel der Ampelkoalition unter SPD-Führung."
  },
  {
    id: 54,
    text: "Der Mietpreisdeckel funktioniert nicht. Wir brauchen Deregulierung und mehr Bau statt Verbote.",
    party: "FDP", category: "Wohnen", difficulty: "medium",
    explanation: "Die FDP lehnte staatliche Mietpreiseingriffe ab und setzte auf Angebotsausweitung."
  },
  {
    id: 55,
    text: "Wir wollen Wohnungskonzerne vergesellschaften, wo der Markt versagt.",
    party: "LNK", category: "Wohnen", difficulty: "medium",
    explanation: "Die Linke unterstützt Volksbegehren zur Vergesellschaftung großer Wohnungskonzerne."
  },
  {
    id: 56,
    text: "Mieterhöhungen müssen stärker begrenzt werden. Wohnen ist ein Grundbedürfnis, kein Spekulationsobjekt.",
    party: "GRU", category: "Wohnen", difficulty: "medium",
    explanation: "Die Grünen wollten den Mieterschutz ausweiten und Leerstand bekämpfen."
  },

  // ── GESUNDHEIT ────────────────────────────────────────────────────────────
  {
    id: 57,
    text: "Wir wollen alle in eine Bürgerversicherung einbeziehen – auch Beamte und Selbständige.",
    party: "SPD", category: "Gesundheit", difficulty: "easy",
    explanation: "Die Bürgerversicherung ist ein jahrelanges Kernziel der SPD zur Vereinheitlichung des Krankenversicherungssystems."
  },
  {
    id: 58,
    text: "Das duale Krankenversicherungssystem bewährt sich. Wir stärken die private Krankenversicherung.",
    party: "CDU", category: "Gesundheit", difficulty: "medium",
    explanation: "CDU/CSU und FDP verteidigen das PKV-System als Innovationsmotor und Wettbewerbselement."
  },
  {
    id: 59,
    text: "Cannabis soll für Erwachsene kontrolliert legalisiert werden.",
    party: "SPD", category: "Gesundheit", difficulty: "easy",
    explanation: "Die Cannabis-Legalisierung war ein Koalitionsprojekt der Ampel, von SPD und FDP getragen."
  },
  {
    id: 60,
    text: "Cannabis-Legalisierung ist ein fatales Signal. Wir wollen das Gesetz rückgängig machen.",
    party: "CDU", category: "Gesundheit", difficulty: "easy",
    explanation: "CDU/CSU kündigte an, die Cannabis-Legalisierung rückgängig zu machen."
  },

  // ── DIGITALISIERUNG ───────────────────────────────────────────────────────
  {
    id: 61,
    text: "Wir wollen den Ausbau von Gigabit-Internet in ländlichen Regionen mit staatlichen Mitteln beschleunigen.",
    party: "SPD", category: "Digital", difficulty: "medium",
    explanation: "Die SPD setzt auf staatliche Förderung des Breitbandausbaus, besonders in unterversorgten Gebieten."
  },
  {
    id: 62,
    text: "Startups in Deutschland brauchen weniger Bürokratie und besseren Zugang zu Wagniskapital.",
    party: "FDP", category: "Digital", difficulty: "medium",
    explanation: "Die FDP will Deutschland als Standort für Tech-Startups durch Deregulierung stärken."
  },
  {
    id: 63,
    text: "Staatliche Algorithmen und KI-Systeme müssen transparent und nachvollziehbar sein.",
    party: "GRU", category: "Digital", difficulty: "hard",
    explanation: "Die Grünen fordern Algorithmentransparenz und demokratische Kontrolle über KI in der Verwaltung."
  },
  {
    id: 64,
    text: "Datensouveränität statt Überwachungskapitalismus – wir wollen starke Datenschutzrechte.",
    party: "LNK", category: "Digital", difficulty: "hard",
    explanation: "Die Linke betont den Schutz persönlicher Daten gegenüber Tech-Konzernen."
  },

  // ── INNERE SICHERHEIT ─────────────────────────────────────────────────────
  {
    id: 65,
    text: "Mehr Polizei, härtere Strafen – innere Sicherheit ist der Staat des Vertrauens.",
    party: "CDU", category: "Sicherheit", difficulty: "medium",
    explanation: "CDU/CSU setzt traditionell auf law and order und Aufstockung der Polizeikräfte."
  },
  {
    id: 66,
    text: "Racial Profiling bei der Polizei muss abgeschafft werden. Wir brauchen unabhängige Beschwerdestellen.",
    party: "GRU", category: "Sicherheit", difficulty: "medium",
    explanation: "Die Grünen fordern eine Reform des Polizeirechts mit unabhängiger Kontrolle."
  },
  {
    id: 67,
    text: "Videoüberwachung mit Gesichtserkennung im öffentlichen Raum lehnen wir ab.",
    party: "LNK", category: "Sicherheit", difficulty: "medium",
    explanation: "Die Linke lehnt biometrische Massenüberwachung als Eingriff in Grundrechte ab."
  },
  {
    id: 68,
    text: "Kriminelle Ausländer müssen konsequenter abgeschoben werden – auch in die Maghreb-Staaten.",
    party: "AFD", category: "Sicherheit", difficulty: "easy",
    explanation: "Die AfD verbindet innere Sicherheit direkt mit ihrer restriktiven Migrationspolitik."
  },

  // ── RENTE ─────────────────────────────────────────────────────────────────
  {
    id: 69,
    text: "Das gesetzliche Rentenniveau muss auf 48 Prozent festgeschrieben werden.",
    party: "SPD", category: "Rente", difficulty: "medium",
    explanation: "Die SPD kämpfte für eine dauerhafte Sicherung des Rentenniveaus."
  },
  {
    id: 70,
    text: "Wir wollen eine kapitalgedeckte Komponente in die Rente einführen – Aktienrente.",
    party: "FDP", category: "Rente", difficulty: "medium",
    explanation: "Die FDP brachte die Aktienrente als Ergänzung zur Umlagerente in die Koalitionsverhandlungen ein."
  },
  {
    id: 71,
    text: "Das Renteneintrittsalter auf 70 anzuheben lehnen wir ab. Wer schwer arbeitet, braucht frühzeitig Ruhe.",
    party: "LNK", category: "Rente", difficulty: "medium",
    explanation: "Die Linke kämpft gegen Rentenkürzungen und Heraufsetzung des Rentenalters."
  },
  {
    id: 72,
    text: "Eine Bürgerversicherung für alle – auch Selbständige, Beamte und Politiker sollen einzahlen.",
    party: "GRU", category: "Rente", difficulty: "medium",
    explanation: "Die Grünen wollen alle Erwerbstätigen in ein einheitliches Rentenversicherungssystem einbeziehen."
  },

  // ── EUROPA ────────────────────────────────────────────────────────────────
  {
    id: 73,
    text: "Wir wollen die EU zu einem föderalen Staat mit stärkerem Parlament weiterentwickeln.",
    party: "SPD", category: "Europa", difficulty: "hard",
    explanation: "Die SPD ist eine dezidiert pro-europäische Partei und unterstützt mehr europäische Integration."
  },
  {
    id: 74,
    text: "Die EU macht zu viele Vorschriften. Wir wollen den Nationalstaaten ihre Souveränität zurückgeben.",
    party: "AFD", category: "Europa", difficulty: "easy",
    explanation: "Die AfD ist eurokritisch bis europafeindlich und lehnt weitgehende EU-Integration ab."
  },
  {
    id: 75,
    text: "Europa muss gemeinsam in Verteidigung und Infrastruktur investieren – auch mit gemeinsamen Schulden.",
    party: "GRU", category: "Europa", difficulty: "hard",
    explanation: "Die Grünen befürworten gemeinsame EU-Anleihen für Investitionen in Klimaschutz und Infrastruktur."
  },
  {
    id: 76,
    text: "Wir wollen eine gerechtere EU – Armut in Südeuropa ist auch unser Problem.",
    party: "LNK", category: "Europa", difficulty: "medium",
    explanation: "Die Linke fordert Solidarität innerhalb Europas und lehnt EU-Sparpolitik ab."
  },
  {
    id: 77,
    text: "Deutschland ist Nettozahler in der EU – wir wollen unsere Beiträge reduzieren.",
    party: "AFD", category: "Europa", difficulty: "medium",
    explanation: "Die AfD kritisiert Deutschlands Rolle als größter Nettozahler der EU."
  },

  // ── LANDWIRTSCHAFT ────────────────────────────────────────────────────────
  {
    id: 78,
    text: "Subventionen für die Landwirtschaft müssen an Tierwohl und Umweltschutz geknüpft werden.",
    party: "GRU", category: "Landwirtschaft", difficulty: "medium",
    explanation: "Die Grünen wollen EU-Agrarsubventionen an Umwelt- und Tierschutzauflagen binden."
  },
  {
    id: 79,
    text: "Bauern brauchen Planungssicherheit – wir lehnen überzogene EU-Auflagen ab.",
    party: "CDU", category: "Landwirtschaft", difficulty: "medium",
    explanation: "CDU/CSU kritisierte EU-Naturschutzauflagen (Green Deal) als zu belastend für Landwirte."
  },
  {
    id: 80,
    text: "Tierfabriken abschaffen – wir wollen eine artgerechte Tierhaltung gesetzlich vorschreiben.",
    party: "LNK", category: "Landwirtschaft", difficulty: "medium",
    explanation: "Die Linke fordert strenge gesetzliche Mindeststandards für Tierhaltung."
  },

  // ── VERKEHR ───────────────────────────────────────────────────────────────
  {
    id: 81,
    text: "Das Deutschlandticket soll dauerhaft bleiben und auf 29 Euro gesenkt werden.",
    party: "SPD", category: "Verkehr", difficulty: "easy",
    explanation: "Die SPD kämpfte für eine Absenkung des 49-Euro-Tickets als soziale Maßnahme."
  },
  {
    id: 82,
    text: "Wir wollen mehr Geld in die Bahn stecken und Fernbusse als Konkurrenz stärken.",
    party: "FDP", category: "Verkehr", difficulty: "hard",
    explanation: "Die FDP setzt auf Wettbewerb im Fernverkehr statt alleiniger Staatsbahn."
  },
  {
    id: 83,
    text: "Das Auto bleibt Freiheitssymbol. Wir lehnen Fahrverbote und Parkraumbewirtschaftung ab.",
    party: "AFD", category: "Verkehr", difficulty: "medium",
    explanation: "Die AfD positioniert sich als Verteidigerin des Autos gegen grüne Verkehrspolitik."
  },
  {
    id: 84,
    text: "Radwege müssen bundesweit ausgebaut werden – Radverkehr ist Teil der Verkehrswende.",
    party: "GRU", category: "Verkehr", difficulty: "easy",
    explanation: "Die Grünen setzen auf den Ausbau der Fahrradinfrastruktur als Teil einer nachhaltigen Mobilität."
  },

  // ── PFLEGE ────────────────────────────────────────────────────────────────
  {
    id: 85,
    text: "Pflegekräfte brauchen bessere Bezahlung – ein Tarifvertrag für alle soll Pflicht werden.",
    party: "SPD", category: "Pflege", difficulty: "medium",
    explanation: "Die SPD will Tarifbindung in der Pflege stärken und das Lohnniveau heben."
  },
  {
    id: 86,
    text: "Pflegebedürftige dürfen nicht ihr gesamtes Vermögen verlieren. Wir wollen Eigenanteile deckeln.",
    party: "GRU", category: "Pflege", difficulty: "medium",
    explanation: "Die Grünen wollen hohe Eigenanteile in der Pflege durch eine Reform begrenzen."
  },
  {
    id: 87,
    text: "Die Pflegeversicherung muss auf solide Beine gestellt werden – auch mit privaten Elementen.",
    party: "CDU", category: "Pflege", difficulty: "hard",
    explanation: "CDU/CSU will die Pflegeversicherung reformieren und dabei private Vorsorge stärken."
  },

  // ── GLEICHSTELLUNG ────────────────────────────────────────────────────────
  {
    id: 88,
    text: "Equal Pay: Frauen und Männer müssen für gleiche Arbeit gleich bezahlt werden – per Gesetz.",
    party: "SPD", category: "Gleichstellung", difficulty: "easy",
    explanation: "Die SPD will den Gender Pay Gap gesetzlich schließen."
  },
  {
    id: 89,
    text: "Geschlechterquoten in Aufsichtsräten lehnen wir ab. Leistung soll entscheiden, nicht Quoten.",
    party: "FDP", category: "Gleichstellung", difficulty: "medium",
    explanation: "Die FDP lehnt Quoten als marktfremde Eingriffe ab."
  },
  {
    id: 90,
    text: "Frauen verdienen strukturell weniger, weil Sorgearbeit nicht anerkannt wird. Das wollen wir ändern.",
    party: "LNK", category: "Gleichstellung", difficulty: "medium",
    explanation: "Die Linke will Sorgearbeit gesellschaftlich aufwerten und gerecht vergüten."
  },

  // ── WEITERE ───────────────────────────────────────────────────────────────
  {
    id: 91,
    text: "Kulturgut gehört allen. Wir wollen die Rundfunkgebühr erhalten und kulturelle Vielfalt fördern.",
    party: "SPD", category: "Kultur", difficulty: "hard",
    explanation: "Die SPD steht zum öffentlich-rechtlichen Rundfunk als Teil der demokratischen Infrastruktur."
  },
  {
    id: 92,
    text: "ARD und ZDF sollen zusammengelegt und deutlich abgespeckt werden.",
    party: "AFD", category: "Kultur", difficulty: "medium",
    explanation: "Die AfD kritisiert öffentlich-rechtliche Sender als politisch einseitig."
  },
  {
    id: 93,
    text: "Tierschutz muss ins Grundgesetz aufgenommen werden.",
    party: "GRU", category: "Tierschutz", difficulty: "medium",
    explanation: "Die Grünen wollen Tierschutz als staatliches Ziel in der Verfassung verankern."
  },
  {
    id: 94,
    text: "Deutschland soll Vorreiter bei ethischer Künstlicher Intelligenz sein – mit europäischen Regeln.",
    party: "GRU", category: "Digital", difficulty: "hard",
    explanation: "Die Grünen wollen KI-Entwicklung an ethische und demokratische Grundsätze binden."
  },
  {
    id: 95,
    text: "Statt teure Sozialleistungen: Wir wollen ein schlankes Sozialversicherungssystem mit Eigenverantwortung.",
    party: "FDP", category: "Soziales", difficulty: "medium",
    explanation: "Die FDP präferiert eigenverantwortliche Vorsorge gegenüber ausgebauten staatlichen Leistungen."
  },
  {
    id: 96,
    text: "Staatliche Daseinsvorsorge – Bahn, Post, Energie – soll wieder in die Hand des Staates.",
    party: "BSW", category: "Wirtschaft", difficulty: "medium",
    explanation: "Das BSW steht für Renationalisierung privatisierter Infrastruktur."
  },
  {
    id: 97,
    text: "Wir wollen sozialen Wohnungsbau wieder als staatliche Aufgabe begreifen und massiv investieren.",
    party: "LNK", category: "Wohnen", difficulty: "medium",
    explanation: "Die Linke will den sozialen Wohnungsbau als staatliche Kernaufgabe wiederbeleben."
  },
  {
    id: 98,
    text: "Frieden durch Dialog: Auch mit Russland muss Deutschland Gesprächskanäle offenhalten.",
    party: "BSW", category: "Außenpolitik", difficulty: "medium",
    explanation: "Das BSW setzt auf Diplomatie mit Russland und lehnt eine reine Konfrontationspolitik ab."
  },
  {
    id: 99,
    text: "Antisemitismus ist eine der größten Bedrohungen für unsere Demokratie. Wir bekämpfen ihn entschieden.",
    party: "CDU", category: "Gesellschaft", difficulty: "hard",
    explanation: "CDU/CSU stellte Antisemitismusbekämpfung nach dem 7. Oktober 2023 stärker in den Vordergrund."
  },
  {
    id: 100,
    text: "Deutschland soll in der G7 und G20 für eine gerechtere Weltwirtschaftsordnung eintreten.",
    party: "SPD", category: "Außenpolitik", difficulty: "hard",
    explanation: "Die SPD betont multilaterale Außenpolitik und globale Gerechtigkeitsziele."
  },
];

export const CATEGORIES = Array.from(new Set(QUESTIONS.map(q => q.category))).sort();
