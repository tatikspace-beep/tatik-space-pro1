import { describe, expect, it } from "vitest";
import { FULL_CURRICULUM } from "./youngProfessionalsCurriculum";
import {
  calculateCategoryScores,
  createCodingChallenge,
  createDataChallenge,
  createStoryChallenge,
  getAgeAppropriateCodingMission,
  getYoungExplorersGameType,
  getDataMission,
  getDataChallengeQuestion,
  isStorySequenceCorrect,
  runCodingProgram,
} from "./youngProfessionalsInteractive";

describe("in-browser learning challenges", () => {
  it("runs three progressively harder routes through age-appropriate coding grids", () => {
    for (const [ageGroup, exerciseId] of [
      ["5-7", "5-7:coding-01"],
      ["8-10", "8-10:coding-02"],
      ["11-13", "11-13:coding-03"],
      ["14-17", "14-17:coding-04"],
    ] as const) {
      for (const level of [1, 2, 3] as const) {
        const challenge = createCodingChallenge(ageGroup, exerciseId, level);
        const commands =
          level === 3
            ? [
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "right" as const
                ),
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "down" as const
                ),
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "left" as const
                ),
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "right" as const
                ),
              ]
            : [
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "down" as const
                ),
                ...Array.from(
                  { length: challenge.size - 1 },
                  () => "right" as const
                ),
              ];

        expect(runCodingProgram(challenge, commands)).toMatchObject({
          success: true,
          message: "reached-goal",
          position: challenge.goal,
          checkpointsVisited: challenge.checkpoints.length,
        });
      }
    }
  });

  it("finds a valid solution for every coding exercise and level in every age group", () => {
    const ageGroups = ["5-7", "8-10", "11-13", "14-17"] as const;
    for (const ageGroup of ageGroups) {
      for (let exerciseNumber = 1; exerciseNumber <= 16; exerciseNumber += 1) {
        const exerciseId = `${ageGroup}:coding-${String(exerciseNumber).padStart(2, "0")}`;
        for (const level of [1, 2, 3] as const) {
          const challenge = createCodingChallenge(ageGroup, exerciseId, level);
          const edge = challenge.size - 1;
          const commands =
            challenge.theme === "lava"
              ? level === 1
                ? [
                    ...Array.from({ length: edge }, () => "up" as const),
                    ...Array.from({ length: edge }, () => "right" as const),
                  ]
                : level === 2
                  ? [
                      ...Array.from({ length: edge }, () => "right" as const),
                      ...Array.from({ length: edge }, () => "up" as const),
                    ]
                  : [
                      ...Array.from({ length: edge }, () => "up" as const),
                      ...Array.from({ length: edge }, () => "right" as const),
                      ...Array.from({ length: edge }, () => "down" as const),
                      ...Array.from({ length: edge }, () => "up" as const),
                    ]
              : level === 3
                ? [
                    ...Array.from({ length: edge }, () => "right" as const),
                    ...Array.from({ length: edge }, () => "down" as const),
                    ...Array.from({ length: edge }, () => "left" as const),
                    ...Array.from({ length: edge }, () => "right" as const),
                  ]
                : [
                    ...Array.from({ length: edge }, () => "down" as const),
                    ...Array.from({ length: edge }, () => "right" as const),
                  ];

          expect(
            runCodingProgram(challenge, commands),
            `${exerciseId}, level ${level}`
          ).toMatchObject({
            success: true,
            message: "reached-goal",
            position: challenge.goal,
            checkpointsVisited: challenge.checkpoints.length,
          });
        }
      }
    }
  });

  it("validates all three story sequences and rejects wrong or incomplete orders", () => {
    for (const level of [1, 2, 3] as const) {
      const challenge = createStoryChallenge(level);
      expect(challenge.actions).toHaveLength(3);
      expect(isStorySequenceCorrect(challenge, challenge.solution)).toBe(true);
      expect(
        isStorySequenceCorrect(challenge, [...challenge.solution].reverse())
      ).toBe(false);
      expect(
        isStorySequenceCorrect(challenge, challenge.solution.slice(0, 2))
      ).toBe(false);
    }
  });

  it("maps every 5–7 coding exercise to its own activity instead of defaulting to the robot", () => {
    const expectedTypes = [
      "robot-route",
      "lava",
      "story",
      "movement",
      "dance",
      "race",
      "appearance",
      "stars",
      "space-meeting",
      "message",
      "two-scenes",
      "voice",
      "fish-loop",
      "maze",
      "catch-star",
      "project",
    ];

    const actualTypes = expectedTypes.map((_, index) =>
      getYoungExplorersGameType(
        `5-7:coding-${String(index + 1).padStart(2, "0")}`
      )
    );

    expect(actualTypes).toEqual(expectedTypes);
    expect(new Set(actualTypes).size).toBe(16);
    expect(getYoungExplorersGameType("8-10:coding-08")).toBeNull();
    expect(getYoungExplorersGameType("5-7:data-08")).toBeNull();
  });

  it("provides Scratch or Python challenges for every coding exercise from ages 8–17", () => {
    for (const [ageGroup, language] of [
      ["8-10", "Scratch"],
      ["11-13", "Python"],
      ["14-17", "Python"],
    ] as const) {
      for (let exerciseNumber = 1; exerciseNumber <= 16; exerciseNumber += 1) {
        const exerciseId = `${ageGroup}:coding-${String(exerciseNumber).padStart(2, "0")}`;
        const mission = getAgeAppropriateCodingMission(ageGroup, exerciseId);

        expect(
          mission,
          `${exerciseId} should have its own mission`
        ).not.toBeNull();
        expect(mission?.language).toBe(language);
        expect(mission?.steps).toHaveLength(3);
        expect(new Set(mission?.steps).size).toBe(3);
        expect(mission?.steps.join(" ").toLowerCase()).not.toContain("robot");
      }
    }

    expect(getAgeAppropriateCodingMission("5-7", "5-7:coding-01")).toBeNull();
    expect(getAgeAppropriateCodingMission("8-10", "8-10:data-01")).toBeNull();
    expect(
      getAgeAppropriateCodingMission("14-17", "14-17:coding-17")
    ).toBeNull();
  });

  it("uses a distinct lava-crossing challenge for the 5–7 second coding exercise", () => {
    const exerciseId = "5-7:coding-02";
    const levelOne = createCodingChallenge("5-7", exerciseId, 1);
    const levelTwo = createCodingChallenge("5-7", exerciseId, 2);
    const levelThree = createCodingChallenge("5-7", exerciseId, 3);

    expect(levelOne).toMatchObject({
      theme: "lava",
      size: 4,
      start: { x: 0, y: 3 },
      goal: { x: 3, y: 0 },
      walls: [
        { x: 1, y: 1 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: 2, y: 2 },
      ],
    });
    expect(createCodingChallenge("5-7", "5-7:coding-01").theme).toBe("robot");
    expect(
      runCodingProgram(levelOne, ["up", "up", "up", "right", "right", "right"])
    ).toMatchObject({ success: true });
    expect(
      runCodingProgram(levelTwo, ["right", "right", "right", "up", "up", "up"])
    ).toMatchObject({ success: true, checkpointsVisited: 1 });
    expect(
      runCodingProgram(levelThree, [
        "up",
        "up",
        "up",
        "right",
        "right",
        "right",
        "down",
        "down",
        "down",
        "up",
        "up",
        "up",
      ])
    ).toMatchObject({ success: true, checkpointsVisited: 2 });
  });

  it("reports invalid coding programs instead of granting completion", () => {
    const challenge = createCodingChallenge("8-10", "8-10:coding-01");

    expect(runCodingProgram(challenge, [])).toMatchObject({
      success: false,
      message: "empty-program",
    });
    expect(runCodingProgram(challenge, ["up"])).toMatchObject({
      success: false,
      message: "left-grid",
    });
    expect(runCodingProgram(challenge, ["right", "down"])).toMatchObject({
      success: false,
      message: "hit-wall",
    });
    const checkpointChallenge = createCodingChallenge(
      "8-10",
      "8-10:coding-01",
      2
    );
    const directRoute = [
      ...Array.from(
        { length: checkpointChallenge.size - 1 },
        () => "right" as const
      ),
      ...Array.from(
        { length: checkpointChallenge.size - 1 },
        () => "down" as const
      ),
    ];
    expect(runCodingProgram(checkpointChallenge, directRoute)).toMatchObject({
      success: false,
      message: "missing-checkpoint",
      checkpointsVisited: 0,
    });
  });

  it("matches the five-person animal survey with exactly five responses", () => {
    const challenge = createDataChallenge("5-7:data-04", "5-7");

    expect(challenge.records).toHaveLength(5);
    expect(challenge.records.every(record => record.value === 1)).toBe(true);
    expect(challenge.categories).toEqual(["Cats", "Dogs", "Rabbits"]);
    expect(
      calculateCategoryScores(challenge.records, challenge.categories, "count")
    ).toEqual([
      { category: "Cats", score: 3 },
      { category: "Dogs", score: 1 },
      { category: "Rabbits", score: 1 },
    ]);
    expect(challenge.questions).toEqual([
      {
        metric: "count",
        direction: "highest",
        answer: "Cats",
      },
    ]);
    expect(getDataChallengeQuestion(challenge.questions[0].metric)).toContain(
      "più record"
    );
  });

  it("maps all 64 data exercises to age-specific datasets and solvable questions", () => {
    const ageGroups = ["5-7", "8-10", "11-13", "14-17"] as const;
    for (const ageGroup of ageGroups) {
      const missions = new Set<number>();
      const exercises = FULL_CURRICULUM[ageGroup].data;
      expect(exercises, `${ageGroup} curriculum`).toHaveLength(16);
      for (const [index, exercise] of exercises.entries()) {
        const challenge = createDataChallenge(exercise.id, ageGroup);
        missions.add(challenge.mission.id);
        expect(challenge.categories).not.toEqual(["A", "B", "C"]);
        expect(challenge.questions).toHaveLength(1);
        expect(getDataMission(exercise.id)).toEqual(challenge.mission);
        expect(challenge.mission.id).toBe(index + 1);
        expect(challenge.categories.length).toBeGreaterThanOrEqual(2);
        expect(challenge.records.length).toBeGreaterThan(0);
        expect(
          challenge.records.every(record =>
            challenge.categories.includes(record.category)
          )
        ).toBe(true);
        expect(challenge.categories.join("")).not.toMatch(
          /[\u2600-\u27bf\ud800-\udfff]/
        );
        for (const question of challenge.questions) {
          const scores = calculateCategoryScores(
            challenge.records,
            challenge.categories,
            question.metric
          );
          const target =
            question.direction === "highest"
              ? Math.max(...scores.map(item => item.score))
              : Math.min(...scores.map(item => item.score));
          const winners = scores.filter(item => item.score === target);

          expect(winners).toHaveLength(1);
          expect(winners[0].category).toBe(question.answer);
        }
      }
      expect(missions.size, `${ageGroup} mission count`).toBe(16);
    }

    const colorSorting = createDataChallenge("5-7:data-01", "5-7");
    expect(colorSorting.categories).toEqual(["Red", "Yellow", "Blue"]);
    expect(colorSorting.records).toHaveLength(12);
    expect(
      calculateCategoryScores(
        colorSorting.records,
        colorSorting.categories,
        "count"
      )
    ).toEqual([
      { category: "Red", score: 5 },
      { category: "Yellow", score: 4 },
      { category: "Blue", score: 3 },
    ]);

    const shapeAndSize = createDataChallenge("5-7:data-02", "5-7");
    expect(shapeAndSize.categories).toHaveLength(4);
    expect(shapeAndSize.records).toHaveLength(10);

    const animalTable = createDataChallenge("8-10:data-01", "8-10");
    expect(animalTable.records).toHaveLength(5);
    expect(animalTable.categories).toEqual([
      "Water habitat",
      "Forest habitat",
      "Desert habitat",
    ]);

    const introductoryCsv = createDataChallenge("11-13:data-01", "11-13");
    expect(introductoryCsv.records).toHaveLength(6);
    expect(introductoryCsv.categories).toEqual(["Books", "Planets", "Plants"]);

    const pandasSchema = createDataChallenge("14-17:data-01", "14-17");
    expect(pandasSchema.records).toHaveLength(16);
    expect(pandasSchema.categories).toEqual(["Text", "Number", "Date"]);

    const animalTowers = createDataChallenge("5-7:data-05", "5-7");
    const quantityComparison = createDataChallenge("5-7:data-06", "5-7");
    expect(animalTowers.questions[0].metric).toBe("total");
    expect(animalTowers.records).toHaveLength(3);
    expect(quantityComparison.questions[0].metric).toBe("count");
    expect(quantityComparison.records).toHaveLength(5);

    const weeklyWeather = createDataChallenge("5-7:data-07", "5-7");
    expect(weeklyWeather.records).toHaveLength(5);
    expect(weeklyWeather.categories).toEqual(["Sunny", "Cloudy", "Rainy"]);
    expect(weeklyWeather.records.every(record => record.value === 1)).toBe(
      true
    );

    const weeklyTemperatures = createDataChallenge("8-10:data-06", "8-10");
    expect(weeklyTemperatures.records).toHaveLength(7);
    expect(weeklyTemperatures.categories).toEqual([
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
    ]);
    expect(weeklyTemperatures.questions[0].answer).toBe("Day 6");

    const sportsSurvey = createDataChallenge("8-10:data-07", "8-10");
    expect(sportsSurvey.categories).toHaveLength(4);
    expect(sportsSurvey.records).toHaveLength(14);

    const graphTrend = createDataChallenge("8-10:data-08", "8-10");
    expect(graphTrend.records).toHaveLength(7);
    expect(graphTrend.categories).toEqual([
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
    ]);

    const fiveDayLog = createDataChallenge("8-10:data-10", "8-10");
    expect(fiveDayLog.records).toHaveLength(5);

    const fairGroupComparison = createDataChallenge("8-10:data-13", "8-10");
    expect(fairGroupComparison.categories).toHaveLength(2);
    expect(fairGroupComparison.records).toHaveLength(4);

    const missingVersusZero = createDataChallenge("8-10:data-14", "8-10");
    expect(missingVersusZero.records.map(record => record.value)).toEqual([
      null,
      0,
      1,
    ]);
    expect(missingVersusZero.questions[0].answer).toBe("Recorded value");

    const samplingMethods = createDataChallenge("11-13:data-09", "11-13");
    expect(samplingMethods.categories).toEqual([
      "Random sample",
      "Selected sample",
    ]);
    expect(samplingMethods.records).toHaveLength(8);

    const outlierInvestigation = createDataChallenge("11-13:data-11", "11-13");
    expect(outlierInvestigation.questions[0].metric).toBe("average");
    expect(
      outlierInvestigation.records.some(record => record.value === 120)
    ).toBe(true);

    const joinedTables = createDataChallenge("14-17:data-07", "14-17");
    expect(joinedTables.categories).toEqual([
      "Matched join row",
      "Unmatched left row",
      "Duplicate key",
    ]);

    const professionalOutlier = createDataChallenge("14-17:data-09", "14-17");
    expect(professionalOutlier.questions[0].metric).toBe("average");
    expect(professionalOutlier.questions[0].answer).toBe(
      "Possible outlier group"
    );

    const dataQuality = createDataChallenge("8-10:data-02", "8-10");
    expect(
      dataQuality.records.filter(record => record.value === null)
    ).toHaveLength(1);
    expect(
      dataQuality.records.filter(record => record.category === "Duplicate row")
    ).toHaveLength(2);

    const missingValues = createDataChallenge("14-17:data-02", "14-17");
    expect(missingValues.categories).toEqual([
      "Missing value",
      "Duplicate row",
      "Valid row",
    ]);
    expect(
      missingValues.records.find(record => record.category === "Missing value")
        ?.value
    ).toBeNull();

    const reportSections = createDataChallenge("14-17:data-16", "14-17");
    expect(reportSections.categories).toEqual([
      "Observations",
      "Interpretations",
      "Limitations",
    ]);
    expect(
      calculateCategoryScores(
        reportSections.records,
        reportSections.categories,
        "count"
      )
    ).toEqual([
      { category: "Observations", score: 5 },
      { category: "Interpretations", score: 3 },
      { category: "Limitations", score: 4 },
    ]);
    expect(reportSections.questions[0]).toMatchObject({
      metric: "count",
      direction: "highest",
      answer: "Observations",
    });

    expect(getDataMission("8-10:data-16")?.id).toBe(16);
    expect(getDataMission("8-10:coding-01")).toBeNull();
    expect(getDataMission("8-10:data-17")).toBeNull();
    expect(() => createDataChallenge("8-10:coding-01", "8-10")).toThrow(
      "Unknown Data Analysis exercise"
    );
  });
});
