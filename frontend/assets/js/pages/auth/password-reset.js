import {
    requestPasswordResetDemo
} from "../../modules/auth/password-reset.js";

function initializePasswordReset() {
    const request = document.getElementById("reset-request");
    const form = document.getElementById("reset-form");
    const fields = document.getElementById("reset-fields");
    const email = document.getElementById("reset-email");
    const error = document.getElementById("reset-email-error");
    const result = document.getElementById("reset-result");
    const resultTitle = document.getElementById("reset-result-title");
    const resultMessage = document.getElementById("reset-result-message");
    const retry = document.getElementById("reset-retry");

    if (![
        request,
        form,
        fields,
        email,
        error,
        result,
        resultTitle,
        resultMessage,
        retry
    ].every(Boolean)) {
        return;
    }

    function showError(message = "") {
        error.textContent = message;

        email.classList.toggle(
            "is-invalid",
            Boolean(message)
        );

        if (message) {
            email.setAttribute("aria-invalid", "true");
        } else {
            email.removeAttribute("aria-invalid");
        }
    }

    function showRequest(moveFocus = false) {
        form.reset();
        email.value = "";

        showError();

        resultMessage.textContent = "";

        result.hidden = true;
        request.hidden = false;

        fields.disabled = false;
        retry.disabled = true;

        if (moveFocus) {
            email.focus();
        }
    }

    function showResult(message) {
        email.value = "";

        showError();

        fields.disabled = true;
        request.hidden = true;

        resultMessage.textContent = message;

        result.hidden = false;
        retry.disabled = false;

        resultTitle.focus();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const response = requestPasswordResetDemo(
            email.value
        );

        if (!response.valid) {
            showError(response.error);
            email.focus();
            return;
        }

        showResult(response.message);
    });

    email.addEventListener("input", () => {
        showError();
    });

    retry.addEventListener("click", () => {
        showRequest(true);
    });

    window.addEventListener("pagehide", () => {
        showRequest(false);
    });

    showRequest(false);
}

initializePasswordReset();
