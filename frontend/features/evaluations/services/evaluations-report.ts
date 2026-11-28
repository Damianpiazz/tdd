import { z } from "zod";

import {
  calculateAcademicCondition,
  type AcademicCondition,
  type EvaluationGrade,
} from "../domain/academic-condition";

export const evaluationQuerySchema = z.object({
  studentId: z.string().uuid().optional(),
  offeringId: z.string().uuid().optional(),
});

export type EvaluationQuery = z.infer<typeof evaluationQuerySchema>;

export interface EnrollmentReportInput {
  enrollmentId: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  courseOfferingId: string;
  courseCode: string;
  courseName: string;
  term: string;
  year: number;
  evaluations: readonly EvaluationGrade[];
}

export interface AcademicConditionReportItem extends EnrollmentReportInput {
  condition: AcademicCondition;
  average: number | null;
}

export interface AcademicConditionReport {
  items: AcademicConditionReportItem[];
}

export function buildAcademicConditionReport(
  inputs: readonly EnrollmentReportInput[],
): AcademicConditionReport {
  return {
    items: inputs.map((input) => {
      const { condition, average } = calculateAcademicCondition(input.evaluations);
      return { ...input, condition, average };
    }),
  };
}
