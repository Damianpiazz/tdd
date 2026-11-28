# Academic Management — Design System

Fuente de verdad para las decisiones de UX/UI del producto. **Toda la evidencia marcada como ✅ fue leída directamente del documento `docs/Pantallas.fig` mediante OpenPencil MCP el 2026-11-27.** Las decisiones marcadas como △ son propuestas de normalización: todavía no existen en el archivo y no deben presentarse como valores implementados.

| Marca | Significado |
| --- | --- |
| ✅ | Verificado en el documento de diseño (nodo, variable o estilo real). |
| △ | Propuesta de normalización o regla nueva para pantallas futuras. |

---

## A. Introducción

**Nombre del producto.** Academic Management (institución `Universidad Demo`), según el bloque `Brand` de las pantallas ✅.

**Objetivo del sistema.** Mantener la consistencia visual y funcional entre las pantallas de gestión académica, y dar al equipo de desarrollo una referencia verificable para implementarlas sin inventar estilos.

**Principios visuales ✅/△**

- Superficies blancas sobre un canvas gris claro, con bordes finos en lugar de sombras ✅ (no hay ningún efecto `DROP_SHADOW` en el documento).
- Un solo acento cromático (Primary) para navegación activa y acciones principales ✅.
- Color semántico por condición académica: Success, Info, Warning y Danger ✅.
- Iconografía de trazo ligero (Lucide, 1.08–1.42 px de grosor, 11–17 px) ✅.
- △ Densidad alta y deliberate: tablas compactas y controles de 30–34 px son apropiados para una herramienta docente de uso continuo; la accesibilidad se compensa con targets táctiles ampliados en futuras revisiones.

**Principios de experiencia de usuario ✅/△**

- La acción principal vive en la cabecera (`Guardar cambios`) ✅.
- El contexto (materia / cursada / estudiante) se fija arriba y gobierna los datos de abajo ✅.
- La condición académica se comunica con un bloque de estado, un promedio y una explicación en lenguaje natural ✅.
- △ Ninguna acción destructiva aparece en el producto actual; si se introduce, debe pedir confirmación.
- △ Toda operación debe mostrar estado (cargando, éxito o error) antes de considerarse terminada.

**Alcance.** Cubre las cuatro pantallas existentes de la página `Casos por alumno` y las pantallas nuevas que se creen en el mismo documento. La página `Internal Only Canvas` existe pero está vacía ✅. No cubre implementación frontend ni tokens publicados en código (no hay evidencia de eso en el documento).

---

## B. Principios de UX

Aplicar estas reglas al diseñar cualquier pantalla nueva:

| Principio | Regla concreta | Cómo se aplica en una pantalla nueva |
| --- | --- | --- |
| Claridad | El título de la página nombra la tarea y la descripción explica el alcance en una frase. ✅ patrón `Page title` + `Page description`. | Encabezado con título 22 px y descripción 12 px. |
| Consistencia | Repetir sidebar, header, breadcrumb y tarjetas del documento existente. ✅ | Reutilizar la geometría de la sección D, no reinventarla. |
| Simplicidad | Una sola tarea principal por pantalla; las secundarias van como botones outline. ✅ `Guardar cambios` es el único botón Primary del header. | Máximo un botón Primary por vista. |
| Jerarquía de información | Contexto → trabajo → resultado. ✅ `Contexto académico` → `Workspace` con tabla/ficha → `Resultado académico`. | Mantener ese orden de lectura de arriba abajo y de izquierda a derecha. |
| Prevención de errores | Los selectores de contexto limitan los datos válidos; el helper textual aclara la regla. △ | Filtrar evaluaciones por cursada y mostrar la regla de rango junto al input de nota. |
| Feedback de acciones | El resultado se expresa con estado + promedio + explicación. ✅ | Toda confirmación debe actualizar alguna de esas tres piezas. |
| Visibilidad del estado del sistema | La condición se muestra de forma permanente, no solo tras guardar. ✅ | Mostrar `PENDIENTE` mientras falte cualquier evaluación (BR-04, BR-05). |
| Reducción de carga cognitiva | Los datos se agrupan en tarjetas con un título y un separador. ✅ | No mezclar contexto, formulario y resultado en la misma tarjeta. |
| Accesibilidad | Labels visibles, errores cerca del campo, foco visible y estado no dependiente solo del color. △ | Ver sección I. |
| Eficiencia operativa | Edición inline en tablas y acciones globales en el header. ✅ | Preservar atajos visuales: un clic para editar, un clic para guardar. |

