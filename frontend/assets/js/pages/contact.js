
/**
 * EmpresaD1 — Contact Page Controller
 *
 * Local validation only.
 * No network requests or persistent storage.
 */

import {
    initializeCorporatePage
} from "../core/corporate-layout.js";

import {
    CONTACT_LIMITS,
    validateContact
} from "../modules/corporate/contact.js";

initializeCorporatePage({
    activePage: "contact",

    breadcrumbs: [
        {
            label: "Inicio",
            path: "/public/index.html"
        },
        {
            label: "Contacto"
        }
    ]
});

const form = document.getElementById("contact-form");
const fieldset = document.getElementById("contact-fields");
const counter = document.getElementById("contact-counter");

const statusMessage = document.getElementById(
    "contact-status-message"
);

const fields = {
    name: document.getElementById("contact-name"),
    company: document.getElementById("contact-company"),
    email: document.getElementById("contact-email"),
    reason: document.getElementById("contact-reason"),
    message: document.getElementById("contact-message")
};

const errorElements = Object.fromEntries(
    Object.keys(fields).map((key) => [
        key,
        document.getElementById(`contact-${key}-error`)
    ])
);

function readForm() {
    return Object.fromEntries(
        Object.entries(fields).map(([key, field]) => [
            key,
            field.value
        ])
    );
}

function setFieldError(key, message = "") {
    const field = fields[key];
    const error = errorElements[key];

    field.classList.toggle(
        "is-invalid",
        Boolean(message)
    );

    if (message) {
        field.setAttribute("aria-invalid", "true");
    } else {
        field.removeAttribute("aria-invalid");
    }

    error.textContent = message;
}

function clearErrors() {
    Object.keys(fields).forEach((key) => {
        setFieldError(key);
    });
}

function updateCounter() {
    counter.textContent =
        `${fields.message.value.length} / ` +
        `${CONTACT_LIMITS.messageMax} caracteres`;
}

function clearStatus() {
    statusMessage.hidden = true;
    statusMessage.textContent = "";
    statusMessage.className = "mb-0";
}

function showStatus(message, type) {
    statusMessage.className =
        type === "success"
            ? "alert alert-success mb-0"
            : "alert alert-danger mb-0";

    statusMessage.hidden = false;
    statusMessage.textContent = message;
}

function handleSubmit(event) {
    event.preventDefault();

    clearErrors();
    clearStatus();

    const result = validateContact(readForm());

    if (!result.valid) {
        Object.entries(result.errors).forEach(
            ([key, message]) => {
                setFieldError(key, message);
            }
        );

        showStatus(
            "Revisa los campos indicados antes de continuar.",
            "error"
        );

        const firstInvalidField = Object.keys(fields).find(
            (key) => Object.hasOwn(result.errors, key)
        );

        if (firstInvalidField) {
            fields[firstInvalidField].focus();
        }

        return;
    }

    showStatus(
        "Validación correcta. No se ha enviado ni almacenado ninguna consulta.",
        "success"
    );
}

function handleReset(event) {
    event.preventDefault();

    Object.values(fields).forEach((field) => {
        field.value = "";
    });

    clearErrors();
    clearStatus();
    updateCounter();

    fields.name.focus();
}

function initializeContact() {
    const requiredElements = [
        form,
        fieldset,
        counter,
        statusMessage,
        ...Object.values(fields),
        ...Object.values(errorElements)
    ];

    if (requiredElements.some((element) => !element)) {
        throw new Error(
            "Required contact form elements are missing."
        );
    }

    form.addEventListener("submit", handleSubmit);
    form.addEventListener("reset", handleReset);

    Object.entries(fields).forEach(([key, field]) => {
        const eventName =
            field.tagName === "SELECT"
                ? "change"
                : "input";

        field.addEventListener(eventName, () => {
            clearStatus();

            if (field.hasAttribute("aria-invalid")) {
                const result = validateContact(readForm());

                setFieldError(
                    key,
                    result.errors[key] ?? ""
                );
            }

            if (key === "message") {
                updateCounter();
            }
        });
    });

    updateCounter();

    fieldset.disabled = false;
}

initializeContact();
