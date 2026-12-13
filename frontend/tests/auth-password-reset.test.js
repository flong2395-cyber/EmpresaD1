import test from "node:test";
import assert from "node:assert/strict";

import {
    PASSWORD_RESET_CONFIG,
    RESET_GENERIC_MESSAGE,
    normalizeResetEmail,
    validateResetEmail,
    requestPasswordResetDemo
} from "../assets/js/modules/auth/password-reset.js";

test("Uses demonstration mode", () => {
    assert.equal(
        PASSWORD_RESET_CONFIG.mode,
        "demonstration"
    );
});

test("Defines the maximum email length", () => {
    assert.equal(
        PASSWORD_RESET_CONFIG.maxEmailLength,
        254
    );
});

test("Defines the proposed token lifetime", () => {
    assert.equal(
        PASSWORD_RESET_CONFIG.tokenLifetimeMinutes,
        15
    );
});

test("Disables real email delivery", () => {
    assert.equal(
        PASSWORD_RESET_CONFIG.deliveryAvailable,
        false
    );
});

test("Keeps configuration immutable", () => {
    assert.ok(
        Object.isFrozen(PASSWORD_RESET_CONFIG)
    );
});

test("Trims surrounding whitespace", () => {
    assert.equal(
        normalizeResetEmail("  employee@example.com  "),
        "employee@example.com"
    );
});

test("Preserves the original email case", () => {
    assert.equal(
        normalizeResetEmail("Employee@EXAMPLE.COM"),
        "Employee@EXAMPLE.COM"
    );
});

test("Handles invalid normalization values", () => {
    assert.equal(normalizeResetEmail(null), "");
    assert.equal(normalizeResetEmail(undefined), "");
    assert.equal(normalizeResetEmail(123), "");
});

test("Accepts valid email addresses", () => {
    assert.equal(
        validateResetEmail("employee@example.com").valid,
        true
    );
});

test("Accepts valid email aliases", () => {
    assert.equal(
        validateResetEmail(
            "employee+test@example.com"
        ).valid,
        true
    );
});

test("Accepts valid email subdomains", () => {
    assert.equal(
        validateResetEmail(
            "employee@office.example.com"
        ).valid,
        true
    );
});

test("Rejects empty email addresses", () => {
    const result = validateResetEmail("");

    assert.equal(result.valid, false);
    assert.ok(result.error);
});

test("Rejects whitespace-only email addresses", () => {
    assert.equal(
        validateResetEmail("   ").valid,
        false
    );
});

test("Rejects email addresses without an at sign", () => {
    assert.equal(
        validateResetEmail("employee.example.com").valid,
        false
    );
});

test("Rejects email addresses with multiple at signs", () => {
    assert.equal(
        validateResetEmail(
            "employee@@example.com"
        ).valid,
        false
    );
});

test("Rejects email addresses containing spaces", () => {
    assert.equal(
        validateResetEmail(
            "employee name@example.com"
        ).valid,
        false
    );
});

test("Rejects malformed email domains", () => {
    const invalid = [
        "employee@example",
        "employee@-example.com",
        "employee@example-.com",
        "employee@example..com"
    ];

    invalid.forEach(email => {
        assert.equal(
            validateResetEmail(email).valid,
            false
        );
    });
});

test("Rejects malformed local parts", () => {
    const invalid = [
        ".employee@example.com",
        "employee.@example.com",
        "employee..name@example.com"
    ];

    invalid.forEach(email => {
        assert.equal(
            validateResetEmail(email).valid,
            false
        );
    });
});

test("Rejects email addresses longer than 254 characters", () => {
    const email = `${"a".repeat(243)}@example.com`;

    assert.ok(email.length > 254);
    assert.equal(validateResetEmail(email).valid, false);
});

test("Accepts email addresses at the maximum boundary", () => {
    const email = [
        `${"a".repeat(64)}@`,
        "b".repeat(63),
        ".",
        "c".repeat(63),
        ".",
        "d".repeat(57),
        ".com"
    ].join("");

    assert.equal(email.length, 254);
    assert.equal(validateResetEmail(email).valid, true);
});

test("Rejects local parts longer than 64 characters", () => {
    const email = `${"a".repeat(65)}@example.com`;

    assert.equal(validateResetEmail(email).valid, false);
});

test("Accepts valid demonstration requests", () => {
    const result = requestPasswordResetDemo(
        "employee@example.com"
    );

    assert.equal(result.valid, true);
    assert.equal(result.accepted, true);
    assert.equal(result.error, "");
});

test("Rejects invalid demonstration requests", () => {
    const result = requestPasswordResetDemo("invalid");

    assert.equal(result.valid, false);
    assert.equal(result.accepted, false);
    assert.ok(result.error);
    assert.equal(result.message, "");
});

test("Returns identical responses for valid addresses", () => {
    const first = requestPasswordResetDemo(
        "employee@example.com"
    );

    const second = requestPasswordResetDemo(
        "unknown@example.org"
    );

    assert.deepEqual(first, second);
});

test("Returns a generic account-independent message", () => {
    const result = requestPasswordResetDemo(
        "employee@example.com"
    );

    assert.equal(
        result.message,
        RESET_GENERIC_MESSAGE
    );

    assert.ok(
        result.message.includes("Si existe una cuenta")
    );
});

test("Never reports real email delivery", () => {
    const result = requestPasswordResetDemo(
        "employee@example.com"
    );

    assert.equal(result.delivered, false);

    assert.ok(
        result.message.includes(
            "no se ha enviado ningún correo"
        )
    );
});

test("Never authenticates or changes passwords", () => {
    const result = requestPasswordResetDemo(
        "employee@example.com"
    );

    assert.equal(result.authenticated, false);
    assert.equal(result.passwordChanged, false);
});

test("Does not expose email or account information", () => {
    const email = "employee@example.com";

    const result = requestPasswordResetDemo(email);

    assert.equal(
        JSON.stringify(result).includes(email),
        false
    );

    assert.equal("email" in result, false);
    assert.equal("user" in result, false);
    assert.equal("accountExists" in result, false);
});

test("Does not generate recovery credentials", () => {
    const result = requestPasswordResetDemo(
        "employee@example.com"
    );

    assert.equal("token" in result, false);
    assert.equal("secret" in result, false);
    assert.equal("resetUrl" in result, false);
});

test("Handles invalid request types safely", () => {
    [null, undefined, {}, [], 123].forEach(value => {
        const result = requestPasswordResetDemo(value);

        assert.equal(result.valid, false);
        assert.equal(result.accepted, false);
        assert.equal(result.delivered, false);
    });
});
