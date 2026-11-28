# Academic scenario seeders

Run from `frontend/`:

```bash
npm run db:seed          # runs 01 -> 02 -> 03 in order
npm run db:verify-seed   # asserts the seeded scenario data
```

Individual steps are also runnable with `npx tsx prisma/seeds/01_students_and_courses.ts`,
`02_offerings_and_enrollments.ts` and `03_exams_and_results.ts`.

- `01_students_and_courses.ts` — strong entities: students and courses.
- `02_offerings_and_enrollments.ts` — course offerings and enrollments.
- `03_exams_and_results.ts` — weak entities: exams and grades.

All IDs are deterministic UUIDs derived from fixture keys (`ids.ts`), so the
seeders are idempotent and tests can locate rows without reading generated IDs.
Names, dates, course descriptions and filler grades use `@faker-js/faker` with a
fixed seed per file (`faker.seed(101)`, `202`, `303`), so scenario values stay
stable across reruns. Upserts refresh `updatedAt` on existing rows.

## Scenario map

| ID | Seeded fixture | Expected result |
| --- | --- | --- |
| T-01 | `t01` / `SEED-T01-2025-1`, grades 8, 8, 8 | PROMOCIONA (avg 8) |
| T-02 | `t02` / `SEED-T02-2025-1`, grades 6, 6, 6 | PROMOCIONA (avg 6) |
| T-03 | `t03` / `SEED-T03-2025-1`, grades 6, 6, 5.97 | REGULARIZA (avg 5.99) |
| T-04 | `t04` / `SEED-T04-2025-1`, grades 4, 4, 4 | REGULARIZA (avg 4) |
| T-05 | `t05` / `SEED-T05-2025-1`, grades 4, 4, 3.97 | LIBRE (avg 3.99) |
| T-06 | `t06` / `SEED-T06-2025-1`, no grades | PENDIENTE |
| T-07 | `t07` / `SEED-T07-2025-1`, only E1 graded | PENDIENTE |
| T-08 | `t08` / `SEED-T08-2025-1`, grades 7, 8, 9 | Calcula promedio (avg 8) |
| T-09 | fixture: grade 11 on `t08` E1 | Error — not persisted |
| T-10 | fixture: grade 0.5 on `t08` E1 | Error — not persisted |
| T-11 | fixture: `t08` + exam of `SEED-T01-2025-1` | Error — not persisted |
| T-12 | fixture: second grade on `t08` E1 | Error — composite PK rejects it |
| T-13 | `t13` in `SEED-T13A` (9) and `SEED-T13B` (3) | Resultados independientes |
| T-14 | `t14` in `SEED-T14` 2025 (8) and 2026 (5) | Inscripciones independientes |
| T-15 | `t15` / `SEED-T15-2025-1`, grades 4, 4, 4 | Change E1 to 10 -> avg 6, PROMOCIONA |
| T-16 | `t16` / `SEED-T16-2025-1`, grades 10, 8, 6 | Delete E1 -> avg 7, recalculated |
| T-17 | `t17a`..`t17d` in one offering | Each student keeps their own result |
| T-18 | `SEED-T18` 2025 (2 exams) and 2026 (4 exams) | Each offering keeps its exams |

`INVALID_FIXTURES` in `catalog.ts` holds T-09..T-12 as plain input objects for
validation tests; the seeders never write them. `verify.ts` implements the
reference rule `avg >= 6 -> PROMOCIONA`, `avg >= 4 -> REGULARIZA`, otherwise
`LIBRE`, and `PENDIENTE` when any exam is ungraded. The application does not
yet expose a grading service, so this rule lives only in the verification
script; it does not add production behavior.
