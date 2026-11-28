import { describe, expect, it } from "vitest";
import {
  DATA_CITY_UI_LANGUAGES,
  DATA_CITY_UI_PHRASES,
  localizeDataCityUiCopy,
} from "./dataCityUiTranslations";

describe("Data City UI translations", () => {
  it("provides a non-empty phrase for every supported language", () => {
    expect(DATA_CITY_UI_LANGUAGES).toHaveLength(21);
    for (const phrase of Object.values(DATA_CITY_UI_PHRASES)) {
      for (const language of DATA_CITY_UI_LANGUAGES) {
        expect(phrase[language]).toBeTruthy();
      }
    }
  });

  it("preserves source copy for English and Italian and localizes Italian aliases", () => {
    const english = "Apply draft";
    const italian = "Applica bozza";
    expect(localizeDataCityUiCopy(english, "en")).toBe(english);
    expect(localizeDataCityUiCopy(italian, "it")).toBe(italian);
    expect(localizeDataCityUiCopy(italian, "fr")).toBe("Appliquer le brouillon");
    expect(localizeDataCityUiCopy(english, "es")).toBe("Aplicar borrador");
    expect(localizeDataCityUiCopy("Esempio violenza domestica", "it")).toBe("Esempio violenza domestica");
    expect(localizeDataCityUiCopy("Parliamentary groups example", "fr")).toBe("Exemple de groupes parlementaires");
  });

  it("localizes dynamic templates without losing or altering placeholder values", () => {
    const template = "New data point {year}";
    expect(localizeDataCityUiCopy(template, "de")).toBe("Neuer Datenpunkt {year}");
    expect(localizeDataCityUiCopy("New data point 2032", "de")).toBe("Neuer Datenpunkt 2032");
    expect(localizeDataCityUiCopy("Imported data 2006–2025", "fr")).toBe("Données importées 2006–2025");
    expect(localizeDataCityUiCopy("Dati importati 2006–2025", "es")).toBe("Datos importados 2006–2025");
    expect(localizeDataCityUiCopy("Nuovo dato 2032", "ja")).toBe("2032 年の新しいデータ点");
    expect(localizeDataCityUiCopy(
      "Assistant provider-x: draft ready for 4 rows. Review filters and definitions before applying it.",
      "es",
    )).toBe("Asistente provider-x: borrador listo con 4 filas. Revisa filtros y definiciones antes de aplicarlo.");
    expect(localizeDataCityUiCopy("New data point 2032", "en")).toBe("New data point 2032");
  });

  it("leaves unknown or user-provided copy unchanged", () => {
    const custom = "A label entered by the user";
    expect(localizeDataCityUiCopy(custom, "ja")).toBe(custom);
    expect(localizeDataCityUiCopy("Apply draft", "xx")).toBe("Apply draft");
  });
});
