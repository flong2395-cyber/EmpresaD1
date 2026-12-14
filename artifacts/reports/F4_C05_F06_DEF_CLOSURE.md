# F4-C05-F06-DEF — cierre técnico

## Alcance implementado

D: listado, búsqueda, filtros combinados, paginación, creación y detalle de órdenes demo; responsables, fechas previstas, activo, tipo, prioridad, descripción e historial. Transiciones explícitas: pendiente, asignada, en curso, espera, finalizada técnicamente, cerrada administrativamente y cancelada. Asignación exige responsable; espera/cancelación exigen motivo; finalización exige resultado técnico.

E: intervención correctiva con avería, referencia opcional de incidencia, diagnóstico, causa, intervención, intervalos de parada y reparación con zona explícita, resultado y estado operativo posterior. Sus duraciones se calculan separadamente y se rechazan intervalos invertidos. No se modifica la incidencia de otro snapshot.

F: creación y detalle de planes con periodicidad diaria, semanal, mensual o anual, fecha prevista, tareas/checklist, cumplimiento y generación manual de órdenes por ocurrencia. El proveedor rechaza una ocurrencia repetida; no hay scheduler. Una única instancia mantiene el snapshot, sin persistencia ni autenticación efectiva.

## Calidad y limitaciones

- PASS: 17/17 pruebas específicas de mantenimiento, incluidas 10 nuevas; comprueban transiciones, motivos, historial, responsabilidad, tiempos, deduplicación, calendario, checklist, sincronización, concurrencia y presentación con DOM mínimo.
- PASS: sintaxis `node --check` de 9 archivos de mantenimiento y `git diff --check` para rastreados. Git avisó de conversión de finales de línea en archivos de integración.
- NOT_RUN: navegación básica DEF; el intento único de abrir la página agotó el tiempo de la herramienta y reinició el kernel. No se repitieron los ciclos de recuperación previos.
- PASS: regresión frontend final 815/815, sin fallos ni omisiones. Se corrigió el avance de los sellos de historial al superar 60 eventos y se volvió a ejecutar la regresión.
- El Product Owner aceptó el cierre condicionado ABC; **MNT-VAL-001** responsive básico NOT_RUN, **MNT-VAL-002** inicialización en navegador INCONCLUSIVE y **MNT-VAL-003** validación visual/accesible transversal NOT_RUN quedan trasladados a F06-I. Las validaciones transversales siguen también en F4-C08 y F14.

El proveedor demo no sustituye validación ni autorización en backend. Datos ficticios, sin persistencia ni llamadas API. SEC-F4-001 sigue aceptado y pendiente. No se ha iniciado GH.

Veredicto: **NO_GO_F4_C05_F06_DEF_BROWSER_BLOCKED**. Los controles automáticos han pasado, pero no se dispone de evidencia de navegador para los bloques nuevos; no se atribuye el bloqueo a un defecto funcional no observado.

## Aceptación condicionada DEF

El Product Owner autoriza expresamente el cierre condicionado de DEF. Se conservan los resultados históricos y se trasladan a F06-I: **MNT-VAL-004** funcionamiento visual y responsive de órdenes (NOT_RUN); **MNT-VAL-005** flujos correctivos en navegador (NOT_RUN); **MNT-VAL-006** planes preventivos y checklist en navegador (NOT_RUN). Los resultados ABC MNT-VAL-001 a MNT-VAL-003 permanecen sin convertir en PASS. SEC-F4-001 sigue aceptado y pendiente.
