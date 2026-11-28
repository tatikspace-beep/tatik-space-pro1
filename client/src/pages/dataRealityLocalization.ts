import type { DataRecord, MetricInfo } from "./dataRealityData";
import { localizeDataCityUiCopy } from "./dataCityUiTranslations";

const englishMetricLabels: Record<string, string> = {
  Legislatura: "Legislature",
  "Omicidi commessi": "Intentional homicides",
  "Vittime di sesso femminile": "Female homicide victims",
  "Vittime di sesso maschile": "Male homicide victims",
  "Violenza fisica/sessuale 5a · IT 16-70": "Physical or sexual violence in the past 5 years · Italian women aged 16–70",
  "Violenza fisica/sessuale 5a · straniere 16-70": "Physical or sexual violence in the past 5 years · foreign women aged 16–70",
  "Violenza fisica 5a · IT 16-70": "Physical violence in the past 5 years · Italian women aged 16–70",
  "Violenza fisica 5a · straniere 16-70": "Physical violence in the past 5 years · foreign women aged 16–70",
  "Violenza sessuale 5a · IT 16-70": "Sexual violence in the past 5 years · Italian women aged 16–70",
  "Violenza sessuale 5a · straniere 16-70": "Sexual violence in the past 5 years · foreign women aged 16–70",
  "Spesa · Centri antiviolenza": "Spending · Anti-violence centres",
  "Spesa · Case rifugio": "Spending · Shelters",
  "Spesa · Residenziali minori": "Spending · Residential services for children",
  "Spesa · Area minori/famiglie": "Spending · Children and families",
  "Fondi ripartiti · Centri antiviolenza": "Allocated funding · Anti-violence centres",
  "Fondi ripartiti · Case rifugio": "Allocated funding · Shelters",
  "Violenza fis/sess 5a · partner/ex · IT": "Physical or sexual violence in the past 5 years · current or former partner · Italian women",
  "Violenza fis/sess 5a · non partner · IT": "Physical or sexual violence in the past 5 years · non-partner · Italian women",
  "Violenza fis/sess 5a · partner/ex · straniere": "Physical or sexual violence in the past 5 years · current or former partner · foreign women",
  "Violenza fis/sess 5a · non partner · straniere": "Physical or sexual violence in the past 5 years · non-partner · foreign women",
  "Violenza fisica o sessuale · IT": "Physical or sexual violence · Italian women",
  "Violenza fisica o sessuale · straniere": "Physical or sexual violence · foreign women",
  "Violenza fisica · IT": "Physical violence · Italian women",
  "Violenza fisica · straniere": "Physical violence · foreign women",
  "Violenza sessuale · IT": "Sexual violence · Italian women",
  "Violenza sessuale · straniere": "Sexual violence · foreign women",
  "Violenza psicologica · IT": "Psychological violence · Italian women",
  "Violenza psicologica · straniere": "Psychological violence · foreign women",
  "Violenza economica · IT": "Economic violence · Italian women",
  "Violenza economica · straniere": "Economic violence · foreign women",
  "Stalking · IT": "Stalking · Italian women",
  "Stalking · straniere": "Stalking · foreign women",
  "Episodio molto grave · partner/ex": "Very serious incident · current or former partner",
  "Episodio molto grave · non partner": "Very serious incident · non-partner",
  "Quota denunciata · partner/ex 5a": "Share reported to police · current or former partner · past 5 years",
  "Violenza assistita nell'infanzia": "Witnessing violence in childhood",
  "Detenuti · percosse": "Prison population · assault",
  "Detenuti · maltrattamenti famiglia": "Prison population · domestic abuse",
  "Detenuti · stalking": "Prison population · stalking",
  "Detenuti · violenza sessuale": "Prison population · sexual violence",
  "Procura · avvio azione stalking": "Prosecutors · prosecution started for stalking",
  "Procura · archiviati stalking": "Prosecutors · stalking cases archived",
  "Procura · avvio azione maltrattamenti": "Prosecutors · prosecution started for domestic abuse",
  "Procura · archiviati maltrattamenti": "Prosecutors · domestic abuse cases archived",
  "Procura · avvio azione violenza sessuale": "Prosecutors · prosecution started for sexual violence",
  "Procura · archiviati violenza sessuale": "Prosecutors · sexual violence cases archived",
  "Figli ospitati · Case rifugio": "Children accommodated · shelters",
  "Minori vittime · strutture non spec.": "Child victims · non-specialist facilities",
  "Servizi residenziali · 31/12": "Residential care services · 31 December",
  "Servizi residenziali · anno": "Residential care services · during the year",
  "Servizi residenziali · 31/12 no MSNA": "Residential care services · 31 December · excluding unaccompanied foreign minors",
  "Servizi residenziali · anno no MSNA": "Residential care services · during the year · excluding unaccompanied foreign minors",
};

