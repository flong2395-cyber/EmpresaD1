
import test from "node:test";
import assert from "node:assert/strict";

import {
    normalizeEmail,
    isValidEmail,
    validateLogin
} from "../assets/js/modules/auth/login.js";

test("Normalizes uppercase email addresses", () => {
    assert.equal(
        normalizeEmail("USER@EXAMPLE.COM"),
        "user@example.com"
    );
});

test("Trims email whitespace", () => {
    assert.equal(
        normalizeEmail("  user@example.com  "),
        "user@example.com"
    );
});

test("Handles invalid email values", () => {
    assert.equal(normalizeEmail(null), "");
    assert.equal(normalizeEmail(123), "");
});

test("Accepts valid email addresses", () => {
    assert.equal(
        isValidEmail("user@example.com"),
        true
    );
});

test("Rejects malformed email addresses", () => {
    assert.equal(isValidEmail("invalid"), false);
    assert.equal(isValidEmail("user@"), false);
    assert.equal(isValidEmail("user @example.com"), false);
});

test("Rejects excessively long email addresses", () => {
    const email = `${"a".repeat(255)}@example.com`;

    assert.equal(isValidEmail(email), false);
});

test("Accepts valid demonstration credentials", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: "ExamplePassword123"
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, {});
});

test("Rejects empty login fields", () => {
    const result = validateLogin({
        email: "",
        password: ""
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.email);
    assert.ok(result.errors.password);
});

test("Rejects invalid login email", () => {
    const result = validateLogin({
        email: "invalid",
        password: "ExamplePassword123"
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.email);
});

test("Rejects an empty password", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: ""
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.password);
});

test("Rejects passwords longer than 128 characters", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: "a".repeat(129)
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.password);
});

test("Accepts passwords at the maximum length", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: "a".repeat(128)
    });

    assert.equal(result.valid, true);
});

test("Does not enforce creation policy during login", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: "short"
    });

    assert.equal(result.valid, true);
});

test("Handles missing login data safely", () => {
    assert.equal(validateLogin(null).valid, false);
    assert.equal(validateLogin(undefined).valid, false);
});

test("Does not return credentials in validation results", () => {
    const result = validateLogin({
        email: "user@example.com",
        password: "ExamplePassword123"
    });

    assert.deepEqual(
        Object.keys(result).sort(),
        ["errors", "valid"]
    );
});
