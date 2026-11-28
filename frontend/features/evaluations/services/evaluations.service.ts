import { prisma } from "@/lib/prisma";
import {
  buildAcademicConditionReport,
  evaluationQuerySchema,
  type AcademicConditionReport,
  type EnrollmentReportInput,
  type EvaluationQuery,
} from "./evaluations-report";

export { evaluationQuerySchema, type EvaluationQuery };

export interface StudentWithEnrollmentCount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  _count: { enrollments: number };
}

export async function getAcademicConditionReport(
  query: EvaluationQuery = {},
): Promise<AcademicConditionReport> {
  const { studentId, offeringId } = evaluationQuerySchema.parse(query);

  const enrollments = await prisma.enrollment.findMany({
    where: {
      ...(studentId ? { studentId } : {}),
      ...(offeringId ? { courseOfferingId: offeringId } : {}),
    },
    select: {
      id: true,
      studentId: true,
      enrolledAt: true,
      student: { select: { firstName: true, lastName: true, email: true } },
      courseOffering: {
        select: {
          id: true,
          term: true,
          year: true,
          course: { select: { code: true, name: true } },
          exams: { select: { id: true } },
        },
      },
    },
    orderBy: [{ enrolledAt: "asc" }, { id: "asc" }],
  });

  const enrollmentIds = enrollments.map((enrollment) => enrollment.id);
  const results = await prisma.academicResult.findMany({
    where: { enrollmentId: { in: enrollmentIds } },
    select: { enrollmentId: true, examId: true, score: true },
  });

  const scores = new Map(
    results.map((result) => [`${result.enrollmentId}:${result.examId}`, Number(result.score)]),
  );

  const inputs: EnrollmentReportInput[] = enrollments.map((enrollment) => ({
    enrollmentId: enrollment.id,
    studentId: enrollment.studentId,
    firstName: enrollment.student.firstName,
    lastName: enrollment.student.lastName,
    email: enrollment.student.email,
    courseOfferingId: enrollment.courseOffering.id,
    courseCode: enrollment.courseOffering.course.code,
    courseName: enrollment.courseOffering.course.name,
    term: enrollment.courseOffering.term,
    year: enrollment.courseOffering.year,
    evaluations: enrollment.courseOffering.exams.map((exam) => ({
      examId: exam.id,
      score: scores.get(`${enrollment.id}:${exam.id}`) ?? null,
    })),
  }));

  return buildAcademicConditionReport(inputs);
}

export async function getStudentsWithEnrollmentCount(): Promise<
  StudentWithEnrollmentCount[]
> {
  return prisma.student.findMany({
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      _count: { select: { enrollments: true } },
    },
    orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
  });
}
