import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_DA: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 år · Pilerobotten",
      goal: "Sekvenser og instruktioner",
      task: "Tegn et 4 × 4 gitter. Vælg et legetøj som din robot og et andet legetøj som målet",
      hint: "Giv én instruktion ad gangen. Hvis robotten går den forkerte vej, skal du blot ændre én pil.",
    },
    {
      title: "5–7 år · Gulvet er lava",
      goal: "Planlægning og fejlretning",
      task: "Se på gitteret med lavafirkanter. Programmer en sikker rute til stjernen, prøv derefter en anden sekvens og ret den uden at røre lava.",
      hint: "Følg venstre kant opad, kryds derefter langs den øverste kant.",
    },
    {
      title: "5–7 år · En historie i tre kommandoer",
      goal: "Rækkefølge af handlinger",
      task: "Vælg en karakter og fortæl, hvad der sker i begyndelsen, i midten og til sidst. Vis de tre handlinger med tegninger eller ScratchJr-blokke.",
      hint: "Flyt én handling og tjek, hvordan historien ændrer sig.",
    },
    {
      title: "5–7 år · Karakteren bevæger sig",
      goal: "Start begivenheder og bevægelse",
      task: "I ScratchJr skal du vælge en baggrund og en karakter. Tilføj en startblok og bevægelsesblokke for at bringe karakteren tæt på et objekt.",
      hint: "Start med et par trin og tjek, hvor karakteren ender.",
    },
    {
      title: "5–7 år · Gentag dansen",
      goal: "Gentagelse",
      task: "Opret en dans med to forskellige bevægelser. Brug Gentag-blokken til at køre sekvensen tre gange, og sammenlign den derefter med versionen uden en loop.",
      hint: "Indsæt kun de træk, du vil gentage, i Repeat.",
    },
    {
      title: "5–7 år · Skildpaddeløbet",
      goal: "Sammenligning af parametre",
      task: "Vælg to karakterer og opret et kort løb. Skift, hvor langt hver enkelt rejser, og se, hvem der ankommer først.",
      hint: "Skift et tal ad gangen, så du kan se dets effekt.",
    },
    {
      title: "5–7 år · Stor, lille, usynlig",
      goal: "Udseende og rækkefølge",
      task: "Skift en karakters størrelse: lille, så stor, så lille igen. Tilføj en pause mellem handlingerne.",
      hint: "Kontroller, at sekvensen starter fra begyndelsen hver gang.",
    },
    {
      title: "5–7 år · Lydstjerner",
      goal: "Tryk på begivenheder",
      task: "Tilføj tre stjerner til scenen. Programmer hver enkelt til at reagere på en berøring med en anden lyd eller bevægelse.",
      hint: "Test hver stjerne for sig, før du tester dem alle sammen.",
    },
    {
      title: "5–7 år · Et møde i rummet",
      goal: "Begivenheder og interaktion",
      task: "Flyt en raket mod en planet. Når de to karakterer mødes, få planeten til at dreje eller vis en besked.",
      hint: "Få mødet til at fungere først, og tilføj derefter effekten.",
    },
    {
      title: "5–7 år · Farvemeddelelsen",
      goal: "Kommunikation mellem karakterer",
      task: "Få et tegn til at sende en farvet besked og programmer et andet tegn til at reagere, når det modtager beskeden.",
      hint: "Sende- og modtageblokkene skal bruge den samme farve.",
    },
    {
      title: "5–7 år · En dør, to scener",
      goal: "Historiesekvens",
      task: "Opret to sider. På den første når karakteren en dør. På den anden går karakteren ind i et nyt rum og siger hej.",
      hint: "Beslut, hvad der skal ske, før historien flyttes til anden side.",
    },
    {
      title: "5–7 år · Karakterens stemme",
      goal: "Lyd og historiefortælling",
      task: "Optag en kort linje for en karakter og tilføj den på det rigtige tidspunkt i historien. Bed en voksen om at hjælpe med mikrofontilladelser.",
      hint: "Optag en simpel linje; sig ikke et fulde navn eller personlige oplysninger.",
    },
    {
      title: "5–7 år · Fisk på vej",
      goal: "Kontinuerlige sløjfer",
      task: "Opret et akvarium med to fisk, der bevæger sig ved at gentage en sekvens. Tilføj en enkel måde at stoppe eller genstarte scenen.",
      hint: "Brug kun en endeløs løkke til en handling, der skulle fortsætte.",
    },
    {
      title: "5–7 år · Den venlige labyrint",
      goal: "Præcision og debugging",
      task: "Tegn en labyrint med et par stier. Programmer karakteren til at nå udgangen, test ruten og ret trin, der får den til at ramme en mur.",
      hint: "Hvis det sætter sig fast, skal du vende tilbage til det sidste rigtige sted og ændre den næste kommando.",
    },
    {
      title: "5–7 år · Fang stjernen",
      goal: "Design af en spilleregel",
      task: "Lav et simpelt spil: karakteren bevæger sig mod en stjerne og fejrer, når den rører den. Test reglen mere end én gang.",
      hint: "Byg en regel ad gangen: -bevægelse, så mød stjernen og derefter fejringen.",
    },
    {
      title: "5–7 år · Project: Mit spil",
      goal: "Design og test",
      task: "Tegn en spilskærm med en helt, et mål og to objekter. Byg scenen, prøv at spille, og forklar en voksen, hvordan man vinder.",
      hint: "Små børn bør lave denne aktivitet sammen med en voksen.",
    },
  ],
  "8-10": [
    {
      title: "8–10 år · Udforsk koordinaterne",
      goal: "X- og Y-koordinater",
      task: "I Scratch skal du oprette en sprite og placere den i midten og derefter i hvert af de fire hjørner ved hjælp af koordinater. Mærk hver position.",
      hint: "Skift en koordinat ad gangen og læg mærke til, hvilken vej spriten bevæger sig.",
    },
    {
      title: "8–10 år · En glat animation",
      goal: "Sløjfer og kostumer",
      task: "Skift mellem to sprite-kostumer inde i en loop, og tilføj en kort ventetid. Juster timingen, indtil bevægelsen ser naturlig ud.",
      hint: "Uden ventetid kan loopet køre for hurtigt til at se.",
    },
    {
      title: "8–10 år · Tastaturkontrol",
      goal: "Arrangementer og input",
      task: "Opret en karakter styret af piletasterne. Tilføj grænser, så den ikke kan forlade skærmen.",
      hint: "Test først én retning, og brug derefter den samme idé til de andre.",
    },
    {
      title: "8–10 år · Den usynlige mur",
      goal: "Forhold",
      task: "Tegn en farverig labyrint. Hvis karakteren rører en væg, skal du sende den tilbage til det forrige sted eller til startpunktet.",
      hint: "Test kollisionstjekket, før du afslutter hele labyrinten.",
    },
    {
      title: "8–10 år · En effektknap",
      goal: "Begivenheder og optræden",
      task: "Tilføj en knap, der ændrer en sprites farve og størrelse, når der klikkes på. Tilføj endnu et klik, der gendanner det originale udseende.",
      hint: "Nulstil effekterne, når projektet starter.",
    },
    {
      title: "8–10 år · Karakteren stiller et spørgsmål",
      goal: "Input og svar",
      task: "Få karakteren til at spørge, hvilket dyr nogen bedst kan lide, og brug svaret til at lave en sætning. Brug opdigtede svar til at teste.",
      hint: "Indsaml ikke rigtige navne, kontaktoplysninger eller personlige oplysninger.",
    },
    {
      title: "8–10 år · Point til æblet",
      goal: "Variabler",
      task: "Opret en variabel kaldet Score, der starter ved nul og stiger, når spilleren rører ved et æble. Tilføj en slutskærm, når scoren når fem.",
      hint: "Nulstil scoren, når spillet genstarter.",
    },
    {
      title: "8–10 år · Spillets timer",
      goal: "Tid og forhold",
      task: "Tilføj en 30-sekunders nedtælling. Når tiden løber ud, stop bevægelsen og vis scoren.",
      hint: "Start timeren fra begyndelsen, ikke kun når den afsluttende meddelelse vises.",
    },
    {
      title: "8–10 år · Faldende kloner",
      goal: "Gentagelser og objekter",
      task: "Få kopier af små stjerner til at dukke op fra toppen med jævne mellemrum. Slet hver stjerne, når den når bunden.",
      hint: "Fjern kopier, der ikke længere er synlige, så de ikke fylder spillet.",
    },
    {
      title: "8–10 år · En quiz med to spørgsmål",
      goal: "Beskeder og betingelser",
      task: "Opret en quiz med to multiple-choice spørgsmål. Vis et andet svar for et rigtigt eller forkert valg, og opdater scoren.",
      hint: "Stil spørgsmålene og spørg ikke spilleren om personlige oplysninger.",
    },
    {
      title: "8–10 år · Beskeder mellem sprites",
      goal: "Koordinering af arrangementer",
      task: "Få en sprite til at sende en besked, når den når målet;, en anden sprite skal reagere ved at vise en sætning.",
      hint: "Brug klare meddelelsesnavne og kontroller, at afsendelse og modtagelse matcher.",
    },
    {
      title: "8–10 år · En lyd på det rigtige tidspunkt",
      goal: "Begivenheder og rækkefølge",
      task: "Tilføj en lyd i starten og en, når spillet er færdig, men ingen lyd under bevægelse. Tjek at begivenhederne er adskilte.",
      hint: "Brug lyde fra app-biblioteket eller optagelser godkendt af en voksen.",
    },
    {
      title: "8–10 år · Niveaulabyrinten",
      goal: "Modulært design",
      task: "Opret to niveauer, der bliver sværere. Når spilleren når den første udgang, skal du flytte til det andet niveau.",
      hint: "Returner karakteren til dens startposition i hvert niveau.",
    },
    {
      title: "8–10 år · Fejldetektiv",
      goal: "Fejlretning",
      task: "Dupliker et lille projekt, og tilføj en harmløs fejl, såsom en score, der stiger to gange. Find og ret den blok, der forårsager den.",
      hint: "Se, hvad der sker, lav et gæt, og test én ændring ad gangen.",
    },
    {
      title: "8–10 år · Project: Fang objekterne",
      goal: "At kombinere koncepter",
      task: "Byg et spil med kontroller, samleobjekter, et partitur og en slutbetingelse. Skriv reglerne og bed nogen om at teste det.",
      hint: "Gør det enkleste arbejdsspil først; tilføj effekter efter reglerne work.",
    },
    {
      title: "8–10 år · Project: version 2",
      goal: "Test og forbedring",
      task: "Bed en tester om at prøve spillet. Bemærk et problem, ret det, og sammenlign den første version med den opdaterede one.",
      hint: "Bed om feedback om spillet; . Indsaml ikke testerens personlige oplysninger.",
    },
  ],
  "11-13": [
    {
      title: "11–13 år · Input og Output",
      goal: "Variabler og konverteringer",
      task: "Skriv et Python-program, der beder om et tal og udskriver dobbelt og tredobbelt dets værdi. Håndter numerisk input og prøv også et ugyldigt input.",
      hint: "input() returnerer text: konverter værdien og håndtag ValueError.",
    },
    {
      title: "11–13 år · Enhedskonverter",
      goal: "Operatører og funktioner",
      task: "Opret en funktion til at konvertere kilometer til meter og en anden til at konvertere minutter til sekunder. Tilføj tre tests med forventede resultater.",
      hint: "Giv hver funktion et beskrivende navn og returner dens resultat.",
    },
    {
      title: "11–13 år · Turtle: Polygoner",
      goal: "Sløjfer og vinkler",
      task: "Brug skildpadde og en for-løkke til at tegne en trekant, firkant og sekskant. Genbrug en funktion, der tager antallet af sider.",
      hint: "Den udvendige vinkel er 360 divideret med antallet af sider.",
    },
    {
      title: "11–13 år · En sammensat indkøbsliste",
      goal: "Lister og indeksering",
      task: "Opret en liste med fem sammensatte produkter. Tilføj en vare, fjern en og udskriv den første og sidste vare.",
      hint: "Tjek listens længde, før du bruger en index.",
    },
    {
      title: "11–13 år · Gæt tallet",
      goal: "Sløjfer og forhold",
      task: "Generer et tilfældigt tal fra 1 til 20, og fortsæt med at bede om gæt, indtil brugeren får det. Sig, om hvert gæt er for højt eller for lavt.",
      hint: "Begræns antallet af gæt og brug en tydelig afslutningsmeddelelse.",
    },
    {
      title: "11–13 år · Sten, papir, saks",
      goal: "Valg og logik",
      task: "Lad brugeren vælge et træk, generer computerens træk og afgør, om det er uafgjort, eller hvem der vinder. Test hver kombination.",
      hint: "Tjek først, om der er uafgjort, og håndter derefter de tre vinderbetingelser.",
    },
    {
      title: "11–13 år · En tællefunktion",
      goal: "Funktioner og aggregering",
      task: "Skriv en funktion, der tager en liste med tal og returnerer minimum, maksimum og gennemsnit. Tjek tomme lister og decimalværdier.",
      hint: "Divider ikke med nul, når listen er tom.",
    },
    {
      title: "11–13 år · En partiturordbog",
      goal: "Ordbøger og opdateringer",
      task: "Opret en ordbog over sammensatte holdnavne og deres score. Opdater en score og udskriv holdet med flest point.",
      hint: "Brug fiktive navne, ikke klassekammeraters navne.",
    },
    {
      title: "11–13 år · Søg efter en vare",
      goal: "Lineær søgning",
      task: "Skriv en funktion, der søger efter en værdi i en liste og returnerer dens position eller en meddelelse, der ikke er fundet. Test det første element, det sidste element og en manglende værdi.",
      hint: "Bestem, hvad funktionen skal returnere, før du skriver it.",
    },
    {
      title: "11–13 år · Sorter uden sortering()",
      goal: "Sorteringsalgoritmer",
      task: "Sorter en kort liste med tal ved hjælp af en simpel sorteringsmetode efter eget valg. Udskriv listen efter hvert trin for at se, hvordan den ændrer sig.",
      hint: "Brug kun nogle få værdier og skriv algoritmens regel. ned",
    },
    {
      title: "11–13 år · Læs en CSV",
      goal: "Filer og strukturerede rækker",
      task: "Opret en CSV i hånden med opdigtede bogdata. Læs dens rækker med Pythons csv-modul og udskriv hver titel og sideantal. Brug ikke personlige data.",
      hint: 'Brug newline="" og csv-modulet i stedet for at opdele teksten med hånd.',
    },
    {
      title: "11–13 år · En lille quiz",
      goal: "Datastrukturer og scoring",
      task: "Gem tre spørgsmål i en liste med ordbøger, vis valgmulighederne og beregn den endelige score. Tilføj en forklaring på det rigtige svar.",
      hint: "Hold spørgsmålsteksten, valgmuligheder og forventet svar adskilt.",
    },
    {
      title: "11–13 år · Debug med en hypotese",
      goal: "Test og fejlretning",
      task: "Skriv tre simple test for en funktion, der beregner en gennemsnitlig. Tilføj med vilje en edge-case-fejl, og ret den derefter ved hjælp af testmeddelelsen.",
      hint: "Genskab fejlen med det mindst mulige eksempel.",
    },
    {
      title: "11–13 år · Ordtæller",
      goal: "Stryge og ordbøger",
      task: "Analyser en opdigtet sætning, normaliser store bogstaver og tegnsætning, og tæl hvor ofte hvert ord optræder.",
      hint: "Indtast ikke privat tekst eller kopier en andens beskeder.",
    },
    {
      title: "11–13 år · Project: Vælg-din-vej-eventyr",
      goal: "At kombinere et program",
      task: "Opret en teksthistorie med tre valgmuligheder, en opgørelse og mindst to endelser. Tegn valgdiagrammet, før du koder.",
      hint: "Brug små funktioner til scener og kontroller, at hvert valg kan nå en ende.",
    },
    {
      title: "11–13 år · Project: Forbedre koden",
      goal: "Refaktorering og præsentation",
      task: "Organiser eventyret i funktioner, tilføj instruktioner og test hver sti. Presenter et designvalg og en fejl, du har rettet.",
      hint: "Gem en arbejdskopi, før du ændrer koden.",
    },
  ],
  "14-17": [
    {
      title: "14–17 år · Python: typer og konverteringer",
      goal: "Typer, input og validering",
      task: "Skriv et kommandolinjeværktøj, der konverterer måleenheder. Valider ikke-numerisk og uden for rækkevidde input; separat konverteringslogik og grænseflade til funktioner.",
      hint: "Konverteringsfunktioner skal være rene og have uafhængige tests.",
    },
    {
      title: "14–17 år · Funktioner med kontrakter",
      goal: "Interfaces og tests",
      task: "Implementer funktioner til at beregne middelværdi og median. Definer adfærd for tomme input, decimaler og ugyldige værdier, og tilføj derefter enhedstests.",
      hint: "Gør forudsætninger, returtyper og mulige undtagelser eksplicit.",
    },
    {
      title: "14–17 år · Samlinger og kompleksitet",
      goal: "Lister, tupler og ordbøger",
      task: "Løs det samme tælleproblem med en liste og en ordbog. Sammenlign læsbarhed og krævet arbejde ved at bruge stadigt større syntetiske datasæt.",
      hint: "Vælg en datastruktur baseret på de operationer programmet udfører oftest.",
    },
    {
      title: "14–17 år · Tekstfortolker",
      goal: "Strenge og upålidelige input",
      task: "Byg en parser for linjer i et format, du definerer. Håndter ufuldstændige linjer, mellemrum og uventede separatorer uden at stoppe hele programmet.",
      hint: "Valider hvert felt, før du bruger det, og returner forståelige fejl.",
    },
    {
      title: "14–17 år · Søg og sorter",
      goal: "Algoritmer og kompleksitet",
      task: "Implementer lineær og binær søgning på sorterede data. Tjek tomme input, manglende værdier og dubletter; sammenligne antallet af sammenligninger.",
      hint: "Binær søgning kræver, at dataene sorteres først.",
    },
    {
      title: "14–17 år · Læs og skriv CSV",
      goal: "Robust fil I/O",
      task: "Læs en syntetisk CSV, valider dens overskrifter og værdier, beregn en oversigt, og skriv den til en ny fil. Overskriv ikke den originale.",
      hint: "Brug pathlib og csv; håndtere manglende filer og misdannede rækker.",
    },
    {
      title: "14–17 år · Håndter fejl tydeligt",
      goal: "Undtagelser og logning",
      task: "Håndter en manglende fil, et ugyldigt format og ugyldigt input udtrykkeligt. Log en nyttig besked uden at skjule uventede undtagelser.",
      hint: "Brug ikke en bred undtagen blok, der gør enhver fejl til succes.",
    },
    {
      title: "14–17 år · Moduler og pakker",
      goal: "Organiseringskode",
      task: "Opdel et lille program i moduler til logik, I/O og kommandolinjegrænsefladen. Definer et indgangspunkt og kontroller import fra projektmappen.",
      hint: "Undgå at køre operationer eller læse filer under import.",
    },
    {
      title: "14–17 år · Klasser med ansvar",
      goal: "Væsentlig objektorienteret programmering",
      task: "Modeller et imaginært bibliotek med bog- og katalogklasser. Tilføj søgning og lån, test derefter tilgængelige og allerede lånte bøger.",
      hint: "Brug kun objekter, når de forenkler tilstand og adfærd; undgå dekorative klasser.",
    },
    {
      title: "14–17 år · Automatiserede tests",
      goal: "Enhedstest og kantsager",
      task: "Skriv pytest-tests for en datanormaliserende funktion. Inkluder gyldige, tomme og misdannede værdier, hver med et forventet resultat.",
      hint: "En test skal kontrollere observerbar adfærd, ikke interne detaljer.",
    },
    {
      title: "14–17 år · Brug en offentlig API sikkert",
      goal: "HTTP og JSON",
      task: "Ring til et dokumenteret offentligt slutpunkt, valider status- og svarskemaet, og udskriv kun ikke-personlige felter. Følg tjenestens grænser og vilkår.",
      hint: "Indsæt ikke hemmelige nøgler i kode eller send personlige data; bed en voksen om at overvåge.",
    },
    {
      title: "14–17 år · Resiliente anmodninger",
      goal: "Timeouts og mislykkede svar",
      task: "Tilføj timeouts, HTTP-statushåndtering og feltvalidering til en læringsklient. Test et tomt svar og en uopnåelig anmodning.",
      hint: "Prøv ikke igen uden en grænse eller ignorer netværksfejl.",
    },
    {
      title: "14–17 år · Parametriseret SQL",
      goal: "Forespørgsler og datasikkerhed",
      task: "Opret en lokal SQLite-database med opbyggede data. Skriv SELECT-forespørgsler og filtre ved hjælp af parametre, og bekræft derefter resultaterne med tests.",
      hint: "Bygg ikke forespørgsler ved at sammenkæde værdier leveret af en bruger.",
    },
    {
      title: "14–17 år · Et lille kommandolinjeværktøj",
      goal: "Argumenter og brugervenlighed",
      task: "Byg et kommandolinjeværktøj, der accepterer en CSV-sti og en kolonne til at analysere. Vis hjælp, valider argumenter og returner passende exit-koder.",
      hint: "Brug argparse og korte beskeder; udskriv ikke hele datasættet.",
    },
    {
      title: "14–17 år · Project: Local Data Analyzer",
      goal: "End-to-end design",
      task: "Byg et værktøj, der læser en syntetisk CSV, validerer dataene, beregner statistik og gemmer resultater og et diagram. Dokumentopsætning og begrænsninger.",
      hint: "Hold input, beregninger og output adskilt, og test transformationerne.",
    },
    {
      title: "14–17 år · Project: Professional Review",
      goal: "Kvalitet, dokumentation og demo",
      task: "Gennemgå projektet: tilføj en README, edge-case-tests og et reproducerbart eksempel. Præsentér dine tekniske valg og en begrænsning, der forbliver.",
      hint: "Brug kun fiktive data eller offentlige data med en verificeret licens.",
    },
  ],
};
