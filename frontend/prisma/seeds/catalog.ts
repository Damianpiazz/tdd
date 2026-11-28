/**
 * Scenario catalog for the academic seeders.
 * Positive cases are persisted; T-09..T-12 are error fixtures used as input
 * for validation tests and must never be written to the database.
 */

export type Status = "PROMOCIONA" | "REGULARIZA" | "LIBRE" | "PENDIENTE";

export interface ScenarioFixture {
  id: string;
  leg?: string;
  scenario: string;
  expected: string;
  student: string;
  offering: string;
  scores: Array<number | null>;
  expectedAverage: number | null;
  expectedStatus: Status;
  note?: string;
}

export interface OfferingFixture {
  key: string;
  course: string;
  term: string;
  year: number;
  examCount: number;
}

export interface CourseFixture {
  code: string;
  name: string;
  credits: number;
}

export interface InvalidFixture {
  id: string;
  scenario: string;
  expected: string;
  student: string;
  offering: string;
  examIndex: number;
  score: number;
  note: string;
}

export const SCENARIOS: ScenarioFixture[] = [
  {
    id: "T-01",
    scenario: "Estudiante con todas las notas y promedio 8",
    expected: "PROMOCIONA",
    student: "t01",
    offering: "SEED-T01-2025-1",
    scores: [8, 8, 8],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-02",
    scenario: "Promedio exactamente 6",
    expected: "PROMOCIONA",
    student: "t02",
    offering: "SEED-T02-2025-1",
    scores: [6, 6, 6],
    expectedAverage: 6,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-03",
    scenario: "Promedio 5.99",
    expected: "REGULARIZA",
    student: "t03",
    offering: "SEED-T03-2025-1",
    scores: [6, 6, 5.97],
    expectedAverage: 5.99,
    expectedStatus: "REGULARIZA",
  },
  {
    id: "T-04",
    scenario: "Promedio exactamente 4",
    expected: "REGULARIZA",
    student: "t04",
    offering: "SEED-T04-2025-1",
    scores: [4, 4, 4],
    expectedAverage: 4,
    expectedStatus: "REGULARIZA",
  },
  {
    id: "T-05",
    scenario: "Promedio 3.99",
    expected: "LIBRE",
    student: "t05",
    offering: "SEED-T05-2025-1",
    scores: [4, 4, 3.97],
    expectedAverage: 3.99,
    expectedStatus: "LIBRE",
  },
  {
    id: "T-06",
    scenario: "Inscripción sin notas",
    expected: "PENDIENTE",
    student: "t06",
    offering: "SEED-T06-2025-1",
    scores: [null, null, null],
    expectedAverage: null,
    expectedStatus: "PENDIENTE",
  },
  {
    id: "T-07",
    scenario: "Inscripción con un examen sin calificar",
    expected: "PENDIENTE",
    student: "t07",
    offering: "SEED-T07-2025-1",
    scores: [7, null, null],
    expectedAverage: null,
    expectedStatus: "PENDIENTE",
  },
  {
    id: "T-08",
    scenario: "Todas las evaluaciones calificadas",
    expected: "Calcula promedio",
    student: "t08",
    offering: "SEED-T08-2025-1",
    scores: [7, 8, 9],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-13",
    leg: "A",
    scenario: "Estudiante inscripto en dos materias",
    expected: "Resultados independientes",
    student: "t13",
    offering: "SEED-T13A-2025-1",
    scores: [9, 9, 9],
    expectedAverage: 9,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-13",
    leg: "B",
    scenario: "Estudiante inscripto en dos materias",
    expected: "Resultados independientes",
    student: "t13",
    offering: "SEED-T13B-2025-1",
    scores: [3, 3, 3],
    expectedAverage: 3,
    expectedStatus: "LIBRE",
  },
  {
    id: "T-14",
    leg: "A",
    scenario: "Estudiante recursa una materia otro año",
    expected: "Inscripciones independientes",
    student: "t14",
    offering: "SEED-T14-2025-1",
    scores: [8, 8, 8],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-14",
    leg: "B",
    scenario: "Estudiante recursa una materia otro año",
    expected: "Inscripciones independientes",
    student: "t14",
    offering: "SEED-T14-2026-1",
    scores: [5, 5, 5],
    expectedAverage: 5,
    expectedStatus: "REGULARIZA",
  },
  {
    id: "T-15",
    scenario: "Se modifica una calificación",
    expected: "Se actualiza el resultado",
    student: "t15",
    offering: "SEED-T15-2025-1",
    scores: [4, 4, 4],
    expectedAverage: 4,
    expectedStatus: "REGULARIZA",
    note: "Cambiar E1 de 4 a 10 deja promedio 6, pero con parciales 4 sigue REGULARIZA.",
  },
  {
    id: "T-16",
    scenario: "Se elimina una calificación",
    expected: "Se recalcula el resultado",
    student: "t16",
    offering: "SEED-T16-2025-1",
    scores: [10, 8, 6],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
    note: "Eliminar E1 (10) deja promedio 7; el resultado se recalcula.",
  },
  {
    id: "T-17",
    leg: "A",
    scenario: "Una cursada tiene varios estudiantes",
    expected: "Cada uno tiene su propio resultado",
    student: "t17a",
    offering: "SEED-T17-2025-1",
    scores: [8, 8, 8],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-17",
    leg: "B",
    scenario: "Una cursada tiene varios estudiantes",
    expected: "Cada uno tiene su propio resultado",
    student: "t17b",
    offering: "SEED-T17-2025-1",
    scores: [6, 6, 6],
    expectedAverage: 6,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-17",
    leg: "C",
    scenario: "Una cursada tiene varios estudiantes",
    expected: "Cada uno tiene su propio resultado",
    student: "t17c",
    offering: "SEED-T17-2025-1",
    scores: [6, 6, 5.97],
    expectedAverage: 5.99,
    expectedStatus: "REGULARIZA",
  },
  {
    id: "T-17",
    leg: "D",
    scenario: "Una cursada tiene varios estudiantes",
    expected: "Cada uno tiene su propio resultado",
    student: "t17d",
    offering: "SEED-T17-2025-1",
    scores: [4, 4, 3.97],
    expectedAverage: 3.99,
    expectedStatus: "LIBRE",
  },
  {
    id: "T-18",
    leg: "A",
    scenario: "Una materia tiene varias cursadas",
    expected: "Cada cursada mantiene sus evaluaciones",
    student: "t18a",
    offering: "SEED-T18-2025-1",
    scores: [7, 9],
    expectedAverage: 8,
    expectedStatus: "PROMOCIONA",
  },
  {
    id: "T-18",
    leg: "B",
    scenario: "Una materia tiene varias cursadas",
    expected: "Cada cursada mantiene sus evaluaciones",
    student: "t18b",
    offering: "SEED-T18-2026-1",
    scores: [10, 10, 10, 10],
    expectedAverage: 10,
    expectedStatus: "PROMOCIONA",
  },
];

