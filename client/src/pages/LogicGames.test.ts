import { describe, expect, it } from "vitest";
import { logicQuestions } from "./LogicGames";

describe("Pausa mentale question banks", () => {
  for (const locale of ["it", "en"] as const) {
    for (const age of ["kids", "youth", "adult"] as const) {
      it(`${locale}/${age} contains 12 answerable questions`, () => {
        const bank = logicQuestions[locale][age];

        expect(bank).toHaveLength(12);
        expect(bank.some((question) => question.visual)).toBe(true);
        expect(
          bank.some((question) => /alphabet|alfabet|alphanumeric/i.test(question.category)),
        ).toBe(true);
        for (const question of bank) {
          expect(question.correct).toBeGreaterThanOrEqual(0);
          expect(question.correct).toBeLessThan(question.options.length);

          if (question.visual) {
            expect(question.visual.cells).toHaveLength(9);
            expect(
              question.visual.cells.filter(cell => cell === null)
            ).toHaveLength(1);
            expect(question.visual.answers).toHaveLength(
              question.options.length
            );
          }
        }
      });
    }
  }
});
