import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_NL: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 jaar · De Pijlrobot",
      goal: "Sequenties en instructies",
      task: "Teken een raster van 4 × 4. Kies een speeltje als robot en een ander speeltje als doel. Ga vooruit, draai naar rechts en draai de pijlen naar links, bouw en test vervolgens een route.",
      hint: "Geef één instructie tegelijk. Als de robot de verkeerde kant op gaat, verander dan slechts één pijl.",
    },
    {
      title: "5–7 jaar · De vloer is lava",
      goal: "Plannen en debuggen",
      task: "Kijk naar het raster met lavavierkanten. Programmeer een veilige route naar de ster, probeer dan een andere reeks en repareer deze zonder de lava aan te raken.",
      hint: "Volg de linkerrand naar boven en steek vervolgens over langs de bovenrand.",
    },
    {
      title: "5–7 jaar · Een verhaal in drie commando's",
      goal: "Volgorde van acties",
      task: "Kies een personage en vertel wat er aan het begin, in het midden en aan het einde gebeurt. Laat de drie acties zien met tekeningen of ScratchJr-blokken.",
      hint: "Verplaats één actie en kijk hoe het verhaal verandert.",
    },
    {
      title: "5–7 jaar · Het karakter beweegt",
      goal: "Start evenementen en beweging",
      task: "Kies in ScratchJr een achtergrond en een personage. Voeg een startblok en bewegingsblokken toe om het personage dichtbij een object te brengen.",
      hint: "Begin met een paar stappen en controleer waar het personage terechtkomt.",
    },
    {
      title: "5–7 jaar · Herhaal de dans",
      goal: "Herhaling",
      task: "Creëer een dans met twee verschillende bewegingen. Gebruik het herhaalblok om de reeks drie keer uit te voeren en vergelijk deze vervolgens met de versie zonder lus.",
      hint: "Plaats alleen de bewegingen die u wilt herhalen in Repeat.",
    },
    {
      title: "5–7 jaar · De Schildpaddenrace",
      goal: "Parameters vergelijken",
      task: "Kies twee personages en start een korte race. Verander hoe ver elk personage reist en kijk welke als eerste arriveert.",
      hint: "Verander één getal tegelijk zodat u het effect ervan kunt zien.",
    },
    {
      title: "5–7 jaar · Groot, klein, onzichtbaar",
      goal: "Uiterlijk en volgorde",
      task: "Verander de grootte van een personage: eerst klein, dan groot en dan weer klein. Voeg een pauze toe tussen de acties.",
      hint: "Controleer elke keer. of de reeks vanaf het begin begint",
    },
    {
      title: "5–7 jaar · Geluid sterren",
      goal: "Raak gebeurtenissen aan",
      task: "Voeg drie sterren toe aan de scène. Programmeer elke ster zo dat hij op een aanraking reageert met een ander geluid of andere beweging.",
      hint: "Test elke ster afzonderlijk voordat je ze allemaal samen test.",
    },
    {
      title: "5–7 jaar · Een ontmoeting in de ruimte",
      goal: "Evenementen en interactie",
      task: "Verplaats een raket naar een planeet. Wanneer de twee personages elkaar ontmoeten, laat je de planeet draaien of toon je een bericht.",
      hint: "Zorg eerst dat de vergadering werkt en voeg vervolgens het effect. toe",
    },
    {
      title: "5–7 jaar · De kleurenboodschap",
      goal: "Communicatie tussen karakters",
      task: "Laat één personage een gekleurd bericht sturen en programmeer een tweede personage om te reageren wanneer het het bericht. ontvangt",
      hint: "De verzendende en ontvangende blokken moeten dezelfde kleur. gebruiken",
    },
    {
      title: "5–7 jaar · Eén deur, twee scènes",
      goal: "Verhaalvolgorde",
      task: "Maak twee pagina's. Op de eerste keer bereikt het personage een deur. Op de tweede keer gaat het personage een nieuwe kamer binnen en zegt hallo.",
      hint: "Bepaal wat er moet gebeuren voordat het verhaal naar de tweede pagina. gaat",
    },
    {
      title: "5–7 jaar · De stem van het personage",
      goal: "Audio en verhalen",
      task: "Neem een korte regel op voor een personage en voeg deze op het juiste moment toe aan het verhaal. Vraag een volwassene om te helpen met microfoonrechten.",
      hint: "Neem één eenvoudige regel op; zeg geen volledige naam of persoonlijke informatie.",
    },
    {
      title: "5–7 jaar · Vissen in beweging",
      goal: "Continue lussen",
      task: "Creëer een aquarium met twee vissen die bewegen door een reeks te herhalen. Voeg een eenvoudige manier toe om de scène te stoppen of opnieuw te starten.",
      hint: "Gebruik een eindeloze lus alleen voor een actie die door moet gaan.",
    },
    {
      title: "5–7 jaar · Het vriendelijke doolhof",
      goal: "Precisie en foutopsporing",
      task: "Teken een doolhof met een paar paden. Programmeer het personage zo dat hij de uitgang bereikt, test de route en repareer stappen waardoor hij tegen een muur botst.",
      hint: "Als het vastloopt, keer dan terug naar de laatste juiste plek en wijzig het volgende commando.",
    },
    {
      title: "5–7 jaar · Vang de ster",
      goal: "Het ontwerpen van een spelregel",
      task: "Maak een eenvoudig spel: het personage beweegt naar een ster en viert feest als hij deze aanraakt. Test de regel meerdere keren.",
      hint: "Bouw één regel tegelijk: -beweging, ontmoet vervolgens de ster en dan het feest.",
    },
    {
      title: "5–7 jaar · Project: Mijn spel",
      goal: "Ontwerp en testen",
      task: "Teken een spelscherm met een held, een doel en twee objecten. Bouw de scène, probeer te spelen en leg aan een volwassene uit hoe je kunt winnen.",
      hint: "Jonge kinderen moeten deze activiteit samen met een volwassene doen.",
    },
  ],
  "8-10": [
    {
      title: "8–10 jaar · Verken de coördinaten",
      goal: "X- en Y-coördinaten",
      task: "Maak in Scratch een sprite en plaats deze in het midden en vervolgens in elk van de vier hoeken met behulp van de coördinaten. Geef elke positie een label.",
      hint: "Verander één coördinaat tegelijk en kijk in welke richting de sprite beweegt.",
    },
    {
      title: "8–10 jaar · Een vloeiende animatie",
      goal: "Loops en kostuums",
      task: "Schakel tussen twee sprite-kostuums binnen een lus en voeg een korte wachttijd toe. Pas de timing aan totdat de beweging er natuurlijk uitziet.",
      hint: "Zonder te wachten kan de lus te snel lopen om. te zien",
    },
    {
      title: "8–10 jaar · Toetsenbordbediening",
      goal: "Evenementen en inbreng",
      task: "Maak een personage dat wordt bestuurd door de pijltjestoetsen. Voeg grenzen toe zodat het het scherm niet kan verlaten.",
      hint: "Test eerst één richting en gebruik dan hetzelfde idee voor de andere.",
    },
    {
      title: "8–10 jaar · De onzichtbare muur",
      goal: "Voorwaarden",
      task: "Teken een kleurrijk doolhof. Als het personage een muur raakt, stuur hem dan terug naar de vorige plek of naar het startpunt.",
      hint: "Test de botsingscontrole voordat je het hele doolhof. voltooit",
    },
    {
      title: "8–10 jaar · Een effectenknop",
      goal: "Gebeurtenissen en uitstraling",
      task: "Voeg een knop toe die de kleur en grootte van een sprite verandert wanneer erop wordt geklikt. Voeg een tweede klik toe die de oorspronkelijke look herstelt.",
      hint: "Reset de effecten wanneer het project start.",
    },
    {
      title: "8–10 jaar · Het personage stelt een vraag",
      goal: "Invoer en reacties",
      task: "Laat het personage vragen welk dier iemand het leukst vindt en gebruik het antwoord om een zin te maken. Gebruik verzonnen antwoorden om te testen.",
      hint: "Verzamel geen echte namen, contactgegevens of persoonlijke informatie.",
    },
    {
      title: "8–10 jaar · Punten voor de appel",
      goal: "Variabelen",
      task: "Creëer een variabele genaamd Score die begint bij nul en toeneemt wanneer de speler een appel aanraakt. Voeg een eindscherm toe wanneer de score vijf bereikt.",
      hint: "Reset de score wanneer het spel opnieuw start.",
    },
    {
      title: "8–10 jaar · De gametimer",
      goal: "Tijd en omstandigheden",
      task: "Voeg een aftelling van 30 seconden toe. Wanneer de tijd om is, stop je de beweging en toon je de score.",
      hint: "Start de timer aan het begin, niet alleen wanneer het eindbericht verschijnt.",
    },
    {
      title: "8–10 jaar · Vallende klonen",
      goal: "Herhaling en objecten",
      task: "Maak met regelmatige tussenpozen kopieën van kleine sterren die van bovenaf verschijnen. Verwijder elke ster wanneer deze de onderkant bereikt.",
      hint: "Verwijder kopieën die niet langer zichtbaar zijn, zodat ze de game. niet vullen",
    },
    {
      title: "8–10 jaar · Een quiz met twee vragen",
      goal: "Berichten en voorwaarden",
      task: "Maak een quiz met twee meerkeuzevragen. Toon een ander antwoord bij een goede of foute keuze en update de score.",
      hint: "Bedenk de vragen en vraag de speler niet om persoonlijke informatie.",
    },
    {
      title: "8–10 jaar · Berichten tussen sprites",
      goal: "Coördineren van evenementen",
      task: "Laat één sprite een bericht sturen wanneer deze het doel bereikt; een andere sprite moet reageren door een zin te tonen.",
      hint: "Gebruik duidelijke berichtnamen en controleer of het verzenden en ontvangen match.",
    },
    {
      title: "8–10 jaar · Een geluid op het juiste moment",
      goal: "Gebeurtenissen en volgorde",
      task: "Voeg één geluid toe aan het begin en één wanneer het spel is voltooid, maar geen geluid tijdens beweging. Controleer of de gebeurtenissen gescheiden zijn.",
      hint: "Gebruik geluiden uit de app-bibliotheek of opnames die zijn goedgekeurd door een volwassene.",
    },
    {
      title: "8–10 jaar · Het niveaudoolhof",
      goal: "Modulair ontwerp",
      task: "Creëer twee niveaus die moeilijker worden. Wanneer de speler de eerste uitgang bereikt, ga naar het tweede niveau.",
      hint: "Breng het personage terug naar zijn startpositie in elk level.",
    },
    {
      title: "8–10 jaar · Insectendetective",
      goal: "Foutopsporing",
      task: "Dupliceer een klein project en voeg een onschadelijke bug toe, zoals een score die tweemaal toeneemt. Zoek en repareer het blok dat dit veroorzaakt.",
      hint: "Kijk wat er gebeurt, doe een gok en test één wijziging tegelijk.",
    },
    {
      title: "8–10 jaar · Project: Vang de objecten",
      goal: "Concepten combineren",
      task: "Bouw een spel met besturing, verzamelobjecten, een score en een eindvoorwaarde. Schrijf de regels en vraag iemand om het te testen.",
      hint: "Maak eerst het eenvoudigste werkende spel; en voeg effecten toe nadat de regels werken.",
    },
    {
      title: "8–10 jaar · Project: versie 2",
      goal: "Testen en verbeteren",
      task: "Vraag een tester om het spel te proberen. Noteer één probleem, los het op en vergelijk de eerste versie met de bijgewerkte.",
      hint: "Vraag om feedback over het spel; verzamelt de persoonlijke gegevens van de tester niet.",
    },
  ],
  "11-13": [
    {
      title: "11–13 jaar · Invoer en uitvoer",
      goal: "Variabelen en conversies",
      task: "Schrijf een Python-programma dat om een getal vraagt en de waarde ervan verdubbelt of verdrievoudigt. Verwerk numerieke invoer en probeer ook een ongeldige invoer.",
      hint: "input() retourneert text:, converteert de waarde en verwerkt ValueError.",
    },
    {
      title: "11–13 jaar · Eenheidsomzetter",
      goal: "Operatoren en functies",
      task: "Maak een functie om kilometers naar meters om te zetten en een andere om minuten naar seconden om te zetten. Voeg drie tests toe met verwachte resultaten.",
      hint: "Geef elke functie een beschrijvende naam en retourneer het resultaat.",
    },
    {
      title: "11–13 jaar · Turtle: -polygonen",
      goal: "Lussen en hoeken",
      task: "Gebruik een schildpad en een for-lus om een driehoek, vierkant en zeshoek te tekenen. Gebruik een functie opnieuw die het aantal zijden aangeeft.",
      hint: "De buitenhoek is 360 gedeeld door het aantal zijden.",
    },
    {
      title: "11–13 jaar · Een opgemaakt boodschappenlijstje",
      goal: "Lijsten en indexering",
      task: "Maak een lijst met vijf verzonnen producten. Voeg één item toe, verwijder er één en druk het eerste en laatste item af.",
      hint: "Controleer de lijstlengte voordat u een index. gebruikt",
    },
    {
      title: "11–13 jaar · Raad het getal",
      goal: "Lussen en voorwaarden",
      task: "Genereer een willekeurig getal van 1 tot 20 en blijf om gissingen vragen totdat de gebruiker het krijgt. Zeg of elke gok te hoog of te laag is.",
      hint: "Beperk het aantal gissingen en gebruik een duidelijk exit-bericht.",
    },
    {
      title: "11–13 jaar · Steen, papier, schaar",
      goal: "Keuzes en logica",
      task: "Laat de gebruiker een zet kiezen, de zet van de computer genereren en beslissen of het een gelijkspel is of wie er wint. Test elke combinatie.",
      hint: "Controleer eerst of er een gelijkspel is en behandel vervolgens de drie winnende voorwaarden.",
    },
    {
      title: "11–13 jaar · Een telfunctie",
      goal: "Functies en aggregatie",
      task: "Schrijf een functie die een lijst met getallen neemt en het minimum, maximum en gemiddelde retourneert. Controleer lege lijsten en decimale waarden.",
      hint: "Deel niet door nul als de lijst leeg is.",
    },
    {
      title: "11–13 jaar · Een scorewoordenboek",
      goal: "Woordenboeken en updates",
      task: "Maak een woordenboek met verzonnen teamnamen en hun scores. Update één score en print het team met de meeste punten.",
      hint: "Gebruik fictieve namen, niet de namen van klasgenoten.",
    },
    {
      title: "11–13 jaar · Zoek naar een artikel",
      goal: "Lineair zoeken",
      task: "Schrijf een functie die naar een waarde in een lijst zoekt en de positie ervan of een niet-gevonden bericht retourneert. Test het eerste item, het laatste item en een ontbrekende waarde.",
      hint: "Bepaal wat de functie moet retourneren voordat u it. schrijft",
    },
    {
      title: "11–13 jaar · Sorteren zonder sorteren()",
      goal: "Sorteeralgoritmen",
      task: "Sorteer een korte lijst met getallen met een eenvoudige sorteermethode naar keuze. Druk de lijst na elke stap af om te zien hoe deze verandert.",
      hint: "Gebruik slechts een paar waarden en noteer de regel. van het algoritme",
    },
    {
      title: "11–13 jaar · Een CSV lezen",
      goal: "Bestanden en gestructureerde rijen",
      task: "Maak handmatig een CSV met verzonnen boekgegevens. Lees de rijen met de csv-module van Python en druk elke titel en paginatelling af. Gebruik geen persoonlijke gegevens.",
      hint: 'Gebruik newline="" en de csv-module in plaats van de tekst handmatig te splitsen.',
    },
    {
      title: "11–13 jaar · Een kleine quiz",
      goal: "Datastructuren en scores",
      task: "Bewaar drie vragen in een woordenboek, toon de keuzes en bereken de eindscore. Voeg een toelichting toe bij het juiste antwoord.",
      hint: "Houd de vraagtekst, keuzes en het verwachte antwoord apart.",
    },
    {
      title: "11–13 jaar · Debuggen met een hypothese",
      goal: "Testen en debuggen",
      task: "Schrijf drie eenvoudige tests voor een functie die een gemiddelde berekent. Voeg opzettelijk een edge-case bug toe en repareer deze vervolgens met behulp van het testbericht.",
      hint: "Reproduceer de fout met het kleinst mogelijke voorbeeld.",
    },
    {
      title: "11–13 jaar · Woordteller",
      goal: "Tekenreeksen en woordenboeken",
      task: "Analyseer een verzonnen zin, normaliseer hoofdlettergebruik en interpunctie, en tel hoe vaak elk woord voorkomt.",
      hint: "Voer geen privétekst in en kopieer de berichten van iemand anders.",
    },
    {
      title: "11–13 jaar · Project: Kies je pad-avontuur",
      goal: "Een programma combineren",
      task: "Maak een tekstverhaal met drie keuzes, een inventaris en minimaal twee eindes. Teken het keuzediagram voordat u codeert.",
      hint: "Gebruik kleine functies voor scènes en controleer of elke keuze een einde kan bereiken.",
    },
    {
      title: "11–13 jaar · Project: Verbeter de code",
      goal: "Refactoring en presentatie",
      task: "Organiseer het avontuur in functies, voeg instructies toe en test elk pad. Presenteer één ontwerpkeuze en één bug die je hebt opgelost.",
      hint: "Bewaar een werkkopie voordat u de code. wijzigt",
    },
  ],
  "14-17": [
    {
      title: "14–17 jaar · Python: -typen en conversies",
      goal: "Typen, invoer en validatie",
      task: "Schrijf een opdrachtregelprogramma dat meeteenheden converteert. Niet-numerieke invoer en invoer buiten bereik valideren; aparte conversielogica en interface in functies.",
      hint: "Conversiefuncties moeten puur zijn en onafhankelijke tests hebben.",
    },
    {
      title: "14–17 jaar · Functies met contracten",
      goal: "Interfaces en tests",
      task: "Implementeer functies om het gemiddelde en de mediaan te berekenen. Definieer het gedrag voor lege invoer, decimalen en ongeldige waarden en voeg vervolgens eenheidstests toe.",
      hint: "Maak randvoorwaarden, retourtypen en mogelijke uitzonderingen expliciet.",
    },
    {
      title: "14–17 jaar · Collecties en complexiteit",
      goal: "Lijsten, tupels en woordenboeken",
      task: "Los hetzelfde telprobleem op met een lijst en een woordenboek. Vergelijk de leesbaarheid en het vereiste werk met steeds grotere synthetische datasets.",
      hint: "Kies een gegevensstructuur op basis van de bewerkingen die het programma het vaakst uitvoert.",
    },
    {
      title: "14–17 jaar · Tekstparser",
      goal: "Tekenreeksen en niet-vertrouwde invoer",
      task: "Bouw een parser voor regels in een door u gedefinieerde indeling. Verwerk onvolledige regels, spaties en onverwachte scheidingstekens zonder het hele programma te stoppen.",
      hint: "Valideer elk veld voordat u het gebruikt en retourneer begrijpelijke fouten.",
    },
    {
      title: "14–17 jaar · Zoeken en sorteren",
      goal: "Algoritmen en complexiteit",
      task: "Implementeer lineair en binair zoeken op gesorteerde gegevens. Controleer lege invoer, ontbrekende waarden en duplicaten; vergelijk het aantal vergelijkingen.",
      hint: "Voor binair zoeken moeten de gegevens eerst worden gesorteerd.",
    },
    {
      title: "14–17 jaar · CSV lezen en schrijven",
      goal: "Robuuste bestands-I/O",
      task: "Lees een synthetisch CSV-bestand, valideer de kopteksten en waarden ervan, bereken een samenvatting en schrijf deze naar een nieuw bestand. . Overschrijf het origineel niet.",
      hint: "Gebruik pathlib en csv; om ontbrekende bestanden en verkeerd opgemaakte rijen. af te handelen",
    },
    {
      title: "14–17 jaar · Ga duidelijk om met fouten",
      goal: "Uitzonderingen en logboekregistratie",
      task: "Behandel een ontbrekend bestand, een ongeldig formaat en ongeldige invoer expliciet. Registreer een nuttig bericht zonder onverwachte uitzonderingen te verbergen.",
      hint: "Gebruik geen breed behalve-blok dat elke fout omzet in succes.",
    },
    {
      title: "14–17 jaar · Modules en pakketten",
      goal: "Organiserende code",
      task: "Splits een klein programma in modules voor logica, I/O en de opdrachtregelinterface. Definieer een ingangspunt en controleer de import uit de projectmap.",
      hint: "Vermijd het uitvoeren van bewerkingen of het lezen van bestanden tijdens import.",
    },
    {
      title: "14–17 jaar · Klassen met verantwoordelijkheden",
      goal: "Essentieel objectgeoriënteerd programmeren",
      task: "Modelleer een denkbeeldige bibliotheek met boeken- en catalogusklassen. Voeg zoeken en lenen toe en test vervolgens beschikbare en reeds geleende boeken.",
      hint: "Gebruik objecten alleen als ze de staat en het gedrag vereenvoudigen; vermijd decoratieve klassen.",
    },
    {
      title: "14–17 jaar · Geautomatiseerde tests",
      goal: "Unittests en edge cases",
      task: "Schrijf pytest-tests voor een gegevensnormaliserende functie. Neem geldige, lege en verkeerd opgemaakte waarden op, elk met een verwachte uitkomst.",
      hint: "Een test moet waarneembaar gedrag controleren, geen interne details.",
    },
    {
      title: "14–17 jaar · Gebruik veilig een openbare API",
      goal: "HTTP en JSON",
      task: "Roep een gedocumenteerd openbaar eindpunt aan, valideer het status- en responsschema en druk alleen niet-persoonlijke velden af. Volg de limieten en voorwaarden van de service.",
      hint: "Zet geen geheime sleutels in code en stuur geen persoonlijke gegevens; vraag een volwassene om toezicht te houden.",
    },
    {
      title: "14–17 jaar · Veerkrachtige verzoeken",
      goal: "Time-outs en mislukte reacties",
      task: "Voeg time-outs, verwerking van HTTP-status en veldvalidatie toe aan een leerclient. Test een leeg antwoord en een onbereikbaar verzoek.",
      hint: "Probeer het niet opnieuw zonder limiet en negeer netwerkfouten.",
    },
    {
      title: "14–17 jaar · Geparametriseerde SQL",
      goal: "Vragen en gegevensveiligheid",
      task: "Maak een lokale SQLite-database met verzonnen gegevens. Schrijf SELECT-query's en filters met behulp van parameters en verifieer vervolgens de resultaten met tests.",
      hint: "Bouw geen query's door waarden die door een user. worden geleverd, samen te voegen",
    },
    {
      title: "14–17 jaar · Een klein opdrachtregelprogramma",
      goal: "Argumenten en bruikbaarheid",
      task: "Bouw een opdrachtregelprogramma dat een CSV-pad en een kolom accepteert om te analyseren. Help tonen, argumenten valideren en geschikte afsluitcodes retourneren.",
      hint: "Gebruik argparse en korte berichten; druk niet de volledige dataset af.",
    },
    {
      title: "14–17 jaar · Project: Lokale gegevensanalysator",
      goal: "Eind-tot-eind ontwerp",
      task: "Bouw een tool die een synthetisch CSV leest, de gegevens valideert, statistieken berekent en resultaten en een grafiek opslaat. Documentinstellingen en beperkingen.",
      hint: "Houd invoer, berekeningen en uitvoer gescheiden en test de transformaties.",
    },
    {
      title: "14–17 jaar · Project: professionele beoordeling",
      goal: "Kwaliteit, documentatie en demo",
      task: "Beoordeel het project: voeg een README, edge-case tests en een reproduceerbaar voorbeeld toe. Presenteer uw technische keuzes en één resterende beperking.",
      hint: "Gebruik alleen fictieve gegevens of openbare gegevens met een geverifieerde licentie.",
    },
  ],
};
