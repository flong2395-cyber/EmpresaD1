
/**
 * EmpresaD1 — Shared Footer Component
 */

import {
    createBrand
} from "./brand.js";

const corporateLinks = Object.freeze([
    {
        label: "Inicio",
        path: "/public/index.html"
    },
    {
        label: "Nuestra empresa",
        path: "/public/company.html"
    },
    {
        label: "Productos",
        path: "/public/products.html"
    },
    {
        label: "Empleo",
        path: "/public/careers.html"
    },
    {
        label: "Contacto",
        path: "/public/contact.html"
    }
]);

function createLinkGroup(title, links) {
    const section = document.createElement("div");

    const heading = document.createElement("h2");
    heading.className = "ed-footer-heading";
    heading.textContent = title;

    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", title);

    const list = document.createElement("ul");
    list.className = "ed-footer-links";

    links.forEach((item) => {
        if (
            !item ||
            typeof item.label !== "string" ||
            typeof item.path !== "string" ||
            !/^\/public\/[a-z-]+\.html$/.test(item.path)
        ) {
            return;
        }

        const listItem = document.createElement("li");
        const link = document.createElement("a");

        link.href = item.path;
        link.textContent = item.label;

        listItem.append(link);
        list.append(listItem);
    });

    nav.append(list);
    section.append(heading, nav);

    return section;
}

export function createFooter({
    internal = false,
    legalLinks = []
} = {}) {
    const footer = document.createElement("footer");

    const container = document.createElement("div");
    container.className = "ed-container";

    const year = new Date().getFullYear();

    const copyright = document.createElement("span");
    copyright.textContent = `© ${year} Empresa S.L.`;

    if (internal) {
        footer.className = "ed-footer";

        const content = document.createElement("div");
        content.className = "ed-cluster py-3";

        const version = document.createElement("span");
        version.className = "small";
        version.textContent = "EmpresaD1 · v0.1.0";

        content.append(copyright, version);
        container.append(content);
        footer.append(container);

        return footer;
    }

    footer.className =
        "ed-footer ed-corporate-footer";

    const grid = document.createElement("div");
    grid.className = "ed-footer-grid";

    const identity = document.createElement("div");

    const brand = createBrand({
        href: "/public/index.html",
        caption: "Portal corporativo"
    });

    const description = document.createElement("p");
    description.className = "ed-footer-description";

    description.textContent =
        "Tradición, calidad e innovación. " +
        "Soluciones orientadas al sector profesional.";

    identity.append(brand, description);

    grid.append(
        identity,
        createLinkGroup("Empresa", corporateLinks)
    );

    if (
        Array.isArray(legalLinks) &&
        legalLinks.length > 0
    ) {
        grid.append(
            createLinkGroup(
                "Información legal",
                legalLinks
            )
        );
    }

    const bottom = document.createElement("div");
    bottom.className = "ed-footer-bottom";

    const notice = document.createElement("span");
    notice.textContent = "Versión de desarrollo";

    bottom.append(copyright, notice);

    container.append(grid, bottom);
    footer.append(container);

    return footer;
}
