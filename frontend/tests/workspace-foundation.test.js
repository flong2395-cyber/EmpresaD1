import test from "node:test";
import assert from "node:assert/strict";

import {
    WORKSPACE_ROUTES,
    getWorkspaceRoute,
    isKnownWorkspaceRoute,
    getAvailableWorkspaceRoutes,
    isWorkspaceRouteAvailable,
    resolveWorkspaceRoute
} from "../assets/js/core/workspace-routes.js";

import {
    WORKSPACE_CONFIG,
    WORKSPACE_LAYOUT,
    getWorkspaceConfig,
    getWorkspaceLayout,
    isWorkspaceDemonstration,
    isWorkspaceAuthenticationEnabled,
    isWorkspaceProtectedAccessEnabled
} from "../assets/js/modules/workspace/config.js";

import {
    getDemoUser,
    getDemoOrganization,
    getWorkspaceDemoContext,
    isDemoWorkspaceContext
} from "../assets/js/modules/workspace/demo-context.js";

test("Registers seven workspace routes", () => {
    assert.equal(
        Object.keys(WORKSPACE_ROUTES).length,
        7
    );
});

test("Workspace routes are immutable", () => {
    assert.ok(Object.isFrozen(WORKSPACE_ROUTES));
});

test("Workspace routes are unique", () => {
    const routes = Object.values(WORKSPACE_ROUTES);

    assert.equal(
        new Set(routes).size,
        routes.length
    );
});

test("Resolves dashboard route by key", () => {
    assert.equal(
        getWorkspaceRoute("DASHBOARD"),
        "/workspace/index.html"
    );
});

test("Resolves all registered route keys", () => {
    Object.entries(WORKSPACE_ROUTES).forEach(
        ([key, route]) => {
            assert.equal(
                getWorkspaceRoute(key),
                route
            );
        }
    );
});

test("Rejects unknown route keys", () => {
    assert.equal(
        getWorkspaceRoute("UNKNOWN"),
        null
    );
});

test("Rejects inherited route keys", () => {
    [
        "__proto__",
        "constructor",
        "toString"
    ].forEach(key => {
        assert.equal(
            getWorkspaceRoute(key),
            null
        );
    });
});

test("Recognizes all registered workspace routes", () => {
    Object.values(WORKSPACE_ROUTES).forEach(route => {
        assert.equal(
            isKnownWorkspaceRoute(route),
            true
        );
    });
});

test("Rejects external workspace destinations", () => {
    [
        "https://example.com",
        "//example.com",
        "javascript:void(0)"
    ].forEach(route => {
        assert.equal(
            isKnownWorkspaceRoute(route),
            false
        );
    });
});

test("Rejects administration destinations", () => {
    assert.equal(
        isKnownWorkspaceRoute(
            "/administration/index.html"
        ),
        false
    );
});

test("Rejects authentication destinations", () => {
    assert.equal(
        isKnownWorkspaceRoute("/auth/login.html"),
        false
    );
});

test("Dashboard, incidents, maintenance and documents are the available routes", () => {
    assert.deepEqual(
        getAvailableWorkspaceRoutes(),
        [WORKSPACE_ROUTES.DASHBOARD, WORKSPACE_ROUTES.INCIDENTS, WORKSPACE_ROUTES.MAINTENANCE, WORKSPACE_ROUTES.DOCUMENTS]
    );
});

test("Other planned routes remain unavailable", () => {
    Object.values(WORKSPACE_ROUTES)
        .filter(route => (
            route !== WORKSPACE_ROUTES.DASHBOARD && route !== WORKSPACE_ROUTES.INCIDENTS && route !== WORKSPACE_ROUTES.MAINTENANCE && route !== WORKSPACE_ROUTES.DOCUMENTS
        ))
        .forEach(route => {
            assert.equal(
                isWorkspaceRouteAvailable(route),
                false
            );
        });
});

