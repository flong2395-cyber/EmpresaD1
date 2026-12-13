import test from "node:test";
import assert from "node:assert/strict";

import {
    ACCESS_STATUS,
    ACCESS_ROUTES,
    ACCESS_STATUS_CONFIG,
    isKnownAccessStatus,
    normalizeAccessStatus,
    getAccessStatusDefinition,
    getAccessStatusRoute,
    isAllowedAccessRoute,
    resolveAccessRoute,
    classifyAccessError,
    createAccessStatusDemo
} from "../assets/js/modules/auth/access-status.js";

test("Uses demonstration mode", () => {
    assert.equal(
        ACCESS_STATUS_CONFIG.mode,
        "demonstration"
    );
});

test("Defines proposed inactivity timeout", () => {
    assert.equal(
        ACCESS_STATUS_CONFIG.idleTimeoutMinutes,
        30
    );
});

test("Defines proposed absolute session timeout", () => {
    assert.equal(
        ACCESS_STATUS_CONFIG.absoluteTimeoutHours,
        12
    );
});

test("Disables real session management", () => {
    assert.equal(
        ACCESS_STATUS_CONFIG.realSessionManagement,
        false
    );
});

test("Disables real authorization", () => {
    assert.equal(
        ACCESS_STATUS_CONFIG.realAuthorization,
        false
    );
});

test("Keeps configuration and constants immutable", () => {
    assert.ok(Object.isFrozen(ACCESS_STATUS));
    assert.ok(Object.isFrozen(ACCESS_ROUTES));
    assert.ok(Object.isFrozen(ACCESS_STATUS_CONFIG));
});

test("Recognizes session expired status", () => {
    assert.equal(
        isKnownAccessStatus("SESSION_EXPIRED"),
        true
    );
});

test("Recognizes access denied status", () => {
    assert.equal(
        isKnownAccessStatus("ACCESS_DENIED"),
        true
    );
});

test("Rejects unknown status values", () => {
    ["unknown", "", null, undefined, 403, {}].forEach(value => {
        assert.equal(
            isKnownAccessStatus(value),
            false
        );
    });
});

test("Rejects inherited object property names", () => {
    ["constructor", "toString", "__proto__"].forEach(value => {
        assert.equal(
            isKnownAccessStatus(value),
            false
        );
    });
});

test("Preserves known status values", () => {
    Object.values(ACCESS_STATUS).forEach(value => {
        assert.equal(
            normalizeAccessStatus(value),
            value
        );
    });
});

test("Uses access denied for unknown page states", () => {
    assert.equal(
        normalizeAccessStatus("unknown"),
        ACCESS_STATUS.ACCESS_DENIED
    );
});

test("Returns session expired presentation", () => {
    const result = getAccessStatusDefinition(
        ACCESS_STATUS.SESSION_EXPIRED
    );

    assert.equal(
        result.title,
        "Tu sesión ha expirado"
    );

    assert.equal(
        result.requiresAuthentication,
        true
    );

    assert.equal(
        result.permissionDenied,
        false
    );
});

test("Returns access denied presentation", () => {
    const result = getAccessStatusDefinition(
        ACCESS_STATUS.ACCESS_DENIED
    );

    assert.equal(
        result.title,
        "Acceso denegado"
    );

    assert.equal(
        result.requiresAuthentication,
        false
    );

    assert.equal(
        result.permissionDenied,
        true
    );
});

test("Returns independent presentation objects", () => {
    const first = getAccessStatusDefinition(
        "ACCESS_DENIED"
    );

    first.title = "Modified";

    const second = getAccessStatusDefinition(
        "ACCESS_DENIED"
    );

    assert.equal(
        second.title,
        "Acceso denegado"
    );
});

test("Resolves session expired page", () => {
    assert.equal(
        getAccessStatusRoute("SESSION_EXPIRED"),
        "/auth/session-expired.html"
    );
});

