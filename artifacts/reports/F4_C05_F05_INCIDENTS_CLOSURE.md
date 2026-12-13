# F4-C05-F05 — Validación integral de incidencias

SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación. Las capacidades y validaciones locales son demostración; backend debe efectuar autorización y validación reales. No se declara conformidad WCAG completa.

| ID | Procedimiento y evidencia | Resultado | Defecto, corrección o limitación |
| --- | --- | --- | --- |
| F05-I-01 | Navegador: responsables A y B, principal B, retirada A, asignación e historial; recarga restableció datos demo | PARTIAL | Quedan creación y resto de transiciones por repetir en navegador tras la corrección del proveedor. Evidencia histórica de creación en DEF. |
| F05-I-02 | Pruebas específicas de filtros, vistas, indicadores y contexto | PARTIAL | 24/24 pruebas específicas; no cubre todos los flujos de navegador solicitados. |
| F05-I-03 | Proveedor: siete perfiles, ámbito, perfil desconocido, denegación de operaciones y destrucción | PASS | Antes el proveedor no comprobaba perfil; corregido con denegación por defecto y validación local, sin sustituir la autorización backend. |
| F05-I-04 | Navegador: selección múltiple PNG/PDF sintéticos, vista previa PNG de 1 píxel, retirada e historial; tras recargar no quedaron adjuntos | PARTIAL | JPEG y WebP, rechazos, límites, duplicados y revocación efectiva en navegador no ejecutados; pruebas unitarias cubren validación y liberación de referencias del proveedor. Sin evidencia de tráfico de red capturado. |
| F05-I-05 | Medición de anchos listado y detalle, 1920/1366/1024/768/390/320 en ambos temas; detalle a 320 antes 358 px y después 305 px de documento | PARTIAL | Desbordamiento causado por ancho mínimo del selector de archivos; corregido en CSS. Geometría posterior sin desbordamiento en 12 combinaciones; no se inspeccionaron visualmente todos los componentes y estados. Kanban 320 tuvo desplazamiento interno. |
| F05-I-06 | Navegador: nombres, foco inicial de detalle, muestra de contraste de texto claro 13,98:1 y borde de botón 4,55:1 | PARTIAL | Pendientes teclado completo, restauración de foco, anuncios y contraste exhaustivo en ambos temas y todos los estados. |
| F05-I-07 | Zoom real 200 %, movimiento reducido y lector de pantalla real | NOT_RUN | Requiere comprobación efectiva; el árbol de accesibilidad no sustituye al lector. |
| F05-I-08 | Estados carga, vacío, error y parcial y reintento | PARTIAL | Cubiertos por pruebas del proveedor/controlador históricas; no recorridos íntegramente en navegador. |
| F05-I-09 | Sintaxis JS, diff y archivos sin seguimiento | PASS | `node --check` de 12 archivos; `git diff --check` y comprobación de whitespace de archivos nuevos sin modificar el índice. |
| F05-I-10 | Suite de incidencias y regresión frontend | PASS | 24/24 y 798/798, respectivamente; sin pruebas omitidas. |
| F05-I-11 | Código: adjuntos en memoria, DOM con textContent, archivos sintéticos | PARTIAL | No se realizó una auditoría exhaustiva de tráfico ni una inspección integral de datos. |

## Sesión agrupada pendiente

En un navegador local, probar por completo creación, búsqueda y filtros, Kanban y detalle; transiciones válidas e inválidas, resolución/reapertura/cierre/cancelación y todos los perfiles. Seleccionar archivos sintéticos JPEG, PNG, WebP y PDF; probar inválidos, duplicados y límites, vista previa, retirada, liberación y recarga. Revisar listado, tablero, formulario y detalle en 1920, 1366, 1024, 768, 390 y 320 px en ambos temas. Recorrer con Tab/Shift+Tab, Enter/Espacio y Escape cuando corresponda, verificar foco y anuncios, medir contraste de texto (4,5:1), texto grande y componentes (3:1), probar zoom real al 200 %, movimiento reducido y salida de lector de pantalla real. Criterio: cada flujo se completa, controles permanecen accesibles y visibles, no hay pérdida ni desbordamiento de documento y se cumplen los umbrales indicados. Registrar los resultados individualmente.

## Estado