---

## C. Arquitectura de información

**Estructura general de las páginas ✅**

```
Frame de pantalla (1440 × 1000)
├── Sidebar (248 × 1000)
└── Main (1192 × 1000)
    ├── Header (1192 × 104)
    │   ├── Header top: Breadcrumb + Header actions
    │   └── Header title row: Title block + acción principal
    └── Content (1192 × 896, padding 24, gap 16)
        ├── Contexto académico (1144 × 131)
        └── Workspace (1144 × 701)
            ├── Left column (720): Tabla de evaluaciones + Ficha del estudiante
            └── Right column (408): Resultado académico + Datos de la cursada
```

**Navegación principal ✅.** Sidebar con marca y siete entradas: Dashboard, Estudiantes, Materias, Cursadas, Evaluaciones (activa), Reportes, Configuración. La entrada activa usa `PrimarySoft`, indicador vertical `Primary` de 3 × 18 px y texto `Primary`.

**Navegación secundaria ✅.** Selectores de contexto en la cabecera (`Period select`) y dentro de `Contexto académico` (Materia, Cursada, Estudiante).

**Breadcrumbs ✅.** `Inicio › Cursadas › Evaluaciones`, 11.5 px, `Muted` para los niveles anteriores y `Primary` para el actual. En una pantalla nueva, el último nivel nombra la vista (por ejemplo `Nueva calificación`).

**Jerarquías de contenido ✅.** Título de página → título de tarjeta (14 px, `Ink`) → encabezados de tabla (11 px, `InkSoft`) → celdas (11.5–12 px) → metadata (11 px, `Muted`).

**Patrones de organización ✅.** Tarjetas con borde `Border` 1 px y radio 10; separadores de 1 px; columna principal más ancha que la secundaria (720 / 408); estados y métricas siempre en la columna derecha.

---

## D. Layout y grids

**Dimensiones de referencia ✅.** Frame de pantalla 1440 × 1000. Sidebar 248 px. Main 1192 px. Header 104 px. Content 896 px.

**Anchos máximos ✅.** El ancho útil de contenido es 1144 px después de aplicar 24 px de padding a cada lado del Main. No hay un `max-width` declarado como variable: △ se recomienda mantener 1144 px como ancho máximo de contenido.

**Sidebar ✅.** 248 px, fondo `Surface`, borde derecho `Border` 1 px, layout vertical, gap 6, padding horizontal 16. Brand 216 × 52; items de navegación 216 × 38 con icono de 17 px y gap 10. △ Normalizar gap a 8 px y padding lateral a 12 px para salir de la grilla rota actual.

**Header ✅.** 1192 × 104, fondo `Surface`, borde inferior `Border` 1 px, padding 14 / 32 / 12 / 32. Fila superior de 32 px (breadcrumb + acciones), fila de título de 46 px.

**Contenedores ✅.** Cards: radio 10, padding 16, fondo `Surface`, stroke `Border` 1 px. El bloque de estado (`Status hero`) ocupa 408 × 150 y usa fondo semántico sólido sin borde.

**Grillas y columnas ✅.** `Workspace` usa dos columnas de 720 y 408 px con gap 16. Las filas de tabla usan columnas fijas: Evaluación 196, Tipo 78, Fecha 104, Peso 60, Calificación 100, Estado 90, Acción 40 (total 668 px + padding 10 a cada lado).

**Márgenes y espaciados ✅/△.** El analizador declara grilla de 8 px, pero el documento mezcla gaps de 1, 3, 4, 6, 7, 9, 10, 11, 12, 16 y paddings de 6, 7, 9, 10, 11, 13, 14, 16, 18, 24, 32. △ Escala propuesta: 4 / 8 / 12 / 16 / 24 / 32.Usar 16 entre tarjetas, 8 entre elementos relacionados y 24 de padding de contenido.

