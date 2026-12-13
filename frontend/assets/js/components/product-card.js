
/**
 * EmpresaD1 — Product Card Component
 */

import {
    getCategoryLabel
} from "../modules/corporate/catalog.js";

const allowedIcons = new Set([
    "bi-basket",
    "bi-box-seam",
    "bi-shop"
]);

export function createProductCard(
    product,
    categories = []
) {
    const article = document.createElement("article");
    article.className = "ed-product-card";

    const visual = document.createElement("div");
    visual.className = "ed-product-visual";

    const icon = document.createElement("i");

    const iconName = allowedIcons.has(product.icon)
        ? product.icon
        : "bi-box-seam";

    icon.className = `bi ${iconName}`;
    icon.setAttribute("aria-hidden", "true");

    visual.append(icon);

    const content = document.createElement("div");
    content.className = "ed-product-content";

    const category = document.createElement("span");
    category.className = "ed-product-category";

    category.textContent = getCategoryLabel(
        product.category,
        categories
    );

    const title = document.createElement("h2");
    title.className = "h5";
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    content.append(
        category,
        title,
        description
    );

    article.append(visual, content);

    return article;
}
