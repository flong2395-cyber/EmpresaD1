# F4-C05-F06-GH — cierre

DEF queda cerrado condicionalmente por autorización del Product Owner; se conservan los resultados históricos y MNT-VAL-004 a MNT-VAL-006 se trasladan a F06-I. No se declaran superadas las comprobaciones no ejecutadas.

## Implementación

Proveedor demo único por instancia con técnicos ficticios, ámbitos, disponibilidad planificada, turnos nocturnos, planificación multitécnico y principal, detección de conflictos e historial. Evidencias temporales usan la validación de incidencias y object URLs revocadas al actualizar o destruir la vista; no hay carga ni persistencia. Los perfiles son exclusivamente de presentación y el proveedor también comprueba capacidad y ámbito. Las métricas se documentan en `docs/architecture/MAINTENANCE_DATA_CONTRACT.md`; datos incompletos y denominadores desconocidos se muestran como no disponibles. SEC-F4-001 sigue aceptado y pendiente.

## Evidencia

- PASS: 22/22 pruebas específicas de mantenimiento, incluyendo regresión de unión de paradas con instantes normalizados con milisegundos, turnos nocturnos, permisos, referencias de archivos, denominadores incompletos y solapamientos.
- PASS: sintaxis de 14 archivos JS de mantenimiento; git diff --check, con avisos CRLF/LF preexistentes en tres archivos rastreados.
- PASS: regresión frontend definitiva, 820/820 después del ajuste de concurrencia.
- NOT_RUN: navegación, responsive, controles visuales y verificación efectiva del ciclo de object URLs. Único intento en http://127.0.0.1:5501/workspace/maintenance.html: la herramienta de navegador agotó el tiempo de ejecución sin devolver página. Trasladado a F06-I, junto con MNT-VAL-001 a MNT-VAL-006. No se atribuye el timeout a un defecto concreto de servidor o producto.
- La limpieza de referencias de archivo se comprobó por prueba unitaria; la revocación efectiva de object URLs requiere navegador. La validación preliminar de archivos no equivale a seguridad del servidor ni antivirus.

No se ha iniciado F06-I. Sin cambios de backend, dependencias, permisos, commits, merge ni push.

Veredicto: NO_GO_F4_C05_F06_GH_BROWSER_BLOCKED. La validación básica de navegador queda NOT_RUN; F06-I debe verificarla y comprobar el ciclo real de object URLs.

## Aceptación condicionada GH

El Product Owner autoriza el cierre condicionado de GH. Se conservan todos los resultados históricos; MNT-VAL-007 (técnicos y planificación), MNT-VAL-008 (evidencias y liberación efectiva de object URLs) y MNT-VAL-009 (perfiles, indicadores y coherencia visual en navegador) quedan NOT_RUN y se consolidan con MNT-VAL-001 a MNT-VAL-006 en el informe F06.
