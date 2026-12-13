
export const MFA_CODE_LENGTH = 6;

export function normalizeMfaCode(value) {
    if (typeof value !== "string") {
        return "";
    }

    return value.trim();
}

export function isValidMfaCode(value) {
    const code = normalizeMfaCode(value);

    return /^[0-9]{6}$/.test(code);
}

export function validateMfaCode(value) {
    const code = normalizeMfaCode(value);

    if (!code) {
        return {
            valid: false,
            error: "Introduce el código de verificación."
        };
    }

    if (!isValidMfaCode(code)) {
        return {
            valid: false,
            error: "Introduce exactamente seis dígitos."
        };
    }

    return {
        valid: true,
        error: ""
    };
}
