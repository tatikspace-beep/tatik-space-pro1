export type Scalar = string | number | null;

export type DataRecord = {
  id: string;
  title: string;
  category: string;
  value: number;
  date: string;
  summary: string;
  raw: Record<string, Scalar>;
};

export type MetricInfo = {
  source: string;
  sourceUrl: string;
  period: string;
  unit: string;
  population: string;
  note: string;
  aggregation: "sum" | "latest";
  comparison: "annual" | "survey-rounds" | "none";
  percentage?: boolean;
};

export const OFFICIAL_SOURCE =
  "https://www.interno.gov.it/sites/default/files/2025-02/elaborato_omicidi_volontari_2015-2024.csv";
export const OFFICIAL_SOURCE_PAGE =
  "https://www.interno.gov.it/it/stampa-e-comunicazione/dati-e-statistiche/omicidi-volontari-e-violenza-genere-archivio";

const ISTAT_VIOLENCE_PAGE =
  "https://www.istat.it/comunicato-stampa/la-violenza-contro-le-donne-dentro-e-fuori-la-famiglia-2025/";
const ISTAT_CHILDHOOD_PAGE =
  "https://www.istat.it/comunicato-stampa/violenza-contro-le-donne-dallinfanzia-alleta-adulta-anno-2025/";
const ISTAT_PRISON_PAGE =
  "https://www.istat.it/statistiche-per-temi/focus/violenza-sulle-donne/il-percorso-giudiziario/detenuti/";
const DPO_FUNDS_2022_PAGE =
  "https://www.gazzettaufficiale.it/eli/id/2022/11/10/22A06401/sg";
const ISTAT_PROSECUTOR_PAGE =
  "https://www.istat.it/statistiche-per-temi/focus/violenza-sulle-donne/il-percorso-giudiziario/procedimenti-definiti-in-procura/";
const ISTAT_SHELTER_PAGE =
  "https://www.istat.it/comunicato-stampa/le-case-rifugio-e-le-strutture-residenziali-non-specializzate-per-le-vittime-di-violenza-anno-2024/";
const SIOSS_2024_PAGE =
  "https://www.minori.gov.it/it/notizia/minorenni-e-giovani-fuori-famiglia-i-dati-del-quaderno-della-ricerca-sociale-66";
const ISTAT_SOCIAL_SPENDING_PAGE =
  "https://www.istat.it/comunicato-stampa/la-spesa-dei-comuni-per-i-servizi-sociali-anno-2022/";

const violenceSurveyRounds = (population: string, note: string): MetricInfo => ({
  source: "Istat, Indagine sulla sicurezza delle donne",
  sourceUrl: ISTAT_VIOLENCE_PAGE,
  period: "Rilevazioni 2014 e 2025; esperienza nei cinque anni precedenti",
  unit: "% di donne",
  population,
  note,
  aggregation: "latest",
  comparison: "survey-rounds",
  percentage: true,
});

