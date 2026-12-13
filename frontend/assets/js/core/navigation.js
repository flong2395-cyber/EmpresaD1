import { WORKSPACE_ROUTES } from "./workspace-routes.js";

/**
 * EmpresaD1 — Navigation Registry
 */

export const navigation = Object.freeze({
    public: [
        {
            id: "home",
            label: "Inicio",
            icon: "bi-house",
            path: "/public/index.html"
        },
        {
            id: "company",
            label: "Empresa",
            icon: "bi-building",
            path: "/public/company.html"
        },
        {
            id: "products",
            label: "Productos",
            icon: "bi-box-seam",
            path: "/public/products.html"
        },
        {
            id: "careers",
            label: "Empleo",
            icon: "bi-briefcase",
            path: "/public/careers.html"
        },
        {
            id: "contact",
            label: "Contacto",
            icon: "bi-envelope",
            path: "/public/contact.html"
        }
    ],

    workspace: [
        {
            id: "dashboard",
            label: "Inicio",
            icon: "bi-grid",
            path: WORKSPACE_ROUTES.DASHBOARD,
            permission: "workspace.view_dashboard"
        },
        {
            id: "incidents",
            label: "Incidencias",
            icon: "bi-clipboard-check",
            path: WORKSPACE_ROUTES.INCIDENTS,
            permission: "incidents.view_incident"
        },
        {
            id: "maintenance",
            label: "Mantenimiento",
            icon: "bi-tools",
            path: WORKSPACE_ROUTES.MAINTENANCE,
            permission: "maintenance.view_equipment"
        },
        {
            id: "documents",
            label: "Documentos",
            icon: "bi-folder2-open",
            path: WORKSPACE_ROUTES.DOCUMENTS,
            permission: "documents.view_document"
        },
        {
            id: "communications",
            label: "Comunicaciones",
            icon: "bi-megaphone",
            path: WORKSPACE_ROUTES.COMMUNICATIONS,
            permission: "communications.view_announcement"
        },
        {
            id: "profile",
            label: "Mi perfil",
            icon: "bi-person-circle",
            path: WORKSPACE_ROUTES.PROFILE,
            permission: "accounts.view_own_profile"
        }
    ],

    administration: [
        {
            id: "admin-dashboard",
            label: "Inicio",
            icon: "bi-speedometer2",
            path: "/administration/index.html",
            permission: "administration.view_dashboard"
        },
        {
            id: "employees",
            label: "Empleados",
            icon: "bi-people",
            path: "/administration/employees/index.html",
            permission: "organization.view_employee"
        },
        {
            id: "departments",
            label: "Departamentos",
            icon: "bi-diagram-3",
            path: "/administration/departments/index.html",
            permission: "organization.view_department"
        },
        {
            id: "roles",
            label: "Roles y permisos",
            icon: "bi-shield-lock",
            path: "/administration/roles/index.html",
            permission: "access_control.view_role"
        },
        {
            id: "cms",
            label: "Contenidos",
            icon: "bi-window-stack",
            path: "/administration/cms/index.html",
            permission: "cms.view_page"
        },
        {
            id: "recruitment",
            label: "Selección de personal",
            icon: "bi-person-workspace",
            path: "/administration/recruitment/index.html",
            permission: "recruitment.view_application"
        },
        {
            id: "audit",
            label: "Auditoría",
            icon: "bi-journal-text",
            path: "/administration/audit/index.html",
            permission: "audit.view_auditevent"
        }
    ]
});
