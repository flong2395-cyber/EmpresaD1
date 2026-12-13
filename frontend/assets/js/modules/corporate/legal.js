
/**
 * EmpresaD1 — Legal Document Logic
 */

import {
    legalDocuments
} from "../../data/legal.js";

export function getLegalDocument(
    id,
    documents = legalDocuments
) {
    if (
        typeof id !== "string" ||
        !Array.isArray(documents)
    ) {
        return null;
    }

    return documents.find(
        (document) => document?.id === id
    ) ?? null;
}

export function getLegalLinks(
    documents = legalDocuments
) {
    if (!Array.isArray(documents)) {
        return [];
    }

    return documents
        .filter((document) =>
            document &&
            typeof document.title === "string" &&
            typeof document.path === "string" &&
            /^\/public\/[a-z-]+\.html$/.test(
                document.path
            )
        )
        .map((document) => ({
            label: document.title,
            path: document.path
        }));
}

export function getSectionId(index) {
    if (
        !Number.isSafeInteger(index) ||
        index < 0 ||
        index >= Number.MAX_SAFE_INTEGER
    ) {
        return null;
    }

    return `legal-section-${index + 1}`;
}

export function isLegalDocumentApproved(document) {
    return Boolean(
        document &&
        document.status === "approved"
    );
}
