
export const PASSWORD_RESET_CONFIG = Object.freeze({
    mode: "demonstration",
    maxEmailLength: 254,
    tokenLifetimeMinutes: 15,
    deliveryAvailable: false
});

export const RESET_GENERIC_MESSAGE = (
    "Si existe una cuenta asociada a la dirección " +
    "indicada, recibirás instrucciones para restablecer " +
    "tu contraseña cuando el servicio esté habilitado. " +
    "Demostración: no se ha enviado ningún correo electrónico."
);

export function normalizeResetEmail(value) {
    return typeof value === "string"
        ? value.trim()
        : "";
}

export function validateResetEmail(value) {
    const email = normalizeResetEmail(value);

    if (!email) {
        return {
            valid: false,
            error: "Introduce tu correo electrónico."
        };
    }

    if (
        email.length >
        PASSWORD_RESET_CONFIG.maxEmailLength
    ) {
        return {
            valid: false,
            error: (
                "El correo electrónico no puede superar " +
                "los 254 caracteres."
            )
        };
    }

    const parts = email.split("@");

    if (parts.length !== 2) {
        return {
            valid: false,
            error: "Introduce un correo electrónico válido."
        };
    }

    const [localPart, domain] = parts;

    const localPattern =
        /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/;

    const domainPattern =
        /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

    const valid = (
        localPart.length <= 64 &&
        localPattern.test(localPart) &&
        !localPart.startsWith(".") &&
        !localPart.endsWith(".") &&
        !localPart.includes("..") &&
        domainPattern.test(domain)
    );

    return {
        valid,
        error: valid
            ? ""
            : "Introduce un correo electrónico válido."
    };
}

export function requestPasswordResetDemo(value) {
    const validation = validateResetEmail(value);

    return {
        valid: validation.valid,
        error: validation.error,
        accepted: validation.valid,
        delivered: false,
        authenticated: false,
        passwordChanged: false,
        message: validation.valid
            ? RESET_GENERIC_MESSAGE
            : ""
    };
}
