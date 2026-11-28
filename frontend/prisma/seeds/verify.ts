import {
  INVALID_FIXTURES,
  OFFERINGS,
  SCENARIOS,
  statusForAverage,
} from "./catalog";
import { prisma, runAsScript } from "./client";
import { enrollmentId, examId, offeringId } from "./ids";

interface Check {
  id: string;
  ok: boolean;
  detail: string;
}

function sameScore(actual: number, expected: number): boolean {
  return Math.abs(actual - expected) < 0.00001;
}

async function verify(): Promise<void> {
  const checks: Check[] = [];
  const grades = await prisma.academicResult.findMany({
    select: {
      enrollmentId: true,
      examId: true,
      score: true,
      exam: { select: { courseOfferingId: true } },
      enrollment: { select: { courseOfferingId: true } },
    },
  });

  const byEnrollment = new Map<string, number[]>();
  for (const grade of grades) {
    const scores = byEnrollment.get(grade.enrollmentId) ?? [];
    scores.push(Number(grade.score));
    byEnrollment.set(grade.enrollmentId, scores);
  }

  for (const scenario of SCENARIOS) {
    const id = `${scenario.id}${scenario.leg ? `-${scenario.leg}` : ""}`;
    const key = enrollmentId(scenario.student, scenario.offering);
    const scores = (byEnrollment.get(key) ?? []).slice().sort((a, b) => a - b);
    const expectedScores = scenario.scores
      .filter((score): score is number => score !== null)
      .slice()
      .sort((a, b) => a - b);

    const complete = scores.length === scenario.scores.length;
    const average = scores.length
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length
      : null;
    const status =
      complete && average !== null ? statusForAverage(average, scores) : "PENDIENTE";

    const scoresMatch =
      scores.length === expectedScores.length &&
      scores.every((score, index) => sameScore(score, expectedScores[index]));
    const averageMatches =
      scenario.expectedAverage === null ||
      (average !== null && sameScore(average, scenario.expectedAverage));
    const ok = scoresMatch && averageMatches && status === scenario.expectedStatus;

    checks.push({
      id,
      ok,
      detail: `${scenario.expected} | grades=${scores.length}/${scenario.scores.length} | avg=${average === null ? "none" : average.toFixed(2)} | status=${status}`,
    });
  }

  for (const fixture of INVALID_FIXTURES) {
    const rangeError = fixture.score > 10 || fixture.score < 1;
    const enrollmentKey = enrollmentId(fixture.student, fixture.offering);
    const alreadyGraded = grades.some(
      (grade) =>
        grade.enrollmentId === enrollmentKey &&
        grade.examId === examId(fixture.offering, fixture.examIndex),
    );
    const crossOffering =
      fixture.id === "T-11" &&
      SCENARIOS.find((scenario) => scenario.student === fixture.student && scenario.id === "T-08")
        ?.offering !== fixture.offering;
    const ok =
      fixture.id === "T-12" ? alreadyGraded : fixture.id === "T-11" ? crossOffering : rangeError;

    checks.push({
      id: fixture.id,
      ok,
      detail: `${fixture.expected} | fixture-only, no invalid row persisted`,
    });
  }

  const outOfRange = grades.filter(
    (grade) => Number(grade.score) > 10 || Number(grade.score) < 1,
  );
  checks.push({
    id: "DB-range",
    ok: outOfRange.length === 0,
    detail: `${outOfRange.length} persisted grades outside 1..10`,
  });

  const crossOfferingGrades = grades.filter(
    (grade) => grade.exam.courseOfferingId !== grade.enrollment.courseOfferingId,
  );
  checks.push({
    id: "DB-offering",
    ok: crossOfferingGrades.length === 0,
    detail: `${crossOfferingGrades.length} grades tied to a different offering`,
  });

  for (const offering of OFFERINGS) {
    const count = await prisma.exam.count({
      where: { courseOfferingId: offeringId(offering.key) },
    });
    checks.push({
      id: `EXAMS-${offering.key}`,
      ok: count === offering.examCount,
      detail: `${count}/${offering.examCount} exams`,
    });
  }

  const totals = {
    students: await prisma.student.count(),
    courses: await prisma.course.count(),
    offerings: await prisma.courseOffering.count(),
    enrollments: await prisma.enrollment.count(),
    exams: await prisma.exam.count(),
    grades: grades.length,
  };
  checks.push({
    id: "DB-volume",
    ok:
      totals.students >= 20 &&
      totals.courses >= 15 &&
      totals.offerings >= 20 &&
      totals.enrollments >= 25 &&
      totals.exams >= 50 &&
      totals.grades >= 60,
    detail: JSON.stringify(totals),
  });

  for (const check of checks) {
    console.log(`${check.ok ? "PASS" : "FAIL"} ${check.id}: ${check.detail}`);
  }

  const failures = checks.filter((check) => !check.ok);
  console.log(`verify: ${checks.length - failures.length}/${checks.length} checks passed`);
  if (failures.length > 0) process.exitCode = 1;
}

void runAsScript(verify);
