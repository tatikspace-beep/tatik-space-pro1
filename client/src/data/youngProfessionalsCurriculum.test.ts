import { describe, expect, it } from "vitest";
import {
  AGE_GROUPS,
  calculateCurriculumDuration,
  FULL_CURRICULUM,
} from "./youngProfessionalsCurriculum";

describe("young professionals curriculum", () => {
  it("provides 16 complete exercises in each track for every age group", () => {
    for (const ageGroup of AGE_GROUPS) {
      const curriculum = FULL_CURRICULUM[ageGroup.id];
      expect(curriculum.coding).toHaveLength(16);
      expect(curriculum.data).toHaveLength(16);

      const exercises = [...curriculum.coding, ...curriculum.data];
      expect(new Set(exercises.map(exercise => exercise.id)).size).toBe(32);
      for (const exercise of exercises) {
        expect(exercise.title).toBeTruthy();
        expect(exercise.goal).toBeTruthy();
        expect(exercise.task).toBeTruthy();
        expect(exercise.hint).toBeTruthy();
        expect(exercise.durationMinutes).toBe(50);
      }
    }
  });

  it("calculates schedule estimates from session minutes and weekly frequency", () => {
    expect(calculateCurriculumDuration(10, 5)).toMatchObject({
      weeklyMinutes: 50,
      weeksPerTrack: 16,
      weeksTotal: 32,
      monthsPerTrack: 4,
      monthsTotal: 8,
      sessionsPerExercise: 5,
    });

    expect(calculateCurriculumDuration(20, 5)).toMatchObject({
      weeksPerTrack: 8,
      monthsPerTrack: 2,
      monthsTotal: 4,
      sessionsPerExercise: 3,
    });
  });
});
