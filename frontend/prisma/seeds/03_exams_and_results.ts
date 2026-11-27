import { en, Faker } from "@faker-js/faker";
import { FILLER_OFFERING_KEYS, OFFERINGS, SCENARIOS, STUDENTS } from "./catalog";
import { prisma, runAsScript } from "./client";
import { enrollmentId, examId, examTitle, offeringId } from "./ids";

const faker = new Faker({ locale: [en] });
faker.seed(303);

/** Weak entities last: exams belong to an offering, grades belong to an enrollment + exam. */
export async function seedExamsAndResults(): Promise<void> {
  for (const offering of OFFERINGS) {
    for (let index = 0; index < offering.examCount; index += 1) {
      await prisma.exam.upsert({
        where: { id: examId(offering.key, index) },
        update: { title: examTitle(offering.key, index), weight: 1 },
        create: {
          id: examId(offering.key, index),
          courseOfferingId: offeringId(offering.key),
          title: examTitle(offering.key, index),
          scheduledAt: faker.date.between({
            from: new Date(`${offering.year}-05-01T00:00:00.000Z`),
            to: new Date(`${offering.year}-11-30T00:00:00.000Z`),
          }),
          weight: 1,
        },
      });
    }
  }

  let graded = 0;
  for (const scenario of SCENARIOS) {
    for (const [index, score] of scenario.scores.entries()) {
      if (score === null) continue;
      await upsertResult(scenario.student, scenario.offering, index, score, 2025);
      graded += 1;
    }
  }

  const fillerStudents = STUDENTS.filter((key) => key.startsWith("filler-"));
  for (const [studentIndex, studentKey] of fillerStudents.entries()) {
    const offeringKey = FILLER_OFFERING_KEYS[studentIndex % FILLER_OFFERING_KEYS.length];
    const offering = OFFERINGS.find((item) => item.key === offeringKey);
    if (!offering) continue;

    for (let index = 0; index < offering.examCount; index += 1) {
      if (faker.number.int({ min: 1, max: 5 }) === 1) continue; // ungraded exam
      const score = faker.number.float({ min: 1, max: 10, fractionDigits: 2 });
      await upsertResult(studentKey, offeringKey, index, score, 2025);
      graded += 1;
    }
  }

  console.log(`[03] ${OFFERINGS.length} offerings with exams and ${graded} grades ready`);
}

async function upsertResult(
  studentKey: string,
  offeringKey: string,
  examIndex: number,
  score: number,
  publicationYear: number,
): Promise<void> {
  const enrollment = enrollmentId(studentKey, offeringKey);
  const exam = examId(offeringKey, examIndex);

  await prisma.academicResult.upsert({
    where: { enrollmentId_examId: { enrollmentId: enrollment, examId: exam } },
    update: { score, passed: score >= 6 },
    create: {
      enrollmentId: enrollment,
      examId: exam,
      score,
      passed: score >= 6,
      publishedAt: faker.date.between({
        from: new Date(`${publicationYear + 1}-01-10T00:00:00.000Z`),
        to: new Date(`${publicationYear + 1}-03-10T00:00:00.000Z`),
      }),
    },
  });
}

if (process.argv[1]?.endsWith("03_exams_and_results.ts")) {
  void runAsScript(seedExamsAndResults);
}
