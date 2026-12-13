/**
 * EmpresaD1 — Public Header
 */

import { createBrand } from "./brand.js";
import { navigation } from "../core/navigation.js";
import { AUTH_ROUTES } from "../core/auth-routes.js";

export function createPublicHeader({
    activePage = "home",
    availablePages = []
} = {}) {
    const header = document.createElement("header");
    header.className = "ed-header";

    const nav = document.createElement("nav");
    nav.className = "navbar navbar-expand-lg";
    nav.setAttribute(
        "aria-label",
        "Navegación principal"
    );

    const container = document.createElement("div");
    container.className = "ed-container d-flex flex-wrap";

    const brand = createBrand();

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "navbar-toggler";

    toggle.setAttribute("data-bs-toggle", "collapse");

    toggle.setAttribute(
        "data-bs-target",
        "#ed-public-navigation"
    );

    toggle.setAttribute(
        "aria-controls",
        "ed-public-navigation"
    );

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir navegación");

    const toggleIcon = document.createElement("span");
    toggleIcon.className = "navbar-toggler-icon";

    toggle.append(toggleIcon);

    const collapse = document.createElement("div");
    collapse.id = "ed-public-navigation";
    collapse.className = "collapse navbar-collapse";

    const list = document.createElement("ul");
    list.className = "navbar-nav ms-auto gap-lg-2";

    navigation.public
        .filter((item) => availablePages.includes(item.id))
        .forEach((item) => {
            const listItem = document.createElement("li");
            listItem.className = "nav-item";

            const link = document.createElement("a");
            link.className = "ed-nav-link";
            link.href = item.path;
            link.textContent = item.label;

            if (item.id === activePage) {
                link.setAttribute("aria-current", "page");
            }

            listItem.append(link);
            list.append(listItem);
        });

    collapse.append(list);

    if (availablePages.includes("login")) {
        const access = document.createElement("a");

        access.className =
            "btn btn-primary ms-lg-3 mt-3 mt-lg-0";

        access.id = "public-private-access";
        access.href = AUTH_ROUTES.LOGIN;
        access.textContent = "Área privada";

        collapse.append(access);
    }

    container.append(brand, toggle, collapse);
    nav.append(container);
    header.append(nav);

    return header;
}
