import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_DE: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "Der Pfeil-Roboter",
      goal: "Sequenzen und Anweisungen",
      task: "Zeichne ein Raster mit 4 × 4 Feldern. Wähle ein Kuscheltier als Roboter und ein anderes Spielzeug als Ziel. Bereite Pfeile für Vorwärts, Rechtsdrehung und Linksdrehung vor. Baue einen Weg und probiere ihn aus.",
      hint: "Gib immer nur einen Befehl. Wenn der Roboter falsch fährt, ändere nur einen Pfeil.",
    },
    {
      title: "Der Boden ist Lava",
      goal: "Planen und Korrigieren",
      task: "Sieh dir das Raster mit den Lavafeldern an. Programmiere einen sicheren Weg zum Stern. Probiere danach eine andere Befehlsfolge aus und korrigiere sie, ohne die Lava zu berühren.",
      hint: "Folge links dem Rand nach oben und gehe dann am oberen Rand entlang.",
    },
    {
      title: "Eine Geschichte in drei Befehlen",
      goal: "Reihenfolge der Aktionen",
      task: "Wähle eine Figur und erzähle, was am Anfang, in der Mitte und am Ende passiert. Stelle die drei Aktionen mit Zeichnungen oder ScratchJr-Blöcken dar.",
      hint: "Verschiebe eine Aktion und prüfe, wie sich die Geschichte dadurch verändert.",
    },
    {
      title: "Die Figur bewegt sich",
      goal: "Start-Ereignis und Bewegung",
      task: "Wähle in ScratchJr einen Hintergrund und eine Figur. Füge einen Startblock und Bewegungsblöcke hinzu, damit die Figur zu einem Gegenstand gelangt.",
      hint: "Beginne mit wenigen Schritten und beobachte die Endposition.",
    },
    {
      title: "Wiederhole den Tanz",
      goal: "Wiederholung",
      task: "Erfinde einen Tanz mit zwei verschiedenen Bewegungen. Wiederhole die Befehlsfolge dreimal mit dem Wiederhole-Block und vergleiche sie mit einer Version ohne Schleife.",
      hint: "Lege nur die Bewegungen in den Wiederhole-Block, die erneut ausgeführt werden sollen.",
    },
    {
      title: "Das Schildkrötenrennen",
      goal: "Parameter vergleichen",
      task: "Wähle zwei Figuren und veranstalte ein kurzes Rennen. Ändere, wie weit jede Figur läuft, und beobachte, welche zuerst ankommt.",
      hint: "Ändere immer nur eine Zahl, damit du ihre Wirkung erkennst.",
    },
    {
      title: "Groß, klein, unsichtbar",
      goal: "Aussehen und Reihenfolge",
      task: "Ändere die Größe einer Figur: erst klein, dann groß und wieder klein. Füge zwischen den Aktionen eine Pause ein.",
      hint: "Prüfe, ob die Befehlsfolge jedes Mal von vorn beginnt.",
    },
    {
      title: "Klingende Sterne",
      goal: "Ereignisse beim Berühren",
      task: "Füge der Szene drei Sterne hinzu. Programmiere jeden Stern so, dass er bei Berührung mit einem anderen Geräusch oder einer anderen Bewegung reagiert.",
      hint: "Teste jeden Stern einzeln, bevor du alle zusammen ausprobierst.",
    },
    {
      title: "Eine Begegnung im Weltraum",
      goal: "Ereignisse und Interaktion",
      task: "Bewege eine Rakete auf einen Planeten zu. Wenn sich die beiden Figuren treffen, soll sich der Planet drehen oder eine Nachricht erscheinen.",
      hint: "Bringe zuerst die Begegnung zum Laufen und füge danach den Effekt hinzu.",
    },
    {
      title: "Die Farbnachricht",
      goal: "Kommunikation zwischen Figuren",
      task: "Lass eine Figur eine farbige Nachricht senden. Programmiere eine zweite Figur so, dass sie beim Empfang reagiert.",
      hint: "Senden und Empfangen müssen dieselbe Farbe verwenden.",
    },
    {
      title: "Eine Tür, zwei Szenen",
      goal: "Erzählsequenz",
      task: "Erstelle zwei Seiten. Auf der ersten erreicht die Figur eine Tür. Auf der zweiten betritt sie einen neuen Raum und sagt Hallo.",
      hint: "Überlege zuerst, was passieren muss, bevor die Geschichte zur zweiten Seite wechselt.",
    },
    {
      title: "Die Stimme der Figur",
      goal: "Audio und Erzählen",
      task: "Nimm einen kurzen Satz für eine Figur auf und füge ihn an der passenden Stelle der Geschichte ein. Bitte einen Erwachsenen, dir bei den Mikrofonberechtigungen zu helfen.",
      hint: "Nimm nur einen einfachen Satz auf. Nenne weder deinen vollständigen Namen noch persönliche Informationen.",
    },
    {
      title: "Fische in Bewegung",
      goal: "Endlosschleifen",
      task: "Erstelle ein Aquarium mit zwei Fischen, die eine Befehlsfolge wiederholen. Füge eine einfache Möglichkeit hinzu, die Szene anzuhalten oder neu zu starten.",
      hint: "Verwende eine Endlosschleife nur für eine Aktion, die weiterlaufen soll.",
    },
    {
      title: "Das freundliche Labyrinth",
      goal: "Genauigkeit und Fehlersuche",
      task: "Zeichne ein Labyrinth mit wenigen Gängen. Programmiere die Figur bis zum Ausgang, teste den Weg und korrigiere Schritte, bei denen sie gegen eine Wand stößt.",
      hint: "Wenn sie stecken bleibt, gehe zum letzten richtigen Punkt zurück und ändere den nächsten Befehl.",
    },
    {
      title: "Fang den Stern",
      goal: "Eine Spielregel entwerfen",
      task: "Erstelle ein einfaches Spiel: Die Figur bewegt sich auf einen Stern zu und jubelt, wenn sie ihn berührt. Probiere die Regel mehrmals aus.",
      hint: "Erstelle jeweils nur eine Regel: Bewegung, Berührung des Sterns und dann Jubeln.",
    },
    {
      title: "Projekt: Mein Spiel",
      goal: "Planen und Ausprobieren",
      task: "Zeichne einen Spielbildschirm mit einer Hauptfigur, einem Ziel und zwei Gegenständen. Baue die Szene, probiere das Spiel aus und erkläre einem Erwachsenen, wie man gewinnt.",
      hint: "Jüngere Kinder sollten die Aufgabe gemeinsam mit einem Erwachsenen bearbeiten.",
    },
  ],
  "8-10": [
    {
      title: "Koordinaten entdecken",
      goal: "X- und Y-Koordinaten",
      task: "Erstelle in Scratch eine Figur und setze sie mithilfe von Koordinaten zuerst in die Mitte und dann in jede der vier Ecken. Beschrifte jede Position.",
      hint: "Ändere immer nur eine Koordinate und beobachte, in welche Richtung sich die Figur bewegt.",
    },
    {
      title: "Eine flüssige Animation",
      goal: "Schleifen und Kostüme",
      task: "Wechsle innerhalb einer Schleife zwischen zwei Kostümen einer Figur und füge eine kurze Wartezeit ein. Passe die Zeit an, bis die Bewegung natürlich wirkt.",
      hint: "Ohne Wartezeit läuft die Schleife möglicherweise zu schnell, um sie zu sehen.",
    },
    {
      title: "Tastatursteuerung",
      goal: "Ereignisse und Eingaben",
      task: "Erstelle eine Figur, die mit den Pfeiltasten gesteuert wird. Setze Grenzen, damit sie den Bildschirm nicht verlassen kann.",
      hint: "Teste zuerst eine Richtung und übertrage die Idee anschließend auf die anderen.",
    },
    {
      title: "Die unsichtbare Wand",
      goal: "Bedingungen",
      task: "Zeichne ein farbiges Labyrinth. Wenn die Figur eine Wand berührt, soll sie zum vorherigen Punkt oder zum Start zurückkehren.",
      hint: "Teste die Kollisionsprüfung, bevor du das ganze Labyrinth fertigstellst.",
    },
    {
      title: "Eine Effekt-Schaltfläche",
      goal: "Ereignisse und Aussehen",
      task: "Füge eine Schaltfläche hinzu, die beim Anklicken Farbe und Größe einer Figur verändert. Mit einem zweiten Klick soll das ursprüngliche Aussehen wiederhergestellt werden.",
      hint: "Setze die Effekte beim Start des Projekts zurück.",
    },
    {
      title: "Die Figur stellt eine Frage",
      goal: "Eingaben und Antworten",
      task: "Lass die Figur fragen, welches Tier jemand am liebsten mag, und verwende die Antwort für einen Satz. Nutze zum Testen nur erfundene Antworten.",
      hint: "Sammle keine echten Namen, Kontaktdaten oder persönlichen Informationen.",
    },
    {
      title: "Punkte für den Apfel",
      goal: "Variablen",
      task: "Erstelle eine Variable namens Punkte, die bei null beginnt und steigt, wenn der Spieler einen Apfel berührt. Zeige einen Endbildschirm, sobald fünf Punkte erreicht sind.",
      hint: "Setze den Punktestand zurück, wenn das Spiel neu beginnt.",
    },
    {
      title: "Der Spieltimer",
      goal: "Zeit und Bedingungen",
      task: "Füge einen 30-Sekunden-Countdown hinzu. Wenn die Zeit abgelaufen ist, stoppe die Bewegung und zeige den Punktestand an.",
      hint: "Starte den Timer am Anfang und nicht erst, wenn die Abschlussnachricht erscheint.",
    },
    {
      title: "Fallende Klone",
      goal: "Wiederholung und Objekte",
      task: "Lass in regelmäßigen Abständen Sternkopien von oben erscheinen. Lösche jeden Stern, wenn er den unteren Rand erreicht.",
      hint: "Entferne unsichtbare Kopien, damit sich das Spiel nicht füllt.",
    },
    {
      title: "Ein Quiz mit zwei Fragen",
      goal: "Nachrichten und Bedingungen",
      task: "Erstelle ein Quiz mit zwei Multiple-Choice-Fragen. Zeige je nach richtiger oder falscher Auswahl eine andere Antwort und aktualisiere den Punktestand.",
      hint: "Erfinde die Fragen und frage den Spieler nicht nach persönlichen Informationen.",
    },
    {
      title: "Nachrichten zwischen Figuren",
      goal: "Ereignisse koordinieren",
      task: "Lass eine Figur eine Nachricht senden, sobald sie das Ziel erreicht. Eine andere Figur soll reagieren und einen Satz anzeigen.",
      hint: "Verwende eindeutige Namen für Nachrichten und prüfe, ob Senden und Empfangen zusammenpassen.",
    },
    {
      title: "Ein Geräusch im richtigen Moment",
      goal: "Ereignisse und Reihenfolge",
      task: "Füge ein Geräusch am Anfang und eines beim Abschluss hinzu, aber keines während der Bewegung. Prüfe, ob die Ereignisse getrennt sind.",
      hint: "Verwende Klänge aus der App-Bibliothek oder Aufnahmen, die ein Erwachsener erlaubt hat.",
    },
    {
      title: "Das Labyrinth mit Leveln",
      goal: "Modularer Aufbau",
      task: "Erstelle zwei Level mit steigendem Schwierigkeitsgrad. Wenn der Spieler den Ausgang des ersten erreicht, soll das zweite beginnen.",
      hint: "Setze die Figur in jedem Level an ihre Startposition zurück.",
    },
    {
      title: "Bug-Detektiv",
      goal: "Fehlersuche",
      task: "Dupliziere ein kleines Projekt und baue einen harmlosen Fehler ein, zum Beispiel einen doppelt erhöhten Punktestand. Finde und korrigiere den dafür verantwortlichen Block.",
      hint: "Beobachte das Verhalten, stelle eine Vermutung auf und teste immer nur eine Änderung.",
    },
    {
      title: "Projekt: Gegenstände fangen",
      goal: "Konzepte kombinieren",
      task: "Baue ein Spiel mit Steuerung, sammelbaren Gegenständen, Punktestand und einer Endbedingung. Schreibe die Regeln auf und lass jemanden das Spiel testen.",
      hint: "Baue zuerst die einfachste funktionierende Version und füge Effekte erst hinzu, wenn die Regeln stimmen.",
    },
    {
      title: "Projekt: Version 2",
      goal: "Testen und verbessern",
      task: "Bitte jemanden, das Spiel zu testen. Notiere ein beobachtetes Problem, behebe es und vergleiche die erste mit der überarbeiteten Version.",
      hint: "Bitte um Rückmeldung zum Spiel und sammle keine persönlichen Daten der testenden Person.",
    },
  ],
  "11-13": [
    {
      title: "Eingabe und Ausgabe",
      goal: "Variablen und Umwandlungen",
      task: "Schreibe ein Python-Programm, das nach einer Zahl fragt und ihr Doppeltes und Dreifaches ausgibt. Verarbeite Zahleneingaben und teste auch eine ungültige Eingabe.",
      hint: "input() gibt Text zurück: Wandle den Wert um und behandle ValueError.",
    },
    {
      title: "Einheiten umrechnen",
      goal: "Operatoren und Funktionen",
      task: "Erstelle eine Funktion für die Umrechnung von Kilometern in Meter und eine zweite für Minuten in Sekunden. Ergänze drei Tests mit erwarteten Ergebnissen.",
      hint: "Gib jeder Funktion einen aussagekräftigen Namen und lass sie das Ergebnis zurückgeben.",
    },
    {
      title: "Turtle: Vielecke",
      goal: "Schleifen und Winkel",
      task: "Zeichne mit turtle und einer for-Schleife ein Dreieck, ein Quadrat und ein Sechseck. Verwende dafür erneut eine Funktion, die die Seitenzahl erhält.",
      hint: "Der Außenwinkel ist 360 geteilt durch die Anzahl der Seiten.",
    },
    {
      title: "Eine erfundene Einkaufsliste",
      goal: "Listen und Indizes",
      task: "Erstelle eine Liste mit fünf erfundenen Produkten. Füge ein Element hinzu, entferne eines und gib das erste und letzte Element aus.",
      hint: "Prüfe die Länge der Liste, bevor du auf einen Index zugreifst.",
    },
    {
      title: "Errate die Zahl",
      goal: "Schleifen und Bedingungen",
      task: "Erzeuge eine Zufallszahl von 1 bis 20 und frage so lange nach Tipps, bis sie erraten wurde. Sage, ob jeder Tipp zu hoch oder zu niedrig ist.",
      hint: "Begrenze die Anzahl der Versuche und verwende eine klare Ausstiegsnachricht.",
    },
    {
      title: "Schere, Stein, Papier",
      goal: "Auswahl und Logik",
      task: "Lass den Nutzer einen Zug auswählen, erzeuge den Zug des Computers und bestimme Unentschieden oder Gewinner. Teste alle Kombinationen.",
      hint: "Prüfe zuerst auf ein Unentschieden und danach die drei Gewinnbedingungen.",
    },
    {
      title: "Eine Zählfunktion",
      goal: "Funktionen und Zusammenfassungen",
      task: "Schreibe eine Funktion, die eine Zahlenliste erhält und Minimum, Maximum und Durchschnitt zurückgibt. Prüfe leere Listen und Dezimalzahlen.",
      hint: "Vermeide eine Division durch null, wenn die Liste leer ist.",
    },
    {
      title: "Ein Punktestand-Wörterbuch",
      goal: "Wörterbücher und Aktualisierungen",
      task: "Erstelle ein Wörterbuch mit erfundenen Teamnamen und ihren Punkteständen. Ändere einen Punktestand und gib das Team mit den meisten Punkten aus.",
      hint: "Verwende erfundene Namen statt der Namen von Mitschülern.",
    },
    {
      title: "Ein Element suchen",
      goal: "Lineare Suche",
      task: "Schreibe eine Funktion, die einen Wert in einer Liste sucht und seine Position oder eine Meldung bei Nichterfolg zurückgibt. Teste den ersten und letzten sowie einen fehlenden Wert.",
      hint: "Lege vor dem Schreiben fest, was die Funktion zurückgeben soll.",
    },
    {
      title: "Sortieren ohne sort()",
      goal: "Sortieralgorithmen",
      task: "Sortiere eine kurze Zahlenliste mit einem einfachen Verfahren deiner Wahl. Gib die Liste nach jedem Schritt aus, um die Änderungen zu erkennen.",
      hint: "Verwende wenige Werte und notiere die Regel des Algorithmus.",
    },
    {
      title: "Eine CSV-Datei lesen",
      goal: "Dateien und strukturierte Zeilen",
      task: "Erstelle von Hand eine CSV-Datei mit erfundenen Buchdaten. Lies die Zeilen mit Pythons csv-Modul und gib Titel und Seitenzahl aus. Verwende keine persönlichen Daten.",
      hint: 'Verwende newline="" und das csv-Modul, statt den Text von Hand aufzuteilen.',
    },
    {
      title: "Ein kleines Quiz",
      goal: "Datenstrukturen und Punktestand",
      task: "Speichere drei Fragen in einer Liste aus Wörterbüchern, zeige die Auswahlmöglichkeiten und berechne den Punktestand. Ergänze eine Erklärung zur richtigen Antwort.",
      hint: "Halte Fragetext, Auswahlmöglichkeiten und erwartete Antwort getrennt.",
    },
    {
      title: "Mit einer Vermutung debuggen",
      goal: "Tests und Fehlersuche",
      task: "Schreibe drei einfache Tests für eine Funktion, die den Durchschnitt berechnet. Baue absichtlich einen Fehler für einen Sonderfall ein und behebe ihn anhand der Testmeldung.",
      hint: "Reproduziere den Fehler mit dem kleinstmöglichen Beispiel.",
    },
    {
      title: "Wörter zählen",
      goal: "Zeichenketten und Wörterbücher",
      task: "Untersuche einen erfundenen Satz, vereinheitliche Großschreibung und Satzzeichen und zähle, wie oft jedes Wort vorkommt.",
      hint: "Gib keine privaten Texte ein und kopiere keine Nachrichten anderer Personen.",
    },
    {
      title: "Projekt: Abenteuer mit Entscheidungen",
      goal: "Ein Programm zusammensetzen",
      task: "Erstelle eine Textgeschichte mit drei Auswahlmöglichkeiten, einem Inventar und mindestens zwei Enden. Zeichne vor dem Programmieren einen Entscheidungsplan.",
      hint: "Verwende kleine Funktionen für die Szenen und prüfe, ob jede Auswahl zu einem Ende führt.",
    },
    {
      title: "Projekt: Den Code verbessern",
      goal: "Refactoring und Präsentation",
      task: "Ordne das Abenteuer in Funktionen, ergänze Anleitungen und teste jeden Weg. Stelle eine Designentscheidung und einen behobenen Fehler vor.",
      hint: "Bewahre eine funktionierende Kopie auf, bevor du den Code änderst.",
    },
  ],
  "14-17": [
    {
      title: "Python: Typen und Umwandlungen",
      goal: "Typen, Eingaben und Validierung",
      task: "Schreibe ein Befehlszeilenprogramm zur Umrechnung von Maßeinheiten. Prüfe nicht numerische und außerhalb des Bereichs liegende Eingaben und trenne Umrechnung und Oberfläche in Funktionen.",
      hint: "Umrechnungsfunktionen sollten rein sein und unabhängige Tests haben.",
    },
    {
      title: "Funktionen mit Vertrag",
      goal: "Schnittstellen und Tests",
      task: "Implementiere Funktionen zur Berechnung von Mittelwert und Median. Lege das Verhalten bei leeren Eingaben, Dezimalzahlen und ungültigen Werten fest und ergänze Unit-Tests.",
      hint: "Mache Vorbedingungen, Rückgabetyp und mögliche Ausnahmen ausdrücklich.",
    },
    {
      title: "Sammlungen und Komplexität",
      goal: "Listen, Tupel und Wörterbücher",
      task: "Löse dasselbe Zählproblem mit einer Liste und einem Wörterbuch. Vergleiche Lesbarkeit und Aufwand mit zunehmend größeren synthetischen Datensätzen.",
      hint: "Wähle eine Datenstruktur passend zu den häufigsten Operationen des Programms.",
    },
    {
      title: "Textparser",
      goal: "Zeichenketten und nicht vertrauenswürdige Eingaben",
      task: "Erstelle einen Parser für Zeilen in einem selbst festgelegten Format. Behandle unvollständige Zeilen, Leerzeichen und unerwartete Trennzeichen, ohne das gesamte Programm zu beenden.",
      hint: "Prüfe jedes Feld vor der Verwendung und gib verständliche Fehlermeldungen zurück.",
    },
    {
      title: "Suchen und Sortieren",
      goal: "Algorithmen und Komplexität",
      task: "Implementiere lineare und binäre Suche für sortierte Daten. Prüfe leere Eingaben, fehlende Werte und Duplikate und vergleiche die Anzahl der Vergleiche.",
      hint: "Für die binäre Suche müssen die Daten bereits sortiert sein.",
    },
    {
      title: "CSV lesen und schreiben",
      goal: "Zuverlässige Dateieingabe und -ausgabe",
      task: "Lies eine synthetische CSV-Datei, prüfe Überschriften und Werte, berechne eine Zusammenfassung und speichere sie in einer neuen Datei. Überschreibe das Original nicht.",
      hint: "Verwende pathlib und csv und behandle fehlende Dateien sowie fehlerhafte Zeilen.",
    },
    {
      title: "Fehler verständlich behandeln",
      goal: "Ausnahmen und Protokollierung",
      task: "Behandle fehlende Dateien, falsche Formate und ungültige Eingaben ausdrücklich. Protokolliere eine hilfreiche Meldung, ohne unerwartete Ausnahmen zu verbergen.",
      hint: "Verwende kein allgemeines except, das jeden Fehler wie einen Erfolg behandelt.",
    },
    {
      title: "Module und Pakete",
      goal: "Code organisieren",
      task: "Teile ein kleines Programm in Module für Logik, Ein-/Ausgabe und Kommandozeile auf. Definiere einen Einstiegspunkt und prüfe die Imports aus dem Projektordner.",
      hint: "Führe während eines Imports keine Aktionen aus und lies dabei keine Dateien.",
    },
    {
      title: "Klassen mit Zuständigkeiten",
      goal: "Grundlagen der objektorientierten Programmierung",
      task: "Modelliere eine erfundene Bibliothek mit den Klassen Book und Catalog. Ergänze Suche und Ausleihe und teste verfügbare sowie bereits ausgeliehene Bücher.",
      hint: "Verwende Objekte nur, wenn sie Zustand und Verhalten vereinfachen; vermeide dekorative Klassen.",
    },
    {
      title: "Automatisierte Tests",
      goal: "Unit-Tests und Sonderfälle",
      task: "Schreibe pytest-Tests für eine Funktion zur Normalisierung von Daten. Prüfe gültige, leere und fehlerhafte Werte jeweils mit einem erwarteten Ergebnis.",
      hint: "Ein Test sollte sichtbares Verhalten prüfen, nicht interne Details.",
    },
    {
      title: "Eine öffentliche API sicher verwenden",
      goal: "HTTP und JSON",
      task: "Rufe einen dokumentierten öffentlichen Endpunkt ab, prüfe Status und Antwortschema und gib nur nicht persönliche Felder aus. Halte dich an Limits und Nutzungsbedingungen.",
      hint: "Speichere keine geheimen Schlüssel im Code und sende keine persönlichen Daten; bitte einen Erwachsenen um Aufsicht.",
    },
    {
      title: "Zuverlässige Anfragen",
      goal: "Zeitlimits und fehlgeschlagene Antworten",
      task: "Ergänze Zeitlimits, HTTP-Statusbehandlung und Feldvalidierung für einen Lern-Client. Teste eine leere Antwort und eine nicht erreichbare Anfrage.",
      hint: "Wiederhole Anfragen nicht unbegrenzt und ignoriere keine Netzwerkfehler.",
    },
    {
      title: "Parametrisiertes SQL",
      goal: "Abfragen und Datensicherheit",
      task: "Erstelle eine lokale SQLite-Datenbank mit erfundenen Daten. Schreibe SELECT-Abfragen und Filter mit Parametern und prüfe die Ergebnisse mit Tests.",
      hint: "Setze Abfragen nicht durch Verketten von Nutzereingaben zusammen.",
    },
    {
      title: "Ein kleines Kommandozeilenprogramm",
      goal: "Argumente und Benutzerfreundlichkeit",
      task: "Erstelle ein Kommandozeilenprogramm, das einen CSV-Pfad und eine auszuwertende Spalte annimmt. Zeige Hilfe, prüfe Argumente und verwende passende Rückgabecodes.",
      hint: "Verwende argparse und kurze Meldungen; gib nicht den gesamten Datensatz aus.",
    },
    {
      title: "Projekt: Lokaler Datenanalysator",
      goal: "Durchgängiges Design",
      task: "Erstelle ein Werkzeug, das eine synthetische CSV-Datei einliest, die Daten prüft, Statistiken berechnet und Ergebnisse sowie ein Diagramm speichert. Dokumentiere Einrichtung und Grenzen.",
      hint: "Trenne Eingabe, Berechnung und Ausgabe und teste die Transformationen.",
    },
    {
      title: "Projekt: Professionelle Überprüfung",
      goal: "Qualität, Dokumentation und Demo",
      task: "Überarbeite das Projekt: Ergänze ein README, Tests für Sonderfälle und ein reproduzierbares Beispiel. Stelle technische Entscheidungen und eine offene Einschränkung vor.",
      hint: "Verwende nur erfundene Daten oder öffentliche Daten mit geprüfter Lizenz.",
    },
  ],
};
