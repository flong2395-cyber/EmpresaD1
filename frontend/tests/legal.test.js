
import test from "node:test";
import assert from "node:assert/strict";

import {
    legalDocuments
} from "../assets/js/data/legal.js";

import {
    getLegalDocument,
    getLegalLinks,
    getSectionId,
    isLegalDocumentApproved
} from "../assets/js/modules/corporate/legal.js";

test("Contains four legal documents", () => {
    assert.equal(legalDocuments.length, 4);
});

test("Returns the legal notice", () => {
    assert.equal(
        getLegalDocument("legal").title,
        "Aviso legal"
    );
});

test("Returns the privacy policy", () => {
    assert.equal(
        getLegalDocument("privacy").title,
        "Política de privacidad"
    );
});

test("Returns the cookies policy", () => {
    assert.equal(
        getLegalDocument("cookies").title,
        "Política de cookies"
    );
});

test("Returns the accessibility document", () => {
    assert.equal(
        getLegalDocument("accessibility").title,
        "Accesibilidad"
    );
});

test("Returns null for unknown document identifiers", () => {
    assert.equal(
        getLegalDocument("unknown"),
        null
    );
});

test("Handles invalid document identifiers", () => {
    assert.equal(getLegalDocument(null), null);
    assert.equal(getLegalDocument(123), null);
});

test("Handles invalid document collections", () => {
    assert.equal(
        getLegalDocument("legal", null),
        null
    );

    assert.deepEqual(getLegalLinks(null), []);
});

test("Generates four legal navigation links", () => {
    assert.equal(getLegalLinks().length, 4);
});

test("Generates valid internal legal paths", () => {
    assert.ok(
        getLegalLinks().every((link) =>
            /^\/public\/[a-z-]+\.html$/.test(link.path)
        )
    );
});

test("Excludes invalid and external legal links", () => {
    const documents = [
        null,
        { title: "Invalid" },
        {
            title: "External",
            path: "https://example.com"
        },
        {
            title: "Unsafe",
            path: "javascript:alert(1)"
        },
        {
            title: "Valid",
            path: "/public/legal.html"
        }
    ];

    assert.deepEqual(
        getLegalLinks(documents),
        [
            {
                label: "Valid",
                path: "/public/legal.html"
            }
        ]
    );
});

test("Generates predictable section identifiers", () => {
    assert.equal(
        getSectionId(0),
        "legal-section-1"
    );

    assert.equal(
        getSectionId(4),
        "legal-section-5"
    );
});

test("Rejects invalid section indexes", () => {
    for (const index of [
        -1,
        1.5,
        "1",
        null,
        NaN,
        Infinity,
        Number.MAX_SAFE_INTEGER
    ]) {
        assert.equal(getSectionId(index), null);
    }
});

test("All current legal documents remain drafts", () => {
    assert.ok(
        legalDocuments.every((document) =>
            document.status === "draft" &&
            !isLegalDocumentApproved(document)
        )
    );
});

test("Only explicit approved status is recognized", () => {
    assert.equal(
        isLegalDocumentApproved({
            status: "approved"
        }),
        true
    );

    assert.equal(
        isLegalDocumentApproved({
            status: "draft"
        }),
        false
    );

    assert.equal(
        isLegalDocumentApproved(null),
        false
    );

    assert.equal(
        isLegalDocumentApproved({}),
        false
    );
});

test("Legal documents have unique identifiers and valid content", () => {
    const ids = legalDocuments.map(
        (document) => document.id
    );

    const paths = legalDocuments.map(
        (document) => document.path
    );

    assert.equal(
        new Set(ids).size,
        legalDocuments.length
    );

    assert.equal(
        new Set(paths).size,
        legalDocuments.length
    );

    legalDocuments.forEach((document) => {
        assert.ok(document.title.length > 0);
        assert.ok(document.version.length > 0);
        assert.ok(document.sections.length > 0);

        document.sections.forEach((section) => {
            assert.ok(section.title.length > 0);
            assert.ok(section.paragraphs.length > 0);

            assert.ok(
                section.paragraphs.every(
                    (paragraph) =>
                        typeof paragraph === "string" &&
                        paragraph.trim().length > 0
                )
            );
        });
    });
});
