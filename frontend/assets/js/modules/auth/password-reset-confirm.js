export const PASSWORD_CONFIRM_CONFIG = Object.freeze({
    mode: "demonstration",
    minLength: 12,
    maxLength: 128,
    tokenLifetimeMinutes: 15,
    passwordChangeAvailable: false
});

export const RESET_LINK_STATES = Object.freeze({
    VALID: "valid",
    INVALID: "invalid",
    EXPIRED: "expired"
});

export function getPasswordLength(value) {
    return typeof value === "string"
        ? Array.from(value).length
        : 0;
}

export function getPasswordRequirements(value) {
    const password = typeof value === "string"
        ? value
        : "";

    const length = getPasswordLength(password);

    return {
        length:
            length >= PASSWORD_CONFIRM_CONFIG.minLength &&
            length <= PASSWORD_CONFIRM_CONFIG.maxLength,

        nonNumeric:
            password.length > 0 &&
            !/^\p{Decimal_Number}+$/u.test(password),

        nonWhitespace:
            password.trim().length > 0
    };
}

export function validateNewPassword(value) {
    const requirements = getPasswordRequirements(value);

    const valid = Object.values(requirements)
        .every(result => result === true);

    let error = "";

    if (!requirements.length) {
        error = (
            "La contraseña debe tener entre " +
            "12 y 128 caracteres."
        );
    } else if (!requirements.nonWhitespace) {
        error = (
            "La contraseña no puede contener " +
            "únicamente espacios."
        );
    } else if (!requirements.nonNumeric) {
        error = (
            "La contraseña no puede ser " +
            "exclusivamente numérica."
        );
    }

    return {
        valid,
        error,
        requirements
    };
}

export function validatePasswordConfirmation(
    password,
    confirmation
) {
    const valid = (
        typeof password === "string" &&
        typeof confirmation === "string" &&
        password.length > 0 &&
        password === confirmation
    );

    return {
        valid,
        error: valid
            ? ""
            : "Las contraseñas deben coincidir."
    };
}

export function getPasswordStrength(value) {
    const length = getPasswordLength(value);

    if (length === 0) {
        return {
            level: 0,
            label: "Longitud: sin evaluar"
        };
    }

    if (!validateNewPassword(value).valid) {
        return {
            level: 1,
            label: "Requisitos básicos no cumplidos"
        };
    }

    if (length < 20) {
        return {
            level: 2,
            label: "Longitud adecuada"
        };
    }

    return {
        level: 3,
        label: "Longitud elevada"
    };
}

export function getResetLinkState(value) {
    switch (value) {
        case RESET_LINK_STATES.VALID:
            return {
                state: RESET_LINK_STATES.VALID,
                available: true,
                title: "",
                message: ""
            };

        case RESET_LINK_STATES.EXPIRED:
            return {
                state: RESET_LINK_STATES.EXPIRED,
                available: false,
                title: "Enlace expirado",
                message: (
                    "El enlace de recuperación ha expirado. " +
                    "Solicita uno nuevo para continuar."
                )
            };

        default:
            return {
                state: RESET_LINK_STATES.INVALID,
                available: false,
                title: "Enlace inválido",
                message: (
                    "El enlace de recuperación no es válido. " +
                    "Solicita uno nuevo para continuar."
                )
            };
    }
}

export function canSubmitNewPassword({
    password = "",
    confirmation = "",
    linkState = RESET_LINK_STATES.INVALID
} = {}) {
    return (
        getResetLinkState(linkState).available &&
        validateNewPassword(password).valid &&
        validatePasswordConfirmation(
            password,
            confirmation
        ).valid
    );
}

export function confirmPasswordResetDemo(input = {}) {
    const safeInput = (
        input !== null &&
        typeof input === "object" &&
        !Array.isArray(input)
    ) ? input : {};

    const accepted = canSubmitNewPassword(safeInput);

    return {
        accepted,
        authenticated: false,
        passwordChanged: false,
        mfaDisabled: false,
        tokenValidated: false,
        message: accepted
            ? (
                "Los requisitos de demostración se han " +
                "validado correctamente. No se ha realizado " +
                "ningún cambio real en tu cuenta."
            )
            : (
                "No se cumplen los requisitos necesarios " +
                "para completar la demostración."
            )
    };
}
