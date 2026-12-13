import {
    createAccessStatusDemo,
    resolveAccessRoute
} from "../../modules/auth/access-status.js";

function initializeAccessStatus() {
    const elements = {
        content: document.getElementById(
            "access-status-content"
        ),

        icon: document.getElementById(
            "access-status-icon"
        ),

        code: document.getElementById(
            "access-status-code"
        ),

        title: document.getElementById(
            "access-status-title"
        ),

        description: document.getElementById(
            "access-status-description"
        ),

        notice: document.getElementById(
            "access-status-notice"
        ),

        primary: document.getElementById(
            "access-status-primary"
        ),

        secondary: document.getElementById(
            "access-status-secondary"
        )
    };

    if (!Object.values(elements).every(Boolean)) {
        return;
    }

    const requestedStatus =
        document.body.dataset.accessStatus;

    const state = createAccessStatusDemo(
        requestedStatus
    );

    elements.icon.className = `bi ${state.icon}`;

    elements.code.textContent = state.code;

    elements.title.textContent = state.title;

    elements.description.textContent =
        state.description;

    elements.notice.textContent = state.notice;

    elements.primary.textContent =
        state.primaryLabel;

    elements.primary.setAttribute(
        "href",
        resolveAccessRoute(state.primaryHref)
    );

    elements.secondary.textContent =
        state.secondaryLabel;

    elements.secondary.setAttribute(
        "href",
        resolveAccessRoute(state.secondaryHref)
    );
}

initializeAccessStatus();
