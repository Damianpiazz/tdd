# Implementación de `docs/HU.md` — condición académica

La HU quedó implementada de extremo a extremo con TDD estricto, datos reales de Prisma, interfaz basada en `docs/Pantallas.fig` y validación en navegador con Playwright MCP. El alcance es **solo `docs/HU.md`**: 7 criterios de aceptación, la tabla de umbrales y la regla `Las calificaciones válidas van de 1 a 10, inclusive.`

## Ruta rápida

1. Revisar la [matriz de criterios](acceptance-criteria-matrix.md): cada `S#` tiene test ejecutado y evidencia.
2. Revisar el [log TDD](tdd-log.md): RED → GREEN → REFACTOR, sin regresiones fabricadas.
3. Revisar [resultados de pruebas](test-results.md), [lint](lint-results.md) y [navegador](browser-test-results.md).
4. La especificación viva es `odd/tasks/hu-academic-condition.md`; allí están los commits de cada work unit.

## Decisiones de alcance

| Tema | Decisión |
| --- | --- |
| Fuente de verdad | `docs/HU.md`. Ante la contradicción con el pedido inicial y con el diseño, el usuario respondió literalmente: `Solo HU.md`. |
| Etiquetas | `PROMOCIONA`, `REGULARIZA`, `LIBRE`, `PENDIENTE`. No se usan `APRUEBA`, `RECUPERA` ni `NO APRUEBA`. |
| Umbrales | `>= 6`, `>= 4`, `< 4`, y `PENDIENTE` si falta alguna nota. No hay promedio ponderado ni columna `Peso`. |
| Datos | Lectura real desde Prisma. No hay mocks de dominio en la pantalla ni endpoints de escritura. |
| Fuera de alcance | Registro, modificación, validación de duplicados, pertenencia a cursada y cualquier operación de escritura. |

## Work units

| Tarea | Resultado | Commit |
| --- | --- | --- |
| T1 — dominio puro | 13 tests, RED observado en C1/C2/C3/C7/C8 | `67357d9` |
| T2 — servicio real y API de lectura | 6 tests, RED observado en módulo, servicio y ruta | `9197eb4` |
| T3 — pantalla y componentes | 5 tests de componente, RED observado por import faltante | `37d9749` |
| T4 — evidencia, validación final y estabilización de rutas | 24 tests, typecheck, lint, build y DB en verde | Registrado en `odd/tasks/hu-academic-condition.md` |

## Tabla de calidad

| Puerta | Resultado observado |
| --- | --- |
| Suite completa | 5 archivos, 24 tests, exit `0` |
| Typecheck | exit `0` |
| Lint | exit `0`, sin advertencias |
| Build de producción | exit `0`; rutas `/alumnos`, `/alumnos/[studentId]` y `/api/evaluations` generadas |
| Base de datos | `{"connected":true,"profiles":0}` y `48/48 checks passed` |
| Navegador | flujo real `/alumnos → /alumnos/[studentId]`, `0` errores y `0` warnings en consola |

## Evidencia

- Diseño OpenPencil: `evidence/design/casos-por-alumno-caso1.png`
- Logs TDD: `evidence/logs/tdd-runs.log`, `t2-tdd-runs.log`, `t3-tdd-runs.log`
- Verificación final: `evidence/logs/t4-final-checks.log`
- Navegador: `evidence/browser/` (screenshots, snapshots, consola y JSON de API/escenarios)

## Pendientes y limitaciones

- Push, pull request, revisión y merge quedan como decisiones del usuario.
- No existe configuración ni dependencia de Prettier en el repositorio; no se inventó una puerta de formato.
- No se guardó un archivo de trace de Playwright; la evidencia conservada son screenshots, snapshots accesibles, logs de consola y JSON de respuestas.

## Riesgo

`Risk: none` — no hay migración de datos, cambio de credenciales/permisos, ruptura de API pública, cambio de concurrencia ni persistencia de nuevos datos.
