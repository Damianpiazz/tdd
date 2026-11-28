export type AcademicCondition =
  | "PROMOCIONA"
  | "REGULARIZA"
  | "LIBRE"
  | "PENDIENTE";

export interface EvaluationGrade {
  examId: string;
  score: number | null;
}

export interface AcademicConditionResult {
  condition: AcademicCondition;
  average: number | null;
}

export class InvalidGradeError extends Error {
  constructor(score: number) {
    super(`Invalid grade ${score}. Valid grades are between 1 and 10.`);
    this.name = "InvalidGradeError";
  }
}

export function calculateAcademicCondition(
  evaluations: readonly EvaluationGrade[],
): AcademicConditionResult {
  const scores = evaluations.map((evaluation) => evaluation.score);
  const invalidScore = scores.find(
    (score): score is number => score !== null && (score < 1 || score > 10),
  );

  if (invalidScore !== undefined) {
    throw new InvalidGradeError(invalidScore);
  }

  if (scores.length === 0 || scores.some((score) => score === null)) {
    return { condition: "PENDIENTE", average: null };
  }

  const gradedScores = scores.filter((score): score is number => score !== null);
  const average =
    gradedScores.reduce((total, score) => total + score, 0) / gradedScores.length;
  const canPromote = average >= 6 && gradedScores.every((score) => score >= 6);
  const condition = canPromote
    ? "PROMOCIONA"
    : average >= 4
      ? "REGULARIZA"
      : "LIBRE";

  return { condition, average };
}
