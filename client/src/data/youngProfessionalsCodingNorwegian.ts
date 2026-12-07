import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_NO: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 år · Pilroboten",
      goal: "Sekvenser og instruksjoner",
      task: "Tegn et 4 × 4 rutenett. Velg en leke som roboten din og en annen leke som målet. Gå fremover, sving til høyre og sving til venstre pilene, bygg og test en rute.",
      hint: "Gi én instruksjon om gangen. Hvis roboten går feil vei, endre bare én pil.",
    },
    {
      title: "5–7 år · Gulvet er lava",
      goal: "Planlegging og feilsøking",
      task: "Se på rutenettet med lavafirkanter. Programmer en sikker rute til stjernen, prøv deretter en annen sekvens og fiks den uten å berøre lava.",
      hint: "Følg venstre kant oppover, og kryss deretter langs toppkanten.",
    },
    {
      title: "5–7 år · En historie i tre kommandoer",
      goal: "Rekkefølge av handlinger",
      task: "Velg en karakter og fortell hva som skjer i begynnelsen, i midten og på slutten. Vis de tre handlingene med tegninger eller ScratchJr-blokker.",
      hint: "Flytt én handling og sjekk hvordan historien endres.",
    },
    {
      title: "5–7 år · Karakteren beveger seg",
      goal: "Start hendelser og bevegelse",
      task: "I ScratchJr, velg en bakgrunn og en karakter. Legg til en startblokk og bevegelsesblokker for å bringe karakteren nær et objekt.",
      hint: "Start med noen få trinn og sjekk hvor karakteren ender.",
    },
    {
      title: "5–7 år · Gjenta dansen",
      goal: "Gjentakelse",
      task: "Lag en dans med to forskjellige trekk. Bruk Repeat-blokken til å kjøre sekvensen tre ganger, og sammenlign den med versjonen uten en loop.",
      hint: "Sett bare trekkene du vil gjenta i Repeat.",
    },
    {
      title: "5–7 år · Skilpaddeløpet",
      goal: "Sammenligning av parametere",
      task: "Velg to karakterer og sett opp et kort løp. Endre hvor langt hver enkelt reiser og se hvem som kommer først.",
      hint: "Endre ett tall om gangen slik at du kan se effekten.",
    },
    {
      title: "5–7 år · Stor, liten, usynlig",
      goal: "Utseende og rekkefølge",
      task: "Endre størrelsen til en karakter: liten, så stor, så liten igjen. Legg til en pause mellom handlingene.",
      hint: "Sjekk at sekvensen starter fra begynnelsen hver gang.",
    },
    {
      title: "5–7 år · Lydstjerner",
      goal: "Trykk på hendelser",
      task: "Legg til tre stjerner til scenen. Programmer hver enkelt til å reagere på en berøring med en annen lyd eller bevegelse.",
      hint: "Test hver stjerne for seg før du tester dem alle sammen.",
    },
    {
      title: "5–7 år · Et møte i verdensrommet",
      goal: "Hendelser og samhandling",
      task: "Flytt en rakett mot en planet. Når de to karakterene møtes, få planeten til å snurre eller vis en melding.",
      hint: "Få møtet til å fungere først, og legg deretter til effekten.",
    },
    {
      title: "5–7 år · Fargemeldingen",
      goal: "Kommunikasjon mellom karakterer",
      task: "Få ett tegn til å sende en farget melding og programmer et annet tegn til å reagere når det mottar meldingen.",
      hint: "Sende- og mottaksblokkene må bruke samme farge.",
    },
    {
      title: "5–7 år · En dør, to scener",
      goal: "Historiesekvens",
      task: "Lag to sider. På den første når karakteren en dør. På den andre går karakteren inn i et nytt rom og sier hei.",
      hint: "Bestem hva som må skje før historien flyttes til den andre siden.",
    },
    {
      title: "5–7 år · Karakterens stemme",
      goal: "Lyd og historiefortelling",
      task: "Ta opp en kort linje for en karakter og legg den til i rett øyeblikk i historien. Be en voksen om å hjelpe med mikrofontillatelser.",
      hint: "Ta opp en enkel linje; ikke si et fullt navn eller personlig informasjon.",
    },
    {
      title: "5–7 år · Fisk på farten",
      goal: "Kontinuerlige løkker",
      task: "Lag et akvarium med to fisker som beveger seg ved å gjenta en sekvens. Legg til en enkel måte å stoppe eller starte scenen på nytt.",
      hint: "Bruk en endeløs loop kun for en handling som skal fortsette.",
    },
    {
      title: "5–7 år · Den vennlige labyrinten",
      goal: "Presisjon og feilsøking",
      task: "Tegn en labyrint med noen få stier. Programmer karakteren til å nå utgangen, test ruten og fiks trinnene som får den til å treffe en vegg.",
      hint: "Hvis den setter seg fast, gå tilbake til det siste riktige stedet og endre neste kommando.",
    },
    {
      title: "5–7 år · Fang stjernen",
      goal: "Utforme en spilleregel",
      task: "Lag et enkelt spill: karakteren beveger seg mot en stjerne og feirer når den berører den. Test regelen mer enn én gang.",
      hint: "Bygg én regel om gangen: -bevegelse, deretter møte stjernen, deretter feiringen.",
    },
    {
      title: "5–7 år · Project: Mitt spill",
      goal: "Design og testing",
      task: "Tegn en spillskjerm med en helt, et mål og to objekter. Bygg scenen, prøv å spille og forklar for en voksen hvordan man vinner.",
      hint: "Små barn bør gjøre denne aktiviteten sammen med en voksen.",
    },
  ],
  "8-10": [
    {
      title: "8–10 år · Utforsk koordinatene",
      goal: "X- og Y-koordinater",
      task: "I Scratch, lag en sprite og plasser den i midten og deretter i hvert av de fire hjørnene ved hjelp av koordinater. Merk hver posisjon.",
      hint: "Endre en koordinat om gangen og legg merke til hvilken vei spriten beveger seg.",
    },
    {
      title: "8–10 år · En jevn animasjon",
      goal: "Løkker og kostymer",
      task: "Bytt mellom to sprite-kostymer inne i en løkke og legg til en kort ventetid. Juster timingen til bevegelsen ser naturlig ut.",
      hint: "Uten å vente kan loopen kjøre for fort til å se.",
    },
    {
      title: "8–10 år · Tastaturkontroller",
      goal: "Arrangementer og innspill",
      task: "Lag en karakter kontrollert av piltastene. Legg til grenser slik at den ikke kan forlate skjermen.",
      hint: "Test én retning først, og bruk deretter den samme ideen for de andre.",
    },
    {
      title: "8–10 år · Den usynlige veggen",
      goal: "Forhold",
      task: "Tegn en fargerik labyrint. Hvis karakteren berører en vegg, send den tilbake til forrige sted eller til startpunktet.",
      hint: "Test kollisjonssjekken før du fullfører hele maze.",
    },
    {
      title: "8–10 år · En effektknapp",
      goal: "Begivenheter og opptreden",
      task: "Legg til en knapp som endrer en sprites farge og størrelse når du klikker. Legg til et nytt klikk som gjenoppretter det opprinnelige utseendet.",
      hint: "Tilbakestill effektene når prosjektet starter.",
    },
    {
      title: "8–10 år · Karakteren stiller et spørsmål",
      goal: "Innspill og svar",
      task: "La karakteren spørre hvilket dyr noen liker best og bruk svaret til å lage en setning. Bruk oppdiktede svar for å teste.",
      hint: "Ikke samle inn ekte navn, kontaktdetaljer eller personlig informasjon.",
    },
    {
      title: "8–10 år · Poeng for Apple",
      goal: "Variabler",
      task: "Lag en variabel kalt Score som starter på null og øker når spilleren berører et eple. Legg til en sluttskjerm når poengsummen når fem.",
      hint: "Tilbakestill poengsummen når spillet starter på nytt.",
    },
    {
      title: "8–10 år · Spilltimeren",
      goal: "Tid og forhold",
      task: "Legg til en 30-sekunders nedtelling. Når tiden renner ut, stopp bevegelsen og vis poengsummen.",
      hint: "Start timeren på begynnelsen, ikke bare når sluttmeldingen vises.",
    },
    {
      title: "8–10 år · Fallende kloner",
      goal: "Repetisjon og gjenstander",
      task: "Få kopier av små stjerner til å vises fra toppen med jevne mellomrom. Slett hver stjerne når den når bunnen.",
      hint: "Fjern kopier som ikke lenger er synlige slik at de ikke fyller opp spillet.",
    },
    {
      title: "8–10 år · En quiz med to spørsmål",
      goal: "Meldinger og betingelser",
      task: "Lag en quiz med to flervalgsspørsmål. Vis et annet svar for et riktig eller galt valg og oppdater poengsummen.",
      hint: "Lag spørsmålene og ikke spør spilleren om personlig informasjon.",
    },
    {
      title: "8–10 år · Meldinger mellom sprites",
      goal: "Koordinering av arrangementer",
      task: "Få en sprite til å sende en melding når den når målet; en annen sprite skal reagere ved å vise en setning.",
      hint: "Bruk tydelige meldingsnavn og kontroller at sending og mottak matcher.",
    },
    {
      title: "8–10 år · En lyd til rett tid",
      goal: "Hendelser og rekkefølge",
      task: "Legg til én lyd ved starten og én når spillet er ferdig, men ingen lyd under bevegelse. Sjekk at hendelsene er separate.",
      hint: "Bruk lyder fra appbiblioteket eller opptak godkjent av en voksen.",
    },
    {
      title: "8–10 år · Nivålabyrinten",
      goal: "Modulær design",
      task: "Lag to nivåer som blir vanskeligere. Når spilleren når den første utgangen, gå til det andre nivået.",
      hint: "Returner karakteren til startposisjonen i hvert nivå.",
    },
    {
      title: "8–10 år · Bugdetektiv",
      goal: "Feilsøking",
      task: "Dupliser et lite prosjekt og legg til en ufarlig feil, for eksempel en poengsum som øker to ganger. Finn og fiks blokkeringen som forårsaker den.",
      hint: "Se hva som skjer, gjett og test én endring om gangen.",
    },
    {
      title: "8–10 år · Project: Fang objektene",
      goal: "Kombinere konsepter",
      task: "Bygg et spill med kontroller, samleobjekter, en poengsum og en sluttbetingelse. Skriv reglene og be noen om å teste den.",
      hint: "Gjør det enkleste arbeidsspillet først; legg til effekter etter at reglene fungerer.",
    },
    {
      title: "8–10 år · Project: versjon 2",
      goal: "Testing og forbedring",
      task: "Be en tester om å prøve spillet. Merk ett problem, fiks det og sammenlign den første versjonen med den oppdaterte one.",
      hint: "Be om tilbakemelding om spillet; ikke samle inn testerens personlige opplysninger.",
    },
  ],
  "11-13": [
    {
      title: "11–13 år · Inngang og utgang",
      goal: "Variabler og konverteringer",
      task: "Skriv et Python-program som ber om et tall og skriver ut dobbelt og tredobbelt verdien. Håndter numerisk inndata og prøv en ugyldig inndata også.",
      hint: "input() returnerer text: konverter verdien og håndtere ValueError.",
    },
    {
      title: "11–13 år · Enhetsomformer",
      goal: "Operatører og funksjoner",
      task: "Lag en funksjon for å konvertere kilometer til meter og en annen for å konvertere minutter til sekunder. Legg til tre tester med forventede resultater.",
      hint: "Gi hver funksjon et beskrivende navn og returner resultatet.",
    },
    {
      title: "11–13 år · Turtle: Polygoner",
      goal: "Løkker og vinkler",
      task: "Bruk skilpadde og en for-løkke for å tegne en trekant, firkant og sekskant. Gjenbruk en funksjon som tar antall sider.",
      hint: "Den ytre vinkelen er 360 delt på antall sider.",
    },
    {
      title: "11–13 år · En oppdiktet handleliste",
      goal: "Lister og indeksering",
      task: "Lag en liste over fem sammensatte produkter. Legg til ett element, fjern ett, og skriv ut det første og siste elementet.",
      hint: "Sjekk listelengden før du bruker en index.",
    },
    {
      title: "11–13 år · Gjett tallet",
      goal: "Løkker og forhold",
      task: "Generer et tilfeldig tall fra 1 til 20 og fortsett å be om gjetninger til brukeren får det. Si om hver gjetning er for høy eller for lav.",
      hint: "Begrens antall gjetninger og bruk en tydelig avslutningsmelding.",
    },
    {
      title: "11–13 år · Stein, papir, saks",
      goal: "Valg og logikk",
      task: "La brukeren velge et trekk, generer datamaskinens trekk og avgjør om det er uavgjort eller hvem som vinner. Test hver kombinasjon.",
      hint: "Se etter uavgjort først, og håndter deretter de tre vinnerbetingelsene.",
    },
    {
      title: "11–13 år · En tellefunksjon",
      goal: "Funksjoner og aggregering",
      task: "Skriv en funksjon som tar en liste med tall og returnerer minimum, maksimum og gjennomsnitt. Sjekk tomme lister og desimalverdier.",
      hint: "Ikke del med null når listen er tom.",
    },
    {
      title: "11–13 år · En poengordbok",
      goal: "Ordbøker og oppdateringer",
      task: "Lag en ordbok over lagnavn og deres poengsum. Oppdater én poengsum og skriv ut laget med flest poeng.",
      hint: "Bruk fiktive navn, ikke klassekameratenes navn.",
    },
    {
      title: "11–13 år · Søk etter en vare",
      goal: "Lineært søk",
      task: "Skriv en funksjon som søker etter en verdi i en liste og returnerer dens posisjon eller en melding som ikke ble funnet. Test det første elementet, siste elementet og en manglende verdi.",
      hint: "Bestem hva funksjonen skal returnere før du skriver it.",
    },
    {
      title: "11–13 år · Sorter uten sortering()",
      goal: "Sorteringsalgoritmer",
      task: "Sorter en kort liste med tall ved å bruke en enkel sorteringsmetode etter eget valg. Skriv ut listen etter hvert trinn for å se hvordan den endrer seg.",
      hint: "Bruk bare noen få verdier og skriv ned algoritmens regel.",
    },
    {
      title: "11–13 år · Les en CSV",
      goal: "Filer og strukturerte rader",
      task: "Lag en CSV for hånd med oppdiktede bokdata. Les radene med Pythons csv-modul og skriv ut hver tittel og sideantall. Ikke bruk personlige data.",
      hint: 'Bruk newline="" og csv-modulen i stedet for å dele teksten med hånd.',
    },
    {
      title: "11–13 år · En liten quiz",
      goal: "Datastrukturer og scoring",
      task: "Lagre tre spørsmål i en liste med ordbøker, vis valgene og beregn sluttresultatet. Legg til en forklaring for det riktige svaret.",
      hint: "Hold spørsmålsteksten, valgene og forventet svar atskilt.",
    },
    {
      title: "11–13 år · Feilsøk med en hypotese",
      goal: "Testing og feilsøking",
      task: "Skriv tre enkle tester for en funksjon som beregner en gjennomsnittlig. Legg til en edge-case bug med vilje, og fiks den deretter ved å bruke testmeldingen.",
      hint: "Gjengi feilen med det minste mulige eksemplet.",
    },
    {
      title: "11–13 år · Ordteller",
      goal: "Strenger og ordbøker",
      task: "Analyser en oppdiktet setning, normaliser store bokstaver og tegnsetting, og tell hvor ofte hvert ord vises.",
      hint: "Ikke skriv inn privat tekst eller kopier noen andres meldinger.",
    },
    {
      title: "11–13 år · Project: Velg-din-vei-eventyr",
      goal: "Kombinere et program",
      task: "Lag en teksthistorie med tre valg, en inventar og minst to endinger. Tegn valgdiagrammet før du koder.",
      hint: "Bruk små funksjoner for scener og sjekk at hvert valg kan nå en slutt.",
    },
    {
      title: "11–13 år · Project: Forbedre koden",
      goal: "Refaktorering og presentasjon",
      task: "Organiser eventyret i funksjoner, legg til instruksjoner og test hver sti. Presenter ett designvalg og en feil du fikset.",
      hint: "Ta vare på en arbeidskopi før du endrer koden.",
    },
  ],
  "14-17": [
    {
      title: "14–17 år · Python: typer og konverteringer",
      goal: "Typer, inndata og validering",
      task: "Skriv et kommandolinjeverktøy som konverterer måleenheter. Validere ikke-numeriske og utenfor rekkevidde input; separat konverteringslogikk og grensesnitt til funksjoner.",
      hint: "Konverteringsfunksjoner bør være rene og ha uavhengige tester.",
    },
    {
      title: "14–17 år · Funksjoner med kontrakter",
      goal: "Grensesnitt og tester",
      task: "Implementer funksjoner for å beregne gjennomsnitt og median. Definer atferd for tomme inndata, desimaler og ugyldige verdier, og legg deretter til enhetstester.",
      hint: "Gjør forutsetninger, returtyper og mulige unntak eksplisitte.",
    },
    {
      title: "14–17 år · Samlinger og kompleksitet",
      goal: "Lister, tupler og ordbøker",
      task: "Løs det samme telleproblemet med en liste og en ordbok. Sammenlign lesbarhet og nødvendig arbeid ved å bruke stadig større syntetiske datasett.",
      hint: "Velg en datastruktur basert på operasjonene programmet utfører oftest.",
    },
    {
      title: "14–17 år · Tekstfortolker",
      goal: "Strenger og upålitelige innspill",
      task: "Bygg en parser for linjer i et format du definerer. Håndter ufullstendige linjer, mellomrom og uventede skilletegn uten å stoppe hele programmet.",
      hint: "Valider hvert felt før du bruker det og returner forståelige feil.",
    },
    {
      title: "14–17 år · Søk og sorter",
      goal: "Algoritmer og kompleksitet",
      task: "Implementer lineært og binært søk på sorterte data. Sjekk tomme inndata, manglende verdier og duplikater; sammenligne antall sammenligninger.",
      hint: "Binært søk krever at dataene sorteres først.",
    },
    {
      title: "14–17 år · Les og skriv CSV",
      goal: "Robust fil I/O",
      task: "Les en syntetisk CSV, valider overskriftene og verdiene, beregn et sammendrag og skriv det til en ny fil. Ikke overskriv den originale.",
      hint: "Bruk pathlib og csv; håndtere manglende filer og misformede rader.",
    },
    {
      title: "14–17 år · Håndter feil tydelig",
      goal: "Unntak og logging",
      task: "Håndter en manglende fil, et ugyldig format og ugyldig inndata eksplisitt. Logg en nyttig melding uten å skjule uventede unntak.",
      hint: "Ikke bruk en bred unntatt blokk som gjør hver feil til suksess.",
    },
    {
      title: "14–17 år · Moduler og pakker",
      goal: "Organiseringskode",
      task: "Del et lite program inn i moduler for logikk, I/O og kommandolinjegrensesnittet. Definer et inngangspunkt og kontroller import fra prosjektmappen.",
      hint: "Unngå å kjøre operasjoner eller lese filer under import.",
    },
    {
      title: "14–17 år · Klasser med ansvar",
      goal: "Viktig objektorientert programmering",
      task: "Modeller et imaginært bibliotek med bok- og katalogklasser. Legg til søk og lån, test deretter tilgjengelige og allerede lånte bøker.",
      hint: "Bruk objekter bare når de forenkler tilstand og atferd; unngå dekorative klasser.",
    },
    {
      title: "14–17 år · Automatiserte tester",
      goal: "Enhetstester og kantsaker",
      task: "Skriv pytest-tester for en data-normaliserende funksjon. Inkluder gyldige, tomme og misformede verdier, hver med et forventet utfall.",
      hint: "En test bør sjekke observerbar atferd, ikke interne detaljer.",
    },
    {
      title: "14–17 år · Bruk et offentlig API trygt",
      goal: "HTTP og JSON",
      task: "Ring et dokumentert offentlig endepunkt, valider status- og svarskjemaet, og skriv ut bare ikke-personlige felt. Følg tjenestens grenser og vilkår.",
      hint: "Ikke legg hemmelige nøkler i kode eller send personlige data; be en voksen om å overvåke.",
    },
    {
      title: "14–17 år · Spenstige forespørsler",
      goal: "Tidsavbrudd og mislykkede svar",
      task: "Legg til tidsavbrudd, HTTP-statushåndtering og feltvalidering til en læringsklient. Test et tomt svar og en uoppnåelig forespørsel.",
      hint: "Ikke prøv på nytt uten en grense eller ignorer nettverksfeil.",
    },
    {
      title: "14–17 år · Parameterisert SQL",
      goal: "Spørsmål og datasikkerhet",
      task: "Opprett en lokal SQLite-database med sammensatte data. Skriv SELECT-spørringer og filtre ved hjelp av parametere, og bekreft deretter resultatene med tests.",
      hint: "Ikke bygg søk ved å sette sammen verdier levert av en bruker.",
    },
    {
      title: "14–17 år · Et lite kommandolinjeverktøy",
      goal: "Argumenter og brukervennlighet",
      task: "Bygg et kommandolinjeverktøy som godtar en CSV-bane og en kolonne for å analysere. Vis hjelp, valider argumenter og returner passende utgangskoder.",
      hint: "Bruk argparse og korte meldinger; ikke skriv ut hele datasettet.",
    },
    {
      title: "14–17 år · Project: Local Data Analyzer",
      goal: "End-to-end design",
      task: "Bygg et verktøy som leser en syntetisk CSV, validerer dataene, beregner statistikk og lagrer resultater og et diagram. Dokumentoppsett og begrensninger.",
      hint: "Hold inndata, beregninger og utdata atskilt, og test transformasjonene.",
    },
    {
      title: "14–17 år · Project: Professional Review",
      goal: "Kvalitet, dokumentasjon og demo",
      task: "Gjennomgå prosjektet: legg til en README, edge-case tester og et reproduserbart eksempel. Presenter dine tekniske valg og en begrensning som fortsatt er.",
      hint: "Bruk kun fiktive data eller offentlige data med en bekreftet lisens.",
    },
  ],
};