Rama `feature/f4-c05-frontend-foundation`, HEAD `c3e854c`, cambios sin commit. No se inició F06. Las comprobaciones de navegador pendientes todavía no están acreditadas; no se considera cerrada la validación integral.

Veredicto: **NO_GO_F4_C05_F05_INCIDENTS_VALIDATION** por validación integral incompleta; no se afirma la existencia de un defecto bloqueante adicional.

## F05-I-R01 — seguimiento adicional

Se preservan los resultados históricos; esta ampliación no sustituye un resultado parcial por PASS integral.

| ID | Nueva evidencia | Resultado | Pendiente |
| --- | --- | --- | --- |
| F05-I-01 | Navegador: rechazo de resolución sin motivo; resolución, reapertura, nueva resolución, cierre y cancelación con motivo; creación demo en ámbito Producción y coincidencia de indicador y columna abierta | PARTIAL | Falta completar el recorrido funcional y estados de proveedor en navegador. |
| F05-I-04 | Selector real múltiple de JPEG y WebP sintéticos: ambas vistas previas decodificadas de 1 px; rechazo de TXT, duplicado y PNG de 25 MiB + 1 byte; retirada de ambos archivos y limpieza de archivos sintéticos locales | PARTIAL | Límites de cantidad y total mediante selección efectiva, comprobación instrumentada de revocación y tráfico de red. |
| F05-I-05 | Capturas visuales completas del detalle a 320 px en claro y oscuro; sin desbordamiento de documento observado | PARTIAL | No se revisaron visualmente todos los estados, componentes y resoluciones. |
| F05-I-06 | Tab desde Volver enfocó el comentario; Enter en Volver restauró foco a la tarjeta; consola sin errores en recorrido | PARTIAL | Faltan recorrido integral, Shift+Tab, Espacio, foco visible y contraste de todos los estados/temas. |
| F05-I-07 | Edge confirmó zoom real 200 %; cabecera y texto observados legibles. Se restauró al 100 % y se cerró la pestaña temporal | PARTIAL | Recorrido de todos los controles con zoom; `prefers-reduced-motion` emulado y salida real de lector de pantalla no ejecutados. |

No se modificó código funcional; se conserva la regresión 798/798 y pruebas específicas 24/24 sin repetir. Permanecen comprobaciones obligatorias que pueden ejecutarse autónomamente, por lo que el veredicto sigue siendo **NO_GO_F4_C05_F05_INCIDENTS_VALIDATION**. La sesión humana descrita previamente no sustituye esas comprobaciones pendientes.

## F05-I-R02 — cola y progreso

- **R02-ATT-COUNT: PASS.** Navegador, selección efectiva de seis PDF sintéticos: mensaje «Máximo 5 archivos por incidencia» y lista vacía.
- **R02-ATT-TOTAL: PASS.** Navegador, selección efectiva de tres PDF sintéticos de 20 MiB: mensaje «Máximo 50 MB por incidencia» y lista vacía.
- **R02-ATT-URL: PENDING.** Instrumentar creación y revocación y comprobar referencias.
- **R02-FUNC: PENDING.** Completar casos funcionales aún no acreditados.
- **R02-VISUAL: PENDING.** Matriz visual de componentes y estados no cubiertos.
- **R02-A11Y: PENDING.** Teclado, foco, contraste, zoom, movimiento reducido y lector de pantalla.
- **R02-ATT-URL: PARTIAL.** Instrumentación Node del componente con DOM mínimo: una URL creada y la misma revocada al destruir. La prueba previa GH confirma eliminación de referencia del proveedor; falta observar el ciclo completo en navegador.
- **R02-PROFILES: PASS.** Navegador: empleado y supervisor ven Producción (13); responsable y técnico, Mantenimiento (13); dirección, administración y auditor, ambos departamentos (26). Crear deshabilitado para dirección y auditor.
- **R02-FILTERS: PASS.** Búsqueda `REVISION` encontró una coincidencia; Kanban y detalle conservaron filtro; foco retornó a la tarjeta; listado paginó a 2/2.
- **R02-VISUAL: PARTIAL.** Inspección real a 768 px: tablero oscuro legible; listado claro con palabras partidas. Se ajusta el ancho interno de la tabla, pendiente revalidación.
- **R02-TABLE: PASS (tablet 768 px).** La tabla partía palabras en columnas estrechas; se amplía su ancho mínimo interno a 1100 px y se restauran cortes normales. Captura posterior legible, documento 753 px y tabla desplazable 1100 px.
- **R02-KEYS: PARTIAL.** Tab de búsqueda a estado, Shift+Tab de vuelta y Espacio para activar Kanban comprobados. Resto del recorrido pendiente.
- **R02-STATES: PARTIAL.** Arnés local temporal y navegador: vacío muestra cero; error y parcial muestran valores desconocidos, acciones deshabilitadas y reintento; reintentar en escenario de error vuelve a mostrar error. No se comprobó recuperación exitosa en navegador. Arnés eliminado.
- **R02-TEST: PASS.** Tras corregir la tabla: 24/24 pruebas específicas y una regresión frontend de 798/798; sin omisiones ni fallos.