const englishSources: Record<string, string> = {
  "Camera dei deputati · gruppi parlamentari 2006–2025": "Italian Chamber of Deputies · parliamentary groups 2006–2025",
  "Camera dei deputati, dati aperti sui gruppi parlamentari": "Italian Chamber of Deputies, open parliamentary-group data",
  "Ministero dell'Interno, Archivio storico delle elezioni": "Italian Ministry of the Interior, Historical Election Archive",
  "Ministero dell'Interno · Elezioni politiche 2022": "Italian Ministry of the Interior · 2022 general election",
  "Ministero dell'Interno": "Italian Ministry of the Interior",
  "Istat, Indagine sulla sicurezza delle donne": "Istat, Survey on women's safety",
  "Istat, Spesa dei Comuni per i servizi sociali": "Istat, municipal expenditure on social services",
  "DPCM 22 settembre 2022, riparto del Fondo per le pari opportunità": "Prime Ministerial Decree of 22 September 2022, allocation of the Equal Opportunities Fund",
  "Istat, Violenza contro le donne dall'infanzia all'età adulta": "Istat, violence against women from childhood to adulthood",
  "Istat, dati DAP": "Istat, Department of Prison Administration data",
  "Istat, procedimenti definiti in Procura": "Istat, proceedings concluded by public prosecutors",
  "Istat, Case rifugio e strutture residenziali": "Istat, shelters and residential facilities",
  "Ministero del Lavoro e delle Politiche Sociali, SIOSS 2024": "Italian Ministry of Labour and Social Policies, SIOSS 2024",
};

const englishPeriods: Record<string, string> = {
  "Serie annuale · composizione al 31 dicembre · 2006–2025": "Annual series · composition as of 31 December · 2006–2025",
  "Elezioni politiche · Camera dei deputati · 25 settembre 2022": "General election · Chamber of Deputies · 25 September 2022",
  "Serie annuale 2015–2024": "Annual series, 2015–2024",
  "Rilevazioni 2014 e 2025; esperienza nei cinque anni precedenti": "Survey rounds in 2014 and 2025; experiences in the previous five years",
  "Serie 2020–2022; ultima annualità disponibile 2022": "Series, 2020–2022; latest available year: 2022",
  "Annualità 2022; singola annualità verificata": "2022; single year verified",
  "Rilevazione 2025; esperienza nel corso della vita": "2025 survey; lifetime experience",
  "Rilevazione 2025; violenze nel corso della vita": "2025 survey; violence experienced over a lifetime",
  "Rilevazione 2025; ultimi cinque anni": "2025 survey; previous five years",
  "Rilevazione 2025; esperienza durante l'infanzia": "2025 survey; experiences during childhood",
  "Serie annuale 2010–2025; presenti in carcere": "Annual series, 2010–2025; people in prison",
  "Serie annuale 2012–2018": "Annual series, 2012–2018",
  "Anni 2023–2024": "2023–2024",
  "Dato al 1° gennaio 2024": "As of 1 January 2024",
  "Dato al 31 dicembre 2024": "As of 31 December 2024",
  "Nel corso del 2024": "During 2024",
};

