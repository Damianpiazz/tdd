import { describe, expect, it } from "vitest";

import {
  calculateAcademicCondition,
  InvalidGradeError,
} from "./academic-condition";

describe("calculateAcademicCondition", () => {
  it("S1: grades 8 and 8 promote the student", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 8 },
        { examId: "p2", score: 8 },
      ]),
    ).toEqual({ condition: "PROMOCIONA", average: 8 });
  });

  it("S2: grades 5 and 5 regularize the student", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 5 },
        { examId: "p2", score: 5 },
      ]),
    ).toEqual({ condition: "REGULARIZA", average: 5 });
  });

  it("S3: grades 2 and 3 leave the student libre", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 2 },
        { examId: "p2", score: 3 },
      ]),
    ).toEqual({ condition: "LIBRE", average: 2.5 });
  });

  it("S4: grades 6 and 6 are exactly on the promotion boundary", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 6 },
        { examId: "p2", score: 6 },
      ]),
    ).toEqual({ condition: "PROMOCIONA", average: 6 });
  });

  it("S5: grades 4 and 4 are exactly on the regularization boundary", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 4 },
        { examId: "p2", score: 4 },
      ]),
    ).toEqual({ condition: "REGULARIZA", average: 4 });
  });

  it("promotion requires every partial to be at least 6", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 10 },
        { examId: "p2", score: 10 },
        { examId: "p3", score: 4 },
      ]),
    ).toEqual({ condition: "REGULARIZA", average: 8 });
  });

  it("S6: the average is the arithmetic mean of every grade", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 7 },
        { examId: "p2", score: 8 },
        { examId: "p3", score: 9 },
      ]),
    ).toEqual({ condition: "PROMOCIONA", average: 8 });
  });

  it("S6: classification uses the unrounded average", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 6 },
        { examId: "p2", score: 5.99 },
      ]),
    ).toEqual({ condition: "REGULARIZA", average: 5.995 });
  });

  it("S7: a missing grade keeps the condition pending and hides the average", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 8 },
        { examId: "p2", score: null },
        { examId: "p3", score: 7 },
      ]),
    ).toEqual({ condition: "PENDIENTE", average: null });
  });

  it("S7: no grades at all keeps the condition pending", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: null },
        { examId: "p2", score: null },
      ]),
    ).toEqual({ condition: "PENDIENTE", average: null });
  });

  it("S7: an empty evaluation list is pending", () => {
    expect(calculateAcademicCondition([])).toEqual({
      condition: "PENDIENTE",
      average: null,
    });
  });

  it("S8: grades 1 and 10 are valid inclusive boundaries", () => {
    expect(
      calculateAcademicCondition([
        { examId: "p1", score: 1 },
        { examId: "p2", score: 10 },
      ]),
    ).toEqual({ condition: "REGULARIZA", average: 5.5 });
  });

  it("S8: a grade below 1 has no academic condition", () => {
    expect(() =>
      calculateAcademicCondition([{ examId: "p1", score: 0.5 }]),
    ).toThrow(InvalidGradeError);
  });

  it("S8: a grade above 10 has no academic condition", () => {
    expect(() =>
      calculateAcademicCondition([{ examId: "p1", score: 10.5 }]),
    ).toThrow(InvalidGradeError);
  });
});
