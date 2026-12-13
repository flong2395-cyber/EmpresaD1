import {
    AUTH_ROUTES
} from "../../core/auth-routes.js";

export const DEMO_CATEGORIES = Object.freeze({
    ALL: "all",
    IDENTITY: "identity",
    RECOVERY: "recovery",
    STATUS: "status"
});

export const DEMO_CONFIG = Object.freeze({
    mode: "demonstration",
    productionAvailable: false,
    authenticationEnabled: false,
    protectedAccessEnabled: false
});

const SCREENS = Object.freeze([
    Object.freeze({
        id: "login",
        reference: "E01",
        title: "Inicio de sesión",
        description:
            "Identificación mediante correo y contraseña.",
        category: DEMO_CATEGORIES.IDENTITY,
        icon: "bi-box-arrow-in-right",
        href: AUTH_ROUTES.LOGIN
    }),

    Object.freeze({
        id: "mfa-verify",
        reference: "E02",
        title: "Verificación MFA",
        description:
            "Introducción del código temporal TOTP.",
        category: DEMO_CATEGORIES.IDENTITY,
        icon: "bi-shield-check",
        href: AUTH_ROUTES.MFA_VERIFY
    }),

    Object.freeze({
        id: "mfa-setup",
        reference: "E03",
        title: "Configuración MFA",
        description:
            "Vinculación inicial del autenticador.",
        category: DEMO_CATEGORIES.IDENTITY,
        icon: "bi-phone",
        href: AUTH_ROUTES.MFA_SETUP
    }),

    Object.freeze({
        id: "recovery-codes",
        reference: "E04",
        title: "Códigos de recuperación",
        description:
            "Visualización y respaldo de códigos ficticios.",
        category: DEMO_CATEGORIES.RECOVERY,
        icon: "bi-key",
        href: AUTH_ROUTES.RECOVERY_CODES
    }),

    Object.freeze({
        id: "password-reset",
        reference: "E05",
        title: "Restablecer contraseña",
        description:
            "Solicitud de recuperación de acceso.",
        category: DEMO_CATEGORIES.RECOVERY,
        icon: "bi-envelope",
        href: AUTH_ROUTES.PASSWORD_RESET
    }),

    Object.freeze({
        id: "password-reset-confirm",
        reference: "E06",
        title: "Nueva contraseña",
        description:
            "Establecimiento de una nueva contraseña.",
        category: DEMO_CATEGORIES.RECOVERY,
        icon: "bi-lock",
        href: AUTH_ROUTES.PASSWORD_RESET_CONFIRM
    }),

    Object.freeze({
        id: "session-expired",
        reference: "E07-A",
        title: "Sesión expirada",
        description:
            "Información sobre la expiración de sesión.",
        category: DEMO_CATEGORIES.STATUS,
        icon: "bi-clock-history",
        href: AUTH_ROUTES.SESSION_EXPIRED
    }),

    Object.freeze({
        id: "access-denied",
        reference: "E07-B",
        title: "Acceso denegado",
        description:
            "Información sobre restricciones de acceso.",
        category: DEMO_CATEGORIES.STATUS,
        icon: "bi-shield-exclamation",
        href: AUTH_ROUTES.ACCESS_DENIED
    })
]);

export function isKnownDemoCategory(value) {
    return (
        typeof value === "string" &&
        Object.values(DEMO_CATEGORIES).includes(value)
    );
}

export function getDemoScreens(
    category = DEMO_CATEGORIES.ALL
) {
    if (!isKnownDemoCategory(category)) {
        return [];
    }

    return SCREENS
        .filter(screen =>
            category === DEMO_CATEGORIES.ALL ||
            screen.category === category
        )
        .map(screen => ({ ...screen }));
}

export function getDemoScreen(id) {
    if (typeof id !== "string") {
        return null;
    }

    const screen = SCREENS.find(
        item => item.id === id
    );

    return screen ? { ...screen } : null;
}

export function getDemoDestination(id) {
    return getDemoScreen(id)?.href ?? null;
}

export function getDemoSummary() {
    return {
        total: SCREENS.length,
        identity: getDemoScreens(
            DEMO_CATEGORIES.IDENTITY
        ).length,
        recovery: getDemoScreens(
            DEMO_CATEGORIES.RECOVERY
        ).length,
        status: getDemoScreens(
            DEMO_CATEGORIES.STATUS
        ).length
    };
}
