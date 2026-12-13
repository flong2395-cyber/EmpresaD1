import test from "node:test";
import assert from "node:assert/strict";

import {
    SIDEBAR_ACCESSIBILITY_CONFIG,
    getFocusTrapTarget,
    shouldTrapSidebarFocus,
    getSidebarAccessibilityModel,
    normalizeNavigationLabel,
    getNavigationAccessibility,
    isFocusableElement,
    getFocusableElements,
    applySidebarDialogSemantics,
    handleSidebarFocusTrap
} from "../assets/js/modules/workspace/sidebar-accessibility.js";

function desktop(collapsed = false) {
    return {
        isDesktop: true,
        desktopCollapsed: collapsed,
        mobileOpen: false
    };
}

function mobile(open = false) {
    return {
        isDesktop: false,
        desktopCollapsed: false,
        mobileOpen: open
    };
}

test("Accessibility configuration is immutable", () => {
    assert.ok(
        Object.isFrozen(
            SIDEBAR_ACCESSIBILITY_CONFIG
        )
    );
});

test("Empty focus list returns no target", () => {
    assert.equal(
        getFocusTrapTarget({ count: 0 }),
        null
    );
});

test("Invalid focus counts are rejected", () => {
    for (const count of [-1, 1.5, NaN, "3"]) {
        assert.equal(
            getFocusTrapTarget({ count }),
            null
        );
    }
});

test("Tab wraps from last to first", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: 2
        }),
        0
    );
});

test("Shift Tab wraps from first to last", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: 0,
            shiftKey: true
        }),
        2
    );
});

test("Normal forward navigation is preserved", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: 1
        }),
        null
    );
});

test("Normal backward navigation is preserved", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: 1,
            shiftKey: true
        }),
        null
    );
});

test("External focus enters first element", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: -1
        }),
        0
    );
});

test("External reverse focus enters last element", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 3,
            currentIndex: -1,
            shiftKey: true
        }),
        2
    );
});

test("Single focusable element retains focus", () => {
    assert.equal(
        getFocusTrapTarget({
            count: 1,
            currentIndex: 0
        }),
        0
    );

    assert.equal(
        getFocusTrapTarget({
            count: 1,
            currentIndex: 0,
            shiftKey: true
        }),
        0
    );
});

test("Desktop does not trap focus", () => {
    assert.equal(
        shouldTrapSidebarFocus(desktop()),
        false
    );

    assert.equal(
        shouldTrapSidebarFocus(desktop(true)),
        false
    );
});

test("Closed mobile panel does not trap focus", () => {
    assert.equal(
        shouldTrapSidebarFocus(mobile()),
        false
    );
});

test("Open mobile panel traps focus", () => {
    assert.equal(
        shouldTrapSidebarFocus(mobile(true)),
        true
    );
});

test("Missing state does not trap focus", () => {
    assert.equal(
        shouldTrapSidebarFocus(null),
        false
    );
});

test("Desktop does not use dialog semantics", () => {
    const model =
        getSidebarAccessibilityModel(desktop());

    assert.equal(model.role, null);
    assert.equal(model.ariaModal, null);
    assert.equal(model.ariaHidden, null);
});

test("Collapsed desktop enables tooltips", () => {
    assert.equal(
        getSidebarAccessibilityModel(
            desktop(true)
        ).showTooltips,
        true
    );
});

test("Expanded desktop disables tooltips", () => {
    assert.equal(
        getSidebarAccessibilityModel(
            desktop()
        ).showTooltips,
        false
    );
});

test("Closed mobile panel is aria hidden", () => {
    const model =
        getSidebarAccessibilityModel(mobile());

    assert.equal(model.ariaHidden, "true");
    assert.equal(model.role, null);
    assert.equal(model.trapFocus, false);
});

test("Open mobile panel uses dialog semantics", () => {
    const model =
        getSidebarAccessibilityModel(mobile(true));

    assert.equal(model.role, "dialog");
    assert.equal(model.ariaModal, "true");
    assert.equal(model.ariaHidden, null);
    assert.equal(model.trapFocus, true);
});

