import { describe, expect, it } from "vitest";
import {
  FULL_CURRICULUM,
  type AgeGroupId,
} from "./youngProfessionalsCurriculum";
import { CODING_ACTIVITY_EN } from "./youngProfessionalsCodingEnglish";
import {
  getCodingMissionContent,
  hasCodingActivityLocalization,
} from "./youngProfessionalsActivityLocalization";
import { LEARNING_PATH_LANGUAGES } from "./youngProfessionalsPathLocalization";

describe("learning path activity localization", () => {
  it.each(LEARNING_PATH_LANGUAGES)(
    "provides complete %s coding copy for all ages and activities",
    language => {
      const ageGroups: AgeGroupId[] = ["5-7", "8-10", "11-13", "14-17"];
      for (const ageGroup of ageGroups) {
        const curriculum = FULL_CURRICULUM[ageGroup];
        expect(hasCodingActivityLocalization(language, ageGroup)).toBe(true);

        for (const exercise of curriculum.coding) {
          const content = getCodingMissionContent(
            language,
            ageGroup,
            exercise.id
          );
          const english =
            CODING_ACTIVITY_EN[ageGroup][curriculum.coding.indexOf(exercise)];

          expect(content, exercise.id).not.toBeNull();
          expect(content?.title, exercise.id).toBeTruthy();
          expect(content?.goal, exercise.id).toBeTruthy();
          expect(content?.task, exercise.id).toBeTruthy();
          expect(content?.hint, exercise.id).toBeTruthy();
          if (language !== "it") {
            expect(content?.title, exercise.id).not.toBe(exercise.title);
            expect(content).not.toEqual({
              title: exercise.title,
              goal: exercise.goal,
              task: exercise.task,
              hint: exercise.hint,
            });
          }
          if (language !== "en" && language !== "it") {
            expect(content).not.toEqual(english);
          }
        }
      }
    }
  );

  it("does not claim unsupported coding locales have complete copy", () => {
    expect(hasCodingActivityLocalization("unsupported", "8-10")).toBe(false);
    expect(
      getCodingMissionContent("unsupported", "8-10", "8-10:coding-01")
    ).toBeNull();
  });
});
