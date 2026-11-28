# Matriz de trazabilidad `docs/HU.md`

Cada fila une el criterio exacto de la HU con su spec ODD, el código que lo implementa, el test ejecutado y la evidencia observada. Todos los resultados son **PASS**.

| Criterio / requisito | Spec | Implementación | Test ejecutado | Evidencia |
| --- | --- | --- | --- | --- |
| `✓ 8, 8 → PROMOCIONA` | S1 | `calculateAcademicCondition`, `buildAcademicConditionReport`, `AcademicConditionView` | `academic-condition.test.ts` (S1), `evaluations-report.test.ts` (S1 y S6), `evaluations.service.test.ts` (T-01), `academic-condition-view.test.tsx` | `promociona-final-snapshot.yml`: `PROMOCIONA`, `8.00`, `3 / 3`, notas `8, 8, 8` |
| `✓ 5, 5 → REGULARIZA` | S2 | `calculateAcademicCondition`, `AcademicConditionView` | `academic-condition.test.ts` (S2), `academic-condition-view.test.tsx` | API `api-scenarios.json`: T-03 `5.99 → REGULARIZA`; boundary exacto `5, 5` cubierto por test |
| `✓ 2, 3 → LIBRE` | S3 | `calculateAcademicCondition`, `AcademicConditionView` | `academic-condition.test.ts` (S3), `academic-condition-view.test.tsx` | API `api-scenarios.json`: T-05 `3.99 → LIBRE`; caso `2, 3` cubierto por test |
| `✓ 6, 6 → PROMOCIONA` | S4 | Comparación `>= 6` sin redondeo previo | `academic-condition.test.ts` (S4, límite exacto) | `tdd-runs.log`, sección `C4-C6 boundary tests added first` |
| `✓ 4, 4 → REGULARIZA` | S5 | Comparación `>= 4` sin redondeo previo | `academic-condition.test.ts` (S5, límite exacto) | `tdd-runs.log`, sección `C4-C6 boundary tests added first` |
| `Para promocionar, ningún parcial puede ser menor a 6` | S10 | `canPromote = average >= 6 && gradedScores.every((score) => score >= 6)`; explicación de `REGULARIZA` actualizada | `academic-condition.test.ts` (`10, 10, 4 → REGULARIZA`, RED observado), `academic-condition-view.test.tsx` (explicación, RED observado) | `browser-test-results.md`: T-16 `10, 8, 6 → PROMOCIONA 8.00`; con E2 en `4` → `REGULARIZA 6.67`; nota restaurada |
| `Con todas las evaluaciones calificadas, el promedio es la media aritmética de las notas.` | S6 | Media aritmética en el dominio y propagación al reporte | `academic-condition.test.ts` (S6: `7,8,9 → 8` y `6,5.99 → 5.995`), `evaluations-report.test.ts`, `evaluations.service.test.ts` | API `api-promociona.json` y `api-scenarios.json`; `t4-final-checks.log` muestra T-01 `avg=8.00` y T-03 `avg=5.99` |
| `Si falta calificar alguna evaluación, la condición es PENDIENTE y no se calcula el promedio.` | S7 | Guarda `PENDIENTE` antes de promediar; `average: null` | `academic-condition.test.ts` (nota faltante, todas `null`, lista vacía), `evaluations.service.test.ts` (T-06), `academic-condition-view.test.tsx` | `pendiente-snapshot.yml`: `PENDIENTE`, `Sin promedio`, `1 / 3`; `scenario-checks.json`: T-06 `PENDIENTE` y `Sin promedio` |
| `Las calificaciones válidas van de 1 a 10, inclusive.` | S8 | Validación de límites inclusivos y `InvalidGradeError` | `academic-condition.test.ts` (`1` y `10` válidos; `0.5` y `10.5` lanzan error) | `t4-final-checks.log`: `PASS DB-range: 0 persisted grades outside 1..10` |
| Datos reales del backend, interfaz del diseño existente y etiquetas/umbrales de la HU | S9 | `GET /api/evaluations`, servicio Prisma de solo lectura, `AcademicConditionView`, `condition-presentation.ts`, `StatusCard` | `evaluations.service.test.ts`, `route.test.ts`, `academic-condition-view.test.tsx` | `api-promociona.json`, `api-scenarios.json`, `promociona-final.png`, `pendiente-desktop.png`, `evidence/design/casos-por-alumno-caso1.png` |

## Verificación transversal

| Comprobación | Resultado |
| --- | --- |
| Etiquetas legacy `APRUEBA`, `RECUPERA`, `NO APRUEBA` | Ausentes en el test de componente y en `scenario-checks.json` (`legacyLabelsAbsent: true`) |
| Columna `Peso` | Ausente en el test de componente y en `scenario-checks.json` (`pesoColumnAbsent: true`) |
| Promedio ponderado | No implementado; la HU exige media aritmética |
| Escritura de datos | No implementada; solo se agregó `GET /api/evaluations` |

La evidencia cruda de ejecución está en `evidence/logs/` y `evidence/browser/`. Los comandos exactos y sus códigos de salida están en [test-results.md](test-results.md).
