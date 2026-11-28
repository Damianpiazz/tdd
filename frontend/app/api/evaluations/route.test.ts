// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

import { offeringId, studentId } from "../../../prisma/seeds/ids";

const mocks = vi.hoisted(() => ({
  getAcademicConditionReport: vi.fn(),
}));

vi.mock("../../../features/evaluations/services/evaluations.service", () => ({
  getAcademicConditionReport: mocks.getAcademicConditionReport,
}));

import { GET } from "./route";

describe("GET /api/evaluations", () => {
  beforeEach(() => {
    mocks.getAcademicConditionReport.mockReset();
  });

  it("returns 200 with the report for valid query parameters", async () => {
    const report = { items: [{ enrollmentId: "e1", condition: "PROMOCIONA" }] };
    mocks.getAcademicConditionReport.mockResolvedValue(report);

    const url = `http://localhost/api/evaluations?studentId=${studentId("t01")}&offeringId=${offeringId("SEED-T01-2025-1")}`;
    const response = await GET(new Request(url));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(report);
    expect(mocks.getAcademicConditionReport).toHaveBeenCalledWith({
      studentId: studentId("t01"),
      offeringId: offeringId("SEED-T01-2025-1"),
    });
  });

  it("returns 400 for an invalid studentId without calling the service", async () => {
    const response = await GET(
      new Request("http://localhost/api/evaluations?studentId=not-a-uuid"),
    );

    expect(response.status).toBe(400);
    expect(mocks.getAcademicConditionReport).not.toHaveBeenCalled();
  });
});
