import test from "node:test";
import assert from "node:assert/strict";

import {
    SIDEBAR_TOOLTIP_CONFIG,
    getSidebarTooltipText,
    shouldEnableSidebarTooltips,
    createSidebarTooltipOptions,
    createSidebarTooltipManager
} from "../assets/js/modules/workspace/sidebar-tooltips.js";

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

function createFixture(labels = ["Inicio", "Documentos"]) {
    const created = [];

    const elements = labels.map(label => ({
        dataset: {
            sidebarTooltip: label
        }
    }));

    const sidebar = {
        querySelectorAll() {
            return elements;
        }
    };

    class MockTooltip {
        constructor(element, options) {
            this.element = element;
            this.options = options;
            this.disposed = false;
            this.hidden = false;

            created.push(this);
        }

        dispose() {
            this.disposed = true;
        }

        hide() {
            this.hidden = true;
        }
    }

    return {
        created,
        elements,
        sidebar,

        manager: createSidebarTooltipManager(
            sidebar,
            MockTooltip
        )
    };
}

test("Tooltip configuration is immutable", () => {
    assert.ok(
        Object.isFrozen(SIDEBAR_TOOLTIP_CONFIG)
    );
});

test("Available module uses its navigation label", () => {
    assert.equal(
        getSidebarTooltipText({
            label: "Inicio",
            available: true
        }),
        "Inicio"
    );
});

test("Unavailable module includes availability status", () => {
    assert.equal(
        getSidebarTooltipText({
            label: "Documentos",
            available: false
        }),
        "Documentos — Próximamente"
    );
});

test("Tooltip normalizes whitespace", () => {
    assert.equal(
        getSidebarTooltipText({
            label: "  Mi    perfil  "
        }),
        "Mi perfil"
    );
});

test("Empty label produces no tooltip", () => {
    assert.equal(
        getSidebarTooltipText({
            label: " "
        }),
        ""
    );
});

test("Invalid label produces no tooltip", () => {
    assert.equal(
        getSidebarTooltipText({
            label: null
        }),
        ""
    );
});

test("Expanded desktop disables tooltips", () => {
    assert.equal(
        shouldEnableSidebarTooltips(desktop()),
        false
    );
});

test("Collapsed desktop enables tooltips", () => {
    assert.equal(
        shouldEnableSidebarTooltips(desktop(true)),
        true
    );
});

test("Closed mobile disables tooltips", () => {
    assert.equal(
        shouldEnableSidebarTooltips(mobile()),
        false
    );
});

test("Open mobile disables tooltips", () => {
    assert.equal(
        shouldEnableSidebarTooltips(mobile(true)),
        false
    );
});

test("Missing state disables tooltips", () => {
    assert.equal(
        shouldEnableSidebarTooltips(null),
        false
    );
});

test("Tooltip uses plain text content", () => {
    const options =
        createSidebarTooltipOptions("<b>Inicio</b>");

    assert.equal(options.html, false);
    assert.equal(options.sanitize, true);
});

test("Tooltip supports hover and focus", () => {
    assert.equal(
        createSidebarTooltipOptions("Inicio").trigger,
        "hover focus"
    );
});

test("Tooltip is rendered outside sidebar clipping", () => {
    assert.equal(
        createSidebarTooltipOptions("Inicio").container,
        "body"
    );
});

test("Tooltip options are independent", () => {
    const first =
        createSidebarTooltipOptions("Inicio");

    const second =
        createSidebarTooltipOptions("Documentos");

    first.delay.show = 999;

    assert.equal(second.delay.show, 200);
});

test("Manager creates collapsed desktop instances", () => {
    const { manager, created } = createFixture();

    assert.equal(manager.sync(desktop(true)), 2);
    assert.equal(created.length, 2);
    assert.equal(manager.getCount(), 2);
});

test("Manager does not create duplicate instances", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.sync(desktop(true));

    assert.equal(created.length, 2);
});

test("Expanding desktop disposes tooltip instances", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.sync(desktop());

    assert.equal(manager.getCount(), 0);

    assert.ok(
        created.every(item => item.disposed)
    );
});

test("Switching to mobile disposes tooltip instances", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.sync(mobile(true));

    assert.equal(manager.getCount(), 0);

    assert.ok(
        created.every(item => item.disposed)
    );
});

test("Manager recreates instances after collapse", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.sync(desktop());
    manager.sync(desktop(true));

    assert.equal(created.length, 4);
    assert.equal(manager.getCount(), 2);
});

test("Manager skips empty tooltip labels", () => {
    const { manager } =
        createFixture(["Inicio", "", " "]);

    assert.equal(manager.sync(desktop(true)), 1);
});

test("Manager disposes removed navigation elements", () => {
    const {
        manager,
        elements,
        created
    } = createFixture();

    manager.sync(desktop(true));

    elements.pop();

    assert.equal(manager.sync(desktop(true)), 1);
    assert.equal(created[1].disposed, true);
});

test("Manager hides all active instances", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.hideAll();

    assert.ok(
        created.every(item => item.hidden)
    );
});

test("Destroy disposes all tooltip instances", () => {
    const { manager, created } = createFixture();

    manager.sync(desktop(true));
    manager.destroy();

    assert.equal(manager.getCount(), 0);

    assert.ok(
        created.every(item => item.disposed)
    );
});

test("Destroyed manager cannot create new instances", () => {
    const { manager, created } = createFixture();

    manager.destroy();

    assert.equal(manager.sync(desktop(true)), 0);
    assert.equal(created.length, 0);
});

test("Repeated destroy is safe", () => {
    const { manager } = createFixture();

    manager.sync(desktop(true));

    assert.doesNotThrow(() => {
        manager.destroy();
        manager.destroy();
    });
});

test("Missing sidebar is handled safely", () => {
    const manager =
        createSidebarTooltipManager(null);

    assert.equal(manager.sync(desktop(true)), 0);
});

test("Missing Bootstrap Tooltip is handled safely", () => {
    const manager =
        createSidebarTooltipManager({}, null);

    assert.equal(manager.sync(desktop(true)), 0);
});
