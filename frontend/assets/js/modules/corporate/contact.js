
/**
 * EmpresaD1 — Contact Form Validation
 */

export const CONTACT_LIMITS = Object.freeze({
    nameMin: 2,
    nameMax: 100,
    companyMax: 150,
    emailMax: 254,
    messageMin: 20,
    messageMax: 2000
});

export const contactReasons = Object.freeze([
    "general",
    "commercial",
    "distribution",
    "supplier",
    "other"
]);

function normalizeText(value) {
    return typeof value === "string"
        ? value.trim()
        : "";
}

export function normalizeContactData(data = {}) {
    const source =
        data && typeof data === "object"
            ? data
            : {};

    return {
        name: normalizeText(source.name),
        company: normalizeText(source.company),
        email: normalizeText(source.email),
        reason: normalizeText(source.reason),
        message: normalizeText(source.message)
    };
}

export function isValidEmail(value) {
    if (typeof value !== "string") {
        return false;
    }

    const email = value.trim();

    if (
        email.length === 0 ||
        email.length > CONTACT_LIMITS.emailMax
    ) {
        return false;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email);
}

export function validateContact(data = {}) {
    const values = normalizeContactData(data);
    const errors = {};

    if (
        values.name.length < CONTACT_LIMITS.nameMin ||
        values.name.length > CONTACT_LIMITS.nameMax
    ) {
        errors.name =
            "Introduce un nombre de entre 2 y 100 caracteres.";
    }

    if (
        values.company.length >
        CONTACT_LIMITS.companyMax
    ) {
        errors.company =
            "El nombre de la empresa no puede superar 150 caracteres.";
    }

    if (!isValidEmail(values.email)) {
        errors.email =
            "Introduce un correo electrónico válido.";
    }

    if (!contactReasons.includes(values.reason)) {
        errors.reason =
            "Selecciona un motivo de consulta válido.";
    }

    if (
        values.message.length < CONTACT_LIMITS.messageMin ||
        values.message.length > CONTACT_LIMITS.messageMax
    ) {
        errors.message =
            "Introduce un mensaje de entre 20 y 2000 caracteres.";
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
        values
    };
}
