import type { DataCityAssistantSuggestion } from "../../../server/data-insight";
import type { DataCitySource, DataCitySourceMapping } from "./dataCityImport";
import {
  filterPersonalDataRecords,
  type DataRecord,
  type Scalar,
} from "./dataRealityData";

type PoliticalGroup = {
  label: string;
  officialName: string;
  seatsByYear: Record<number, number>;
};

const POLITICAL_GROUPS: PoliticalGroup[] = [
  {
    label: "AN · Alleanza Nazionale",
    officialName: "ALLEANZA NAZIONALE (AN)",
    seatsByYear: { 2006: 72, 2007: 68 },
  },
  {
    label: "AVS · Alleanza Verdi e Sinistra",
    officialName: "ALLEANZA VERDI E SINISTRA (AVS)",
    seatsByYear: { 2022: 12, 2023: 11, 2024: 10, 2025: 10 },
  },
  {
    label: "AP-CPE-NCD-NCI · Alternativa Popolare",
    officialName:
      "ALTERNATIVA POPOLARE-CENTRISTI PER L'EUROPA-NCD-NOI CON L'ITALIA (AP-CPE-NCD-NCI)",
    seatsByYear: { 2013: 29, 2014: 34, 2015: 31, 2016: 26, 2017: 22 },
  },
  {
    label: "MDP-LU · Articolo 1 - Liberi e Uguali",
    officialName:
      "ARTICOLO 1-MOVIMENTO DEMOCRATICO E PROGRESSISTA-LIBERI E UGUALI (MDP-LU)",
    seatsByYear: { 2017: 44 },
  },
  {
    label: "AZ-PER-RE · Azione",
    officialName:
      "AZIONE-POPOLARI EUROPEISTI RIFORMATORI-RENEW EUROPE (AZ-PER-RE)",
    seatsByYear: { 2022: 21, 2023: 12, 2024: 10, 2025: 10 },
  },
  {
    label: "CI · Civici e Innovatori",
    officialName: "CIVICI E INNOVATORI (CI)",
    seatsByYear: { 2013: 26, 2014: 25, 2015: 23, 2016: 17 },
  },
  {
    label: "COM.IT. · Comunisti Italiani",
    officialName: "COMUNISTI ITALIANI (COM.IT.)",
    seatsByYear: { 2006: 16, 2007: 17 },
  },
  {
    label: "CI · Coraggio Italia",
    officialName: "CORAGGIO ITALIA (CI)",
    seatsByYear: { 2021: 21 },
  },
  {
    label: "DCA-NPSI · DCA - Nuovo PSI",
    officialName:
      "DCA-DEMOCRAZIA CRISTIANA PER LE AUTONOMIE-NUOVO PSI (DCA-NPSI)",
    seatsByYear: { 2006: 6, 2007: 6 },
  },
  {
    label: "DES-CD · Democrazia Solidale",
    officialName: "DEMOCRAZIA SOLIDALE - CENTRO DEMOCRATICO (DES-CD)",
    seatsByYear: { 2013: 20, 2014: 13, 2015: 13, 2016: 13, 2017: 12 },
  },
  {
    label: "FI · Forza Italia (2006)",
    officialName: "FORZA ITALIA (FI)",
    seatsByYear: { 2006: 133, 2007: 133 },
  },
  {
    label: "FI · Forza Italia - Berlusconi",
    officialName: "FORZA ITALIA - BERLUSCONI PRESIDENTE (FI)",
    seatsByYear: { 2018: 105, 2019: 97, 2020: 91, 2021: 79 },
  },
  {
    label: "FI-PPE · Forza Italia - PPE",
    officialName: "FORZA ITALIA - BERLUSCONI PRESIDENTE - PPE (FI-PPE)",
    seatsByYear: { 2022: 44, 2023: 44, 2024: 48, 2025: 52 },
  },
  {
    label: "FI-PDL · Forza Italia - PdL",
    officialName:
      "FORZA ITALIA - IL POPOLO DELLA LIBERTA' - BERLUSCONI PRESIDENTE (FI-PDL)",
    seatsByYear: { 2013: 67, 2014: 70, 2015: 55, 2016: 50, 2017: 56 },
  },
  {
    label: "FDI · Fratelli d'Italia",
    officialName: "FRATELLI D'ITALIA (FDI)",
    seatsByYear: {
      2018: 32,
      2019: 35,
      2020: 33,
      2021: 37,
      2022: 118,
      2023: 118,
      2024: 117,
      2025: 116,
    },
  },
  {
    label: "FDI-AN · Fratelli d'Italia - AN",
    officialName: "FRATELLI D'ITALIA-ALLEANZA NAZIONALE (FDI-AN)",
    seatsByYear: { 2013: 9, 2014: 9, 2015: 8, 2016: 11, 2017: 12 },
  },
  {
    label: "FLPTP · Futuro e Libertà",
    officialName: "FUTURO E LIBERTA' PER IL TERZO POLO (FLPTP)",
    seatsByYear: { 2010: 32, 2011: 25, 2012: 25 },
  },
  {
    label: "IDV · Italia dei Valori",
    officialName: "ITALIA DEI VALORI (IDV)",
    seatsByYear: {
      2006: 19,
      2007: 17,
      2008: 28,
      2009: 24,
      2010: 22,
      2011: 21,
      2012: 16,
    },
  },
  {
    label: "IV-CR · Italia Viva - Casa Riformista",
    officialName: "ITALIA VIVA-CASA RIFORMISTA (IV-CR)",
    seatsByYear: { 2023: 9, 2024: 7, 2025: 6 },
  },
  {
    label: "IV-IC'E' · Italia Viva - Italia c'è",
    officialName: "ITALIA VIVA-ITALIA C'E' (IV-IC'E')",
    seatsByYear: { 2019: 29, 2020: 30, 2021: 29 },
  },
  {
    label: "LEGA · Lega - Salvini Premier",
    officialName: "LEGA - SALVINI PREMIER (LEGA)",
    seatsByYear: {
      2018: 125,
      2019: 125,
      2020: 130,
      2021: 133,
      2022: 66,
      2023: 66,
      2024: 65,
      2025: 62,
    },
  },
  {
    label: "LNA · Lega Nord - Autonomie",
    officialName:
      "LEGA NORD E AUTONOMIE - LEGA DEI POPOLI - NOI CON SALVINI (LNA)",
    seatsByYear: { 2013: 20, 2014: 20, 2015: 16, 2016: 19, 2017: 22 },
  },
  {
    label: "LNP · Lega Nord - Padania",
    officialName: "LEGA NORD PADANIA (LNP)",
    seatsByYear: {
      2006: 23,
      2007: 22,
      2008: 60,
      2009: 60,
      2010: 59,
      2011: 59,
      2012: 58,
    },
  },
  {
    label: "LEU-ART 1-SI · Liberi e Uguali",
    officialName: "LIBERI E UGUALI-ARTICOLO 1-SINISTRA ITALIANA (LEU-ART 1-SI)",
    seatsByYear: { 2018: 14, 2019: 12, 2020: 12, 2021: 12 },
  },
  {
    label: "Misto · non partito",
    officialName: "MISTO (MISTO)",
    seatsByYear: {
      2006: 16,
      2007: 27,
      2008: 18,
      2009: 31,
      2010: 41,
      2011: 45,
      2012: 65,
      2013: 23,
      2014: 25,
      2015: 62,
      2016: 55,
      2017: 60,
      2018: 22,
      2019: 27,
      2020: 50,
      2021: 66,
      2022: 9,
      2023: 9,
      2024: 13,
      2025: 14,
    },
  },
  {
    label: "M5S · Movimento 5 Stelle",
    officialName: "MOVIMENTO 5 STELLE (M5S)",
    seatsByYear: {
      2013: 106,
      2014: 101,
      2015: 91,
      2016: 91,
      2017: 88,
      2018: 220,
      2019: 216,
      2020: 191,
      2021: 158,
      2022: 52,
      2023: 52,
      2024: 50,
      2025: 49,
    },
  },
  {
    label: "NCI-SCPI-MAIE · Noi con l'Italia",
    officialName:
      "NOI CON L'ITALIA-SCELTA CIVICA PER L'ITALIA-MAIE (NCI-SCPI-MAIE)",
    seatsByYear: { 2016: 16, 2017: 15 },
  },
  {
    label: "NM · Noi Moderati",
    officialName:
      "NOI MODERATI (NOI CON L'ITALIA, CORAGGIO ITALIA, UDC E ITALIA AL CENTRO)-MAIE-CENTRO POPOLARE (NM(N-C-U-I)M-CP)",
    seatsByYear: { 2022: 9, 2023: 10, 2024: 10, 2025: 9 },
  },
  {
    label: "PD · Partito Democratico",
    officialName: "PARTITO DEMOCRATICO (PD)",
    seatsByYear: {
      2008: 218,
      2009: 209,
      2010: 206,
      2011: 206,
      2012: 204,
      2013: 293,
      2014: 307,
      2015: 300,
      2016: 301,
      2017: 282,
      2018: 111,
      2019: 88,
      2020: 92,
      2021: 94,
    },
  },
  {
    label: "PD-IDP · Partito Democratico",
    officialName:
      "PARTITO DEMOCRATICO - ITALIA DEMOCRATICA E PROGRESSISTA (PD-IDP)",
    seatsByYear: { 2022: 69, 2023: 69, 2024: 70, 2025: 70 },
  },
  {
    label: "PD-U · Partito Democratico - Ulivo",
    officialName: "PARTITO DEMOCRATICO-L'ULIVO (PD-U)",
    seatsByYear: { 2006: 218, 2007: 196 },
  },
  {
    label: "POP-UDEUR · Popolari-UDEUR",
    officialName: "POPOLARI-UDEUR (POP-UDEUR)",
    seatsByYear: { 2006: 14, 2007: 14 },
  },
  {
    label: "PDL · Popolo della Libertà",
    officialName: "POPOLO DELLA LIBERTA' (PDL)",
    seatsByYear: { 2008: 272, 2009: 270, 2010: 235, 2011: 212, 2012: 205 },
  },
  {
    label: "PT · Popolo e Territorio",
    officialName:
      "POPOLO E TERRITORIO (NOI SUD-LIBERTA' ED AUTONOMIA, POPOLARI D'ITALIA DOMANI-PID, MOVIMENTO DI RESPONSABILITA' NAZIONALE-MRN, AZIONE POPOLARE, ALLEANZA DI CENTRO-ADC, INTESA POPOLARE) (PT)",
    seatsByYear: { 2011: 23, 2012: 20 },
  },
  {
    label: "RC-SE · Rifondazione Comunista",
    officialName: "RIFONDAZIONE COMUNISTA - SINISTRA EUROPEA (RC-SE)",
    seatsByYear: { 2006: 41, 2007: 40 },
  },
  {
    label: "SDPSE · Sinistra Democratica",
    officialName: "SINISTRA DEMOCRATICA. PER IL SOCIALISMO EUROPEO (SDPSE)",
    seatsByYear: { 2007: 20 },
  },
  {
    label: "SI-SEL-POS-LU · Sinistra Italiana",
    officialName:
      "SINISTRA ITALIANA - SINISTRA ECOLOGIA LIBERTA' - POSSIBILE - LIBERI E UGUALI (SI-SEL-POS-LU)",
    seatsByYear: { 2013: 37, 2014: 26, 2015: 31, 2016: 31, 2017: 17 },
  },
  {
    label: "SOCRAD-RNP · Socialisti e Radicali",
    officialName: "SOCIALISTI E RADICALI-RNP (SOCRAD-RNP)",
    seatsByYear: { 2006: 18, 2007: 17 },
  },
  {
    label: "UDC · Unione dei Democratici Cristiani",
    officialName:
      "UDC (UNIONE DEI DEMOCRATICI CRISTIANI E DEI DEMOCRATICI DI CENTRO) (UDC)",
    seatsByYear: { 2006: 38, 2007: 38 },
  },
  {
    label: "UDCPTP · Unione di Centro",
    officialName: "UNIONE DI CENTRO PER IL TERZO POLO (UDCPTP)",
    seatsByYear: { 2008: 34, 2009: 36, 2010: 35, 2011: 38, 2012: 37 },
  },
  {
    label: "VERDI · Verdi",
    officialName: "VERDI (VERDI)",
    seatsByYear: { 2006: 16, 2007: 15 },
  },
];

