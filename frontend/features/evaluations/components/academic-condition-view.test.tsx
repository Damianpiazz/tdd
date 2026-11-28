import { renderWithProviders } from "@/tests/render";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  buildAcademicConditionReport,
  type AcademicConditionReportItem,
} from "@/features/evaluations/services/evaluations-report";
import { StatusCard } from "@/features/status/components/status-card";

import { AcademicConditionView } from "./academic-condition-view";

function itemWithScores(scores: readonly (number | null)[]): AcademicConditionReportItem {
  const report = buildAcademicConditionReport([
    {
      enrollmentId: "enr-1",
      studentId: "stu-1",
      firstName: "Juan",
      lastName: "Pérez",
      email: "juan@example.test",
      courseOfferingId: "off-1",
      courseCode: "PROG-202",
      courseName: "Programación II",
      term: "1",
      year: 2026,
      evaluations: scores.map((score, index) => ({
        examId: `exam-${index + 1}`,
        score,
      })),
    },
  ]);

  return report.items[0];
}

describe("AcademicConditionView", () => {
  it("renders PROMOCIONA with the arithmetic average from the backend report", () => {
    renderWithProviders(<AcademicConditionView item={itemWithScores([8, 8])} />);

    expect(screen.getByText("PROMOCIONA")).toBeInTheDocument();
    expect(screen.getByText("8.00")).toBeInTheDocument();
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Evaluación" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Calificación" })).toBeInTheDocument();
    expect(screen.queryByText(/APRUEBA|RECUPERA|NO APRUEBA|Peso/)).toBeNull();
  });

  it("renders REGULARIZA with the average from the backend report", () => {
    renderWithProviders(<AcademicConditionView item={itemWithScores([5, 5])} />);

    expect(screen.getByText("REGULARIZA")).toBeInTheDocument();
    expect(screen.getByText("5.00")).toBeInTheDocument();
  });

  it("explains regularization caused by a partial below 6", () => {
    renderWithProviders(<AcademicConditionView item={itemWithScores([10, 10, 4])} />);

    expect(screen.getByText("REGULARIZA")).toBeInTheDocument();
    expect(screen.getByText("8.00")).toBeInTheDocument();
    expect(screen.getByText(/algún parcial inferior a 6/i)).toBeInTheDocument();
  });

  it("renders LIBRE with the average from the backend report", () => {
    renderWithProviders(<AcademicConditionView item={itemWithScores([2, 3])} />);

    expect(screen.getByText("LIBRE")).toBeInTheDocument();
    expect(screen.getByText("2.50")).toBeInTheDocument();
  });

  it("renders PENDIENTE without an average when a grade is missing", () => {
    renderWithProviders(<AcademicConditionView item={itemWithScores([5, null])} />);

    expect(screen.getByText("PENDIENTE")).toBeInTheDocument();
    expect(screen.getByText("Sin promedio")).toBeInTheDocument();
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
    expect(screen.queryByText("5.00")).toBeNull();
  });
});

describe("StatusCard", () => {
  it("renders an empty-state link when no report item is provided", () => {
    renderWithProviders(<StatusCard />);

    expect(screen.getByText("CONDICIÓN ACADÉMICA")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Seleccioná un alumno/i })).toBeInTheDocument();
  });
});
