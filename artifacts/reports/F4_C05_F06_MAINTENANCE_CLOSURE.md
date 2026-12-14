# F4-C05-F06 — cierre consolidado de mantenimiento

El Product Owner autorizó el cierre condicionado de ABC, DEF y GH. Se preservan los informes históricos y sus veredictos. Esta validación no supone conformidad WCAG completa.

## Alcance e integración

A-C: modelo demo, dashboard, inventario y detalle; D-F: órdenes, correctivo y preventivo; G-H: técnicos ficticios, planificación, historial, evidencias temporales, perfiles demo e indicadores. Un proveedor por instancia entrega snapshots aislados; no existe sincronización artificial con incidencias. Datos ficticios, operaciones en memoria, sin persistencia, red, scheduler ni autenticación o autorización efectiva. El backend Django REST Framework y PostgreSQL deberán aportar persistencia, transacciones, validación, autorización, auditoría, concurrencia y protección de archivos; ningún backend se ha implementado aquí.

## Evidencia

- PASS histórico vigente: 820/820 frontend y 22/22 específicas de mantenimiento tras GH. Incluyen normalización con milisegundos, unión de paradas solapadas, conflictos nocturnos, permisos, ámbito, datos insuficientes y limpieza de referencias temporales. Los defectos de milisegundos y cambios de perfil durante mutaciones se corrigieron en GH.
- PASS F06-I: 2/2 pruebas adicionales (`workspace-maintenance-i.test.js`): una única instancia mantiene coherencia de órdenes, indicadores, asignación e historial y filtra datos al cambiar de ámbito; el controlador elimina el snapshot anterior y descarta cargas obsoletas tras reinicializar perfil.
- PARTIAL: concurrencia de cambios de perfil: las pruebas existentes verifican serialización del controlador y las nuevas, invalidación de carga obsoleta; el comportamiento efectivo del selector y foco en navegador no se ha observado.
- NOT_RUN: navegación, responsive, transición completa en interfaz y revocación efectiva de object URLs; un único intento F06-I en `http://127.0.0.1:5501/workspace/maintenance.html` agotó el tiempo de la herramienta sin devolver página. No se puede atribuir a servidor ni a producto. La limpieza de referencias de archivos sí está cubierta por pruebas.
- Los cambios F06-I son documentación y pruebas, sin cambios funcionales; se conserva la regresión 820/820. PASS: sintaxis de 15 archivos JavaScript de mantenimiento y `git diff --check`. Tres archivos rastreados presentan avisos CRLF/LF; no se han convertido masivamente ni modificado configuraciones.

## Cola consolidada

| ID | Comprobación pendiente | Resultado |
| --- | --- | --- |
| MNT-VAL-001 | Dashboard, inventario y detalle responsive: 1366, 768 y 390, ambos temas | NOT_RUN |
| MNT-VAL-002 | Inicialización JS y controles de la página en navegador | INCONCLUSIVE |
| MNT-VAL-003 | Revisión visual y accesibilidad transversal | NOT_RUN; F4-C08 y F14 |
| MNT-VAL-004 | Órdenes: funcionamiento visual y responsive | NOT_RUN |
| MNT-VAL-005 | Flujos correctivos en navegador | NOT_RUN |
| MNT-VAL-006 | Preventivos y checklist en navegador | NOT_RUN |
| MNT-VAL-007 | Técnicos y planificación en navegador | NOT_RUN |
| MNT-VAL-008 | Evidencias y liberación efectiva de object URLs | NOT_RUN |
| MNT-VAL-009 | Perfiles, indicadores y coherencia visual en navegador | NOT_RUN |

## Inventario para futuro checkpoint, sin staging

- Integración rastreada: `frontend/assets/js/core/workspace-routes.js`, `frontend/tests/workspace-foundation.test.js`, `frontend/tests/workspace-shell.test.js`.
- Página y estilos: `frontend/workspace/maintenance.html`, `frontend/assets/css/maintenance.css`, `frontend/assets/js/pages/workspace/maintenance.js`.
- Componentes: `frontend/assets/js/components/maintenance.js`, `maintenance-workflow.js`, `maintenance-management.js`.
- Dominio/proveedor/controlador: `frontend/assets/js/modules/workspace/maintenance-{access,controller,domain,metrics,model,planning,provider}.js`.
- Pruebas: `frontend/tests/workspace-maintenance.test.js`, `workspace-maintenance-def.test.js`, `workspace-maintenance-gh.test.js`, `workspace-maintenance-i.test.js`.
- Documentos F06: `docs/architecture/MAINTENANCE_DATA_CONTRACT.md`, `artifacts/reports/F4_C05_F06_ABC_CLOSURE.md`, `F4_C05_F06_DEF_CLOSURE.md`, `F4_C05_F06_GH_CLOSURE.md`, este informe. Las referencias de roadmap ya modificadas deben revisarse selectivamente con su diff antes de staging; no incluir archivos ajenos sin examen.

SEC-F4-001 sigue aceptado y pendiente de remediación. Deuda de accesibilidad y visual transversal diferida a F4-C08 y F14. Los controles de perfil en frontend no constituyen autorización efectiva.

Veredicto: GO_F4_C05_F06_MAINTENANCE_REQUIRES_PO_ACCEPTANCE, condicionado a la aceptación explícita de la deuda de navegador documentada.

## Aceptación del Product Owner — checkpoint F06

El Product Owner acepta el cierre condicionado con veredicto GO_F4_C05_F06_MAINTENANCE_CONDITIONALLY_COMPLETE. MNT-VAL-001 a MNT-VAL-009 se trasladan a F4-C08 conservando los resultados NOT_RUN e INCONCLUSIVE. Se mantienen las obligaciones de F14 y el riesgo residual SEC-F4-001.

Checkpoint: regresión frontend consolidada 822/822 PASS, incluidas las dos pruebas F06-I. Los archivos de integración propios se ajustaron a LF conforme a .gitattributes.
