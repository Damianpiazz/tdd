import type { AcademicCondition } from "@/features/evaluations/domain/academic-condition";

interface ConditionTone {
  hero: string;
  label: string;
  value: string;
  badge: string;
}

const TONES: Record<AcademicCondition, ConditionTone> = {
  PROMOCIONA: {
    hero: "bg-emerald-50",
    label: "text-emerald-700",
    value: "text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700",
  },
  REGULARIZA: {
    hero: "bg-amber-50",
    label: "text-amber-700",
    value: "text-amber-700",
    badge: "bg-amber-50 text-amber-700",
  },
  LIBRE: {
    hero: "bg-rose-50",
    label: "text-rose-700",
    value: "text-rose-700",
    badge: "bg-rose-50 text-rose-700",
  },
  PENDIENTE: {
    hero: "bg-slate-100",
    label: "text-slate-700",
    value: "text-slate-700",
    badge: "bg-slate-100 text-slate-700",
  },
};

const EXPLANATIONS: Record<AcademicCondition, (average: number | null) => string> = {
  PROMOCIONA: (average) =>
    `Promedio de ${formatAverage(average)}. Igual o superior a 6.`,
  REGULARIZA: (average) =>
    `Promedio de ${formatAverage(average)}. No promociona: promedio inferior a 6 o algún parcial inferior a 6.`,
  LIBRE: (average) =>
    `Promedio de ${formatAverage(average)}. Inferior a 4.`,
  PENDIENTE: () =>
    "Falta calificar alguna evaluación. El promedio no se calcula.",
};

export function formatAverage(average: number | null): string {
  return average === null ? "Sin promedio" : average.toFixed(2);
}

export function getConditionPresentation(
  condition: AcademicCondition,
  average: number | null,
) {
  return {
    caption:
      condition === "PENDIENTE"
        ? "Evaluación incompleta"
        : "Evaluación completada",
    explanation: EXPLANATIONS[condition](average),
    tone: TONES[condition],
  };
}
