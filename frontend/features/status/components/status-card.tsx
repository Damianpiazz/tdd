import Link from "next/link";

import { getConditionPresentation } from "@/features/evaluations/components/condition-presentation";
import type { AcademicConditionReportItem } from "@/features/evaluations/services/evaluations-report";

interface StatusCardProps {
  item?: AcademicConditionReportItem;
}

export function StatusCard({ item }: StatusCardProps) {
  const presentation = item
    ? getConditionPresentation(item.condition, item.average)
    : null;

  return (
    <section
      aria-labelledby="academic-condition-heading"
      className={`flex min-h-40 flex-col gap-3 rounded-xl border border-slate-200 p-5 ${
        presentation ? presentation.tone.hero : "bg-slate-50"
      }`}
      data-slot="status-card"
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${
            presentation ? presentation.tone.label : "bg-slate-400"
          }`}
        />
        <h2
          className={`text-xs font-semibold tracking-wide ${
            presentation ? presentation.tone.label : "text-slate-600"
          }`}
          id="academic-condition-heading"
        >
          CONDICIÓN ACADÉMICA
        </h2>
      </div>

      {item ? (
        <>
          <p
            className={`text-2xl font-bold ${presentation?.tone.value ?? ""}`}
            data-testid="status-condition"
          >
            {item.condition}
          </p>
          <p className="text-xs font-medium text-slate-600">
            {presentation?.caption}
          </p>
        </>
      ) : (
        <>
          <p className="text-2xl font-bold text-slate-700">Sin selección</p>
          <Link
            className="w-fit text-sm font-medium text-indigo-700 underline-offset-4 hover:underline"
            href="/alumnos"
          >
            Seleccioná un alumno para ver su condición.
          </Link>
        </>
      )}
    </section>
  );
}
