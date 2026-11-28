# HU — Calcular la condición académica

Como docente, quiero que el sistema calcule la condición académica de un estudiante a partir de sus calificaciones, para conocer su resultado sin interpretar manualmente las notas.

## Criterios de aceptación

- [ ] ✓ 8, 8 → PROMOCIONA
- [ ] ✓ 5, 5 → REGULARIZA
- [ ] ✓ 2, 3 → LIBRE
- [ ] ✓ 6, 6 → PROMOCIONA
- [ ] ✓ 4, 4 → REGULARIZA
- [ ] Para promocionar, ningún parcial puede ser menor a 6
- [ ] Con todas las evaluaciones calificadas, el promedio es la media aritmética de las notas.
- [ ] Si falta calificar alguna evaluación, la condición es PENDIENTE y no se calcula el promedio.

## Regla de cálculo

| Promedio | Condición |
| --- | --- |
| `>= 6` y ningún parcial menor a 6 | PROMOCIONA |
| `>= 4` y no promociona | REGULARIZA |
| `< 4` | LIBRE |
| Falta alguna nota | PENDIENTE |

Las calificaciones válidas van de 1 a 10, inclusive.