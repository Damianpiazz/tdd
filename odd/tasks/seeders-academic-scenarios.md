# Seeders académicos numerados

Objective: seeders 01/02/03 con datos deterministas para probar T-01..T-18. Branch: `feat/academic-seeders`. Delivery strategy: `single-pr` (no se abre PR sin pedido explícito). Runners desde la raiz del repo: `npm --prefix frontend run db:seed` (seed), `npm --prefix frontend run db:verify-seed` (verificacion, 48 checks), `npm --prefix frontend run check` (typecheck + lint + tests). Equivalente entrando en `frontend/`: `npm run db:seed`, `npm run db:verify-seed`, `npm run check`.

## Specs

S1. "Quiero que me crees un Seeder numerados 01, 02 03, tipo nombre 01_.... primero entidades fuertes y despues entidades debiles, damelo bien poblado que pueda probar" y "usa alguna libreria para aplicar cosas pseudo aleatorias". Alcance: tres seeders ordenados, entidades fuertes primero y débiles después, datos abundantes, libreria pseudoaleatoria con semilla fija.

S2. Tabla exacta del usuario:

```
ID	Escenario	Resultado esperado
T-01	Estudiante con todas las notas y promedio 8	PROMOCIONA
T-02	Promedio exactamente 6	PROMOCIONA
T-03	Promedio 5.99	REGULARIZA
T-04	Promedio exactamente 4	REGULARIZA
T-05	Promedio 3.99	LIBRE
T-06	Inscripción sin notas	PENDIENTE
T-07	Inscripción con un examen sin calificar	PENDIENTE
T-08	Todas las evaluaciones calificadas	Calcula promedio
T-09	Examen con nota superior a 10	Error
T-10	Examen con nota inferior a 1	Error
T-11	Examen perteneciente a otra cursada	Error
T-12	Dos calificaciones para el mismo examen	Error
T-13	Estudiante inscripto en dos materias	Resultados independientes
T-14	Estudiante recursa una materia otro año	Inscripciones independientes
T-15	Se modifica una calificación	Se actualiza el resultado
T-16	Se elimina una calificación	Se recalcula el resultado
T-17	Una cursada tiene varios estudiantes	Cada uno tiene su propio resultado
T-18	Una materia tiene varias cursadas	Cada cursada mantiene sus evaluaciones
```

S3. Decision del usuario: "Ajustar PK a compuesta (recomendado)" — "Cambio en schema.prisma + migración nueva: permite varias calificaciones por inscripción y cubre los 18 escenarios sin recortes." Nota: T-09 a T-12 son casos de error; no se persisten datos inválidos, se entregan como fixtures de entrada en el catálogo.

S4. Verificacion desde `frontend/`: `npm exec -- prisma validate`, migracion aplicada, `npm exec -- prisma generate`, `npm run typecheck`, `npm run lint`, `npm test`. Desde la raiz del repo: `npm --prefix frontend run db:seed` y `npm --prefix frontend run db:verify-seed`. `npm exec --prefix frontend -- ...` no cambia el cwd del proceso hijo: documentar los runners con ese prefijo produce un seed silencioso (`No seed command configured`) y un verify con `ERR_MODULE_NOT_FOUND`, por lo que no se usa.

## Tasks

- T1 | S3, S4 | inline | done | 6b6ab62 | PK compuesta de AcademicResult + migracion + init-full.sql
- T2 | S1, S2, S4 | inline | done | fe68dfc | faker + config seed + 01/02/03 + catalogo + verify + README

Forecast de lineas autoras: ~550 (schema/migracion ~40, seeders ~350, catalogo/verify/docs ~160). Estrategia `single-pr` registrada para no bloquear por tamano; no se crea PR.

## Log

L1 (verbatim):

```
Quiero que me crees un Seeder numerados 01, 02 03, tipo nombre 01_.... primero entidades fuertes y despues entidades debiles, damelo bien poblado que pueda probar ID	Escenario	Resultado esperado
T-01	Estudiante con todas las notas y promedio 8	PROMOCIONA
T-02	Promedio exactamente 6	PROMOCIONA
T-03	Promedio 5.99	REGULARIZA
T-04	Promedio exactamente 4	REGULARIZA
T-05	Promedio 3.99	LIBRE
T-06	Inscripción sin notas	PENDIENTE
T-07	Inscripción con un examen sin calificar	PENDIENTE
T-08	Todas las evaluaciones calificadas	Calcula promedio
T-09	Examen con nota superior a 10	Error
T-10	Examen con nota inferior a 1	Error
T-11	Examen perteneciente a otra cursada	Error
T-12	Dos calificaciones para el mismo examen	Error
T-13	Estudiante inscripto en dos materias	Resultados independientes
T-14	Estudiante recursa una materia otro año	Inscripciones independientes
T-15	Se modifica una calificación	Se actualiza el resultado
T-16	Se elimina una calificación	Se recalcula el resultado
T-17	Una cursada tiene varios estudiantes	Cada uno tiene su propio resultado
T-18	Una materia tiene varias cursadas	Cada cursada mantiene sus evaluaciones  usa alguna libreria para aplicar cosas pseudo aleatorias
```

L2 (2026-11-27, respuesta del usuario a la decision de diseno):

```
Ajustar PK a compuesta (recomendado)
```

L3: El schema tenia `academic_results_pkey` sobre `enrollment_id` unicamente, lo que impedia varias calificaciones por inscripcion. El usuario autorizo cambiarla a compuesta. No existe servicio de calculo de estado academico en el repo; los seeders entregan datos y un catalogo de escenarios con resultados esperados, sin inventar ese servicio.

L4 (T1, commit 6b6ab62): `prisma validate` OK; `migrate dev` fallo con P3014 (Supabase no permite crear shadow database); se genero la migracion a mano y `prisma migrate deploy` la aplico; `prisma generate` y `npm run typecheck` EXIT=0; assess `medium / under_budget` con `--untracked-scope=exclude`.

L5 (T2): `@faker-js/faker@10.6.0` como devDependency; seeders 01/02/03 con IDs deterministas; `npm run db:seed` dos veces sin cambios de volumen (28 students, 19 courses, 21 offerings, 30 enrollments, 63 exams, 80 grades); `npm run db:verify-seed` 48/48 PASS; `npm run check` EXIT=0 (typecheck, lint, 2 tests). Sin servicio de calculo en produccion: la regla de referencia vive en verify.ts.

L6: Assess de T2: `medium / under_budget` (16 paths, 18637 lineas) con inventario no trackeado `sha256:7ec9a93a...`; sin revision nativa. `package-lock.json` tenia cambios preexistentes en el working tree y quedo incluido en el commit de T2.

L7: Verificador independiente: S1, S2, S3 met; S4 unmet solo por los runners documentados en el header (`npm exec --prefix frontend -- prisma db seed` hace no-op silencioso con EXIT=0; `npm exec --prefix frontend -- tsx prisma/seeds/verify.ts` falla con ERR_MODULE_NOT_FOUND porque `--prefix` no cambia el cwd). Correccion: documentar `npm --prefix frontend run db:seed`, `npm --prefix frontend run db:verify-seed` y `npm --prefix frontend run check`, todos observados EXIT=0 desde la raiz. README ajustado: los reruns no producen filas identicas, solo `updatedAt` cambia en los upserts. Sin servicio de calificacion en produccion; la regla de referencia sigue viviendo en verify.ts.
