import test from "node:test";
import assert from "node:assert/strict";

import {
    SIDEBAR_CONFIG,
    isDesktopViewport,
    createSidebarState,
    toggleSidebar,
    openMobileSidebar,
    closeMobileSidebar,
    updateSidebarViewport,
    getSidebarMode,
    getSidebarWidth,
    isSidebarExpanded,
    shouldShowSidebarOverlay,
    shouldLockPageScroll,
    readSidebarPreference,
    saveSidebarPreference
} from "../assets/js/modules/workspace/sidebar-state.js";

function createMemoryStorage() {
    const values = new Map();

    return {
        getItem(key) {
            return values.get(key) ?? null;
        },

        setItem(key, value) {
            values.set(key, String(value));
        },

        keys() {
            return [...values.keys()];
        }
    };
}

function desktopState(collapsed = false) {
    return createSidebarState({
        viewportWidth: 1366,
        desktopCollapsed: collapsed
    });
}

function mobileState(collapsed = false) {
    return createSidebarState({
        viewportWidth: 390,
        desktopCollapsed: collapsed
    });
}

test("Sidebar configuration is immutable", () => {
    assert.ok(Object.isFrozen(SIDEBAR_CONFIG));
});

test("Uses approved sidebar dimensions", () => {
    assert.equal(SIDEBAR_CONFIG.expandedWidth, 260);
    assert.equal(SIDEBAR_CONFIG.collapsedWidth, 72);
    assert.equal(SIDEBAR_CONFIG.desktopBreakpoint, 992);
});

test("Recognizes desktop viewport", () => {
    assert.equal(isDesktopViewport(1366), true);
});

test("Recognizes exact desktop breakpoint", () => {
    assert.equal(isDesktopViewport(992), true);
});

test("Recognizes viewport below breakpoint", () => {
    assert.equal(isDesktopViewport(991), false);
});

test("Rejects invalid viewport values", () => {
    const values = [
        null,
        undefined,
        NaN,
        Infinity,
        -1,
        "1366",
        {}
    ];

    values.forEach(value => {
        assert.equal(
            isDesktopViewport(value),
            false
        );
    });
});

test("Creates expanded desktop state", () => {
    assert.deepEqual(desktopState(), {
        isDesktop: true,
        desktopCollapsed: false,
        mobileOpen: false
    });
});

test("Creates collapsed desktop state", () => {
    assert.equal(
        desktopState(true).desktopCollapsed,
        true
    );
});

test("Creates closed mobile state", () => {
    assert.deepEqual(mobileState(), {
        isDesktop: false,
        desktopCollapsed: false,
        mobileOpen: false
    });
});

test("Preserves desktop preference on mobile", () => {
    assert.equal(
        mobileState(true).desktopCollapsed,
        true
    );
});

test("Rejects non-boolean collapse preferences", () => {
    const state = createSidebarState({
        viewportWidth: 1366,
        desktopCollapsed: "true"
    });

    assert.equal(state.desktopCollapsed, false);
});

test("Collapses desktop sidebar", () => {
    const state = toggleSidebar(desktopState());

    assert.equal(state.desktopCollapsed, true);
});

test("Expands collapsed desktop sidebar", () => {
    const state = toggleSidebar(desktopState(true));

    assert.equal(state.desktopCollapsed, false);
});

test("Opens mobile sidebar", () => {
    const state = toggleSidebar(mobileState());

    assert.equal(state.mobileOpen, true);
});

test("Closes mobile sidebar", () => {
    const opened = toggleSidebar(mobileState());
    const closed = toggleSidebar(opened);

    assert.equal(closed.mobileOpen, false);
});

test("Mobile toggle preserves desktop preference", () => {
    const state = toggleSidebar(mobileState(true));

    assert.equal(state.desktopCollapsed, true);
});

test("Explicit mobile open works on mobile", () => {
    const state = openMobileSidebar(mobileState());

    assert.equal(state.mobileOpen, true);
});

test("Explicit mobile open is ignored on desktop", () => {
    const state = openMobileSidebar(desktopState());

    assert.equal(state.mobileOpen, false);
});

test("Explicit mobile close closes the panel", () => {
    const opened = openMobileSidebar(mobileState());

    assert.equal(
        closeMobileSidebar(opened).mobileOpen,
        false
    );
});

test("Switching to desktop closes mobile panel", () => {
    const opened = openMobileSidebar(mobileState());

    const state = updateSidebarViewport(
        opened,
        1366
    );

    assert.equal(state.isDesktop, true);
    assert.equal(state.mobileOpen, false);
});

test("Switching to mobile starts with closed panel", () => {
    const state = updateSidebarViewport(
        desktopState(),
        390
    );

    assert.equal(state.isDesktop, false);
    assert.equal(state.mobileOpen, false);
});