export const OFFICIAL_METRIC_INFO: Record<string, MetricInfo> = {
  "Omicidi commessi": {
    source: "Ministero dell'Interno",
    sourceUrl: OFFICIAL_SOURCE_PAGE,
    period: "Serie annuale 2015–2024",
    unit: "omicidi per anno",
    population: "Omicidi volontari consumati in Italia",
    note: "Non è una misura complessiva della violenza domestica.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Vittime di sesso femminile": {
    source: "Ministero dell'Interno",
    sourceUrl: OFFICIAL_SOURCE_PAGE,
    period: "Serie annuale 2015–2024",
    unit: "vittime per anno",
    population: "Vittime di omicidio volontario di sesso femminile in Italia",
    note: "La serie non identifica da sola la relazione autore-vittima.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Vittime di sesso maschile": {
    source: "Ministero dell'Interno",
    sourceUrl: OFFICIAL_SOURCE_PAGE,
    period: "Serie annuale 2015–2024",
    unit: "vittime per anno",
    population: "Vittime di omicidio volontario di sesso maschile in Italia",
    note: "La serie non identifica da sola la relazione autore-vittima.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Violenza fisica/sessuale 5a · IT 16-70": violenceSurveyRounds(
    "Donne italiane di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza fisica 5a · IT 16-70": violenceSurveyRounds(
    "Donne italiane di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza sessuale 5a · IT 16-70": violenceSurveyRounds(
    "Donne italiane di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza fisica/sessuale 5a · straniere 16-70": violenceSurveyRounds(
    "Donne straniere di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza fisica 5a · straniere 16-70": violenceSurveyRounds(
    "Donne straniere di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza sessuale 5a · straniere 16-70": violenceSurveyRounds(
    "Donne straniere di 16–70 anni",
    "Confronto 2014–2025 tra due rilevazioni, non serie annuale."
  ),
  "Violenza fis/sess 5a · partner/ex · IT": violenceSurveyRounds(
    "Donne italiane di 16–70 anni con partner attuale o precedente",
    "Per 100 donne con le stesse caratteristiche; non è un conteggio di denunce."
  ),
  "Violenza fis/sess 5a · non partner · IT": violenceSurveyRounds(
    "Donne italiane di 16–70 anni; autore non partner",
    "Per 100 donne con le stesse caratteristiche; non sommare alle altre categorie di autore."
  ),
  "Violenza fis/sess 5a · partner/ex · straniere": violenceSurveyRounds(
    "Donne straniere di 16–70 anni con partner attuale o precedente",
    "Per 100 donne con le stesse caratteristiche; non è un conteggio di denunce."
  ),
  "Violenza fis/sess 5a · non partner · straniere": violenceSurveyRounds(
    "Donne straniere di 16–70 anni; autore non partner",
    "Per 100 donne con le stesse caratteristiche; non sommare alle altre categorie di autore."
  ),
  "Violenza fisica o sessuale · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni",
    note: "Dato di indagine, non conteggio amministrativo di denunce.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza fisica o sessuale · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni",
    note: "Dato di indagine, non conteggio amministrativo di denunce.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza fisica · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni",
    note: "Dato di indagine; il denominatore è costituito da donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza fisica · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni",
    note: "Dato di indagine; il denominatore è costituito da donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza sessuale · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni",
    note: "Include stupro e tentato stupro; non sommare alle altre forme, che possono sovrapporsi.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza sessuale · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni",
    note: "Include stupro e tentato stupro; non sommare alle altre forme, che possono sovrapporsi.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza psicologica · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni con partner attuale o precedente",
    note: "Forma rilevata da partner ed ex partner; per 100 donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza psicologica · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni con partner attuale o precedente",
    note: "Forma rilevata da partner ed ex partner; per 100 donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza economica · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni con partner attuale o precedente",
    note: "Forma rilevata da partner ed ex partner; per 100 donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Violenza economica · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni con partner attuale o precedente",
    note: "Forma rilevata da partner ed ex partner; per 100 donne con le stesse caratteristiche.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Stalking · IT": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne italiane di 16–75 anni",
    note: "Dato riferito a tutti gli autori; non identifica solo lo stalking in ambito domestico.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Stalking · straniere": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; esperienza nel corso della vita",
    unit: "% di donne",
    population: "Donne straniere di 16–75 anni",
    note: "Dato riferito a tutti gli autori; non identifica solo lo stalking in ambito domestico.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Episodio molto grave · partner/ex": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; violenze nel corso della vita",
    unit: "% degli episodi",
    population: "Episodi di violenza contro donne italiane, partner o ex partner",
    note: "Per 100 episodi dello stesso tipo; gravità auto-riferita, non diagnosi clinica di trauma.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Episodio molto grave · non partner": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; violenze nel corso della vita",
    unit: "% degli episodi",
    population: "Episodi di violenza contro donne italiane, autore non partner",
    note: "Per 100 episodi dello stesso tipo; gravità auto-riferita, non diagnosi clinica di trauma.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Quota denunciata · partner/ex 5a": {
    source: "Istat, Indagine sulla sicurezza delle donne",
    sourceUrl: ISTAT_VIOLENCE_PAGE,
    period: "Rilevazione 2025; ultimi cinque anni",
    unit: "% degli episodi",
    population: "Episodi di violenza contro donne italiane, partner o ex partner",
    note: "Quota che le intervistate dichiarano di aver denunciato; non è il numero di denunce registrate.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Spesa · Centri antiviolenza": {
    source: "Istat, Spesa dei Comuni per i servizi sociali",
    sourceUrl: ISTAT_SOCIAL_SPENDING_PAGE,
    period: "Serie 2020–2022; ultima annualità disponibile 2022",
    unit: "euro per anno",
    population: "Spesa dei Comuni per i Centri antiviolenza, Italia",
    note: "Spesa comunale registrata da Istat; non rappresenta necessariamente il costo complessivo sostenuto da tutti gli enti.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Spesa · Case rifugio": {
    source: "Istat, Spesa dei Comuni per i servizi sociali",
    sourceUrl: ISTAT_SOCIAL_SPENDING_PAGE,
    period: "Serie 2020–2022; ultima annualità disponibile 2022",
    unit: "euro per anno",
    population: "Spesa dei Comuni per Case rifugio per vittime di violenza di genere, Italia",
    note: "Spesa comunale classificata nell'area povertà, disagio adulti e senza dimora; non equivale al costo totale del sistema.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Spesa · Residenziali minori": {
    source: "Istat, Spesa dei Comuni per i servizi sociali",
    sourceUrl: ISTAT_SOCIAL_SPENDING_PAGE,
    period: "Serie 2020–2022; ultima annualità disponibile 2022",
    unit: "euro per anno",
    population: "Spesa comunale per strutture residenziali nell'area famiglia e minori, Italia",
    note: "Include strutture comunali e rette o contributi per utenti di strutture private; non è specifica dei soli casi di violenza.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Spesa · Area minori/famiglie": {
    source: "Istat, Spesa dei Comuni per i servizi sociali",
    sourceUrl: ISTAT_SOCIAL_SPENDING_PAGE,
    period: "Serie 2020–2022; ultima annualità disponibile 2022",
    unit: "euro per anno",
    population: "Spesa totale dei Comuni per l'area famiglia e minori, Italia",
    note: "Comprende nidi e più interventi e servizi, non soltanto comunità o strutture residenziali; non sommare alle singole voci.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Fondi ripartiti · Centri antiviolenza": {
    source: "DPCM 22 settembre 2022, riparto del Fondo per le pari opportunità",
    sourceUrl: DPO_FUNDS_2022_PAGE,
    period: "Annualità 2022; singola annualità verificata",
    unit: "euro assegnati",
    population: "Fondi statali ripartiti alle Regioni per Centri antiviolenza esistenti, Italia",
    note: "Il DPCM assegna 15 milioni di euro ai Centri antiviolenza. È un finanziamento ripartito, non la spesa effettivamente sostenuta; non confrontare direttamente con la spesa comunale Istat.",
    aggregation: "sum",
    comparison: "none",
  },
  "Fondi ripartiti · Case rifugio": {
    source: "DPCM 22 settembre 2022, riparto del Fondo per le pari opportunità",
    sourceUrl: DPO_FUNDS_2022_PAGE,
    period: "Annualità 2022; singola annualità verificata",
    unit: "euro assegnati",
    population: "Fondi statali ripartiti alle Regioni per Case rifugio esistenti, Italia",
    note: "Il DPCM assegna 15 milioni di euro alle Case rifugio. È un finanziamento ripartito, non la spesa effettivamente sostenuta; non confrontare direttamente con la spesa comunale Istat.",
    aggregation: "sum",
    comparison: "none",
  },
  "Violenza assistita nell'infanzia": {
    source: "Istat, Violenza contro le donne dall'infanzia all'età adulta",
    sourceUrl: ISTAT_CHILDHOOD_PAGE,
    period: "Rilevazione 2025; esperienza durante l'infanzia",
    unit: "% di donne",
    population: "Donne italiane e straniere di 16–75 anni",
    note: "Ha assistito a violenza verbale o fisica tra i genitori oppure a umiliazioni dei fratelli; non è un conteggio annuale di minori.",
    aggregation: "latest",
    comparison: "none",
    percentage: true,
  },
  "Detenuti · percosse": {
    source: "Istat, dati DAP",
    sourceUrl: ISTAT_PRISON_PAGE,
    period: "Serie annuale 2010–2025; presenti in carcere",
    unit: "detenuti adulti",
    population: "Detenuti adulti presenti nelle carceri italiane per percosse",
    note: "Stock rilevato annualmente; non equivale a condanne definitive né indica quante persone siano libere.",
    aggregation: "latest",
    comparison: "annual",
  },
  "Detenuti · maltrattamenti famiglia": {
    source: "Istat, dati DAP",
    sourceUrl: ISTAT_PRISON_PAGE,
    period: "Serie annuale 2010–2025; presenti in carcere",
    unit: "detenuti adulti",
    population: "Detenuti per maltrattamenti in famiglia o verso i fanciulli",
    note: "Stock carcerario; le categorie di reato non identificano da sole vittime o relazione autore-vittima e non indicano quante persone siano libere.",
    aggregation: "latest",
    comparison: "annual",
  },
  "Detenuti · stalking": {
    source: "Istat, dati DAP",
    sourceUrl: ISTAT_PRISON_PAGE,
    period: "Serie annuale 2010–2025; presenti in carcere",
    unit: "detenuti adulti",
    population: "Detenuti adulti presenti nelle carceri italiane per atti persecutori (stalking)",
    note: "Stock rilevato annualmente; non equivale a condanne definitive né indica quante persone siano libere.",
    aggregation: "latest",
    comparison: "annual",
  },
  "Detenuti · violenza sessuale": {
    source: "Istat, dati DAP",
    sourceUrl: ISTAT_PRISON_PAGE,
    period: "Serie annuale 2010–2025; presenti in carcere",
    unit: "detenuti adulti",
    population: "Detenuti adulti presenti nelle carceri italiane per delitti di violenza sessuale",
    note: "Stock rilevato annualmente; non equivale a condanne definitive né indica quante persone siano libere.",
    aggregation: "latest",
    comparison: "annual",
  },
  "Procura · avvio azione stalking": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per stalking con azione penale iniziata",
    note: "Esito amministrativo del procedimento; non è un conteggio di colpevoli o condanne.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Procura · archiviati stalking": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per stalking archiviati",
    note: "Archiviazione in Procura; non equivale a una dichiarazione d'innocenza né a un giudizio sul caso.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Procura · avvio azione maltrattamenti": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per maltrattamenti in famiglia con azione penale iniziata",
    note: "Esito amministrativo del procedimento; non è un conteggio di colpevoli o condanne.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Procura · archiviati maltrattamenti": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per maltrattamenti in famiglia archiviati",
    note: "Archiviazione in Procura; non equivale a una dichiarazione d'innocenza né a un giudizio sul caso.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Procura · avvio azione violenza sessuale": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per violenza sessuale con azione penale iniziata",
    note: "Esito amministrativo del procedimento; non è un conteggio di colpevoli o condanne.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Procura · archiviati violenza sessuale": {
    source: "Istat, procedimenti definiti in Procura",
    sourceUrl: ISTAT_PROSECUTOR_PAGE,
    period: "Serie annuale 2012–2018",
    unit: "procedimenti per anno",
    population: "Procedimenti per violenza sessuale archiviati",
    note: "Archiviazione in Procura; non equivale a una dichiarazione d'innocenza né a un giudizio sul caso.",
    aggregation: "sum",
    comparison: "annual",
  },
  "Figli ospitati · Case rifugio": {
    source: "Istat, Case rifugio e strutture residenziali",
    sourceUrl: ISTAT_SHELTER_PAGE,
    period: "Anni 2023–2024",
    unit: "minori accolti per anno",
    population: "Figli delle donne vittime di violenza accolte in Case rifugio",
    note: "La fonte riporta 2.875 nel 2023 e 3.013 nel 2024; sono figli accolti con le donne, non minori senza genitore.",
    aggregation: "latest",
    comparison: "annual",
  },
  "Minori vittime · strutture non spec.": {
    source: "Istat, Case rifugio e strutture residenziali",
    sourceUrl: ISTAT_SHELTER_PAGE,
    period: "Dato al 1° gennaio 2024",
    unit: "minori ospiti",
    population: "Minori vittime di violenza ospiti in strutture residenziali non specializzate",
    note: "La fonte non specifica qui se il genitore sia ospitato insieme al minore; il dato non va interpretato come minori soli.",
    aggregation: "latest",
    comparison: "none",
  },
  "Servizi residenziali · 31/12": {
    source: "Ministero del Lavoro e delle Politiche Sociali, SIOSS 2024",
    sourceUrl: SIOSS_2024_PAGE,
    period: "Dato al 31 dicembre 2024",
    unit: "minorenni presenti",
    population: "Minorenni accolti nei servizi residenziali; include i minori stranieri non accompagnati",
    note: "Minori temporaneamente allontanati dalla famiglia di origine; dato generale sui servizi sociali, non specifico della violenza domestica. La fonte non misura la presenza di un genitore nella struttura.",
    aggregation: "latest",
    comparison: "none",
  },
  "Servizi residenziali · anno": {
    source: "Ministero del Lavoro e delle Politiche Sociali, SIOSS 2024",
    sourceUrl: SIOSS_2024_PAGE,
    period: "Nel corso del 2024",
    unit: "minorenni accolti nell'anno",
    population: "Minorenni accolti nei servizi residenziali; include i minori stranieri non accompagnati",
    note: "Dato annuale generale sui servizi sociali, non specifico della violenza domestica. La fonte non misura la presenza di un genitore nella struttura.",
    aggregation: "latest",
    comparison: "none",
  },
  "Servizi residenziali · 31/12 no MSNA": {
    source: "Ministero del Lavoro e delle Politiche Sociali, SIOSS 2024",
    sourceUrl: SIOSS_2024_PAGE,
    period: "Dato al 31 dicembre 2024",
    unit: "minorenni presenti",
    population: "Minorenni accolti nei servizi residenziali, esclusi i minori stranieri non accompagnati",
    note: "Dato generale sui servizi sociali, non specifico della violenza domestica; non misura la presenza di un genitore nella struttura.",
    aggregation: "latest",
    comparison: "none",
  },
  "Servizi residenziali · anno no MSNA": {
    source: "Ministero del Lavoro e delle Politiche Sociali, SIOSS 2024",
    sourceUrl: SIOSS_2024_PAGE,
    period: "Nel corso del 2024",
    unit: "minorenni accolti nell'anno",
    population: "Minorenni accolti nei servizi residenziali, esclusi i minori stranieri non accompagnati",
    note: "Dato annuale generale sui servizi sociali, non specifico della violenza domestica; non misura la presenza di un genitore nella struttura.",
    aggregation: "latest",
    comparison: "none",
  },
};

const OFFICIAL_SERIES: Record<string, Record<number, number>> = {
  "Omicidi commessi": {
    2015: 475,
    2016: 408,
    2017: 378,
    2018: 361,
    2019: 321,
    2020: 287,
    2021: 311,
    2022: 328,
    2023: 340,
    2024: 319,
  },
  "Vittime di sesso femminile": {
    2015: 145,
    2016: 152,
    2017: 132,
    2018: 142,
    2019: 113,
    2020: 119,
    2021: 123,
    2022: 130,
    2023: 120,
    2024: 113,
  },
  "Vittime di sesso maschile": {
    2015: 330,
    2016: 256,
    2017: 246,
    2018: 219,
    2019: 208,
    2020: 168,
    2021: 188,
    2022: 198,
    2023: 220,
    2024: 206,
  },
  "Violenza fisica/sessuale 5a · IT 16-70": {
    2014: 11.2,
    2025: 11,
  },
  "Violenza fisica/sessuale 5a · straniere 16-70": {
    2014: 12.4,
    2025: 7.2,
  },
  "Violenza fisica 5a · IT 16-70": {
    2014: 6.8,
    2025: 6.1,
  },
  "Violenza fisica 5a · straniere 16-70": {
    2014: 9.3,
    2025: 4.6,
  },
  "Violenza sessuale 5a · IT 16-70": {
    2014: 6.4,
    2025: 7.3,
  },
  "Violenza sessuale 5a · straniere 16-70": {
    2014: 6,
    2025: 4.1,
  },
  "Spesa · Centri antiviolenza": {
    2020: 11594202,
    2021: 12904363,
    2022: 13188137,
  },
  "Spesa · Case rifugio": {
    2020: 8414389,
    2021: 10914851,
    2022: 6663562,
  },
  "Spesa · Residenziali minori": {
    2020: 658995159,
    2021: 699539574,
    2022: 741033078,
  },
  "Spesa · Area minori/famiglie": {
    2020: 2898135879,
    2021: 3160609212,
    2022: 3308600008,
  },
  "Fondi ripartiti · Centri antiviolenza": {
    2022: 15000000,
  },
  "Fondi ripartiti · Case rifugio": {
    2022: 15000000,
  },
  "Violenza fis/sess 5a · partner/ex · IT": {
    2014: 4.7,
    2025: 3.9,
  },
  "Violenza fis/sess 5a · non partner · IT": {
    2014: 7.8,
    2025: 8.7,
  },
  "Violenza fis/sess 5a · partner/ex · straniere": {
    2014: 6.9,
    2025: 3.6,
  },
  "Violenza fis/sess 5a · non partner · straniere": {
    2014: 7,
    2025: 4.2,
  },
  "Violenza fisica o sessuale · IT": { 2025: 31.9 },
  "Violenza fisica o sessuale · straniere": { 2025: 27.4 },
  "Violenza fisica · IT": { 2025: 18.8 },
  "Violenza fisica · straniere": { 2025: 19.7 },
  "Violenza sessuale · IT": { 2025: 23.4 },
  "Violenza sessuale · straniere": { 2025: 17.8 },
  "Violenza psicologica · IT": { 2025: 17.9 },
  "Violenza psicologica · straniere": { 2025: 16.9 },
  "Violenza economica · IT": { 2025: 6.6 },
  "Violenza economica · straniere": { 2025: 8.3 },
  "Stalking · IT": { 2025: 15.5 },
  "Stalking · straniere": { 2025: 8.9 },
  "Episodio molto grave · partner/ex": { 2025: 49.56 },
  "Episodio molto grave · non partner": { 2025: 25.19 },
  "Quota denunciata · partner/ex 5a": { 2025: 10.51 },
  "Violenza assistita nell'infanzia": { 2025: 10.4 },
  "Detenuti · percosse": {
    2010: 212,
    2011: 218,
    2012: 208,
    2013: 232,
    2014: 177,
    2015: 188,
    2016: 191,
    2017: 226,
    2018: 236,
    2019: 252,
    2020: 240,
    2021: 239,
    2022: 265,
    2023: 305,
    2024: 337,
    2025: 357,
  },
  "Detenuti · maltrattamenti famiglia": {
    2010: 1534,
    2011: 1557,
    2012: 1610,
    2013: 1851,
    2014: 1738,
    2015: 1741,
    2016: 1945,
    2017: 2362,
    2018: 2835,
    2019: 3542,
    2020: 3524,
    2021: 4054,
    2022: 4771,
    2023: 5765,
    2024: 6523,
    2025: 7251,
  },
  "Detenuti · stalking": {
    2010: 398,
    2011: 399,
    2012: 462,
    2013: 627,
    2014: 573,
    2015: 588,
    2016: 702,
    2017: 968,
    2018: 1155,
    2019: 1356,
    2020: 1321,
    2021: 1621,
    2022: 1827,
    2023: 2366,
    2024: 2696,
    2025: 3046,
  },
  "Detenuti · violenza sessuale": {
    2010: 3658,
    2011: 3600,
    2012: 3498,
    2013: 3350,
    2014: 3153,
    2015: 3006,
    2016: 3036,
    2017: 3215,
    2018: 3373,
    2019: 3656,
    2020: 3111,
    2021: 3461,
    2022: 3631,
    2023: 3988,
    2024: 4123,
    2025: 4305,
  },
  "Procura · avvio azione stalking": {
    2012: 5615,
    2013: 6644,
    2014: 8338,
    2015: 8041,
    2016: 7769,
    2017: 8516,
    2018: 9470,
  },
  "Procura · archiviati stalking": {
    2012: 5636,
    2013: 6570,
    2014: 7124,
    2015: 7692,
    2016: 9141,
    2017: 9937,
    2018: 11291,
  },
  "Procura · avvio azione maltrattamenti": {
    2012: 6867,
    2013: 7595,
    2014: 9229,
    2015: 9034,
    2016: 9390,
    2017: 10302,
    2018: 12035,
  },
  "Procura · archiviati maltrattamenti": {
    2012: 10344,
    2013: 10466,
    2014: 11957,
    2015: 12271,
    2016: 13528,
    2017: 14422,
    2018: 16431,
  },
  "Procura · avvio azione violenza sessuale": {
    2012: 3054,
    2013: 3067,
    2014: 3087,
    2015: 3094,
    2016: 2932,
    2017: 3148,
    2018: 3434,
  },
  "Procura · archiviati violenza sessuale": {
    2012: 2765,
    2013: 2733,
    2014: 2882,
    2015: 2792,
    2016: 2823,
    2017: 2956,
    2018: 3046,
  },
  "Figli ospitati · Case rifugio": {
    2023: 2875,
    2024: 3013,
  },
  "Minori vittime · strutture non spec.": { 2024: 1399 },
  "Servizi residenziali · 31/12": { 2024: 30237 },
  "Servizi residenziali · anno": { 2024: 38139 },
  "Servizi residenziali · 31/12 no MSNA": { 2024: 20592 },
  "Servizi residenziali · anno no MSNA": { 2024: 25033 },
};

export const OFFICIAL_METRICS = Object.keys(OFFICIAL_SERIES);

const allYears = Array.from(
  new Set(Object.values(OFFICIAL_SERIES).flatMap((series) => Object.keys(series).map(Number)))
).sort((a, b) => a - b);

export const OFFICIAL_DATA: DataRecord[] = allYears.map((year) => {
  const raw: Record<string, Scalar> = {
    ID: `IT-${year}`,
    Anno: year,
    Titolo: `Italia · ${year}`,
    Categoria: "Fonti ufficiali",
    Data: String(year),
  };
  OFFICIAL_METRICS.forEach((field) => {
    const value = OFFICIAL_SERIES[field][year];
    if (value !== undefined) raw[field] = value;
  });
  const femaleVictims = OFFICIAL_SERIES["Vittime di sesso femminile"][year] ?? 0;
  raw.Valore = femaleVictims;
  return {
    id: `IT-${year}`,
    title: `Italia · ${year}`,
    category: "Fonti ufficiali",
    value: femaleVictims,
    date: String(year),
    summary: "Record annuale con indicatori provenienti da fonti e rilevazioni distinte.",
    raw,
  };
});

const officialRecordKeys = new Set(
  OFFICIAL_DATA.map((record) => `${record.id}\u0000${record.title}\u0000${record.date}`)
);

export function isOfficialDataRecord(record: DataRecord): boolean {
  return officialRecordKeys.has(`${record.id}\u0000${record.title}\u0000${record.date}`);
}

export function filterPersonalDataRecords(records: DataRecord[]): DataRecord[] {
  return records.filter((record) => !isOfficialDataRecord(record));
}

export function getRecordYear(record: DataRecord): number | null {
  const rawYear = record.raw.Anno;
  if (typeof rawYear === "number" && rawYear >= 1000 && rawYear <= 9999) return rawYear;
  const rawDate = String(rawYear ?? record.date ?? "");
  const match = rawDate.match(/\b(19\d{2}|20\d{2})\b/);
  return match ? Number(match[1]) : null;
}

export function getMetricValue(record: DataRecord, field: string): number | null {
  const value = record.raw[field];
  if (typeof value === "number") return value;
  return field === "Valore" ? record.value : null;
}

export function summarizeMetric(
  records: DataRecord[],
  metric: string,
  info?: MetricInfo
) {
  const ordered = records
    .filter((record) => getRecordYear(record) !== null && getMetricValue(record, metric) !== null)
    .sort((a, b) => getRecordYear(a)! - getRecordYear(b)!);
  const latest = ordered[ordered.length - 1];
  const previous = ordered[ordered.length - 2];
  const latestValue = latest ? getMetricValue(latest, metric) : null;
  const previousValue = previous ? getMetricValue(previous, metric) : null;
  const latestYear = latest ? getRecordYear(latest) : null;
  const previousYear = previous ? getRecordYear(previous) : null;
  const canCompare =
    info?.comparison === "survey-rounds"
      ? ordered.length >= 2
      : info?.comparison === "none"
        ? false
        : latestYear !== null && previousYear === latestYear - 1;
  const change =
    canCompare && latestValue !== null && previousValue !== null
      ? latestValue - previousValue
      : null;

  return {
    total:
      info?.aggregation === "latest"
        ? latestValue ?? 0
        : ordered.reduce((sum, record) => sum + (getMetricValue(record, metric) ?? 0), 0),
    latestYear,
    latestValue,
    previousYear,
    change,
    changePercent:
      change !== null && previousValue && !info?.percentage
        ? (change / previousValue) * 100
        : null,
  };
}
