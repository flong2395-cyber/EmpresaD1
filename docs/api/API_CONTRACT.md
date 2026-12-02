# Contrato base de API

La API REST estará versionada bajo `/api/v1/`, con Django REST Framework, OpenAPI, Swagger UI y drf-spectacular. La autorización se regirá por denegación por defecto, mínimo privilegio y comprobaciones por recurso y ámbito departamental; las sesiones Django y la protección CSRF forman parte de la base de seguridad.

Los recursos, rutas concretas, operaciones, formatos, errores, paginación y permisos específicos están pendientes de definición antes de implementar el módulo afectado. Este documento no concede permisos ni define contratos funcionales detallados.