**Comportamiento responsive.** No hay frames responsive en el documento ✅. △ Propuesta:

| Breakpoint | Regla |
| --- | --- |
| ≥ 1280 px | Layout actual de dos columnas 720 / 408. |
| 769–1279 px (tablet) | Sidebar colapsa a rail de iconos de 72 px; `Workspace` pasa a una columna; el formulario va antes que el resultado; el contexto se distribuye en dos filas. |
| ≤ 768 px (mobile) | Sidebar se sustituye por barra superior; header compacto; contexto, formulario, resultado y tabla se apilan; la acción principal queda fija al pie. Las tablas se convierten en tarjetas por evaluación. |

---

## E. Design tokens

**Colores ✅.** Colección `Theme`, modalidad `Mode 1`, 17 variables COLOR. No hay variables numéricas, de tipografía ni de sombra ✅.

| Token | Hex | Uso observado |
| --- | --- | --- |
| `Canvas` | `#F6F7F9` | Fondo del frame de pantalla. |
| `Surface` | `#FFFFFF` | Fondo de sidebar, header y tarjetas. |
| `Border` | `#E5E7EB` | Bordes y separadores de 1 px. |
| `Ink` | `#111827` | Títulos y valores principales. |
| `InkSoft` | `#475569` | Texto secundario y encabezados de tabla. |
| `Muted` | `#64748B` | Metadata, descripciones y breadcrumbs. |
| `Primary` | `#4F46E5` | Navegación activa, botón principal, foco de estado. |
| `PrimarySoft` | `#EEF2FF` | Fondo de nav activa, badges `Inscripto` y avatares. |
| `Success` | `#047857` | Condición PROMOCIONA, badge `Calificado`. |
| `SuccessSoft` | `#ECFDF5` | Fondo del bloque de estado exitoso y badge. |
| `Warning` | `#B45309` | Condición RECUPERA. |
| `WarningSoft` | `#FFFBEB` | Fondo del estado WARNING. |
| `Danger` | `#B91C1C` | Condición NO APRUEBA. |
| `DangerSoft` | `#FEF2F2` | Fondo del estado de error. |
| `Info` | `#1D4ED8` | Condición APRUEBA. |
| `InfoSoft` | `#EFF6FF` | Fondo de callouts informativos. |
| `NeutralSoft` | `#F1F5F9` | Header de tabla, stats y barras de progreso. |

No existe un token `Secondary` ✅. △ Propuesta: usar `InkSoft` como secundario semántico y no crear un color nuevo. `Destructive` se mapea a `Danger`; `Background` a `Canvas`; `Foreground` a `Ink`.

**Tipografía ✅.** Familia única: Inter. 364 nodos de texto, 17 estilos observables.

| Uso | Tamaño / peso | Color |
| --- | --- | --- |
| Métrica principal | 32 / 700 | `Ink` |
| Condición académica | 27 / 700 | Color semántico |
| Título de página | 22 / 400 | `Ink` |
| Título de tarjeta | 14 / 400 | `Ink` |
| Nombre de estudiante | 13 / 400 | `Ink` |
| Labels y nav | 12.5 / 500 | `InkSoft` / `Primary` |
| Cuerpo y valores de tabla | 11.5–12 / 400–500 | `InkSoft` / `Ink` |
| Metadata / breadcrumb | 11 / 400 | `Muted` |
| Texto de badge | 11 / 500–700 | Color semántico |

Altura de línea: `auto` en todos los estilos salvo un caso aislado con 18 px ✅. △ Propuesta: 1.4 para cuerpo y 1.2 para títulos. △ Normalizar el título de página a 22 / 700 (hoy es 22 / 400 mientras el resto de la jerarquía usa 700 para números grandes).

**Espaciado ✅/△.** Valores reales en uso: gaps 1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 16; paddings 6, 7, 9, 10, 11, 13, 14, 16, 18, 24, 32. △ Normalizar a 4 / 8 / 12 / 16 / 24 / 32 y corregir los valores off-grid solo en pantallas nuevas.

**Otros tokens ✅.**

