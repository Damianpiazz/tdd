# Log TDD — RED → GREEN → REFACTOR

Todos los ciclos se ejecutaron con `npm --prefix frontend test -- --run <archivo>` desde la raíz del repositorio. La evidencia cruda está en `evidence/logs/`.

## T1 — dominio

| Caso | Spec | RED observado | GREEN | Refactor |
| --- | --- | --- | --- | --- |
| C1 | S1 | `Failed to resolve import "./academic-condition"`; exit `1` | `1 passed`; exit `0` | — |
| C2 | S2 | `expected { condition: 'PROMOCIONA', average: 5 }` vs `REGULARIZA` | `2 passed` | Se generalizó el umbral |
| C3 | S3 | `expected { condition: 'PROMOCIONA', average: 2.5 }` vs `LIBRE` | `3 passed` | Se generalizó el tercer tramo |
| C4, C5, C6 | S4, S5, S6 | Sin RED: los tests se agregaron primero y pasaron en la primera ejecución (`7 passed`) | `7 passed` | No se fabricó una regresión artificial |
| C7 | S7 | 2 fallos: nota faltante dio `REGULARIZA` y todas `null` dieron `LIBRE` con `average: 0` | `10 passed` | Guardas explícitas de `PENDIENTE`; se agregó caso `[]` |
| C8 | S8 | 2 fallos: `0.5` y `10.5` no lanzaban error | `13 passed` | Type guard y `InvalidGradeError` |

Resultado T1: 13 tests. Commit `67357d9`.

## T2 — backend real y API

| Caso | Spec | RED observado | GREEN | Refactor / nota |
| --- | --- | --- | --- | --- |
| C1 | S1, S6 | `Failed to resolve import "./evaluations-report"`; exit `1` | `1 passed` | Schema Zod movido al módulo puro del reporte |
| C2 | S1, S6 | `Cannot find module './evaluations.service'`; exit `1` | `1 passed` | Un GREEN intermedio falló con `DATABASE_URL is not set`; se corrigió `tests/setup.ts` cargando `.env.local` con `NODE_ENV=development` temporal y restaurando el descriptor original |
| C3 | S7 | Sin RED observable; pasó en la primera ejecución | `1 passed`, exit `0` | No se fabricó RED |
| C4 | S9 | `Cannot find module '/app/api/evaluations/route'`; exit `1` | `2 passed`: 200 válido y 400 para `studentId` inválido | — |
| C5 | S9 | Sin RED observable; pasó en la primera ejecución | `1 passed`, exit `0` | No se fabricó RED |

Resultado T2: 19 tests acumulados (13 + 6). Commit funcional `9197eb4`; evidencia ODD `869926b`.

## T3 — pantalla y componentes

| Caso | Spec | RED observado | GREEN | Refactor |
| --- | --- | --- | --- | --- |
| C1 | S1-S9 | `Failed to resolve import "./academic-condition-view"`; exit `1`, `no tests` | `5 passed`; exit `0` | Se quitó el import sin uso `formatAverage`; lint pasó sin advertencias; focused test y full suite quedaron en verde |

Resultado T3: 24 tests acumulados. Commit `37d9749`.

## T4 — cierre y estabilización

| Actividad | Resultado |
| --- | --- |
| No se agregó una nueva regla de negocio | No había un nuevo comportamiento que exigiera un ciclo RED adicional |
| Corrección de warnings de Next.js dev por datos no cacheados | Se envolvieron las lecturas en `<Suspense>` en `/alumnos/[studentId]` y `/alumnos`; no se usó `instant = false` |
| Verificación del cambio | Suite completa `24 passed`, typecheck `0`, lint `0`, build `0`, DB `connected` y `48/48` |
| Browser | Flujo real y escenarios confirmados; consola final `0` errores y `0` warnings |

## T5 — regla nueva de promoción

| Ciclo | Spec | RED observado | GREEN | Refactor |
| --- | --- | --- | --- | --- |
| Dominio | S10 | `AssertionError: expected { condition: 'PROMOCIONA', average: 8 } to deeply equal { condition: 'REGULARIZA', average: 8 }`, exit `1` | `14 passed`, exit `0` | — |
| Componente | S10 | `TestingLibraryElementError: Unable to find an element with the text: /algún parcial inferior a 6/i`, exit `1` | `6 passed`, exit `0` | — |

Resultado T5: 26 tests acumulados. No se agregó una regresión artificial; ambos RED surgieron de escribir primero el test de la regla nueva.

## Regla aplicada

Cuando un caso pasó en la primera ejecución, se registró honestamente como **sin RED observable**; no se introducen regresiones artificiales para simular TDD. Los casos C4/C5/C6 de T1 y C3/C5 de T2 están en esa condición y sus tests permanecen intactos.
