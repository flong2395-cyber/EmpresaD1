
/**
 * EmpresaD1 — Design System Demo
 */


import {
    createPublicHeader
} from "../components/header.js";

import {
    createSidebar
} from "../components/sidebar.js";

import {
    createBreadcrumb
} from "../components/breadcrumb.js";

import {
    createFooter
} from "../components/footer.js";

import {
    showToast,
    initializeToastContainers
} from "../components/toast.js";

import {
    confirmAction
} from "../components/modal.js";

initializeToastContainers();

document.querySelectorAll("[data-demo-toast]")
    .forEach((button) => {
        button.addEventListener("click", () => {
            showToast(
                "Notificación de demostración de EmpresaD1.",
                button.dataset.demoToast
            );
        });
    });

document.getElementById("demo-confirm")
    ?.addEventListener("click", async () => {
        const confirmed = await confirmAction({
            title: "Confirmar eliminación",
            message: "¿Deseas eliminar el registro de ejemplo?",
            confirmText: "Eliminar",
            destructive: true
        });

        showToast(
            confirmed
                ? "Acción confirmada. No se han eliminado datos."
                : "Operación cancelada.",
            confirmed ? "success" : "info"
        );
    });


// Navigation component demonstrations

const publicHeader = createPublicHeader({
    activePage: "home",
    availablePages: [
        "home",
        "company",
        "products",
        "careers",
        "contact",
        "login"
    ]
});

// Prevent navigation to pages not implemented yet.
publicHeader.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        showToast(
            "Página pendiente de implementación.",
            "info"
        );
    });
});

document.getElementById("demo-public-header")
    ?.replaceChildren(publicHeader);

const sidebar = createSidebar({
    area: "workspace",
    activePage: "dashboard",
    authenticated: false,
    permissions: [],
    availablePages: [
        "dashboard",
        "incidents",
        "maintenance",
        "documents",
        "communications",
        "profile"
    ]
});

sidebar.classList.add("ed-sidebar-preview");

sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        showToast(
            "Workspace pendiente de implementación.",
            "info"
        );
    });
});

document.getElementById("demo-sidebar")
    ?.replaceChildren(sidebar);

document.getElementById("demo-breadcrumb")
    ?.replaceChildren(
        createBreadcrumb([
            { label: "Workspace" },
            { label: "Panel de control" }
        ])
    );

document.getElementById("demo-footer")
    ?.replaceChildren(
        createFooter({
            internal: true
        })
    );
