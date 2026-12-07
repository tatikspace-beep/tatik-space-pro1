import { describe, expect, it } from "vitest";
import {
  getDataLabCopy,
  PATH_LANGUAGES,
} from "./youngProfessionalsDataLocalization";
import {
  formatAgeCaption,
  getPathPageCopy,
  LEARNING_PATH_LANGUAGES,
} from "./youngProfessionalsPathLocalization";

describe("learning path localization", () => {
  it("covers every language offered by the site selector", () => {
    expect(LEARNING_PATH_LANGUAGES).toEqual(PATH_LANGUAGES);

    for (const language of LEARNING_PATH_LANGUAGES) {
      const page = getPathPageCopy(language);
      const data = getDataLabCopy(language);
      expect(page.title, `${language} page title`).toBeTruthy();
      expect(page.chooseAge, `${language} age selector`).toBeTruthy();
      expect(
        page.minutesPerSession,
        `${language} session control`
      ).toBeTruthy();
      expect(page.privacy, `${language} privacy notice`).toBeTruthy();
      expect(data.labTitle, `${language} data lab`).toBeTruthy();
      expect(data.missionTitles).toHaveLength(16);
    }
  });

  it("formats age labels without changing the selected language", () => {
    expect(formatAgeCaption("es", "14-17")).toBe("Edades 14–17");
    expect(formatAgeCaption("it", "5-7")).toBe("Età 5–7");
    expect(getPathPageCopy("unsupported")).toEqual(getPathPageCopy("en"));
  });
});