const englishUnits: Record<string, string> = {
  "deputati iscritti ai gruppi parlamentari": "members assigned to parliamentary groups",
  "seggi alla Camera dei deputati": "seats in the Chamber of Deputies",
  "omicidi per anno": "homicides per year",
  "vittime per anno": "victims per year",
  "% di donne": "% of women",
  "euro per anno": "euros per year",
  "euro assegnati": "euros allocated",
  "% degli episodi": "% of incidents",
  "detenuti adulti": "adult prisoners",
  "procedimenti per anno": "proceedings per year",
  "minori accolti per anno": "children admitted per year",
  "minori ospiti": "children accommodated",
  "minorenni presenti": "minors in care",
  "minorenni accolti nell'anno": "minors admitted during the year",
};

const englishPopulations: Record<string, string> = {
  "Deputati della Camera iscritti a un gruppo al 31 dicembre di ciascun anno": "Chamber members assigned to a group on 31 December of each year",
  "Deputati eletti alla Camera nelle elezioni politiche 2022": "Members elected to the Chamber of Deputies in the 2022 general election",
  "Omicidi volontari consumati in Italia": "Completed intentional homicides in Italy",
  "Vittime di omicidio volontario di sesso femminile in Italia": "Female victims of intentional homicide in Italy",
  "Vittime di omicidio volontario di sesso maschile in Italia": "Male victims of intentional homicide in Italy",
  "Donne italiane di 16–70 anni": "Italian women aged 16–70",
  "Donne straniere di 16–70 anni": "Foreign women aged 16–70",
  "Spesa dei Comuni per i Centri antiviolenza, Italia": "Municipal spending on anti-violence centres in Italy",
  "Spesa dei Comuni per Case rifugio per vittime di violenza di genere, Italia": "Municipal spending on shelters for victims of gender-based violence in Italy",
  "Spesa comunale per strutture residenziali nell'area famiglia e minori, Italia": "Municipal spending on residential services for children and families in Italy",
  "Spesa totale dei Comuni per l'area famiglia e minori, Italia": "Total municipal spending on children and families in Italy",
  "Fondi statali ripartiti alle Regioni per Centri antiviolenza esistenti, Italia": "State funding allocated to regions for existing anti-violence centres in Italy",
  "Fondi statali ripartiti alle Regioni per Case rifugio esistenti, Italia": "State funding allocated to regions for existing shelters in Italy",
  "Donne italiane di 16–70 anni con partner attuale o precedente": "Italian women aged 16–70 with a current or former partner",
  "Donne italiane di 16–70 anni; autore non partner": "Italian women aged 16–70; perpetrator was not a partner",
  "Donne straniere di 16–70 anni con partner attuale o precedente": "Foreign women aged 16–70 with a current or former partner",
  "Donne straniere di 16–70 anni; autore non partner": "Foreign women aged 16–70; perpetrator was not a partner",
  "Donne italiane di 16–75 anni": "Italian women aged 16–75",
  "Donne straniere di 16–75 anni": "Foreign women aged 16–75",
  "Donne italiane di 16–75 anni con partner attuale o precedente": "Italian women aged 16–75 with a current or former partner",
  "Donne straniere di 16–75 anni con partner attuale o precedente": "Foreign women aged 16–75 with a current or former partner",
  "Episodi di violenza contro donne italiane, partner o ex partner": "Incidents of violence against Italian women by a current or former partner",
  "Episodi di violenza contro donne italiane, autore non partner": "Incidents of violence against Italian women by a non-partner",
  "Donne italiane e straniere di 16–75 anni": "Italian and foreign women aged 16–75",
  "Detenuti adulti presenti nelle carceri italiane per percosse": "Adult prisoners in Italy for assault",
  "Detenuti per maltrattamenti in famiglia o verso i fanciulli": "Prisoners for abuse within the family or of children",
  "Detenuti adulti presenti nelle carceri italiane per atti persecutori (stalking)": "Adult prisoners in Italy for stalking",
  "Detenuti adulti presenti nelle carceri italiane per delitti di violenza sessuale": "Adult prisoners in Italy for sexual violence offences",
  "Procedimenti per stalking con azione penale iniziata": "Stalking proceedings with prosecution initiated",
  "Procedimenti per stalking archiviati": "Stalking proceedings archived",
  "Procedimenti per maltrattamenti in famiglia con azione penale iniziata": "Domestic abuse proceedings with prosecution initiated",
  "Procedimenti per maltrattamenti in famiglia archiviati": "Domestic abuse proceedings archived",
  "Procedimenti per violenza sessuale con azione penale iniziata": "Sexual violence proceedings with prosecution initiated",
  "Procedimenti per violenza sessuale archiviati": "Sexual violence proceedings archived",
  "Figli delle donne vittime di violenza accolte in Case rifugio": "Children of women experiencing violence who are accommodated in shelters",
  "Minori vittime di violenza ospiti in strutture residenziali non specializzate": "Child victims of violence accommodated in non-specialist residential facilities",
  "Minorenni accolti nei servizi residenziali; include i minori stranieri non accompagnati": "Minors admitted to residential care services; includes unaccompanied foreign minors",
  "Minorenni accolti nei servizi residenziali, esclusi i minori stranieri non accompagnati": "Minors admitted to residential care services; excludes unaccompanied foreign minors",
};

