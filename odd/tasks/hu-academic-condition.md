# HU — Calcular la condición académica

Branch: `feature/academic-condition` · Delivery: work-unit commits on this feature branch (push/PR are user decisions) · Runner: `npm --prefix frontend test -- --run <file>` / `npm --prefix frontend run typecheck` / `npm --prefix frontend run lint`

## Specs

- **S1**: `✓ 8, 8 → PROMOCIONA`
- **S2**: `✓ 5, 5 → REGULARIZA`
- **S3**: `✓ 2, 3 → LIBRE`
- **S4**: `✓ 6, 6 → PROMOCIONA`
- **S5**: `✓ 4, 4 → REGULARIZA`
- **S6**: `Con todas las evaluaciones calificadas, el promedio es la media aritmética de las notas.` La regla de cálculo no redondea antes de clasificar: `| Promedio | Condición |` / `| \`>= 6\` | PROMOCIONA |` / `| \`>= 4\` | REGULARIZA |` / `| \`< 4\` | LIBRE |`.
- **S7**: `Si falta calificar alguna evaluación, la condición es PENDIENTE y no se calcula el promedio.` Incluye el caso sin calificaciones: `| Falta alguna nota | PENDIENTE |`.
- **S8**: `Las calificaciones válidas van de 1 a 10, inclusive.` La entrada inválida no produce una condición definitiva.
- **S9**: Los datos de la pantalla provienen del backend real; la interfaz sigue el layout/componentes del diseño existente en `docs/Pantallas.fig`, con las etiquetas y umbrales de `docs/HU.md` (decisión del usuario del 2026-11-27: `Solo HU.md`). Quedan fuera de alcance registro, modificación, duplicados, pertenencia a cursada y endpoints de escritura.

## Tasks

- `T1` — S1-S8 · domain pure function + RED/GREEN cycles · inline · DONE · 13 tests passing · commit: `67357d9`
- `T2` — S6-S8, S9 · read-only backend service + GET API + integration tests · inline · DONE · 6 tests passing · commit: `9197eb4`
- `T3` — S1-S9 · frontend screen from OpenPencil design + component tests + repair pre-existing broken imports · inline · DONE · 5 component tests, 24 tests acumulados · commit: `37d9749`
- `T4` — S1-S9 · evidence docs, acceptance matrix, TDD log, browser validation report + Suspense stabilization · inline · DONE · commit: `b050b45`

Route evidence: mapping delegated to read-only explorer (`ses_de0730cf4ffesMkQbocLJHUyGq`); no writer trigger (single-threaded inline work, no parallel disjoint units, context backstop not reached); domain/backend/frontend writes stay inline. High-risk list: none fired (new files only, no existing public API changes, no data migration, no auth/concurrency changes); verification stays inline per tier, with a final full check.

## Log

**L1** (2026-11-27, user request, opening verbatim): `# Implementación de HU.md utilizando TDD estricto, OpenPencil y Playwright MCP` / `## 1. Objetivo` / `Implementar de extremo a extremo la Historia de Usuario documentada en HU.md, respetando todos sus criterios de aceptación y reglas de negocio.` El mensaje completo queda capturado por Engram en el prompt de esta sesión; sus secciones 4, 9, 10 y 13 rigen TDD estricto, comandos reales, evidencias persistidas e informe final.

**L2** (2026-11-27): Contradicción detectada en Fase 0. `docs/HU.md` define 7 criterios de cálculo; el pedido describía además registro/duplicados/pertenencia/modificación; el diseño OpenPencil (`Casos por alumno`, nodos `0:262`, `0:570`, `0:878`, `0:1186`) usa `PROMOCIONA / APRUEBA / RECUPERA / NO APRUEBA`, columna `Peso` (30/40/30) y no tiene estado `PENDIENTE`. Pregunta formulada con las tres opciones completas. Respuesta del usuario, verbatim: `Solo HU.md`. Decisión: implementar únicamente los 7 criterios y la regla de calificaciones 1-10 de `docs/HU.md`; etiquetas y umbrales de la HU mandan sobre el diseño; sin endpoints de escritura.

**L3** (2026-11-27): Línea base observada en `frontend/`: `npm test -- --run` → `No test files found, exiting with code 1` (0 tests); `npm run typecheck` → exit 2 con `app/alumnos/page.tsx(18,48): error TS2307: Cannot find module '@/features/evaluations/services/evaluations.service'`, `app/alumnos/page.tsx(67,32): error TS7006`, `app/page.tsx(2,28): error TS2307: Cannot find module '@/features/status/components/status-card'`; `npm run lint` → exit 0. Sin tests preexistentes que conservar. La reparación de los dos imports rotos es necesaria para que typecheck/build pasen y se incluye en T3.

