/**
 * EmpresaD1 — Login Page Controller
 */

import {
    validateLogin
} from "../../modules/auth/login.js";

import {
    AUTH_ROUTES
} from "../../core/auth-routes.js";

function initializeLogin() {
    const form = document.getElementById("login-form");
    const fields = document.getElementById("login-fields");
    const email = document.getElementById("login-email");
    const password = document.getElementById("login-password");
    const toggle = document.getElementById("password-toggle");
    const forgot = document.getElementById("forgot-password");
    const feedback = document.getElementById("login-feedback");

    const emailError = document.getElementById("email-error");

    const passwordError = document.getElementById(
        "password-error"
    );

    if (![
        form,
        fields,
        email,
        password,
        toggle,
        forgot,
        feedback,
        emailError,
        passwordError
    ].every(Boolean)) {
        return;
    }

    function showFieldError(input, element, message = "") {
        element.textContent = message;

        input.classList.toggle(
            "is-invalid",
            Boolean(message)
        );

        if (message) {
            input.setAttribute("aria-invalid", "true");
        } else {
            input.removeAttribute("aria-invalid");
        }
    }

    function showFeedback(message) {
        feedback.textContent = message;
        feedback.hidden = false;
    }

    function hideFeedback() {
        feedback.textContent = "";
        feedback.hidden = true;
    }

    function setPasswordVisibility(visible) {
        password.type = visible ? "text" : "password";

        toggle.setAttribute(
            "aria-pressed",
            String(visible)
        );

        toggle.setAttribute(
            "aria-label",
            visible
                ? "Ocultar contraseña"
                : "Mostrar contraseña"
        );

        const icon = toggle.querySelector("i");

        if (icon) {
            icon.className = visible
                ? "bi bi-eye-slash"
                : "bi bi-eye";
        }
    }

    function resetSensitiveFields() {
        email.value = "";
        password.value = "";

        setPasswordVisibility(false);

        showFieldError(email, emailError);
        showFieldError(password, passwordError);

        hideFeedback();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        hideFeedback();

        const result = validateLogin({
            email: email.value,
            password: password.value
        });

        showFieldError(
            email,
            emailError,
            result.errors.email
        );

        showFieldError(
            password,
            passwordError,
            result.errors.password
        );

        if (!result.valid) {
            if (result.errors.email) {
                email.focus();
            } else {
                password.focus();
            }

            return;
        }

        password.value = "";

        setPasswordVisibility(false);

        showFeedback(
            "Validación local completada. " +
            "No se han enviado credenciales. " +
            "La autenticación real todavía no está disponible."
        );
    });

    email.addEventListener("input", () => {
        showFieldError(email, emailError);
        hideFeedback();
    });

    password.addEventListener("input", () => {
        showFieldError(password, passwordError);
        hideFeedback();
    });

    toggle.addEventListener("click", () => {
        setPasswordVisibility(
            password.type === "password"
        );
    });

    forgot.setAttribute(
        "href",
        AUTH_ROUTES.PASSWORD_RESET
    );

    forgot.addEventListener("click", () => {
        resetSensitiveFields();
    });

    window.addEventListener("pagehide", () => {
        resetSensitiveFields();
    });

    fields.disabled = false;
}

initializeLogin();
