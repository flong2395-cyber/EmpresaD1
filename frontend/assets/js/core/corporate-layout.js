/**
 * EmpresaD1 — Corporate Layout Controller
 */

import {
    initializePublicLayout
} from "./layout.js";

import {
    getLegalLinks
} from "../modules/corporate/legal.js";

const availablePages = Object.freeze([
    "home",
    "company",
    "products",
    "careers",
    "contact",
    "login"
]);

export function initializeCorporatePage({
    activePage = "home",
    breadcrumbs = []
} = {}) {
    initializePublicLayout({
        activePage,
        availablePages,
        breadcrumbs,
        legalLinks: getLegalLinks()
    });

    const header = document.querySelector(
        "[data-layout-header]"
    );

    header?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            const menu = document.getElementById(
                "ed-public-navigation"
            );

            if (
                menu?.classList.contains("show") &&
                window.bootstrap?.Collapse
            ) {
                window.bootstrap.Collapse
                    .getOrCreateInstance(menu, {
                        toggle: false
                    })
                    .hide();
            }
        });
    });
}
