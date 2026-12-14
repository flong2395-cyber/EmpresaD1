# F4-C05-F06-ABC — mantenimiento industrial

## Resultado

A: modelo de presentación, proveedor demo asíncrono y contrato de snapshot; colecciones de activos, categorías, órdenes, planes, técnicos, tareas, ejecución, paradas, adjuntos e historial. Los datos son ficticios, deterministas y sin persistencia. Referencias a incidencias solo por identificador, sin sincronización entre páginas.

B: shell del Workspace, ruta de mantenimiento habilitada, indicadores derivados del mismo snapshot, resumen de órdenes y prioridades, acceso al inventario y acciones futuras identificadas como no disponibles. Preventivos próximos se calculan respecto de 2026-12-13 y un horizonte de 30 días naturales, no respecto al reloj real.

C: inventario con búsqueda insensible a acentos y mayúsculas, filtros combinados, orden determinista, paginación local de 20, tabla con desplazamiento interno y detalle. Estado operativo y criticidad son independientes. Información ausente y colecciones no disponibles se distinguen de cero y vacío.

## Calidad

- PASS: 67/67 pruebas afectadas, incluyendo 7 pruebas específicas nuevas y pruebas de Workspace.
- PASS: regresión frontend 805/805, incluidas las 798 anteriores; sin fallos ni omisiones.
- PASS: `node --check` de 9 archivos JS afectados.
- PASS: `git diff --check` de archivos rastreados; advertencias de conversión CRLF a LF en tres archivos rastreados, sin modificación de configuración.
- NOT_RUN: responsive básico, visual y navegación de la página en navegador. Dos intentos de apertura del navegador agotaron 35 y 66 segundos respectivamente y reiniciaron el kernel; no se infiere su funcionamiento de las pruebas unitarias.
- NOT_RUN: accesibilidad y visual exhaustivas; deuda transversal registrada para F4-C08 y F14. No se declara conformidad WCAG completa.

## Limitaciones y riesgos

Sin backend, persistencia, conexión API, órdenes editables ni autenticación efectiva. La validación del navegador requiere reanudación; el Quality Gate 1 no puede considerarse completo sin responsive básico. SEC-F4-001 permanece aceptado y pendiente de remediación. El roadmap de Workspace usa F06 mantenimiento, F07 documentación, F08 comunicaciones, F09 perfil y F10 actividad/estadísticas; no se ha modificado la fase arquitectónica F6.

Estado Git esperado: rama `feature/f4-c05-frontend-foundation`, HEAD `2b80535`; cambios sin commit. Veredicto: **NO_GO_F4_C05_F06_ABC_VALIDATION** por bloqueo de validación responsive, sin afirmar un defecto de producto no observado.

Un tercer intento tras la regresión agotó también el tiempo del navegador. La revisión de espacios de 10 archivos nuevos pasó mediante `git diff --no-index --check`; el arnés de navegador no llegó a cargar la página.

## F06-ABC-R01 — respuesta del servidor y navegador

- PASS: `http://127.0.0.1:5501/workspace/maintenance.html` y ocho recursos CSS/JS requeridos respondieron HTTP 200; no fue necesario iniciar ni alterar el servidor existente.
- NOT_RUN: seis combinaciones responsive de dashboard, inventario y detalle; no se pudo observar la inicialización de JavaScript ni el DOM final.
- La herramienta CUA agotó el tiempo al abrir la página, al consultar el inventario de ventanas y al solicitar Edge directamente. El frontend no dispone de paquetes Playwright, Puppeteer o Selenium ni se encontró controlador WebDriver en PATH.
- Alternativa Edge headless, con perfil temporal dentro del workspace y sandbox activo: no produjo DOM; registró acceso denegado al reclamar un canal IPC, fallo de procesos GPU/red y error fatal `GPU process isn't usable`. No se modificaron permisos ni se desactivó el sandbox.
- La respuesta HTTP confirma disponibilidad del servidor y recursos, pero no permite atribuir ni descartar un problema de inicialización JavaScript. No se repitieron las 805 pruebas, cuya evidencia sigue vigente. La validación responsive sigue bloqueada; SEC-F4-001 permanece aceptado y pendiente.

Veredicto R01: **NO_GO_F4_C05_F06_ABC_BROWSER_BLOCKED**.

## Aceptación condicionada ABC

El Product Owner autoriza el cierre condicionado de ABC. Se conservan las evidencias históricas y los resultados NOT_RUN e INCONCLUSIVE. Se trasladan a F06-I: **MNT-VAL-001** responsive básico dashboard/inventario/detalle en tres resoluciones y dos temas (NOT_RUN); **MNT-VAL-002** inicialización JavaScript y controles en navegador (INCONCLUSIVE: no se observó el DOM final); **MNT-VAL-003** revisión visual y accesibilidad transversal en F4-C08/F14 (NOT_RUN). SEC-F4-001 sigue aceptado y pendiente.
