# F4-C05-F04-D — Cierre y HOTFIX-001

Veredicto: GO_F4_C05_F04_D_PENDING_MANUAL_VALIDATION. La regresión automática y las comprobaciones funcionales ejecutadas pasan; las validaciones manuales indicadas siguen pendientes. No se declara conformidad WCAG completa.

## Corrección y ámbito

A 320 × 800, la inspección de estilos y geometría mostró que `.ed-workspace-header-actions` terminaba en x=327,55 px: botón de tema con texto de 99,1 px, avatar reducido, título, botón lateral, huecos y rellenos excedían el espacio disponible. Se habilitó el salto de línea de la cabecera hasta 400 px y se preservó el avatar de 40 px. El cambio está limitado a la cabecera del Workspace y no oculta overflow ni elimina controles. Tras la corrección: scrollWidth 305 px para un viewport de 320 px; los botones medían al menos 44 × 44 px y el avatar 40 × 40 px. El espacio de 15 px corresponde a la barra de desplazamiento. Los seis tamaños ejercitaron la cabecera compartida y el sidebar; no se ha verificado visualmente cada otra página del Workspace.

Se normalizó exclusivamente `calendar.css` a LF, conforme a su atributo Git `eol=lf`; la mezcla CRLF/LF originaba la advertencia. `git diff --check` posterior no produjo advertencias.

## Matriz de navegador

Origen aislado `http://127.0.0.1:5501`. En cada fila se comprobó visibilidad geométrica del botón lateral, botón de tema, avatar y botón de mes siguiente; se cambió de mes y retornó a referencia; se abrió y cerró o contrajo y expandió el sidebar y se conservó la selección. Los errores son los registrados en consola hasta cada prueba. Ancho disponible es `innerWidth`; documento es `documentElement.scrollWidth`.

| Resolución | Tema | Disponible | Documento | Overflow horizontal | Controles | Calendario | Sidebar | Errores consola |
|---|---|---:|---:|---|---|---|---|---:|
| 1920 × 1080 | Claro | 1920 | 1905 | No | Visibles | PASS | PASS | 0 |
| 1920 × 1080 | Oscuro | 1920 | 1905 | No | Visibles | PASS | PASS | 0 |
| 1366 × 768 | Claro | 1366 | 1351 | No | Visibles | PASS | PASS | 0 |
| 1366 × 768 | Oscuro | 1366 | 1351 | No | Visibles | PASS | PASS | 0 |
| 1024 × 768 | Claro | 1024 | 1009 | No | Visibles | PASS | PASS | 0 |
| 1024 × 768 | Oscuro | 1024 | 1009 | No | Visibles | PASS | PASS | 0 |
| 768 × 1024 | Claro | 768 | 753 | No | Visibles | PASS | PASS | 0 |
| 768 × 1024 | Oscuro | 768 | 753 | No | Visibles | PASS | PASS | 0 |
| 390 × 844 | Claro | 390 | 375 | No | Visibles | PASS | PASS | 0 |
| 390 × 844 | Oscuro | 390 | 375 | No | Visibles | PASS | PASS | 0 |
| 320 × 800 | Claro | 320 | 305 | No | Visibles | PASS | PASS | 0 |
| 320 × 800 | Oscuro | 320 | 305 | No | Visibles | PASS | PASS | 0 |

## Cobertura de escenarios D03–D06

