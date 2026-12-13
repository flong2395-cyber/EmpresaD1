# F4-C05-F05-GH — cierre técnico condicionado

## Implementación

- G01: catálogo ficticio por departamento, búsqueda y selección múltiple, principal, retirada y sustitución, validación de duplicados y de estado, eventos de historial y sincronización mediante el proveedor único.
- G02: selección temporal JPEG, PNG, WebP y PDF; validación preliminar de extensión, MIME declarado, tamaño y duplicados; límites de 25 MiB por archivo, cinco archivos y 50 MiB acumulados por incidencia. Vista previa local de imágenes mediante object URLs, revocadas al sustituir o destruir la vista; referencias eliminadas al retirar o destruir. Sin transmisión ni persistencia, y sin afirmar análisis antivirus.
- H01: perfiles demo de empleado, supervisor, responsable departamental, técnico, dirección, administrador autorizado y auditor; capacidades independientes de presentación y ámbito demo de departamento o general, con denegación por defecto y selector identificado como no autenticado. La clasificación/prioridad no dispone de una operación editable en este alcance.
- H02/H03: operaciones asíncronas sobre el proveedor en memoria y snapshot compartido de la página, controlador con protección de operaciones simultáneas y respuestas obsoletas, limpieza al destruir; no se conectan snapshots independientes del Dashboard. El contrato documenta integración futura y responsabilidad exclusiva del backend en autorización efectiva, almacenamiento privado, cuarentena y análisis ClamAV.

## Resultados reales

- PASS: 20/20 pruebas específicas, incluidas 5 nuevas de capacidades/ámbito, responsables, límites de adjuntos, referencias en proveedor e integración del controlador.
- PASS: regresión frontend final 794/794, sobre referencia 789/789.
- PASS: sintaxis `node --check` para 11 archivos JavaScript de incidencias y pruebas.
- PASS: `git diff --check` de archivos rastreados. La comprobación de archivos sin seguimiento se registra en la sección Git tras su ejecución.
- PASS parcial de funcionalidad en navegador de escritorio 1280 px: selección y guardado de responsable principal, historial, habilitación y ejecución de transición a asignada, perfil auditor sin controles de modificación. En claro y oscuro el ancho de documento fue 1265 px para viewport 1280 px.
- PARTIAL: foco inicial del detalle y nombres accesibles observados; no es una revisión completa de accesibilidad.
- NOT_RUN: selección real, previsualización, retirada y revocación de object URL mediante navegador; las pruebas cubren metadatos y referencias del proveedor, no sustituyen esa comprobación.
- NOT_RUN: vistas en tablet y móvil, incluidos 320 px en ambos temas; la sesión de navegador utilizada no permitió verificar un cambio de viewport.

## Matriz consolidada pendiente para F05-I

| Bloque | Comprobación manual | Estado |
| --- | --- | --- |
| ABC | Tabla, filtros combinados, paginación y estados, escritorio/tablet/móvil y ambos temas | NOT_RUN integral |
| DEF | Kanban, formulario, cancelación con cambios, detalle, comentarios y transiciones en resoluciones representativas | NOT_RUN integral |
| GH | Responsables múltiples, sustitución y principal, restricciones por perfil y departamento | PARTIAL: flujo de un responsable y auditor observado |
| GH | Adjuntar imágenes/PDF válidos e inválidos, duplicados, límites, vista previa, retirada y liberación de URL | NOT_RUN navegador |
| ABC/DEF/GH | 320 px y reflow, zoom real, contraste, foco, teclado completo y lector de pantalla en ambos temas | NOT_RUN integral |

Para F05-I: abrir la página demo, repetir cada flujo con ambos temas y tamaños representativos; recorrer Tab/Shift+Tab y controles con teclado, comprobar foco y anuncios con lector de pantalla, y verificar zoom real y contraste. No se declara conformidad WCAG completa.

## Riesgos y Git

SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación. El control de capacidades y la validación de archivos en cliente no constituyen seguridad efectiva. No se inició F05-I ni F06. Rama `feature/f4-c05-frontend-foundation`, HEAD esperado `c3e854c`, cambios existentes conservados sin commit.

Veredicto: **GO_F4_C05_F05_GH_PENDING_MANUAL_VALIDATION**.

Comprobación adicional de espacios en blanco: PASS para 15 archivos nuevos de incidencias y el informe GH mediante `git diff --no-index --check`, sin modificar el índice. Git emitió avisos de conversión de finales de línea en la ejecución inicial; no se cambiaron configuraciones globales.

## Seguimiento F05-I (13-12-2026)

Se conservaron los resultados históricos anteriores. La validación posterior y sus resultados parciales se registran en `F4_C05_F05_INCIDENTS_CLOSURE.md`; no se convierten pruebas históricas no ejecutadas en PASS.
