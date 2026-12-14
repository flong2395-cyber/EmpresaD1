import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    WORKSPACE_ROUTES
} from "../assets/js/core/workspace-routes.js";

import {
    getWorkspaceShellNavigation,
    getWorkspacePageTitle,
    getWorkspaceShellModel
} from "../assets/js/modules/workspace/shell.js";

const PAGE = new URL(
    "../workspace/index.html",
    import.meta.url
);

const html = readFileSync(PAGE, "utf8");

test("Workspace dashboard physically exists", () => {
    assert.ok(existsSync(PAGE));
});

test("Shell navigation contains six items", () => {
    assert.equal(
        getWorkspaceShellNavigation().length,
        6
    );
});

test("Navigation identifiers are unique", () => {
    const items = getWorkspaceShellNavigation();

    assert.equal(
        new Set(items.map(item => item.id)).size,
        items.length
    );
});

test("Navigation routes are unique", () => {
    const items = getWorkspaceShellNavigation();

    assert.equal(
        new Set(items.map(item => item.route)).size,
        items.length
    );
});

test("Dashboard is the active navigation item", () => {
    const active = getWorkspaceShellNavigation()
        .filter(item => item.active);

    assert.equal(active.length, 1);
    assert.equal(active[0].id, "dashboard");
});

test("Dashboard is available", () => {
    const item = getWorkspaceShellNavigation()
        .find(entry => entry.id === "dashboard");

    assert.equal(item.available, true);
});

test("Pending modules remain unavailable", () => {
    getWorkspaceShellNavigation()
        .filter(item => !['dashboard', 'incidents', 'maintenance', 'documents'].includes(item.id))
        .forEach(item => {
            assert.equal(item.available, false);
        });
});

test("Unavailable routes cannot become active", () => {
    const items = getWorkspaceShellNavigation(
        WORKSPACE_ROUTES.COMMUNICATIONS
    );

    assert.equal(
        items.some(item => item.active),
        false
    );
});

test("External routes cannot become active", () => {
    const items = getWorkspaceShellNavigation(
        "https://example.com"
    );

    assert.equal(
        items.some(item => item.active),
        false
    );
});

test("Navigation copies remain independent", () => {
    const items = getWorkspaceShellNavigation();

    items[0].available = false;

    assert.equal(
        getWorkspaceShellNavigation()[0].available,
        true
    );
});

test("Dashboard title is Inicio", () => {
    assert.equal(
        getWorkspacePageTitle(
            WORKSPACE_ROUTES.DASHBOARD
        ),
        "Inicio"
    );
});

test("Unknown page title uses fallback", () => {
    assert.equal(
        getWorkspacePageTitle("/unknown"),
        "Workspace"
    );
});

test("Shell model uses dashboard route", () => {
    const model = getWorkspaceShellModel();

    assert.equal(
        model.currentRoute,
        WORKSPACE_ROUTES.DASHBOARD
    );
});

test("Shell rejects unavailable destinations", () => {
    const model = getWorkspaceShellModel(
        WORKSPACE_ROUTES.COMMUNICATIONS
    );

    assert.equal(model.currentRoute, null);
});

test("Shell rejects external destinations", () => {
    const model = getWorkspaceShellModel(
        "https://example.com"
    );

    assert.equal(model.currentRoute, null);
});

test("Shell remains in demonstration mode", () => {
    assert.equal(
        getWorkspaceShellModel().demonstration,
        true
    );
});

test("Shell does not grant protected access", () => {
    assert.equal(
        getWorkspaceShellModel().protectedAccess,
        false
    );
});

test("Shell context is not authenticated", () => {
    const { context } = getWorkspaceShellModel();

    assert.equal(context.authenticated, false);
    assert.equal(context.authorized, false);
    assert.equal(context.sessionActive, false);
});

test("Shell context has no real permissions", () => {
    assert.deepEqual(
        getWorkspaceShellModel().context.permissions,
        []
    );
});

test("Shell models remain independent", () => {
    const model = getWorkspaceShellModel();

    model.context.authenticated = true;

    assert.equal(
        getWorkspaceShellModel()
            .context.authenticated,
        false
    );
});

test("Workspace HTML uses Spanish language", () => {
    assert.match(
        html,
        /<html\b[^>]*lang="es"/i
    );
});

test("Workspace HTML includes noindex", () => {
    assert.match(html, /noindex/i);
});

test("Workspace HTML includes all shell mounts", () => {
    [
        "data-workspace-sidebar",
        "data-workspace-header",
        "data-workspace-breadcrumb",
        "data-workspace-footer"
    ].forEach(attribute => {
        assert.ok(html.includes(attribute));
    });
});

test("Workspace HTML includes main landmark", () => {
    assert.match(html, /<main\b/i);
    assert.match(html, /id="main-content"/i);
});

test("Workspace HTML includes skip navigation", () => {
    assert.match(
        html,
        /href="#main-content"/i
    );
});

test("Workspace HTML declares demonstration mode", () => {
    assert.match(
        html,
        /Entorno de demostración/i
    );
});

test("Workspace HTML uses local shared styles", () => {
    assert.ok(
        html.includes("/assets/css/main.css")
    );
});

test("Workspace HTML uses its entry controller", () => {
    assert.ok(
        html.includes(
            "/assets/js/pages/workspace/index.js"
        )
    );
});

test("Workspace HTML does not include credential forms", () => {
    assert.doesNotMatch(html, /<form\b/i);

    assert.doesNotMatch(
        html,
        /type=["']password["']/i
    );
});

test("Workspace HTML has no administration links", () => {
    assert.doesNotMatch(
        html,
        /href=["']\/administration\//i
    );
});