test("Viewport changes preserve desktop preference", () => {
    const state = updateSidebarViewport(
        desktopState(true),
        390
    );

    assert.equal(state.desktopCollapsed, true);
});

test("Mobile resize preserves open panel", () => {
    const opened = openMobileSidebar(mobileState());

    const state = updateSidebarViewport(
        opened,
        768
    );

    assert.equal(state.mobileOpen, true);
});

test("Reports expanded desktop mode", () => {
    assert.equal(
        getSidebarMode(desktopState()),
        "desktop-expanded"
    );
});

test("Reports collapsed desktop mode", () => {
    assert.equal(
        getSidebarMode(desktopState(true)),
        "desktop-collapsed"
    );
});

test("Reports closed mobile mode", () => {
    assert.equal(
        getSidebarMode(mobileState()),
        "mobile-closed"
    );
});

test("Reports open mobile mode", () => {
    assert.equal(
        getSidebarMode(
            openMobileSidebar(mobileState())
        ),
        "mobile-open"
    );
});

test("Calculates all sidebar widths", () => {
    assert.equal(getSidebarWidth(desktopState()), 260);

    assert.equal(
        getSidebarWidth(desktopState(true)),
        72
    );

    assert.equal(getSidebarWidth(mobileState()), 0);

    assert.equal(
        getSidebarWidth(
            openMobileSidebar(mobileState())
        ),
        260
    );
});

test("Calculates expanded state correctly", () => {
    assert.equal(
        isSidebarExpanded(desktopState()),
        true
    );

    assert.equal(
        isSidebarExpanded(desktopState(true)),
        false
    );

    assert.equal(
        isSidebarExpanded(mobileState()),
        false
    );

    assert.equal(
        isSidebarExpanded(
            openMobileSidebar(mobileState())
        ),
        true
    );
});

test("Overlay appears only for open mobile sidebar", () => {
    assert.equal(
        shouldShowSidebarOverlay(desktopState()),
        false
    );

    assert.equal(
        shouldShowSidebarOverlay(mobileState()),
        false
    );

    assert.equal(
        shouldShowSidebarOverlay(
            openMobileSidebar(mobileState())
        ),
        true
    );
});

test("Page scroll locks only for open mobile sidebar", () => {
    assert.equal(
        shouldLockPageScroll(desktopState()),
        false
    );

    assert.equal(
        shouldLockPageScroll(mobileState()),
        false
    );

    assert.equal(
        shouldLockPageScroll(
            openMobileSidebar(mobileState())
        ),
        true
    );
});

test("State transitions do not mutate original state", () => {
    const original = Object.freeze(desktopState());

    const updated = toggleSidebar(original);

    assert.equal(original.desktopCollapsed, false);
    assert.equal(updated.desktopCollapsed, true);
    assert.notEqual(original, updated);
});

test("Missing preference defaults to expanded", () => {
    assert.equal(
        readSidebarPreference(createMemoryStorage()),
        false
    );
});

test("Stores and restores collapsed preference", () => {
    const storage = createMemoryStorage();

    assert.equal(
        saveSidebarPreference(storage, true),
        true
    );

    assert.equal(
        readSidebarPreference(storage),
        true
    );
});

test("Stores and restores expanded preference", () => {
    const storage = createMemoryStorage();

    saveSidebarPreference(storage, true);
    saveSidebarPreference(storage, false);

    assert.equal(
        readSidebarPreference(storage),
        false
    );
});

test("Rejects invalid stored preferences", () => {
    const storage = createMemoryStorage();

    storage.setItem(
        SIDEBAR_CONFIG.storageKey,
        "invalid"
    );

    assert.equal(
        readSidebarPreference(storage),
        false
    );
});

test("Rejects non-boolean preference writes", () => {
    const storage = createMemoryStorage();

    assert.equal(
        saveSidebarPreference(storage, "true"),
        false
    );

    assert.deepEqual(storage.keys(), []);
});

test("Handles unavailable storage", () => {
    assert.equal(readSidebarPreference(null), false);

    assert.equal(
        saveSidebarPreference(null, true),
        false
    );
});

test("Handles storage access errors", () => {
    const storage = {
        getItem() {
            throw new Error("Storage unavailable");
        },

        setItem() {
            throw new Error("Storage unavailable");
        }
    };

    assert.equal(
        readSidebarPreference(storage),
        false
    );

    assert.equal(
        saveSidebarPreference(storage, true),
        false
    );
});

test("Stores only the visual preference key", () => {
    const storage = createMemoryStorage();

    saveSidebarPreference(storage, true);

    assert.deepEqual(storage.keys(), [
        "empresad1.sidebar.collapsed"
    ]);

    assert.equal(
        storage.getItem(SIDEBAR_CONFIG.storageKey),
        "true"
    );
});
