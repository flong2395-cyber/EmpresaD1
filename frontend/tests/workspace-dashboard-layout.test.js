import test from "node:test";
import assert from "node:assert/strict";

import {
    readFileSync
} from "node:fs";

import {
    DASHBOARD_PANELS,
    getDashboardPanelDefinition,
    createDashboardHeading,
    createDashboardPlaceholder,
    createDashboardPanel,
    createEmployeeDashboard,
    mountEmployeeDashboard
} from "../assets/js/components/dashboard.js";

function readSource(path) {
    return readFileSync(
        new URL(path, import.meta.url),
        "utf8"
    );
}

const html = readSource(
    "../workspace/index.html"
);

const css = readSource(
    "../assets/css/dashboard.css"
);

const entry = readSource(
    "../assets/js/pages/workspace/index.js"
);

const component = readSource(
    "../assets/js/components/dashboard.js"
);

test("Dashboard defines nine panels", () => {
    assert.equal(DASHBOARD_PANELS.length, 9);
});

test("Dashboard panel catalog is immutable", () => {
    assert.ok(Object.isFrozen(DASHBOARD_PANELS));
});

test("Individual panel definitions are immutable", () => {
    assert.ok(
        DASHBOARD_PANELS.every(Object.isFrozen)
    );
});

test("Panel identifiers are unique", () => {
    const ids = DASHBOARD_PANELS.map(
        item => item.id
    );

    assert.equal(
        new Set(ids).size,
        ids.length
    );
});

test("Every panel has a title and icon", () => {
    assert.ok(
        DASHBOARD_PANELS.every(
            item =>
                item.title.trim() &&
                item.icon.startsWith("bi-")
        )
    );
});

test("Calendar panel is available", () => {
    assert.equal(
        getDashboardPanelDefinition("calendar").title,
        "Calendario laboral"
    );
});

test("Next shift panel is available", () => {
    assert.equal(
        getDashboardPanelDefinition("next-shift").title,
        "Próximo turno"
    );
});

test("Unknown panel returns null", () => {
    assert.equal(
        getDashboardPanelDefinition("unknown"),
        null
    );
});

test("Missing panel identifier returns null", () => {
    assert.equal(
        getDashboardPanelDefinition(),
        null
    );
});

test("Panel definitions are independent copies", () => {
    const panel =
        getDashboardPanelDefinition("calendar");

    panel.title = "Modified";

    assert.equal(
        getDashboardPanelDefinition("calendar").title,
        "Calendario laboral"
    );
});

test("Dashboard heading component is exported", () => {
    assert.equal(
        typeof createDashboardHeading,
        "function"
    );
});

test("Dashboard placeholder is exported", () => {
    assert.equal(
        typeof createDashboardPlaceholder,
        "function"
    );
});

test("Dashboard panel component is exported", () => {
    assert.equal(
        typeof createDashboardPanel,
        "function"
    );
});

test("Dashboard component is exported", () => {
    assert.equal(
        typeof createEmployeeDashboard,
        "function"
    );
});

test("Dashboard mount function is exported", () => {
    assert.equal(
        typeof mountEmployeeDashboard,
        "function"
    );
});

test("Workspace includes Dashboard mount point", () => {
    assert.match(
        html,
        /id="employee-dashboard"/
    );
});

test("Workspace includes Dashboard stylesheet", () => {
    assert.match(
        html,
        /href="\/assets\/css\/dashboard\.css"/
    );
});

test("Previous welcome placeholder is removed", () => {
    assert.doesNotMatch(
        html,
        /class="ed-workspace-welcome"/
    );

    assert.doesNotMatch(
        html,
        /class="ed-workspace-placeholder"/
    );
});

test("Workspace demo banner is preserved", () => {
    assert.match(
        html,
        /ed-workspace-demo-banner/
    );
});

test("Workspace accessibility structure is preserved", () => {
    assert.match(html, /ed-skip-link/);
    assert.match(html, /id="main-content"/);
    assert.match(html, /id="workspace-sidebar"/);
});

test("Workspace entry mounts employee Dashboard", () => {
    assert.match(
        entry,
        /mountEmployeeDashboard\(\)/
    );
});

test("Workspace entry preserves sidebar initialization", () => {
    assert.match(
        entry,
        /initializeWorkspaceSidebar\(\)/
    );
});

test("Workspace entry preserves theme initialization", () => {
    assert.match(
        entry,
        /import\(\s*"\.\.\/\.\.\/components\/theme\.js"\s*\)/
    );
});

test("Dashboard uses model layer", () => {
    assert.match(
        component,
        /createDashboardViewModel/
    );
});

test("Dashboard uses safe text rendering", () => {
    assert.match(component, /\.textContent\s*=/);

    assert.doesNotMatch(
        component,
        /\.innerHTML\s*=/
    );
});

test("Dashboard panels include accessible headings", () => {
    assert.match(component, /aria-labelledby/);
    assert.match(component, /"h2"/);
});

test("Dashboard supports individual panel mounts", () => {
    assert.match(
        component,
        /dataset\.dashboardPanel/
    );
});

test("Dashboard supports four-column summary", () => {
    assert.match(
        css,
        /repeat\(4,\s*minmax\(0,\s*1fr\)\)/
    );
});

test("Dashboard supports two-column summary", () => {
    assert.match(
        css,
        /repeat\(2,\s*minmax\(0,\s*1fr\)\)/
    );
});

test("Dashboard includes mobile layout", () => {
    assert.match(
        css,
        /max-width:\s*479\.98px/
    );
});

test("Dashboard supports dark theme", () => {
    assert.match(
        css,
        /data-bs-theme="dark"/
    );
});

test("Dashboard avoids fixed content widths", () => {
    assert.match(css, /min-width:\s*0/);
    assert.match(css, /overflow-wrap:\s*anywhere/);
});