| Token | Valor |
| --- | --- |
| Radius de tarjeta | 10 px |
| Radius de botón / select | 7 px |
| Radius de input | 6 px |
| Radius de badge | pill (11 px sobre 21–22 px de alto) |
| Radius de header de tabla | 6 px |
| Altura de botón / select | 32 px |
| Altura de input de nota | 34 px |
| Altura de nav item | 38 px |
| Altura de fila de tabla | 72 px |
| Altura de badge | 21–22 px |
| Ancho de contenido | 1144 px |
| Sombras | Ninguna |
| Breakpoints | No declarados (ver propuesta en D) |

---

## F. Componentes

No existen COMPONENT ni COMPONENT_SET en el documento, y no hay librerías conectadas ✅. Los "componentes" siguientes son **patrones visuales repetidos**, no componentes reutilizables del archivo. Al crear la pantalla nueva se reutilizan los patrones y se documenta la deuda en L.

| Componente | Estado real | Uso recomendado | Variantes / tamaños ✅ | Estados ✅/△ | Cuándo evitarlo |
| --- | --- | --- | --- | --- | --- |
| Button | Patrón, no componente | Acción principal o secundaria | Primary 141 × 32 (`Guardar cambios`), outline 104 × 30 (`Editar notas`), icon-only 26 × 26 | Default ✅; hover/focus/disabled/loading △ | No usar dos Primary en la misma vista. |
| Input | Patrón | Valores editables cortos | `Input nota` 58 × 34, radio 6, stroke `Border` | Default ✅; focus/error/disabled △ | No usar placeholder como único label. |
| Select | Patrón | Contexto y elección de entidad | 68 px de alto, radio 7, label + valor | Default ✅; open/focus/disabled △ | No listar entidades fuera del contexto seleccionado. |
| Checkbox / Radio / Switch | No presentes ✅ | — | — | △ Definir si aparecen en una futura pantalla | No inventarlos en la pantalla actual. |
| Card | Patrón | Agrupar información relacionada | Radio 10, padding 16, stroke 1 px | Default ✅; hover/selected △ | No anidar tarjetas dentro de tarjetas. |
| Table | Patrón | Evaluaciones y datos tabulares | Header 30, filas 72, 7 columnas | Default ✅; empty/loading/error △ | No usar para formularios largos. |
| Badge | Patrón | Tipo, estado y condición | Altura 21–22, pill, texto 11 | Success, Primary, Neutral, Warning, Danger ✅ | No usar badges para acciones. |
| Dialog / Dropdown / Tabs / Tooltip / Pagination / Alert | No presentes ✅ | — | — | △ | No introducirlos sin una necesidad de la HU. |
| Avatar | Patrón | Identidad de estudiante y docente | 30 × 30 y 42 × 42, fondo `PrimarySoft`, iniciales | Default ✅ | No usar foto sin fallback de iniciales. |
| Sidebar | Patrón | Navegación principal | 248 px, 7 items | Default / active ✅; collapsed △ | No duplicar navegación dentro del Main. |
| Breadcrumb | Patrón | Ubicación del usuario | 11.5 px, separador 12 px | Default / current ✅ | No mostrar más de tres niveles. |
| Empty state | No presente ✅ | — | — | △ Usar ilustración mínima + mensaje + acción | No dejar una tabla vacía sin explicación. |

---

## G. Patrones de interacción

**Formularios ✅/△.** El contexto se resuelve con tres selects (`Materia`, `Cursada`, `Estudiante`) dentro de una tarjeta dedicada; cada select muestra label y valor. △ En pantallas nuevas: label visible sobre el control, helper debajo, error adyacente al campo y resumen de errores arriba del formulario cuando haya más de uno.

**Tablas ✅.** Encabezado con `NeutralSoft`, celdas alineadas por columnas fijas, separador de 1 px entre filas, celda de calificación con input inline y celda de acción con icono de lápiz. △ La edición inline debe confirmarse con el botón global `Guardar cambios` (ya existe en el header).

**Filtros y búsquedas.** No existen en las pantallas actuales ✅. △ Si se agregan, deben ir en el header de la tabla y nunca reemplazar al selector de cursada.

