import { seedStrongEntities } from "./01_students_and_courses";
import { seedOfferingsAndEnrollments } from "./02_offerings_and_enrollments";
import { seedExamsAndResults } from "./03_exams_and_results";
import { runAsScript } from "./client";

async function seedAll(): Promise<void> {
  await seedStrongEntities();
  await seedOfferingsAndEnrollments();
  await seedExamsAndResults();
  console.log("[seed] all scenario fixtures ready");
}

void runAsScript(seedAll);
