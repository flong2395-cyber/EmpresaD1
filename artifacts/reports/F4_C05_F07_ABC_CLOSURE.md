# F4-C05-F07-ABC — informe

Modelo documental y proveedor demo en memoria; dashboard con indicadores, documentación reciente y biblioteca con búsqueda, filtros, orden, paginación y detalle. La ruta documental usa el shell existente. Se distinguen documentos, versiones y archivos; no se implementan transiciones ni descargas. Los datos son ficticios y los ámbitos demo no constituyen autorización efectiva.

- PASS: 6/6 pruebas específicas de modelo, versiones, ámbitos, filtros, paginación, estados insuficientes, indicadores, reintento y renderizado de texto; 66/66 pruebas afectadas antes del último ajuste de versión, cuyo caso se volvió a probar en las específicas.
- NOT_RUN: navegación, responsive y revisión visual en ambos temas. El único intento en `http://127.0.0.1:5501/workspace/documents.html` agotó el tiempo de la herramienta y no devolvió página; no se atribuye el bloqueo a un defecto del servidor o del producto.
- La referencia de documentación sustituye a la API futura, sin red, persistencia, autenticación efectiva, ni datos reales. Las validaciones visuales y de accesibilidad transversales siguen pendientes de F4-C08/F14. SEC-F4-001 permanece aceptado. MNT-VAL-001 a MNT-VAL-009 se conservan.

PASS: regresión frontend definitiva 828/828; sintaxis JavaScript de archivos afectados y git diff --check. Veredicto: NO_GO_F4_C05_F07_ABC_BROWSER_BLOCKED.

## Aceptación condicionada ABC

El Product Owner autoriza el cierre condicionado de ABC. Se conservan los resultados históricos. DOC-VAL-001 inicialización efectiva, DOC-VAL-002 responsive y DOC-VAL-003 revisión visual de dashboard, biblioteca y detalle permanecen NOT_RUN y se trasladan a F07-I. SEC-F4-001 sigue aceptado y pendiente.