**Selección de entidades ✅.** El orden es Materia → Cursada → Estudiante. △ Las evaluaciones ofrecidas deben filtrarse por la cursada seleccionada (BR-08).

**Acciones principales y secundarias ✅.** Primary relleno (`Primary` + texto `Surface`) para guardar; outline para editar; icon-only para acciones de fila.

**Confirmación de acciones destructivas.** No hay acciones destructivas en el producto ✅. △ Toda acción que elimine o sobrescriba datos existentes debe usar un diálogo con título, consecuencia y opción de cancelar.

**Edición de datos ✅/CA-08.** La modificación actualiza el registro existente; la interfaz debe mostrar el valor previo y no crear duplicados.

**Notificaciones y feedback ✅/△.** Hoy el feedback es el bloque `Resultado académico`. △ Para operaciones registradas se añade un callout de éxito con `SuccessSoft` + icono + texto; para fallos, callout `DangerSoft` con el motivo.

**Modales y paneles laterales.** No existen ✅. △ Usar `Dialog` solo para confirmaciones y `Sheet` para formularios largos en móvil, con título accesible always.

---

## H. Estados de interfaz

| Estado | Criterio visual / funcional |
| --- | --- |
| Default ✅ | Fondo `Surface`, borde `Border`, texto `Ink`/`InkSoft`. |
| Hover △ | Fondo `NeutralSoft` en botones outline e iconos de fila; sin cambio de color de texto. |
| Focus △ | Anillo visible de 2 px en `Primary` con 2 px de separación; nunca eliminar el outline. |
| Active ✅ | Nav activa con `PrimarySoft`, indicador `Primary` 3 × 18, texto `Primary`. |
| Disabled △ | Opacidad 0.5, sin puntero, y motivo accesible cuando el bloqueo no sea evidente. |
| Loading △ | Botón principal con spinner y texto `Guardando…`; campos desactivados; no duplicar envíos. |
| Empty △ | Callout con icono, mensaje concreto y una acción siguiente; nunca una tabla muda. |
| Success ✅/△ | `SuccessSoft` + `Success` + icono de verificación; condición y promedio recalculados. |
| Warning ✅ | `WarningSoft` + `Warning`; condición `RECUPERA` o `PENDIENTE` con explicación. |
| Error △ | `DangerSoft` + `Danger` + icono + mensaje que indica la regla incumplida y cómo corregirla; el dato previo permanece intacto. |

Regla de oro △: el color nunca es el único portador del estado; siempre acompañarlo de icono y texto.

---

## I. Accesibilidad

**Verificado ✅.** El comando `lint` de OpenPencil reporta tres targets por debajo de 44 × 44 px: `Logo mark` (34), `Teacher avatar` (30) y `Student avatar` (42), además de posiciones subpixel y gaps fuera de grilla. Estos son problemas reales del archivo actual, no del nuevo diseño.

**Buenas prácticas obligatorias para pantallas nuevas (WCAG 2.2 AA) △**

- Contraste mínimo 4.5:1 para texto normal y 3:1 para texto grande; verificar cada par semántico contra su fondo antes de aprobarlo.
- Navegación por teclado en orden lógico: contexto → formulario → acciones → resultado.
- Foco visible en todo control interactivo; el estado focus debe dibujarse aunque el diseño muestre el estado default.
- Labels visibles y asociados al control; el placeholder no sustituye al label.
- Errores junto al campo, con texto que nombre el valor esperado (por ejemplo `La calificación debe ser mayor o igual a 1`), nunca solo un borde rojo.
- Uso semántico: `role="navigation"` para sidebar y breadcrumb, `role="banner"` para header, `role="button"` para acciones, `role="heading"` para títulos y `role="alert"` para mensajes de error.
- Lectores de pantalla: los badges deben exponer texto, no solo color; el bloque de condición debe anunciar `PENDIENTE` aunque el promedio esté oculto.
- Sin dependencia exclusiva del color: icono + texto para Success, Warning, Danger e Info.
- Targets táctiles de al menos 44 × 44 px en controles nuevos, aunque las pantallas antiguas no los cumplan.

---

## J. Responsive design

