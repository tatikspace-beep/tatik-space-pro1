import type { Exercise, AgeGroupId } from "./youngProfessionalsCurriculum";
import { FULL_CURRICULUM } from "./youngProfessionalsCurriculum";
import { CODING_ACTIVITY_EN } from "./youngProfessionalsCodingEnglish";
import { CODING_ACTIVITY_ES } from "./youngProfessionalsCodingSpanish";
import { CODING_ACTIVITY_FR } from "./youngProfessionalsCodingFrench";
import { CODING_ACTIVITY_DE } from "./youngProfessionalsCodingGerman";
import { CODING_ACTIVITY_PT } from "./youngProfessionalsCodingPortuguese";
import { CODING_ACTIVITY_RU } from "./youngProfessionalsCodingRussian";
import { CODING_ACTIVITY_ZH } from "./youngProfessionalsCodingChinese";
import { CODING_ACTIVITY_JA } from "./youngProfessionalsCodingJapanese";
import { CODING_ACTIVITY_KO } from "./youngProfessionalsCodingKorean";
import { CODING_ACTIVITY_AR } from "./youngProfessionalsCodingArabic";
import { CODING_ACTIVITY_HI } from "./youngProfessionalsCodingHindi";
import { CODING_ACTIVITY_PL } from "./youngProfessionalsCodingPolish";
import { CODING_ACTIVITY_NL } from "./youngProfessionalsCodingDutch";
import { CODING_ACTIVITY_TR } from "./youngProfessionalsCodingTurkish";
import { CODING_ACTIVITY_SV } from "./youngProfessionalsCodingSwedish";
import { CODING_ACTIVITY_DA } from "./youngProfessionalsCodingDanish";
import { CODING_ACTIVITY_NO } from "./youngProfessionalsCodingNorwegian";
import { CODING_ACTIVITY_FI } from "./youngProfessionalsCodingFinnish";
import { CODING_ACTIVITY_UK } from "./youngProfessionalsCodingUkrainian";
import { CODING_ACTIVITY_CS } from "./youngProfessionalsCodingCzech";

type ActivityCopy = Pick<Exercise, "title" | "goal" | "task" | "hint">;

const CODING_ACTIVITY_COPY: Partial<
  Record<string, Record<AgeGroupId, readonly ActivityCopy[]>>
> = {
  en: CODING_ACTIVITY_EN,
  es: CODING_ACTIVITY_ES,
  fr: CODING_ACTIVITY_FR,
  de: CODING_ACTIVITY_DE,
  pt: CODING_ACTIVITY_PT,
  ru: CODING_ACTIVITY_RU,
  zh: CODING_ACTIVITY_ZH,
  ja: CODING_ACTIVITY_JA,
  ko: CODING_ACTIVITY_KO,
  ar: CODING_ACTIVITY_AR,
  hi: CODING_ACTIVITY_HI,
  pl: CODING_ACTIVITY_PL,
  nl: CODING_ACTIVITY_NL,
  tr: CODING_ACTIVITY_TR,
  sv: CODING_ACTIVITY_SV,
  da: CODING_ACTIVITY_DA,
  no: CODING_ACTIVITY_NO,
  fi: CODING_ACTIVITY_FI,
  uk: CODING_ACTIVITY_UK,
  cs: CODING_ACTIVITY_CS,
};

export function getCodingMissionContent(
  language: string,
  ageGroup: AgeGroupId,
  exerciseId: string
): ActivityCopy | null {
  const exercises = FULL_CURRICULUM[ageGroup].coding;
  const index = exercises.findIndex(exercise => exercise.id === exerciseId);
  if (index < 0) return null;
  if (language === "it") {
    const { title, goal, task, hint } = exercises[index];
    return { title, goal, task, hint };
  }
  return CODING_ACTIVITY_COPY[language]?.[ageGroup]?.[index] ?? null;
}

export function hasCodingActivityLocalization(
  language: string,
  ageGroup: AgeGroupId
) {
  if (language === "it") return FULL_CURRICULUM[ageGroup].coding.length === 16;
  return (
    (CODING_ACTIVITY_COPY[language]?.[ageGroup]?.length ?? 0) ===
    FULL_CURRICULUM[ageGroup].coding.length
  );
}