const englishNotes: Record<string, string> = {
  "I seggi sono quelli attribuiti all'esito del voto del 25 settembre 2022, non la composizione parlamentare aggiornata.": "These seats were allocated after the 25 September 2022 election; they are not the current parliamentary composition.",
  "I 163 seggi fuori dalla coalizione di centrodestra comprendono anche gruppi autonomi e minoranze; non sono una singola coalizione.": "The 163 seats outside the centre-right coalition also include autonomous groups and minorities; they are not one single coalition.",
  "Seggi attribuiti all'esito del voto, non composizione parlamentare aggiornata. I 163 seggi fuori dal centrodestra comprendono anche gruppi autonomi e minoranze.": "Seats allocated after the election, not the current parliamentary composition. The 163 seats outside the centre-right also include autonomous groups and minorities.",
  "Non è una misura complessiva della violenza domestica.": "This is not a comprehensive measure of domestic violence.",
  "La serie non identifica da sola la relazione autore-vittima.": "The series alone does not identify the relationship between perpetrator and victim.",
  "Confronto 2014–2025 tra due rilevazioni, non serie annuale.": "Comparison of two survey rounds, 2014–2025; not an annual series.",
  "Spesa comunale registrata da Istat; non rappresenta necessariamente il costo complessivo sostenuto da tutti gli enti.": "Municipal spending recorded by Istat; it may not represent the total cost borne by all organisations.",
  "Spesa comunale classificata nell'area povertà, disagio adulti e senza dimora; non equivale al costo totale del sistema.": "Municipal spending classified under poverty, adult hardship and homelessness; it is not the total cost of the system.",
  "Include strutture comunali e rette o contributi per utenti di strutture private; non è specifica dei soli casi di violenza.": "Includes municipal facilities and fees or contributions for users of private facilities; it is not specific to violence cases.",
  "Comprende nidi e più interventi e servizi, non soltanto comunità o strutture residenziali; non sommare alle singole voci.": "Includes nurseries and several interventions and services, not only communities or residential facilities; do not add it to the individual items.",
  "Il DPCM assegna 15 milioni di euro ai Centri antiviolenza. È un finanziamento ripartito, non la spesa effettivamente sostenuta; non confrontare direttamente con la spesa comunale Istat.": "The decree allocates €15 million to anti-violence centres. This is allocated funding, not actual expenditure; do not compare it directly with Istat municipal spending.",
  "Il DPCM assegna 15 milioni di euro alle Case rifugio. È un finanziamento ripartito, non la spesa effettivamente sostenuta; non confrontare direttamente con la spesa comunale Istat.": "The decree allocates €15 million to shelters. This is allocated funding, not actual expenditure; do not compare it directly with Istat municipal spending.",
  "Per 100 donne con le stesse caratteristiche; non è un conteggio di denunce.": "Per 100 women with the same characteristics; this is not a count of police reports.",
  "Per 100 donne con le stesse caratteristiche; non sommare alle altre categorie di autore.": "Per 100 women with the same characteristics; do not add this to other perpetrator categories.",
  "Dato di indagine, non conteggio amministrativo di denunce.": "Survey result, not an administrative count of police reports.",
  "Dato di indagine; il denominatore è costituito da donne con le stesse caratteristiche.": "Survey result; the denominator is women with the same characteristics.",
  "Include stupro e tentato stupro; non sommare alle altre forme, che possono sovrapporsi.": "Includes rape and attempted rape; do not add it to other forms, which may overlap.",
  "Forma rilevata da partner ed ex partner; per 100 donne con le stesse caratteristiche.": "Reported by current or former partners; per 100 women with the same characteristics.",
  "Dato riferito a tutti gli autori; non identifica solo lo stalking in ambito domestico.": "Result covers all perpetrators; it does not identify stalking in domestic settings alone.",
  "Per 100 episodi dello stesso tipo; gravità auto-riferita, non diagnosi clinica di trauma.": "Per 100 incidents of the same type; severity is self-reported, not a clinical trauma diagnosis.",
  "Quota che le intervistate dichiarano di aver denunciato; non è il numero di denunce registrate.": "Share that respondents say they reported to the police; not the number of registered reports.",
  "Ha assistito a violenza verbale o fisica tra i genitori oppure a umiliazioni dei fratelli; non è un conteggio annuale di minori.": "Witnessed verbal or physical violence between parents, or humiliation of siblings; this is not an annual count of children.",
  "Stock rilevato annualmente; non equivale a condanne definitive né indica quante persone siano libere.": "Annual prison stock; it is not equivalent to final convictions and does not indicate how many people are free.",
  "Stock carcerario; le categorie di reato non identificano da sole vittime o relazione autore-vittima e non indicano quante persone siano libere.": "Prison stock; offence categories alone do not identify victims or perpetrator–victim relationships and do not indicate how many people are free.",
  "Esito amministrativo del procedimento; non è un conteggio di colpevoli o condanne.": "Administrative outcome of proceedings; not a count of perpetrators or convictions.",
  "Archiviazione in Procura; non equivale a una dichiarazione d'innocenza né a un giudizio sul caso.": "Case closure by the prosecutor's office; this is not a declaration of innocence or a judgment on the case.",
  "La fonte riporta 2.875 nel 2023 e 3.013 nel 2024; sono figli accolti con le donne, non minori senza genitore.": "The source reports 2,875 in 2023 and 3,013 in 2024; these are children accommodated with women, not children without a parent.",
  "La fonte non specifica qui se il genitore sia ospitato insieme al minore; il dato non va interpretato come minori soli.": "The source does not specify whether a parent is accommodated with the child; do not interpret this as a count of unaccompanied children.",
  "Minori temporaneamente allontanati dalla famiglia di origine; dato generale sui servizi sociali, non specifico della violenza domestica. La fonte non misura la presenza di un genitore nella struttura.": "Children temporarily separated from their family of origin; general social-services data, not specific to domestic violence. The source does not measure whether a parent is present in the facility.",
  "Dato annuale generale sui servizi sociali, non specifico della violenza domestica. La fonte non misura la presenza di un genitore nella struttura.": "Annual social-services data, not specific to domestic violence. The source does not measure whether a parent is present in the facility.",
  "Dato generale sui servizi sociali, non specifico della violenza domestica; non misura la presenza di un genitore nella struttura.": "General social-services data, not specific to domestic violence; it does not measure whether a parent is present in the facility.",
  "Dato annuale generale sui servizi sociali, non specifico della violenza domestica; non misura la presenza di un genitore nella struttura.": "Annual social-services data, not specific to domestic violence; it does not measure whether a parent is present in the facility.",
};

