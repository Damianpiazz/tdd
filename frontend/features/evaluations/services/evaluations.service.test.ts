// @vitest-environment node
import { describe, expect, it } from "vitest";

import { offeringId, studentEmail, studentId } from "../../../prisma/seeds/ids";
import {
  getAcademicConditionReport,
  getStudentsWithEnrollmentCount,
} from "./evaluations.service";

describe("evaluations service against the real database", () => {
  it("S1 and S6: reads the seeded T-01 enrollment and applies the domain rule", async () => {
    const report = await getAcademicConditionReport({
      studentId: studentId("t01"),
      offeringId: offeringId("SEED-T01-2025-1"),
    });

    expect(report.items).toHaveLength(1);
    expect(report.items[0]).toMatchObject({
      studentId: studentId("t01"),
      courseOfferingId: offeringId("SEED-T01-2025-1"),
      courseCode: "SEED-T01",
      condition: "PROMOCIONA",
      average: 8,
    });
    expect(report.items[0].evaluations.map((item) => item.score)).toEqual([8, 8, 8]);
  });

  it("S7: reads the seeded T-06 enrollment with missing grades as PENDIENTE", async () => {
    const report = await getAcademicConditionReport({
      studentId: studentId("t06"),
      offeringId: offeringId("SEED-T06-2025-1"),
    });

    expect(report.items).toHaveLength(1);
    expect(report.items[0].condition).toBe("PENDIENTE");
    expect(report.items[0].average).toBeNull();
    expect(report.items[0].evaluations.map((item) => item.score)).toEqual([
      null,
      null,
      null,
    ]);
  });

  it("S9: lists seeded students with their enrollment counts", async () => {
    const students = await getStudentsWithEnrollmentCount();

    expect(students.length).toBeGreaterThan(0);
    const student = students.find((item) => item.id === studentId("t01"));
    expect(student?.email).toBe(studentEmail("t01"));
    expect(student?._count.enrollments).toBeGreaterThan(0);
  });
});
