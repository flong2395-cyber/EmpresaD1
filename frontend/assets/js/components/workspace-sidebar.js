/**
 * EmpresaD1 - Workspace Sidebar Controls
 * F4-C05-F03-B
 */

export const SIDEBAR_ID = "workspace-sidebar";

function createControl({
    id,
    icon,
    label,
    expanded
}) {
    const button = document.createElement("button");

    button.type = "button";
    button.id = id;
    button.className =
        "btn btn-outline-secondary ed-icon-button";

    button.setAttribute("aria-label", label);
    button.setAttribute("aria-controls", SIDEBAR_ID);
    button.setAttribute("aria-expanded", String(expanded));

    button.title = label;

    const symbol = document.createElement("i");

    symbol.className = `bi ${icon}`;
    symbol.setAttribute("aria-hidden", "true");

    button.append(symbol);

    return button;
}

export function createSidebarToggle() {
    return createControl({
        id: "workspace-sidebar-toggle",
        icon: "bi-list",
        label: "Alternar menú lateral",
        expanded: true
    });
}

export function createSidebarClose() {
    const button = createControl({
        id: "workspace-sidebar-close",
        icon: "bi-x-lg",
        label: "Cerrar menú lateral",
        expanded: true
    });

    button.hidden = true;

    return button;
}

export function createSidebarOverlay() {
    const overlay = document.createElement("div");

    overlay.id = "workspace-sidebar-overlay";
    overlay.className = "ed-workspace-sidebar-overlay";

    overlay.setAttribute("aria-hidden", "true");

    overlay.hidden = true;

    return overlay;
}
