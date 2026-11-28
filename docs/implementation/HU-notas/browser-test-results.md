# Validación en navegador con Playwright MCP

La validación se hizo sobre el servidor de desarrollo en `http://127.0.0.1:3000`, con datos reales de Prisma. La HU se verificó en la interfaz, no solo en tests unitarios.

## Flujo principal

1. Abrir `/alumnos`.
2. Seguir el enlace del alumno T-01.
3. Llegar a `/alumnos/9a42ab61-daf4-5c56-8f9f-e829bcac445f`.

Observado en `promociona-final-snapshot.yml`:

| Dato | Valor |
| --- | --- |
| Condición | `PROMOCIONA` |
| Promedio | `8.00 / 10` |
| Evaluaciones calificadas | `3 / 3` |
| Calificaciones | `8`, `8`, `8` |
| Explicación | `Promedio de 8.00. Igual o superior a 6.` |
| Columnas de la tabla | `Evaluación`, `Calificación`, `Estado` |

La pantalla conserva el layout y los componentes del diseño `Casos por alumno` de `docs/Pantallas.fig`, con las etiquetas de la HU. Evidencia de diseño: `evidence/design/casos-por-alumno-caso1.png`. Evidencia de implementación: `evidence/browser/promociona-final.png` y `promociona-desktop.png`.

## Escenarios

| Escenario | Fuente | Resultado observado |
| --- | --- | --- |
| T-01 `8, 8, 8` | `api-promociona.json`, `promociona-final-snapshot.yml` | `PROMOCIONA`, promedio `8.00` |
| T-03 `6, 6, 5.97` | `api-scenarios.json` | `REGULARIZA`, promedio `5.989999999999999` |
| T-05 `4, 4, 3.97` | `api-scenarios.json` | `LIBRE`, promedio `3.99` |
| T-07 `7, null, null` | `api-scenarios.json`, `pendiente-snapshot.yml` | `PENDIENTE`, `Sin promedio`, `1 / 3` |
| T-06 `null, null, null` | `api-scenarios.json`, `scenario-checks.json` | `PENDIENTE`, `Sin promedio`, `legacyLabelsAbsent: true`, `pesoColumnAbsent: true` |

Además, `pendiente-snapshot.yml` confirma que las filas sin nota muestran `—` y `Pendiente`, y que la explicación es `Falta calificar alguna evaluación. El promedio no se calcula.`

## Consola

`evidence/browser/console-final.log`:

```text
Total messages: 6 (Errors: 0, Warnings: 0)
Returning 0 messages for level "error"
```

Los warnings de Next.js dev por acceso a datos no cacheados se resolvieron con límites `<Suspense>` en `/alumnos/[studentId]` y `/alumnos`. No se usó `instant = false`.

## Ausencias verificadas

| Elemento | Resultado |
| --- | --- |
| `APRUEBA`, `RECUPERA`, `NO APRUEBA` | Ausentes en el test de componente y en `scenario-checks.json` |
| Columna `Peso` | Ausente en el test de componente y en `scenario-checks.json` |
| Promedio en escenarios `PENDIENTE` | No se muestra; aparece `Sin promedio` |

## Evidencia conservada

```text
evidence/browser/api-promociona.json
evidence/browser/api-scenarios.json
evidence/browser/scenario-checks.json
evidence/browser/console-final.log
evidence/browser/console-errors.log
evidence/browser/promociona-final.png
evidence/browser/promociona-desktop.png
evidence/browser/promociona-final-snapshot.yml
evidence/browser/promociona-snapshot.yml
evidence/browser/pendiente-desktop.png
evidence/browser/pendiente-snapshot.yml
```

No se guardó un archivo de trace de Playwright; la evidencia conservada son screenshots, snapshots accesibles, logs de consola y respuestas JSON.

## Regla nueva: ningún parcial menor a 6

Verificación sobre `/alumnos/f9b90aa4-d5ad-528b-83a3-4827727305e1` (fixture T-16), con datos reales de Prisma y una nota cambiada temporalmente en la base; la nota se restauró al final.

| Momento | Notas | Condición observada | Promedio observado | Explicación observada |
| --- | --- | --- | --- | --- |
| Baseline | `10, 8, 6` | `PROMOCIONA` | `8.00` | `Promedio de 8.00. Igual o superior a 6.` |
| E2 cambiado de `8` a `4` | `10, 4, 6` | `REGULARIZA` | `6.67` | `Promedio de 6.67. No promociona: promedio inferior a 6 o algún parcial inferior a 6.` |
| Restaurado | `10, 8, 6` | `PROMOCIONA` | `8.00` | `Promedio de 8.00. Igual o superior a 6.` |

La consola del browser quedó en `Total messages: 2 (Errors: 0, Warnings: 0)`. El cambio temporal en DB fue `E2: 8 → 4 → 8`, con `passed` recalculado como `true → false → true`; no quedó ningún dato modificado.
