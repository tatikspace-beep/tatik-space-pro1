import { describe, expect, it } from "vitest";
import {
  filterPersonalDataRecords,
  getMetricValue,
  OFFICIAL_DATA,
  OFFICIAL_METRIC_INFO,
  OFFICIAL_METRICS,
  summarizeMetric,
} from "./dataRealityData";

describe("official data reality series", () => {
  it("keeps the temporary official preview out of personal saved records", () => {
    const imported = { ...OFFICIAL_DATA[0], id: "IMPORT-1" };

    expect(filterPersonalDataRecords([OFFICIAL_DATA[0], imported])).toEqual([imported]);
  });

  it("keeps unavailable years empty instead of treating them as zero", () => {
    const record = OFFICIAL_DATA.find((item) => item.date === "2010");

    expect(record).toBeDefined();
    expect(getMetricValue(record!, "Omicidi commessi")).toBeNull();
    expect(getMetricValue(record!, "Detenuti · stalking")).toBe(398);
  });

  it("sums annual flows but reports the latest prison stock without summing it", () => {
    const homicideSummary = summarizeMetric(
      OFFICIAL_DATA,
      "Omicidi commessi",
      OFFICIAL_METRIC_INFO["Omicidi commessi"]
    );
    const prisonSummary = summarizeMetric(
      OFFICIAL_DATA,
      "Detenuti · maltrattamenti famiglia",
      OFFICIAL_METRIC_INFO["Detenuti · maltrattamenti famiglia"]
    );

    expect(homicideSummary.total).toBe(3528);
    expect(homicideSummary.change).toBe(-21);
    expect(prisonSummary.total).toBe(7251);
    expect(prisonSummary.latestYear).toBe(2025);
  });

  it("compares survey rounds in percentage points without drawing an annualized change", () => {
    const summary = summarizeMetric(
      OFFICIAL_DATA,
      "Violenza fisica/sessuale 5a · IT 16-70",
      OFFICIAL_METRIC_INFO["Violenza fisica/sessuale 5a · IT 16-70"]
    );

    expect(summary.latestValue).toBe(11);
    expect(summary.change).toBeCloseTo(-0.2);
    expect(summary.changePercent).toBeNull();
    expect(summary.latestYear).toBe(2025);
  });

  it("includes the prior Istat survey round for foreign women and perpetrator groups", () => {
    const record2014 = OFFICIAL_DATA.find((item) => item.date === "2014");
    const record2025 = OFFICIAL_DATA.find((item) => item.date === "2025");
    const metric = "Violenza fisica/sessuale 5a · straniere 16-70";
    const summary = summarizeMetric(
      OFFICIAL_DATA,
      metric,
      OFFICIAL_METRIC_INFO[metric]
    );

    expect(getMetricValue(record2014!, metric)).toBe(12.4);
    expect(getMetricValue(record2025!, metric)).toBe(7.2);
    expect(
      getMetricValue(record2014!, "Violenza fis/sess 5a · partner/ex · IT")
    ).toBe(4.7);
    expect(
      getMetricValue(record2025!, "Violenza fis/sess 5a · non partner · straniere")
    ).toBe(4.2);
    expect(summary.change).toBeCloseTo(-5.2);
    expect(summary.changePercent).toBeNull();
  });

  it("does not produce change for a single survey observation", () => {
    const summary = summarizeMetric(
      OFFICIAL_DATA,
      "Violenza assistita nell'infanzia",
      OFFICIAL_METRIC_INFO["Violenza assistita nell'infanzia"]
    );

    expect(summary.latestValue).toBe(10.4);
    expect(summary.change).toBeNull();
    expect(summary.total).toBe(10.4);
  });

  it("keeps children hosted with women separate from residential-care counts", () => {
    const record2024 = OFFICIAL_DATA.find((item) => item.date === "2024");

    expect(record2024).toBeDefined();
    expect(getMetricValue(record2024!, "Figli ospitati · Case rifugio")).toBe(3013);
    expect(getMetricValue(record2024!, "Minori vittime · strutture non spec.")).toBe(1399);
    expect(getMetricValue(record2024!, "Servizi residenziali · 31/12")).toBe(30237);
    expect(
      OFFICIAL_METRIC_INFO["Servizi residenziali · 31/12"].note
    ).toContain("non misura la presenza di un genitore");
    expect(Object.keys(OFFICIAL_METRIC_INFO).sort()).toEqual(
      [...OFFICIAL_METRICS].sort()
    );
  });

  it("provides separate official spending series for shelters, centers, and minors' facilities", () => {
    const records = ["2020", "2021", "2022"].map((year) =>
      OFFICIAL_DATA.find((item) => item.date === year)!
    );
    const shelterMetric = "Spesa · Case rifugio";
    const residentialMetric = "Spesa · Residenziali minori";
    const centerSummary = summarizeMetric(
      OFFICIAL_DATA,
      "Spesa · Centri antiviolenza",
      OFFICIAL_METRIC_INFO["Spesa · Centri antiviolenza"]
    );

    expect(records.map((record) => getMetricValue(record, shelterMetric))).toEqual([
      8414389,
      10914851,
      6663562,
    ]);
    expect(records.map((record) => getMetricValue(record, residentialMetric))).toEqual([
      658995159,
      699539574,
      741033078,
    ]);
    expect(centerSummary.latestYear).toBe(2022);
    expect(centerSummary.latestValue).toBe(13188137);
    expect(centerSummary.change).toBe(283774);
    expect(
      getMetricValue(records[2], "Spesa · Area minori/famiglie")
    ).toBe(3308600008);
    expect(
      OFFICIAL_METRIC_INFO[residentialMetric].note
    ).toContain("strutture private");
  });

  it("keeps 2022 regional allocations separate from municipal spending", () => {
    const record2022 = OFFICIAL_DATA.find((item) => item.date === "2022")!;
    const centerMetric = "Fondi ripartiti · Centri antiviolenza";
    const shelterMetric = "Fondi ripartiti · Case rifugio";

    expect(getMetricValue(record2022, centerMetric)).toBe(15000000);
    expect(getMetricValue(record2022, shelterMetric)).toBe(15000000);
    expect(
      summarizeMetric(OFFICIAL_DATA, centerMetric, OFFICIAL_METRIC_INFO[centerMetric])
        .change
    ).toBeNull();
    expect(OFFICIAL_METRIC_INFO[centerMetric].note).toContain(
      "non la spesa effettivamente sostenuta"
    );
    expect(OFFICIAL_METRIC_INFO[shelterMetric].sourceUrl).toContain("22A06401");
  });
});
