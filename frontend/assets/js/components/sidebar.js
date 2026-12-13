
/**
 * EmpresaD1 — Application Sidebar
 */

import { createBrand } from "./brand.js";
import { navigation } from "../core/navigation.js";
import { filterNavigation } from "../core/permissions.js";

export function createSidebar({
    area = "workspace",
    activePage = "",
    permissions = [],
    authenticated = false,
    availablePages = []
} = {}) {
    if (!["workspace", "administration"].includes(area)) {
        throw new Error("Invalid application area.");
    }

    const sidebar = document.createElement("aside");
    sidebar.className = "ed-sidebar";
    sidebar.id = "ed-app-sidebar";

    const brandContainer = document.createElement("div");
    brandContainer.className = "p-3 border-bottom";

    brandContainer.append(
        createBrand({
            href: `/${area}/index.html`,
            caption: area === "administration"
                ? "Administración"
                : "Workspace"
        })
    );

    const nav = document.createElement("nav");
    nav.className = "p-3 ed-stack";
    nav.setAttribute("aria-label", "Navegación interna");

    const allowedItems = filterNavigation(
        navigation[area],
        permissions,
        authenticated
    ).filter((item) => availablePages.includes(item.id));

    allowedItems.forEach((item) => {
        const link = document.createElement("a");
        link.className = "ed-nav-link";
        link.href = item.path;

        if (item.id === activePage) {
            link.setAttribute("aria-current", "page");
        }

        const icon = document.createElement("i");
        icon.className = `bi ${item.icon}`;
        icon.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.textContent = item.label;

        link.append(icon, label);
        nav.append(link);
    });

    if (allowedItems.length === 0) {
        const message = document.createElement("p");
        message.className = "ed-text-muted ed-text-sm mb-0";
        message.textContent =
            "No hay módulos disponibles.";

        nav.append(message);
    }

    sidebar.append(brandContainer, nav);

    return sidebar;
}
