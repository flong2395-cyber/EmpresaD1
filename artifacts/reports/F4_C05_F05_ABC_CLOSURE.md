# F4-C05-F05-ABC — Incidencias del empleado

Veredicto: GO_F4_C05_F05_ABC_PENDING_MANUAL_VALIDATION.

## Alcance

Modelo, etiquetas y reglas de transición centralizadas; proveedor demo asíncrono y sustituible; snapshot único para indicadores y listado; shell, sidebar, breadcrumb y temas compartidos. Tabla semántica con búsqueda insensible a acentos y mayúsculas, cinco filtros combinables, orden determinista, paginación local de 20, restablecimiento y mensajes de carga, vacío, error y parcial. La creación se identifica como no disponible; no hay mutaciones de estado ni persistencia. El contrato de datos y decisiones de transición están en `docs/architecture/INCIDENTS_DATA_CONTRACT.md`.

Se habilitó únicamente la ruta de incidencias en el catálogo compartido. Las pruebas existentes de disponibilidad se actualizaron para comprobar la nueva ruta y mantener las demás rutas planificadas como no disponibles. El Dashboard no fue modificado.

## Evidencias

- Pruebas específicas de incidencias: 8/8 PASS; suite afectada inicial incidencias/shell/foundation: 67/67 PASS antes de añadir la octava prueba.
- Única regresión completa final: 782/782 PASS, sin omitidas ni fallidas.
- `node --check` de los nueve JS afectados: PASS; `git diff --check`: PASS.
- Navegador: búsqueda `REVISION` encontró «Revisión», filtro combinado sin resultados y restablecimiento a 26, segunda página con seis registros, y Enter en Siguiente desplazó el foco a Anterior: PASS. Sin errores de consola en origen limpio.
- Matriz geométrica de escritorio 1920 × 1080, tablet 768 × 1024 y móvil 320 × 800, en claro y oscuro: 6/6 PASS sin desbordamiento de documento. Tabla con desplazamiento horizontal propio y región enfocable a 768 y 320 px. Revisión visual: PARTIAL, captura móvil oscura; no se inspeccionaron visualmente todos los estados/tamaños.
- Accesibilidad: PARTIAL. Se observaron nombres de controles, tabla y foco de paginación; NOT_RUN lector de pantalla, contraste medido exhaustivo, teclado integral, zoom y validación visual de error/reintento. No se declara conformidad WCAG completa.
- Origen local `127.0.0.1:5501` mantuvo en el navegador una versión anterior de la ruta compartida tras recargar; la prueba en `127.0.0.1:5502` con servidor aislado cargó la ruta nueva. El servidor temporal se detuvo. Para pruebas posteriores, recargar sin caché o usar un origen local limpio.

## Limitaciones

Los registros y responsables son ficticios. El proveedor demo puede simular vacío, error y colección no disponible; estos escenarios se validaron mediante pruebas del modelo/controlador, no visualmente en navegador. Sin backend, autenticación efectiva, persistencia, descarga de adjuntos, detalle ni acciones administrativas. No se inició F05-D. SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación.

## Seguimiento F05-I (13-12-2026)

Se conservaron los resultados históricos anteriores. La validación posterior y sus resultados parciales se registran en `F4_C05_F05_INCIDENTS_CLOSURE.md`; no se convierten pruebas históricas no ejecutadas en PASS.
