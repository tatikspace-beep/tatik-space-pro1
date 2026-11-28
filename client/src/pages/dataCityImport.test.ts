import { describe, expect, it } from "vitest";
import {
  createDataCityDocumentRecords,
  createDataCitySample,
  mapDataCityTableRecords,
  namespaceDataCityRecords,
} from "./dataCityImport";
import type { DataCityAssistantSuggestion } from "../../../server/data-insight";
import type { DataRecord } from "./dataRealityData";

const tableSuggestion: DataCityAssistantSuggestion = {
  provider: "test",
  summary: "Serie annuale per territorio",
  yearColumn: "anno",
  titleColumn: "indicatore",
  categoryColumn: "gruppo",
  geographyColumn: "regione",
  filterColumns: ["regione", "sesso"],
  metricColumns: ["valore"],
  unit: "persone",
  aggregation: "sum",
  comparison: "annual",
  measureKind: "count",
  notes: [],
  records: [],
};

describe("Data City import mapping", () => {
  it("uses the reviewed column mapping to normalize years, labels and indicators", () => {
    const input: DataRecord[] = [{
      id: "DATA-001",
      title: "Record 1",
      category: "Altro",
      value: 5,
      date: "",
      summary: "",
      raw: { anno: "2021", indicatore: "Accoglienze", gruppo: "Servizi", regione: "Lazio", valore: 12 },
    }];

    const [record] = mapDataCityTableRecords(input, tableSuggestion, "accoglienze.csv");

    expect(record.date).toBe("2021");
    expect(record.raw.Anno).toBe(2021);
    expect(record.title).toBe("Accoglienze");
    expect(record.category).toBe("Servizi");
    expect(record.value).toBe(12);
    expect(record.raw.Fonte).toBe("accoglienze.csv");
  });

  it("limits the AI sample while retaining exact source headers", () => {
    const records: DataRecord[] = Array.from({ length: 20 }, (_, index) => ({
      id: `DATA-${index}`,
      title: `Record ${index}`,
      category: "Test",
      value: index,
      date: "2024",
      summary: "",
      raw: { anno: 2024, valore: index, regione: "Lazio" },
    }));

    const sample = createDataCitySample(records);

    expect(sample.headers).toEqual(["anno", "valore", "regione"]);
    expect(sample.sample).toHaveLength(12);
    expect(sample.sample[0]).toEqual({ anno: 2024, valore: 0, regione: "Lazio" });
  });

  it("preserves source evidence on document-derived draft records", () => {
    const suggestion: DataCityAssistantSuggestion = {
      ...tableSuggestion,
      metricColumns: ["utenti accolti"],
      records: [{
        year: 2023,
        title: "Utenti accolti",
        category: "Accoglienza",
        values: { "utenti accolti": 145 },
        evidence: "Nel 2023 sono stati accolti 145 utenti.",
      }],
    };

    const [record] = createDataCityDocumentRecords(suggestion, "relazione.pdf");

    expect(record.value).toBe(145);
    expect(record.raw["utenti accolti"]).toBe(145);
    expect(record.raw.Evidenza).toBe("Nel 2023 sono stati accolti 145 utenti.");
    expect(record.summary).toContain("relazione.pdf");
  });

  it("keeps metrics and filters from different sources in separate lanes", () => {
    const records: DataRecord[] = [{
      id: "DATA-001",
      title: "Record 1",
      category: "Test",
      value: 12,
      date: "2024",
      summary: "",
      raw: { anno: 2024, regione: "Lazio", valore: 12 },
    }];

    const { records: scopedRecords, mapping } = namespaceDataCityRecords(
      records,
      tableSuggestion,
      { name: "spesa.csv", url: "https://example.test/spesa.csv" }
    );

    expect(scopedRecords[0].raw["spesa.csv · valore"]).toBe(12);
    expect(scopedRecords[0].raw["spesa.csv · regione"]).toBe("Lazio");
    expect(scopedRecords[0].raw.valore).toBeUndefined();
    expect(mapping.suggestion.metricColumns).toEqual(["spesa.csv · valore"]);
    expect(mapping.suggestion.geographyColumn).toBe("spesa.csv · regione");
    expect(mapping.source.url).toBe("https://example.test/spesa.csv");
  });
});
