import { evaluationQuerySchema } from "@/features/evaluations/services/evaluations-report";
import { getAcademicConditionReport } from "@/features/evaluations/services/evaluations.service";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const parsed = evaluationQuerySchema.safeParse({
    studentId: params.get("studentId") ?? undefined,
    offeringId: params.get("offeringId") ?? undefined,
  });

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid query parameters", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const report = await getAcademicConditionReport(parsed.data);
    return Response.json(report);
  } catch {
    return Response.json(
      { error: "Unable to build the academic condition report" },
      { status: 500 },
    );
  }
}
