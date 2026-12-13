/**
 * EmpresaD1 - Workspace Demonstration Context
 *
 * This context is not an authenticated identity.
 */

const DEMO_USER = Object.freeze({
    id: "DEMO-USER-001",
    employeeNumber: "DEMO-0001",
    displayName: "Usuario de demostración",
    initials: "UD",
    email: "demo@example.com",
    department: "Producción",
    position: "Empleado",
    demonstration: true
});

const DEMO_ORGANIZATION = Object.freeze({
    name: "Empresa S.L.",
    workCenter: "Centro de demostración",
    department: "Producción"
});

export function getDemoUser() {
    return {
        ...DEMO_USER
    };
}

export function getDemoOrganization() {
    return {
        ...DEMO_ORGANIZATION
    };
}

export function getWorkspaceDemoContext() {
    return {
        mode: "demonstration",
        authenticated: false,
        authorized: false,
        sessionActive: false,
        protectedAccess: false,
        permissions: [],
        user: getDemoUser(),
        organization: getDemoOrganization()
    };
}

export function isDemoWorkspaceContext(context) {
    return Boolean(
        context &&
        typeof context === "object" &&
        context.mode === "demonstration" &&
        context.authenticated === false &&
        context.authorized === false &&
        context.sessionActive === false &&
        context.protectedAccess === false &&
        Array.isArray(context.permissions) &&
        context.permissions.length === 0 &&
        context.user?.demonstration === true
    );
}