Actualmente no hay evidencia responsive en el documento ✅. Reglas propuestas △:

| Vista | Layout | Navegación | Tablas y formularios |
| --- | --- | --- | --- |
| Desktop (≥ 1280) | Dos columnas 720 / 408, contexto en una fila. | Sidebar completa de 248 px. | Tabla completa; formulario en tarjeta izquierda. |
| Tablet (769–1279) | Una columna; contexto en dos filas; resultado antes del detalle. | Rail de iconos de 72 px. | Tabla con columnas secundarias ocultas (Peso, Acción); formulario a ancho completo. |
| Mobile (≤ 768) | Apilado: contexto → formulario → resultado → evaluaciones. | Barra superior con menú; acción principal fija al pie. | Cada evaluación se convierte en tarjeta con nota y estado; inputs de 44 px de alto. |

Prioridad al reorganizar: completar la tarea principal (registrar la nota) antes que consultar el detalle secundario.

---

## K. Buenas prácticas para futuras pantallas

1. Reutilizar los patrones de sidebar, header, breadcrumb y tarjetas antes de crear otros nuevos; si se crea un componente real, extraerlo de un patrón existente.
2. Usar solo los 17 colores de la colección `Theme`; cualquier color nuevo se propone y se documenta antes de aplicarse.
3. Mantener la jerarquía: 32 métrica, 27 condición, 22 título, 14 tarjeta, 12.5 labels, 11.5 cuerpo, 11 metadata.
4. Mantener radios 10 / 7 / 6 y bordes de 1 px; no añadir sombras sin justificación.
5. Usar la escala de espaciado propuesta (4/8/12/16/24/32) en todo lo nuevo.
6. Repetir el breadcrumb `Inicio › Cursadas › Evaluaciones › <vista actual>`.
7. No superar un botón Primary por pantalla; el contexto va siempre arriba.
8. Diseñar los estados inicial, con datos, vacío, carga, validación, error y éxito antes de dar por terminada la pantalla.
9. Mostrar `PENDIENTE` y ocultar el promedio mientras falte alguna evaluación (BR-04, BR-05, CA-11, CA-12).
10. Bloquear la clasificación si hay datos inválidos (BR-13 / CA-13) y conservar el valor previo tras un rechazo.
11. Verificar con `lint` y una exportación visual antes de entregar; corregir overflow, solapes y targets pequeños en lo nuevo.
12. No modificar pantallas existentes para normalizarlas: la deuda se documenta en L.

---

## L. Deuda y oportunidades de mejora

**Patrones existentes ✅**

- Sidebar/header/breadcrumb consistentes en los cuatro casos.
- Tarjetas con mismo radio, padding y stroke.
- Bloque de condición con cuatro variantes cromáticas coherentes.
- Iconografía Lucide de trazo uniforme.
- Flujo contexto → tabla → resultado repetido sin excepciones.

**Patrones recomendados △**

- Extraer `Sidebar`, `Header`, `Card`, `Badge`, `Button`, `Input`, `Select` y `Table` como componentes reales con variantes.
- Crear variables FLOAT para radius, alturas de control y espaciado.
- Definir estados de focus, hover y disabled como variantes documentadas.

**Propuestas de mejora △**

- Subir los targets de 30/34/42 px a 44 px en brand, avatar y selector de nota.
- Corregir los gaps off-grid (1, 3, 6, 7, 9, 10, 11) y los subpixel reportados por `lint`.
- Eliminar los dos `chevron-right` con nombre duplicado en el breadcrumb.
- Quitar los `grow` que conviven con tamaños fijos (`Sidebar spacer`, `Context spacer`, `Explanation text`).
- Normalizar el título de página a 700 y evitar condición en mayúsculas a 27 px.
- Añadir estados vacío, carga y error a la tabla de evaluaciones.

**Decisiones pendientes**

- ¿Se publicará este sistema como librería de componentes en el frontend o solo como documento de diseño?
- ¿Se definirá un tema oscuro? Hoy solo existe `Mode 1` ✅.
- ¿La edición inline se mantiene como patrón principal o se migra a un formulario dedicado? La nueva pantalla de `Registrar calificación` convive con ella sin reemplazarla.
