import { Suspense } from "react";

import { AcademicConditionView } from "@/features/evaluations/components/academic-condition-view";
import { getAcademicConditionReport } from "@/features/evaluations/services/evaluations.service";

export const metadata = {
  title: "Evaluación académica",
};

interface StudentEvaluationPageProps {
  params: Promise<{ studentId: string }>;
}

function EvaluationLoading() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-6 py-16">
      <p className="text-sm text-slate-500">Cargando evaluación académica…</p>
    </main>
  );
}

export default function StudentEvaluationPage(props: StudentEvaluationPageProps) {
  return (
    <Suspense fallback={<EvaluationLoading />}>
      <StudentEvaluationContent {...props} />
    </Suspense>
  );
}

async function StudentEvaluationContent({
  params,
}: StudentEvaluationPageProps) {
  const { studentId } = await params;

  let item: Awaited<
    ReturnType<typeof getAcademicConditionReport>
  >["items"][number] | null = null;
  let errorMessage: string | null = null;

  try {
    const report = await getAcademicConditionReport({ studentId });
    item = report.items[0] ?? null;
  } catch {
    errorMessage = "No se pudo cargar la condición académica.";
  }

  if (errorMessage || !item) {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-2 px-6 py-16">
        <h1 className="text-2xl font-semibold text-slate-900">
          Evaluación académica
        </h1>
        <p className="text-sm text-slate-500">
          {errorMessage ?? "No se encontró la cursada del estudiante."}
        </p>
      </main>
    );
  }

  return <AcademicConditionView item={item} />;
}
