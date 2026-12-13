/**
 * EmpresaD1 — MFA Verification Controller
 */

import {
    validateMfaCode
} from "../../modules/auth/mfa.js";

function initializeMfaVerification() {
    const form = document.getElementById("mfa-form");
    const fields = document.getElementById("mfa-fields");
    const input = document.getElementById("mfa-code");
    const error = document.getElementById("mfa-error");
    const feedback = document.getElementById("mfa-feedback");
    const recovery = document.getElementById("mfa-recovery");

    if (![
        form,
        fields,
        input,
        error,
        feedback,
        recovery
    ].every(Boolean)) {
        return;
    }

    function showError(message = "") {
        error.textContent = message;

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

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        hideFeedback();

        const result = validateMfaCode(input.value);

        showError(result.error);

        if (!result.valid) {
            input.focus();
            return;
        }

        input.value = "";

        showFeedback(
            "Formato del código validado correctamente. " +
            "No se ha enviado ni verificado ningún código " +
            "de autenticación. No se ha iniciado sesión."
        );
    });

    input.addEventListener("input", () => {
        showError();
        hideFeedback();
    });

    recovery.addEventListener("click", () => {
        input.value = "";

        showError();

        showFeedback(
            "La autenticación mediante códigos de " +
            "recuperación todavía no está habilitada. " +
            "Esta función requiere la integración segura " +
            "con el servidor."
        );
    });

    window.addEventListener("pagehide", () => {
        input.value = "";

        showError();
        hideFeedback();
    });

    fields.disabled = false;
    recovery.disabled = false;
}

initializeMfaVerification();
