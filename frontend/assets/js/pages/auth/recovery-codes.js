
import {
    RECOVERY_CONFIG,
    getRecoveryDisplayCodes,
    buildRecoveryCopyText,
    buildRecoveryDownload,
    canConfirmRecovery,
    confirmRecoveryBackup
} from "../../modules/auth/recovery-codes.js";

function initializeRecoveryCodes() {
    const grid = document.getElementById("recovery-grid");
    const count = document.getElementById("recovery-count");
    const toggle = document.getElementById("recovery-toggle");
    const copy = document.getElementById("recovery-copy");
    const download = document.getElementById(
        "recovery-download"
    );
    const confirmation = document.getElementById(
        "recovery-confirmation"
    );
    const continueButton = document.getElementById(
        "recovery-continue"
    );
    const feedback = document.getElementById(
        "recovery-feedback"
    );

    if (![
        grid,
        count,
        toggle,
        copy,
        download,
        confirmation,
        continueButton,
        feedback
    ].every(Boolean)) {
        return;
    }

    let visible = false;
    let backupCompleted = false;
    let lifecycleVersion = 0;

    function showFeedback(message, variant = "info") {
        feedback.className = `alert alert-${variant} mb-0`;
        feedback.textContent = message;
        feedback.hidden = false;
    }

    function hideFeedback() {
        feedback.textContent = "";
        feedback.hidden = true;
    }

    function renderCodes() {
        const fragment = document.createDocumentFragment();

        getRecoveryDisplayCodes(visible).forEach(
            (code, index) => {
                const item = document.createElement("span");

                item.className = "ed-recovery-code";
                item.setAttribute("role", "listitem");
                item.textContent = code;

                if (!visible) {
                    item.setAttribute(
                        "aria-label",
                        `Código ${index + 1} oculto`
                    );
                }

                fragment.append(item);
            }
        );

        grid.replaceChildren(fragment);

        toggle.textContent = visible
            ? "Ocultar códigos"
            : "Mostrar códigos";

        toggle.setAttribute(
            "aria-expanded",
            String(visible)
        );

        count.textContent =
            `${RECOVERY_CONFIG.count} códigos ficticios`;
    }

    function updateConfirmation() {
        confirmation.disabled = !backupCompleted;

        continueButton.disabled = !canConfirmRecovery({
            acknowledged: confirmation.checked,
            backupCompleted
        });
    }

    function markBackupCompleted() {
        backupCompleted = true;
        updateConfirmation();
    }

    toggle.addEventListener("click", () => {
        visible = !visible;
        renderCodes();
    });

    copy.addEventListener("click", async () => {
        const currentVersion = lifecycleVersion;

        if (!navigator.clipboard?.writeText) {
            showFeedback(
                "El portapapeles no está disponible. " +
                "Utiliza la opción de descarga.",
                "warning"
            );

            return;
        }

        copy.disabled = true;

        try {
            await navigator.clipboard.writeText(
                buildRecoveryCopyText()
            );

            if (currentVersion !== lifecycleVersion) {
                return;
            }

            markBackupCompleted();

            showFeedback(
                "Códigos ficticios copiados. " +
                "Guárdalos en una ubicación segura."
            );
        } catch {
            if (currentVersion === lifecycleVersion) {
                showFeedback(
                    "No se pudo acceder al portapapeles. " +
                    "Utiliza la opción de descarga.",
                    "warning"
                );
            }
        } finally {
            copy.disabled = false;
        }
    });

    download.addEventListener("click", () => {
        let url = null;
        let link = null;

        try {
            const file = buildRecoveryDownload();

            const blob = new Blob(
                [file.content],
                { type: file.mimeType }
            );

            url = URL.createObjectURL(blob);

            link = document.createElement("a");
            link.href = url;
            link.download = file.filename;

            document.body.append(link);
            link.click();

            markBackupCompleted();

            showFeedback(
                "Descarga de demostración solicitada. " +
                "Comprueba que has guardado el archivo."
            );
        } catch {
            showFeedback(
                "No se pudo preparar la descarga.",
                "warning"
            );
        } finally {
            link?.remove();

            if (url) {
                const temporaryUrl = url;

                window.setTimeout(() => {
                    URL.revokeObjectURL(temporaryUrl);
                }, 1000);
            }
        }
    });

    confirmation.addEventListener("change", () => {
        updateConfirmation();
        hideFeedback();
    });

    continueButton.addEventListener("click", () => {
        const result = confirmRecoveryBackup({
            acknowledged: confirmation.checked,
            backupCompleted
        });

        if (!result.confirmed) {
            showFeedback(result.message, "warning");
            return;
        }

        visible = false;
        backupCompleted = false;
        confirmation.checked = false;

        renderCodes();
        updateConfirmation();
        showFeedback(result.message);
    });

    window.addEventListener("pagehide", () => {
        lifecycleVersion += 1;

        visible = false;
        backupCompleted = false;
        confirmation.checked = false;

        renderCodes();
        updateConfirmation();
        hideFeedback();
    });

    confirmation.checked = false;

    renderCodes();
    updateConfirmation();

    toggle.disabled = false;
    copy.disabled = false;
    download.disabled = false;
}

initializeRecoveryCodes();
