import { en, Faker } from "@faker-js/faker";
import { COURSES, STUDENTS } from "./catalog";
import { prisma, runAsScript } from "./client";
import { courseId, studentEmail, studentId } from "./ids";

// Fixed seed: names and dates change realistically but every run is reproducible.
const faker = new Faker({ locale: [en] });
faker.seed(101);

/** Strong entities first: students and courses. */
export async function seedStrongEntities(): Promise<void> {
  for (const key of STUDENTS) {
    const id = studentId(key);
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const birthDate = faker.date.between({
      from: new Date("1998-01-01T00:00:00.000Z"),
      to: new Date("2006-12-31T00:00:00.000Z"),
    });

    await prisma.student.upsert({
      where: { id },
      update: { firstName, lastName, birthDate },
      create: {
        id,
        firstName,
        lastName,
        email: studentEmail(key),
        birthDate,
      },
    });
  }

  for (const course of COURSES) {
    await prisma.course.upsert({
      where: { code: course.code },
      update: { name: course.name, credits: course.credits },
      create: {
        id: courseId(course.code),
        code: course.code,
        name: course.name,
        credits: course.credits,
        description: faker.lorem.sentence(),
      },
    });
  }

  console.log(`[01] ${STUDENTS.length} students and ${COURSES.length} courses ready`);
}

if (process.argv[1]?.endsWith("01_students_and_courses.ts")) {
  void runAsScript(seedStrongEntities);
}
