import { describe, expect, it } from "vitest";
import {
  OFFICIAL_DATA,
  OFFICIAL_METRIC_INFO,
  OFFICIAL_METRICS,
} from "./dataRealityData";
import {
  localizeCategory,
  localizeMetricInfo,
  localizeMetricLabel,
  localizeOfficialRecord,
} from "./dataRealityLocalization";

describe("Data City example localization", () => {
  it("translates every official metric and its metadata outside Italian", () => {
    for (const field of OFFICIAL_METRICS) {
      const sourceInfo = OFFICIAL_METRIC_INFO[field];
      const localizedInfo = localizeMetricInfo(sourceInfo, "en");

      expect(localizeMetricLabel(field, "en")).not.toBe(field);
      expect(localizedInfo.source).not.toBe(sourceInfo.source);
      expect(localizedInfo.period).not.toBe(sourceInfo.period);
      expect(localizedInfo.unit).not.toBe(sourceInfo.unit);
      expect(localizedInfo.population).not.toBe(sourceInfo.population);
      expect(localizedInfo.note).not.toBe(sourceInfo.note);
    }
  });

  it("localizes official records without changing imported or Italian records", () => {
    const official = OFFICIAL_DATA[0];
    const localized = localizeOfficialRecord(official, "en");

    expect(localized.title).toBe(`Italy · ${official.date}`);
    expect(localized.category).toBe("Official sources");
    expect(localized.summary).not.toBe(official.summary);
    expect(localizeOfficialRecord(official, "it")).toBe(official);

    const imported = { ...official, id: "IMPORT-1" };
    expect(localizeOfficialRecord(imported, "en")).toBe(imported);
  });

  it("localizes the official category while preserving the filter value", () => {
    expect(localizeCategory("Fonti ufficiali", "en")).toBe("Official sources");
    expect(localizeCategory("Fonti ufficiali", "it")).toBe("Fonti ufficiali");
  });
});
