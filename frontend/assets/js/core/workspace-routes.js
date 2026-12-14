/**
 * EmpresaD1 - Workspace Route Registry
 */

export const WORKSPACE_ROUTES = Object.freeze({
    DASHBOARD: "/workspace/index.html",
    INCIDENTS: "/workspace/incidents.html",
    MAINTENANCE: "/workspace/maintenance.html",
    DOCUMENTS: "/workspace/documents.html",
    COMMUNICATIONS: "/workspace/communications.html",
    PROFILE: "/workspace/profile.html",
    NOTIFICATIONS: "/workspace/notifications.html"
});

const AVAILABLE_ROUTES = Object.freeze([
    WORKSPACE_ROUTES.DASHBOARD,
    WORKSPACE_ROUTES.INCIDENTS,
    WORKSPACE_ROUTES.MAINTENANCE,
    WORKSPACE_ROUTES.DOCUMENTS
]);

export function getWorkspaceRoute(key) {
    if (
        typeof key !== "string" ||
        !Object.hasOwn(WORKSPACE_ROUTES, key)
    ) {
        return null;
    }

    return WORKSPACE_ROUTES[key];
}

export function isKnownWorkspaceRoute(route) {
    return (
        typeof route === "string" &&
        Object.values(WORKSPACE_ROUTES).includes(route)
    );
}

export function getAvailableWorkspaceRoutes() {
    return [...AVAILABLE_ROUTES];
}

export function isWorkspaceRouteAvailable(route) {
    return (
        isKnownWorkspaceRoute(route) &&
        AVAILABLE_ROUTES.includes(route)
    );
}

export function resolveWorkspaceRoute(route) {
    return isWorkspaceRouteAvailable(route)
        ? route
        : null;
}
