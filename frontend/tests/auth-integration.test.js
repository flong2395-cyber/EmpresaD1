import test from "node:test";
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import {
    AUTH_ROUTES,
    AUTH_INTEGRATION_CONFIG,
    isKnownAuthRoute,
    resolveAuthRoute,
    isProtectedAccessAvailable
} from "../assets/js/core/auth-routes.js";

import {
    DEMO_CONFIG,
    getDemoScreens,
    getDemoDestination
} from "../assets/js/modules/auth/demo-navigation.js";

import {
    ACCESS_ROUTES
} from "../assets/js/modules/auth/access-status.js";

import {
    validateLogin
} from "../assets/js/modules/auth/login.js";

import {
    validateMfaCode
} from "../assets/js/modules/auth/mfa.js";

import {
    validateMfaSetup
} from "../assets/js/modules/auth/mfa-setup.js";

import {
    getDemoRecoveryCodes,
    confirmRecoveryBackup
} from "../assets/js/modules/auth/recovery-codes.js";

const ROOT = new URL("../", import.meta.url);

const AUTH_PAGES = Object.values(AUTH_ROUTES)
    .filter(route => route.startsWith("/auth/"));

function readPage(route) {
    return readFileSync(
        new URL(route.slice(1), ROOT),
        "utf8"
    );
}

function fileExists(route) {
    return existsSync(
        new URL(route.slice(1), ROOT)
    );
}

test("INT-01: Registers eight authentication pages", () => {
    assert.equal(AUTH_PAGES.length, 8);
});

test("INT-02: Every authentication page exists", () => {
    AUTH_PAGES.forEach(route => {
        assert.ok(fileExists(route), route);
    });
});

test("INT-03: Corporate home exists", () => {
    assert.ok(fileExists(AUTH_ROUTES.PUBLIC_HOME));
});

test("INT-04: Demo catalog exists", () => {
    assert.ok(
        fileExists("/design-system/authentication.html")
    );
});

test("INT-05: Demo routes match authentication routes", () => {
    const destinations = getDemoScreens()
        .map(screen => screen.href);

    assert.deepEqual(
        [...destinations].sort(),
        [...AUTH_PAGES].sort()
    );
});

test("INT-06: Demo destinations are recognized", () => {
    getDemoScreens().forEach(screen => {
        assert.ok(
            isKnownAuthRoute(
                getDemoDestination(screen.id)
            )
        );
    });
});

test("INT-07: Access status routes are centralized", () => {
    assert.equal(
        ACCESS_ROUTES.LOGIN,
        AUTH_ROUTES.LOGIN
    );

    assert.equal(
        ACCESS_ROUTES.PUBLIC_HOME,
        AUTH_ROUTES.PUBLIC_HOME
    );

    assert.equal(
        ACCESS_ROUTES.SESSION_EXPIRED,
        AUTH_ROUTES.SESSION_EXPIRED
    );

    assert.equal(
        ACCESS_ROUTES.ACCESS_DENIED,
        AUTH_ROUTES.ACCESS_DENIED
    );
});

test("INT-08: External redirects are rejected", () => {
    const destinations = [
        "https://example.com",
        "//example.com",
        "javascript:void(0)",
        "/auth/login.html?next=https://example.com"
    ];

    destinations.forEach(destination => {
        assert.equal(
            resolveAuthRoute(destination),
            AUTH_ROUTES.LOGIN
        );
    });
});

test("INT-09: Protected destinations are rejected", () => {
    [
        "/workspace/index.html",
        "/administration/index.html"
    ].forEach(destination => {
        assert.equal(
            isKnownAuthRoute(destination),
            false
        );
    });
});

test("INT-10: Authentication pages are marked noindex", () => {
    AUTH_PAGES.forEach(route => {
        assert.match(
            readPage(route),
            /noindex/i,
            route
        );
    });
});

test("INT-11: Authentication pages use shared styles", () => {
    AUTH_PAGES.forEach(route => {
        assert.ok(
            readPage(route).includes(
                "/assets/css/main.css"
            ),
            route
        );
    });
});

test("INT-12: Authentication pages use theme controller", () => {
    AUTH_PAGES.forEach(route => {
        assert.ok(
            readPage(route).includes(
                "/assets/js/components/theme.js"
            ),
            route
        );
    });
});

test("INT-13: Login links to password reset", () => {
    const html = readPage(AUTH_ROUTES.LOGIN);

    assert.match(
        html,
        /<a\b[^>]*id=["']forgot-password["'][^>]*>/i
    );

    assert.ok(
        html.includes(AUTH_ROUTES.PASSWORD_RESET)
    );
});

test("INT-14: Login does not link to protected areas", () => {
    const html = readPage(AUTH_ROUTES.LOGIN);

    assert.doesNotMatch(
        html,
        /href\s*=\s*["']\/(?:workspace|administration)\//i
    );
});

test("INT-15: Valid login remains a local validation", () => {
    const result = validateLogin({
        email: "demo@example.com",
        password: "DemoPassword123!"
    });

    assert.equal(result.valid, true);

    assert.equal(
        AUTH_INTEGRATION_CONFIG.authenticationEnabled,
        false
    );
});

test("INT-16: Invalid login is rejected", () => {
    const result = validateLogin({
        email: "invalid-email",
        password: ""
    });

    assert.equal(result.valid, false);
});

test("INT-17: MFA accepts six-digit format only", () => {
    assert.equal(
        validateMfaCode("123456").valid,
        true
    );

    assert.equal(
        validateMfaCode("12345").valid,
        false
    );
});

test("INT-18: MFA setup does not activate authentication", () => {
    const result = validateMfaSetup("123456");

    assert.equal(result.activated, false);
    assert.equal(result.enrollmentAvailable, false);
});

test("INT-19: Recovery codes are fictitious", () => {
    const codes = getDemoRecoveryCodes();

    assert.equal(codes.length, 10);

    codes.forEach(code => {
        assert.match(code, /^DEMO-\d{4}$/);
    });
});

test("INT-20: Recovery backup does not authenticate", () => {
    const result = confirmRecoveryBackup({
        acknowledged: true,
        backupCompleted: true
    });

    assert.equal(result.authenticated, false);
    assert.equal(result.mfaActivated, false);
    assert.equal(result.recoveryEnabled, false);
});

test("INT-21: Session management remains disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.sessionManagementEnabled,
        false
    );
});

test("INT-22: Authorization remains disabled", () => {
    assert.equal(
        AUTH_INTEGRATION_CONFIG.authorizationEnabled,
        false
    );
});

test("INT-23: Protected access remains unavailable", () => {
    assert.equal(
        isProtectedAccessAvailable(),
        false
    );

    assert.equal(
        AUTH_INTEGRATION_CONFIG.workspaceAccessEnabled,
        false
    );

    assert.equal(
        AUTH_INTEGRATION_CONFIG.administrationAccessEnabled,
        false
    );
});

test("INT-24: Demo does not enable authentication", () => {
    assert.equal(
        DEMO_CONFIG.authenticationEnabled,
        false
    );

    assert.equal(
        DEMO_CONFIG.protectedAccessEnabled,
        false
    );
});

test("INT-25: Demo is designated for development only", () => {
    assert.equal(
        DEMO_CONFIG.productionAvailable,
        false
    );

    assert.match(
        readPage("/design-system/authentication.html"),
        /noindex/i
    );
});
