import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Eye, EyeOff, Minus, Plus, RotateCcw, Trash2, Upload, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Seo } from "@/components/Seo";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import type { DataCityAssistantSuggestion } from "../../../server/data-insight";
import {
  createDataCityDocumentRecords,
  createDataCitySample,
  mapDataCityTableRecords,
  namespaceDataCityRecords,
  type DataCitySource,
  type DataCitySourceMapping,
} from "./dataCityImport";
import {
  filterPersistableDataCityRecords,
  isPoliticalTestRecord,
  POLITICAL_TEST_DATA,
  POLITICAL_TEST_GROUP_OFFICIAL_NAMES,
  POLITICAL_TEST_MAPPING,
  POLITICAL_TEST_METRICS,
  POLITICAL_TEST_SOURCE,
  POLITICAL_TEST_SUGGESTION,
} from "./dataCityPoliticalDemo";
import {
  getMetricValue,
  getRecordYear,
  isOfficialDataRecord,
  OFFICIAL_DATA,
  OFFICIAL_METRIC_INFO,
  OFFICIAL_METRICS,
  OFFICIAL_SOURCE,
  OFFICIAL_SOURCE_PAGE,
  summarizeMetric,
  type DataRecord,
  type MetricInfo,
  type Scalar,
} from "./dataRealityData";
import {
  localizeCategory,
  localizeDimensionValue,
  localizeMetricInfo,
  localizeMetricLabel,
  localizeOfficialRecord,
  localizePoliticalTestRecord,
} from "./dataRealityLocalization";
import { localizeDataCityUiCopy } from "./dataCityUiTranslations";

const SERIES_COLORS = [
  0x22d3ee,
  0xf472b6,
  0xa3e635,
  0xfbbf24,
  ...Array.from({ length: 37 }, (_, index) =>
    new THREE.Color().setHSL(((index + 4) * 0.61803398875) % 1, 0.76, 0.58).getHex()
  ),
];
const NON_METRIC_FIELDS = new Set(["anno", "year", "data", "date", "timestamp", "id", "value", "valore"]);

function parseCsv(text: string): DataRecord[] {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const delimiter = firstLine.split(";").length > firstLine.split(",").length ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { field += '"'; i += 1; }
      else quoted = !quoted;
    } else if (char === delimiter && !quoted) { row.push(field.trim()); field = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
      row = []; field = "";
    } else field += char;
  }
  if (field || row.length) { row.push(field.trim()); if (row.some(Boolean)) rows.push(row); }
  if (rows.length < 2) return [];
  const yearHeaderIndex = rows.findIndex((values) => values.filter((value) => /^(19|20)\d{2}$/.test(value.trim())).length >= 2);
  if (yearHeaderIndex >= 0) {
    const header = rows[yearHeaderIndex];
    const yearColumns = header.flatMap((value, index) => /^(19|20)\d{2}$/.test(value.trim()) ? [{ year: Number(value), index }] : []);
    const metrics = rows.slice(yearHeaderIndex + 1).filter((values) => values[0]?.trim());
    return yearColumns.map(({ year, index }) => {
      const raw: Record<string, Scalar> = { Anno: year, Data: String(year), Fonte: "Ministero dell'Interno" };
      metrics.forEach((values) => {
        const label = values[0].replace(/^\uFEFF/, "").trim();
        const textValue = values[index]?.trim() ?? "";
        const numeric = Number(textValue);
        raw[label] = textValue !== "" && Number.isFinite(numeric) ? numeric : textValue || null;
      });
      const value = Number(raw["...di cui con vittime di genere femminile"] ?? raw["Vittime di sesso femminile"] ?? 0);
      return {
        id: `DATA-${year}`,
        title: `Italia · ${year}`,
        category: "Serie importata",
        value,
        date: String(year),
        summary: "Serie annuale importata da CSV con colonne per anno.",
        raw: { ...raw, ID: `DATA-${year}`, Titolo: `Italia · ${year}`, Categoria: "Serie importata", Valore: value },
      };
    });
  }
  const headers = rows[0].map((header, index) => header.trim() || `Campo ${index + 1}`);
  return rows.slice(1).map((values, index) => {
    const raw: Record<string, Scalar> = {};
    headers.forEach((header, position) => {
      const value = values[position]?.trim() ?? "";
      const numeric = Number(value.replace(/[^0-9.-]/g, ""));
      raw[header] = value !== "" && Number.isFinite(numeric) && /^[-+]?(?:\d+|\d*\.\d+)%?$/.test(value) ? numeric : value || null;
    });
    const get = (names: string[]) => headers.find((header) => names.includes(header.toLowerCase())) ? raw[headers.find((header) => names.includes(header.toLowerCase()))!] : undefined;
    const category = String(get(["category","categoria","tipo","classe","gruppo"]) ?? "Altro");
    const title = String(get(["title","titolo","name","nome","label","etichetta"]) ?? `Documento ${index + 1}`);
    const rawValue = get(["value","valore","amount","importo","quantita","quantità"]);
    const value = typeof rawValue === "number" ? rawValue : Number(rawValue ?? 0) || 0;
    const date = String(get(["date","data","timestamp","periodo","anno"]) ?? "");
    const id = String(get(["id","identifier","identificativo","codice"]) ?? `DATA-${String(index + 1).padStart(3,"0")}`);
    return { id, title, category, value, date, summary: String(get(["summary","sintesi","description","descrizione","note"]) ?? ""), raw };
  });
}

function normalizeJson(value: unknown): DataRecord[] {
  const items = Array.isArray(value) ? value : [value];
  return items.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object").map((item,index) => {
    const raw: Record<string, Scalar> = {};
    Object.entries(item).forEach(([key, value]) => {
      if (typeof value === "number") raw[key] = value;
      else if (typeof value === "string") {
        const numeric = Number(value.trim());
        raw[key] = value.trim() !== "" && Number.isFinite(numeric) ? numeric : value;
      } else raw[key] = value == null ? null : JSON.stringify(value);
    });
    const lower = Object.fromEntries(Object.entries(item).map(([key,value]) => [key.toLowerCase(),value]));
    const id = String(lower.id ?? lower.identificativo ?? lower.codice ?? `DATA-${String(index + 1).padStart(3,"0")}`);
    const title = String(lower.title ?? lower.titolo ?? lower.name ?? lower.nome ?? lower.label ?? lower.etichetta ?? `Documento ${index + 1}`);
    const category = String(lower.category ?? lower.categoria ?? lower.tipo ?? lower.classe ?? lower.gruppo ?? "Altro");
    const valueNum = Number(lower.value ?? lower.valore ?? lower.amount ?? lower.importo ?? lower.quantita ?? lower.quantità ?? 0) || 0;
    const date = String(lower.date ?? lower.data ?? lower.timestamp ?? lower.periodo ?? "");
    const summary = String(lower.summary ?? lower.sintesi ?? lower.description ?? lower.descrizione ?? lower.note ?? "");
    return { id, title, category, value:valueNum, date, summary, raw };
  });
}

function makeLabel(text: string, value: string, accent: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 160;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.Sprite();
  context.fillStyle = "rgba(7,11,22,0.94)";
  context.strokeStyle = `#${accent.toString(16).padStart(6,"0")}`;
  context.lineWidth = 4;
  context.beginPath(); context.roundRect(5,5,502,150,18); context.fill(); context.stroke();
  context.fillStyle = "#f8fafc"; context.font = "bold 48px system-ui";
  context.fillText(text.slice(0,31),24,58);
  context.fillStyle = "#a5f3fc"; context.font = "40px system-ui";
  context.fillText(value.slice(0,38),24,112);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(canvas), transparent:true }));
  sprite.scale.set(11,3.45,1);
  return sprite;
}

function fitCameraToCity(
  camera: THREE.PerspectiveCamera,
  controls: OrbitControls,
  metricCount: number,
  firstYear: number | null,
  lastYear: number | null,
  scene: THREE.Scene | null
) {
  const yearSpan =
    firstYear !== null && lastYear !== null
      ? Math.max(13, (lastYear - firstYear) * 13 + 55)
      : 68;
  const laneSpan = Math.max(56, (metricCount - 1) * 16 + 50);
  const heightSpan = 60;
  const radius = Math.hypot(yearSpan / 2, laneSpan / 2, heightSpan / 2);
  const verticalHalfFov = THREE.MathUtils.degToRad(camera.fov / 2);
  const horizontalHalfFov = Math.atan(
    Math.tan(verticalHalfFov) * Math.max(camera.aspect, 0.01)
  );
  const distance =
    (radius / Math.sin(Math.min(verticalHalfFov, horizontalHalfFov))) * 1.15;
  const target = new THREE.Vector3(0, 0, 0);
  const direction = new THREE.Vector3(0.55, 0.5, 1).normalize();

  camera.position.copy(target.clone().addScaledVector(direction, distance));
  camera.far = Math.max(800, distance + radius * 2.5);
  camera.updateProjectionMatrix();
  controls.target.copy(target);
  controls.maxDistance = Math.max(200, distance * 2.5);
  if (scene?.fog instanceof THREE.FogExp2) {
    scene.fog.density = 0.0035 * (150 / distance);
  }
  controls.update();
}

function isMetricField(field: string, value: Scalar): boolean {
  return typeof value === "number" && !NON_METRIC_FIELDS.has(field.toLowerCase());
}

function assignImportIds(records: DataRecord[]): DataRecord[] {
  const batchId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return records.map((record, index) => {
    const id = `IMPORT-${batchId}-${index + 1}`;
    return { ...record, id, raw: { ...record.raw, ID: id } };
  });
}

const DATA_CITY_STORAGE_KEY = "tatik.data-city-3d.v1";
const MAX_SOURCE_FILE_BYTES = 2.5 * 1024 * 1024;
const MAX_SOURCE_BATCH_FILES = 50;

type PendingDataCity = {
  records: DataRecord[];
  suggestion: DataCityAssistantSuggestion;
  source: DataCitySource;
  mapping: DataCitySourceMapping;
};
type StoredDataCity = {
  version: 1;
  records: DataRecord[];
  suggestion: DataCityAssistantSuggestion | null;
  source: DataCitySource | null;
  mappings?: DataCitySourceMapping[];
  view?: {
    metric: string;
    visibleMetrics: string[];
    category: string;
    yearFrom: number | null;
    yearTo: number | null;
    dimensionFilters: Record<string, string>;
    hiddenIds: string[];
    scaleFactors: Record<string, number>;
  };
};

function isStoredDataRecord(value: unknown): value is DataRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.category === "string" &&
    typeof record.value === "number" && Number.isFinite(record.value) &&
    typeof record.date === "string" &&
    typeof record.summary === "string" &&
    Boolean(record.raw) && typeof record.raw === "object" && !Array.isArray(record.raw) &&
    Object.values(record.raw as Record<string, unknown>).every((field) =>
      field === null || typeof field === "string" || typeof field === "boolean" ||
      typeof field === "number" && Number.isFinite(field)
    );
}

