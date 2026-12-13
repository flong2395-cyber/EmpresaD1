/**
 * EmpresaD1 — Authentication Routes
 */

export const AUTH_ROUTES = Object.freeze({
    LOGIN: "/auth/login.html",
    MFA_VERIFY: "/auth/mfa-verify.html",
    MFA_SETUP: "/auth/mfa-setup.html",
    RECOVERY_CODES: "/auth/recovery-codes.html",
    PASSWORD_RESET: "/auth/password-reset.html",
    PASSWORD_RESET_CONFIRM: "/auth/password-reset-confirm.html",
    SESSION_EXPIRED: "/auth/session-expired.html",
    ACCESS_DENIED: "/auth/access-denied.html",
    PUBLIC_HOME: "/public/index.html"
});

export const AUTH_INTEGRATION_CONFIG = Object.freeze({
    mode: "demonstration",
    authenticationEnabled: false,
    sessionManagementEnabled: false,
    authorizationEnabled: false,
    workspaceAccessEnabled: false,
    administrationAccessEnabled: false
});

export function isKnownAuthRoute(route) {
    return (
        typeof route === "string" &&
        Object.values(AUTH_ROUTES).includes(route)
    );
}

export function resolveAuthRoute(route) {
    return isKnownAuthRoute(route)
        ? route
        : AUTH_ROUTES.LOGIN;
}

export function getAuthRoute(key) {
    if (
        typeof key !== "string" ||
        !Object.hasOwn(AUTH_ROUTES, key)
    ) {
        return null;
    }

    return AUTH_ROUTES[key];
}

export function getAuthIntegrationStatus() {
    return {
        ...AUTH_INTEGRATION_CONFIG
    };
}

export function isProtectedAccessAvailable() {
    return false;
}