| Escenario obligatorio | Evidencia |
|---|---|
| Navegación mensual y anual, conservación y ajuste de día | `workspace-calendar-interactive.test.js`: Navigation crosses years; navegador de diciembre a enero |
| Febrero normal y bisiesto; límites 1900–2100 | `workspace-calendar-interactive.test.js`: Navigation, Limits; `workspace-calendar.test.js` |
| Selección, fecha de referencia y fechas inválidas | pruebas Limits y Keyboard del controlador; navegador: selección, retorno y detalle |
| Estado inmutable | pruebas Limits y Calendar generation does not mutate data |
| Ciclo de vida y eventos duplicados | `workspace-calendar-controller.test.js`: Controller remount; listeners y destrucción |
| Flechas, Home/End y Page Up/Down | prueba Keyboard del controlador; navegador: derecha, izquierda, Home, End, PageDown y PageUp; arriba/abajo en prueba de controlador |
| Enter, Espacio, foco, Tab y Shift+Tab | navegador: selección y retorno de foco; Tab sale del último control y Shift+Tab regresa; no constituye prueba exhaustiva de ausencia de trampas |
| Nocturno y duración nominal | prueba Details; navegador: 22:00–06:00, día siguiente, 8 h |
| Descanso, vacaciones, sin asignar, datos incompletos | prueba Details y pruebas del modelo; descanso y sin asignar también en demostración |
| Múltiples asignaciones y solapes | prueba Details: cinco registros conservados, dos duraciones separadas sin suma; no se inyectaron datos múltiples en navegador |
| Leyenda, nombre accesible y selección | árbol accesible del navegador; pruebas de componente; seis entradas visibles |
| Conservación al cambiar tema y sidebar | navegador: selección mantenida al cambiar tema y al operar sidebar, matriz 12 combinaciones |
| Contratos anteriores | regresión npm completa; `workspace-calendar.test.js`, componente, Dashboard, sidebar y shell |
| Atlantic/Canary | prueba Calendar uses Canary timezone; fechas civiles tratadas sin hora |
| Movimiento reducido | reglas CSS inspeccionadas; comportamiento emulado NOT_RUN |
| Contraste | cálculo de colores computados de estados mañana, tarde, noche, descanso, sin asignar, vacaciones (leyenda) y control siguiente: mínimo 6,36:1 en claro y 9,28:1 en oscuro. No cubre todos los elementos, estados de foco o combinaciones |
| Reflow 320 CSS | matriz: 320 × 800 sin overflow para ambos temas; zoom real al 200 % NOT_RUN |
| Lector de pantalla | NOT_RUN: no se dispone de herramienta de lectura de pantalla verificada como utilizable; árbol accesible no sustituye esta prueba |

## Resultados finales

- Calendario: 96/96 PASS; 2 pruebas añadidas durante el hotfix para teclado y datos de referencia inválidos.
- Sidebar, shell y foundation: 213/213 PASS.
- `npm test`: 763/763 PASS, sin omitidas ni fallidas.
- `node --check` sobre los cinco JavaScript del calendario y pruebas afectados: PASS.
- `git diff --check`: PASS; finales de línea de ambos CSS autorizados LF/LF.
- Zoom 200 %: NOT_RUN; el intento con atajos del navegador integrado no cambió el factor de zoom medible. La prueba a 320 CSS no equivale por sí sola a una validación de zoom.
- `prefers-reduced-motion`: NOT_RUN en navegador; no se dispone de emulación verificada. Prueba integral de teclado, foco en todos los límites, inspección visual detallada y lector de pantalla: pendientes.

## Contratos y riesgos

Datos ficticios; no hay backend ni aplicación móvil. Próximo turno conserva la selección del primer turno válido posterior a la fecha de referencia explícita, sin hora real. Las duraciones son nominales, no horas efectivas ni tiempo transcurrido corregido por cambio horario. SEC-F4-001 sigue siendo riesgo residual aceptado, pendiente de remediación. No iniciar F04-E sin autorización.

## Decisión arquitectónica posterior — F04-EFG

Se establece el cierre técnico condicionado del calendario. Las siguientes comprobaciones siguen pendientes y son requisitos obligatorios de F04-I; ninguna se declara PASS:

- ACC-CAL-001: zoom real al 200 % — PENDIENTE.
- ACC-CAL-002: prefers-reduced-motion — PENDIENTE.
- ACC-CAL-003: lector de pantalla — PENDIENTE.
- ACC-CAL-004: navegación integral mediante teclado — PENDIENTE.
- ACC-CAL-005: gestión manual del foco — PENDIENTE.
- ACC-CAL-006: revisión visual integral — PENDIENTE.

Esta decisión no modifica los resultados históricos de validación descritos anteriormente.

## Seguimiento F04-I

ACC-CAL-001 (zoom real 200 %), ACC-CAL-002 (preferencia de movimiento reducido) y ACC-CAL-003 (lector de pantalla) continúan NOT_RUN por falta de control o herramienta verificable en esta sesión. ACC-CAL-004 (teclado integral), ACC-CAL-005 (foco manual integral) y ACC-CAL-006 (revisión visual integral) continúan NOT_RUN: se realizaron comprobaciones parciales, insuficientes para cerrarlos. Los resultados históricos anteriores permanecen vigentes. Véase F4_C05_F04_HI_CLOSURE.md para procedimiento reproducible.

## Seguimiento F04-I-FINAL

Zoom real al 200 % y movimiento reducido se observaron parcialmente; teclado, foco y presentación recibieron comprobaciones parciales. ACC-CAL-001 a ACC-CAL-006 continúan NOT_RUN en su alcance integral, incluido lector de pantalla. Procedimiento agrupado y evidencias en `F4_C05_F04_HI_CLOSURE.md`; resultados anteriores preservados.
