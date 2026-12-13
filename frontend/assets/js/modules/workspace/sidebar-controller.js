/**
 * EmpresaD1 - Workspace Sidebar Controller
 * F4-C05-F03-D02
 */

import {
    SIDEBAR_CONFIG,
    createSidebarState,
    toggleSidebar,
    closeMobileSidebar,
    updateSidebarViewport,
    getSidebarMode,
    getSidebarWidth,
    isSidebarExpanded,
    shouldShowSidebarOverlay,
    shouldLockPageScroll,
    readSidebarPreference,
    saveSidebarPreference
} from "./sidebar-state.js";

import {
    shouldTrapSidebarFocus,
    getFocusableElements,
    applySidebarDialogSemantics,
    handleSidebarFocusTrap
} from "./sidebar-accessibility.js";

import {
    createSidebarTooltipManager
} from "./sidebar-tooltips.js";

export function getSidebarViewModel(state) {
    const mobileOpen =
        !state.isDesktop && state.mobileOpen;

    let toggleLabel;
    let toggleIcon;

    if (state.isDesktop) {
        toggleLabel = state.desktopCollapsed
            ? "Expandir menú lateral"
            : "Contraer menú lateral";

        toggleIcon = state.desktopCollapsed
            ? "bi-layout-sidebar"
            : "bi-layout-sidebar-inset";
    } else {
        toggleLabel = mobileOpen
            ? "Cerrar menú lateral"
            : "Abrir menú lateral";

        toggleIcon = mobileOpen
            ? "bi-x-lg"
            : "bi-list";
    }

    return {
        mode: getSidebarMode(state),
        width: getSidebarWidth(state),
        expanded: isSidebarExpanded(state),
        overlayVisible: shouldShowSidebarOverlay(state),
        scrollLocked: shouldLockPageScroll(state),
        closeVisible: mobileOpen,
        sidebarHidden: !state.isDesktop && !mobileOpen,
        toggleLabel,
        toggleIcon
    };
}

export function shouldRestoreSidebarFocus({
    previousState,
    nextState,
    focusWasInSidebar = false,
    focusWasOnClose = false
} = {}) {
    if (!previousState || !nextState) {
        return false;
    }

    const sidebarBecameHidden =
        previousState.isDesktop &&
        !nextState.isDesktop &&
        !nextState.mobileOpen;

    const mobilePanelClosed =
        previousState.mobileOpen &&
        !nextState.mobileOpen;

    return Boolean(
        (sidebarBecameHidden && focusWasInSidebar) ||
        (
            mobilePanelClosed &&
            (
                focusWasOnClose ||
                (!nextState.isDesktop && focusWasInSidebar)
            )
        )
    );
}

function getBrowserStorage() {
    try {
        return window.localStorage;
    } catch {
        return null;
    }
}

