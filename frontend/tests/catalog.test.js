
import test from "node:test";
import assert from "node:assert/strict";

import {
    normalizeSearch,
    filterProducts,
    getCategoryLabel
} from "../assets/js/modules/corporate/catalog.js";

import {
    products,
    categories
} from "../assets/js/data/products.js";

test("Normalizes uppercase text", () => {
    assert.equal(
        normalizeSearch("PAN"),
        "pan"
    );
});

test("Normalizes accented characters", () => {
    assert.equal(
        normalizeSearch("Rústico"),
        "rustico"
    );
});

test("Removes unnecessary whitespace", () => {
    assert.equal(
        normalizeSearch("  pan   rustico  "),
        "pan rustico"
    );
});

test("Handles invalid search values", () => {
    assert.equal(normalizeSearch(null), "");
    assert.equal(normalizeSearch(123), "");
});

test("Returns all products by default", () => {
    assert.equal(
        filterProducts(products).length,
        6
    );
});

test("Filters bakery products", () => {
    const result = filterProducts(products, {
        category: "bakery"
    });

    assert.equal(result.length, 2);

    assert.ok(
        result.every((p) => p.category === "bakery")
    );
});

test("Filters pastry products", () => {
    const result = filterProducts(products, {
        category: "pastry"
    });

    assert.equal(result.length, 2);

    assert.ok(
        result.every((p) => p.category === "pastry")
    );
});

test("Filters professional products", () => {
    const result = filterProducts(products, {
        category: "professional"
    });

    assert.equal(result.length, 2);

    assert.ok(
        result.every((p) => p.category === "professional")
    );
});

test("Searches product names without accents", () => {
    const result = filterProducts(products, {
        search: "PAN RUSTICO"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-001");
});

test("Searches product descriptions", () => {
    const result = filterProducts(products, {
        search: "masa laminada"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-003");
});

test("Combines category and search filters", () => {
    const result = filterProducts(products, {
        category: "professional",
        search: "hamburguesa"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-005");
});

test("Returns empty results for unmatched searches", () => {
    assert.deepEqual(
        filterProducts(products, {
            search: "producto inexistente"
        }),
        []
    );
});

test("Handles invalid product collections", () => {
    assert.deepEqual(filterProducts(null), []);
    assert.deepEqual(filterProducts({}), []);
    assert.deepEqual(filterProducts([null]), []);
});

test("Returns the correct category label", () => {
    assert.equal(
        getCategoryLabel("bakery", categories),
        "Panadería"
    );
});

test("Handles unknown categories", () => {
    assert.equal(
        getCategoryLabel("unknown", categories),
        "Sin categoría"
    );
});
