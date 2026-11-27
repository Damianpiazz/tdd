import { en, Faker } from "@faker-js/faker";
import {
  FILLER_OFFERING_KEYS,
  OFFERINGS,
  SCENARIOS,
  STUDENTS,
} from "./catalog";
import { prisma, runAsScript } from "./client";
import { courseId, enrollmentId, offeringId, studentId } from "./ids";

const faker = new Faker({ locale: [en] });
faker.seed(202);

/** Dependent entities: course offerings and enrollments. */
export async function seedOfferingsAndEnrollments(): Promise<void> {
  for (const offering of OFFERINGS) {
    const startDate = faker.date.between({
      from: new Date(`${offering.year}-02-01T00:00:00.000Z`),
      to: new Date(`${offering.year}-04-01T00:00:00.000Z`),
    });

    await prisma.courseOffering.upsert({
      where: { id: offeringId(offering.key) },
      update: { term: offering.term, year: offering.year, startDate },
      create: {
        id: offeringId(offering.key),
        courseId: courseId(offering.course),
        term: offering.term,
        year: offering.year,
        startDate,
        endDate: new Date(`${offering.year}-12-15T00:00:00.000Z`),
      },
    });
  }

  for (const scenario of SCENARIOS) {
    await upsertEnrollment(scenario.student, scenario.offering);
  }

  const fillerStudents = STUDENTS.filter((key) => key.startsWith("filler-"));
  for (const [index, studentKey] of fillerStudents.entries()) {
    const offeringKey = FILLER_OFFERING_KEYS[index % FILLER_OFFERING_KEYS.length];
    await upsertEnrollment(studentKey, offeringKey);
  }

  console.log(`[02] ${OFFERINGS.length} offerings and enrollments ready`);
}

async function upsertEnrollment(studentKey: string, offeringKey: string): Promise<void> {
  const year = Number(offeringKey.split("-")[2]);

  await prisma.enrollment.upsert({
    where: { id: enrollmentId(studentKey, offeringKey) },
    update: { status: "ACTIVE" },
    create: {
      id: enrollmentId(studentKey, offeringKey),
      studentId: studentId(studentKey),
      courseOfferingId: offeringId(offeringKey),
      status: "ACTIVE",
      enrolledAt: faker.date.between({
        from: new Date(`${year}-02-05T00:00:00.000Z`),
        to: new Date(`${year}-03-15T00:00:00.000Z`),
      }),
    },
  });
}

if (process.argv[1]?.endsWith("02_offerings_and_enrollments.ts")) {
  void runAsScript(seedOfferingsAndEnrollments);
}
