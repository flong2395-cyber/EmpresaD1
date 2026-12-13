import {
    AUTH_ROUTES
} from "../../core/auth-routes.js";

export const ACCESS_STATUS = Object.freeze({
    SESSION_EXPIRED: "SESSION_EXPIRED",
    ACCESS_DENIED: "ACCESS_DENIED"
});

export const ACCESS_ROUTES = Object.freeze({
    LOGIN: AUTH_ROUTES.LOGIN,
    PUBLIC_HOME: AUTH_ROUTES.PUBLIC_HOME,
    SESSION_EXPIRED: AUTH_ROUTES.SESSION_EXPIRED,
    ACCESS_DENIED: AUTH_ROUTES.ACCESS_DENIED
});

export const ACCESS_STATUS_CONFIG = Object.freeze({
    mode: "demonstration",
    idleTimeoutMinutes: 30,
    absoluteTimeoutHours: 12,
    realSessionManagement: false,
    realAuthorization: false
});

const STATUS_DEFINITIONS = Object.freeze({
    [ACCESS_STATUS.SESSION_EXPIRED]: Object.freeze({
        code: ACCESS_STATUS.SESSION_EXPIRED,
        title: "Tu sesión ha expirado",
        description: (
            "Por motivos de seguridad, debes volver " +
            "a iniciar sesión para continuar utilizando " +
            "el portal corporativo."
        ),
        notice: (
            "Volver a autenticarte permite restablecer " +
            "el acceso cuando el servicio esté habilitado."
        ),
        icon: "bi-clock-history",
        primaryLabel: "Volver a iniciar sesión",
        primaryHref: ACCESS_ROUTES.LOGIN,
        secondaryLabel: "Volver a la web corporativa",
        secondaryHref: ACCESS_ROUTES.PUBLIC_HOME,
        pageHref: ACCESS_ROUTES.SESSION_EXPIRED,
        requiresAuthentication: true,
        permissionDenied: false
    }),

    [ACCESS_STATUS.ACCESS_DENIED]: Object.freeze({
        code: ACCESS_STATUS.ACCESS_DENIED,
        title: "Acceso denegado",
        description: (
            "No dispones de los permisos necesarios " +
            "para acceder a este recurso."
        ),
        notice: (
            "Si necesitas acceso, contacta con el " +
            "responsable autorizado de tu organización. " +
            "Los permisos no pueden modificarse desde " +
            "esta página."
        ),
        icon: "bi-shield-exclamation",
        primaryLabel: "Ir al inicio de sesión",
        primaryHref: ACCESS_ROUTES.LOGIN,
        secondaryLabel: "Volver a la web corporativa",
        secondaryHref: ACCESS_ROUTES.PUBLIC_HOME,
        pageHref: ACCESS_ROUTES.ACCESS_DENIED,
        requiresAuthentication: false,
        permissionDenied: true
    })
});

export function isKnownAccessStatus(value) {
    return (
        typeof value === "string" &&
        Object.hasOwn(STATUS_DEFINITIONS, value)
    );
}

export function normalizeAccessStatus(value) {
    return isKnownAccessStatus(value)
        ? value
        : ACCESS_STATUS.ACCESS_DENIED;
}

export function getAccessStatusDefinition(value) {
    const status = normalizeAccessStatus(value);

    return {
        ...STATUS_DEFINITIONS[status]
    };
}

export function getAccessStatusRoute(value) {
    return getAccessStatusDefinition(value).pageHref;
}

export function isAllowedAccessRoute(value) {
    return (
        typeof value === "string" &&
        Object.values(ACCESS_ROUTES).includes(value)
    );
}

export function resolveAccessRoute(value) {
    return isAllowedAccessRoute(value)
        ? value
        : ACCESS_ROUTES.PUBLIC_HOME;
}

export function classifyAccessError(problem) {
    if (
        problem === null ||
        typeof problem !== "object" ||
        Array.isArray(problem)
    ) {
        return null;
    }

    if (!Object.hasOwn(problem, "code")) {
        return null;
    }

    switch (problem.code) {
        case "SESSION_EXPIRED":
        case "AUTHENTICATION_REQUIRED":
            return ACCESS_STATUS.SESSION_EXPIRED;

        case "ACCESS_DENIED":
        case "PERMISSION_DENIED":
            return ACCESS_STATUS.ACCESS_DENIED;

        default:
            return null;
    }
}

export function createAccessStatusDemo(value) {
    const definition = getAccessStatusDefinition(value);

    return {
        ...definition,
        demonstration: true,
        sessionChecked: false,
        sessionRevoked: false,
        permissionsChecked: false,
        permissionsChanged: false,
        authenticated: false
    };
}
