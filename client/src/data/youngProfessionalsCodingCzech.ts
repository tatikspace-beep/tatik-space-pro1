import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_CS: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7 let · Robot Arrow",
      goal: "Sekvence a instrukce",
      task: "Nakreslete mřížku 4 × 4. Vyberte si hračku jako svého robota a jinou hračku jako cíl. Udělejte šipky vpřed, odbočte doprava a doleva, poté postavte a otestujte trasu.",
      hint: "Dejte jeden pokyn najednou. Pokud se robot vydá špatným směrem, změňte pouze jednu šipku.",
    },
    {
      title: "5–7 let · Podlaha je láva",
      goal: "Plánování a ladění",
      task: "Podívejte se na mřížku s lávovými čtverci. Naprogramujte bezpečnou cestu ke hvězdě, pak zkuste jinou sekvenci a opravte ji, aniž byste se dotkli lávy.",
      hint: "Sledujte levou hranu nahoru a pak přejděte podél horní hrany.",
    },
    {
      title: "5–7 let · Příběh ve třech příkazech",
      goal: "Pořadí akcí",
      task: "Vyberte si postavu a řekněte, co se stane na začátku, uprostřed a na konci. Ukaž tři akce s kresbami nebo bloky ScratchJr.",
      hint: "Přesuňte jednu akci a zkontrolujte, jak se příběh změní.",
    },
    {
      title: "5–7 let · Postava se pohybuje",
      goal: "Spusťte události a pohyb",
      task: "Ve ScratchJr si vyberte pozadí a postavu. Přidejte počáteční blok a bloky pohybu, abyste postavu přiblížili k objektu.",
      hint: "Začněte několika kroky a zkontrolujte, kde postava končí.",
    },
    {
      title: "5–7 let · Opakujte tanec",
      goal: "Opakování",
      task: "Vytvořte tanec se dvěma různými pohyby. Pomocí bloku Repeat spusťte sekvenci třikrát a poté ji porovnejte s verzí bez smyčky.",
      hint: "Do bloku Repeat vložte pouze pohyby, které chcete opakovat.",
    },
    {
      title: "5–7 let · Želví rasa",
      goal: "Porovnání parametrů",
      task: "Vyberte si dvě postavy a uspořádejte krátký závod. Změňte, jak daleko každá cestuje a zjistěte, která dorazí jako první.",
      hint: "Měňte jedno číslo po druhém, abyste viděli jeho účinek.",
    },
    {
      title: "5–7 let · Velký, Malý, Neviditelný",
      goal: "Vzhled a sekvence",
      task: "Změnit velikost postavy: na malou, pak velkou a znovu malou. Přidat pauzu mezi akce.",
      hint: "Zkontrolujte, zda sekvence začíná od začátku pokaždé.",
    },
    {
      title: "5–7 let · Zvukové hvězdy",
      goal: "Dotkněte se událostí",
      task: "Přidejte tři hvězdy na scénu. Naprogramujte každou tak, aby reagovala na dotek jiným zvukem nebo pohybem.",
      hint: "Otestujte každou hvězdu samostatně, než je otestujete všechny dohromady.",
    },
    {
      title: "5–7 let · Setkání ve vesmíru",
      goal: "Události a interakce",
      task: "Přesuňte raketu směrem k planetě. Když se dvě postavy setkají, nechejte planetu točit nebo ukažte zprávu.",
      hint: "Nejprve nechte schůzku fungovat a poté přidejte efekt.",
    },
    {
      title: "5–7 let · Barevná zpráva",
      goal: "Komunikace mezi postavami",
      task: "Nechte jeden znak poslat barevnou zprávu a naprogramujte druhý znak, aby reagoval, když přijme zprávu.",
      hint: "Odesílací a přijímací bloky musí používat stejnou barvu.",
    },
    {
      title: "5–7 let · Jedny dveře, dvě scény",
      goal: "Sekvence příběhu",
      task: "Vytvořte dvě stránky. Na první se postava dostane ke dveřím. Na druhé postava vstoupí do nové místnosti a řekne ahoj.",
      hint: "Rozhodněte, co se musí stát, než se příběh přesune na druhou stránku.",
    },
    {
      title: "5–7 let · Hlas postavy",
      goal: "Zvuk a vyprávění",
      task: "Nahrajte krátký řádek pro postavu a přidejte ho ve správný okamžik do příběhu. Požádejte dospělého, aby vám pomohl s oprávněním k mikrofonu.",
      hint: "Zaznamenejte jeden jednoduchý řádek; neříkejte celé jméno ani osobní údaje.",
    },
    {
      title: "5–7 let · Ryby v pohybu",
      goal: "Nepřetržité smyčky",
      task: "Vytvořte akvárium se dvěma rybami, které se pohybují opakováním sekvence. Přidejte jednoduchý způsob, jak zastavit nebo restartovat scénu.",
      hint: "Používejte nekonečnou smyčku pouze pro akci, která by měla pokračovat.",
    },
    {
      title: "5–7 let · Přátelské bludiště",
      goal: "Přesnost a ladění",
      task: "Nakreslete bludiště s několika cestami. Naprogramujte postavu, aby se dostala k východu, otestujte cestu a opravte kroky, díky nimž narazila na zeď.",
      hint: "Pokud se zasekne, vraťte se na poslední správné místo a změňte další příkaz.",
    },
    {
      title: "5–7 let · Chyťte hvězdu",
      goal: "Navrhování pravidel hry",
      task: "Vytvořte jednoduchou hru: postava se pohybuje směrem ke hvězdě a oslavuje, když se jí dotkne. Otestujte pravidlo více než jednou.",
      hint: "Sestavte jedno pravidlo najednou: pohyb, pak setkání s hvězdou, pak oslava.",
    },
    {
      title: "5–7 let · Project: Moje hra",
      goal: "Design a testování",
      task: "Nakreslete herní obrazovku s hrdinou, cílem a dvěma předměty. Postavte scénu, zkuste si hrát a vysvětlete dospělému, jak vyhrát.",
      hint: "Malé děti by tuto aktivitu měly dělat společně s dospělým.",
    },
  ],
  "8-10": [
    {
      title: "8–10 let · Prozkoumejte Souřadnice",
      goal: "souřadnice X a Y",
      task: "Ve Scratch vytvořte sprite a umístěte jej do středu a poté do každého ze čtyř rohů pomocí souřadnic. Označte každou pozici.",
      hint: "Měňte jednu souřadnice po druhé a všimněte si, jakým směrem se sprite pohybuje.",
    },
    {
      title: "8–10 let · Hladká animace",
      goal: "Smyčky a kostýmy",
      task: "Přepínejte mezi dvěma kostýmy sprite uvnitř smyčky a přidejte krátké čekání. Upravte načasování, dokud nebude pohyb vypadat přirozeně.",
      hint: "Bez čekání může smyčka běžet příliš rychle, než aby viděla.",
    },
    {
      title: "8–10 let · Ovládání pomocí klávesnice",
      goal: "Události a vstupy",
      task: "Vytvořte postavu ovládanou šipkami. Přidejte hranice, aby nemohla opustit obrazovku.",
      hint: "Nejprve vyzkoušejte jeden směr a poté použijte stejný nápad pro ostatní.",
    },
    {
      title: "8–10 let · Neviditelná zeď",
      goal: "Podmínky",
      task: "Nakreslete barevné bludiště. Pokud se postava dotkne zdi, pošlete ji zpět na předchozí místo nebo do výchozího bodu.",
      hint: "Před dokončením celého maze. otestujte kontrolu kolize",
    },
    {
      title: "8–10 let · Tlačítko efektů",
      goal: "Události a vzhled",
      task: "Přidat tlačítko, které po kliknutí změní barvu a velikost spritu. Přidat druhé kliknutí, které obnoví původní vzhled.",
      hint: "Resetujte efekty při spuštění projektu.",
    },
    {
      title: "8–10 let · Postava se ptá",
      goal: "Vstup a odpovědi",
      task: "Požádejte postavu, aby se zeptala, které zvíře má někdo nejraději, a pomocí odpovědi vytvořte větu. K testování použijte vymyšlené odpovědi.",
      hint: "Neshromažďujte skutečná jména, kontaktní údaje ani osobní údaje.",
    },
    {
      title: "8–10 let · Body pro Apple",
      goal: "Proměnné",
      task: "Vytvořte proměnnou s názvem Skóre, která začíná na nule a zvyšuje se, když se hráč dotkne jablka. Přidejte závěrečnou obrazovku, když skóre dosáhne pěti.",
      hint: "Resetujte skóre, když se hra restartuje.",
    },
    {
      title: "8–10 let · Časovač hry",
      goal: "Čas a podmínky",
      task: "Přidejte 30sekundové odpočítávání. Když vyprší čas, zastavte pohyb a ukažte skóre.",
      hint: "Spusťte časovač na začátku, nejen když se objeví závěrečná zpráva.",
    },
    {
      title: "8–10 let · Padající klony",
      goal: "Opakování a objekty",
      task: "Vytvářejte kopie malých hvězd, které se objevují shora v pravidelných intervalech. Smažte každou hvězdu, když dosáhne dna.",
      hint: "Odstraňte kopie, které již nejsou viditelné, aby nezaplňovaly hru.",
    },
    {
      title: "8–10 let · Kvíz se dvěma otázkami",
      goal: "Zprávy a podmínky",
      task: "Vytvořte kvíz se dvěma otázkami s možností výběru. Ukažte jinou odpověď na správnou nebo špatnou volbu a aktualizujte skóre.",
      hint: "Vymyslete si otázky a nežádejte po hráči osobní údaje.",
    },
    {
      title: "8–10 let · Zprávy mezi skřítky",
      goal: "Koordinace akcí",
      task: "Nechte jednoho spritu poslat zprávu, když dosáhne cíle;, další sprite by měl reagovat ukázáním věty.",
      hint: "Použijte jasná jména zpráv a zkontrolujte, zda odesílání a přijímání odpovídá.",
    },
    {
      title: "8–10 let · Zvuk ve správný čas",
      goal: "Události a sekvence",
      task: "Přidejte jeden zvuk na začátku a jeden po dokončení hry, ale žádný zvuk během pohybu. Zkontrolujte, zda jsou události oddělené.",
      hint: "Používejte zvuky z knihovny aplikací nebo nahrávky schválené dospělým.",
    },
    {
      title: "8–10 let · Bludiště úrovní",
      goal: "Modulární design",
      task: "Vytvořte dvě úrovně, které budou těžší. Když hráč dosáhne prvního východu, přejděte na druhou úroveň.",
      hint: "Vraťte postavu na její výchozí pozici v každé úrovni.",
    },
    {
      title: "8–10 let · Detektiv chyb",
      goal: "Ladění",
      task: "Duplikujte malý projekt a přidejte neškodnou chybu, jako je skóre, které se zvyšuje dvakrát. Najděte a opravte blok způsobující it.",
      hint: "Sledujte, co se stane, hádejte a testujte jednu změnu za druhou.",
    },
    {
      title: "8–10 let · Project: Chyťte objekty",
      goal: "Kombinace pojmů",
      task: "Sestavte hru s ovládacími prvky, sběratelskými předměty, skóre a závěrečnou podmínkou. Napište pravidla a požádejte někoho, aby to otestoval.",
      hint: "Nejprve udělejte tu nejjednodušší fungující hru; přidejte efekty poté, co pravidla fungují.",
    },
    {
      title: "8–10 let · Project: verze 2",
      goal: "Testování a zlepšování",
      task: "Požádejte testera, aby hru vyzkoušel. Všimněte si jednoho problému, opravte jej a porovnejte první verzi s aktualizovanou verzí one.",
      hint: "Požádejte o zpětnou vazbu ke hře; neshromažďují osobní údaje testera.",
    },
  ],
  "11-13": [
    {
      title: "11–13 let · Vstup a výstup",
      goal: "Proměnné a konverze",
      task: "Napište pythonovský program, který se zeptá na číslo a vypíše dvojnásobnou a trojnásobnou jeho hodnotu. Zpracujte numerický vstup a zkuste také neplatný vstup.",
      hint: "input() vrací text: převést hodnotu a zpracovat ValueError.",
    },
    {
      title: "11–13 let · Převodník jednotek",
      goal: "Operátoři a funkce",
      task: "Vytvořte jednu funkci pro převod kilometrů na metry a další pro převod minut na sekundy. Přidejte tři testy s očekávanými výsledky.",
      hint: "Dejte každé funkci popisný název a vraťte její výsledek.",
    },
    {
      title: "11–13 let · Polygony Turtle:",
      goal: "Smyčky a úhly",
      task: "Pomocí želvy a smyčky for nakreslete trojúhelník, čtverec a šestiúhelník. Znovu použijte funkci, která bere počet stran.",
      hint: "Vnější úhel je 360 děleno počtem stran.",
    },
    {
      title: "11–13 let · Vytvořený nákupní seznam",
      goal: "Seznamy a indexování",
      task: "Vytvořte seznam pěti vyrobených produktů. Přidejte jednu položku, jednu odeberte a vytiskněte první a poslední položku.",
      hint: "Před použitím index. zkontrolujte délku seznamu",
    },
    {
      title: "11–13 let · Hádej číslo",
      goal: "Smyčky a podmínky",
      task: "Vygenerujte náhodné číslo od 1 do 20 a požádejte o hádání, dokud jej uživatel nedostane. Řekněte, zda je každý odhad příliš vysoký nebo příliš nízký.",
      hint: "Omezte počet tipů a použijte jasnou výstupní zprávu.",
    },
    {
      title: "11–13 let · Kámen, papír, nůžky",
      goal: "Volby a logika",
      task: "Nechte uživatele vybrat tah, vygenerovat tah počítače a rozhodnout, zda jde o remízu nebo kdo vyhraje. Otestujte každou kombinaci.",
      hint: "Nejprve zkontrolujte remízu a poté zpracujte tři vítězné podmínky.",
    },
    {
      title: "11–13 let · Funkce počítání",
      goal: "Funkce a agregace",
      task: "Napište funkci, která vezme seznam čísel a vrátí minimum, maximum a průměr. Kontrola prázdných seznamů a desetinných hodnot.",
      hint: "Nedělte nulou, když je seznam prázdný.",
    },
    {
      title: "11–13 let · Score Dictionary",
      goal: "Slovníky a aktualizace",
      task: "Vytvořte si slovník sestavených názvů týmů a jejich skóre. Aktualizujte jedno skóre a vytiskněte tým s největším počtem bodů.",
      hint: "Používejte smyšlená jména, ne jména spolužáků.",
    },
    {
      title: "11–13 let · Vyhledejte položku",
      goal: "Lineární vyhledávání",
      task: "Napište funkci, která vyhledá hodnotu v seznamu a vrátí její pozici nebo nenalezenou zprávu. Otestujte první položku, poslední položku a chybějící hodnotu.",
      hint: "Před zápisem it. se rozhodněte, co má funkce vrátit",
    },
    {
      title: "11–13 let · Řadit bez řazení ()",
      goal: "Algoritmy řazení",
      task: "Seřaďte krátký seznam čísel pomocí jednoduché metody řazení dle vašeho výběru. Po každém kroku si vytiskněte seznam, abyste viděli, jak se mění.",
      hint: "Použijte jen několik hodnot a zapište si pravidlo algoritmu.",
    },
    {
      title: "11–13 let · Přečtěte si CSV",
      goal: "Soubory a strukturované řádky",
      task: "Vytvořte CSV ručně pomocí vytvořených dat knihy. Přečtěte si jeho řádky pomocí modulu csv Pythonu a vytiskněte každý titul a počet stránek. Nepoužívejte osobní údaje.",
      hint: 'Místo dělení textu pomocí hand. použijte newline="" a modul csv',
    },
    {
      title: "11–13 let · Malý kvíz",
      goal: "Datové struktury a skórování",
      task: "Uložte tři otázky do seznamu slovníků, zobrazte možnosti a vypočítejte konečné skóre. Přidejte vysvětlení správné odpovědi.",
      hint: "Udržujte text otázky, možnosti a očekávanou odpověď odděleně.",
    },
    {
      title: "11–13 let · Ladění pomocí hypotézy",
      goal: "Testování a ladění",
      task: "Napište tři jednoduché testy pro funkci, která vypočítá průměr. Záměrně přidejte chybu okrajového případu a poté ji opravte pomocí testovací zprávy.",
      hint: "Zopakujte chybu s nejmenším možným příkladem.",
    },
    {
      title: "11–13 let · Počítadlo slov",
      goal: "Řetězce a slovníky",
      task: "Analyzujte vymyšlenou větu, normalizujte velká a malá písmena a interpunkci a spočítejte, jak často se každé slovo objevuje.",
      hint: "Nezadávejte soukromý text ani nekopírujte zprávy někoho jiného.",
    },
    {
      title: "11–13 let · Project: Dobrodružství ve výběru vaší cesty",
      goal: "Kombinace programu",
      task: "Vytvořte textový příběh se třemi možnostmi, inventářem a alespoň dvěma konci. Před kódováním nakreslete schéma výběru.",
      hint: "Použijte malé funkce pro scény a zkontrolujte, že každá volba může dosáhnout konce.",
    },
    {
      title: "11–13 let · Project: Vylepšete kód",
      goal: "Refaktoring a prezentace",
      task: "Uspořádejte dobrodružství do funkcí, přidejte pokyny a otestujte každou cestu. Představte jednu volbu designu a jednu chybu, kterou jste opravili.",
      hint: "Před změnou kódu. si uschovejte pracovní kopii",
    },
  ],
  "14-17": [
    {
      title: "14–17 let · Typy a převody Python:",
      goal: "Typy, vstup a ověřování",
      task: "Napište nástroj příkazového řádku, který převede měrné jednotky. Ověření nenumerického a mimo rozsah vstupu; samostatné převodní logiky a rozhraní na funkce.",
      hint: "Konverzní funkce by měly být čisté a měly by mít nezávislé testy.",
    },
    {
      title: "14–17 let · Funkce se smlouvami",
      goal: "Rozhraní a testy",
      task: "Implementujte funkce pro výpočet průměru a mediánu. Definujte chování pro prázdný vstup, desetinná místa a neplatné hodnoty a poté přidejte testy jednotek.",
      hint: "Udělejte předběžné podmínky, návratové typy a možné výjimky explicitně.",
    },
    {
      title: "14–17 let · Sbírky a složitost",
      goal: "Seznamy, n-tice a slovníky",
      task: "Vyřešte stejný problém s počítáním pomocí seznamu a slovníku. Porovnejte čitelnost a práci, kterou vyžaduje použití stále větších syntetických datových sad.",
      hint: "Zvolte datovou strukturu na základě operací, které program nejčastěji provádí.",
    },
    {
      title: "14–17 let · Textový analyzátor",
      goal: "Řetězce a nedůvěryhodný vstup",
      task: "Sestavte analyzátor pro řádky ve formátu, který definujete. Zvládejte neúplné řádky, mezery a neočekávané oddělovače bez zastavení celého programu.",
      hint: "Před použitím každé pole ověřte a vraťte srozumitelné chyby.",
    },
    {
      title: "14–17 let · Vyhledávání a řazení",
      goal: "Algoritmy a složitost",
      task: "Implementujte lineární a binární vyhledávání na seřazená data. Zkontrolujte prázdný vstup, chybějící hodnoty a duplikáty; porovnejte počet srovnání.",
      hint: "Binární vyhledávání vyžaduje, aby byla data nejprve setříděna.",
    },
    {
      title: "14–17 let · Čtení a zápis CSV",
      goal: "Robustní soubor I/O",
      task: "Přečtěte si syntetický CSV, ověřte jeho záhlaví a hodnoty, vypočítejte souhrn a zapište jej do nového souboru. Nepřepisujte původní.",
      hint: "Použít pathlib a csv; zpracovat chybějící soubory a chybně tvarované řádky.",
    },
    {
      title: "14–17 let · Jasně řešit chyby",
      goal: "Výjimky a protokolování",
      task: "Zpracovat chybějící soubor, neplatný formát a neplatný vstup explicitně. Zaznamenat užitečnou zprávu bez skrytí neočekávaných výjimek.",
      hint: "Nepoužívejte široký blok kromě, který změní každou chybu na úspěch.",
    },
    {
      title: "14–17 let · Moduly a balíčky",
      goal: "Organizační kód",
      task: "Rozdělte malý program na moduly pro logiku, I/O a rozhraní příkazového řádku. Definujte vstupní bod a zkontrolujte importy ze složky projektu.",
      hint: "Vyhněte se spouštění operací nebo čtení souborů během import.",
    },
    {
      title: "14–17 let · Třídy s odpovědností",
      goal: "Základní objektově orientované programování",
      task: "Modelujte imaginární knihovnu s třídami Kniha a Katalog. Přidejte vyhledávání a výpůjčky a poté otestujte dostupné a již vypůjčené knihy.",
      hint: "Objekty používejte pouze v případě, že zjednodušují stav a chování; vyhněte se dekorativním třídám.",
    },
    {
      title: "14–17 let · Automatizované testy",
      goal: "Unit testy a okrajové případy",
      task: "Napište testy pytestu pro funkci normalizující data. Zahrňte platné, prázdné a chybně tvarované hodnoty, každá s očekávaným výsledkem.",
      hint: "Test by měl kontrolovat pozorovatelné chování, nikoli interní detaily.",
    },
    {
      title: "14–17 let · Bezpečně používejte veřejné API",
      goal: "HTTP a JSON",
      task: "Zavolejte zdokumentovaný veřejný koncový bod, ověřte stav a schéma odezvy a vytiskněte pouze neosobní pole. Dodržujte omezení a podmínky služby.",
      hint: "Nevkládejte tajné klíče do kódu ani neposílejte osobní údaje; požádejte dospělého, aby dohlížel na.",
    },
    {
      title: "14–17 let · Odolné požadavky",
      goal: "Časové limity a neúspěšné odpovědi",
      task: "Přidejte časové limity, zpracování stavu HTTP a ověření pole do učícího se klienta. Testování prázdné odpovědi a nedosažitelného požadavku.",
      hint: "Nezkoušejte to znovu bez omezení nebo ignorujte chyby sítě.",
    },
    {
      title: "14–17 let · Parametrizované SQL",
      goal: "Dotazy a bezpečnost dat",
      task: "Vytvořte lokální databázi SQLite s vytvořenými daty. Napište SELECT dotazy a filtry pomocí parametrů a poté ověřte výsledky pomocí testů.",
      hint: "Nevytvářejte dotazy zřetězením hodnot dodaných uživatelem.",
    },
    {
      title: "14–17 let · Malý nástroj příkazového řádku",
      goal: "Argumenty a použitelnost",
      task: "Vytvořte nástroj příkazového řádku, který přijímá cestu CSV a sloupec pro analýzu. Zobrazení nápovědy, ověření argumentů a vrácení vhodných výstupních kódů.",
      hint: "Použít argparse a krátké zprávy; netisknout celou datovou sadu.",
    },
    {
      title: "14–17 let · Project: Local Data Analyzer",
      goal: "End-to-end design",
      task: "Vytvořte nástroj, který čte syntetický CSV, ověřuje data, vypočítává statistiky a ukládá výsledky a graf. Nastavení a omezení dokumentu.",
      hint: "Udržujte vstup, výpočty a výstup oddělené a otestujte transformace.",
    },
    {
      title: "14–17 let · Project: profesionální recenze",
      goal: "Kvalita, dokumentace a demo",
      task: "Prohlédněte si projekt: přidejte soubor README, okrajové testy a reprodukovatelný příklad. Představte své technické možnosti a jedno omezení, které zůstane.",
      hint: "Používejte pouze smyšlená data nebo veřejná data s ověřenou licencí.",
    },
  ],
};
