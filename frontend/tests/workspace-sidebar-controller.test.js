import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync
} from "node:fs";

import {
    createSidebarState,
    toggleSidebar,
    openMobileSidebar,
    closeMobileSidebar,
    updateSidebarViewport
} from "../assets/js/modules/workspace/sidebar-state.js";

import {
    getSidebarViewModel,
    initializeWorkspaceSidebar,
    shouldRestoreSidebarFocus
} from "../assets/js/modules/workspace/sidebar-controller.js";

import {
    SIDEBAR_ID,
    createSidebarToggle,
    createSidebarClose,
    createSidebarOverlay
} from "../assets/js/components/workspace-sidebar.js";

function desktop(collapsed = false) {
    return createSidebarState({
        viewportWidth: 1366,
        desktopCollapsed: collapsed
    });
}

function mobile(open = false) {
    const state = createSidebarState({
        viewportWidth: 390
    });

    return open
        ? openMobileSidebar(state)
        : state;
}

const html = readFileSync(
    new URL(
        "../workspace/index.html",
        import.meta.url
    ),
    "utf8"
);

const entry = readFileSync(
    new URL(
        "../assets/js/pages/workspace/index.js",
        import.meta.url
    ),
    "utf8"
);

const shell = readFileSync(
    new URL(
        "../assets/js/components/workspace-shell.js",
        import.meta.url
    ),
    "utf8"
);

test("Expanded desktop view uses correct mode", () => {
    assert.equal(
        getSidebarViewModel(desktop()).mode,
        "desktop-expanded"
    );
});

test("Expanded desktop view uses 260 pixels", () => {
    assert.equal(
        getSidebarViewModel(desktop()).width,
        260
    );
});

test("Collapsed desktop view uses correct mode", () => {
    assert.equal(
        getSidebarViewModel(desktop(true)).mode,
        "desktop-collapsed"
    );
});

test("Collapsed desktop view uses 72 pixels", () => {
    assert.equal(
        getSidebarViewModel(desktop(true)).width,
        72
    );
});

test("Expanded desktop reports expanded state", () => {
    assert.equal(
        getSidebarViewModel(desktop()).expanded,
        true
    );
});

test("Collapsed desktop reports collapsed state", () => {
    assert.equal(
        getSidebarViewModel(desktop(true)).expanded,
        false
    );
});

test("Desktop sidebar remains visible", () => {
    assert.equal(
        getSidebarViewModel(desktop()).sidebarHidden,
        false
    );

    assert.equal(
        getSidebarViewModel(desktop(true)).sidebarHidden,
        false
    );
});

test("Desktop overlay remains disabled", () => {
    assert.equal(
        getSidebarViewModel(desktop()).overlayVisible,
        false
    );
});

test("Desktop scroll remains unlocked", () => {
    assert.equal(
        getSidebarViewModel(desktop()).scrollLocked,
        false
    );
});

test("Desktop close control remains hidden", () => {
    assert.equal(
        getSidebarViewModel(desktop()).closeVisible,
        false
    );
});

test("Closed mobile view uses correct mode", () => {
    assert.equal(
        getSidebarViewModel(mobile()).mode,
        "mobile-closed"
    );
});

test("Closed mobile view uses zero width", () => {
    assert.equal(
        getSidebarViewModel(mobile()).width,
        0
    );
});

test("Closed mobile sidebar is hidden", () => {
    assert.equal(
        getSidebarViewModel(mobile()).sidebarHidden,
        true
    );
});

test("Closed mobile overlay is hidden", () => {
    assert.equal(
        getSidebarViewModel(mobile()).overlayVisible,
        false
    );
});

test("Closed mobile scroll is unlocked", () => {
    assert.equal(
        getSidebarViewModel(mobile()).scrollLocked,
        false
    );
});

test("Open mobile view uses correct mode", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).mode,
        "mobile-open"
    );
});

test("Open mobile view uses 260 pixels", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).width,
        260
    );
});

test("Open mobile sidebar is visible", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).sidebarHidden,
        false
    );
});

test("Open mobile overlay is visible", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).overlayVisible,
        true
    );
});

test("Open mobile scroll is locked", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).scrollLocked,
        true
    );
});

test("Open mobile close control is visible", () => {
    assert.equal(
        getSidebarViewModel(mobile(true)).closeVisible,
        true
    );
});

test("Toggle labels match all four modes", () => {
    assert.equal(
        getSidebarViewModel(desktop()).toggleLabel,
        "Contraer menú lateral"
    );

    assert.equal(
        getSidebarViewModel(desktop(true)).toggleLabel,
        "Expandir menú lateral"
    );

    assert.equal(
        getSidebarViewModel(mobile()).toggleLabel,
        "Abrir menú lateral"
    );

    assert.equal(
        getSidebarViewModel(mobile(true)).toggleLabel,
        "Cerrar menú lateral"
    );
});

test("Mobile icons match open and closed modes", () => {
    assert.equal(
        getSidebarViewModel(mobile()).toggleIcon,
        "bi-list"
    );

    assert.equal(
        getSidebarViewModel(mobile(true)).toggleIcon,
        "bi-x-lg"
    );
});

test("Desktop toggle updates the view model", () => {
    const state = toggleSidebar(desktop());

    assert.equal(
        getSidebarViewModel(state).width,
        72
    );
});

