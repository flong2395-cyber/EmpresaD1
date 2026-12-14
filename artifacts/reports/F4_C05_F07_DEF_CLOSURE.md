# F4-C05-F07-DEF — cierre

ABC cerrado condicionalmente por autorización del Product Owner; los resultados históricos se conservan. DOC-VAL-001 inicialización de navegador, DOC-VAL-002 responsive y DOC-VAL-003 revisión visual de dashboard, biblioteca y detalle permanecen NOT_RUN y se trasladan a F07-I.

## Implementación

Borradores demo con código único, metadatos y adjuntos temporales; versiones con autor, fecha y motivo; revisión, corrección, decisiones, publicación, archivo y sustitución. La publicación reemplaza la versión vigente en una operación y conserva la historia. Las capacidades de autor, revisor, aprobador y publicador son de presentación; el proveedor aplica ámbito, transiciones y prohibición de autoaprobación. No hay persistencia, subida, autenticación efectiva, distribución ni confirmación de lectura. El contrato de `docs/architecture/DOCUMENTS_DATA_CONTRACT.md` especifica los límites de 50 MiB por archivo, cinco archivos y 100 MiB acumulados por versión.

## Evidencia

- PASS: 13/13 pruebas específicas ABC/DEF, incluidas siete DEF: creación, duplicados, revisión, rechazo y corrección, aislamiento de versión publicada, sustitución, capacidades, autoaprobación, ámbito, indicadores, validación de adjuntos, referencias temporales y descarte de respuestas obsoletas.
- NOT_RUN: navegación, responsive, controles, vista previa y revocación efectiva de object URLs. Único intento en http://127.0.0.1:5501/workspace/documents.html: la herramienta agotó el tiempo sin devolver página. Se traslada a F07-I; no se atribuye la causa al producto o al servidor.
- La referencia de archivos se comprueba por pruebas; el navegador no llegó a observar su ciclo real. No se declaran conformidad WCAG ni seguridad efectiva de la validación del cliente.
- PASS: regresión frontend definitiva 835/835; sintaxis de nueve archivos documentales y git diff --check.

Se mantienen MNT-VAL-001 a MNT-VAL-009 y deuda F4-C08/F14. SEC-F4-001 sigue aceptado y pendiente. No se inicia GH.

Veredicto: NO_GO_F4_C05_F07_DEF_BROWSER_BLOCKED.

## Aceptación condicionada DEF

El Product Owner autoriza el cierre condicionado de DEF. Los resultados históricos y DOC-VAL-001 a DOC-VAL-003 se conservan. Se trasladan a F07-I: DOC-VAL-004 creación, revisión y publicación en navegador (NOT_RUN); DOC-VAL-005 versionado e historial visual (NOT_RUN); DOC-VAL-006 adjuntos y liberación efectiva de object URLs (NOT_RUN). SEC-F4-001 sigue aceptado y pendiente.