test("Mobile dialog has accessible name", () => {
    const model =
        getSidebarAccessibilityModel(mobile(true));

    assert.equal(
        model.ariaLabel,
        "Menú de navegación del Workspace"
    );
});

test("Mobile panel does not enable desktop tooltips", () => {
    assert.equal(
        getSidebarAccessibilityModel(
            mobile(true)
        ).showTooltips,
        false
    );
});

test("Navigation labels normalize whitespace", () => {
    assert.equal(
        normalizeNavigationLabel(
            "  Mi    perfil  "
        ),
        "Mi perfil"
    );
});

test("Invalid navigation labels return empty string", () => {
    assert.equal(
        normalizeNavigationLabel(null),
        ""
    );

    assert.equal(
        normalizeNavigationLabel(123),
        ""
    );
});

test("Active available navigation uses aria current", () => {
    assert.deepEqual(
        getNavigationAccessibility({
            label: "Inicio",
            active: true,
            available: true
        }),
        {
            accessibleName: "Inicio",
            ariaCurrent: "page",
            ariaDisabled: null
        }
    );
});

test("Unavailable navigation uses aria disabled", () => {
    assert.deepEqual(
        getNavigationAccessibility({
            label: "Incidencias",
            available: false
        }),
        {
            accessibleName: "Incidencias",
            ariaCurrent: null,
            ariaDisabled: "true"
        }
    );
});

test("Unavailable navigation cannot be current page", () => {
    assert.equal(
        getNavigationAccessibility({
            label: "Documentos",
            active: true,
            available: false
        }).ariaCurrent,
        null
    );
});

test("Available inactive navigation is not disabled", () => {
    const model =
        getNavigationAccessibility({
            label: "Inicio",
            available: true
        });

    assert.equal(model.ariaCurrent, null);
    assert.equal(model.ariaDisabled, null);
});

test("Invalid focusable elements are rejected", () => {
    assert.equal(
        isFocusableElement(null),
        false
    );

    assert.equal(
        isFocusableElement({}),
        false
    );
});

test("Missing container returns empty focus list", () => {
    assert.deepEqual(
        getFocusableElements(null),
        []
    );
});

test("Missing sidebar rejects dialog semantics", () => {
    assert.equal(
        applySidebarDialogSemantics(
            null,
            mobile(true)
        ),
        false
    );
});

test("Dialog semantics are applied and removed", () => {
    const attributes = new Map();

    const sidebar = {
        setAttribute(name, value) {
            attributes.set(name, value);
        },

        removeAttribute(name) {
            attributes.delete(name);
        }
    };

    assert.equal(
        applySidebarDialogSemantics(
            sidebar,
            mobile(true)
        ),
        true
    );

    assert.equal(
        attributes.get("role"),
        "dialog"
    );

    assert.equal(
        attributes.get("aria-modal"),
        "true"
    );

    applySidebarDialogSemantics(
        sidebar,
        desktop()
    );

    assert.equal(attributes.size, 0);
});

test("Focus trap ignores non Tab events", () => {
    assert.equal(
        handleSidebarFocusTrap(
            { key: "Enter" },
            {},
            mobile(true)
        ),
        false
    );
});

test("Focus trap ignores desktop navigation", () => {
    assert.equal(
        handleSidebarFocusTrap(
            { key: "Tab" },
            {},
            desktop()
        ),
        false
    );
});

test("Focus trap ignores closed mobile navigation", () => {
    assert.equal(
        handleSidebarFocusTrap(
            { key: "Tab" },
            {},
            mobile()
        ),
        false
    );
});

test("Accessibility model does not mutate state", () => {
    const state =
        Object.freeze(mobile(true));

    getSidebarAccessibilityModel(state);

    assert.equal(state.mobileOpen, true);
    assert.equal(state.isDesktop, false);
});
