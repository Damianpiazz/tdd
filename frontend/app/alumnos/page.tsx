import Link from "next/link";
import { Suspense } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getStudentsWithEnrollmentCount } from "@/features/evaluations/services/evaluations.service";

export const metadata = {
  title: "Alumnos",
};

function StudentsLoading() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-6 py-10">
      <p className="text-sm text-muted-foreground">Cargando alumnos…</p>
    </main>
  );
}

export default function StudentsPage() {
  return (
    <Suspense fallback={<StudentsLoading />}>
      <StudentsContent />
    </Suspense>
  );
}

async function StudentsContent() {
  let students: Awaited<ReturnType<typeof getStudentsWithEnrollmentCount>> = [];
  let errorMessage: string | null = null;

  try {
    students = await getStudentsWithEnrollmentCount();
  } catch {
    errorMessage = "No se pudo cargar la lista de alumnos.";
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-10">
      <section className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Alumnos</h1>
        <p className="text-sm text-muted-foreground">
          Seleccioná un alumno para ver su evaluación académica.
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Listado de alumnos</CardTitle>
          <CardDescription>
            Alumnos inscriptos y cantidad de cursadas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {errorMessage ? (
            <p className="text-sm text-muted-foreground">{errorMessage}</p>
          ) : students.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No hay alumnos registrados.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Alumno</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Cursadas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Link
                        href={`/alumnos/${student.id}`}
                        className="font-medium underline-offset-4 hover:underline"
                      >
                        {student.lastName}, {student.firstName}
                      </Link>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {student.email}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary">{student._count.enrollments}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
