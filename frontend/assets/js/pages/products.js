
/**
 * EmpresaD1 — Product Catalog Page
 */

import {
    initializeCorporatePage
} from "../core/corporate-layout.js";

import {
    products,
    categories
} from "../data/products.js";

import {
    filterProducts
} from "../modules/corporate/catalog.js";

import {
    createProductCard
} from "../components/product-card.js";

initializeCorporatePage({
    activePage: "products",

    breadcrumbs: [
        {
            label: "Inicio",
            path: "/public/index.html"
        },
        {
            label: "Productos"
        }
    ]
});

const state = {
    category: "all",
    search: ""
};

const elements = {
    search: document.getElementById("product-search"),
    filters: document.getElementById("catalog-filters"),
    count: document.getElementById("catalog-count"),
    grid: document.getElementById("catalog-grid"),
    empty: document.getElementById("catalog-empty"),
    reset: document.getElementById("catalog-reset"),
    emptyReset: document.getElementById("catalog-empty-reset")
};

function renderProducts() {
    const results = filterProducts(products, state);

    const fragment = document.createDocumentFragment();

    results.forEach((product) => {
        fragment.append(
            createProductCard(product, categories)
        );
    });

    elements.grid.replaceChildren(fragment);

    const total = results.length;

    elements.count.textContent = total === 1
        ? "1 producto encontrado"
        : `${total} productos encontrados`;

    elements.empty.hidden = total !== 0;

    elements.filters
        .querySelectorAll("[data-category]")
        .forEach((button) => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.category === state.category)
            );
        });
}

function createFilters() {
    const options = [
        { id: "all", label: "Todos" },
        ...categories
    ];

    const fragment = document.createDocumentFragment();

    options.forEach((category) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "ed-filter-button";
        button.dataset.category = category.id;
        button.textContent = category.label;

        button.setAttribute(
            "aria-pressed",
            String(category.id === state.category)
        );

        button.addEventListener("click", () => {
            state.category = category.id;

            renderProducts();
        });

        fragment.append(button);
    });

    elements.filters.replaceChildren(fragment);
}

function resetFilters() {
    state.category = "all";
    state.search = "";

    elements.search.value = "";

    renderProducts();
}

function initializeCatalog() {
    if (Object.values(elements).some(
        (element) => !element
    )) {
        throw new Error(
            "Required catalog elements are missing."
        );
    }

    createFilters();

    elements.search.addEventListener("input", (event) => {
        state.search = event.target.value;

        renderProducts();
    });

    elements.reset.addEventListener(
        "click",
        resetFilters
    );

    elements.emptyReset.addEventListener("click", () => {
        resetFilters();

        elements.search.focus();
    });

    renderProducts();
}

initializeCatalog();
