
/**
 * EmpresaD1 — Demonstration Job Offers
 *
 * Fictional vacancies for development only.
 */

export const departments = Object.freeze([
    { id: "production", label: "Producción" },
    { id: "maintenance", label: "Mantenimiento" },
    { id: "logistics", label: "Logística" },
    { id: "administration", label: "Administración" }
]);

export const jobs = Object.freeze([
    {
        id: "demo-job-001",
        title: "Operario de producción",
        department: "production",
        schedule: "full-time",
        description:
            "Participación en los procesos de elaboración y producción.",
        responsibilities: [
            "Apoyo en las operaciones de producción.",
            "Seguimiento de procedimientos de trabajo.",
            "Colaboración con el equipo operativo."
        ],
        status: "published"
    },
    {
        id: "demo-job-002",
        title: "Técnico de mantenimiento",
        department: "maintenance",
        schedule: "full-time",
        description:
            "Mantenimiento preventivo y correctivo de equipos industriales.",
        responsibilities: [
            "Inspección de equipos.",
            "Identificación de incidencias técnicas.",
            "Registro de intervenciones."
        ],
        status: "published"
    },
    {
        id: "demo-job-003",
        title: "Auxiliar de almacén",
        department: "logistics",
        schedule: "full-time",
        description:
            "Organización de mercancías y operaciones de almacén.",
        responsibilities: [
            "Organización de productos.",
            "Apoyo en la recepción de mercancías.",
            "Control de movimientos de almacén."
        ],
        status: "published"
    },
    {
        id: "demo-job-004",
        title: "Auxiliar administrativo",
        department: "administration",
        schedule: "part-time",
        description:
            "Apoyo en las tareas administrativas y documentales.",
        responsibilities: [
            "Organización de documentación.",
            "Apoyo en tareas administrativas.",
            "Actualización de registros."
        ],
        status: "published"
    }
]);
