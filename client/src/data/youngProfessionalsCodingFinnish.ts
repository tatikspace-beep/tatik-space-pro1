import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_FI: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "5–7-vuotiaat · Nuoli robotti",
      goal: "Jaksot ja ohjeet",
      task: "Piirrä 4 × 4 ruudukko. Valitse lelu robotiksi ja toinen lelu tavoitteeksi. Aja eteenpäin, käänny oikealle ja käänny vasemmalle nuolia ja rakenna ja testaa sitten reitti.",
      hint: "Anna yksi ohje kerrallaan. Jos robotti menee väärään suuntaan, muuta vain yksi nuoli.",
    },
    {
      title: "5–7-vuotiaat · Lattia on Laava",
      goal: "Suunnittelu ja virheenkorjaus",
      task: "Katso ruudukkoa laavaneliöillä. Ohjelmoi turvallinen reitti tähdelle, kokeile sitten toista sarjaa ja korjaa se koskematta lavaan.",
      hint: "Seuraa vasenta reunaa ylöspäin ja ylitä sitten yläreunaa pitkin.",
    },
    {
      title: "5–7-vuotiaat · Tarina kolmessa käskyssä",
      goal: "Toimien järjestys",
      task: "Valitse hahmo ja kerro, mitä tapahtuu alussa, keskellä ja lopussa. Näytä kolme toimintoa piirroksin tai ScratchJr-lohkoilla.",
      hint: "Siirrä yksi toiminto ja tarkista, miten tarina muuttuu.",
    },
    {
      title: "5–7-vuotiaat · Hahmo liikkuu",
      goal: "Aloita tapahtumat ja liike",
      task: "Valitse ScratchJr:ssä tausta ja hahmo. Lisää aloituslohko ja liikelohkoja tuodaksesi hahmon kohteen lähelle.",
      hint: "Aloita muutamalla vaiheella ja tarkista, mihin hahmo päätyy.",
    },
    {
      title: "5–7-vuotiaat · Toista Tanssi",
      goal: "Toisto",
      task: "Luo tanssi kahdella eri liikkeellä. Käytä Toista-lohkoa ajaaksesi sarja kolme kertaa ja vertaa sitä sitten versioon ilman silmukkaa.",
      hint: "Lisää Repeat-lohkoon vain liikkeet, jotka haluat toistaa.",
    },
    {
      title: "5–7-vuotiaat · Kilpikonnakilpailu",
      goal: "Parametrien vertailu",
      task: "Valitse kaksi hahmoa ja aseta lyhyt kilpailu. Muuta kunkin matkan pituutta ja katso kumpi saapuu ensin.",
      hint: "Vaihda yksi numero kerrallaan, jotta näet sen vaikutuksen.",
    },
    {
      title: "5–7-vuotiaat · Iso, pieni, näkymätön",
      goal: "Ulkonäkö ja järjestys",
      task: "Muuta hahmon kokoa: pieni, sitten iso ja sitten pieni uudelleen. Lisää tauko toimintojen väliin.",
      hint: "Tarkista, että sarja alkaa alusta joka kerta.",
    },
    {
      title: "5–7-vuotiaat · Sound Stars",
      goal: "Kosketa tapahtumia",
      task: "Lisää kolme tähteä kohtaukseen. Ohjelmoi jokainen reagoimaan kosketukseen eri äänellä tai liikkeellä.",
      hint: "Testaa jokaista tähteä erikseen ennen kuin testaat niitä kaikkia yhdessä.",
    },
    {
      title: "5–7-vuotiaat · Tapaaminen avaruudessa",
      goal: "Tapahtumat ja vuorovaikutus",
      task: "Siirrä raketti kohti planeettaa. Kun nämä kaksi hahmoa kohtaavat, saat planeetan pyörimään tai näytä viesti.",
      hint: "Tee kokous ensin toimimaan ja lisää sitten tehoste.",
    },
    {
      title: "5–7-vuotiaat · Väriviesti",
      goal: "Kommunikaatio hahmojen välillä",
      task: "Pyydä yhtä merkkiä lähettämään värillinen viesti ja ohjelmoi toinen merkki reagoimaan, kun se vastaanottaa viestin.",
      hint: "Lähetys- ja vastaanottolohkoissa on käytettävä samaa väriä.",
    },
    {
      title: "5–7-vuotiaat · Yksi ovi, kaksi kohtausta",
      goal: "Tarinan sekvenssi",
      task: "Luo kaksi sivua. Ensimmäisellä hahmo saavuttaa oven. Toisella hahmo astuu uuteen huoneeseen ja sanoo hei.",
      hint: "Päätä, mitä täytyy tapahtua ennen kuin tarina siirtyy toiselle sivulle.",
    },
    {
      title: "5–7-vuotiaat · Hahmon ääni",
      goal: "Ääni ja tarinankerronta",
      task: "Nauhoita lyhyt rivi hahmolle ja lisää se oikealla hetkellä tarinaan. Pyydä aikuista auttamaan mikrofonin lupien kanssa.",
      hint: "Nauhoita yksi yksinkertainen rivi; älä sano koko nimeä tai henkilökohtaisia tietoja.",
    },
    {
      title: "5–7-vuotiaat · Kala liikkeellä",
      goal: "Jatkuvat silmukat",
      task: "Luo akvaario, jossa on kaksi kalaa, jotka liikkuvat toistamalla sarjaa. Lisää yksinkertainen tapa pysäyttää tai käynnistää näkymä uudelleen.",
      hint: "Käytä loputonta silmukkaa vain toimintoon, jonka pitäisi jatkua.",
    },
    {
      title: "5–7-vuotiaat · Ystävällinen labyrintti",
      goal: "Tarkkuus ja virheenkorjaus",
      task: "Piirrä sokkelo muutamalla polulla. Ohjelmoi hahmo saavuttamaan uloskäynti, testaa reittiä ja korjaa askeleita, jotka saavat sen osumaan seinään.",
      hint: "Jos se juuttuu, palaa viimeiseen oikeaan kohtaan ja muuta seuraava komento.",
    },
    {
      title: "5–7-vuotiaat · Catch the Star",
      goal: "Pelisäännön suunnittelu",
      task: "Tee yksinkertainen peli: hahmo liikkuu kohti tähteä ja juhlii, kun se koskettaa sitä. Testaa sääntöä useammin kuin kerran.",
      hint: "Rakenna yksi sääntö kerrallaan: liike, sitten kohtaa tähti, sitten juhla.",
    },
    {
      title: "5–7-vuotiaat · Project: Oma peli",
      goal: "Suunnittelu ja testaus",
      task: "Piirrä peliruutu sankarilla, maalilla ja kahdella esineellä. Rakenna kohtaus, kokeile pelata ja selitä aikuiselle kuinka voittaa.",
      hint: "Pienten lasten tulee tehdä tämä toiminta yhdessä aikuisen kanssa.",
    },
  ],
  "8-10": [
    {
      title: "8–10-vuotiaat · Tutustu koordinaatteihin",
      goal: "X- ja Y-koordinaatit",
      task: "Luo Scratchissa sprite ja aseta se keskelle ja sitten jokaiseen neljään kulmaan koordinaattien avulla. Merkitse jokainen paikka.",
      hint: "Muuta yksi koordinaatti kerrallaan ja huomaa mihin suuntaan sprite liikkuu.",
    },
    {
      title: "8–10-vuotiaat · Tasainen animaatio",
      goal: "Silmukat ja puvut",
      task: "Vaihda kahden sprite-asun välillä silmukan sisällä ja lisää lyhyt odotus. Säädä ajoitusta, kunnes liike näyttää luonnolliselta.",
      hint: "Ilman odottamista silmukka voi kulkea liian nopeasti nähdäkseen.:n",
    },
    {
      title: "8–10-vuotiaat · Näppäimistön säätimet",
      goal: "Tapahtumat ja syöttö",
      task: "Luo merkki, jota ohjataan nuolinäppäimillä. Lisää rajoja, jotta se ei voi poistua näytöstä.",
      hint: "Testaa ensin yksi suunta ja käytä sitten samaa ideaa muille.",
    },
    {
      title: "8–10-vuotiaat · Näkymätön seinä",
      goal: "ehdot",
      task: "Piirrä värikäs sokkelo. Jos hahmo koskettaa seinää, lähetä se takaisin edelliseen kohtaan tai aloituspisteeseen.",
      hint: "Testaa törmäystarkastusta ennen kuin suoritat koko maze.:n",
    },
    {
      title: "8–10-vuotiaat · Tehosteet-painike",
      goal: "Tapahtumat ja esiintyminen",
      task: "Lisää painike, joka muuttaa spriten väriä ja kokoa napsautettaessa. Lisää toinen napsautus, joka palauttaa alkuperäisen ulkoasun.",
      hint: "Palauta tehosteet projektin alkaessa.",
    },
    {
      title: "8–10-vuotiaat · Hahmo kysyy",
      goal: "Syöttö ja vastaukset",
      task: "Pyydä hahmoa kysymään, mistä eläimestä joku pitää eniten, ja käytä vastausta lauseen tekemiseen. Käytä keksittyjä vastauksia testaamiseen.",
      hint: "Älä kerää oikeita nimiä, yhteystietoja tai henkilötietoja.",
    },
    {
      title: "8–10-vuotiaat · Pisteet Applelle",
      goal: "Muuttujat",
      task: "Luo muuttuja nimeltä Score, joka alkaa nollasta ja kasvaa, kun pelaaja koskettaa omenaa. Lisää lopetusnäyttö, kun tulos saavuttaa viisi.",
      hint: "Nollaa pisteet, kun peli käynnistyy uudelleen.",
    },
    {
      title: "8–10-vuotiaat · Pelin ajastin",
      goal: "Aika ja olosuhteet",
      task: "Lisää 30 sekunnin lähtölaskenta. Kun aika loppuu, lopeta liike ja näytä tulos.",
      hint: "Käynnistä ajastin alusta, ei vain kun loppuviesti tulee näkyviin.",
    },
    {
      title: "8–10-vuotiaat · Putoavat kloonit",
      goal: "Toisto ja esineet",
      task: "Saa kopiot pienistä tähdistä näkymään ylhäältä säännöllisin väliajoin. Poista jokainen tähti, kun se saavuttaa alaosan.",
      hint: "Poista kopiot, jotka eivät enää ole näkyvissä, jotta ne eivät täytä game.:ää",
    },
    {
      title: "8–10-vuotiaat · Kahden kysymyksen tietokilpailu",
      goal: "Viestit ja ehdot",
      task: "Luo tietokilpailu kahdella monivalintakysymyksellä. Näytä eri vastaus oikealle tai väärälle valinnalle ja päivitä pisteet.",
      hint: "Tee kysymykset äläkä pyydä pelaajalta henkilökohtaisia tietoja.",
    },
    {
      title: "8–10-vuotiaat · Viestit Spriteen välillä",
      goal: "Tapahtumien koordinointi",
      task: "Pyydä yhtä spritea lähettämään viesti, kun se saavuttaa tavoitteen; toisen sprinin tulee reagoida näyttämällä lause.",
      hint: "Käytä selkeitä viestien nimiä ja tarkista, että lähetys ja vastaanotto täsmäävät.",
    },
    {
      title: "8–10-vuotiaat · Ääni oikeaan aikaan",
      goal: "Tapahtumat ja järjestys",
      task: "Lisää yksi ääni pelin alussa ja yksi pelin päätyttyä, mutta ei ääntä liikkeen aikana. Tarkista, että tapahtumat ovat erillisiä.",
      hint: "Käytä ääniä sovelluskirjastosta tai aikuisen hyväksymiä äänitteitä.",
    },
    {
      title: "8–10-vuotiaat · Tason sokkelo",
      goal: "Modulaarinen muotoilu",
      task: "Luo kaksi tasoa, jotka kovenevat. Kun pelaaja saavuttaa ensimmäisen uloskäynnin, siirry toiselle tasolle.",
      hint: "Palauta hahmo alkuasentoonsa kullakin tasolla.",
    },
    {
      title: "8–10-vuotiaat · Vikaetsivä",
      goal: "Virheenkorjaus",
      task: "Kopioi pieni projekti ja lisää vaaraton bugi, kuten kaksinkertainen pistemäärä. Etsi ja korjaa sen aiheuttava lohko.",
      hint: "Katso mitä tapahtuu, tee arvauksia ja testaa yhtä muutosta kerrallaan.",
    },
    {
      title: "8–10-vuotiaat · Project: Catch the Objects",
      goal: "Käsitteiden yhdistäminen",
      task: "Rakenna peli ohjaimilla, keräilyesineillä, tuloksella ja loppuehdon kanssa. Kirjoita säännöt ja pyydä jotakuta testaamaan se.",
      hint: "Tee yksinkertaisimmasta toimivasta pelistä ensin.; lisää tehosteita sääntöjen jälkeen.",
    },
    {
      title: "8–10-vuotiaat · Project: versio 2",
      goal: "Testaus ja parannus",
      task: "Pyydä testaajaa kokeilemaan peliä. Huomaa yksi ongelma, korjaa se ja vertaa ensimmäistä versiota päivitettyyn one. -versioon",
      hint: "Pyydä palautetta pelistä; älä kerää testaajan henkilökohtaisia tietoja.",
    },
  ],
  "11-13": [
    {
      title: "11–13-vuotiaat · Tulo ja lähtö",
      goal: "Muuttujat ja muunnokset",
      task: "Kirjoita Python-ohjelma, joka pyytää numeroa ja tulostaa sen arvon kaksin- ja kolminkertaisesti. Käsittele numeerista syöttöä ja kokeile myös virheellistä syöttöä",
      hint: "input() palauttaa text: muuntaa arvon ja käsittelee ValueError.",
    },
    {
      title: "11–13-vuotiaat · Yksikkömuunnin",
      goal: "Operaattorit ja toiminnot",
      task: "Luo yksi toiminto muuntaaksesi kilometrit metreiksi ja toinen minuutit sekunneiksi. Lisää kolme testiä odotetuilla tuloksilla.",
      hint: "Anna kullekin funktiolle kuvaava nimi ja palauta sen tulos.",
    },
    {
      title: "11–13-vuotiaat · Turtle: polygonit",
      goal: "Silmukat ja kulmat",
      task: "Käytä kilpikonnaa ja for-silmukkaa kolmion, neliön ja kuusikulmion piirtämiseen. Käytä uudelleen funktiota, joka ottaa sivujen lukumäärän.",
      hint: "Ulkokulma on 360 jaettuna sivujen lukumäärällä.",
    },
    {
      title: "11–13-vuotiaat · Tehty ostoslista",
      goal: "Listat ja indeksointi",
      task: "Luo luettelo viidestä valmiista tuotteesta. Lisää yksi kohde, poista yksi ja tulosta ensimmäinen ja viimeinen tuote.",
      hint: "Tarkista luettelon pituus ennen index.:n käyttöä",
    },
    {
      title: "11–13-vuotiaat · Arvaa numero",
      goal: "Silmukat ja ehdot",
      task: "Luo satunnaisluku väliltä 1–20 ja kysy arvauksia, kunnes käyttäjä saa sen. Sano, onko jokainen arvaus liian suuri vai liian pieni.",
      hint: "Rajoita arvausten määrää ja käytä selkeää poistumisviestiä.",
    },
    {
      title: "11–13-vuotiaat · Kivi, Paperi, Sakset",
      goal: "Valintoja ja logiikkaa",
      task: "Anna käyttäjän valita siirto, luoda tietokoneen siirto ja päättää, onko se tasapeli vai kuka voittaa. Testaa jokainen yhdistelmä.",
      hint: "Tarkista ensin tasapeli ja käsittele sitten kolme voittoehtoa.",
    },
    {
      title: "11–13-vuotiaat · Laskentatoiminto",
      goal: "Funktiot ja aggregaatio",
      task: "Kirjoita funktio, joka ottaa numeroluettelon ja palauttaa minimi-, maksimi- ja keskiarvon. Tarkista tyhjät luettelot ja desimaaliarvot.",
      hint: "Älä jaa nollalla, kun luettelo on tyhjä.",
    },
    {
      title: "11–13-vuotiaat · Pisteet Sanakirja",
      goal: "Sanakirjat ja päivitykset",
      task: "Luo sanakirja sovituista joukkueiden nimistä ja niiden tuloksista. Päivitä yksi pistemäärä ja tulosta eniten pisteitä saanut joukkue.",
      hint: "Käytä kuvitteellisia nimiä, älä luokkatovereiden nimiä.",
    },
    {
      title: "11–13-vuotiaat · Etsi kohde",
      goal: "Lineaarinen haku",
      task: "Kirjoita funktio, joka etsii arvoa luettelosta ja palauttaa sen sijainnin tai viestin, jota ei löydy. Testaa ensimmäinen kohde, viimeinen kohde ja puuttuva arvo.",
      hint: "Päätä, mitä funktion tulee palauttaa ennen sen kirjoittamista.",
    },
    {
      title: "11–13-vuotiaat · Lajittele ilman lajittelua()",
      goal: "Lajittelualgoritmit",
      task: "Lajittele lyhyt luettelo numeroista valitsemallasi yksinkertaisella lajittelumenetelmällä. Tulosta luettelo jokaisen vaiheen jälkeen nähdäksesi kuinka se muuttuu.",
      hint: "Käytä vain muutamia arvoja ja kirjoita muistiin algoritmin sääntö.",
    },
    {
      title: "11–13-vuotiaat · Lue CSV",
      goal: "Tiedostot ja jäsennellyt rivit",
      task: "Luo CSV käsin tehdyillä kirjatiedoilla. Lue sen rivit Pythonin csv-moduulilla ja tulosta jokainen otsikko ja sivumäärä. Älä käytä henkilökohtaisia tietoja.",
      hint: 'Käytä rivinvaihtoa="" ja csv-moduulia sen sijaan, että jakaisit tekstin hand.:llä',
    },
    {
      title: "11–13-vuotiaat · Pieni tietokilpailu",
      goal: "Tietorakenteet ja pisteytys",
      task: "Tallenna kolme kysymystä sanakirjaluetteloon, näytä vaihtoehdot ja laske lopullinen tulos. Lisää selitys oikealle vastaukselle.",
      hint: "Pidä kysymyksen teksti, vaihtoehdot ja odotettu vastaus erillään.",
    },
    {
      title: "11–13-vuotiaat · Viankorjaus hypoteesin avulla",
      goal: "Testaus ja virheenkorjaus",
      task: "Kirjoita kolme yksinkertaista testiä funktiolle, joka laskee keskiarvon. . Lisää tarkoituksella reunatapausvirhe ja korjaa se sitten testiviestillä.",
      hint: "Toista virhe pienimmällä mahdollisella esimerkillä.",
    },
    {
      title: "11–13-vuotiaat · Sana laskuri",
      goal: "Jouset ja sanakirjat",
      task: "Analysoi keksitty lause, normalisoi isot kirjaimet ja välimerkit ja laske kuinka usein kukin sana esiintyy.",
      hint: "Älä kirjoita yksityistä tekstiä tai kopioi jonkun toisen viestejä.",
    },
    {
      title: "11–13-vuotiaat · Project: Select-Your-Path Adventure",
      goal: "Ohjelman yhdistäminen",
      task: "Luo tekstitarina, jossa on kolme vaihtoehtoa, luettelo ja vähintään kaksi päätettä. Piirrä valintakaavio ennen koodaamista.",
      hint: "Käytä pieniä toimintoja kohtauksissa ja tarkista, että jokainen vaihtoehto voi saavuttaa lopun.",
    },
    {
      title: "11–13-vuotiaat · Project: Paranna koodia",
      goal: "Refaktorointi ja esittely",
      task: "Järjestä seikkailu funktioiksi, lisää ohjeita ja testaa jokaista polkua. Esitä yksi suunnitteluvaihtoehto ja yksi korjaamasi virhe.",
      hint: "Säilytä työkopio ennen koodin. vaihtamista",
    },
  ],
  "14-17": [
    {
      title: "14–17-vuotiaat · Python: -tyypit ja muunnokset",
      goal: "Tyypit, syöttö ja validointi",
      task: "Kirjoita komentorivityökalu, joka muuntaa mittayksiköt. Vahvista ei-numeerinen ja alueen ulkopuolinen syöte; erillinen muunnoslogiikka ja käyttöliittymä funktioiksi.",
      hint: "Muunnosfunktioiden tulee olla puhtaita ja niillä on oltava riippumattomat testit.",
    },
    {
      title: "14–17-vuotiaat · Toimii sopimusten kanssa",
      goal: "Käyttöliittymät ja testit",
      task: "Toteuta funktioita keskiarvon ja mediaanin laskemiseksi. . Määritä tyhjän syötteen, desimaalien ja virheellisten arvojen käyttäytyminen ja lisää sitten yksikkötestit.",
      hint: "Tee ennakkoehdot, palautustyypit ja mahdolliset poikkeukset explicit.",
    },
    {
      title: "14–17-vuotiaat · Kokoelmat ja monimutkaisuus",
      goal: "Listat, rivit ja sanakirjat",
      task: "Ratkaise sama laskentaongelma luettelon ja sanakirjan avulla. Vertaa luettavuutta ja vaadittavaa työtä käyttämällä yhä suurempia synteettisiä tietojoukkoja.",
      hint: "Valitse tietorakenne ohjelman useimmin suorittamien toimintojen perusteella.",
    },
    {
      title: "14–17-vuotiaat · Tekstin jäsentäjä",
      goal: "Merkkijonot ja epäluotettava syöttö",
      task: "Luo jäsentäjä määrittämässäsi muodossa oleville riveille. Käsittele epätäydellisiä rivejä, välilyöntejä ja odottamattomia erottimia pysäyttämättä koko ohjelmaa.",
      hint: "Vahvista jokainen kenttä ennen sen käyttöä ja palauta ymmärrettävät virheet.",
    },
    {
      title: "14–17-vuotiaat · Etsi ja lajittele",
      goal: "Algoritmit ja monimutkaisuus",
      task: "Toteuta lineaarinen ja binäärihaku lajiteltuihin tietoihin. Tarkista tyhjät syöttötiedot, puuttuvat arvot ja kaksoiskappaleet; vertaa vertailujen määrää.",
      hint: "Binaarihaku vaatii tietojen lajittelun ensin.",
    },
    {
      title: "14–17-vuotiaat · Lue ja kirjoita CSV",
      goal: "Vankka tiedosto I/O",
      task: "Lue synteettinen CSV, vahvista sen otsikot ja arvot, laske yhteenveto ja kirjoita se uuteen tiedostoon. Älä korvaa alkuperäistä.",
      hint: "Käytä pathlib ja csv; käsittelevät puuttuvat tiedostot ja väärin muotoillut rivit.",
    },
    {
      title: "14–17-vuotiaat · Käsittele virheet selkeästi",
      goal: "Poikkeukset ja hakkuut",
      task: "Käsittele puuttuvaa tiedostoa, virheellistä muotoa ja virheellistä syötettä nimenomaisesti. Kirjaa hyödyllinen viesti piilottamatta odottamattomia poikkeuksia.",
      hint: "Älä käytä leveää paitsi lohkoa, joka muuttaa jokaisen virheen menestykseksi.",
    },
    {
      title: "14–17-vuotiaat · Moduulit ja paketit",
      goal: "Järjestelykoodi",
      task: "Jaa pieni ohjelma moduuleiksi logiikkaa, I/O:ta ja komentoriviliittymää varten. Määritä sisääntulopiste ja tarkista tuonnit projektikansiosta.",
      hint: "Vältä suorittamasta toimintoja tai lukemasta tiedostoja import.:n aikana",
    },
    {
      title: "14–17-vuotiaat · Luokat, joissa on vastuuta",
      goal: "Tärkeä olio-ohjelmointi",
      task: "Mallinna kuvitteellinen kirjasto kirja- ja luetteloluokilla. Lisää haku ja lainaus ja testaa sitten saatavilla olevia ja jo lainattuja kirjoja.",
      hint: "Käytä objekteja vain, kun ne yksinkertaistavat tilaa ja käyttäytymistä; Vältä koristeluokkia.",
    },
    {
      title: "14–17-vuotiaat · Automaattiset testit",
      goal: "Yksikkötestit ja reunatapaukset",
      task: "Kirjoita pytest-testejä datan normalisointifunktiolle. Sisällytä kelvolliset, tyhjät ja virheelliset arvot, joista jokaisella on odotettu tulos.",
      hint: "Testin tulee tarkistaa havaittava käyttäytyminen, ei sisäisiä yksityiskohtia.",
    },
    {
      title: "14–17-vuotiaat · Käytä julkista APIa turvallisesti",
      goal: "HTTP ja JSON",
      task: "Kutsu dokumentoitu julkinen päätepiste, vahvista tila- ja vastausskeema ja tulosta vain ei-henkilökohtaiset kentät. Noudata palvelun rajoituksia ja ehtoja.",
      hint: "Älä laita salaisia avaimia koodiin tai lähetä henkilökohtaisia tietoja; pyydä aikuista valvomaan.",
    },
    {
      title: "14–17-vuotiaat · Joustavia pyyntöjä",
      goal: "Aikakatkaisut ja epäonnistuneet vastaukset",
      task: "Lisää aikakatkaisut, HTTP-tilan käsittely ja kentän validointi oppimisasiakkaaseen. Testaa tyhjä vastaus ja tavoittamaton pyyntö.",
      hint: "Älä yritä uudelleen ilman rajoituksia tai ohita verkkovirheet.",
    },
    {
      title: "14–17-vuotiaat · Parametrisoitu SQL",
      goal: "Kyselyt ja tietoturva",
      task: "Luo paikallinen SQLite-tietokanta valmistetuilla tiedoilla. Kirjoita SELECT-kyselyitä ja suodattimia parametrien avulla ja tarkista sitten tulokset testeillä.",
      hint: "Älä luo kyselyitä ketjuttamalla user.:n toimittamia arvoja",
    },
    {
      title: "14–17-vuotiaat · Pieni komentorivityökalu",
      goal: "Argumentit ja käytettävyys",
      task: "Rakenna komentorivityökalu, joka hyväksyy CSV-polun ja sarakkeen analysointia varten. Näytä ohje, validoi argumentit ja palauttaa sopivat poistumiskoodit.",
      hint: "Käytä argparsea ja lyhytsanomia; älä tulosta koko tietojoukkoa.",
    },
    {
      title: "14–17-vuotiaat · Project: Local Data Analyzer",
      goal: "Päästä päähän -suunnittelu",
      task: "Rakenna työkalu, joka lukee synteettisen CSV:n, vahvistaa tiedot, laskee tilastot ja tallentaa tulokset ja kaavion. Asiakirjan asetukset ja rajoitukset.",
      hint: "Pidä syöttö, laskelmat ja tulos erillään ja testaa muunnoksia.",
    },
    {
      title: "14–17-vuotiaat · Project: Professional Review",
      goal: "Laatu, dokumentaatio ja esittely",
      task: "Tarkista projekti",
      hint: "Käytä vain kuvitteellisia tietoja tai julkisia tietoja vahvistetulla lisenssillä.",
    },
  ],
};