const YEARS = Array.from({ length: 20 }, (_, index) => 2006 + index);
const CATEGORY = "Composizione dei gruppi parlamentari";
const METRIC_PREFIX = "Seggi Camera · ";
const SUMMARY =
  "Fotografia della composizione dei gruppi parlamentari della Camera dei deputati al 31 dicembre di ogni anno, dal 2006 al 2025. Ogni corsia rappresenta una denominazione ufficiale di gruppo; ogni edificio un anno. I valori sono iscritti al gruppo, non risultati elettorali. Gli anni senza rappresentanza sono indicati con zero.";

export const POLITICAL_TEST_METRICS = POLITICAL_GROUPS.map(
  group => `${METRIC_PREFIX}${group.label}`
);

export const POLITICAL_TEST_GROUP_OFFICIAL_NAMES: Record<string, string> =
  Object.fromEntries(
    POLITICAL_GROUPS.map(group => [
      `${METRIC_PREFIX}${group.label}`,
      group.officialName,
    ])
  );

export const POLITICAL_TEST_SOURCE: DataCitySource = {
  name: "Camera dei deputati · gruppi parlamentari 2006–2025",
  url: "https://dati.camera.it/sparql",
};

function legislatureForYear(year: number): string {
  if (year <= 2007) return "XV";
  if (year <= 2012) return "XVI";
  if (year <= 2017) return "XVII";
  if (year <= 2021) return "XVIII";
  return "XIX";
}