### Cola restante y veredicto R02

- **R02-ATT-URL: PARTIAL:** URL revocada en componente instrumentado con DOM mínimo y referencias liberadas según prueba del proveedor; falta observar el ciclo completo en navegador.
- **R02-FUNC: PARTIAL:** quedan combinaciones funcionales y recuperación exitosa del reintento en navegador.
- **R02-VISUAL: PARTIAL:** faltan inspecciones visuales por componente, tamaño y tema; no se infiere su resultado de las medidas geométricas.
- **R02-A11Y: PARTIAL:** faltan recorrido integral de teclado y foco, contraste completo, recorrido completo con zoom 200 %, emulación de movimiento reducido y comprobación con lector de pantalla real.

Veredicto actualizado: **NO_GO_F4_C05_F05_INCIDENTS_VALIDATION**. No se ha agotado la cola de comprobaciones autónomas; los resultados pendientes no se clasifican como validación exclusivamente humana. SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación.

## F05-I-R03 — cola persistente

- **R03-RETRY: PASS.** Arnés local con primer `load` fallido y segundo real: Reintentar recuperó 13 resultados y contadores, y el estado pasó a disponible.
- **R03-RESOURCES: PASS.** En navegador se seleccionó un PNG sintético y se retiró: instrumentación de URL y proveedor informó `creadas=1 revocadas=1 referencia=liberada`.
- **R03-VISUAL: PENDING.** Inspección restante por vista, resolución y tema.
- **R03-KEYBOARD: PENDING.** Recorrido integral y foco.
- **R03-CONTRAST: PENDING.** Medición de estados y temas.
- **R03-ZOOM: PENDING.** Recorrido completo con zoom real 200 %.
- **R03-MOTION: PENDING.** Emulación y verificación efectiva.
- **R03-SCREENREADER: PENDING.** Verificación efectiva de salida.
- **R03-VISUAL-FORM-390: PASS.** Capturas completas del formulario a 390 px en ambos temas, controles y etiquetas observados legibles. La matriz visual restante sigue pendiente.
- **R03-CONTRAST: PARTIAL.** Muestras calculadas: texto oscuro 16,19:1, borde 6,92:1; selección clara 13,98:1 y oscura 16,19:1. Otros estados pendientes.
- **R03-ERROR-LABEL: FAIL corregido, pendiente revalidación.** Resumen de errores mostraba claves internas inglesas; ahora usa la etiqueta visible del campo.
- **R03-ERROR-LABEL: PASS corregido.** En origen limpio 5504, el resumen anuncia «Título», «Descripción» y las demás etiquetas visibles en lugar de claves internas; foco en alerta. El origen anterior conservaba módulos en caché.
- **R03-VISUAL-FORM-1920: PASS.** Inspección de capturas completas del formulario en ambos temas a 1920 px. No acredita la matriz de otras vistas/resoluciones.
- **R03-KEYBOARD: PARTIAL.** Tab recorrió título, descripción, centro, departamento, área y línea; al entrar en segmentos nativos de fecha el localizador `:focus` dejó de coincidir y la automatización se interrumpió. Resto sin acreditar.
- **R03-MOTION: PASS (componentes muestreados).** Con animaciones de Windows desactivadas, `matchMedia` informó `reduce=true` y botón, tabla y tarjeta tuvieron duración de animación y transición 0,00001 s. Se restauró la preferencia inicial activada y `reduce=false`.
- **R03-SCREENREADER: NOT_RUN.** Narrador existe y estaba desactivado, pero `start_audio_recording` devolvió literalmente `Computer audio recording requires a model that supports audio input`; no se activó Narrador ni se infirió salida desde el árbol de accesibilidad.
- **R03-TEST: PASS.** Tras corregir etiquetas: 24/24 pruebas específicas y 798/798 frontend; no omitidas.

