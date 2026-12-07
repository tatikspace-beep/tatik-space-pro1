import { describe, expect, it } from "vitest";
import { FULL_CURRICULUM } from "./youngProfessionalsCurriculum";
import { DATA_ACTIVITY_EN } from "./youngProfessionalsDataEnglish";
import {
  getDataCategoryLabel,
  getDataLabCopy,
  getDataMissionContent,
  getDataMissionQuestion,
  getDataMissionTitle,
  getDataPathCopy,
  formatDataPathCopy,
  PATH_LANGUAGES,
} from "./youngProfessionalsDataLocalization";

describe("Data Analysis localization", () => {
  it("provides 16 distinct localized missions and complete lab controls in every supported language", () => {
    for (const language of PATH_LANGUAGES) {
      const copy = getDataLabCopy(language);
      const pathCopy = getDataPathCopy(language);
      const titles = Array.from({ length: 16 }, (_, index) =>
        getDataMissionTitle(language, index + 1)
      );

      expect(new Set(titles).size, `${language} mission titles`).toBe(16);
      expect(copy.labTitle, `${language} lab title`).toBeTruthy();
      expect(copy.filter, `${language} filter label`).toBeTruthy();
      expect(copy.checkAnswer, `${language} answer button`).toBeTruthy();
      expect(
        copy.nextQuestion,
        `${language} next-question button`
      ).toBeTruthy();
      expect(copy.finishChallenge, `${language} finish button`).toBeTruthy();
      expect(
        pathCopy.startSession,
        `${language} start-session button`
      ).toContain("{minutes}");
      expect(
        formatDataPathCopy(pathCopy.startSession, 10),
        `${language} formatted button`
      ).not.toContain("{minutes}");
      expect(
        pathCopy.confirmSession,
        `${language} confirmation button`
      ).toContain("{minutes}");

      for (const metric of ["count", "total", "average", "median"] as const) {
        for (const direction of ["highest", "lowest"] as const) {
          const question = getDataMissionQuestion(language, metric, direction);
          expect(question).toBeTruthy();
          expect(question.toLocaleLowerCase()).not.toContain(
            copy.group.toLocaleLowerCase()
          );
        }
      }

      const finalMission = getDataMissionContent(language, "5-7", 16);
      if (language === "en") {
        expect(finalMission.title).toBe("Tell What You Found");
      } else if (language === "it") {
        expect(finalMission.title).toBe(FULL_CURRICULUM["5-7"].data[15].title);
      } else {
        expect(finalMission.title).not.toBe(DATA_ACTIVITY_EN["5-7"][15].title);
      }
      expect(finalMission.task).toBeTruthy();
      expect(finalMission.hint).toBeTruthy();
    }
  });

  it("uses age- and exercise-specific English instructions for all 64 activities", () => {
    for (const ageGroup of ["5-7", "8-10", "11-13", "14-17"] as const) {
      for (let missionId = 1; missionId <= 16; missionId += 1) {
        const content = getDataMissionContent("en", ageGroup, missionId);

        expect(content.title).not.toBe(getDataMissionTitle("en", missionId));
        expect(content.goal).not.toBe(getDataLabCopy("en").taskFollowup);
        expect(content.task).not.toContain(getDataLabCopy("en").taskFollowup);
      }
    }

    expect(getDataMissionContent("en", "5-7", 1)).toMatchObject({
      title: "Color Hunt",
      goal: "Group by color",
      task: expect.stringContaining("12 safe objects"),
    });
    expect(getDataMissionContent("en", "8-10", 1)).toMatchObject({
      title: "A Well-Organized Table",
      task: expect.stringContaining("number of legs"),
    });
    expect(getDataMissionContent("en", "11-13", 1)).toMatchObject({
      title: "A CSV Is a Table",
      task: expect.stringContaining("synthetic CSV"),
    });
    expect(getDataMissionContent("en", "14-17", 1)).toMatchObject({
      title: "Inspect Data with Pandas",
      task: expect.stringContaining("Pandas"),
    });
  });

  it("provides complete localized copy for all 64 data activities in every learning-path language", () => {
    for (const language of PATH_LANGUAGES) {
      for (const ageGroup of ["5-7", "8-10", "11-13", "14-17"] as const) {
        const activityTitles: string[] = [];
        for (let missionId = 1; missionId <= 16; missionId += 1) {
          const content = getDataMissionContent(language, ageGroup, missionId);
          const italian = FULL_CURRICULUM[ageGroup].data[missionId - 1];
          const english = DATA_ACTIVITY_EN[ageGroup][missionId - 1];
          activityTitles.push(content.title);

          expect(
            content.title,
            `${language} ${ageGroup} ${missionId}`
          ).toBeTruthy();
          expect(
            content.goal,
            `${language} ${ageGroup} ${missionId}`
          ).toBeTruthy();
          expect(
            content.task,
            `${language} ${ageGroup} ${missionId}`
          ).toBeTruthy();
          expect(
            content.hint,
            `${language} ${ageGroup} ${missionId}`
          ).toBeTruthy();
          if (language !== "it") {
            expect(content).not.toEqual({
              title: italian.title,
              goal: italian.goal,
              task: italian.task,
              hint: italian.hint,
            });
          }
          if (language !== "en" && language !== "it") {
            expect(content).not.toEqual({
              ...english,
              hint: getDataLabCopy("en").hint,
            });
          }
        }
        expect(
          new Set(activityTitles).size,
          `${language} ${ageGroup} activity titles`
        ).toBe(16);
      }
    }
  });

  it("keeps the report exercise, category labels, and question aligned in Italian and English", () => {
    const englishMission = getDataMissionContent("en", "14-17", 16);
    const italianTask = FULL_CURRICULUM["14-17"].data[15].task;

    expect(italianTask).toContain("Osservazioni, Interpretazioni e Limiti");
    expect(englishMission.task).toContain(
      "Observations, Interpretations, and Limitations"
    );
    expect(getDataCategoryLabel("it", "Observations")).toBe("Osservazioni");
    expect(getDataCategoryLabel("it", "Interpretations")).toBe(
      "Interpretazioni"
    );
    expect(getDataCategoryLabel("it", "Limitations")).toBe("Limiti");
    expect(getDataCategoryLabel("en", "Observations")).toBe("Observations");
    expect(getDataMissionQuestion("it", "count", "highest")).toContain(
      "più record"
    );
    expect(getDataMissionQuestion("en", "count", "highest")).toContain(
      "most records"
    );
  });

  it("falls back to English for an unsupported language", () => {
    expect(getDataLabCopy("unsupported")).toEqual(getDataLabCopy("en"));
    expect(getDataMissionTitle("unsupported", 1)).toBe(
      getDataMissionTitle("en", 1)
    );
    expect(getDataPathCopy("unsupported")).toEqual(getDataPathCopy("en"));
  });
});