test("Mobile close resets overlay and scroll lock", () => {
    const state = closeMobileSidebar(mobile(true));
    const view = getSidebarViewModel(state);

    assert.equal(view.overlayVisible, false);
    assert.equal(view.scrollLocked, false);
});

test("Desktop resize closes mobile overlay", () => {
    const state = updateSidebarViewport(
        mobile(true),
        1366
    );

    const view = getSidebarViewModel(state);

    assert.equal(view.overlayVisible, false);
    assert.equal(view.sidebarHidden, false);
});

test("View model does not mutate state", () => {
    const state = Object.freeze(desktop());

    getSidebarViewModel(state);

    assert.equal(state.desktopCollapsed, false);
    assert.equal(state.mobileOpen, false);
});

test("View model instances are independent", () => {
    const state = desktop();
    const view = getSidebarViewModel(state);

    view.width = 0;

    assert.equal(
        getSidebarViewModel(state).width,
        260
    );
});

test("Sidebar component exports expected controls", () => {
    assert.equal(SIDEBAR_ID, "workspace-sidebar");
    assert.equal(typeof createSidebarToggle, "function");
    assert.equal(typeof createSidebarClose, "function");
    assert.equal(typeof createSidebarOverlay, "function");
});

test("Sidebar controller exports initializer", () => {
    assert.equal(
        typeof initializeWorkspaceSidebar,
        "function"
    );
});

test("Workspace HTML includes shell identifier", () => {
    assert.match(
        html,
        /id="workspace-shell"/
    );
});

test("Workspace HTML includes sidebar identifier", () => {
    assert.match(
        html,
        /id="workspace-sidebar"/
    );
});

test("Workspace shell integrates sidebar controls", () => {
    assert.match(shell, /createSidebarToggle\(\)/);
    assert.match(shell, /createSidebarClose\(\)/);
    assert.match(shell, /createSidebarOverlay\(\)/);
});

test("Workspace entry initializes sidebar controller", () => {
    assert.match(
        entry,
        /initializeWorkspaceSidebar\(\)/
    );
});

test("Workspace entry preserves theme initialization", () => {
    assert.match(
        entry,
        /import\("\.\.\/\.\.\/components\/theme\.js"\)/
    );
});

/* F4-C05-F03-D02 - Accessibility integration */

const controllerSource = readFileSync(
    new URL(
        "../assets/js/modules/workspace/sidebar-controller.js",
        import.meta.url
    ),
    "utf8"
);

test("Desktop to mobile restores focus inside sidebar", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: desktop(),
            nextState: mobile(),
            focusWasInSidebar: true
        }),
        true
    );
});

test("Desktop to mobile preserves external focus", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: desktop(),
            nextState: mobile(),
            focusWasInSidebar: false
        }),
        false
    );
});

test("Mobile to desktop restores focus from close button", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: mobile(true),
            nextState: desktop(),
            focusWasInSidebar: true,
            focusWasOnClose: true
        }),
        true
    );
});

test("Mobile to desktop preserves visible navigation focus", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: mobile(true),
            nextState: desktop(),
            focusWasInSidebar: true,
            focusWasOnClose: false
        }),
        false
    );
});

test("Closing mobile restores focus from sidebar", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: mobile(true),
            nextState: mobile(),
            focusWasInSidebar: true
        }),
        true
    );
});

test("Opening mobile does not request focus restoration", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: mobile(),
            nextState: mobile(true)
        }),
        false
    );
});

test("Desktop collapse does not request focus restoration", () => {
    assert.equal(
        shouldRestoreSidebarFocus({
            previousState: desktop(),
            nextState: desktop(true),
            focusWasInSidebar: true
        }),
        false
    );
});

test("Missing states do not request focus restoration", () => {
    assert.equal(
        shouldRestoreSidebarFocus(),
        false
    );
});

test("Focus restoration does not mutate states", () => {
    const previousState =
        Object.freeze(desktop());

    const nextState =
        Object.freeze(mobile());

    shouldRestoreSidebarFocus({
        previousState,
        nextState,
        focusWasInSidebar: true
    });

    assert.equal(previousState.isDesktop, true);
    assert.equal(nextState.isDesktop, false);
});

test("Controller imports accessibility utilities", () => {
    assert.match(
        controllerSource,
        /from "\.\/sidebar-accessibility\.js"/
    );
});

test("Controller provides fallback focus destination", () => {
    assert.match(
        controllerSource,
        /sidebar\.setAttribute\("tabindex", "-1"\)/
    );
});

test("Controller integrates keyboard focus trap", () => {
    assert.match(
        controllerSource,
        /handleSidebarFocusTrap\s*\(/
    );
});

test("Controller integrates modal semantics", () => {
    assert.match(
        controllerSource,
        /applySidebarDialogSemantics\s*\(/
    );
});

test("Controller registers focus protection listener", () => {
    assert.match(
        controllerSource,
        /document\.addEventListener\(\s*"focusin"/
    );
});

test("Controller removes modal attributes during cleanup", () => {
    for (const attribute of [
        "role",
        "aria-modal",
        "aria-label",
        "aria-hidden"
    ]) {
        assert.ok(
            controllerSource.includes(
                `sidebar.removeAttribute("${attribute}")`
            )
        );
    }
});
