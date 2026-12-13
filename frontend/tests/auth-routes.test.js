import test from "node:test";
import assert from "node:assert/strict";

import {
    AUTH_ROUTES,
    AUTH_INTEGRATION_CONFIG,
    isKnownAuthRoute,
    resolveAuthRoute,
    getAuthRoute,
    getAuthIntegrationStatus,
    isProtectedAccessAvailable
} from "../assets/js/core/auth-routes.js";

test("Uses demonstration integration mode", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.mode,
        "demonstration"
    );
});

test("Keeps authentication routes immutable", () => {
    assert.ok(Object.isFrozen(AUTH_ROUTES));
});

test("Keeps integration configuration immutable", () => {
    assert.ok(
        Object.isFrozen(AUTH_INTEGRATION_CONFIG)
    );
});

test("Defines login route", () => {
    assert.equal(
        AUTH_ROUTES.LOGIN,
        "/auth/login.html"
    );
});

test("Defines MFA verification route", () => {
    assert.equal(
        AUTH_ROUTES.MFA_VERIFY,
        "/auth/mfa-verify.html"
    );
});

test("Defines password reset route", () => {
    assert.equal(
        AUTH_ROUTES.PASSWORD_RESET,
        "/auth/password-reset.html"
    );
});

test("Defines password confirmation route", () => {
    assert.equal(
        AUTH_ROUTES.PASSWORD_RESET_CONFIRM,
        "/auth/password-reset-confirm.html"
    );
});

test("Defines session expired route", () => {
    assert.equal(
        AUTH_ROUTES.SESSION_EXPIRED,
        "/auth/session-expired.html"
    );
});

test("Defines access denied route", () => {
    assert.equal(
        AUTH_ROUTES.ACCESS_DENIED,
        "/auth/access-denied.html"
    );
});

test("Defines public home route", () => {
    assert.equal(
        AUTH_ROUTES.PUBLIC_HOME,
        "/public/index.html"
    );
});

test("Recognizes all registered routes", () => {
    Object.values(AUTH_ROUTES).forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            true
        );
    });
});

test("Rejects external URLs", () => {
    [
        "https://example.com",
        "http://example.com",
        "//example.com"
    ].forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            false
        );
    });
});

test("Rejects executable URL schemes", () => {
    [
        "javascript:void(0)",
        "data:text/html,test"
    ].forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            false
        );
    });
});

test("Rejects arbitrary query strings and fragments", () => {
    [
        "/auth/login.html?next=https://example.com",
        "/auth/login.html#example"
    ].forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            false
        );
    });
});

test("Rejects encoded and traversal routes", () => {
    [
        "/%2fexample.com",
        "/auth/../auth/login.html",
        "/auth%2flogin.html"
    ].forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            false
        );
    });
});

test("Rejects invalid route input types", () => {
    [
        null,
        undefined,
        123,
        {},
        [],
        ""
    ].forEach(route => {
        assert.equal(
            isKnownAuthRoute(route),
            false
        );
    });
});

test("Preserves explicitly allowed routes", () => {
    Object.values(AUTH_ROUTES).forEach(route => {
        assert.equal(
            resolveAuthRoute(route),
            route
        );
    });
});

test("Falls back to login for unknown routes", () => {
    [
        null,
        undefined,
        "/unknown.html",
        "https://example.com"
    ].forEach(route => {
        assert.equal(
            resolveAuthRoute(route),
            AUTH_ROUTES.LOGIN
        );
    });
});

test("Resolves registered route keys", () => {
    Object.entries(AUTH_ROUTES).forEach(
        ([key, route]) => {
            assert.equal(
                getAuthRoute(key),
                route
            );
        }
    );
});

test("Rejects unknown route keys", () => {
    [
        "UNKNOWN",
        "",
        null,
        undefined,
        123
    ].forEach(key => {
        assert.equal(
            getAuthRoute(key),
            null
        );
    });
});

test("Rejects inherited object properties", () => {
    [
        "constructor",
        "toString",
        "__proto__"
    ].forEach(key => {
        assert.equal(
            getAuthRoute(key),
            null
        );
    });
});

test("Does not register protected workspace routes", () => {
    assert.equal(
        isKnownAuthRoute("/workspace/index.html"),
        false
    );
});

test("Does not register administration routes", () => {
    assert.equal(
        isKnownAuthRoute("/administration/index.html"),
        false
    );
});

test("Keeps real authentication disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.authenticationEnabled,
        false
    );
});

test("Keeps real session management disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.sessionManagementEnabled,
        false
    );
});

test("Keeps real authorization disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.authorizationEnabled,
        false
    );
});

test("Keeps protected areas disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.workspaceAccessEnabled,
        false
    );

    assert.equal(
        AUTH_INTEGRATION_CONFIG.administrationAccessEnabled,
        false
    );

    assert.equal(
        isProtectedAccessAvailable(),
        false
    );
});

test("Returns independent configuration objects", () => {
    const status = getAuthIntegrationStatus();

    status.authenticationEnabled = true;

    assert.equal(
        getAuthIntegrationStatus().authenticationEnabled,
        false
    );
});

test("Defines MFA setup route", () => {
    assert.equal(
        AUTH_ROUTES.MFA_SETUP,
        "/auth/mfa-setup.html"
    );
});

test("Defines recovery codes route", () => {
    assert.equal(
        AUTH_ROUTES.RECOVERY_CODES,
        "/auth/recovery-codes.html"
    );
});

test("Registers exactly eight authentication pages", () => {
    const routes = Object.values(AUTH_ROUTES)
        .filter(route => route.startsWith("/auth/"));

    assert.equal(routes.length, 8);
});

test("Does not contain duplicated routes", () => {
    const routes = Object.values(AUTH_ROUTES);

    assert.equal(
        new Set(routes).size,
        routes.length
    );
});

test("Keeps recovery display separate from MFA verification", () => {
    assert.notEqual(
        AUTH_ROUTES.RECOVERY_CODES,
        AUTH_ROUTES.MFA_VERIFY
    );
});

test("Does not register a protected authentication destination", () => {
    const routes = Object.values(AUTH_ROUTES);

    assert.ok(
        routes.every(route =>
            route.startsWith("/auth/") ||
            route === "/public/index.html"
        )
    );
});