### Estado de reanudación R03

- PASS: reintento recuperado, ciclo instrumentado de adjuntos, etiquetas visibles del resumen de errores, revisión visual del formulario en 390 y 1920 px ambos temas, y movimiento reducido en los componentes muestreados.
- PARTIAL: matriz visual, teclado/foco, contraste de estados y recorrido completo con zoom real. El localizador automatizado perdió el foco al entrar en segmentos nativos del campo de fecha; debe continuarse con teclado nativo.
- NOT_RUN: salida efectiva del lector de pantalla por falta de capacidad de entrada de audio del modelo; el Narrador no fue activado.
- Siguiente caso exacto: revisar visualmente **el listado a 1366 × 768 en tema claro y oscuro**, y continuar con Kanban, formulario y detalle en las resoluciones aún sin evidencia; registrar cada combinación individualmente.
- `node --check` del JS modificado y `git diff --check`: PASS. Rama y HEAD esperados; sin commits. No se declara conformidad WCAG completa. SEC-F4-001 sigue aceptado y pendiente.

Veredicto provisional: **NO_GO_F4_C05_F05_INCIDENTS_VALIDATION**; hay comprobaciones autónomas pendientes.

## F05-I-R04 — avance incremental

- **R04-LIST-1366: PARTIAL.** Se inspeccionaron capturas de listado claro y oscuro a 1366 × 768. Texto y controles observados legibles; la captura de página completa muestra artefactos de composición de elementos fijos, por lo que la inspección no acredita por sí sola todas las zonas desplazables.
- **R04-DATE: PASS.** Edge nativo: entrada con teclas 13/12/2026, valores de segmentos confirmados; dos Tab avanzaron por selector a hora con foco visible. Sin trampa observada en ese tramo.
- **R04-ZOOM-DATE: PARTIAL.** Edge confirmó zoom 200 % y mantuvo la fecha 2026-12-13; no se recorrieron todos los controles. Zoom restablecido al 100 % y formulario demo descartado.
- **R04-SCREENREADER: NOT_RUN.** Se conserva la limitación de captura de audio documentada en R03; no se repitió.
- **R04-KANBAN-1024: PARTIAL.** Capturas completas del tablero en claro y oscuro; texto visible legible y desplazamiento interno. La composición de captura introduce artefactos en cabeceras fijas; no acredita todas las columnas.
- **R04-CONTRAST: PARTIAL.** Colores computados y cálculo WCAG: borde de error claro 6,18:1 y oscuro 9,35:1; foco claro 5,72:1 y oscuro 17,74:1. Prioridades y demás estados siguen pendientes.
- **R04-KEYBOARD: PARTIAL.** Edge nativo permitió introducir 13/12/2026 y avanzar con Tab al control de hora. El recorrido del resto de controles no se ha completado.
- **R04-ZOOM: PARTIAL.** Edge informó 200 % y mantuvo la fecha introducida; no se realizó el recorrido completo.
- **R04-TEST:** sin cambios de código; se conservan 24/24 y 798/798 de R03. Narrador permanece NOT_RUN por la limitación de audio documentada.

**Estado R04: NO_GO_F4_C05_F05_INCIDENTS_VALIDATION.** La matriz visual, teclado/foco, contraste y zoom no se han completado; no se atribuyen a una limitación técnica global. Próximo caso concreto: inspeccionar visualmente el detalle y adjuntos a 1024 × 768 en ambos temas, y continuar la matriz pendiente. SEC-F4-001 sigue aceptado y pendiente.
- **R04-DETAIL-1024: PARTIAL.** Capturas completas del detalle, responsables y adjuntos en ambos temas; texto observado legible. La composición con elementos fijos limita la inspección de algunas zonas.
- Siguiente caso exacto: completar inspección visual de listado, Kanban, formulario y detalle en 1920, 1366, 1024, 768, 390 y 320 px en ambos temas, omitiendo los casos ya acreditados; después continuar teclado/foco, contraste y zoom.

## F05-I-R05 — matriz por lotes

