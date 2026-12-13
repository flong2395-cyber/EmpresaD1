import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync
} from "node:fs";

import {
    AUTH_ROUTES
} from "../assets/js/core/auth-routes.js";

import {
    DEMO_CATEGORIES,
    DEMO_CONFIG,
    isKnownDemoCategory,
    getDemoScreens,
    getDemoScreen,
    getDemoDestination,
    getDemoSummary
} from "../assets/js/modules/auth/demo-navigation.js";

test("Uses demonstration mode", () => {
    assert.equal(DEMO_CONFIG.mode, "demonstration");
});

test("Does not enable production availability", () => {
    assert.equal(
        DEMO_CONFIG.productionAvailable,
        false
    );
});

test("Does not enable authentication", () => {
    assert.equal(
        DEMO_CONFIG.authenticationEnabled,
        false
    );
});

test("Does not enable protected access", () => {
    assert.equal(
        DEMO_CONFIG.protectedAccessEnabled,
        false
    );
});

test("Keeps configuration immutable", () => {
    assert.ok(Object.isFrozen(DEMO_CONFIG));
    assert.ok(Object.isFrozen(DEMO_CATEGORIES));
});

test("Returns eight screens by default", () => {
    assert.equal(getDemoScreens().length, 8);
});

test("Returns all screens explicitly", () => {
    assert.equal(getDemoScreens("all").length, 8);
});

test("Returns three identity screens", () => {
    assert.equal(
        getDemoScreens("identity").length,
        3
    );
});

test("Returns three recovery screens", () => {
    assert.equal(
        getDemoScreens("recovery").length,
        3
    );
});

test("Returns two status screens", () => {
    assert.equal(
        getDemoScreens("status").length,
        2
    );
});

test("Recognizes valid categories", () => {
    Object.values(DEMO_CATEGORIES).forEach(value => {
        assert.equal(
            isKnownDemoCategory(value),
            true
        );
    });
});

test("Rejects unknown categories", () => {
    [
        "unknown",
        "",
        null,
        123,
        {},
        []
    ].forEach(value => {
        assert.equal(
            isKnownDemoCategory(value),
            false
        );
    });
});

test("Returns no screens for invalid categories", () => {
    assert.deepEqual(
        getDemoScreens("unknown"),
        []
    );
});

test("Rejects inherited category names", () => {
    [
        "constructor",
        "toString",
        "__proto__"
    ].forEach(value => {
        assert.equal(
            isKnownDemoCategory(value),
            false
        );
    });
});

test("Returns unique screen identifiers", () => {
    const ids = getDemoScreens().map(
        screen => screen.id
    );

    assert.equal(new Set(ids).size, 8);
});

test("Returns unique screen destinations", () => {
    const routes = getDemoScreens().map(
        screen => screen.href
    );

    assert.equal(new Set(routes).size, 8);
});

test("Uses centralized authentication routes", () => {
    const expected = Object.values(AUTH_ROUTES)
        .filter(route => route.startsWith("/auth/"));

    const actual = getDemoScreens()
        .map(screen => screen.href);

    assert.deepEqual(
        [...actual].sort(),
        [...expected].sort()
    );
});

test("All screen files exist", () => {
    getDemoScreens().forEach(screen => {
        const file = new URL(
            `..${screen.href}`,
            import.meta.url
        );

        assert.ok(
            existsSync(file),
            `Missing file: ${screen.href}`
        );
    });
});

test("Returns screen information by identifier", () => {
    const screen = getDemoScreen("login");

    assert.equal(screen.id, "login");
    assert.equal(screen.href, AUTH_ROUTES.LOGIN);
});

test("Rejects unknown screen identifiers", () => {
    [
        null,
        undefined,
        "",
        123,
        "unknown",
        "__proto__"
    ].forEach(value => {
        assert.equal(
            getDemoScreen(value),
            null
        );
    });
});

test("Resolves registered screen destinations", () => {
    getDemoScreens().forEach(screen => {
        assert.equal(
            getDemoDestination(screen.id),
            screen.href
        );
    });
});

test("Rejects arbitrary destinations", () => {
    [
        "https://example.com",
        "//example.com",
        "javascript:void(0)",
        "/workspace/index.html",
        "/administration/index.html"
    ].forEach(value => {
        assert.equal(
            getDemoDestination(value),
            null
        );
    });
});

test("Returns independent screen objects", () => {
    const first = getDemoScreens();

    first[0].title = "Modified";

    assert.equal(
        getDemoScreen("login").title,
        "Inicio de sesión"
    );
});

test("Returns correct catalog summary", () => {
    assert.deepEqual(
        getDemoSummary(),
        {
            total: 8,
            identity: 3,
            recovery: 3,
            status: 2
        }
    );
});
