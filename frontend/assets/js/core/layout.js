
/**
 * EmpresaD1 — Layout Controller
 */

import { createPublicHeader } from "../components/header.js";
import { createFooter } from "../components/footer.js";
import { createSidebar } from "../components/sidebar.js";
import { createBreadcrumb } from "../components/breadcrumb.js";

function mount(selector, component) {
    const target = document.querySelector(selector);

    if (target) {
        target.replaceChildren(component);
    }
}


export function initializePublicLayout({
    activePage = "home",
    availablePages = [],
    breadcrumbs = [],
    legalLinks = []
} = {}) {
    mount(
        "[data-layout-header]",
        createPublicHeader({
            activePage,
            availablePages
        })
    );

    mount(
        "[data-layout-footer]",
        createFooter({
            internal: false,
            legalLinks
        })
    );

    if (breadcrumbs.length > 0) {
        mount(
            "[data-layout-breadcrumb]",
            createBreadcrumb(breadcrumbs)
        );
    }
}

export function initializeInternalLayout({
    area = "workspace",
    activePage = "",
    permissions = [],
    authenticated = false,
    availablePages = [],
    breadcrumbs = []
} = {}) {
    mount(
        "[data-layout-sidebar]",
        createSidebar({
            area,
            activePage,
            permissions,
            authenticated,
            availablePages
        })
    );

    mount(
        "[data-layout-footer]",
        createFooter({ internal: true })
    );

    if (breadcrumbs.length > 0) {
        mount(
            "[data-layout-breadcrumb]",
            createBreadcrumb(breadcrumbs)
        );
    }
}
