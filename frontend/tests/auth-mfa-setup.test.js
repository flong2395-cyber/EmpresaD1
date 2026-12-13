
import test from "node:test";
import assert from "node:assert/strict";

import {
    MFA_SETUP_CONFIG,
    getMfaSetupSteps,
    validateMfaSetup,
    getMfaSetupFeedback
} from "../assets/js/modules/auth/mfa-setup.js";

test("Uses demonstration mode", () => {
    assert.equal(
        MFA_SETUP_CONFIG.mode,
        "demonstration"
    );
});

test("Defines the expected corporate issuer", () => {
    assert.equal(
        MFA_SETUP_CONFIG.issuer,
        "EmpresaD1"
    );
});

test("Defines six-digit TOTP codes", () => {
    assert.equal(MFA_SETUP_CONFIG.digits, 6);
});

test("Defines a thirty-second TOTP period", () => {
    assert.equal(MFA_SETUP_CONFIG.periodSeconds, 30);
});

test("Defines the proposed TOTP algorithm", () => {
    assert.equal(MFA_SETUP_CONFIG.algorithm, "SHA1");
});

test("Prevents enrollment in demonstration mode", () => {
    assert.equal(
        MFA_SETUP_CONFIG.enrollmentAvailable,
        false
    );
});

test("Keeps configuration immutable", () => {
    assert.equal(
        Object.isFrozen(MFA_SETUP_CONFIG),
        true
    );
});

test("Defines exactly three enrollment steps", () => {
    assert.equal(getMfaSetupSteps().length, 3);
});

test("Returns enrollment steps in the correct order", () => {
    assert.deepEqual(
        getMfaSetupSteps().map(step => step.id),
        ["install", "link", "confirm"]
    );
});

test("Returns sequential step numbers", () => {
    assert.deepEqual(
        getMfaSetupSteps().map(step => step.order),
        [1, 2, 3]
    );
});

test("Returns independent enrollment step collections", () => {
    const steps = getMfaSetupSteps();

    steps.pop();

    assert.equal(getMfaSetupSteps().length, 3);
});

test("Accepts valid demonstration code formats", () => {
    const result = validateMfaSetup("123456");

    assert.equal(result.valid, true);
    assert.equal(result.error, "");
});

test("Preserves support for leading zeroes", () => {
    assert.equal(
        validateMfaSetup("012345").valid,
        true
    );
});

test("Rejects empty confirmation codes", () => {
    const result = validateMfaSetup("");

    assert.equal(result.valid, false);
    assert.ok(result.error);
});

test("Rejects malformed confirmation codes", () => {
    assert.equal(
        validateMfaSetup("123abc").valid,
        false
    );

    assert.equal(
        validateMfaSetup("123").valid,
        false
    );
});

test("Handles invalid confirmation values safely", () => {
    assert.equal(validateMfaSetup(null).valid, false);
    assert.equal(validateMfaSetup(123456).valid, false);
});

test("Never activates MFA for valid demonstration codes", () => {
    const result = validateMfaSetup("123456");

    assert.equal(result.activated, false);
    assert.equal(result.enrollmentAvailable, false);
});

test("Never activates MFA for invalid codes", () => {
    const result = validateMfaSetup("invalid");

    assert.equal(result.activated, false);
    assert.equal(result.enrollmentAvailable, false);
});

test("Does not expose submitted codes or secrets", () => {
    const result = validateMfaSetup("987654");

    assert.equal(
        JSON.stringify(result).includes("987654"),
        false
    );

    assert.equal("secret" in result, false);
    assert.equal("token" in result, false);
    assert.equal("session" in result, false);
});

test("Does not provide real enrollment credentials", () => {
    assert.equal("secret" in MFA_SETUP_CONFIG, false);
    assert.equal("qrCode" in MFA_SETUP_CONFIG, false);
    assert.equal("otpauthUri" in MFA_SETUP_CONFIG, false);
});

test("Returns explicit non-activation feedback", () => {
    const message = getMfaSetupFeedback(
        validateMfaSetup("123456")
    );

    assert.ok(message.includes("no ha sido activada"));
});

test("Handles invalid feedback input safely", () => {
    assert.ok(getMfaSetupFeedback(null));
    assert.ok(getMfaSetupFeedback(undefined));
    assert.ok(getMfaSetupFeedback({ valid: false }));
});