const englishOfficialSummary =
  "Annual record with indicators from distinct sources and survey rounds.";

export function localizeMetricLabel(field: string, language: string): string {
  if (language === "it") return field;
  if (field.startsWith("Seggi Camera · ")) {
    const label = field.slice("Seggi Camera · ".length);
    return localizeDataCityUiCopy(
      `Chamber seats · ${label === "Misto · non partito" ? "Misto · non-party group" : label}`,
      language
    );
  }
  return localizeDataCityUiCopy(englishMetricLabels[field] ?? field, language);
}

export function localizeMetricInfo(info: MetricInfo, language: string): MetricInfo {
  if (language === "it") return info;
  return {
    ...info,
    source: localizeDataCityUiCopy(englishSources[info.source] ?? info.source, language),
    period: localizeDataCityUiCopy(englishPeriods[info.period] ?? info.period, language),
    unit: localizeDataCityUiCopy(englishUnits[info.unit] ?? info.unit, language),
    population: localizeDataCityUiCopy(englishPopulations[info.population] ?? info.population, language),
    note: localizeDataCityUiCopy(englishNotes[info.note] ?? info.note, language),
  };
}

export function localizeCategory(category: string, language: string): string {
  if (language === "it") return category;
  if (category === "Fonti ufficiali") return localizeDataCityUiCopy("Official sources", language);
  if (category === "Composizione dei gruppi parlamentari") return localizeDataCityUiCopy("Parliamentary group composition", language);
  return localizeDataCityUiCopy(category, language);
}

