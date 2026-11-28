-- A grade belongs to an enrollment and an exam, so the primary key must use both.
ALTER TABLE "academic_results" DROP CONSTRAINT "academic_results_pkey";

-- The composite primary key makes the old unique index redundant.
DROP INDEX IF EXISTS "public"."academic_results_enrollment_id_exam_id_key";

ALTER TABLE "academic_results" ADD CONSTRAINT "academic_results_pkey" PRIMARY KEY ("enrollment_id", "exam_id");
