/**
 * EmpresaD1 - Workspace Sidebar Accessibility
 * F4-C05-F03-D01
 */

export const SIDEBAR_ACCESSIBILITY_CONFIG = Object.freeze({
    dialogLabel: "Menú de navegación del Workspace",
    closeLabel: "Cerrar menú lateral",
    focusableSelector: [
        "a[href]",
        "button",
        "input",
        "select",
        "textarea",
        "[tabindex]",
        '[contenteditable="true"]'
    ].join(", ")
});

export function getFocusTrapTarget({
    count = 0,
    currentIndex = -1,
    shiftKey = false
} = {}) {
    if (
        !Number.isInteger(count) ||
        count <= 0
    ) {
        return null;
    }

    if (
        !Number.isInteger(currentIndex) ||
        currentIndex < 0 ||
        currentIndex >= count
    ) {
        return shiftKey === true
            ? count - 1
            : 0;
    }

    if (
        shiftKey === true &&
        currentIndex === 0
    ) {
        return count - 1;
    }

    if (
        shiftKey !== true &&
        currentIndex === count - 1
    ) {
        return 0;
    }

    return null;
}

export function shouldTrapSidebarFocus(state) {
    return (
        state?.isDesktop === false &&
        state?.mobileOpen === true
    );
}

export function getSidebarAccessibilityModel(state) {
    const mobileOpen =
        shouldTrapSidebarFocus(state);

    const mobileClosed =
        state?.isDesktop === false &&
        state?.mobileOpen !== true;

    return {
        role: mobileOpen ? "dialog" : null,

        ariaModal: mobileOpen
            ? "true"
            : null,

        ariaLabel: mobileOpen
            ? SIDEBAR_ACCESSIBILITY_CONFIG.dialogLabel
            : null,

        ariaHidden: mobileClosed
            ? "true"
            : null,

        trapFocus: mobileOpen,

        showTooltips:
            state?.isDesktop === true &&
            state?.desktopCollapsed === true
    };
}

export function normalizeNavigationLabel(label) {
    if (typeof label !== "string") {
        return "";
    }

    return label.trim().replace(/\s+/g, " ");
}

export function getNavigationAccessibility({
    label = "",
    active = false,
    available = false
} = {}) {
    return {
        accessibleName:
            normalizeNavigationLabel(label),

        ariaCurrent:
            active === true &&
            available === true
                ? "page"
                : null,

        ariaDisabled:
            available === true
                ? null
                : "true"
    };
}

export function isFocusableElement(element) {
    if (
        !element ||
        typeof element.focus !== "function" ||
        typeof element.closest !== "function" ||
        typeof element.getClientRects !== "function"
    ) {
        return false;
    }

    if (
        element.disabled === true ||
        element.matches?.(":disabled") ||
        element.tabIndex < 0
    ) {
        return false;
    }

    if (
        element.closest(
            '[hidden], [inert], [aria-hidden="true"]'
        )
    ) {
        return false;
    }

    if (element.getClientRects().length === 0) {
        return false;
    }

    const view =
        element.ownerDocument?.defaultView;

    if (!view) {
        return false;
    }

    const style =
        view.getComputedStyle(element);

    return (
        style.visibility !== "hidden" &&
        style.visibility !== "collapse" &&
        style.display !== "none"
    );
}

export function getFocusableElements(container) {
    if (
        !container ||
        typeof container.querySelectorAll !== "function"
    ) {
        return [];
    }

    return Array.from(
        container.querySelectorAll(
            SIDEBAR_ACCESSIBILITY_CONFIG.focusableSelector
        )
    ).filter(isFocusableElement);
}

export function applySidebarDialogSemantics(
    sidebar,
    state
) {
    if (!sidebar) {
        return false;
    }

    const model =
        getSidebarAccessibilityModel(state);

    const attributes = {
        role: model.role,
        "aria-modal": model.ariaModal,
        "aria-label": model.ariaLabel,
        "aria-hidden": model.ariaHidden
    };

    for (const [name, value] of Object.entries(
        attributes
    )) {
        if (value === null) {
            sidebar.removeAttribute(name);
        } else {
            sidebar.setAttribute(name, value);
        }
    }

    return true;
}

export function handleSidebarFocusTrap(
    event,
    sidebar,
    state
) {
    if (
        event?.key !== "Tab" ||
        !shouldTrapSidebarFocus(state) ||
        !sidebar
    ) {
        return false;
    }

    const elements =
        getFocusableElements(sidebar);

    if (elements.length === 0) {
        event.preventDefault();

        sidebar.focus();

        return true;
    }

    const activeElement =
        sidebar.ownerDocument.activeElement;

    const currentIndex =
        elements.indexOf(activeElement);

    const target = getFocusTrapTarget({
        count: elements.length,
        currentIndex,
        shiftKey: event.shiftKey
    });

    if (target === null) {
        return false;
    }

    event.preventDefault();

    elements[target].focus();

    return true;
}
