
/**
 * EmpresaD1 — Toast Component
 */

const variants = Object.freeze({
    success: {
        icon: "bi-check-circle-fill",
        title: "Operación completada",
        style: "text-bg-success"
    },
    warning: {
        icon: "bi-exclamation-triangle-fill",
        title: "Advertencia",
        style: "text-bg-warning"
    },
    danger: {
        icon: "bi-x-circle-fill",
        title: "Error",
        style: "text-bg-danger"
    },
    info: {
        icon: "bi-info-circle-fill",
        title: "Información",
        style: "text-bg-primary"
    }
});

function getContainer(urgent) {
    const id = urgent
        ? "ed-toast-urgent"
        : "ed-toast-container";

    let container = document.getElementById(id);

    if (!container) {
        container = document.createElement("div");
        container.id = id;

        container.className = urgent
            ? "toast-container position-fixed top-0 end-0 p-3"
            : "toast-container position-fixed bottom-0 end-0 p-3";

        container.setAttribute(
            "aria-live",
            urgent ? "assertive" : "polite"
        );

        container.setAttribute("aria-atomic", "false");

        document.body.append(container);
    }

    return container;
}

export function showToast(message, type = "info") {
    const variant = Object.hasOwn(variants, type)
        ? variants[type]
        : variants.info;

    if (!window.bootstrap?.Toast) {
        throw new Error("Bootstrap Toast is unavailable.");
    }

    const urgent = type === "danger";
    const container = getContainer(urgent);

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("aria-atomic", "true");

    const header = document.createElement("div");
    header.className = "toast-header";

    const icon = document.createElement("i");
    icon.className = `bi ${variant.icon} me-2`;
    icon.setAttribute("aria-hidden", "true");

    const title = document.createElement("strong");
    title.className = "me-auto";
    title.textContent = variant.title;

    const close = document.createElement("button");
    close.type = "button";
    close.className = "btn-close";
    close.setAttribute("data-bs-dismiss", "toast");
    close.setAttribute("aria-label", "Cerrar notificación");

    const body = document.createElement("div");
    body.className = "toast-body";
    body.textContent = String(message);

    header.append(icon, title, close);
    toast.append(header, body);
    container.append(toast);

    const instance = new window.bootstrap.Toast(toast, {
        autohide: type !== "danger" && type !== "warning",
        delay: 8000
    });

    toast.addEventListener(
        "hidden.bs.toast",
        () => {
            instance.dispose();
            toast.remove();
        },
        { once: true }
    );

    instance.show();

    return instance;
}

export function initializeToastContainers() {
    getContainer(false);
    getContainer(true);
}
