
/**
 * EmpresaD1 — Confirmation Modal
 */

let activeModal = false;

export function confirmAction({
    title = "Confirmar acción",
    message = "¿Deseas continuar?",
    confirmText = "Confirmar",
    destructive = false
} = {}) {
    if (activeModal) {
        return Promise.resolve(false);
    }

    if (!window.bootstrap?.Modal) {
        return Promise.reject(
            new Error("Bootstrap Modal is unavailable.")
        );
    }

    activeModal = true;

    return new Promise((resolve) => {
        let confirmed = false;
        const previousFocus = document.activeElement;

        const modal = document.createElement("div");
        modal.className = "modal fade";
        modal.tabIndex = -1;
        modal.setAttribute(
            "aria-labelledby",
            "ed-confirm-title"
        );
        modal.setAttribute(
            "aria-describedby",
            "ed-confirm-message"
        );

        // Static, trusted markup only.
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title fs-5"
                            id="ed-confirm-title"></h2>

                        <button type="button"
                                class="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Cerrar"></button>
                    </div>

                    <div class="modal-body">
                        <p id="ed-confirm-message"
                           class="mb-0"></p>
                    </div>

                    <div class="modal-footer">
                        <button type="button"
                                class="btn btn-secondary"
                                data-bs-dismiss="modal"
                                data-action="cancel">
                            Cancelar
                        </button>

                        <button type="button"
                                data-action="confirm">
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.querySelector("#ed-confirm-title")
            .textContent = String(title);

        modal.querySelector("#ed-confirm-message")
            .textContent = String(message);

        const confirmButton = modal.querySelector(
            '[data-action="confirm"]'
        );

        confirmButton.textContent = String(confirmText);

        confirmButton.className = destructive
            ? "btn btn-danger"
            : "btn btn-primary";

        document.body.append(modal);

        const instance = new window.bootstrap.Modal(modal);

        confirmButton.addEventListener("click", () => {
            confirmed = true;
            instance.hide();
        });

        modal.addEventListener(
            "shown.bs.modal",
            () => {
                modal.querySelector('[data-action="cancel"]')
                    .focus();
            },
            { once: true }
        );

        modal.addEventListener(
            "hidden.bs.modal",
            () => {
                instance.dispose();
                modal.remove();
                activeModal = false;

                if (previousFocus instanceof HTMLElement) {
                    previousFocus.focus();
                }

                resolve(confirmed);
            },
            { once: true }
        );

        instance.show();
    });
}
