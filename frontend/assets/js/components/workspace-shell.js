/**
 * EmpresaD1 - Workspace Shell Component
 */

import { createBrand } from "./brand.js";

import {
    getNavigationAccessibility
} from "../modules/workspace/sidebar-accessibility.js";

import {
    getSidebarTooltipText
} from "../modules/workspace/sidebar-tooltips.js";

import {
    createSidebarToggle,
    createSidebarClose,
    createSidebarOverlay
} from "./workspace-sidebar.js";

import {
    getWorkspaceShellModel
} from "../modules/workspace/shell.js";

function createElement(
    tag,
    className = "",
    text = ""
) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

function createIcon(iconName) {
    const icon = createElement(
        "i",
        `bi ${iconName}`
    );

    icon.setAttribute("aria-hidden", "true");

    return icon;
}

function createShellNavigation(items) {
    const navigation = createElement(
        "nav",
        "ed-workspace-navigation"
    );

    navigation.setAttribute(
        "aria-label",
        "Navegación del Workspace"
    );

    const list = createElement(
        "ul",
        "ed-workspace-navigation-list"
    );

    items.forEach(item => {
        const listItem = createElement("li");

        const accessibility =
            getNavigationAccessibility({
                label: item.label,
                active: item.active,
                available: item.available
            });

        const tooltip = getSidebarTooltipText({
            label: item.label,
            available: item.available
        });

        const element = createElement(
            item.available ? "a" : "span",
            "ed-workspace-nav-item"
        );

        if (item.available) {
            element.href = item.route;

            element.setAttribute(
                "aria-label",
                accessibility.accessibleName
            );
        } else {
            element.classList.add(
                "ed-workspace-nav-unavailable"
            );

            element.setAttribute("role", "link");

            element.setAttribute(
                "aria-disabled",
                accessibility.ariaDisabled
            );

            element.setAttribute(
                "aria-label",
                tooltip
            );
        }

        if (accessibility.ariaCurrent) {
            element.classList.add(
                "ed-workspace-nav-active"
            );

            element.setAttribute(
                "aria-current",
                accessibility.ariaCurrent
            );
        }

        element.dataset.sidebarTooltip = tooltip;

        element.append(
            createIcon(item.icon),
            createElement("span", "", item.label)
        );

        if (!item.available) {
            const status = createElement(
                "span",
                "visually-hidden",
                " — Próximamente"
            );

            element.append(status);
        }

        listItem.append(element);
        list.append(listItem);
    });

    navigation.append(list);

    return navigation;
}

function createWorkspaceSidebar(model) {
    const sidebar = createElement(
        "aside",
        "ed-workspace-sidebar-content"
    );

    sidebar.append(
    createSidebarClose(),
    createBrand(),
        createElement(
            "p",
            "ed-workspace-nav-heading",
            "ESPACIO DE TRABAJO"
        ),
        createShellNavigation(model.navigation),
        createElement(
            "p",
            "ed-workspace-sidebar-footer",
            "EmpresaD1 · Desarrollo"
        )
    );

    return sidebar;
}

function createWorkspaceHeader(model) {
    const header = createElement(
        "div",
        "ed-workspace-header-content"
    );

    const title = createElement(
        "span",
        "fw-semibold",
        "Workspace"
    );

    const actions = createElement(
        "div",
        "ed-workspace-header-actions"
    );

    const themeButton = createElement(
        "button",
        "btn btn-outline-secondary ed-icon-button"
    );

    themeButton.type = "button";
    themeButton.id = "theme-toggle";

    themeButton.setAttribute(
        "aria-label",
        "Cambiar tema"
    );

    themeButton.setAttribute(
        "aria-pressed",
        "false"
    );

    themeButton.append(
        createIcon("bi-moon-stars"),
        createElement(
            "span",
            "visually-hidden",
            "Cambiar tema"
        )
    );

    const avatar = createElement(
        "span",
        "ed-workspace-avatar",
        model.context.user.initials
    );

    avatar.setAttribute(
        "aria-label",
        model.context.user.displayName
    );

    actions.append(themeButton, avatar);
    header.append(
    createSidebarToggle(),
    title,
    actions
);

    return header;
}

function createWorkspaceBreadcrumb(model) {
    const navigation = createElement("nav");

    navigation.setAttribute(
        "aria-label",
        "Ruta de navegación"
    );

    const list = createElement(
        "ol",
        "breadcrumb mb-0"
    );

    const root = createElement(
        "li",
        "breadcrumb-item",
        "Workspace"
    );

    const current = createElement(
        "li",
        "breadcrumb-item active",
        model.pageTitle
    );

    current.setAttribute(
        "aria-current",
        "page"
    );

    list.append(root, current);
    navigation.append(list);

    return navigation;
}

function createWorkspaceFooter() {
    return createElement(
        "p",
        "mb-0",
        "EmpresaD1 · Entorno de desarrollo"
    );
}

export function mountWorkspaceShell(route) {
    const model = getWorkspaceShellModel(route);

    if (!model.currentRoute) {
        return false;
    }

    const sidebar = document.querySelector(
        "[data-workspace-sidebar]"
    );

    const header = document.querySelector(
        "[data-workspace-header]"
    );

    const breadcrumb = document.querySelector(
        "[data-workspace-breadcrumb]"
    );

    const footer = document.querySelector(
        "[data-workspace-footer]"
    );

    if (
        !sidebar ||
        !header ||
        !breadcrumb ||
        !footer
    ) {
        return false;
    }

    sidebar.replaceChildren(
        createWorkspaceSidebar(model)
    );

    header.replaceChildren(
        createWorkspaceHeader(model)
    );

    breadcrumb.replaceChildren(
        createWorkspaceBreadcrumb(model)
    );

    footer.replaceChildren(
    createWorkspaceFooter()
);

const shell = sidebar.closest(".ed-app-shell");

if (!shell) {
    return false;
}

if (!document.getElementById(
    "workspace-sidebar-overlay"
)) {
    shell.append(createSidebarOverlay());
}

return true;
}
