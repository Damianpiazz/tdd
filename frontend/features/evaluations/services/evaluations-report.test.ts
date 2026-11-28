import { describe, expect, it } from "vitest";

import { buildAcademicConditionReport } from "./evaluations-report";

describe("buildAcademicConditionReport", () => {
  it("S1 and S6: maps a fully graded enrollment to the domain condition and arithmetic average", () => {
    const report = buildAcademicConditionReport([
      {
        enrollmentId: "e1",
        studentId: "s1",
        firstName: "Juan",
        lastName: "Pérez",
        email: "juan@example.test",
        courseOfferingId: "o1",
        courseCode: "MAT-101",
        courseName: "Matemática",
        term: "1",
        year: 2025,
        evaluations: [
          { examId: "x1", score: 8 },
          { examId: "x2", score: 8 },
        ],
      },
    ]);

    expect(report).toEqual({
      items: [
        {
          enrollmentId: "e1",
          studentId: "s1",
          firstName: "Juan",
          lastName: "Pérez",
          email: "juan@example.test",
          courseOfferingId: "o1",
          courseCode: "MAT-101",
          courseName: "Matemática",
          term: "1",
          year: 2025,
          evaluations: [
            { examId: "x1", score: 8 },
            { examId: "x2", score: 8 },
          ],
          condition: "PROMOCIONA",
          average: 8,
        },
      ],
    });
  });
});