function isStoredSuggestion(value: unknown): value is DataCityAssistantSuggestion {
  if (!value || typeof value !== "object") return false;
  const suggestion = value as Record<string, unknown>;
  return typeof suggestion.provider === "string" &&
    typeof suggestion.summary === "string" &&
    Array.isArray(suggestion.metricColumns) &&
    suggestion.metricColumns.every((field) => typeof field === "string") &&
    Array.isArray(suggestion.filterColumns) &&
    suggestion.filterColumns.every((field) => typeof field === "string") &&
    Array.isArray(suggestion.notes) &&
    suggestion.notes.every((note) => typeof note === "string") &&
    typeof suggestion.unit === "string" &&
    ["sum", "latest"].includes(String(suggestion.aggregation)) &&
    ["annual", "none"].includes(String(suggestion.comparison)) &&
    ["count", "percentage", "currency", "other"].includes(String(suggestion.measureKind)) &&
    ["yearColumn", "titleColumn", "categoryColumn", "geographyColumn"].every((key) =>
      suggestion[key] === null || typeof suggestion[key] === "string"
    ) &&
    Array.isArray(suggestion.records) &&
    suggestion.records.every((record) => {
      if (!record || typeof record !== "object") return false;
      const draft = record as Record<string, unknown>;
      return typeof draft.year === "number" && Number.isInteger(draft.year) &&
        typeof draft.title === "string" && typeof draft.category === "string" &&
        typeof draft.evidence === "string" && Boolean(draft.values) &&
        typeof draft.values === "object" && !Array.isArray(draft.values) &&
        Object.values(draft.values as Record<string, unknown>).every((number) =>
          typeof number === "number" && Number.isFinite(number)
        );
    });
}

function isStoredDataCitySource(value: unknown): value is DataCitySource {
  if (!value || typeof value !== "object") return false;
  const source = value as Record<string, unknown>;
  return typeof source.name === "string" &&
    (source.url === undefined || typeof source.url === "string" && /^https?:\/\//i.test(source.url));
}

function isStoredDataCity(value: unknown): value is StoredDataCity {
  if (!value || typeof value !== "object") return false;
  const saved = value as Record<string, unknown>;
  if (saved.version !== 1 || !Array.isArray(saved.records) || !saved.records.every(isStoredDataRecord)) {
    return false;
  }
  if (saved.suggestion !== null && saved.suggestion !== undefined && !isStoredSuggestion(saved.suggestion)) return false;
  if (saved.source !== null && saved.source !== undefined && !isStoredDataCitySource(saved.source)) return false;
  if (saved.mappings !== undefined && (
    !Array.isArray(saved.mappings) ||
    !saved.mappings.every((mapping) => {
      if (!mapping || typeof mapping !== "object") return false;
      const candidate = mapping as Record<string, unknown>;
      return isStoredDataCitySource(candidate.source) && isStoredSuggestion(candidate.suggestion);
    })
  )) return false;
  if (saved.view === undefined) return true;
  if (!saved.view || typeof saved.view !== "object") return false;
  const view = saved.view as Record<string, unknown>;
  if (
    typeof view.metric !== "string" ||
    !Array.isArray(view.visibleMetrics) ||
    !view.visibleMetrics.every((field) => typeof field === "string") ||
    typeof view.category !== "string" ||
    (view.yearFrom !== null && (typeof view.yearFrom !== "number" || !Number.isFinite(view.yearFrom))) ||
    (view.yearTo !== null && (typeof view.yearTo !== "number" || !Number.isFinite(view.yearTo))) ||
    !view.dimensionFilters || typeof view.dimensionFilters !== "object" || Array.isArray(view.dimensionFilters) ||
    !Array.isArray(view.hiddenIds) || !view.hiddenIds.every((id) => typeof id === "string") ||
    !view.scaleFactors || typeof view.scaleFactors !== "object" || Array.isArray(view.scaleFactors) ||
    !Object.values(view.dimensionFilters as Record<string, unknown>).every((filter) => typeof filter === "string") ||
    !Object.values(view.scaleFactors as Record<string, unknown>).every((factor) =>
      typeof factor === "number" && Number.isFinite(factor) && factor >= 0.55 && factor <= 2.5
    )
  ) return false;
  return true;
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Impossibile leggere il file selezionato."));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Il contenuto del file non e disponibile."));
        return;
      }
      const separator = reader.result.indexOf(",");
      if (separator < 0) {
        reject(new Error("Formato del file caricato non valido."));
        return;
      }
      resolve(reader.result.slice(separator + 1));
    };
    reader.readAsDataURL(file);
  });
}

export default function DataReality() {
  return <DataRealityPage personalScreen={false}/>;
}

export function PersonalDataCity() {
  return <DataRealityPage personalScreen/>;
}

export function PoliticalDataCityExample() {
  return <DataRealityPage personalScreen={false} politicalExample/>;
}