export function initializeWorkspaceSidebar() {
    const shell = document.getElementById(
        "workspace-shell"
    );

    const sidebar = document.getElementById(
        "workspace-sidebar"
    );

    const toggle = document.getElementById(
        "workspace-sidebar-toggle"
    );

    const close = document.getElementById(
        "workspace-sidebar-close"
    );

    const overlay = document.getElementById(
        "workspace-sidebar-overlay"
    );

    const main = shell?.querySelector(
        ".ed-app-main"
    );

    const skipLink = document.querySelector(
        ".ed-skip-link"
    );

    const toggleIcon = toggle?.querySelector(".bi");

    if (
        !shell ||
        !sidebar ||
        !toggle ||
        !close ||
        !overlay ||
        !main ||
        !toggleIcon
    ) {
        return null;
    }

    if (shell.dataset.sidebarInitialized === "true") {
        return null;
    }

    const storage = getBrowserStorage();

    const mediaQuery = window.matchMedia(
        `(min-width: ${SIDEBAR_CONFIG.desktopBreakpoint}px)`
    );

    function getViewportWidth() {
        return mediaQuery.matches
            ? SIDEBAR_CONFIG.desktopBreakpoint
            : SIDEBAR_CONFIG.desktopBreakpoint - 1;
    }

    let state = createSidebarState({
        viewportWidth: getViewportWidth(),
        desktopCollapsed: readSidebarPreference(storage)
    });

    const events = new AbortController();

    const listenerOptions = {
        signal: events.signal
    };

    let destroyed = false;
    const tooltipManager =
    createSidebarTooltipManager(sidebar);

    const originalTabIndex =
        sidebar.getAttribute("tabindex");

    sidebar.setAttribute("tabindex", "-1");

    function focusSidebar() {
        const elements =
            getFocusableElements(sidebar);

        const target = elements.includes(close)
            ? close
            : elements[0] ?? sidebar;

        target.focus({
            preventScroll: true
        });
    }

    function focusToggle() {
        toggle.focus({
            preventScroll: true
        });
    }

    function render() {
        const view = getSidebarViewModel(state);

        shell.dataset.sidebarMode = view.mode;

        shell.style.setProperty(
            "--ed-sidebar-current-width",
            `${view.width}px`
        );

        shell.classList.toggle(
            "ed-sidebar-collapsed",
            view.mode === "desktop-collapsed"
        );

        shell.classList.toggle(
            "ed-sidebar-mobile-open",
            view.mode === "mobile-open"
        );

        shell.classList.toggle(
            "ed-sidebar-mobile-closed",
            view.mode === "mobile-closed"
        );

        toggle.hidden = false;

        toggle.setAttribute(
            "aria-expanded",
            String(view.expanded)
        );

        toggle.setAttribute(
            "aria-label",
            view.toggleLabel
        );

        toggle.title = view.toggleLabel;

        toggleIcon.className =
            `bi ${view.toggleIcon}`;

        close.hidden = !view.closeVisible;

        close.removeAttribute("aria-expanded");

        overlay.hidden = !view.overlayVisible;

        if (view.overlayVisible) {
            sidebar.hidden = false;
            sidebar.inert = false;

            applySidebarDialogSemantics(
                sidebar,
                state
            );

            if (!sidebar.contains(
                document.activeElement
            )) {
                focusSidebar();
            }

            main.inert = true;

            if (skipLink) {
                skipLink.inert = true;
            }
        } else {
            main.inert = false;

            if (skipLink) {
                skipLink.inert = false;
            }

            if (
                view.sidebarHidden &&
                sidebar.contains(document.activeElement)
            ) {
                focusToggle();
            }

            sidebar.hidden = view.sidebarHidden;
            sidebar.inert = view.sidebarHidden;

            applySidebarDialogSemantics(
                sidebar,
                state
            );
        }

        document.body.classList.toggle(
            "ed-workspace-scroll-locked",
            view.scrollLocked
        );

        tooltipManager.sync(state);
    }

    function closeMobilePanel() {
        if (state.isDesktop || !state.mobileOpen) {
            return;
        }

        state = closeMobileSidebar(state);

        render();

        focusToggle();
    }

    function handleToggle() {
        state = toggleSidebar(state);

        if (state.isDesktop) {
            saveSidebarPreference(
                storage,
                state.desktopCollapsed
            );
        }

        render();

        if (shouldTrapSidebarFocus(state)) {
            focusSidebar();
        } else {
            focusToggle();
        }
    }

    function handleViewportChange() {
        const previousState = state;

        const focusWasInSidebar =
            sidebar.contains(document.activeElement);

        const focusWasOnClose =
            document.activeElement === close;

        state = updateSidebarViewport(
            state,
            getViewportWidth()
        );

        render();

        if (shouldRestoreSidebarFocus({
            previousState,
            nextState: state,
            focusWasInSidebar,
            focusWasOnClose
        })) {
            focusToggle();
        }
    }

    function handleKeydown(event) {
    if (event.defaultPrevented) {
        return;
    }

    if (
        event.key === "Escape" &&
        state.isDesktop
    ) {
        tooltipManager.hideAll();

        return;
    }

    if (!shouldTrapSidebarFocus(state)) {
        return;
    }

    if (event.key === "Escape") {
        event.preventDefault();

        closeMobilePanel();

        return;
    }

    handleSidebarFocusTrap(
        event,
        sidebar,
        state
    );
}

    function handleFocusIn(event) {
        if (
            shouldTrapSidebarFocus(state) &&
            !sidebar.contains(event.target)
        ) {
            focusSidebar();
        }
    }

    toggle.addEventListener(
        "click",
        handleToggle,
        listenerOptions
    );

    close.addEventListener(
        "click",
        closeMobilePanel,
        listenerOptions
    );

    overlay.addEventListener(
        "click",
        closeMobilePanel,
        listenerOptions
    );

    mediaQuery.addEventListener(
        "change",
        handleViewportChange,
        listenerOptions
    );

    document.addEventListener(
        "keydown",
        handleKeydown,
        listenerOptions
    );

    document.addEventListener(
        "focusin",
        handleFocusIn,
        listenerOptions
    );

    shell.dataset.sidebarInitialized = "true";

    render();

    return {
        getState() {
            return { ...state };
        },

        destroy() {
            if (destroyed) {
                return;
            }

            destroyed = true;

            events.abort();

            tooltipManager.destroy();

            const focusWasInSidebar =
                sidebar.contains(document.activeElement);

            const focusWasOnToggle =
                document.activeElement === toggle;

            main.inert = false;

            if (skipLink) {
                skipLink.inert = false;
            }

            sidebar.hidden = false;
            sidebar.inert = false;

            sidebar.removeAttribute("role");
            sidebar.removeAttribute("aria-modal");
            sidebar.removeAttribute("aria-label");
            sidebar.removeAttribute("aria-hidden");

            if (originalTabIndex === null) {
                sidebar.removeAttribute("tabindex");
            } else {
                sidebar.setAttribute(
                    "tabindex",
                    originalTabIndex
                );
            }

            if (focusWasInSidebar || focusWasOnToggle) {
                const mainContent =
                    document.getElementById("main-content");

                mainContent?.focus({
                    preventScroll: true
                });
            }

            close.hidden = true;
            overlay.hidden = true;
            toggle.hidden = true;

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.classList.remove(
                "ed-workspace-scroll-locked"
            );

            shell.classList.remove(
                "ed-sidebar-collapsed",
                "ed-sidebar-mobile-open",
                "ed-sidebar-mobile-closed"
            );

            shell.style.removeProperty(
                "--ed-sidebar-current-width"
            );

            delete shell.dataset.sidebarMode;
            delete shell.dataset.sidebarInitialized;
        }
    };
}
