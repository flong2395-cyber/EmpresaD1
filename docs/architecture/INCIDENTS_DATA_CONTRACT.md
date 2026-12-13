# Incidencias del empleado — contrato F05-A/B/C

Proveedor sustituible `load(): Promise<snapshot>`; versión 1, origen `demo`, zona `Atlantic/Canary` y `incidents` como lista de registros planos. `[]` es consulta vacía; `null` representa datos no disponibles y no equivale a cero. Respuestas con registros incompletos generan disponibilidad parcial; los datos ausentes se muestran como no disponibles. El cliente no efectúa peticiones ni guarda información. Las futuras rutas y operaciones API requieren aprobación; autenticación, autorización, transiciones y auditoría efectivas corresponden al backend. El contrato es conceptual y reutilizable por móvil.

Cada registro aporta `id`, `code`, `title`, `description`, `center`, `department`, `area`, `line`, `date`, `time`, `shift`, `category`, `priority`, `status`, `reporter`, `assignees` (lista), `events` (lista), `attachments` (solo metadatos), `operationalImpact`, `downtimeMinutes` y `resolution` (datos opcionales). Fechas son civiles ISO; horas locales HH:mm; no se infieren instantes ni duración real. Personas, centros y contenido son ficticios. Falta de valores no se interpreta como cero.

Estados: open, assigned, in_progress, resolved, closed, cancelled. Transiciones ordinarias open→assigned→in_progress→resolved→closed; resolved→in_progress permite reapertura; open, assigned e in_progress pueden pasar a cancelled. Closed y cancelled son terminales en este contrato demo. Estas reglas solo validan transiciones, no habilitan mutaciones de estado, permisos ni acciones administrativas. Prioridades: low, medium, high, critical. Filtros son temporales y combinables; orden por fecha descendente y código ascendente; paginación local de 20. Reintento recarga snapshot demo; no existe persistencia.

SEC-F4-001 sigue aceptado como riesgo residual pendiente de remediación. Esta interfaz es de demostración, no ofrece autenticación o autorización efectiva. F05-D no se inicia.

## Ampliación F05-D/E/F

Una instancia del proveedor conserva un snapshot demo en memoria hasta recarga de página; `load`, `create`, `comment` y `transition` son operaciones asíncronas explícitas que devuelven copias y no efectúan red. Cada operación válida añade un evento inmutable con actor ficticio, tipo, texto e instante ISO UTC proporcionado por un reloj inyectable. El cliente no garantiza persistencia ni autorización efectiva.

El formulario requiere título (3–120), descripción (10–2000), centro, departamento, área, línea, fecha civil válida, hora HH:mm, turno, categoría, prioridad e informante demo. Los catálogos se restringen a valores ficticios del módulo. Impacto y duración distinguen desconocido (`null`), no aplicable (etiqueta explícita) y un número entero de minutos, incluido cero, sin inferir duración. Un valor numérico se acepta solo con interrupción declarada; no aplicable exige interrupción no declarada. No se incluyen adjuntos.

Asignar exige al menos un responsable ya existente; como su gestión pertenece a F05-G, no se permite seleccionar ni crear responsables aquí. Resolver exige resumen; reabrir y cancelar exigen motivo; la operación registra evento. No hay edición ni eliminación de historial. Cualquier acción demo se vuelve a validar en proveedor; F05-G y F05-H no se inician. Reglas y capacidades son de presentación, no autorización.

## Ampliación F05-G/H — demostración en memoria

El proveedor añade `setAssignees(id,{assignees,primary})`, `addAttachments(id,files)`, `removeAttachment(id,attachmentId)` y `getAttachment(id)`; las operaciones mutantes son asíncronas y devuelven copias del registro actualizado. `destroy()` libera las referencias a archivos. Cada modificación válida añade un evento; no existe edición del historial. Los responsables proceden de un catálogo ficticio local de presentación, restringido al departamento de la incidencia. Debe seleccionarse un principal entre los responsables y no se permiten duplicados ni dejar sin responsables un registro asignado o en progreso. Para pasar a asignada o en progreso debe existir responsable válido del departamento. Estas identidades no constituyen un modelo organizativo definitivo.

Adjuntos: JPEG, PNG, WebP y PDF; máximo 25 MiB por archivo, cinco archivos y 50 MiB acumulados por incidencia. Se valida extensión, MIME declarado y metadatos de tamaño y duplicidad de forma preliminar; no se transmite ni persiste contenido. Solo las imágenes admitidas se muestran mediante object URLs, revocadas al sustituir o destruir la vista. Esto no es una verificación de seguridad ni un análisis antivirus.

La integración futura requiere almacenamiento privado, subida y descarga autorizadas en backend, cuarentena y análisis ClamAV antes de liberar archivos, validación de contenido y límites efectivos en servidor. La identidad, permisos, ámbito, transiciones, auditoría, consistencia y retención deben validarse y ejecutarse en backend; las capacidades demo de frontend no autorizan operaciones. Los contratos y rutas definitivos para Django REST Framework y móvil quedan sujetos a aprobación.

Perfiles demo explícitos: empleado, supervisor, responsable departamental, técnico, dirección, administrador autorizado y auditor. El selector es solo de presentación, no una sesión. El permiso de navegación existente `incidents.view_incident` y capacidades independientes de creación, comentarios, clasificación, asignación, adjuntos, transición, resolución, reapertura, cierre, cancelación e historial se comprueban con denegación por defecto y ámbito general o de departamento ficticio. Clasificación y prioridad no disponen todavía de una operación editable. La pertenencia departamental no concede administración.

Dashboard, mantenimiento, notificaciones e informes precisarán integración posterior mediante contratos de backend y eventos autorizados; no se sincronizan snapshots de páginas ni se añade persistencia compartida.

## Validación F05-I — perfiles demo en proveedor

El proveedor demo exige un `profile` reconocido en su configuración o mediante `setDemoProfile`; ausencia o perfil desconocido deniega la consulta y las mutaciones. `load` devuelve únicamente registros del ámbito demo y las operaciones comprueban capacidad y departamento antes de modificar el snapshot; el cambio de perfil recarga la vista. Estas comprobaciones son exclusivamente simulación local y no constituyen autenticación ni autorización efectiva.
