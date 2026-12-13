/**
 * EmpresaD1 - Workspace Sidebar State
 *
 * Manages responsive sidebar state without
 * depending on the DOM or authentication.
 */

export const SIDEBAR_CONFIG = Object.freeze({
    expandedWidth: 260,
    collapsedWidth: 72,
    desktopBreakpoint: 992,
    storageKey: "empresad1.sidebar.collapsed"
});

export function isDesktopViewport(width) {
    return (
        typeof width === "number" &&
        Number.isFinite(width) &&
        width >= SIDEBAR_CONFIG.desktopBreakpoint
    );
}

export function createSidebarState({
    viewportWidth = 0,
    desktopCollapsed = false
} = {}) {
    return {
        isDesktop: isDesktopViewport(viewportWidth),
        desktopCollapsed: desktopCollapsed === true,
        mobileOpen: false
    };
}

export function toggleSidebar(state) {
    if (state.isDesktop) {
        return {
            ...state,
            desktopCollapsed: !state.desktopCollapsed,
            mobileOpen: false
        };
    }

    return {
        ...state,
        mobileOpen: !state.mobileOpen
    };
}

export function openMobileSidebar(state) {
    return {
        ...state,
        mobileOpen: !state.isDesktop
    };
}

export function closeMobileSidebar(state) {
    return {
        ...state,
        mobileOpen: false
    };
}

export function updateSidebarViewport(state, width) {
    const isDesktop = isDesktopViewport(width);

    const breakpointChanged =
        state.isDesktop !== isDesktop;

    return {
        ...state,
        isDesktop,
        mobileOpen:
            isDesktop || breakpointChanged
                ? false
                : state.mobileOpen
    };
}

export function getSidebarMode(state) {
    if (state.isDesktop) {
        return state.desktopCollapsed
            ? "desktop-collapsed"
            : "desktop-expanded";
    }

    return state.mobileOpen
        ? "mobile-open"
        : "mobile-closed";
}

export function getSidebarWidth(state) {
    if (!state.isDesktop) {
        return state.mobileOpen
            ? SIDEBAR_CONFIG.expandedWidth
            : 0;
    }

    return state.desktopCollapsed
        ? SIDEBAR_CONFIG.collapsedWidth
        : SIDEBAR_CONFIG.expandedWidth;
}

export function isSidebarExpanded(state) {
    return state.isDesktop
        ? !state.desktopCollapsed
        : state.mobileOpen;
}

export function shouldShowSidebarOverlay(state) {
    return !state.isDesktop && state.mobileOpen;
}

export function shouldLockPageScroll(state) {
    return shouldShowSidebarOverlay(state);
}

export function readSidebarPreference(storage) {
    try {
        return storage?.getItem(
            SIDEBAR_CONFIG.storageKey
        ) === "true";
    } catch {
        return false;
    }
}

export function saveSidebarPreference(
    storage,
    collapsed
) {
    if (typeof collapsed !== "boolean") {
        return false;
    }

    try {
        if (
            !storage ||
            typeof storage.setItem !== "function"
        ) {
            return false;
        }

        storage.setItem(
            SIDEBAR_CONFIG.storageKey,
            String(collapsed)
        );

        return true;
    } catch {
        return false;
    }
}
