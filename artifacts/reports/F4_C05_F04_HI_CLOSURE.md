# F4-C05-F04-HI — Integración y validación

Veredicto: GO_F4_C05_F04_DASHBOARD_PENDING_MANUAL_VALIDATION. H implementado; I ejecutado parcialmente, con validaciones manuales obligatorias pendientes. No se declara conformidad WCAG completa.

## H — Arquitectura y decisiones

El proveedor demo asíncrono entrega una instantánea por instancia al controlador de carga. El contrato, estado, dominio y presentación están separados; no hay red ni backend ficticio. Se normalizan origen, zona, fecha y colecciones: una colección vacía es `[]`, y una ausente o inválida es `null`. Los contadores con información desconocida muestran «—». La planificación no disponible no se presenta como jornada sin asignar. El proveedor admite escenarios deterministas disponible, vacío, parcial, error y desconexión simulada; esta última se identifica como simulación. La desconexión real requiere evidencia explícita. Los campos, responsabilidades y posibles futuras operaciones están descritos en `docs/architecture/DASHBOARD_DATA_CONTRACT.md`.

El controlador asigna generaciones a las solicitudes, ignora respuestas anteriores, permite reintentar y anula resultados pendientes al destruirse. Se copian datos de entrada y salida. Al recargar se conserva la selección del calendario y se restaura el foco de sus controles cuando es posible; las lecturas locales se mantienen por identificador y origen. Una acción local de notificación actualiza solo lista y contador. El tema y el sidebar no se reconstruyen. Las lecturas son temporales y no acreditan actualización remota; identificadores de notificación deben ser estables y únicos por origen.

## Pruebas y evidencias

- Dashboard: 119/119 PASS; calendario: 96/96 PASS; Workspace/sidebar: 213/213 PASS.
- Regresión completa: 774/774 PASS (768 anteriores y seis nuevas); sin fallos ni omitidas.
- `node --check` de ocho archivos JS afectados: PASS; `git diff --check`: PASS.
- Pruebas del proveedor cubren disponible, vacío, parcial, error, desconexión simulada y real explícita, validación, reintento, copias, concurrencia, respuesta obsoleta y destrucción. La interfaz de listas con colecciones no disponibles se ejercita con DOM simulado. Los escenarios no predeterminados no se comprobaron visualmente en navegador: NOT_RUN.
- Navegador en `http://127.0.0.1:5501`: inicialización demo, contador 03→02→00, calendario con fecha conservada, comunicado abierto con Enter, acceso rápido y sidebar; consola sin errores. Se utilizó el servidor existente del workspace, sin alterar su proceso.
- Teclado parcial: flechas izquierda/derecha, Home, End, PageDown, PageUp, Enter, Espacio, Tab y Shift+Tab. Se observó selección, foco y apertura de comunicado. No es una prueba integral de teclado ni de lector de pantalla.
- Contraste calculado a partir de colores computados para estado de carga, botón y texto de elementos: 13,98:1 claro y 16,19:1 oscuro. No cubre todos los estados, contornos, foco y componentes.

## Matriz responsive

En cada combinación se midieron `innerWidth`/`documentElement.scrollWidth`, visibilidad geométrica de controles seleccionados, foco del acceso a documentación, sidebar y conservación de la fecha; no se detectó desbordamiento ni errores de consola. No se realizó una revisión visual integral de legibilidad en cada pantalla.

| Resolución | Claro: disponible/documento | Oscuro: disponible/documento |
|---|---:|---:|
| 1920 × 1080 | 1920 / 1905 | 1920 / 1905 |
| 1366 × 768 | 1366 / 1351 | 1366 / 1351 |
| 1024 × 768 | 1024 / 1009 | 1024 / 1009 |
| 768 × 1024 | 768 / 753 | 768 / 753 |
| 390 × 844 | 390 / 375 | 390 / 375 |
| 320 × 800 | 320 / 305 | 320 / 305 |

## Validaciones obligatorias pendientes y procedimiento

- ACC-CAL-001 — NOT_RUN: abrir el Dashboard en navegador con zoom real al 200 %, comprobar escala indicada por el navegador, reflow, textos, controles y retorno al 100 %.
- ACC-CAL-002 — NOT_RUN: activar «reducir movimiento» del sistema, recargar, verificar con DevTools `matchMedia('(prefers-reduced-motion: reduce)').matches` y comprobar transiciones de sidebar y calendario.
- ACC-CAL-003 — NOT_RUN: con NVDA o lector de pantalla disponible, recorrer calendario y Dashboard; comprobar nombres, selección, anuncios de mes, carga, error y contador.
- ACC-CAL-004 — NOT_RUN integral: recorrer toda la página con Tab/Shift+Tab; en calendario usar las cuatro flechas, Home/End, Page Up/Down, Enter/Espacio; abrir/cerrar comunicados y sidebar y verificar salida sin trampas.
- ACC-CAL-005 — NOT_RUN integral: observar foco visible al seleccionar, navegar entre meses, reintentar una carga, abrir/cerrar sidebar y activar accesos rápidos; verificar restauración en límites y cambios de vista.
- ACC-CAL-006 — NOT_RUN integral: revisar visualmente en los 12 tamaños y ambos temas, incluidos textos largos, prioridad, controles táctiles, paneles de error y estados parciales.
- EFG/H: NOT_RUN lector de pantalla, todos los estados de contraste y revisión visual detallada; comprobar con las mismas herramientas y recorrer notificaciones, comunicados, documentos, incidencias, accesos y reintento.

