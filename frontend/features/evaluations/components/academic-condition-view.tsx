import { StatusCard } from "@/features/status/components/status-card";
import type { AcademicConditionReportItem } from "@/features/evaluations/services/evaluations-report";

import {
  formatAverage,
  getConditionPresentation,
} from "./condition-presentation";

interface AcademicConditionViewProps {
  item: AcademicConditionReportItem;
}

export function AcademicConditionView({ item }: AcademicConditionViewProps) {
  const presentation = getConditionPresentation(item.condition, item.average);
  const gradedCount = item.evaluations.filter(
    (evaluation) => evaluation.score !== null,
  ).length;
  const pendingCount = item.evaluations.length - gradedCount;
  const initials = `${item.firstName.charAt(0)}${item.lastName.charAt(0)}`.toUpperCase();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex flex-col gap-2">
          <p className="text-xs text-slate-500">
            Inicio <span aria-hidden="true">/</span> Alumnos{" "}
            <span aria-hidden="true">/</span> Evaluación académica
          </p>
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Evaluación académica
            </h1>
            <p className="text-sm text-slate-500">
              Consultá las calificaciones y la condición académica calculada.
            </p>
          </div>
        </div>
      </header>

      <section
        aria-labelledby="academic-context-heading"
        className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3"
      >
        <div className="flex flex-col gap-1">
          <h2
            className="text-xs font-medium text-slate-500"
            id="academic-context-heading"
          >
            Materia
          </h2>
          <p className="text-sm font-medium text-slate-900">
            {item.courseName} · {item.courseCode}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-xs font-medium text-slate-500">Cursada</h2>
          <p className="text-sm font-medium text-slate-900">
            {item.term} · {item.year}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-xs font-medium text-slate-500">Estudiante</h2>
          <p className="text-sm font-medium text-slate-900">
            {item.firstName} {item.lastName}
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(20rem,2fr)]">
        <div className="flex flex-col gap-6">
          <section
            aria-labelledby="evaluations-heading"
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="mb-4 flex flex-col gap-1">
              <h2
                className="text-lg font-semibold text-slate-900"
                id="evaluations-heading"
              >
                Evaluaciones
              </h2>
              <p className="text-xs text-slate-500">
                {item.courseName} · {gradedCount} de {item.evaluations.length}{" "}
                calificadas
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium" scope="col">
                      Evaluación
                    </th>
                    <th className="px-3 py-2 text-left font-medium" scope="col">
                      Calificación
                    </th>
                    <th className="px-3 py-2 text-left font-medium" scope="col">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {item.evaluations.map((evaluation, index) => (
                    <tr className="border-b border-slate-200" key={evaluation.examId}>
                      <td className="px-3 py-3 font-medium text-slate-900">
                        Evaluación {index + 1}
                      </td>
                      <td className="px-3 py-3 text-slate-700">
                        {evaluation.score ?? "—"}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                            evaluation.score === null
                              ? "bg-slate-100 text-slate-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {evaluation.score === null ? "Pendiente" : "Calificado"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            aria-labelledby="student-card-heading"
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <h2
              className="text-lg font-semibold text-slate-900"
              id="student-card-heading"
            >
              Ficha del estudiante
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700"
              >
                {initials}
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-slate-900">
                  {item.firstName} {item.lastName}
                </p>
                <p className="text-xs text-slate-500">{item.email}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <StatusCard item={item} />

          <section
            aria-labelledby="result-details-heading"
            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <h2
              className="text-lg font-semibold text-slate-900"
              id="result-details-heading"
            >
              Detalle del resultado
            </h2>
            <div>
              <p className="text-xs text-slate-500">Promedio calculado</p>
              <p className="text-3xl font-bold text-slate-900">
                {formatAverage(item.average)}
                {item.average !== null && (
                  <span className="ml-1 text-sm font-normal text-slate-500">
                    / 10
                  </span>
                )}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <p className="rounded-lg bg-slate-100 p-3 text-xs text-slate-600">
                Evaluaciones calificadas
                <span className="mt-1 block text-sm font-semibold text-slate-900">
                  {gradedCount} / {item.evaluations.length}
                </span>
              </p>
              <p className="rounded-lg bg-slate-100 p-3 text-xs text-slate-600">
                Evaluaciones pendientes
                <span className="mt-1 block text-sm font-semibold text-slate-900">
                  {pendingCount}
                </span>
              </p>
            </div>
            <p className="rounded-lg bg-sky-50 p-3 text-xs text-slate-700">
              {presentation.explanation}
            </p>
          </section>

          <section
            aria-labelledby="course-details-heading"
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <h2
              className="text-lg font-semibold text-slate-900"
              id="course-details-heading"
            >
              Datos de la cursada
            </h2>
            <dl className="mt-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Materia</dt>
                <dd className="text-slate-700">{item.courseName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Código</dt>
                <dd className="text-slate-700">{item.courseCode}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Período</dt>
                <dd className="text-slate-700">
                  {item.term} · {item.year}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
