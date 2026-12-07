import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_SV: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 år · Pilroboten",
      goal: "Sekvenser och instruktioner",
      task: "Rita ett 4 × 4 rutnät. Välj en leksak som din robot och en annan leksak som målet. Gå framåt, sväng höger och sväng vänsterpilarna, bygg och testa sedan en rutt.",
      hint: "Ge en instruktion i taget. Om roboten går åt fel håll, ändra bara en pil.",
    },
    {
      title: "5–7 år · Golvet är lava",
      goal: "Planering och felsökning",
      task: "Titta på rutnätet med lava rutor. Programmera en säker väg till stjärnan, försök sedan med en annan sekvens och fixa den utan att röra lava.",
      hint: "Följ den vänstra kanten uppåt, korsa sedan längs den övre kanten.",
    },
    {
      title: "5–7 år · En berättelse i tre kommandon",
      goal: "Handlingsordning",
      task: "Välj en karaktär och berätta vad som händer i början, i mitten och i slutet. Visa de tre åtgärderna med ritningar eller ScratchJr-block.",
      hint: "Flytta en åtgärd och kontrollera hur berättelsen förändras.",
    },
    {
      title: "5–7 år · Karaktären rör sig",
      goal: "Starta händelser och rörelse",
      task: "I ScratchJr, välj en bakgrund och en karaktär. Lägg till ett startblock och rörelseblock för att föra karaktären nära ett objekt.",
      hint: "Börja med några steg och kontrollera var karaktären hamnar.",
    },
    {
      title: "5–7 år · Upprepa dansen",
      goal: "Upprepning",
      task: "Skapa en dans med två olika drag. Använd Repeat-blocket för att köra sekvensen tre gånger och jämför den sedan med versionen utan loop.",
      hint: "Lägg bara de drag du vill upprepa i Repeat.",
    },
    {
      title: "5–7 år · Turtle Race",
      goal: "Jämför parametrar",
      task: "Välj två karaktärer och sätt upp ett kort lopp. Ändra hur långt var och en reser och se vilken som kommer först.",
      hint: "Ändra ett nummer i taget så att du kan se dess effekt.",
    },
    {
      title: "5–7 år · Stor, liten, osynlig",
      goal: "Utseende och sekvens",
      task: "Ändra en karaktärs storlek: liten, sedan stor, sedan liten igen. Lägg till en paus mellan åtgärderna.",
      hint: "Kontrollera att sekvensen börjar från början varje gång.",
    },
    {
      title: "5–7 år · Ljudstjärnor",
      goal: "Tryck på händelser",
      task: "Lägg till tre stjärnor till scenen. Programmera var och en att reagera på en beröring med ett annat ljud eller rörelse.",
      hint: "Testa varje stjärna för sig innan du testar dem alla tillsammans.",
    },
    {
      title: "5–7 år · Ett möte i rymden",
      goal: "Händelser och interaktion",
      task: "Flytta en raket mot en planet. När de två karaktärerna möts, få planeten att snurra eller visa ett meddelande.",
      hint: "Få mötet att fungera först och lägg sedan till effekten.",
    },
    {
      title: "5–7 år · Färgmeddelandet",
      goal: "Kommunikation mellan karaktärer",
      task: "Låt ett tecken skicka ett färgat meddelande och programmera ett andra tecken att reagera när det tar emot meddelandet.",
      hint: "Sändnings- och mottagningsblocken måste använda samma färg.",
    },
    {
      title: "5–7 år · En dörr, två scener",
      goal: "Berättelsesekvens",
      task: "Skapa två sidor. På den första når karaktären en dörr. På den andra går karaktären in i ett nytt rum och säger hej.",
      hint: "Bestäm vad som måste hända innan berättelsen flyttas till den andra sidan.",
    },
    {
      title: "5–7 år · Karaktärens röst",
      goal: "Ljud och berättande",
      task: "Spela in en kort rad för en karaktär och lägg till den vid rätt tillfälle i berättelsen. Be en vuxen hjälpa till med mikrofonbehörigheter.",
      hint: "Spela in en enkel rad; säg inte ett fullständigt namn eller personlig information.",
    },
    {
      title: "5–7 år · Fisk på väg",
      goal: "Kontinuerliga slingor",
      task: "Skapa ett akvarium med två fiskar som rör sig genom att upprepa en sekvens. Lägg till ett enkelt sätt att stoppa eller starta om scenen.",
      hint: "Använd en ändlös loop endast för en handling som borde fortsätta.",
    },
    {
      title: "5–7 år · Den vänliga labyrinten",
      goal: "Precision och felsökning",
      task: "Rita en labyrint med några stigar. Programmera karaktären för att nå utgången, testa rutten och fixa steg som får den att träffa en vägg.",
      hint: "Om det fastnar, gå tillbaka till den sista korrekta platsen och ändra nästa kommando.",
    },
    {
      title: "5–7 år · Fånga stjärnan",
      goal: "Designa en spelregel",
      task: "Gör ett enkelt spel: karaktären rör sig mot en stjärna och firar när den rör vid den. Testa regeln mer än en gång.",
      hint: "Bygg en regel i taget: -rörelse, träffa stjärnan och sedan firandet.",
    },
    {
      title: "5–7 år · Project: Mitt spel",
      goal: "Design och testning",
      task: "Rita en spelskärm med en hjälte, ett mål och två objekt. Bygg scenen, prova att spela och förklara för en vuxen hur man vinner.",
      hint: "Små barn bör göra denna aktivitet tillsammans med en vuxen.",
    },
  ],
  "8-10": [
    {
      title: "8–10 år · Utforska koordinaterna",
      goal: "X- och Y-koordinater",
      task: "Skapa en sprite i Scratch och placera den i mitten och sedan i vart och ett av de fyra hörnen med hjälp av koordinater. Märk varje position.",
      hint: "Ändra en koordinat i taget och lägg märke till åt vilket håll spriten rör sig.",
    },
    {
      title: "8–10 år · En smidig animation",
      goal: "Slingor och kostymer",
      task: "Växla mellan två spritekostymer i en slinga och lägg till en kort väntan. Justera timingen tills rörelsen ser naturlig ut.",
      hint: "Utan att vänta kan loopen gå för snabbt för att se.",
    },
    {
      title: "8–10 år · Tangentbordskontroller",
      goal: "Händelser och input",
      task: "Skapa en karaktär som styrs av piltangenterna. Lägg till gränser så att den inte kan lämna skärmen.",
      hint: "Testa först en riktning, använd sedan samma idé för de andra.",
    },
    {
      title: "8–10 år · Den osynliga muren",
      goal: "Villkor",
      task: "Rita en färgstark labyrint. Om karaktären vidrör en vägg, skicka tillbaka den till föregående plats eller till startpunkten.",
      hint: "Testa kollisionskontrollen innan du avslutar hela maze.",
    },
    {
      title: "8–10 år · En Effektknapp",
      goal: "Händelser och framträdande",
      task: "Lägg till en knapp som ändrar en sprites färg och storlek när den klickas. Lägg till ett andra klick som återställer det ursprungliga utseendet.",
      hint: "Återställ effekterna när projektet startar.",
    },
    {
      title: "8–10 år · Karaktären ställer en fråga",
      goal: "Input och svar",
      task: "Låt karaktären fråga vilket djur någon gillar bäst och använd svaret för att göra en mening. Använd påhittade svar för att testa.",
      hint: "Samla inte in riktiga namn, kontaktuppgifter eller personlig information.",
    },
    {
      title: "8–10 år · Poäng för Apple",
      goal: "Variabler",
      task: "Skapa en variabel som heter Score som börjar på noll och ökar när spelaren rör vid ett äpple. Lägg till en slutskärm när poängen når fem.",
      hint: "Återställ poängen när spelet startar om.",
    },
    {
      title: "8–10 år · Speltimern",
      goal: "Tid och förutsättningar",
      task: "Lägg till en 30-sekunders nedräkning. När tiden rinner ut, stoppa rörelsen och visa poängen.",
      hint: "Starta timern från början, inte bara när slutmeddelandet visas.",
    },
    {
      title: "8–10 år · Fallande kloner",
      goal: "Upprepning och objekt",
      task: "Få kopior av små stjärnor att dyka upp från toppen med jämna mellanrum. Ta bort varje stjärna när den når botten.",
      hint: "Ta bort kopior som inte längre är synliga så att de inte fyller upp spelet.",
    },
    {
      title: "8–10 år · Ett frågesport med två frågor",
      goal: "Meddelanden och villkor",
      task: "Skapa en frågesport med två flervalsfrågor. Visa ett annat svar för ett rätt eller fel val och uppdatera poängen.",
      hint: "Ställ frågorna och fråga inte spelaren om personlig information.",
    },
    {
      title: "8–10 år · Meddelanden mellan sprites",
      goal: "Koordinera evenemang",
      task: "Låt en sprite skicka ett meddelande när den når målet; en annan sprite ska reagera genom att visa en mening.",
      hint: "Använd tydliga meddelandenamn och kontrollera att sändning och mottagning matchar.",
    },
    {
      title: "8–10 år · Ett ljud i rätt tid",
      goal: "Händelser och sekvens",
      task: "Lägg till ett ljud i början och ett när spelet är klart, men inget ljud under rörelse. Kontrollera att händelserna är separata.",
      hint: "Använd ljud från appbiblioteket eller inspelningar som godkänts av en vuxen.",
    },
    {
      title: "8–10 år · Nivålabyrinten",
      goal: "Modulär design",
      task: "Skapa två nivåer som blir svårare. När spelaren når den första utgången, gå till den andra nivån.",
      hint: "Återställ karaktären till dess startposition på varje nivå.",
    },
    {
      title: "8–10 år · Buggdetektiv",
      goal: "Felsökning",
      task: "Duplicera ett litet projekt och lägg till en ofarlig bugg, till exempel en poäng som ökar två gånger. Hitta och fixa blocket som orsakar it.",
      hint: "Se vad som händer, gör en gissning och testa en förändring i taget.",
    },
    {
      title: "8–10 år · Project: Fånga objekten",
      goal: "Att kombinera begrepp",
      task: "Bygg ett spel med kontroller, samlarobjekt, en poäng och ett slutvillkor. Skriv reglerna och be någon att testa det.",
      hint: "Gör det enklaste arbetsspelet först; lägg till effekter efter reglerna work.",
    },
    {
      title: "8–10 år · Project: version 2",
      goal: "Testning och förbättring",
      task: "Be en testare att prova spelet. Notera ett problem, fixa det och jämför den första versionen med den uppdaterade one.",
      hint: "Be om feedback om spelet; samla inte in testarens personliga information.",
    },
  ],
  "11-13": [
    {
      title: "11–13 år · Ingång och utgång",
      goal: "Variabler och konverteringar",
      task: "Skriv ett Python-program som frågar efter ett nummer och skriver ut dubbelt och tredubblat sitt värde. Hantera numerisk inmatning och prova en ogiltig inmatning också.",
      hint: "input() returnerar text: konvertera värdet och hantera ValueError.",
    },
    {
      title: "11–13 år · Enhetsomvandlare",
      goal: "Operatörer och funktioner",
      task: "Skapa en funktion för att omvandla kilometer till meter och en annan för att omvandla minuter till sekunder. Lägg till tre tester med förväntade resultat.",
      hint: "Ge varje funktion ett beskrivande namn och returnera dess resultat.",
    },
    {
      title: "11–13 år · Turtle: Polygoner",
      goal: "Slingor och vinklar",
      task: "Använd sköldpadda och en for-loop för att rita en triangel, kvadrat och hexagon. Återanvänd en funktion som tar antalet sidor.",
      hint: "Den yttre vinkeln är 360 dividerat med antalet sidor.",
    },
    {
      title: "11–13 år · En påhittad inköpslista",
      goal: "Listor och indexering",
      task: "Skapa en lista med fem tillverkade produkter. Lägg till en artikel, ta bort en och skriv ut den första och sista varan.",
      hint: "Kontrollera listlängden innan du använder en index.",
    },
    {
      title: "11–13 år · Gissa numret",
      goal: "Slingor och förhållanden",
      task: "Generera ett slumpmässigt tal från 1 till 20 och fortsätt be om gissningar tills användaren får it. Säg om varje gissning är för hög eller för låg.",
      hint: "Begränsa antalet gissningar och använd ett tydligt utgångsmeddelande.",
    },
    {
      title: "11–13 år · Sten, papper, sax",
      goal: "Val och logik",
      task: "Låt användaren välja ett drag, generera datorns drag och avgöra om det är oavgjort eller vem som vinner. Testa varje kombination.",
      hint: "Kontrollera först om det är oavgjort och hantera sedan de tre vinstvillkoren.",
    },
    {
      title: "11–13 år · En räknefunktion",
      goal: "Funktioner och aggregering",
      task: "Skriv en funktion som tar en lista med tal och returnerar minimum, maximum och medelvärde. Kontrollera tomma listor och decimalvärden.",
      hint: "Dela inte med noll när listan är tom.",
    },
    {
      title: "11–13 år · En poängordbok",
      goal: "Ordböcker och uppdateringar",
      task: "Skapa en ordbok över påhittade lagnamn och deras poäng. Uppdatera en poäng och skriv ut laget med flest poäng.",
      hint: "Använd påhittade namn, inte klasskamraternas namn.",
    },
    {
      title: "11–13 år · Sök efter en vara",
      goal: "Linjär sökning",
      task: "Skriv en funktion som söker efter ett värde i en lista och returnerar dess position eller ett meddelande som inte hittades. Testa det första objektet, det sista objektet och ett saknat värde.",
      hint: "Bestäm vad funktionen ska returnera innan du skriver it.",
    },
    {
      title: "11–13 år · Sortera utan sortering()",
      goal: "Sorteringsalgoritmer",
      task: "Sortera en kort lista med siffror med hjälp av en enkel sorteringsmetod som du väljer. Skriv ut listan efter varje steg för att se hur den förändras.",
      hint: "Använd bara ett fåtal värden och skriv ner algoritmens regel.",
    },
    {
      title: "11–13 år · Läs en CSV",
      goal: "Filer och strukturerade rader",
      task: "Skapa en CSV för hand med påhittade bokdata. Läs dess rader med Pythons csv-modul och skriv ut varje titel och sidantal. Använd inte personlig data.",
      hint: 'Använd newline="" och csv-modulen istället för att dela upp texten för hand.',
    },
    {
      title: "11–13 år · En liten frågesport",
      goal: "Datastrukturer och poängsättning",
      task: "Lagra tre frågor i en lista med ordböcker, visa valen och beräkna slutresultatet. Lägg till en förklaring till rätt svar.",
      hint: "Håll frågetexten, valen och det förväntade svaret åtskilda.",
    },
    {
      title: "11–13 år · Felsök med en hypotes",
      goal: "Testning och felsökning",
      task: "Skriv tre enkla tester för en funktion som beräknar en genomsnittlig. Lägg avsiktligt till en kant-case-bugg och fixa den sedan med testmeddelandet.",
      hint: "Återskapa felet med minsta möjliga exempel.",
    },
    {
      title: "11–13 år · Ordräknare",
      goal: "Stråkar och ordböcker",
      task: "Analysera en påhittad mening, normalisera versaler och skiljetecken och räkna hur ofta varje ord förekommer.",
      hint: "Skriv inte in privat text eller kopiera någon annans meddelanden.",
    },
    {
      title: "11–13 år · Project: Välj-din-väg-äventyr",
      goal: "Att kombinera ett program",
      task: "Skapa en textberättelse med tre val, en inventering och minst två ändelser. Rita valdiagrammet innan du kodar.",
      hint: "Använd små funktioner för scener och kontrollera att varje val kan nå ett slut.",
    },
    {
      title: "11–13 år · Project: Förbättra koden",
      goal: "Refaktorering och presentation",
      task: "Organisera äventyret i funktioner, lägg till instruktioner och testa varje väg. Presentera ett designval och en bugg du fixat.",
      hint: "Behåll en arbetskopia innan du ändrar koden.",
    },
  ],
  "14-17": [
    {
      title: "14–17 år · Python: typer och omvandlingar",
      goal: "Typer, inmatning och validering",
      task: "Skriv ett kommandoradsverktyg som omvandlar måttenheter. Validera icke-numerisk och utanför intervallet indata; separat konverteringslogik och gränssnitt till funktioner.",
      hint: "Konverteringsfunktioner bör vara rena och ha oberoende tester.",
    },
    {
      title: "14–17 år · Fungerar med kontrakt",
      goal: "Gränssnitt och tester",
      task: "Implementera funktioner för att beräkna medelvärde och median. Definiera beteende för tomma indata, decimaler och ogiltiga värden, lägg sedan till enhetstester.",
      hint: "Gör förutsättningar, returtyper och möjliga undantag explicit.",
    },
    {
      title: "14–17 år · Samlingar och komplexitet",
      goal: "Listor, tupler och ordböcker",
      task: "Lös samma räkneproblem med en lista och en ordlista. Jämför läsbarhet och arbete som krävs med allt större syntetiska datamängder.",
      hint: "Välj en datastruktur baserat på de operationer som programmet utför oftast.",
    },
    {
      title: "14–17 år · Text Parser",
      goal: "Strängar och opålitlig input",
      task: "Bygg en parser för rader i ett format som du definierar. Hantera ofullständiga rader, mellanslag och oväntade separatorer utan att stoppa hela programmet.",
      hint: "Validera varje fält innan du använder det och returnera förståeliga fel.",
    },
    {
      title: "14–17 år · Sök och sortera",
      goal: "Algoritmer och komplexitet",
      task: "Implementera linjär och binär sökning på sorterad data. Kontrollera tomma indata, saknade värden och dubbletter; jämför antalet jämförelser.",
      hint: "Binär sökning kräver att data sorteras först.",
    },
    {
      title: "14–17 år · Läs och skriv CSV",
      goal: "Robust fil I/O",
      task: "Läs en syntetisk CSV, validera dess rubriker och värden, beräkna en sammanfattning och skriv den till en ny fil. Skriv inte över den ursprungliga.",
      hint: "Använd pathlib och csv; hantera saknade filer och felaktiga rader.",
    },
    {
      title: "14–17 år · Hantera fel tydligt",
      goal: "Undantag och loggning",
      task: "Hantera en saknad fil, ett ogiltigt format och ogiltig inmatning explicit. Logga ett användbart meddelande utan att dölja oväntade undantag.",
      hint: "Använd inte ett brett utom block som förvandlar varje fel till framgång.",
    },
    {
      title: "14–17 år · Moduler och paket",
      goal: "Organiseringskod",
      task: "Dela upp ett litet program i moduler för logik, I/O och kommandoradsgränssnittet. Definiera en ingångspunkt och kontrollera importer från projektmappen.",
      hint: "Undvik att köra operationer eller läsa filer under import.",
    },
    {
      title: "14–17 år · Klasser med ansvar",
      goal: "Viktig objektorienterad programmering",
      task: "Modellera ett imaginärt bibliotek med bok- och katalogklasser. Lägg till sökning och lån, testa sedan tillgängliga och redan lånade böcker.",
      hint: "Använd objekt endast när de förenklar tillstånd och beteende; undvik dekorativa klasser.",
    },
    {
      title: "14–17 år · Automatiserade tester",
      goal: "Enhetstester och kantfall",
      task: "Skriv pytest-tester för en datanormaliserande funktion. Inkludera giltiga, tomma och felaktiga värden, var och en med ett förväntat utfall.",
      hint: "Ett test bör kontrollera observerbart beteende, inte interna detaljer.",
    },
    {
      title: "14–17 år · Använd ett offentligt API på ett säkert sätt",
      goal: "HTTP och JSON",
      task: "Ring en dokumenterad offentlig slutpunkt, validera status- och svarsschemat och skriv endast ut icke-personliga fält. Följ tjänstens gränser och villkor.",
      hint: "Sätt inte hemliga nycklar i koden eller skicka personliga uppgifter; be en vuxen att övervaka.",
    },
    {
      title: "14–17 år · Resilienta förfrågningar",
      goal: "Timeouts och misslyckade svar",
      task: "Lägg till timeouts, HTTP-statushantering och fältvalidering till en lärande klient. Testa ett tomt svar och en oåtkomlig begäran.",
      hint: "Försök inte igen utan begränsning eller ignorera nätverksfel.",
    },
    {
      title: "14–17 år · Parameteriserad SQL",
      goal: "Frågor och datasäkerhet",
      task: "Skapa en lokal SQLite-databas med skapade data. Skriv SELECT-frågor och filter med hjälp av parametrar, verifiera sedan resultaten med tests.",
      hint: "Bygg inte frågor genom att sammanfoga värden som tillhandahålls av en användare.",
    },
    {
      title: "14–17 år · Ett litet kommandoradsverktyg",
      goal: "Argument och användbarhet",
      task: "Bygg ett kommandoradsverktyg som accepterar en CSV-sökväg och en kolumn för att analysera. Visa hjälp, validera argument och returnera lämpliga utgångskoder.",
      hint: "Använd argparse och korta meddelanden; skriv inte ut hela datasetet.",
    },
    {
      title: "14–17 år · Project: Local Data Analyzer",
      goal: "End-to-end design",
      task: "Bygg ett verktyg som läser en syntetisk CSV, validerar data, beräknar statistik och sparar resultat och ett diagram. Dokumentinställningar och begränsningar.",
      hint: "Håll indata, beräkningar och utdata åtskilda och testa transformationerna.",
    },
    {
      title: "14–17 år · Project: Professional Review",
      goal: "Kvalitet, dokumentation och demo",
      task: "Granska projektet: lägg till en README, edge-case tester och ett reproducerbart exempel. Presentera dina tekniska val och en begränsning som förblir.",
      hint: "Använd endast fiktiv data eller offentlig data med en verifierad licens.",
    },
  ],
};
