
import {
    validateMfaSetup,
    getMfaSetupFeedback
} from "../../modules/auth/mfa-setup.js";

function initializeMfaSetup() {
    const form = document.getElementById("setup-form");
    const fields = document.getElementById("setup-fields");
    const input = document.getElementById("setup-code");
    const error = document.getElementById("setup-error");
    const feedback = document.getElementById("setup-feedback");

    const manualToggle = document.getElementById("manual-toggle");
    const manualPanel = document.getElementById("manual-panel");

    if (![
        form,
        fields,
        input,
        error,
        feedback,
        manualToggle,
        manualPanel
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

    function setManualPanel(open) {
        manualPanel.hidden = !open;

        manualToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        manualToggle.textContent = open
            ? "Ocultar configuración manual"
            : "¿No puedes escanear el código?";
    }

    manualToggle.addEventListener("click", () => {
        setManualPanel(manualPanel.hidden);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        hideFeedback();

        const result = validateMfaSetup(input.value);

        showError(result.error);

        if (!result.valid) {
            input.focus();
            return;
        }

        input.value = "";

        showFeedback(
            getMfaSetupFeedback(result)
        );
    });

    input.addEventListener("input", () => {
        showError();
        hideFeedback();
    });

    window.addEventListener("pagehide", () => {
        input.value = "";
        showError();
        hideFeedback();
        setManualPanel(false);
    });

    setManualPanel(false);

    fields.disabled = false;
    manualToggle.disabled = false;
}

initializeMfaSetup();
