import {
    RESET_LINK_STATES,
    getPasswordRequirements,
    validateNewPassword,
    validatePasswordConfirmation,
    getPasswordStrength,
    getResetLinkState,
    canSubmitNewPassword,
    confirmPasswordResetDemo
} from "../../modules/auth/password-reset-confirm.js";

function initializePasswordConfirmation() {
    const elements = {
        selector: document.getElementById("password-demo-state"),
        form: document.getElementById("password-confirm-form"),
        fields: document.getElementById("password-fields"),
        password: document.getElementById("new-password"),
        confirmation: document.getElementById("confirm-password"),
        passwordToggle: document.getElementById("new-password-toggle"),
        confirmationToggle: document.getElementById("confirm-password-toggle"),
        error: document.getElementById("password-error"),
        match: document.getElementById("password-match-feedback"),
        strength: document.getElementById("password-strength"),
        strengthLabel: document.getElementById("password-strength-label"),
        requirementLength: document.getElementById("requirement-length"),
        requirementNumeric: document.getElementById("requirement-numeric"),
        requirementWhitespace: document.getElementById("requirement-whitespace"),
        submit: document.getElementById("password-submit"),
        formState: document.getElementById("password-form-state"),
        unavailableState: document.getElementById("password-unavailable-state"),
        unavailableTitle: document.getElementById("password-unavailable-title"),
        unavailableMessage: document.getElementById("password-unavailable-message"),
        completeState: document.getElementById("password-complete-state"),
        completeTitle: document.getElementById("password-complete-title"),
        completeMessage: document.getElementById("password-complete-message"),
        restart: document.getElementById("password-restart")
    };

    if (!Object.values(elements).every(Boolean)) {
        return;
    }

    let linkState = RESET_LINK_STATES.INVALID;

    function setVisibility(input, button, visible, label) {
        input.type = visible ? "text" : "password";

        button.setAttribute(
            "aria-pressed",
            String(visible)
        );

        button.setAttribute(
            "aria-label",
            `${visible ? "Ocultar" : "Mostrar"} ${label}`
        );

        const icon = button.querySelector("i");

        if (icon) {
            icon.className = visible
                ? "bi bi-eye-slash"
                : "bi bi-eye";
        }
    }

    function hidePasswords() {
        setVisibility(
            elements.password,
            elements.passwordToggle,
            false,
            "nueva contraseña"
        );

        setVisibility(
            elements.confirmation,
            elements.confirmationToggle,
            false,
            "confirmación de contraseña"
        );
    }

    function setRequirement(element, met) {
        element.dataset.met = String(met);

        const icon = element.querySelector("i");

        if (icon) {
            icon.className = met
                ? "bi bi-check-circle"
                : "bi bi-circle";
        }

        element.setAttribute(
            "aria-label",
            `${element.textContent.trim()}: ${
                met ? "cumplido" : "no cumplido"
            }`
        );
    }

    function updateValidation() {
        const password = elements.password.value;
        const confirmation = elements.confirmation.value;

        const validation = validateNewPassword(password);

        const matching = validatePasswordConfirmation(
            password,
            confirmation
        );

        const requirements = getPasswordRequirements(
            password
        );

        const strength = getPasswordStrength(password);

        setRequirement(
            elements.requirementLength,
            requirements.length
        );

        setRequirement(
            elements.requirementNumeric,
            requirements.nonNumeric
        );

        setRequirement(
            elements.requirementWhitespace,
            requirements.nonWhitespace
        );

        elements.strength.dataset.level = String(
            strength.level
        );

        elements.strengthLabel.textContent = strength.label;

        const passwordInvalid = (
            password.length > 0 &&
            !validation.valid
        );

        elements.password.classList.toggle(
            "is-invalid",
            passwordInvalid
        );

        elements.error.classList.toggle(
            "d-block",
            passwordInvalid
        );

        elements.error.textContent = passwordInvalid
            ? validation.error
            : "";

        if (passwordInvalid) {
            elements.password.setAttribute(
                "aria-invalid",
                "true"
            );
        } else {
            elements.password.removeAttribute(
                "aria-invalid"
            );
        }

        const hasConfirmation = confirmation.length > 0;

        elements.confirmation.classList.toggle(
            "is-invalid",
            hasConfirmation && !matching.valid
        );

        elements.confirmation.classList.toggle(
            "is-valid",
            hasConfirmation && matching.valid
        );

        if (hasConfirmation && !matching.valid) {
            elements.confirmation.setAttribute(
                "aria-invalid",
                "true"
            );
        } else {
            elements.confirmation.removeAttribute(
                "aria-invalid"
            );
        }

        elements.match.className = "form-text";

        if (!hasConfirmation) {
            elements.match.textContent = "";
        } else if (matching.valid) {
            elements.match.classList.add(
                "text-success"
            );

            elements.match.textContent =
                "Las contraseñas coinciden.";
        } else {
            elements.match.classList.add(
                "text-danger"
            );

            elements.match.textContent =
                matching.error;
        }

        elements.submit.disabled = !canSubmitNewPassword({
            password,
            confirmation,
            linkState
        });
    }

    function clearSensitiveFields() {
        elements.form.reset();

        elements.password.value = "";
        elements.confirmation.value = "";

        hidePasswords();
        updateValidation();
    }

    function showLinkState(value, moveFocus = false) {
        const result = getResetLinkState(value);

        linkState = result.state;

        elements.selector.value = result.state;

        clearSensitiveFields();

        elements.completeState.hidden = true;
        elements.completeMessage.textContent = "";
        elements.restart.disabled = true;

        elements.formState.hidden = !result.available;

        elements.unavailableState.hidden =
            result.available;

        elements.fields.disabled = !result.available;

        elements.unavailableTitle.textContent =
            result.title;

        elements.unavailableMessage.textContent =
            result.message;

        if (moveFocus) {
            if (result.available) {
                elements.password.focus();
            } else {
                elements.unavailableTitle.focus();
            }
        }
    }

    function showCompletion(message) {
        linkState = RESET_LINK_STATES.INVALID;

        clearSensitiveFields();

        elements.fields.disabled = true;
        elements.formState.hidden = true;
        elements.unavailableState.hidden = true;

        elements.completeMessage.textContent = message;
        elements.completeState.hidden = false;
        elements.restart.disabled = false;

        elements.completeTitle.focus();
    }

    elements.passwordToggle.addEventListener(
        "click",
        () => {
            setVisibility(
                elements.password,
                elements.passwordToggle,
                elements.password.type === "password",
                "nueva contraseña"
            );
        }
    );

    elements.confirmationToggle.addEventListener(
        "click",
        () => {
            setVisibility(
                elements.confirmation,
                elements.confirmationToggle,
                elements.confirmation.type === "password",
                "confirmación de contraseña"
            );
        }
    );

    elements.password.addEventListener(
        "input",
        updateValidation
    );

    elements.confirmation.addEventListener(
        "input",
        updateValidation
    );

    elements.selector.addEventListener(
        "change",
        () => {
            showLinkState(
                elements.selector.value,
                true
            );
        }
    );

    elements.form.addEventListener(
        "submit",
        event => {
            event.preventDefault();

            const result = confirmPasswordResetDemo({
                password: elements.password.value,
                confirmation: elements.confirmation.value,
                linkState
            });

            if (!result.accepted) {
                updateValidation();
                return;
            }

            showCompletion(result.message);
        }
    );

    elements.restart.addEventListener(
        "click",
        () => {
            showLinkState(
                RESET_LINK_STATES.VALID,
                true
            );
        }
    );

    window.addEventListener("pagehide", () => {
        showLinkState(
            RESET_LINK_STATES.VALID,
            false
        );
    });

    elements.selector.disabled = false;

    showLinkState(
        RESET_LINK_STATES.VALID,
        false
    );
}

initializePasswordConfirmation();
