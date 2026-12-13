
import test from "node:test";
import assert from "node:assert/strict";

import {
    MFA_CODE_LENGTH,
    normalizeMfaCode,
    isValidMfaCode,
    validateMfaCode
} from "../assets/js/modules/auth/mfa.js";

test("Defines a six-digit MFA code length", () => {
    assert.equal(MFA_CODE_LENGTH, 6);
});

test("Preserves leading zeroes", () => {
    assert.equal(normalizeMfaCode("012345"), "012345");
});

test("Trims surrounding whitespace", () => {
    assert.equal(normalizeMfaCode(" 123456 "), "123456");
});

test("Handles invalid normalization values", () => {
    assert.equal(normalizeMfaCode(null), "");
    assert.equal(normalizeMfaCode(undefined), "");
    assert.equal(normalizeMfaCode(123456), "");
});

test("Accepts exactly six ASCII digits", () => {
    assert.equal(isValidMfaCode("123456"), true);
});

test("Accepts codes with leading zeroes", () => {
    assert.equal(isValidMfaCode("000123"), true);
});

test("Accepts all-zero codes at format level", () => {
    assert.equal(isValidMfaCode("000000"), true);
});

test("Rejects empty codes", () => {
    assert.equal(isValidMfaCode(""), false);
});

test("Rejects codes shorter than six digits", () => {
    assert.equal(isValidMfaCode("12345"), false);
});

test("Rejects codes longer than six digits", () => {
    assert.equal(isValidMfaCode("1234567"), false);
});

test("Rejects alphabetic characters", () => {
    assert.equal(isValidMfaCode("123abc"), false);
});

test("Rejects internal whitespace", () => {
    assert.equal(isValidMfaCode("123 456"), false);
});

test("Rejects punctuation", () => {
    assert.equal(isValidMfaCode("12-345"), false);
});

test("Rejects non-ASCII digits", () => {
    assert.equal(isValidMfaCode("１２３４５６"), false);
});

test("Rejects numeric values", () => {
    assert.equal(isValidMfaCode(123456), false);
});

test("Returns a valid format result", () => {
    assert.deepEqual(
        validateMfaCode("123456"),
        {
            valid: true,
            error: ""
        }
    );
});

test("Returns an error for empty codes", () => {
    const result = validateMfaCode("");

    assert.equal(result.valid, false);
    assert.ok(result.error);
});

test("Returns an error for malformed codes", () => {
    const result = validateMfaCode("abcdef");

    assert.equal(result.valid, false);
    assert.ok(result.error);
});

test("Does not expose codes in validation results", () => {
    const result = validateMfaCode("987654");

    assert.deepEqual(
        Object.keys(result).sort(),
        ["error", "valid"]
    );

    assert.equal(
        JSON.stringify(result).includes("987654"),
        false
    );
});

test("Does not return an authenticated session", () => {
    const result = validateMfaCode("123456");

    assert.equal("authenticated" in result, false);
    assert.equal("token" in result, false);
    assert.equal("session" in result, false);
});