function DataRealityPage({personalScreen,politicalExample=false}:{personalScreen:boolean;politicalExample?:boolean}) {
  const { language } = useLanguage();
  const italian = language === "it";
  const uiCopy = (italianText: string, englishText: string) =>
    localizeDataCityUiCopy(italian ? italianText : englishText, language);
  const politicalDemo = personalScreen || politicalExample;
  const { isAuthenticated, loading: authLoading } = useAuth();
  const canvasHost = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera|null>(null);
  const controlsRef = useRef<OrbitControls|null>(null);
  const nodesRef = useRef<THREE.Group|null>(null);
  const meshMapRef = useRef(new Map<string,THREE.Group>());
  const rendererRef = useRef<THREE.WebGLRenderer|null>(null);
  const sceneRef = useRef<THREE.Scene|null>(null);
  const [rawData,setRawData] = useState<DataRecord[]>(politicalDemo ? POLITICAL_TEST_DATA : OFFICIAL_DATA);
  const [category,setCategory] = useState("ALL");
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState<DataRecord|null>(null);
  const [hiddenIds,setHiddenIds] = useState<Set<string>>(new Set());
  const [scaleFactors,setScaleFactors] = useState<Record<string,number>>({});
  const [metric,setMetric] = useState<string>(politicalDemo ? POLITICAL_TEST_METRICS[0] : OFFICIAL_METRICS[0]);
  const [visibleMetrics,setVisibleMetrics] = useState<string[]>(politicalDemo ? [...POLITICAL_TEST_METRICS] : OFFICIAL_METRICS.slice(0,3));
  const [yearFrom,setYearFrom] = useState<number|null>(null);
  const [yearTo,setYearTo] = useState<number|null>(null);
  const [status,setStatus] = useState(italian
    ?politicalDemo?"Serie storica Camera 2006–2025 caricata: una corsia per gruppo parlamentare e un edificio per anno.":`Esempio ufficiale caricato: ${OFFICIAL_METRICS.length} indicatori da fonti ufficiali.`
    :politicalDemo?"Chamber of Deputies history, 2006–2025: one street per parliamentary group and one building per year.":`Official example loaded: ${OFFICIAL_METRICS.length} indicators from official sources.`);
  const [isProcessing,setIsProcessing] = useState(false);
  const [isDragging,setIsDragging] = useState(false);
  const [citySuggestion,setCitySuggestion] = useState<DataCityAssistantSuggestion|null>(politicalDemo ? POLITICAL_TEST_SUGGESTION : null);
  const [citySource,setCitySource] = useState<DataCitySource|null>(politicalDemo ? POLITICAL_TEST_SOURCE : null);
  const [cityMappings,setCityMappings] = useState<DataCitySourceMapping[]>(politicalDemo ? [POLITICAL_TEST_MAPPING] : []);
  const [pendingCity,setPendingCity] = useState<PendingDataCity|null>(null);
  const [cityUrl,setCityUrl] = useState("");
  const [appendSource,setAppendSource] = useState(false);
  const [queuedFiles,setQueuedFiles] = useState<File[]>([]);
  const [dimensionFilters,setDimensionFilters] = useState<Record<string,string>>({});
  const [personalCity,setPersonalCity] = useState(false);
  const savedCityLoaded = useRef(false);
  const suggestDataCity = trpc.dataInsight.suggestDataCity.useMutation();
  const analyzeDocument = trpc.dataInsight.analyzeDocument.useMutation();
  const importDataUrl = trpc.dataInsight.importDataUrl.useMutation();

  const numericFields = useMemo(() => {
    const fields = new Set<string>();
    rawData.forEach((record) => Object.entries(record.raw).forEach(([key, value]) => {
      if (isMetricField(key,value)) fields.add(key);
    }));
    return fields.size ? Array.from(fields) : ["Valore"];
  },[rawData]);
  const categories = useMemo(() => Array.from(new Set(rawData.map((record) => record.category))).sort(),[rawData]);
  const displayMetricLabel = (field: string) => localizeMetricLabel(field, language);
  const displayCategory = (value: string) => localizeCategory(value, language);
  const displayRecord = (record: DataRecord) =>
    localizePoliticalTestRecord(localizeOfficialRecord(record, language), language);
  const showingOfficialPreview = personalScreen && rawData.some(isOfficialDataRecord);
  const showingPoliticalTest = politicalDemo && rawData.some(isPoliticalTestRecord);
  const importedSourceCount = useMemo(
    () => new Set(rawData.filter((record) => !isOfficialDataRecord(record) && !isPoliticalTestRecord(record)).map((record) => record.raw.Fonte).filter((source): source is string => typeof source === "string")).size,
    [rawData]
  );
  const yearOptions = useMemo(() => Array.from(new Set(rawData.map(getRecordYear).filter((year): year is number => year !== null))).sort((a,b)=>a-b),[rawData]);
  const firstYear = yearOptions[0] ?? null;
  const lastYear = yearOptions[yearOptions.length - 1] ?? null;
  const getMetricInfo = (field: string): MetricInfo | undefined => {
    const officialInfo = OFFICIAL_METRIC_INFO[field];
    if (officialInfo) return localizeMetricInfo(officialInfo, language);
    const mapping = cityMappings.find((entry) => entry.suggestion.metricColumns.includes(field));
    const suggestion = mapping?.suggestion ??
      (citySuggestion?.metricColumns.includes(field) ? citySuggestion : undefined);
    if (!suggestion) return undefined;
    const isPoliticalTest = citySource?.name === POLITICAL_TEST_SOURCE.name;
    const officialGroupName = POLITICAL_TEST_GROUP_OFFICIAL_NAMES[field];
    return {
      source: isPoliticalTest
        ?italian?"Camera dei deputati, dati aperti":"Italian Chamber of Deputies, open data"
        :mapping?.source.name ?? citySource?.name ?? (italian?"Fonte caricata dall'utente":"User-uploaded source"),
      sourceUrl: mapping?.source.url ?? citySource?.url ?? "",
      period: isPoliticalTest
        ?italian?"Serie annuale · composizione al 31 dicembre · 2006–2025":"Annual series · composition as of 31 December · 2006–2025"
        :firstYear !== null && lastYear !== null
          ?italian?`Dati importati ${firstYear}–${lastYear}`:`Imported data ${firstYear}–${lastYear}`
          :italian?"Dati importati; periodo da verificare":"Imported data; period to be verified",
      unit: isPoliticalTest ? (italian?"deputati iscritti ai gruppi parlamentari":"members assigned to parliamentary groups") : suggestion.unit || (italian?"unità non specificata":"unit not specified"),
      population: isPoliticalTest
        ?italian?"Deputati della Camera iscritti a un gruppo al 31 dicembre di ciascun anno":"Chamber members assigned to a group on 31 December of each year"
        :italian?"Dataset personale dell'utente":"Personal user dataset",
      note: isPoliticalTest
        ?italian
          ?`Composizione effettiva del gruppo al 31 dicembre, non risultato elettorale. ${officialGroupName ? `Denominazione ufficiale: ${officialGroupName}. ` : ""}Gli anni senza rappresentanza valgono zero; il Gruppo Misto non è un partito. Le somme possono essere inferiori ai seggi previsti per posti vacanti.`
          :`Actual group membership on 31 December, not an election result. ${officialGroupName ? `Official group name: ${officialGroupName}. ` : ""}Years without representation are zero; Misto is not a political party. Totals may be below the number of seats when vacancies exist.`
        :[suggestion.summary, ...suggestion.notes].filter(Boolean).join(" "),
      aggregation: suggestion.aggregation,
      comparison: suggestion.comparison,
      percentage: suggestion.measureKind === "percentage",
    };
  };
  const metricInfo = getMetricInfo(metric);
  const dimensionFilterFields = useMemo(() => {
    const suggestions = cityMappings.length
      ? cityMappings.map((mapping) => mapping.suggestion)
      : citySuggestion ? [citySuggestion] : [];
    const suggested = suggestions.flatMap((suggestion) => [
      suggestion.geographyColumn,
      ...suggestion.filterColumns,
    ]).filter((field): field is string => Boolean(field));
    return Array.from(new Set(suggested)).filter((field) =>
      !suggestions.some((suggestion) => field === suggestion.categoryColumn) &&
      !NON_METRIC_FIELDS.has(field.toLowerCase()) &&
      rawData.some((record) => record.raw[field] !== null && record.raw[field] !== undefined)
    );
  }, [cityMappings, citySuggestion, rawData]);
  const filteredData = useMemo(() => {
    const needle=query.toLowerCase().trim();
    return rawData.filter((record) => {
      const year = getRecordYear(record);
      const matchesYear = yearFrom === null && yearTo === null || year !== null && (yearFrom === null || year >= yearFrom) && (yearTo === null || year <= yearTo);
      const matchesDimensions = Object.entries(dimensionFilters).every(([field, value]) =>
        !value || String(record.raw[field] ?? "") === value
      );
      return !hiddenIds.has(record.id) && matchesYear && matchesDimensions && (category==="ALL" || record.category===category) && (!needle || `${record.id} ${record.title} ${record.category} ${record.summary}`.toLowerCase().includes(needle));
    });
  },[rawData,hiddenIds,category,query,yearFrom,yearTo,dimensionFilters]);
  const trendSummary = useMemo(
    () => summarizeMetric(filteredData, metric, metricInfo),
    [filteredData, metric, metricInfo]
  );
  const summaryValue =
    metricInfo?.aggregation === "latest" ? trendSummary.latestValue : trendSummary.total;
  const formatMetricValue = (value: number | null, info = metricInfo) => {
    if (value === null) return "—";
    const formatted = info?.percentage
      ? value.toLocaleString(language, { maximumFractionDigits: 2 })
      : value.toLocaleString(language);
    if (info?.percentage) return `${formatted}%`;
    if (info?.unit.toLowerCase().startsWith("euro")) {
      return `${formatted} €`;
    }
    return formatted;
  };

  useEffect(() => {
    if (!numericFields.includes(metric)) setMetric(numericFields[0]);
    setVisibleMetrics((current) => {
      const available = current.filter((field) => numericFields.includes(field));
      return available.length ? available : numericFields.slice(0,3);
    });
  },[numericFields,metric]);

  useEffect(() => {
    if (savedCityLoaded.current) return;
    if (!personalScreen) {
      savedCityLoaded.current = true;
      return;
    }
    try {
      const saved = window.localStorage.getItem(DATA_CITY_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (!isStoredDataCity(parsed)) {
          throw new Error("La Data City salvata ha un formato non riconosciuto.");
        }
        const personalRecords = filterPersistableDataCityRecords(parsed.records);
        const hasPersonalRecords = personalRecords.length > 0;
        setRawData(hasPersonalRecords ? personalRecords : POLITICAL_TEST_DATA);
        setCitySuggestion(hasPersonalRecords ? parsed.suggestion : POLITICAL_TEST_SUGGESTION);
        setCitySource(hasPersonalRecords ? parsed.source : POLITICAL_TEST_SOURCE);
        setCityMappings(hasPersonalRecords ? parsed.mappings ?? (
          parsed.suggestion && parsed.source
            ? [{ suggestion: parsed.suggestion, source: parsed.source }]
            : []
        ) : [POLITICAL_TEST_MAPPING]);
        setMetric(hasPersonalRecords ? parsed.view?.metric ?? OFFICIAL_METRICS[0] : POLITICAL_TEST_METRICS[0]);
        setVisibleMetrics(hasPersonalRecords ? parsed.view?.visibleMetrics ?? OFFICIAL_METRICS.slice(0,3) : [...POLITICAL_TEST_METRICS]);
        setCategory(hasPersonalRecords ? parsed.view?.category ?? "ALL" : "ALL");
        setYearFrom(hasPersonalRecords ? parsed.view?.yearFrom ?? null : null);
        setYearTo(hasPersonalRecords ? parsed.view?.yearTo ?? null : null);
        setDimensionFilters(hasPersonalRecords ? parsed.view?.dimensionFilters ?? {} : {});
        setHiddenIds(new Set(hasPersonalRecords ? parsed.view?.hiddenIds ?? [] : []));
        setScaleFactors(hasPersonalRecords ? parsed.view?.scaleFactors ?? {} : {});
        setPersonalCity(hasPersonalRecords);
        setAppendSource(hasPersonalRecords);
        setStatus(hasPersonalRecords
          ?italian?"Data City personale ripristinata da questo browser.":"Personal Data City restored from this browser."
          :italian?"Serie storica Camera 2006–2025 caricata: una corsia per gruppo parlamentare e un edificio per anno.":"Chamber of Deputies history loaded: one street per parliamentary group and one building per year.");
      } else {
        setStatus(italian
          ?"Serie storica Camera 2006–2025 caricata: una corsia per gruppo parlamentare e un edificio per anno."
          :"Chamber of Deputies history loaded: one street per parliamentary group and one building per year.");
      }
    } catch (error) {
      setStatus(error instanceof Error
        ? error.message
        : (italian ? "Impossibile leggere la Data City salvata." : "Unable to read the saved Data City."));
    } finally {
      savedCityLoaded.current = true;
    }
  }, [italian, personalScreen]);

  useEffect(() => {
    if (!personalScreen || !savedCityLoaded.current || !personalCity) return;
    try {
      const saved: StoredDataCity = {
        version: 1,
        records: filterPersistableDataCityRecords(rawData),
        suggestion: citySuggestion,
        source: citySource,
        mappings: cityMappings,
        view: {
          metric,
          visibleMetrics,
          category,
          yearFrom,
          yearTo,
          dimensionFilters,
          hiddenIds: Array.from(hiddenIds),
          scaleFactors,
        },
      };
      const serialized = JSON.stringify(saved);
      if (serialized.length > 4_000_000) {
        throw new Error("La Data City supera il limite di salvataggio locale del browser.");
      }
      window.localStorage.setItem(DATA_CITY_STORAGE_KEY, serialized);
    } catch (error) {
      setStatus(error instanceof Error
        ? error.message
        : (italian ? "Impossibile salvare la Data City nel browser." : "Unable to save the Data City in this browser."));
    }
  }, [personalScreen, rawData, citySuggestion, citySource, cityMappings, personalCity, metric, visibleMetrics, category, yearFrom, yearTo, dimensionFilters, hiddenIds, scaleFactors, italian]);

  useEffect(() => {
    const host=canvasHost.current;if(!host)return;
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x070b16);scene.fog=new THREE.FogExp2(0x070b16,0.0035);sceneRef.current=scene;
    const camera=new THREE.PerspectiveCamera(55,host.clientWidth/host.clientHeight,0.1,800);camera.position.set(0,25,150);cameraRef.current=camera;
    const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);rendererRef.current=renderer;
    const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.05;controls.minDistance=5;controls.maxDistance=150;controlsRef.current=controls;
    const grid=new THREE.GridHelper(150,30,0x334155,0x172033);grid.position.y=-19;scene.add(grid);
    scene.add(new THREE.AmbientLight(0xffffff,.9));
    const light=new THREE.DirectionalLight(0xffffff,1.4);light.position.set(30,40,30);scene.add(light);
    const nodes=new THREE.Group();nodesRef.current=nodes;scene.add(nodes);
    const raycaster=new THREE.Raycaster();const pointer=new THREE.Vector2();
    const onClick=(event:MouseEvent)=>{const rect=renderer.domElement.getBoundingClientRect();pointer.set(((event.clientX-rect.left)/rect.width)*2-1,-((event.clientY-rect.top)/rect.height)*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(nodes.children,true).find(candidate=>{let object:THREE.Object3D|null=candidate.object;while(object&&!object.userData.record)object=object.parent;return Boolean(object?.userData.record);});if(hit){let object:THREE.Object3D|null=hit.object;while(object&&!object.userData.record)object=object.parent;if(object){selectRecord(object.userData.record as DataRecord,String(object.userData.metric));}}};
    renderer.domElement.addEventListener("click",onClick);
    let frame=0;const animate=()=>{frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};animate();
    const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);};window.addEventListener("resize",resize);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize);renderer.domElement.removeEventListener("click",onClick);controls.dispose();renderer.dispose();host.removeChild(renderer.domElement);};
  },[]);

  useEffect(()=>{if(!nodesRef.current)return;const nodes=nodesRef.current;while(nodes.children.length){const child=nodes.children[0];nodes.remove(child);child.traverse(object=>{if(object instanceof THREE.Mesh||object instanceof THREE.Line){object.geometry.dispose();}if(object instanceof THREE.Mesh||object instanceof THREE.Line||object instanceof THREE.Sprite){const materials=Array.isArray(object.material)?object.material:[object.material];materials.forEach(material=>{if("map" in material&&material.map)material.map.dispose();material.dispose();});}});}meshMapRef.current.clear();
    const allYears=rawData.map(getRecordYear).filter((year):year is number=>year!==null);
    if(!allYears.length||!visibleMetrics.length)return;
    const minimumYear=Math.min(...allYears),maximumYear=Math.max(...allYears);
    const yearSpacing=13;
    const xForYear=(year:number)=>(year-minimumYear)*yearSpacing-((maximumYear-minimumYear)*yearSpacing)/2;
    const floorY=-19;
    const laneSpacing=16;
    const lanePosition=(index:number)=>(index-(visibleMetrics.length-1)/2)*laneSpacing;
    const firstX=xForYear(minimumYear);
    const lastX=xForYear(maximumYear);
    const roadLength=Math.max(yearSpacing,lastX-firstX+yearSpacing);
    const roadMaterial=new THREE.MeshStandardMaterial({color:0x111827,roughness:.94});
    const sidewalkMaterial=new THREE.MeshStandardMaterial({color:0x334155,roughness:.9});
    const roadMarkMaterial=new THREE.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:.72});
    const lampPostMaterial=new THREE.MeshStandardMaterial({color:0x64748b,metalness:.65,roughness:.4});
    const lampGlowMaterial=new THREE.MeshBasicMaterial({color:0xfde68a});
    const crossStreetLength=(visibleMetrics.length-1)*laneSpacing+24;
    const detailedStreetFurniture=visibleMetrics.length<=8;

    for(let crossingYear=minimumYear;crossingYear<maximumYear;crossingYear+=1){
      const crossingX=xForYear(crossingYear)+yearSpacing/2;
      const crossStreet=new THREE.Mesh(new THREE.BoxGeometry(3,.07,crossStreetLength),roadMaterial);
      crossStreet.position.set(crossingX,floorY+.05,0);
      nodes.add(crossStreet);
    }
    const cityMaterial=new THREE.MeshStandardMaterial({color:0x1e293b,roughness:.62,metalness:.18,transparent:true,opacity:.82});
    const cityEdgeMaterial=new THREE.LineBasicMaterial({color:0x475569,transparent:true,opacity:.38});
    const cityBackZ=lanePosition(0)-12;
    for(let year=minimumYear;year<=maximumYear;year+=1){
      for(const side of [-1,1]){
        const height=7+((year*5+(side>0?3:0))%9);
        const building=new THREE.Mesh(new THREE.BoxGeometry(6.5,height,6),cityMaterial);
        building.position.set(xForYear(year)+side*4.2,floorY+height/2,cityBackZ);
        nodes.add(building);
        const edges=new THREE.LineSegments(new THREE.EdgesGeometry(building.geometry),cityEdgeMaterial);
        edges.position.copy(building.position);
        nodes.add(edges);
      }
    }

    visibleMetrics.forEach(field=>{
      const color=SERIES_COLORS[Math.max(0,numericFields.indexOf(field))%SERIES_COLORS.length];
      const laneZ=lanePosition(visibleMetrics.indexOf(field));
      const roadZ=laneZ+6.5;
      const street=new THREE.Mesh(new THREE.BoxGeometry(roadLength,.08,6),roadMaterial);
      street.position.set(0,floorY+.04,roadZ);
      nodes.add(street);
      [-1,1].forEach(side=>{
        const sidewalk=new THREE.Mesh(new THREE.BoxGeometry(roadLength,.22,1.3),sidewalkMaterial);
        sidewalk.position.set(0,floorY+.11,roadZ+side*3.65);
        nodes.add(sidewalk);
      });
      if(detailedStreetFurniture){
        for(let dash=firstX-yearSpacing/2+3;dash<lastX+yearSpacing/2;dash+=8){
          const marking=new THREE.Mesh(new THREE.BoxGeometry(3,.025,.12),roadMarkMaterial);
          marking.position.set(dash,floorY+.1,roadZ);
          nodes.add(marking);
        }
        for(let crossingYear=minimumYear;crossingYear<maximumYear;crossingYear+=1){
          const crossingX=xForYear(crossingYear)+yearSpacing/2;
          for(let stripe=-4;stripe<=4;stripe+=1){
            const crosswalkStripe=new THREE.Mesh(new THREE.BoxGeometry(2.4,.03,.24),roadMarkMaterial);
            crosswalkStripe.position.set(crossingX,floorY+.11,roadZ+stripe*.42);
            nodes.add(crosswalkStripe);
          }
        }
        for(let lampYear=minimumYear;lampYear<=maximumYear;lampYear+=1){
          const x=xForYear(lampYear)+yearSpacing/2;
          const post=new THREE.Mesh(new THREE.CylinderGeometry(.055,.09,3.8,8),lampPostMaterial);
          post.position.set(x,floorY+1.9,roadZ+3.1);
          nodes.add(post);
          const arm=new THREE.Mesh(new THREE.BoxGeometry(.8,.08,.08),lampPostMaterial);
          arm.position.set(x-.35,floorY+3.75,roadZ+3.1);
          nodes.add(arm);
          const lampGlow=new THREE.Mesh(new THREE.SphereGeometry(.18,8,8),lampGlowMaterial);
          lampGlow.position.set(x-.7,floorY+3.6,roadZ+3.1);
          nodes.add(lampGlow);
        }
      }

      const records=filteredData.filter(record=>getRecordYear(record)!==null&&getMetricValue(record,field)!==null).sort((a,b)=>getRecordYear(a)!-getRecordYear(b)!);
      const allValues=rawData.map(record=>getMetricValue(record,field)).filter((value):value is number=>value!==null);
      if(!records.length||!allValues.length) return;
      const minimum=Math.min(...allValues),maximum=Math.max(...allValues);
      const trendPoints:THREE.Vector3[]=[];
      const laneText=displayMetricLabel(field).replace(/^(?:Seggi Camera|Chamber seats) · /,"");
      const laneLabel=makeLabel(laneText,italian?"corsia annuale":"yearly lane",color);
      laneLabel.position.set(firstX-yearSpacing*.7,floorY+4,roadZ);
      nodes.add(laneLabel);

      records.forEach(record=>{
        const year=getRecordYear(record);
        if(year===null)return;
        const value=getMetricValue(record,field);
        if(value===null)return;
        const x=xForYear(year);
        const relative=maximum===minimum?.5:(value-minimum)/(maximum-minimum);
        const height=8+relative*27;
        const key=`${record.id}:${field}`;
        const widthScale=scaleFactors[key]??1;
        const block=new THREE.Group();
        block.position.set(x,0,laneZ);
        block.scale.set(widthScale,1,widthScale);
        block.userData.record=record;
        block.userData.metric=field;
        block.userData.scaleFactor=widthScale;
        nodes.add(block);

        const tower=new THREE.Mesh(
          new THREE.BoxGeometry(8.5,height,7),
          new THREE.MeshPhysicalMaterial({color,transparent:true,opacity:.14,roughness:.14,metalness:.25,side:THREE.DoubleSide,depthWrite:false,emissive:color,emissiveIntensity:.08}),
        );
        tower.position.set(0,floorY+height/2,0);
        block.add(tower);
        block.userData.tower=tower;
        const frame=new THREE.LineSegments(new THREE.EdgesGeometry(tower.geometry),new THREE.LineBasicMaterial({color,transparent:true,opacity:.78}));
        frame.position.copy(tower.position);
        block.add(frame);

        const floorCount=Math.max(2,Math.floor((height-2)/2.1));
        const windows=new THREE.InstancedMesh(
          new THREE.BoxGeometry(.68,.75,.08),
          new THREE.MeshStandardMaterial({color:0xfde68a,emissive:0xf59e0b,emissiveIntensity:.62,roughness:.3}),
          floorCount*4,
        );
        const windowTransform=new THREE.Object3D();
        let windowIndex=0;
        for(let level=0;level<floorCount;level+=1){
          for(let column=0;column<4;column+=1){
            windowTransform.position.set(-2.65+column*1.75,floorY+1.7+level*2.1,3.59);
            windowTransform.updateMatrix();
            windows.setMatrixAt(windowIndex,windowTransform.matrix);
            windowIndex+=1;
          }
        }
        windows.userData.record=record;
        windows.userData.metric=field;
        block.add(windows);
        const spire=new THREE.Mesh(new THREE.CylinderGeometry(.13,.25,2.4,6),new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.35}));
        spire.position.set(0,floorY+height+1.2,0);
        block.add(spire);
        for(let floor=1;floor<4;floor+=1){
          const level=floorY+(height*floor)/4;
          const floorLine=new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-4.25,level,3.55),new THREE.Vector3(4.25,level,3.55)]),
            new THREE.LineBasicMaterial({color,transparent:true,opacity:.32}),
          );
          block.add(floorLine);
        }
        const formattedValue=value.toLocaleString(language);
        const isCurrency=getMetricInfo(field)?.unit.toLowerCase().startsWith("euro");
        const labelValue=isCurrency?`${formattedValue} €`:formattedValue;
        const label=makeLabel(String(year),labelValue,color);
        label.position.set(0,floorY+height+2,0);
        block.add(label);
        const point=new THREE.Mesh(new THREE.SphereGeometry(.32,12,12),new THREE.MeshBasicMaterial({color}));
        point.position.set(0,floorY+height+1.2,4.25);
        point.userData.record=record;
        point.userData.metric=field;
        block.add(point);
        trendPoints.push(new THREE.Vector3(x,floorY+height+1.2,laneZ+4.25));
        meshMapRef.current.set(key,block);
      });
      const comparison=getMetricInfo(field)?.comparison;
      if(
        trendPoints.length > 1 &&
        comparison !== "survey-rounds" &&
        comparison !== "none"
      ){
        const trend=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trendPoints),Math.max(32,trendPoints.length*8),.13,8,false),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.95}));
        nodes.add(trend);
      }
    });
  },[filteredData,rawData,visibleMetrics,scaleFactors,italian,language,numericFields,cityMappings,citySource,citySuggestion]);

  useEffect(()=>{
    const camera=cameraRef.current;
    const controls=controlsRef.current;
    if(camera&&controls)fitCameraToCity(camera,controls,visibleMetrics.length,firstYear,lastYear,sceneRef.current);
  },[visibleMetrics.length,firstYear,lastYear]);

  const selectRecord=(record:DataRecord,field:string)=>{const selectedField=getMetricValue(record,field)!==null?field:visibleMetrics.find(candidate=>getMetricValue(record,candidate)!==null)??numericFields.find(candidate=>getMetricValue(record,candidate)!==null)??field;if(!visibleMetrics.includes(selectedField)&&numericFields.includes(selectedField))setVisibleMetrics(current=>[...current,selectedField]);meshMapRef.current.forEach(block=>{block.scale.set(block.userData.scaleFactor??1,1,block.userData.scaleFactor??1);const tower=block.userData.tower as THREE.Mesh|undefined;if(tower)(tower.material as THREE.MeshPhysicalMaterial).emissiveIntensity=.08;});const block=meshMapRef.current.get(`${record.id}:${selectedField}`);if(block){block.scale.set((block.userData.scaleFactor??1)*1.12,1,(block.userData.scaleFactor??1)*1.12);const tower=block.userData.tower as THREE.Mesh|undefined;if(tower)(tower.material as THREE.MeshPhysicalMaterial).emissiveIntensity=.3;const camera=cameraRef.current;const controls=controlsRef.current;if(camera&&controls){controls.target.copy(block.position);camera.position.copy(block.position.clone().add(new THREE.Vector3(8,14,100)));controls.update();}}setMetric(selectedField);setSelected(record);};
  const resetView=()=>{if(cameraRef.current&&controlsRef.current)fitCameraToCity(cameraRef.current,controlsRef.current,visibleMetrics.length,firstYear,lastYear,sceneRef.current);setSelected(null);};
  const updateSelected=(patch:Partial<DataRecord>)=>{if(!selected)return;const updated={...selected,...patch};const raw={...updated.raw,Titolo:updated.title,Categoria:updated.category,Valore:updated.value,Data:updated.date};updated.raw=raw;setSelected(updated);setRawData(current=>current.map(record=>record.id===updated.id?updated:record));};
  const addRecord=()=>{const index=rawData.length+1;const id=`DATA-${String(index).padStart(3,"0")}`;const year=String(new Date().getFullYear());const title=italian?`Nuovo dato ${year}`:`New data point ${year}`;const category=italian?"Dato utente":"User data";const record:DataRecord={id,title,category,value:0,date:year,summary:italian?"Dato inserito localmente dall'utente; verificare la fonte prima di interpretarlo come statistica.":"User-entered local data; verify the source before interpreting it as a statistic.",raw:{ID:id,Anno:Number(year),[metric]:0,Titolo:title,Categoria:category,Valore:0,Data:year}};setRawData(current=>[...current,record]);setCategory("ALL");setSelected(record);};
  const hideRecord=(id:string)=>{setHiddenIds(current=>new Set(current).add(id));setSelected(null);};
  const removeRecord=(id:string)=>{setRawData(current=>current.filter(record=>record.id!==id));setHiddenIds(current=>{const next=new Set(current);next.delete(id);return next;});setScaleFactors(current=>Object.fromEntries(Object.entries(current).filter(([key])=>!key.startsWith(`${id}:`))));setSelected(null);};
  const scaleRecord=(id:string,field:string,multiplier:number)=>{const key=`${id}:${field}`;setScaleFactors(current=>({...current,[key]:Math.min(2.5,Math.max(.55,(current[key]??1)*multiplier))}));};
  const toggleMetric=(field:string)=>{
    if(visibleMetrics.includes(field)){
      if(visibleMetrics.length===1){setStatus(italian?"Mantieni almeno una corsia visibile.":"Keep at least one street visible.");return;}
      const next=visibleMetrics.filter(item=>item!==field);
      setVisibleMetrics(next);
      if(metric===field)setMetric(next[0]);
      return;
    }
    setVisibleMetrics([...visibleMetrics,field]);
  };
  const selectAllMetrics=()=>setVisibleMetrics([...numericFields]);
  const restoreDefaultMetrics=()=>{
    const defaults=showingPoliticalTest
      ?POLITICAL_TEST_METRICS
      :OFFICIAL_METRICS.slice(0,3).filter((field)=>numericFields.includes(field));
    const next=defaults.length?defaults:numericFields.slice(0,3);
    setVisibleMetrics(next);
    if(next[0])setMetric(next[0]);
  };
  const getUniqueSource = (source: DataCitySource): DataCitySource => {
    const existing = new Set(cityMappings.map((mapping) => mapping.source.name));
    let name = source.name;
    let suffix = 2;
    while (existing.has(name)) {
      name = `${source.name} (${suffix})`;
      suffix += 1;
    }
    return { ...source, name };
  };
  const prepareTableDraft=async(records:DataRecord[],source:DataCitySource)=>{
    if(!records.length)throw new Error(italian?"Il file non contiene righe utilizzabili.":"The file contains no usable rows.");
    const sourceRecords=assignImportIds(records).map(record=>({
      ...record,
      raw:{...record.raw,Fonte:source.name},
    }));
    const {headers,sample}=createDataCitySample(sourceRecords);
    if(!headers.length||!sample.length)throw new Error(italian?"Non sono state trovate colonne o righe da analizzare.":"No columns or rows were found to analyze.");
    const suggestion=await suggestDataCity.mutateAsync({
      mode:"table",
      sourceName:source.name,
      sourceUrl:source.url,
      language:italian?"it":"en",
      headers,
      sample,
    });
    const mapped=mapDataCityTableRecords(sourceRecords,suggestion,source.name);
    const scoped=namespaceDataCityRecords(mapped,suggestion,source);
    setPendingCity({
      records:scoped.records,
      suggestion:scoped.mapping.suggestion,
      source,
      mapping:scoped.mapping,
    });
    setStatus(italian
      ?`Assistente ${suggestion.provider}: bozza pronta su ${records.length} righe. Verifica filtri e definizioni prima di applicarla.`
      :`Assistant ${suggestion.provider}: draft ready for ${records.length} rows. Review filters and definitions before applying it.`);
  };
  const handleFile=async(file:File)=>{
    if(file.size>MAX_SOURCE_FILE_BYTES){setStatus(italian?"Il file supera il limite di 2,5 MB.":"The file exceeds the 2.5 MB limit.");return;}
    if(!isAuthenticated){setStatus(italian?"Accedi per chiedere all'assistente AI di configurare i filtri.":"Sign in to ask the AI assistant to configure filters.");return;}
    setIsProcessing(true);
    setPendingCity(null);
    setStatus(italian?"Lettura della fonte e preparazione della bozza AI…":"Reading source and preparing the AI draft…");
    try{
      const source=getUniqueSource({name:file.name});
      const extension=file.name.split(".").pop()?.toLowerCase()??"";
      if(extension==="csv"||extension==="json"){
        const text=await file.text();
        const records=extension==="json"?normalizeJson(JSON.parse(text)):parseCsv(text);
        await prepareTableDraft(records,source);
      }else if(["xlsx","pdf","docx","txt","md"].includes(extension)){
        const contentBase64=await readAsBase64(file);
        const document=await analyzeDocument.mutateAsync({
          name:file.name,
          contentBase64,
          query:italian
            ?"Estrai solo eventuali tabelle con anni e valori numerici espliciti, mantenendo definizioni e unità."
            :"Extract only tables with explicit years and numeric values, preserving definitions and units.",
          includeText:true,
        });
        if(!document.extractedText?.trim()){
          throw new Error(italian?"Non è stato possibile estrarre testo. I PDF scansionati potrebbero richiedere OCR.":"No text could be extracted. Scanned PDFs may require OCR.");
        }
        const suggestion=await suggestDataCity.mutateAsync({
          mode:"document",
          sourceName:file.name,
          language:italian?"it":"en",
          headers:[],
          sample:[],
          sourceText:document.extractedText.slice(0,12_000),
        });
        const records=assignImportIds(createDataCityDocumentRecords(suggestion,source.name));
        const scoped=namespaceDataCityRecords(records,suggestion,source);
        setPendingCity({
          records:scoped.records,
          suggestion:scoped.mapping.suggestion,
          source,
          mapping:scoped.mapping,
        });
        setStatus(italian
          ?`Assistente ${suggestion.provider}: ${records.length} righe candidate. Sono una bozza da controllare sulla fonte.`
          :`Assistant ${suggestion.provider}: ${records.length} candidate rows. They are a draft to check against the source.`);
      }else{
        throw new Error(italian?"Formato non supportato. Usa CSV, XLSX, JSON, PDF, DOCX, TXT o MD.":"Unsupported format. Use CSV, XLSX, JSON, PDF, DOCX, TXT, or MD.");
      }
    }catch(error){
      setStatus(error instanceof Error?error.message:(italian?"Errore durante l'elaborazione.":"Processing error."));
    }finally{
      setIsProcessing(false);
    }
  };
  const startFileQueue=(files:File[])=>{
    if(!personalScreen)return;
    if(isProcessing||pendingCity||queuedFiles.length){
      setStatus(italian?"Completa o scarta la bozza corrente prima di avviare un'altra coda.":"Apply or discard the current draft before starting another queue.");
      return;
    }
    if(files.length>MAX_SOURCE_BATCH_FILES){
      setStatus(italian
        ?`Puoi elaborare al massimo ${MAX_SOURCE_BATCH_FILES} file per volta.`
        :`You can process up to ${MAX_SOURCE_BATCH_FILES} files at a time.`);
      return;
    }
    if(!isAuthenticated){
      setStatus(italian?"Accedi per chiedere all'assistente AI di analizzare i file.":"Sign in to ask the AI assistant to analyze files.");
      return;
    }
    if(!files.length)return;
    setPendingCity(null);
    setQueuedFiles(files.slice(1));
    setAppendSource(true);
    setStatus(files.length>1
      ?italian?`${files.length} file in coda. Analisi sequenziale con revisione di ogni bozza.`:`${files.length} files queued. Each draft will be analyzed and reviewed in sequence.`
      :italian?"Analisi della fonte…":"Analyzing source…");
    void handleFile(files[0]);
  };
  const processNextQueuedFile=()=>{
    const [next,...remaining]=queuedFiles;
    if(!next)return;
    setQueuedFiles(remaining);
    setAppendSource(true);
    void handleFile(next);
  };
  const handleUrlImport=async()=>{
    if(!personalScreen)return;
    if(isProcessing||pendingCity||queuedFiles.length){
      setStatus(italian?"Completa o scarta la bozza corrente prima di importare un altro URL.":"Apply or discard the current draft before importing another URL.");
      return;
    }
    if(!isAuthenticated){setStatus(italian?"Accedi per analizzare una fonte con l'assistente AI.":"Sign in to analyze a source with the AI assistant.");return;}
    let url:URL;
    try{
      url=new URL(cityUrl.trim());
      if(url.protocol!=="https:"&&url.protocol!=="http:")throw new Error();
    }catch{
      setStatus(italian?"Inserisci un URL pubblico HTTP o HTTPS valido.":"Enter a valid public HTTP or HTTPS URL.");
      return;
    }
    setIsProcessing(true);
    setPendingCity(null);
    setStatus(italian?"Importazione della fonte e analisi AI…":"Importing source and running AI analysis…");
    try{
      const imported=await importDataUrl.mutateAsync({url:url.href});
      const extension=imported.name.split("?")[0].split(".").pop()?.toLowerCase()??"";
      const isJson=extension==="json"||/^\s*[\[{]/.test(imported.content);
      if(!isJson&&extension!=="csv"){
        throw new Error(italian?"L'URL deve puntare direttamente a un file CSV o JSON pubblico.":"The URL must point directly to a public CSV or JSON file.");
      }
      const records=isJson?normalizeJson(JSON.parse(imported.content)):parseCsv(imported.content);
      await prepareTableDraft(records,getUniqueSource({name:imported.name||url.hostname,url:url.href}));
    }catch(error){
      setStatus(error instanceof Error?error.message:(italian?"Errore durante l'importazione della fonte.":"Source import failed."));
    }finally{
      setIsProcessing(false);
    }
  };
  const applyPendingCity=()=>{
    if(!pendingCity?.records.length){
      setStatus(italian?"La bozza non contiene righe da applicare.":"The draft contains no rows to apply.");
      return;
    }
    const nextRecords=appendSource?[...rawData,...pendingCity.records]:pendingCity.records;
    const availableMetrics=Array.from(new Set(nextRecords.flatMap(record=>
      Object.entries(record.raw).filter(([field,value])=>isMetricField(field,value)).map(([field])=>field)
    )));
    const suggestedMetrics=pendingCity.suggestion.metricColumns.filter(field=>availableMetrics.includes(field));
    const nextMetrics=suggestedMetrics.length?suggestedMetrics:availableMetrics.slice(0,3);
    setRawData(nextRecords);
    setCitySuggestion(pendingCity.suggestion);
    setCitySource(pendingCity.source);
    setCityMappings(appendSource
      ? [...cityMappings, pendingCity.mapping]
      : [pendingCity.mapping]);
    setPersonalCity(true);
    setVisibleMetrics(nextMetrics.length?nextMetrics:availableMetrics.slice(0,1));
    if(nextMetrics[0]??availableMetrics[0])setMetric(nextMetrics[0]??availableMetrics[0]);
    setCategory("ALL");
    setQuery("");
    setSelected(null);
    setScaleFactors({});
    setHiddenIds(new Set());
    setDimensionFilters({});
    setYearFrom(null);
    setYearTo(null);
    setPendingCity(null);
    setStatus(italian
      ?`Data City aggiornata con ${pendingCity.records.length} righe. Salvataggio locale attivo.`
      :`Data City updated with ${pendingCity.records.length} rows. Local saving is enabled.`);
    if(queuedFiles.length)processNextQueuedFile();
  };
  const discardPendingCity=()=>{
    setPendingCity(null);
    setStatus(italian?"Bozza scartata; la città visualizzata non è cambiata.":"Draft discarded; the displayed city was not changed.");
    if(queuedFiles.length)processNextQueuedFile();
  };
  const enterVr=async()=>{const renderer=rendererRef.current;if(!renderer)return;const xr=(navigator as Navigator&{xr?:{requestSession:(mode:"immersive-vr")=>Promise<XRSession>}}).xr;if(!xr){setStatus(italian?"WebXR non disponibile su questo dispositivo.":"WebXR is unavailable on this device.");return;}try{const session=await xr.requestSession("immersive-vr");renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType("local-floor");await renderer.xr.setSession(session);renderer.setAnimationLoop(()=>renderer.render(sceneRef.current!,cameraRef.current!));}catch{setStatus(italian?"Impossibile avviare il visore VR.":"Unable to start the VR headset.");}};
  const selectedMetricFields = selected
    ? numericFields.filter((field) => getMetricValue(selected, field) !== null)
    : [];
  const selectedDisplayRecord = selected ? displayRecord(selected) : null;

  return (
    <main className="relative h-[calc(100dvh-64px)] min-h-[620px] overflow-hidden bg-[#070b16] text-slate-50"
      onDragEnter={event=>{if(personalScreen){event.preventDefault();setIsDragging(true);}}} onDragOver={event=>event.preventDefault()}
      onDragLeave={event=>{if(personalScreen&&!event.currentTarget.contains(event.relatedTarget as Node))setIsDragging(false);}}
      onDrop={event=>{event.preventDefault();if(!personalScreen)return;setIsDragging(false);startFileQueue(Array.from(event.dataTransfer.files));}}>
      <Seo title={personalScreen?"Data City 3D | Tatik.space":politicalExample?(italian?"Gruppi parlamentari · esempio Data City 3D | Tatik.space":"Parliamentary groups · Data City 3D example | Tatik.space"):italian?"Violenza domestica · esempio Data City 3D | Tatik.space":"Domestic violence · Data City 3D example | Tatik.space"} description={personalScreen?(italian?"Spazio personale separato per importare e visualizzare le tue fonti con l'assistente AI.":"A separate personal space to import and visualize your sources with the AI assistant."):politicalExample?(italian?"Esempio storico 3D dei gruppi parlamentari della Camera, con dati annuali 2006–2025.":"A 3D historical example of Chamber parliamentary groups, with annual data from 2006–2025."):(italian?"Esempio visivo 3D sulla violenza domestica e sui fenomeni e servizi collegati.":"A 3D visual example of domestic violence and related services.")} path={personalScreen?"/analysis/data-city-3d":politicalExample?"/analysis/data-reality/parties":"/analysis/data-reality"} language={language}/>
      <div ref={canvasHost} className="absolute inset-0"/>
      {personalScreen&&rawData.length===0&&<div className="pointer-events-none absolute inset-0 z-[5] hidden items-center justify-center pl-[340px] pr-6 sm:grid">
        <section aria-labelledby="create-city-title" className="pointer-events-auto w-full max-w-xl rounded-2xl border-2 border-cyan-300/70 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-5 text-left shadow-[0_0_70px_rgba(34,211,238,0.25)]">
          <p className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/40 bg-fuchsia-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-fuchsia-100"><Upload className="h-3.5 w-3.5"/>{uiCopy("Funzione principale · inizia qui","Main feature · start here")}</p>
          <h2 id="create-city-title" className="mt-3 text-xl font-bold text-white">{uiCopy("Crea la tua città virtuale dai tuoi dati","Build your virtual city from your data")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{uiCopy("Carica anche decine di documenti e fonti. L'assistente AI individua anni, indicatori e filtri; tu controlli ogni bozza prima di inserirla nel tuo spazio personale.","Upload dozens of documents and sources. The AI assistant identifies years, indicators and filters; you review every draft before adding it to your personal space.")}</p>
          {!authLoading&&isAuthenticated&&<Button type="button" size="lg" className="mt-4 w-full bg-cyan-300 font-semibold text-slate-950 hover:bg-cyan-200" onClick={()=>fileInputRef.current?.click()} disabled={isProcessing||Boolean(pendingCity)||queuedFiles.length>0}><Upload className="mr-2 h-4 w-4"/>{uiCopy("Carica fonti e crea la città","Upload sources and create your city")}</Button>}
          {!authLoading&&!isAuthenticated&&<Link href="/login" className="mt-4 block rounded-lg bg-cyan-300 px-4 py-3 text-center text-sm font-semibold text-slate-950">{uiCopy("Accedi per iniziare a caricare","Sign in to start uploading")}</Link>}
          <p className="mt-2 text-[10px] text-slate-400">{uiCopy(`Fino a ${MAX_SOURCE_BATCH_FILES} file per volta · revisione prima di ogni aggiunta`,`Up to ${MAX_SOURCE_BATCH_FILES} files at a time · review before each addition`)}</p>
          {!showingPoliticalTest&&<Link href="/analysis/data-reality" className="mt-3 inline-block text-xs text-cyan-200 underline underline-offset-2">{italian?"Vuoi vedere prima un esempio? Guarda Violenza domestica.":"Want to see an example first? Explore Domestic violence."}</Link>}
          {!showingPoliticalTest&&<Link href="/analysis/data-reality/parties" className="mt-2 inline-block text-xs text-cyan-200 underline underline-offset-2">{italian?"Oppure guarda i gruppi parlamentari.":"Or explore parliamentary groups."}</Link>}
        </section>
      </div>}
      {isDragging&&personalScreen&&<div className="pointer-events-none absolute inset-3 z-30 grid place-items-center rounded-2xl border-2 border-dashed border-cyan-400 bg-slate-950/75 backdrop-blur-sm"><div className="text-center"><Upload className="mx-auto mb-2 h-8 w-8 text-cyan-400"/><p className="font-semibold">{italian?"Rilascia una fonte":"Drop a source"}</p><p className="mt-1 text-xs text-slate-400">CSV · XLSX · JSON · PDF · DOCX · TXT · MD</p></div></div>}

      <aside className="absolute left-2 top-2 z-10 w-[calc(100%-1rem)] max-h-[48%] overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/92 p-3 shadow-2xl backdrop-blur-xl sm:left-4 sm:top-4 sm:w-[330px] sm:max-h-[calc(100%-32px)] sm:p-4">
        <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3"><Box className="h-5 w-5 text-cyan-400"/><div><h1 className="font-semibold">{uiCopy("Data City 3D","Data City 3D")}</h1><p className="mt-0.5 text-[10px] uppercase tracking-wide text-cyan-300">{personalScreen?uiCopy("Spazio personale separato","Separate personal space"):politicalExample?uiCopy("Esempio visivo · gruppi parlamentari","Visual example · parliamentary groups"):uiCopy("Esempio visivo · violenza domestica","Visual example · domestic violence")}</p></div></div>
        <div className="mb-3 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-[11px] leading-relaxed text-cyan-100">
          {personalScreen
            ?showingPoliticalTest
              ?italian?"SERIE STORICA UFFICIALE · Camera dei deputati, 2006–2025. Una corsia per ogni gruppo parlamentare ufficiale e un edificio per ogni anno; il Gruppo Misto non è un partito.":"OFFICIAL HISTORICAL SERIES · Chamber of Deputies, 2006–2025. One street per official parliamentary group and one building per year; Misto is not a political party."
              :showingOfficialPreview
                ?italian?"Anteprima temporanea dei dati ufficiali: esplora la città 3D subito. Non viene salvata tra le tue fonti personali.":"Temporary preview of official data: explore the 3D city now. It is not saved among your personal sources."
                :italian?"Importa più fonti, esamina i suggerimenti dell'assistente AI e crea qui la tua visualizzazione.":"Import multiple sources, review the AI assistant's suggestions, and build your visualization here."
            :politicalExample
              ?italian?"Serie ufficiale della Camera dei deputati, 2006–2025: una corsia per gruppo parlamentare e un edificio per anno. I valori sono iscritti al gruppo, non risultati elettorali.":"Official Chamber of Deputies series, 2006–2025: one street per parliamentary group and one building per year. Values represent group membership, not election results."
              :italian?`Esempio basato su ${OFFICIAL_METRICS.length} indicatori costruiti con statistiche reali e fonti ufficiali (Istat, Ministero dell'Interno, DAP, SIOSS e atti ufficiali). Anni, popolazioni e definizioni restano distinti: un'indagine non è una denuncia.`
                :`Built from ${OFFICIAL_METRICS.length} indicators using real official statistics (Istat, Ministry of the Interior, DAP, SIOSS and official acts). Years, populations and definitions remain distinct: a survey is not a police report.`}
        </div>
        <section className={personalScreen?"rounded-xl border-2 border-cyan-300/50 bg-gradient-to-br from-cyan-400/10 to-fuchsia-400/5 p-3 shadow-[0_0_30px_rgba(34,211,238,0.12)]":"rounded-lg border border-cyan-400/20 bg-slate-900/70 p-2.5"}>
          {personalScreen&&<>
          <div className="flex items-center gap-2"><span className="rounded-full bg-fuchsia-400/15 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-fuchsia-100">{uiCopy("Inizia qui","Start here")}</span><h2 className="text-sm font-bold text-white">{uiCopy("Crea la tua Data City 3D","Create your Data City 3D")}</h2></div>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">{uiCopy(`Puoi aggiungere fino a ${MAX_SOURCE_BATCH_FILES} fonti per volta: l'assistente le analizza in sequenza e tu verifichi ogni bozza prima di inserirla nella città.`,`Add up to ${MAX_SOURCE_BATCH_FILES} sources at a time: the assistant analyzes them in sequence, and you review each draft before adding it to your city.`)}</p>
          <input ref={fileInputRef} type="file" multiple accept=".csv,.xlsx,.json,.pdf,.docx,.txt,.md" className="sr-only" aria-label={italian?"Seleziona documenti e fonti":"Select documents and sources"} disabled={isProcessing||Boolean(pendingCity)||queuedFiles.length>0} onChange={event=>{const files=Array.from(event.target.files??[]);event.target.value="";startFileQueue(files);}}/>
          {(!authLoading&&isAuthenticated)&&<Button type="button" size="sm" className="mt-2 h-9 w-full bg-cyan-300 text-xs font-semibold text-slate-950 hover:bg-cyan-200" onClick={()=>fileInputRef.current?.click()} disabled={isProcessing||Boolean(pendingCity)||queuedFiles.length>0}><Upload className="mr-2 h-4 w-4"/>{uiCopy("Carica documenti e fonti","Upload documents and sources")}</Button>}
          {(!authLoading&&!isAuthenticated)&&<Link href="/login" className="mt-2 block rounded-md bg-cyan-300 px-3 py-2 text-center text-xs font-semibold text-slate-950">{uiCopy("Accedi per iniziare","Sign in to get started")}</Link>}
          <p className="mt-1 text-[10px] text-slate-500">{italian?`Fonti già aggiunte: ${importedSourceCount}. Puoi selezionare fino a ${MAX_SOURCE_BATCH_FILES} file: l'assistente li elabora in sequenza e richiede la revisione di ogni bozza.`:`Sources already added: ${importedSourceCount}. Select up to ${MAX_SOURCE_BATCH_FILES} files: the assistant processes them in sequence and asks you to review every draft.`}</p>
          <label className="mt-2 block text-[10px] text-slate-300">{italian?"URL diretto a CSV o JSON pubblico":"Direct URL to a public CSV or JSON"}
            <div className="mt-1 flex gap-1.5">
              <Input value={cityUrl} onChange={event=>setCityUrl(event.target.value)} placeholder="https://…" className="h-8 min-w-0 border-white/10 bg-slate-900 text-xs" disabled={isProcessing||Boolean(pendingCity)||queuedFiles.length>0}/>
              <Button type="button" size="sm" className="h-8 shrink-0 text-[10px]" onClick={()=>void handleUrlImport()} disabled={isProcessing||Boolean(pendingCity)||queuedFiles.length>0||!cityUrl.trim()}>{italian?"Analizza":"Analyze"}</Button>
            </div>
          </label>
          <label className="mt-2 flex items-center gap-2 text-[10px] text-slate-300">
            <input type="checkbox" checked={appendSource} onChange={event=>setAppendSource(event.target.checked)} className="accent-cyan-400"/>
            {italian?"Aggiungi alla tua città invece di sostituirla":"Append to your city instead of replacing it"}
          </label>
          {!authLoading&&!isAuthenticated&&<p className="mt-2 text-[10px] text-amber-200">{italian?"Accedi per usare l'assistente AI.":"Sign in to use the AI assistant."} <Link href="/login" className="underline">{italian?"Accedi":"Sign in"}</Link></p>}
          <p className="mt-2 text-[10px] leading-relaxed text-slate-500">{italian?"L'AI riceve un campione delle tabelle o il testo estratto dai documenti. Il provider può applicare le proprie condizioni di conservazione: non caricare dati riservati. La città approvata resta salvata solo su questo browser.":"AI receives a table sample or text extracted from documents. The provider may apply its own retention terms: do not upload confidential data. The approved city is saved only in this browser."}</p>
          {pendingCity&&<div className="mt-3 rounded-md border border-amber-300/30 bg-amber-300/5 p-2">
            <p className="text-[10px] font-semibold text-amber-100">{italian?"Bozza dell'assistente · da verificare":"Assistant draft · review required"}</p>
            {queuedFiles.length>0&&<p className="mt-1 text-[10px] text-cyan-200">{italian?`${queuedFiles.length} file restanti in coda: approva o scarta questa bozza per continuare.`:`${queuedFiles.length} files remain in the queue: approve or discard this draft to continue.`}</p>}
            <p className="mt-1 text-[10px] text-slate-200">{pendingCity.suggestion.summary}</p>
            <p className="mt-1 text-[10px] text-slate-400">{italian?"Fonte":"Source"}: {pendingCity.source.name}{pendingCity.suggestion.yearColumn?` · ${italian?"Anno":"Year"}: ${pendingCity.suggestion.yearColumn}`:""}{pendingCity.suggestion.titleColumn?` · ${italian?"Etichetta":"Label"}: ${pendingCity.suggestion.titleColumn}`:""}</p>
            <p className="mt-1 text-[10px] text-slate-400">{italian?"Indicatori":"Measures"}: {pendingCity.suggestion.metricColumns.join(", ")||"—"} · {italian?"Filtri":"Filters"}: {[pendingCity.suggestion.categoryColumn,pendingCity.suggestion.geographyColumn,...pendingCity.suggestion.filterColumns].filter(Boolean).join(", ")||"—"}</p>
            <p className="mt-1 text-[10px] text-slate-400">{italian?"Unità e aggregazione":"Unit and aggregation"}: {pendingCity.suggestion.unit||"—"} · {pendingCity.suggestion.aggregation}</p>
            {pendingCity.suggestion.notes.map((note,index)=><p key={`${index}-${note}`} className="mt-1 text-[10px] text-amber-200">{note}</p>)}
            {pendingCity.records.length>0?<div className="mt-2 max-h-32 overflow-auto rounded bg-slate-950/80 p-1.5">
              {pendingCity.records.slice(0,6).map(record=><div key={record.id} className="border-b border-white/5 py-1 text-[10px] text-slate-200">
                <p>{getRecordYear(record)??"—"} · {record.title} · {pendingCity.suggestion.metricColumns.slice(0,2).map(field=>`${field}: ${getMetricValue(record,field)??"—"}`).join(" · ")}</p>
                {typeof record.raw.Evidenza==="string"&&<p className="mt-0.5 whitespace-pre-wrap text-[9px] leading-relaxed text-amber-100/80">{italian?"Evidenza":"Evidence"}: {record.raw.Evidenza.slice(0,360)}</p>}
              </div>)}
            </div>:<p className="mt-2 text-[10px] text-amber-200">{italian?"Nessun valore annuale esplicito individuato: non verranno inventati dati.":"No explicit annual values found; no data will be invented."}</p>}
            <div className="mt-2 flex gap-2">
              <Button type="button" size="sm" className="h-7 flex-1 text-[10px]" onClick={applyPendingCity} disabled={!pendingCity.records.length}>{italian?"Applica bozza":"Apply draft"}</Button>
              <Button type="button" size="sm" variant="ghost" className="h-7 text-[10px]" onClick={discardPendingCity}>{italian?"Scarta":"Discard"}</Button>
            </div>
          </div>}
          {!isProcessing&&!pendingCity&&queuedFiles.length>0&&<Button type="button" size="sm" className="mt-2 h-7 w-full text-[10px]" onClick={processNextQueuedFile}>{italian?`Elabora il prossimo file (${queuedFiles.length} in coda)`:`Process next file (${queuedFiles.length} queued)`}</Button>}
          <Link href="/analysis/data-reality" className="mt-2 block text-center text-[10px] text-cyan-300 underline">{italian?"Apri l'esempio violenza domestica":"Open domestic-violence example"}</Link>
          <Link href="/analysis/data-reality/parties" className="mt-1 block text-center text-[10px] text-cyan-300 underline">{italian?"Apri l'esempio dei gruppi parlamentari":"Open parliamentary-groups example"}</Link>
          <p role="status" aria-live="polite" className="mt-2 text-xs text-emerald-300">{status}</p>
          </>}
          {!personalScreen&&<div>
            <h2 className="text-[11px] font-medium text-cyan-100">{politicalExample?(italian?"Esempio: gruppi parlamentari":"Example: parliamentary groups"):(italian?"Esempio: violenza domestica":"Example: domestic violence")}</h2>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-400">{politicalExample?(italian?"20 anni di dati della Camera: 41 denominazioni di gruppo, una corsia per gruppo e un edificio per anno.":"20 years of Chamber data: 41 group names, one street per group and one building per year."):(italian?`${OFFICIAL_METRICS.length} indicatori basati su statistiche reali e ufficiali. Esplora fonti, definizioni, corsie e anni distinti.`:`${OFFICIAL_METRICS.length} indicators based on real official statistics. Explore their sources, definitions, streets and distinct year ranges.`)}</p>
            <Link href={politicalExample?"/analysis/data-reality":"/analysis/data-reality/parties"} className="mt-2 block text-center text-[10px] text-cyan-300 underline">{politicalExample?(italian?"Apri l'esempio violenza domestica":"Open domestic-violence example"):(italian?"Apri l'esempio dei gruppi parlamentari":"Open parliamentary-groups example")}</Link>
            <Link href="/analysis/data-city-3d" className="mt-3 block">
              <Button type="button" className="h-8 w-full text-[10px]">{italian?"Crea la tua Data City nello spazio personale":"Create your Data City in a separate space"}</Button>
            </Link>
          </div>}
        </section>
        <div className="mt-3 rounded-lg border border-white/10 bg-slate-900/70 p-2.5">
          <p className="text-[11px] font-medium text-slate-300">{italian?"Strade parallele · scegli i report":"Parallel streets · choose reports"}</p>
          <div className="mt-2 flex gap-2">
            <Button type="button" variant="secondary" size="sm" className="h-7 flex-1 text-[10px]" onClick={selectAllMetrics} disabled={numericFields.every(field=>visibleMetrics.includes(field))}>{italian?`Tutte (${numericFields.length})`:`All (${numericFields.length})`}</Button>
            <Button type="button" variant="ghost" size="sm" className="h-7 flex-1 text-[10px]" onClick={restoreDefaultMetrics}>{showingPoliticalTest?(italian?"Ripristina tutte":"Restore all"):(italian?"Ripristina 3 corsie":"Restore 3 streets")}</Button>
          </div>
          <p className="mt-2 text-[10px] text-slate-400">{italian?`${visibleMetrics.length} di ${numericFields.length} indicatori visualizzati`:`${visibleMetrics.length} of ${numericFields.length} indicators displayed`}</p>
          <div className="mt-2 grid grid-cols-1 gap-1.5">{numericFields.map((field,index)=><label key={field} title={POLITICAL_TEST_GROUP_OFFICIAL_NAMES[field] ?? displayMetricLabel(field)} className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={visibleMetrics.includes(field)} onChange={()=>toggleMetric(field)} className="accent-cyan-400"/>
            <span className="h-2.5 w-2.5 rounded-sm" style={{backgroundColor:`#${SERIES_COLORS[index%SERIES_COLORS.length].toString(16).padStart(6,"0")}`}}/>
            <span className="truncate">{displayMetricLabel(field)}</span>
          </label>)}</div>
          <p className="mt-2 text-[10px] leading-relaxed text-slate-500">{italian?"Puoi selezionare tutti gli indicatori insieme. L'inquadratura si adatta al numero di corsie; le case dello stesso anno restano allineate.":"Select all indicators together. The camera fits the number of streets; buildings from the same year remain aligned."}</p>
        </div>
        {metricInfo&&<div className="mt-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2.5 text-[10px] leading-relaxed">
          <p className="font-medium text-cyan-100">{metricInfo.source} · {metricInfo.period}</p>
          <p className="mt-1 text-slate-300">{metricInfo.population}</p>
          <p className="mt-1 text-slate-400">{metricInfo.unit} · {metricInfo.note}</p>
          {metricInfo.comparison==="none"&&trendSummary.latestValue!==null&&trendSummary.previousYear===null&&<p className="mt-1 text-amber-200">{italian?"Dato puntuale: la fonte non fornisce un confronto storico omogeneo.":"Single observation: the source provides no comparable historical value."}</p>}
          {metricInfo.sourceUrl&&<a className="mt-2 inline-block text-cyan-300 underline underline-offset-2" href={metricInfo.sourceUrl} target="_blank" rel="noreferrer">{italian?"Fonte e definizione":"Source and definition"}</a>}
        </div>}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-slate-900/70 p-2.5"><p className="truncate text-[10px] text-slate-400">{italian?(metricInfo?.aggregation==="latest"?"Ultimo valore":"Totale periodo"):(metricInfo?.aggregation==="latest"?"Latest value":"Period total")}</p><p className="mt-1 text-lg font-semibold text-cyan-300">{formatMetricValue(summaryValue)}{metricInfo?.aggregation==="latest"&&trendSummary.latestYear?` · ${trendSummary.latestYear}`:""}</p></div>
          <div className="rounded-lg border border-white/10 bg-slate-900/70 p-2.5"><p className="truncate text-[10px] text-slate-400">{italian?(metricInfo?.comparison==="survey-rounds"?"Confronto rilevazioni":metricInfo?.comparison==="none"?"Variazione":"Variazione annuale"):(metricInfo?.comparison==="survey-rounds"?"Survey comparison":metricInfo?.comparison==="none"?"Change":"Yearly change")}</p><p className={`mt-1 text-lg font-semibold ${trendSummary.change === null ? "text-slate-300" : trendSummary.change > 0 ? "text-rose-300" : trendSummary.change < 0 ? "text-teal-300" : "text-amber-300"}`}>{trendSummary.change === null ? "—" : `${trendSummary.change > 0 ? "+" : ""}${trendSummary.change.toLocaleString(language,{maximumFractionDigits:2})}${metricInfo?.percentage?" p.p.":""}${trendSummary.changePercent === null ? "" : ` (${trendSummary.changePercent > 0 ? "+" : ""}${trendSummary.changePercent.toFixed(1)}%)`}`}{metricInfo?.comparison==="survey-rounds"&&trendSummary.previousYear&&trendSummary.latestYear?` · ${trendSummary.previousYear}–${trendSummary.latestYear}`:""}</p></div>
        </div>
        <div className="mt-2 rounded-lg border border-white/10 bg-slate-900/70 p-2.5 text-[10px] leading-relaxed text-slate-400">
          {showingPoliticalTest
            ?<><p>{italian?"Snapshot della composizione al 31 dicembre: ogni edificio è un anno, ogni corsia un gruppo parlamentare ufficiale. Gli zeri indicano che il gruppo non aveva iscritti o non era ancora costituito.":"Composition snapshot as of 31 December: each building is a year and each street an official parliamentary group. Zero means the group had no members or had not yet been formed."}</p><p className="mt-1">{italian?"Il Gruppo Misto non è un partito. Le denominazioni ufficiali cambiano nel tempo e restano separate; il totale può essere inferiore ai seggi previsti quando ci sono posti vacanti.":"Misto is not a political party. Official group names change over time and remain separate; totals may be below the number of seats when vacancies exist."}</p></>
            :<><p>{italian?"Linea in salita = aumento · linea in discesa = diminuzione.":"Rising line = increase · falling line = decrease."}</p>
            <p className="mt-1">{italian?"Altezza normalizzata all'interno di ogni corsia: confronta gli anni sulla stessa strada, non altezze tra indicatori diversi. Rilevazioni non annuali non vengono collegate da una linea.":"Height is normalized within each street: compare years on the same road, not heights across metrics. Non-annual survey points are not connected by a trend line."}</p>
            <p className="mt-1">{italian?"Le somme di flussi annuali contano eventi o procedimenti, non persone uniche. Stock carcerari e percentuali non vengono sommati.":"Sums of annual flows count events or proceedings, not unique people. Prison stocks and percentages are not summed."}</p>
            <p className="mt-1">{italian?"Edifici decorativi sullo sfondo: scenografia, non dati.":"Background buildings are scenery, not data."}</p>
            {!personalScreen&&<><a className="mt-2 inline-block text-cyan-300 underline underline-offset-2" href={OFFICIAL_SOURCE_PAGE} target="_blank" rel="noreferrer">{italian?"Fonte e metodologia · Ministero dell'Interno":"Source and methodology · Ministry of the Interior"}</a>
            <a className="ml-3 inline-block text-cyan-300 underline underline-offset-2" href={OFFICIAL_SOURCE} target="_blank" rel="noreferrer">CSV 2015–2024</a></>}</>}
        </div>
        <div className="mt-3 rounded-lg border border-white/10 bg-slate-900/70 p-2.5">
          <p className="mb-2 text-[11px] font-medium text-slate-300">{italian?"Intervallo temporale":"Year range"}</p>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[10px] text-slate-400">{italian?"Da anno":"From year"}
              <select value={yearFrom??""} onChange={event=>setYearFrom(event.target.value?Number(event.target.value):null)} className="mt-1 h-8 w-full rounded-md border border-white/10 bg-slate-900 px-2 text-xs">
                <option value="">{italian?"Tutti":"All"}</option>{yearOptions.map(year=><option key={year} value={year}>{year}</option>)}
              </select>
            </label>
            <label className="text-[10px] text-slate-400">{italian?"A anno":"To year"}
              <select value={yearTo??""} onChange={event=>setYearTo(event.target.value?Number(event.target.value):null)} className="mt-1 h-8 w-full rounded-md border border-white/10 bg-slate-900 px-2 text-xs">
                <option value="">{italian?"Tutti":"All"}</option>{yearOptions.map(year=><option key={year} value={year}>{year}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-2 flex gap-2">
            <Button type="button" variant="secondary" size="sm" className="h-7 flex-1 text-[10px]" disabled={!yearOptions.length} onClick={()=>{const latest=yearOptions[yearOptions.length-1];setYearFrom(Math.max(yearOptions[0],latest-9));setYearTo(latest);}}>{italian?"Ultimi 10 anni":"Last 10 years"}</Button>
            <Button type="button" variant="ghost" size="sm" className="h-7 flex-1 text-[10px]" onClick={()=>{setYearFrom(null);setYearTo(null);}}>{italian?"Tutti gli anni":"All years"}</Button>
          </div>
          <p className="mt-2 text-[10px] text-slate-500">{italian?`${filteredData.length} aggregati nell'intervallo selezionato`:`${filteredData.length} aggregates in selected range`}</p>
        </div>
        {categories.length>1&&<label className="mt-2 block text-[10px] text-slate-400">{italian?"Categoria":"Category"}
          <select value={category} onChange={event=>setCategory(event.target.value)} className="mt-1 h-8 w-full rounded-md border border-white/10 bg-slate-900 px-2 text-xs">
            <option value="ALL">{italian?"Tutte le categorie":"All categories"}</option>{categories.map(value=><option key={value} value={value}>{displayCategory(value)}</option>)}
          </select>
        </label>}
        {dimensionFilterFields.length>0&&<div className="mt-2 rounded-lg border border-white/10 bg-slate-900/70 p-2.5">
          <p className="text-[10px] font-medium text-cyan-100">{italian?"Filtri suggeriti dall'assistente":"Assistant-suggested filters"}</p>
          <div className="mt-2 max-h-56 space-y-2 overflow-y-auto pr-1">{dimensionFilterFields.map(field=>{
            const options=Array.from(new Set(rawData.map(record=>record.raw[field]).filter((value):value is Exclude<Scalar,null>=>value!==null&&value!==undefined).map(String))).sort((a,b)=>a.localeCompare(b));
            return <label key={field} className="block text-[10px] text-slate-400">{displayMetricLabel(field)}
              <select value={dimensionFilters[field]??""} onChange={event=>setDimensionFilters(current=>({...current,[field]:event.target.value}))} className="mt-1 h-8 w-full rounded-md border border-white/10 bg-slate-900 px-2 text-xs">
                <option value="">{italian?"Tutti":"All"}</option>{options.map(value=><option key={value} value={value}>{localizeDimensionValue(field, value, language)}</option>)}
              </select>
            </label>;
          })}</div>
        </div>}
        <Input value={query} onChange={event=>setQuery(event.target.value)} placeholder={italian?"Cerca un dato…":"Search data…"} className="mt-3 h-9 border-white/10 bg-slate-900"/>
        <div className="mt-3 flex items-center justify-between"><h2 className="text-sm font-medium">{italian?"Record visibili":"Visible records"} <span className="text-cyan-400">({filteredData.length})</span></h2><div className="flex gap-1"><Button variant="ghost" size="sm" onClick={addRecord} title={italian?"Aggiungi":"Add"}><Plus className="h-4 w-4"/></Button>{hiddenIds.size>0&&<Button variant="ghost" size="sm" onClick={()=>setHiddenIds(new Set())} title={italian?"Ripristina nascosti":"Restore hidden"}><Eye className="h-4 w-4"/></Button>}<Button variant="ghost" size="sm" onClick={resetView} title={italian?"Centra vista":"Reset view"}><RotateCcw className="h-4 w-4"/></Button></div></div>
        <div className="mt-2 space-y-1.5">{filteredData.map(record=>{const display=displayRecord(record);return <button type="button" key={record.id} onClick={()=>selectRecord(record,metric)} className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition ${selected?.id===record.id?"border-cyan-400/70 bg-cyan-400/15":"border-transparent bg-slate-900/70 hover:border-white/15"}`}><span className="min-w-0 truncate"><strong>{record.id}</strong> · {display.title}</span><span className="ml-2 shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px]">{display.category}</span></button>})}</div>
      </aside>

      {selected&&selectedDisplayRecord&&<aside className="absolute bottom-16 right-2 z-10 max-h-[42%] w-[calc(100%-1rem)] overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl sm:bottom-auto sm:right-4 sm:top-4 sm:w-[310px] sm:max-h-[calc(100%-32px)]">
        <div className="flex items-start justify-between gap-3"><div className="min-w-0 flex-1"><p className="text-xs text-cyan-400">{selected.id}</p><Input value={selectedDisplayRecord.title} onChange={event=>updateSelected({title:event.target.value})} className="mt-1 h-9 border-white/10 bg-slate-900 px-2 font-semibold"/></div><button type="button" onClick={()=>setSelected(null)} className="rounded-md p-1 text-slate-400 hover:bg-white/10" aria-label={italian?"Chiudi":"Close"}><X className="h-4 w-4"/></button></div>
        <p className="mt-3 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2 text-xs text-cyan-100">{getRecordYear(selected)??"—"} · {displayMetricLabel(metric)}: <strong>{formatMetricValue(getMetricValue(selected,metric))}</strong>{!metricInfo?.percentage&&metricInfo?.unit&&!metricInfo.unit.toLowerCase().startsWith("euro")?` ${metricInfo.unit}`:""}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">{selectedMetricFields.map(field=>{const value=getMetricValue(selected,field);const info=getMetricInfo(field);return <div key={field} className="rounded-md border border-white/10 bg-slate-900/60 p-2" title={info?.population}><p className="text-[10px] text-slate-400">{displayMetricLabel(field)}</p><p className="mt-1 text-sm font-medium">{formatMetricValue(value,info)}{!info?.percentage&&!info?.unit.toLowerCase().startsWith("euro")&&info?.unit?` ${info.unit}`:""}</p></div>;})}</div>
        {metricInfo&&<div className="mt-3 rounded-lg border border-white/10 bg-slate-900/60 p-2.5 text-[10px] leading-relaxed text-slate-300"><p className="font-medium text-cyan-200">{metricInfo.source} · {metricInfo.period}</p><p className="mt-1">{metricInfo.population} · {metricInfo.unit}</p><p className="mt-1 text-slate-400">{metricInfo.note}</p>{metricInfo.sourceUrl&&<a className="mt-2 inline-block text-cyan-300 underline underline-offset-2" href={metricInfo.sourceUrl} target="_blank" rel="noreferrer">{italian?"Apri la fonte":"Open source"}</a>}</div>}
        <label className="mt-3 block text-xs text-slate-400">{italian?"Descrizione":"Description"}<textarea value={selectedDisplayRecord.summary} onChange={event=>updateSelected({summary:event.target.value})} className="mt-1 min-h-20 w-full resize-y rounded-md border border-white/10 bg-slate-900 p-2 text-sm text-slate-100"/></label>
        <p className="mt-3 text-xs text-slate-400">{italian?"Larghezza facciata":"Facade width"} · {Math.round((scaleFactors[`${selected.id}:${metric}`]??1)*100)}%</p><div className="mt-2 grid grid-cols-4 gap-2"><Button variant="secondary" size="sm" onClick={()=>scaleRecord(selected.id,metric,.8)} title={italian?"Riduci la larghezza":"Reduce width"}><Minus className="h-4 w-4"/></Button><Button variant="secondary" size="sm" onClick={()=>scaleRecord(selected.id,metric,1.25)} title={italian?"Aumenta la larghezza":"Increase width"}><Plus className="h-4 w-4"/></Button><Button variant="secondary" size="sm" onClick={()=>hideRecord(selected.id)} title={italian?"Nascondi questo anno":"Hide this year"}><EyeOff className="h-4 w-4"/></Button><Button variant="destructive" size="sm" onClick={()=>removeRecord(selected.id)} title={italian?"Rimuovi questo dato":"Remove this data"}><Trash2 className="h-4 w-4"/></Button></div>
      </aside>}
      <div className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-slate-950/85 px-4 py-2 text-xs text-slate-300 backdrop-blur-xl sm:flex"><Upload className="h-3.5 w-3.5"/>{italian?"Rotella: zoom · trascina: ruota · clic su una casa: dettagli":"Wheel: zoom · drag: rotate · click a building: details"}</div>
      <Button type="button" onClick={()=>void enterVr()} variant="secondary" className="absolute bottom-4 right-4 z-10">VR</Button>
    </main>
  );
}