**L4** (2026-11-27): T1 cerrado. `frontend/features/evaluations/domain/academic-condition.test.ts` tiene 13 casos; ciclos con RED observado: C1 (S1, exit 1 → GREEN exit 0), C2 (S2, 1 failed + 1 passed → 2 passed), C3 (S3, 1 failed + 2 passed → 3 passed), C7 (S7, 2 failed + 7 passed → 10 passed; luego se agregó el caso `[]`), C8 (S8, 2 failed + 11 passed → 13 passed). C4/C5/C6 (S4, S5, S6) se escribieron primero pero pasaron en la primera ejecución (7/7): no hubo RED observable porque los umbrales y la media ya estaban generalizados en C2/C3; no se fabricó una regresión artificial. Refactor en C7 (guardas de PENDIENTE) y C8 (type guard + `InvalidGradeError`). Evidencia cruda en `docs/implementation/HU-notas/evidence/logs/tdd-runs.log`. Typecheck sigue con los 3 errores preexistentes de L3, que se reparan en T3.

**L5** (2026-11-27): T2 cerrado. Se agregaron `evaluations-report.ts` (pure builder con `buildAcademicConditionReport` y schema Zod), `evaluations.service.ts` (lectura real de Prisma, `getAcademicConditionReport` y `getStudentsWithEnrollmentCount`) y `app/api/evaluations/route.ts` (GET con validación 400 y error 500). RED observable en C1 (import faltante), C2 (servicio faltante) y C4 (route faltante); un GREEN intermedio falló porque `@next/env` omite `.env.local` con `NODE_ENV=test`, corregido en `tests/setup.ts` restaurando el descriptor original. S7 (PENDIENTE real) y S9 (listado real) pasaron en la primera ejecución: no se fabricó RED. Full suite: 4 archivos, 19 tests, exit 0. Lint: exit 0. Typecheck: queda únicamente el import roto preexistente de `status-card`, reservado para T3. Evidencia cruda: `docs/implementation/HU-notas/evidence/logs/t2-tdd-runs.log`.

**L6** (2026-11-27): T3 cerrado con commit `37d9749`. RED observable: `Failed to resolve import "./academic-condition-view"` con `no tests`, exit 1. GREEN: 5 tests de componente en verde. REFACTOR: se quitó el import sin uso `formatAverage`, con focused test, lint y full suite en verde. Se repararon los dos imports rotos preexistentes de `status-card` y del servicio de evaluaciones. Evidencia cruda: `docs/implementation/HU-notas/evidence/logs/t3-tdd-runs.log`. Evidencia de diseño exportada desde OpenPencil: `docs/implementation/HU-notas/evidence/design/casos-por-alumno-caso1.png`.

**L7** (2026-11-27): Validación real en navegador. Flujo `/alumnos → /alumnos/9a42ab61-daf4-5c56-8f9f-e829bcac445f`: `PROMOCIONA`, `8.00`, `3 / 3`, notas `8, 8, 8`. API real confirmó T-03 `REGULARIZA` `5.99`, T-05 `LIBRE` `3.99`, T-07 y T-06 `PENDIENTE` sin promedio. No aparecieron `APRUEBA`, `RECUPERA`, `NO APRUEBA` ni la columna `Peso`. Los warnings de Next.js dev por datos no cacheados se resolvieron envolviendo las lecturas en `<Suspense>` en `frontend/app/alumnos/[studentId]/page.tsx` y `frontend/app/alumnos/page.tsx`; no se usó `instant = false`. Consola final: `Total messages: 6 (Errors: 0, Warnings: 0)`.

**L8** (2026-11-27): T4 cerrado en contenido con documentos de evidencia en `docs/implementation/HU-notas/`: `README.md`, `acceptance-criteria-matrix.md`, `tdd-log.md`, `test-results.md`, `lint-results.md` y `browser-test-results.md`. Verificación final: suite 5 archivos / 24 tests exit 0; typecheck exit 0; lint exit 0 sin advertencias; build exit 0; `db:check` `{"connected":true,"profiles":0}` exit 0; `db:verify-seed` `48/48 checks passed` exit 0. Limitaciones registradas: sin configuración/dependencia de Prettier y sin archivo de trace de Playwright; push, PR, revisión y merge quedan como decisiones del usuario. Commit final: `b050b45`.

**L9** (2026-11-27): Revisión nativa cerrada para el work unit `b050b45`: linaje `review-dd5c08e1973f3357`, tres lentes admitidos (`review-resilience`, `review-readability`, `review-reliability`), estado `approved` y autoridad quemada con `gentle-ai.review-acknowledged/v1`. No hubo bloqueantes ni correcciones. Hallazgos informativos para trabajo posterior: `R4-01`/`R3-3` (catch sin logging en `frontend/app/alumnos/page.tsx:46-50`), `R3-1` (sin tests automáticos para estados de error/vacío del listado), `R3-2` (sin test del fallback de Suspense en la rama de detalle) y `R2-json-evidence-encoding` (JSON de evidencia codificado dos veces). Push, PR, cierre de revisión y merge siguen siendo decisiones del usuario.