export const POLITICAL_TEST_DATA: DataRecord[] = YEARS.map(year => {
  const id = `TEST-PARTY-HISTORY-${year}`;
  const values: Record<string, Scalar> = Object.fromEntries(
    POLITICAL_GROUPS.map(group => [
      `${METRIC_PREFIX}${group.label}`,
      group.seatsByYear[year] ?? 0,
    ])
  );
  const total = POLITICAL_GROUPS.reduce(
    (sum, group) => sum + (group.seatsByYear[year] ?? 0),
    0
  );
  const title = `Camera dei deputati · ${year}`;
  const raw: Record<string, Scalar> = {
    ID: id,
    Anno: year,
    Data: String(year),
    Titolo: title,
    Categoria: CATEGORY,
    Fonte: POLITICAL_TEST_SOURCE.name,
    Legislatura: legislatureForYear(year),
    ...values,
  };
  return {
    id,
    title,
    category: CATEGORY,
    value: total,
    date: String(year),
    summary: SUMMARY,
    raw,
  };
});

export const POLITICAL_TEST_SUGGESTION: DataCityAssistantSuggestion = {
  provider: "camera-open-data",
  summary: SUMMARY,
  yearColumn: "Anno",
  titleColumn: "Titolo",
  categoryColumn: "Categoria",
  geographyColumn: null,
  filterColumns: ["Legislatura"],
  metricColumns: [...POLITICAL_TEST_METRICS],
  unit: "deputati iscritti ai gruppi parlamentari",
  aggregation: "latest",
  comparison: "annual",
  measureKind: "count",
  notes: [
    "Fonte: Camera dei deputati, dati aperti sui gruppi parlamentari; query sui dati Linked Open Data al 31 dicembre di ciascun anno.",
    "Attribuzione mantenuta. I dati sono distribuiti con licenza Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0).",
    "I gruppi non ancora costituiti o senza iscritti in un anno sono valorizzati a zero. Il Gruppo Misto è un gruppo parlamentare e non un partito.",
    "Il totale può essere inferiore ai seggi previsti per la Camera in presenza di posti vacanti. Le denominazioni cambiano con le legislature e non sono state fuse arbitrariamente.",
  ],
  records: POLITICAL_TEST_DATA.map(record => ({
    year: Number(record.date),
    title: record.title,
    category: record.category,
    values: Object.fromEntries(
      POLITICAL_TEST_METRICS.flatMap(metric => {
        const value = record.raw[metric];
        return typeof value === "number" ? [[metric, value]] : [];
      })
    ),
    evidence: SUMMARY,
  })),
};

export const POLITICAL_TEST_MAPPING: DataCitySourceMapping = {
  source: POLITICAL_TEST_SOURCE,
  suggestion: POLITICAL_TEST_SUGGESTION,
};

export function isPoliticalTestRecord(record: DataRecord): boolean {
  return record.id.startsWith("TEST-PARTY-");
}

export function filterPersistableDataCityRecords(
  records: DataRecord[]
): DataRecord[] {
  return filterPersonalDataRecords(records).filter(
    record => !isPoliticalTestRecord(record)
  );
}
