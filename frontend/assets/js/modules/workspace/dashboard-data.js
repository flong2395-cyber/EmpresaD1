/**
 * EmpresaD1 - Employee Dashboard Demo Data
 * F4-C05-F04-A
 *
 * Fictional data. Not an authenticated session.
 */

export function createDemoDashboardData() {
    return {
        schemaVersion: 1,
        source: "demo",
        referenceDate: "2026-12-13",
        timeZone: "Atlantic/Canary",

        employee: {
            id: "DEMO-EMP-001",
            displayName: "Empleado de demostración",
            employeeNumber: "DEMO-001",
            department: "Producción",
            position: "Operario de producción",
            workCenter: "Centro de demostración"
        },

        shifts: [
            {
                id: "SHIFT-001",
                date: "2026-12-14",
                type: "morning",
                start: "06:00",
                end: "14:00"
            },
            {
                id: "SHIFT-002",
                date: "2026-12-15",
                type: "morning",
                start: "06:00",
                end: "14:00"
            },
            {
                id: "SHIFT-003",
                date: "2026-12-16",
                type: "afternoon",
                start: "14:00",
                end: "22:00"
            },
            {
                id: "SHIFT-004",
                date: "2026-12-17",
                type: "night",
                start: "22:00",
                end: "06:00"
            },
            {
                id: "SHIFT-005",
                date: "2026-12-18",
                type: "rest",
                start: null,
                end: null
            }
        ],

        notifications: [
            {
                id: "NOT-001",
                title: "Calendario actualizado",
                read: false,
                priority: "normal"
            },
            {
                id: "NOT-002",
                title: "Documento pendiente",
                read: false,
                priority: "normal"
            },
            {
                id: "NOT-003",
                title: "Aviso de seguridad",
                read: false,
                priority: "high"
            },
            {
                id: "NOT-004",
                title: "Comunicado interno",
                read: true,
                priority: "normal"
            }
        ],

        documents: [
            {
                id: "DOC-001",
                title: "Normativa interna",
                acknowledged: false
            },
            {
                id: "DOC-002",
                title: "Protocolo de seguridad",
                acknowledged: false
            },
            {
                id: "DOC-003",
                title: "Manual de bienvenida",
                acknowledged: true
            }
        ],

        incidents: [
            {
                id: "INC-DEMO-001",
                title: "Solicitud de revisión",
                status: "in_progress"
            },
            {
                id: "INC-DEMO-002",
                title: "Consulta operativa",
                status: "closed"
            }
        ],

        announcements: [
            {
                id: "ANN-001",
                title: "Planificación semanal",
                department: "Producción",
                publishedAt: "2026-12-12T10:00:00Z"
            },
            {
                id: "ANN-002",
                title: "Protocolo de seguridad",
                department: "Prevención",
                publishedAt: "2026-12-11T09:00:00Z"
            },
            {
                id: "ANN-003",
                title: "Documentación interna",
                department: "Recursos Humanos",
                publishedAt: "2026-12-10T08:00:00Z"
            }
        ]
    };
}
