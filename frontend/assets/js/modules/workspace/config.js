/**
 * EmpresaD1 - Workspace Configuration
 */

export const WORKSPACE_CONFIG = Object.freeze({
    application: "EmpresaD1",
    area: "workspace",
    mode: "demonstration",
    locale: "es-ES",
    timezone: "Atlantic/Canary",
    authenticationEnabled: false,
    authorizationEnabled: false,
    protectedAccessEnabled: false,
    apiIntegrationEnabled: false,
    persistenceEnabled: false,
    productionAvailable: false
});

export const WORKSPACE_LAYOUT = Object.freeze({
    sidebarWidth: 260,
    collapsedSidebarWidth: 72,
    headerHeight: 64,
    desktopBreakpoint: 992
});

export function getWorkspaceConfig() {
    return {
        ...WORKSPACE_CONFIG
    };
}

export function getWorkspaceLayout() {
    return {
        ...WORKSPACE_LAYOUT
    };
}

export function isWorkspaceDemonstration() {
    return WORKSPACE_CONFIG.mode === "demonstration";
}

export function isWorkspaceAuthenticationEnabled() {
    return WORKSPACE_CONFIG.authenticationEnabled;
}

export function isWorkspaceProtectedAccessEnabled() {
    return WORKSPACE_CONFIG.protectedAccessEnabled;
}
