# F4-C05-F05-DEF — Informe de cierre

## Alcance y decisiones

D: tablero Kanban con columnas de todos los estados, contadores, filtros compartidos, acceso al detalle y desplazamiento interno. E: registro demo validado con catálogos ficticios, aviso de pérdida de cambios e identificadores únicos por instancia. F: detalle, comentarios e historial inmutable, transiciones centralizadas y motivos obligatorios para resolver, reabrir y cancelar. No se asignan responsables desde esta intervención: la transición a asignada requiere responsables ya disponibles y la gestión de asignaciones queda para F05-G. Las operaciones asíncronas son temporales y no implementan persistencia ni autorización efectiva.

El proveedor demo mantiene un único snapshot por instancia. Filtros, vista y paginación se conservan al regresar del detalle. El contrato de datos actualizado describe validación, operaciones y límites. SEC-F4-001 sigue siendo riesgo residual aceptado, pendiente de remediación.

## Evidencias

- PASS: pruebas específicas de incidencias, 15/15, incluidas 7 pruebas nuevas de modelo, creación, historial, operaciones, errores y estado compartido.
- PASS: regresión frontend final, 789/789; referencia anterior 782/782.
- PASS: `node --check` de 8 archivos JavaScript de incidencias y sus pruebas.
- PASS: `git diff --check` sobre archivos rastreados; los archivos nuevos sin seguimiento no están incluidos por Git en ese comando.
- PASS: navegador en 1280 px: creación demo, incremento del indicador y columna abierta, comentario y transición asignada → en progreso, incremento del indicador correspondiente, apertura de detalle y retorno. Ambos temas activados; ancho del documento 1265 px con viewport 1280 px, tablero con desplazamiento interno.
- PARTIAL: accesibilidad y presentación: inspección puntual de nombres, foco inicial en detalle y formulario y estado de controles. No equivale a una auditoría de accesibilidad ni a conformidad WCAG.
- NOT_RUN: matriz visual completa de escritorio, tablet y móvil, incluidos 320 px en ambos temas; la sesión disponible no proporcionó un cambio de viewport comprobado.
- NOT_RUN: revisión integral manual de ABC y DEF, teclado completo, lector de pantalla, contraste medido y zoom real. Ejecutar conjuntamente en F05-I con ambos temas y tamaños representativos; recorrer formulario, cancelación con cambios, filtros, tablero, detalle y transiciones, verificando foco y anuncios.

## Limitaciones

Los datos son exclusivamente ficticios y se pierden al recargar. No se implementan adjuntos ni asignación de responsables. La gestión visual de errores y el foco en todos los flujos requieren revisión manual integral. Sin pruebas de backend ni integración API. No se inició F05-G ni F05-H.

## Git y veredicto

Rama `feature/f4-c05-frontend-foundation`, HEAD `c3e854c`; cambios existentes sin commit preservados. Veredicto: **GO_F4_C05_F05_DEF_PENDING_MANUAL_VALIDATION**.

## Seguimiento F05-I (13-12-2026)

Se conservaron los resultados históricos anteriores. La validación posterior y sus resultados parciales se registran en `F4_C05_F05_INCIDENTS_CLOSURE.md`; no se convierten pruebas históricas no ejecutadas en PASS.
