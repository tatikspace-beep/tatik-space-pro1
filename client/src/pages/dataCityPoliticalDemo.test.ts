import { describe, expect, it } from "vitest";
import {
  filterPersistableDataCityRecords,
  isPoliticalTestRecord,
  POLITICAL_TEST_DATA,
  POLITICAL_TEST_GROUP_OFFICIAL_NAMES,
  POLITICAL_TEST_METRICS,
  POLITICAL_TEST_SOURCE,
} from "./dataCityPoliticalDemo";
import { OFFICIAL_DATA } from "./dataRealityData";
import {
  localizeCategory,
  localizeDimensionValue,
  localizeMetricLabel,
  localizePoliticalTestRecord,
} from "./dataRealityLocalization";

describe("Data City political history", () => {
  it("contains 20 annual snapshots and complete group-by-year values", () => {
    expect(POLITICAL_TEST_DATA).toHaveLength(20);
    expect(POLITICAL_TEST_METRICS).toHaveLength(41);
    expect([
      ...new Set(POLITICAL_TEST_DATA.map(record => record.date)),
    ]).toEqual(Array.from({ length: 20 }, (_, index) => String(2006 + index)));
    expect(POLITICAL_TEST_SOURCE.url).toBe("https://dati.camera.it/sparql");
    expect(Object.keys(POLITICAL_TEST_GROUP_OFFICIAL_NAMES)).toHaveLength(41);

    const expectedTotals = [
      630, 630, 630, 630, 630, 629, 630, 630, 630, 630, 630, 630, 629, 629, 629,
      629, 400, 400, 400, 398,
    ];
    POLITICAL_TEST_DATA.forEach((record, index) => {
      const values = POLITICAL_TEST_METRICS.map(metric => record.raw[metric]);
      expect(values.every(value => typeof value === "number")).toBe(true);
      expect(values.reduce((sum, value) => sum + Number(value), 0)).toBe(
        expectedTotals[index]
      );
      expect(record.value).toBe(expectedTotals[index]);
    });

    const byYear = new Map(
      POLITICAL_TEST_DATA.map(record => [record.date, record])
    );
    expect(byYear.get("2006")?.raw[POLITICAL_TEST_METRICS[0]]).toBe(72);
    expect(byYear.get("2008")?.raw[POLITICAL_TEST_METRICS[0]]).toBe(0);
    expect(
      byYear.get("2022")?.raw[
        POLITICAL_TEST_METRICS.find(metric =>
          metric.includes("Fratelli d'Italia")
        ) ?? ""
      ]
    ).toBe(118);
    expect(
      byYear.get("2022")?.raw[
        POLITICAL_TEST_METRICS.find(metric =>
          metric.includes("Forza Italia - PPE")
        ) ?? ""
      ]
    ).toBe(44);
    expect(
      byYear.get("2022")?.raw[
        POLITICAL_TEST_METRICS.find(metric =>
          metric.includes("Noi Moderati")
        ) ?? ""
      ]
    ).toBe(9);
    expect(
      byYear.get("2022")?.raw[
        POLITICAL_TEST_METRICS.find(metric => metric.includes("Misto")) ?? ""
      ]
    ).toBe(9);
  });

  it("excludes the preview and official demo from personal saved records", () => {
    const personalRecord = { ...POLITICAL_TEST_DATA[0], id: "IMPORT-1" };

    expect(isPoliticalTestRecord(POLITICAL_TEST_DATA[0])).toBe(true);
    expect(
      filterPersistableDataCityRecords([
        OFFICIAL_DATA[0],
        POLITICAL_TEST_DATA[0],
        personalRecord,
      ])
    ).toEqual([personalRecord]);
  });

  it("localizes historical group labels, filters, and records outside Italian", () => {
    const record = localizePoliticalTestRecord(POLITICAL_TEST_DATA[0], "en");
    const groupMetric = POLITICAL_TEST_METRICS[0];

    expect(localizeMetricLabel(groupMetric, "en")).toBe(
      "Chamber seats · AN · Alleanza Nazionale"
    );
    expect(localizeMetricLabel(POLITICAL_TEST_METRICS[24], "en")).toBe(
      "Chamber seats · Misto · non-party group"
    );
    expect(POLITICAL_TEST_GROUP_OFFICIAL_NAMES[groupMetric]).toBe(
      "ALLEANZA NAZIONALE (AN)"
    );
    expect(localizeCategory("Composizione dei gruppi parlamentari", "en")).toBe(
      "Parliamentary group composition"
    );
    expect(localizeDimensionValue("Legislatura", "XV", "en")).toBe("XV");
    expect(record.title).toBe("Chamber of Deputies · 2006");
    expect(record.summary).toContain("31 December 2006");
    expect(record.raw.Fonte).toBe(
      "Italian Chamber of Deputies · parliamentary groups 2006–2025"
    );
  });
});
