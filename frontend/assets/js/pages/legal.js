
/**
 * EmpresaD1 — Legal Page Controller
 */

import {
    initializeCorporatePage
} from "../core/corporate-layout.js";

import {
    legalDocuments
} from "../data/legal.js";

import {
    getLegalDocument,
    getSectionId,
    isLegalDocumentApproved
} from "../modules/corporate/legal.js";

function renderNavigation(activeId, container) {
    const fragment = document.createDocumentFragment();

    legalDocuments.forEach((item) => {
        const listItem = document.createElement("li");
        const link = document.createElement("a");
        const icon = document.createElement("i");

        link.href = item.path;

        icon.className = `bi ${item.icon}`;
        icon.setAttribute("aria-hidden", "true");

        link.append(
            icon,
            document.createTextNode(item.title)
        );

        if (item.id === activeId) {
            link.setAttribute("aria-current", "page");
        }

        listItem.append(link);
        fragment.append(listItem);
    });

    container.replaceChildren(fragment);
}

function renderDocument(legalDocument, elements) {
    const indexFragment =
        document.createDocumentFragment();

    const contentFragment =
        document.createDocumentFragment();

    legalDocument.sections.forEach((section, index) => {
        const sectionId = getSectionId(index);

        const listItem = document.createElement("li");
        const link = document.createElement("a");

        link.href = `#${sectionId}`;
        link.textContent = section.title;

        listItem.append(link);
        indexFragment.append(listItem);

        const article = document.createElement("section");

        article.id = sectionId;
        article.className = "ed-legal-section";
        article.tabIndex = -1;

        const heading = document.createElement("h2");

        heading.id = `${sectionId}-title`;
        heading.textContent =
            `${index + 1}. ${section.title}`;

        article.setAttribute(
            "aria-labelledby",
            heading.id
        );

        article.append(heading);

        section.paragraphs.forEach((paragraph) => {
            const text = document.createElement("p");

            text.textContent = paragraph;

            article.append(text);
        });

        contentFragment.append(article);
    });

    elements.index.replaceChildren(indexFragment);
    elements.content.replaceChildren(contentFragment);

    const approved =
        isLegalDocumentApproved(legalDocument);

    elements.metadata.textContent =
        `Versión ${legalDocument.version} · ` +
        (approved
            ? "Documento aprobado"
            : "Borrador de desarrollo");

    elements.notice.hidden = approved;
}

function initializeLegalPage() {
    const id = document.body.dataset.legalDocument;

    const legalDocument = getLegalDocument(id);

    if (!legalDocument) {
        throw new Error(
            "Unknown legal document identifier."
        );
    }

    const elements = {
        navigation: document.getElementById(
            "legal-navigation"
        ),
        index: document.getElementById(
            "legal-index"
        ),
        content: document.getElementById(
            "legal-content"
        ),
        metadata: document.getElementById(
            "legal-metadata"
        ),
        notice: document.getElementById(
            "legal-draft-notice"
        )
    };

    if (Object.values(elements).some(
        (element) => !element
    )) {
        throw new Error(
            "Required legal page elements are missing."
        );
    }

    initializeCorporatePage({
        activePage: "",

        breadcrumbs: [
            {
                label: "Inicio",
                path: "/public/index.html"
            },
            {
                label: legalDocument.title
            }
        ]
    });

    renderNavigation(
        legalDocument.id,
        elements.navigation
    );

    renderDocument(
        legalDocument,
        elements
    );
}

initializeLegalPage();
