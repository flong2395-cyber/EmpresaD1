# F4-C05-F04-EFG — Informe de implementación

Veredicto: GO_F4_C05_F04_EFG_PENDING_MANUAL_VALIDATION. E, F y G implementados; las pruebas ejecutadas pasan. La revisión manual integral de accesibilidad y visualización permanece pendiente y no se declara conformidad WCAG completa.

## E — Notificaciones y comunicados

Panel de notificaciones personales con prioridad textual, categoría, fecha, descripción, estado de lectura, marcado individual y global. Estado exclusivamente temporal en memoria; los cambios actualizan el contador mediante una región educada y no reconstruyen el calendario. Los comunicados están separados y ordenados cronológicamente; el contenido se consulta mediante `details`/`summary` nativos. Datos ausentes y colecciones vacías se identifican explícitamente.

## F — Documentación e incidencias

Se presentan categoría, lectura, reconocimiento y fecha de documentos, diferenciando aprobación no disponible. Las incidencias muestran identificador, estado existente, fecha, prioridad y seguimiento cuando existen. No se simulan descargas, firmas, aprobaciones, responsables ni transiciones administrativas.

## G — Accesos rápidos

Los cinco accesos a paneles mueven el foco a su encabezado y actualizan la navegación de fragmento. Mi perfil usa la disponibilidad del catálogo existente y se presenta como no disponible mientras su ruta no esté habilitada. La visibilidad del frontend no es autorización efectiva.

## Decisiones de datos

Una instancia del Dashboard consume una única entrada de datos. El estado de notificaciones se copia por instancia sin persistencia; solo la lista y el indicador se actualizan tras marcar lecturas. El esquema anterior se conserva: se incorporan campos opcionales `description`, `publishedAt`, `category` en notificaciones; `summary`, `content` en comunicados; `category`, `read`, `publishedAt` o `updatedAt` en documentos; `createdAt`, `priority`, `followUp` en incidencias. Fechas sin zona se admiten solo como fecha civil; marcas temporales requieren zona y se presentan en Atlantic/Canary. Fechas ausentes o inválidas se ordenan al final en orden de entrada. Los registros de demostración añadidos son ficticios. El backend, aplicación móvil y estados de carga/error API no se implementan.

## Evidencias

- `node --test frontend/tests/workspace-dashboard*.test.js`: 113/113 PASS, incluidas cinco pruebas nuevas de lectura, sincronización, orden, prioridades, estados, vacíos, contenido seguro, conservación del calendario y limpieza de listeners.
- `npm test`: 768/768 PASS, sin fallos ni omisiones, incluidas las 763 anteriores.
- `node --check`: PASS en los cinco archivos JavaScript afectados; `git diff --check`: PASS.
- Navegador en `http://127.0.0.1:5501`: contador 03 → 02 → 00, fecha seleccionada 2026-12-17 conservada, foco al encabezado tras marcado, comunicado desplegable y acceso rápido a documentación verificados; cero errores de consola.
- Se utilizó un servidor ya existente en 5501 tras verificar que servía el archivo del workspace con contenido idéntico. No se utilizó el puerto 5500 ni se alteró ese proceso preexistente.

## Responsive

En cada fila se probaron ambos temas (12 combinaciones): sin desbordamiento horizontal, controles de cabecera y paneles medidos visibles, enlace rápido que lleva el foco a documentación, sidebar abierto/cerrado o expandido/contraído, fecha del calendario preservada y cero errores de consola. Anchos en píxeles CSS: viewport / scrollWidth; la diferencia de 15 px corresponde al espacio de la barra de desplazamiento.

| Resolución | Claro | Oscuro |
|---|---|---|
| 1920 × 1080 | PASS, 1920 / 1905 | PASS, 1920 / 1905 |
| 1366 × 768 | PASS, 1366 / 1351 | PASS, 1366 / 1351 |
| 1024 × 768 | PASS, 1024 / 1009 | PASS, 1024 / 1009 |
| 768 × 1024 | PASS, 768 / 753 | PASS, 768 / 753 |
| 390 × 844 | PASS, 390 / 375 | PASS, 390 / 375 |
| 320 × 800 | PASS, 320 / 305 | PASS, 320 / 305 |

## Límites y pendientes

NOT_RUN: lector de pantalla, inspección integral de teclado/foco, contraste medido de todos los nuevos estados y revisión visual detallada en las 12 combinaciones. La validación responsive anterior mide geometría y acciones seleccionadas, no todos los flujos. Los requisitos ACC-CAL-001 a ACC-CAL-006 siguen pendientes de F04-I en el informe D. SEC-F4-001 sigue como riesgo residual aceptado pendiente de remediación. No iniciar F04-H sin el siguiente contrato técnico.

## Seguimiento F04-I

Se ejercitaron parcialmente marcado y contador, comunicado mediante Enter, acceso rápido y estado del calendario, así como controles en 12 combinaciones responsive. Permanecen NOT_RUN la revisión manual integral de teclado/foco y lector de pantalla, el contraste completo de todos los estados y la revisión visual detallada. La medición parcial de los nuevos estados y los procedimientos constan en F4_C05_F04_HI_CLOSURE.md. Los resultados históricos anteriores no se modifican.

## Seguimiento F04-I-FINAL

Se corrigieron bordes de controles y el selector CSS del panel de accesos. Teclado, foco, contraste y presentación se comprobaron parcialmente; lector de pantalla y revisión integral siguen NOT_RUN. Véase la sesión manual agrupada en `F4_C05_F04_HI_CLOSURE.md`; resultados históricos preservados.
