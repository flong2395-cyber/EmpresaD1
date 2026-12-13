
/**
 * EmpresaD1 — Product Catalog Logic
 */

export function normalizeSearch(value) {
    if (typeof value !== "string") {
        return "";
    }

    return value
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
}

export function filterProducts(
    products = [],
    {
        category = "all",
        search = ""
    } = {}
) {
    if (!Array.isArray(products)) {
        return [];
    }

    const query = normalizeSearch(search);

    return products.filter((product) => {
        if (!product || typeof product !== "object") {
            return false;
        }

        const matchesCategory =
            category === "all" ||
            product.category === category;

        const searchableText = normalizeSearch(
            `${product.name ?? ""} ${product.description ?? ""}`
        );

        const matchesSearch = searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });
}

export function getCategoryLabel(
    categoryId,
    categories = []
) {
    if (!Array.isArray(categories)) {
        return "Sin categoría";
    }

    return categories.find(
        (category) => category.id === categoryId
    )?.label ?? "Sin categoría";
}
