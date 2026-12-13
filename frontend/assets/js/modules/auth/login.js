
export function normalizeEmail(value) {
    if (typeof value !== "string") {
        return "";
    }

    return value.trim().toLowerCase();
}

export function isValidEmail(value) {
    const email = normalizeEmail(value);

    if (!email || email.length > 254) {
        return false;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateLogin(data) {
    const errors = {};

    const email = normalizeEmail(data?.email);
    const password = data?.password;

    if (!email) {
        errors.email = "Introduce tu correo electrónico.";
    } else if (!isValidEmail(email)) {
        errors.email = "Introduce un correo electrónico válido.";
    }

    if (typeof password !== "string" || password.length === 0) {
        errors.password = "Introduce tu contraseña.";
    } else if (password.length > 128) {
        errors.password = "La contraseña supera el límite permitido.";
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors
    };
}