Arnés temporal: sesión CUA con cambios de viewport, interacciones nativas, `document.activeElement`, estilos computados y cálculo de contraste; errores de caso aislados capturados. Los viewports se restablecieron. No se modificó código funcional ni se repitió la regresión 798/798 y específicas 24/24.

| Resolución | Tema | Listado / Kanban / detalle / formulario: ancho del documento | Resultado visual |
| --- | --- | --- | --- |
| 1920 × 1080 | claro | 1905 / 1905 / 1905 / 1905 | PARTIAL: geometría; formulario ya revisado en R03 |
| 1920 × 1080 | oscuro | 1905 / 1905 / 1905 / 1905 | PARTIAL: geometría; formulario ya revisado en R03 |
| 1366 × 768 | claro | 1351 / 1351 / 1351 / 1351 | PARTIAL: viewport individual de filtros y controles inspeccionado |
| 1366 × 768 | oscuro | 1351 / 1351 / 1351 / 1351 | PARTIAL: viewport individual de filtros y controles inspeccionado |
| 1024 × 768 | claro | 1009 / 1009 / 1009 / 1009 | PARTIAL: geometría; capturas anteriores con artefactos |
| 1024 × 768 | oscuro | 1009 / 1009 / 1009 / 1009 | PARTIAL: geometría; capturas anteriores con artefactos |
| 768 × 1024 | claro | 753 / 753 / 753 / 753 | PARTIAL: geometría; listado revisado previamente |
| 768 × 1024 | oscuro | 753 / 753 / 753 / 753 | PARTIAL: geometría; tablero revisado previamente |
| 390 × 844 | claro | 375 / 375 / 375 / 375 | PARTIAL: geometría; formulario revisado previamente |
| 390 × 844 | oscuro | 375 / 375 / 375 / 375 | PARTIAL: geometría; formulario revisado previamente |
| 320 × 800 | claro | 305 / 305 / 305 / 305 | PARTIAL: viewport individual del tablero inspeccionado |
| 320 × 800 | oscuro | 305 / 305 / 305 / 305 | PARTIAL: viewport individual del tablero inspeccionado |

- **PASS geométrico:** 48/48 combinaciones sin desbordamiento de documento. No equivale a PASS visual.
- **PASS parcial de contraste:** 171 elementos visibles de listado por tema, con colores opacos calculables y excluyendo deshabilitados: mínimo 13,98:1 claro y 11,20:1 oscuro para texto. No cubre estados y elementos restantes.
- **PASS puntual de teclado/foco:** Espacio abre Kanban, Enter abre detalle con foco en título, Enter regresa y restaura foco a la tarjeta; Tab y Shift+Tab entre título/descripción; cancelar devuelve foco a Nueva incidencia. Recorrido integral PARTIAL.
- **PARTIAL zoom:** Edge confirmó 200 %; se intentó acceder a Kanban, pero el recorrido no se completó. Zoom restaurado y pestaña cerrada.
- **NOT_RUN técnico:** salida de Narrador, por la limitación de audio ya documentada. No se repitió.
- **NOT_RUN pendiente:** inspección visual individual de las zonas y combinaciones no revisadas; contraste de estados restantes; recorrido integral de teclado y zoom real.
- **FAIL reproducible:** ninguno nuevo observado en estos casos; ello no acredita los casos sin ejecutar.

Veredicto: **NO_GO_F4_C05_F05_INCIDENTS_VALIDATION**. No se ha completado la cola autónoma. SEC-F4-001 sigue aceptado y pendiente.

## Aceptación del cierre condicionado

El Product Owner aprueba expresamente el cierre condicionado de F05, la deuda de validación registrada y la reorganización de los Quality Gates. Los resultados históricos PARTIAL y NOT_RUN permanecen inalterados; no se declara conformidad WCAG completa. La matriz visual, el recorrido integral de teclado y foco, el contraste de estados pendientes, el recorrido completo con zoom real al 200 % y la comprobación efectiva con lector de pantalla siguen como deuda abierta para los Quality Gates posteriores. La asignación concreta de cada comprobación a un gate y sus criterios de salida deben quedar definidos en el contrato de dichos gates. SEC-F4-001 permanece como riesgo residual aceptado, pendiente de remediación. Esta aceptación no implica autorización para publicar ni desplegar.