export const INVALID_FIXTURES: InvalidFixture[] = [
  {
    id: "T-09",
    scenario: "Examen con nota superior a 10",
    expected: "Error",
    student: "t08",
    offering: "SEED-T08-2025-1",
    examIndex: 0,
    score: 11,
    note: "Fuera de rango alto; no se persiste.",
  },
  {
    id: "T-10",
    scenario: "Examen con nota inferior a 1",
    expected: "Error",
    student: "t08",
    offering: "SEED-T08-2025-1",
    examIndex: 0,
    score: 0.5,
    note: "Fuera de rango bajo; no se persiste.",
  },
  {
    id: "T-11",
    scenario: "Examen perteneciente a otra cursada",
    expected: "Error",
    student: "t08",
    offering: "SEED-T01-2025-1",
    examIndex: 0,
    score: 7,
    note: "La inscripción de t08 es de SEED-T08-2025-1, no de esta cursada.",
  },
  {
    id: "T-12",
    scenario: "Dos calificaciones para el mismo examen",
    expected: "Error",
    student: "t08",
    offering: "SEED-T08-2025-1",
    examIndex: 0,
    score: 9,
    note: "E1 ya está calificada para t08; la PK compuesta rechaza el duplicado.",
  },
];

export const FILLER_OFFERING_KEYS = [
  "FILLER-01-2025-1",
  "FILLER-02-2025-1",
  "FILLER-03-2025-1",
  "FILLER-04-2025-1",
];

export const FILLER_STUDENT_KEYS = Array.from({ length: 10 }, (_, index) =>
  `filler-${String(index + 1).padStart(2, "0")}`,
);

function parseOfferingKey(key: string): Pick<OfferingFixture, "key" | "course" | "term" | "year"> {
  const [prefix, code, year, term] = key.split("-");
  return { key, course: `${prefix}-${code}`, year: Number(year), term };
}

export const OFFERINGS: OfferingFixture[] = [
  ...Array.from(
    new Map(
      SCENARIOS.map((scenario) => [scenario.offering, scenario.scores.length] as const),
    ).entries(),
  ).map(([key, examCount]) => ({ ...parseOfferingKey(key), examCount })),
  ...FILLER_OFFERING_KEYS.map((key) => ({ ...parseOfferingKey(key), examCount: 3 })),
];

export const COURSES: CourseFixture[] = [
  { code: "SEED-T01", name: "Álgebra", credits: 6 },
  { code: "SEED-T02", name: "Análisis", credits: 6 },
  { code: "SEED-T03", name: "Cálculo", credits: 8 },
  { code: "SEED-T04", name: "Física I", credits: 6 },
  { code: "SEED-T05", name: "Química", credits: 5 },
  { code: "SEED-T06", name: "Historia", credits: 4 },
  { code: "SEED-T07", name: "Literatura", credits: 4 },
  { code: "SEED-T08", name: "Estadística", credits: 6 },
  { code: "SEED-T13A", name: "Derecho", credits: 4 },
  { code: "SEED-T13B", name: "Economía", credits: 4 },
  { code: "SEED-T14", name: "Matemática aplicada", credits: 6 },
  { code: "SEED-T15", name: "Geografía", credits: 4 },
  { code: "SEED-T16", name: "Filosofía", credits: 4 },
  { code: "SEED-T17", name: "Biología", credits: 6 },
  { code: "SEED-T18", name: "Sistemas", credits: 8 },
  { code: "FILLER-01", name: "Sociología", credits: 4 },
  { code: "FILLER-02", name: "Psicología", credits: 4 },
  { code: "FILLER-03", name: "Inglés", credits: 3 },
  { code: "FILLER-04", name: "Arte", credits: 3 },
];

export const STUDENTS: string[] = Array.from(
  new Set([...SCENARIOS.map((scenario) => scenario.student), ...FILLER_STUDENT_KEYS]),
);

/** Reference rule derived from the HU boundary cases; used only by verify.ts. */
export function statusForAverage(average: number | null, scores: number[] = []): Status {
  if (average === null) return "PENDIENTE";
  if (average >= 6 && scores.every((score) => score >= 6)) return "PROMOCIONA";
  if (average >= 4) return "REGULARIZA";
  return "LIBRE";
}
