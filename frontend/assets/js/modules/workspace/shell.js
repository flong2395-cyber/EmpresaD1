/**
 * EmpresaD1 - Workspace Shell Model
 */

import {
    WORKSPACE_ROUTES,
    isWorkspaceRouteAvailable,
    resolveWorkspaceRoute
} from "../../core/workspace-routes.js";

import {
    getWorkspaceDemoContext
} from "./demo-context.js";

const SHELL_ITEMS = Object.freeze([
    Object.freeze({
        id: "dashboard",
        label: "Inicio",
        icon: "bi-grid-1x2",
        route: WORKSPACE_ROUTES.DASHBOARD
    }),
    Object.freeze({
        id: "incidents",
        label: "Incidencias",
        icon: "bi-clipboard-check",
        route: WORKSPACE_ROUTES.INCIDENTS
    }),
    Object.freeze({
        id: "maintenance",
        label: "Mantenimiento",
        icon: "bi-tools",
        route: WORKSPACE_ROUTES.MAINTENANCE
    }),
    Object.freeze({
        id: "documents",
        label: "Documentos",
        icon: "bi-folder",
        route: WORKSPACE_ROUTES.DOCUMENTS
    }),
    Object.freeze({
        id: "communications",
        label: "Comunicaciones",
        icon: "bi-megaphone",
        route: WORKSPACE_ROUTES.COMMUNICATIONS
    }),
    Object.freeze({
        id: "profile",
        label: "Mi perfil",
        icon: "bi-person",
        route: WORKSPACE_ROUTES.PROFILE
    })
]);

export function getWorkspaceShellNavigation(
    currentRoute = WORKSPACE_ROUTES.DASHBOARD
) {
    const activeRoute = resolveWorkspaceRoute(
        currentRoute
    );

    return SHELL_ITEMS.map(item => ({
        ...item,
        available: isWorkspaceRouteAvailable(
            item.route
        ),
        active: item.route === activeRoute
    }));
}

export function getWorkspacePageTitle(route) {
    const item = SHELL_ITEMS.find(
        entry => entry.route === route
    );

    return item?.label ?? "Workspace";
}

export function getWorkspaceShellModel(
    route = WORKSPACE_ROUTES.DASHBOARD
) {
    const currentRoute = resolveWorkspaceRoute(route);

    return {
        currentRoute,
        pageTitle: getWorkspacePageTitle(
            currentRoute
        ),
        navigation: getWorkspaceShellNavigation(
            currentRoute
        ),
        context: getWorkspaceDemoContext(),
        demonstration: true,
        protectedAccess: false
    };
}