## Riesgos

No se han implementado API, backend, autenticación efectiva ni integración móvil. Los datos demo son ficticios y el banner se mantiene. Futuros contratos de API y escrituras requieren aprobación. SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación. No iniciar F04-F05 ni otros módulos sin contrato técnico.

## F04-I-FINAL — seguimiento reanudado

Veredicto: GO_F4_C05_F04_DASHBOARD_REQUIRES_USER_VALIDATION. Se preservan los resultados históricos anteriores.

- Correcciones: se limitaron las reglas de cuadrícula de accesos rápidos al `ul`, evitando su aplicación al panel y a su icono; se reforzaron los bordes de botones de calendario, acciones y sidebar. No se modificó lógica.
- Contraste calculado sobre estilos computados: bordes de los tres controles 4,55:1 en claro y 6,92:1 en oscuro; texto secundario 7,24:1 y 11,95:1; texto de contenidos 13,98:1 y 16,19:1; borde de fecha seleccionada observada 4,73:1 y 5,54:1. Son muestras, no una evaluación completa de todos los estados de error, foco y prioridades.
- ACC-CAL-001: NOT_RUN integral. Se aplicó zoom real al 200 % en Edge, confirmado visualmente en el indicador de zoom; se inspeccionaron cabecera y calendario y después se restauró al 100 %. No se revisó exhaustivamente todo el contenido y todos los controles al 200 %.
- ACC-CAL-002: NOT_RUN integral. DevTools confirmó la selección `prefers-reduced-motion: reduce` y se abrió el sidebar; se restauró «Sin emulación». No se midieron las duraciones efectivas de todas las transiciones ni animaciones.
- ACC-CAL-003: NOT_RUN. Narrador de Windows está instalado, pero el entorno indicó que la captura de audio requiere un modelo con entrada de audio; no se verificó la salida hablada. El árbol de accesibilidad no se considera prueba de lector de pantalla.
- ACC-CAL-004: NOT_RUN integral. Pasaron comprobaciones parciales con flechas, Home/End, Page Up/Down, Enter, Espacio, Tab y Shift+Tab; Escape cerró el sidebar móvil. No se recorrieron exhaustivamente todos los flujos de error/reintento.
- ACC-CAL-005: NOT_RUN integral. Se verificó foco visible tras marcar notificación y acceder a documentación; Escape devolvió foco al botón del sidebar y calendario recuperó foco durante navegación. El foco de reintento y otros estados siguen pendientes.
- ACC-CAL-006: NOT_RUN integral. Se inspeccionaron capturas completas del estado demo en claro y oscuro; una captura posterior confirmó la corrección del panel en oscuro. No se revisaron visualmente todos los estados y condiciones.
- Tras las correcciones CSS se repitieron 12 combinaciones de tamaño/tema: ancho documento sin desbordamiento, controles medidos visibles y distribución del panel/lista `flex`/`grid`; esta repetición es geométrica, no una auditoría visual integral.
- Pruebas afectadas 428/428 PASS; única regresión final `npm test` 774/774 PASS; `git diff --check` PASS. HEAD `b165679` en `feature/f4-c05-frontend-foundation`.

### Sesión manual única pendiente

En el origen `http://127.0.0.1:5501/workspace/index.html`, con una persona y Narrador o NVDA: (1) activar zoom real al 200 %, recorrer todo el Dashboard en ambos temas y verificar texto, controles y contenido; restaurar zoom; (2) activar movimiento reducido en DevTools y comprobar visualmente sidebar y calendario; restaurar la preferencia; (3) recorrer por teclado hacia delante y atrás, incluyendo flechas, Home/End, Page Up/Down, Enter, Espacio, Escape, comunicados, notificaciones, accesos, sidebar y reintento en un escenario de error de demostración; verificar foco visible y restaurado, anuncios y ausencia de trampas; (4) escuchar nombres, selección y regiones dinámicas con el lector; (5) inspeccionar visualmente y medir contraste de errores, prioridades, foco y selección en ambos temas. Registrar cada resultado individual antes del cierre definitivo.

SEC-F4-001 continúa como riesgo residual aceptado, pendiente de remediación. No se declara conformidad WCAG completa.

## Aceptación del Product Owner — checkpoint

El Product Owner ha autorizado expresamente el cierre definitivo del Dashboard y su checkpoint Git, comunicando el fallo del formulario interactivo de validación sin detalles técnicos adicionales. Las comprobaciones registradas como NOT_RUN conservan ese estado y los resultados históricos se preservan. No se declara conformidad WCAG completa; SEC-F4-001 continúa aceptado como riesgo residual, pendiente de remediación.