test("Resolves access denied page", () => {
    assert.equal(
        getAccessStatusRoute("ACCESS_DENIED"),
        "/auth/access-denied.html"
    );
});

test("Allows explicitly defined internal routes", () => {
    Object.values(ACCESS_ROUTES).forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            true
        );
    });
});

test("Rejects external HTTP and HTTPS routes", () => {
    [
        "https://example.com",
        "http://example.com"
    ].forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            false
        );
    });
});

test("Rejects protocol-relative routes", () => {
    assert.equal(
        isAllowedAccessRoute("//example.com"),
        false
    );
});

test("Rejects executable URL schemes", () => {
    [
        "javascript:void(0)",
        "data:text/html,test"
    ].forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            false
        );
    });
});

test("Rejects arbitrary internal routes", () => {
    [
        "/administration/index.html",
        "/workspace/index.html",
        "/unknown.html"
    ].forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            false
        );
    });
});

test("Rejects query strings and fragments", () => {
    [
        "/auth/login.html?next=https://example.com",
        "/auth/login.html#example"
    ].forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            false
        );
    });
});

test("Rejects encoded and traversal route variants", () => {
    [
        "/%2fexample.com",
        "/auth/../auth/login.html",
        "/auth%2flogin.html"
    ].forEach(route => {
        assert.equal(
            isAllowedAccessRoute(route),
            false
        );
    });
});

test("Resolves unknown destinations to public home", () => {
    [
        null,
        undefined,
        "",
        123,
        "https://example.com"
    ].forEach(route => {
        assert.equal(
            resolveAccessRoute(route),
            ACCESS_ROUTES.PUBLIC_HOME
        );
    });
});

test("Preserves allowed destinations", () => {
    Object.values(ACCESS_ROUTES).forEach(route => {
        assert.equal(
            resolveAccessRoute(route),
            route
        );
    });
});

test("Classifies explicit authentication errors", () => {
    [
        "SESSION_EXPIRED",
        "AUTHENTICATION_REQUIRED"
    ].forEach(code => {
        assert.equal(
            classifyAccessError({ code }),
            ACCESS_STATUS.SESSION_EXPIRED
        );
    });
});

test("Classifies explicit authorization errors", () => {
    [
        "ACCESS_DENIED",
        "PERMISSION_DENIED"
    ].forEach(code => {
        assert.equal(
            classifyAccessError({ code }),
            ACCESS_STATUS.ACCESS_DENIED
        );
    });
});

test("Does not classify errors using HTTP status alone", () => {
    [401, 403, 404, 500].forEach(status => {
        assert.equal(
            classifyAccessError({ status }),
            null
        );
    });
});

test("Does not misclassify CSRF or unknown errors", () => {
    [
        "CSRF_FAILED",
        "RESOURCE_NOT_FOUND",
        "INTERNAL_ERROR",
        "UNKNOWN"
    ].forEach(code => {
        assert.equal(
            classifyAccessError({ code }),
            null
        );
    });
});

test("Handles malformed and inherited error objects", () => {
    const values = [
        null,
        undefined,
        403,
        "ACCESS_DENIED",
        [],
        {},
        Object.create({ code: "ACCESS_DENIED" })
    ];

    values.forEach(value => {
        assert.equal(
            classifyAccessError(value),
            null
        );
    });
});

test("Never changes real session or permission state", () => {
    Object.values(ACCESS_STATUS).forEach(status => {
        const result = createAccessStatusDemo(status);

        assert.equal(result.demonstration, true);
        assert.equal(result.sessionChecked, false);
        assert.equal(result.sessionRevoked, false);
        assert.equal(result.permissionsChecked, false);
        assert.equal(result.permissionsChanged, false);
        assert.equal(result.authenticated, false);

        [
            "user",
            "token",
            "sessionId",
            "roles",
            "permissions",
            "resourceId"
        ].forEach(key => {
            assert.equal(key in result, false);
        });
    });
});
