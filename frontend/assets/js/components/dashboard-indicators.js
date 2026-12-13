/**
 * EmpresaD1 - Dashboard Indicator Component
 * F4-C05-F04-C
 */

import {
    createDashboardIndicators
} from "../modules/workspace/dashboard-indicators.js";

const STATUS_ICONS = Object.freeze({
    neutral: "bi-info-circle",
    attention: "bi-exclamation-circle",
    success: "bi-check-circle"
});

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

export function createDashboardIndicatorContent(indicator) {
    const content = createElement(
        "div",
        "ed-dashboard-indicator"
    );

    const tone = Object.hasOwn(
        STATUS_ICONS,
        indicator.tone
    ) ? indicator.tone : "neutral";

    content.dataset.indicatorTone = tone;

    const value = createElement(
        "p",
        "ed-dashboard-indicator-value",
        indicator.value
    );

    const detail = createElement(
        "p",
        "ed-dashboard-indicator-detail",
        indicator.detail
    );

    const status = createElement(
        "div",
        "ed-dashboard-indicator-status"
    );

    const icon = createElement(
        "i",
        `bi ${STATUS_ICONS[tone]}`
    );

    icon.setAttribute("aria-hidden", "true");

    status.append(
        icon,
        createElement(
            "span",
            "",
            indicator.status
        )
    );

    content.append(value, detail, status);

    return content;
}

export function renderDashboardIndicators(
    container,
    summary
) {
    if (!container) {
        return false;
    }

    const indicators =
        createDashboardIndicators(summary);

    const mounts = indicators.map(indicator => ({
        indicator,
        target: container.querySelector(
            `[data-dashboard-panel="${indicator.id}"]`
        )
    }));

    if (mounts.some(item => !item.target)) {
        return false;
    }

    mounts.forEach(({ indicator, target }) => {
        target.replaceChildren(
            createDashboardIndicatorContent(indicator)
        );
    });

    return true;
}