export function localizeDimensionValue(field: string, value: string, language: string): string {
  if (language === "it") return value;
  if (field === "Schieramento") {
    if (value === "Maggioranza") return "Majority";
    if (value === "Opposizione") return "Opposition";
    if (value === "Opposizione e altri gruppi") return "Opposition and other groups";
  }
  if (field === "Coalizione") {
    if (value === "Coalizione di centrodestra") return "Centre-right coalition";
    if (value === "Forze non appartenenti al centrodestra") return "Forces outside the centre-right";
  }
  return value;
}

export function localizeOfficialRecord(record: DataRecord, language: string): DataRecord {
  if (language === "it" || !record.id.startsWith("IT-") || record.category !== "Fonti ufficiali") {
    return record;
  }
  const year = record.date || record.title.match(/\d{4}/)?.[0] || "";
  return {
    ...record,
    title: year ? `Italy · ${year}` : record.title,
    category: "Official sources",
    summary: record.summary === "Record annuale con indicatori provenienti da fonti e rilevazioni distinte."
      ? englishOfficialSummary
      : record.summary,
  };
}

export function localizePoliticalTestRecord(record: DataRecord, language: string): DataRecord {
  if (language === "it" || !record.id.startsWith("TEST-PARTY-")) return record;
  const year = record.date || record.title.match(/\d{4}/)?.[0] || "";
  const title = year ? `Chamber of Deputies · ${year}` : record.title;
  return {
    ...record,
    title,
    category: localizeCategory(record.category, language),
    summary: `Official snapshot of the Chamber of Deputies parliamentary groups on 31 December ${year}. Each lane is an official parliamentary group and each building is a year; zero indicates no group members recorded for that year. The Misto group is not a political party.`,
    raw: {
      ...record.raw,
      Titolo: title,
      Categoria: localizeCategory(record.category, language),
      Fonte: typeof record.raw.Fonte === "string"
        ? englishSources[record.raw.Fonte] ?? record.raw.Fonte
        : record.raw.Fonte,
    },
  };
}
