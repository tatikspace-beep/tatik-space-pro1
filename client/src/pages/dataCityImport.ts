import type { DataCityAssistantSuggestion } from "../../../server/data-insight";
import type { DataRecord, Scalar } from "./dataRealityData";

type DataCitySample = {
  headers: string[];
  sample: Array<Record<string, string | number | boolean | null>>;
};

export type DataCitySource = { name: string; url?: string };
export type DataCitySourceMapping = {
  source: DataCitySource;
  suggestion: DataCityAssistantSuggestion;
};

function readColumn(record: DataRecord, column: string | null): Scalar {
  if (!column) return null;
  if (Object.prototype.hasOwnProperty.call(record.raw, column)) return record.raw[column];
  const key = Object.keys(record.raw).find(
    (candidate) => candidate.toLocaleLowerCase() === column.toLocaleLowerCase()
  );
  return key ? record.raw[key] : null;
}

function parseYear(value: Scalar): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 1000 && value <= 9999) {
    return value;
  }
  const match = String(value ?? "").match(/\b(1\d{3}|20\d{2}|21\d{2})\b/);
  return match ? Number(match[0]) : null;
}

export function createDataCitySample(records: DataRecord[]): DataCitySample {
  const headers = Array.from(new Set(records.flatMap((record) => Object.keys(record.raw)))).slice(0, 80);
  const sample = records.slice(0, 12).map((record) =>
    Object.fromEntries(
      headers.map((header) => {
        const value = record.raw[header];
        return [
          header,
          typeof value === "string" ? value.slice(0, 300) : value,
        ];
      })
    )
  );
  return { headers, sample };
}

export function mapDataCityTableRecords(
  records: DataRecord[],
  suggestion: DataCityAssistantSuggestion,
  sourceName: string
): DataRecord[] {
  return records.map((record, index) => {
    const raw: Record<string, Scalar> = { ...record.raw, Fonte: sourceName };
    const year = parseYear(readColumn(record, suggestion.yearColumn)) ?? parseYear(record.date);
    const title = String(readColumn(record, suggestion.titleColumn) ?? record.title).trim();
    const category = String(
      readColumn(record, suggestion.categoryColumn) ?? record.category
    ).trim();
    if (year !== null) {
      raw.Anno = year;
      raw.Data = String(year);
    }
    const firstMetric = suggestion.metricColumns
      .map((column) => readColumn(record, column))
      .find((value): value is number => typeof value === "number");
    const normalizedTitle = title || `${sourceName} · ${index + 1}`;
    const normalizedCategory = category || "Dati importati";
    raw.Titolo = normalizedTitle;
    raw.Categoria = normalizedCategory;
    return {
      ...record,
      id: record.id || `DATA-${index + 1}`,
      title: normalizedTitle,
      category: normalizedCategory,
      value: firstMetric ?? record.value,
      date: year === null ? record.date : String(year),
      raw,
    };
  });
}

export function namespaceDataCityRecords(
  records: DataRecord[],
  suggestion: DataCityAssistantSuggestion,
  source: DataCitySource
): { records: DataRecord[]; mapping: DataCitySourceMapping } {
  const sourceName = source.name;
  const fields = Array.from(new Set([
    ...suggestion.metricColumns,
    suggestion.geographyColumn,
    ...suggestion.filterColumns,
  ].filter((field): field is string => Boolean(field))));
  const namespacedFields = new Map(fields.map((field) => [field, `${sourceName} · ${field}`]));
  const scopedRecords = records.map((record) => {
    const raw = { ...record.raw };
    namespacedFields.forEach((scopedField, field) => {
      if (Object.prototype.hasOwnProperty.call(raw, field)) {
        raw[scopedField] = raw[field];
        delete raw[field];
      }
    });
    return { ...record, raw };
  });
  const scopedSuggestion: DataCityAssistantSuggestion = {
    ...suggestion,
    metricColumns: suggestion.metricColumns.map((field) => namespacedFields.get(field) ?? field),
    geographyColumn: suggestion.geographyColumn
      ? namespacedFields.get(suggestion.geographyColumn) ?? suggestion.geographyColumn
      : null,
    filterColumns: suggestion.filterColumns.map((field) => namespacedFields.get(field) ?? field),
  };
  return {
    records: scopedRecords,
    mapping: { source, suggestion: scopedSuggestion },
  };
}

export function createDataCityDocumentRecords(
  suggestion: DataCityAssistantSuggestion,
  sourceName: string
): DataRecord[] {
  return suggestion.records.map((draft, index) => {
    const values = Object.fromEntries(
      Object.entries(draft.values).filter(([, value]) => Number.isFinite(value))
    );
    const firstValue = Object.values(values)[0] ?? 0;
    const id = `DOC-${draft.year}-${String(index + 1).padStart(3, "0")}`;
    const title = draft.title.trim() || `${sourceName} · ${draft.year}`;
    const category = draft.category.trim() || "Estratto da documento";
    return {
      id,
      title,
      category,
      value: firstValue,
      date: String(draft.year),
      summary: `${draft.evidence} · Fonte: ${sourceName}`,
      raw: {
        ID: id,
        Anno: draft.year,
        Data: String(draft.year),
        Titolo: title,
        Categoria: category,
        Fonte: sourceName,
        Evidenza: draft.evidence,
        ...values,
      },
    };
  });
}