test("Only available destinations resolve", () => {
    assert.equal(
        resolveWorkspaceRoute(
            WORKSPACE_ROUTES.DASHBOARD
        ),
        WORKSPACE_ROUTES.DASHBOARD
    );

    assert.equal(
        resolveWorkspaceRoute(
            WORKSPACE_ROUTES.COMMUNICATIONS
        ),
        null
    );
});

test("Available route lists are independent", () => {
    const routes = getAvailableWorkspaceRoutes();

    routes.push(WORKSPACE_ROUTES.COMMUNICATIONS);

    assert.deepEqual(
        getAvailableWorkspaceRoutes(),
        [WORKSPACE_ROUTES.DASHBOARD, WORKSPACE_ROUTES.INCIDENTS, WORKSPACE_ROUTES.MAINTENANCE, WORKSPACE_ROUTES.DOCUMENTS]
    );
});

test("Workspace configuration is immutable", () => {
    assert.ok(Object.isFrozen(WORKSPACE_CONFIG));
});

test("Workspace layout is immutable", () => {
    assert.ok(Object.isFrozen(WORKSPACE_LAYOUT));
});

test("Workspace uses demonstration mode", () => {
    assert.equal(
        isWorkspaceDemonstration(),
        true
    );
});

test("Authentication remains disabled", () => {
    assert.equal(
        isWorkspaceAuthenticationEnabled(),
        false
    );
});

test("Protected access remains disabled", () => {
    assert.equal(
        isWorkspaceProtectedAccessEnabled(),
        false
    );
});

test("Production availability remains disabled", () => {
    assert.equal(
        WORKSPACE_CONFIG.productionAvailable,
        false
    );
});

test("API integration and persistence remain disabled", () => {
    assert.equal(
        WORKSPACE_CONFIG.apiIntegrationEnabled,
        false
    );

    assert.equal(
        WORKSPACE_CONFIG.persistenceEnabled,
        false
    );
});

test("Uses Spanish locale and Canary timezone", () => {
    assert.equal(
        WORKSPACE_CONFIG.locale,
        "es-ES"
    );

    assert.equal(
        WORKSPACE_CONFIG.timezone,
        "Atlantic/Canary"
    );
});

test("Configuration copies are independent", () => {
    const config = getWorkspaceConfig();

    config.authenticationEnabled = true;

    assert.equal(
        getWorkspaceConfig().authenticationEnabled,
        false
    );
});

test("Layout matches approved dimensions", () => {
    assert.deepEqual(
        getWorkspaceLayout(),
        {
            sidebarWidth: 260,
            collapsedSidebarWidth: 72,
            headerHeight: 64,
            desktopBreakpoint: 992
        }
    );
});

test("Demo user is explicitly fictitious", () => {
    const user = getDemoUser();

    assert.equal(user.demonstration, true);
    assert.equal(user.id, "DEMO-USER-001");
    assert.equal(user.email, "demo@example.com");
});

test("Demo organization uses placeholder identity", () => {
    assert.equal(
        getDemoOrganization().name,
        "Empresa S.L."
    );
});

test("Demo context does not create authentication", () => {
    const context = getWorkspaceDemoContext();

    assert.equal(context.authenticated, false);
    assert.equal(context.authorized, false);
    assert.equal(context.sessionActive, false);
    assert.equal(context.protectedAccess, false);
    assert.deepEqual(context.permissions, []);
});

test("Recognizes the valid demonstration context", () => {
    assert.equal(
        isDemoWorkspaceContext(
            getWorkspaceDemoContext()
        ),
        true
    );
});

test("Rejects malformed or privileged demo contexts", () => {
    const context = getWorkspaceDemoContext();

    const invalidContexts = [
        null,
        undefined,
        {},
        {
            ...context,
            authenticated: true
        },
        {
            ...context,
            authorized: true
        },
        {
            ...context,
            sessionActive: true
        },
        {
            ...context,
            protectedAccess: true
        },
        {
            ...context,
            permissions: ["workspace.view"]
        }
    ];

    invalidContexts.forEach(value => {
        assert.equal(
            isDemoWorkspaceContext(value),
            false
        );
    });
});
