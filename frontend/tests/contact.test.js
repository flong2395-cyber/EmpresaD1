
import test from "node:test";
import assert from "node:assert/strict";

import {
    normalizeContactData,
    isValidEmail,
    validateContact
} from "../assets/js/modules/corporate/contact.js";

const validData = Object.freeze({
    name: "Usuario de prueba",
    company: "Empresa ficticia",
    email: "demo@example.com",
    reason: "commercial",
    message: "Consulta ficticia para validar el formulario."
});

test("Accepts valid contact data", () => {
    const result = validateContact(validData);

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, {});
});

test("Rejects empty contact data", () => {
    const result = validateContact({});

    assert.equal(result.valid, false);

    assert.deepEqual(
        Object.keys(result.errors).sort(),
        ["email", "message", "name", "reason"]
    );
});

test("Rejects names shorter than two characters", () => {
    const result = validateContact({
        ...validData,
        name: "A"
    });

    assert.ok(result.errors.name);
});

test("Rejects names longer than 100 characters", () => {
    const result = validateContact({
        ...validData,
        name: "A".repeat(101)
    });

    assert.ok(result.errors.name);
});

test("Accepts names at allowed boundaries", () => {
    for (const length of [2, 100]) {
        const result = validateContact({
            ...validData,
            name: "A".repeat(length)
        });

        assert.equal(result.valid, true);
    }
});

test("Allows an empty company name", () => {
    const result = validateContact({
        ...validData,
        company: ""
    });

    assert.equal(result.valid, true);
});

test("Rejects company names longer than 150 characters", () => {
    const result = validateContact({
        ...validData,
        company: "A".repeat(151)
    });

    assert.ok(result.errors.company);
});

test("Accepts company names of 150 characters", () => {
    const result = validateContact({
        ...validData,
        company: "A".repeat(150)
    });

    assert.equal(result.valid, true);
});

test("Accepts a syntactically valid email", () => {
    assert.equal(
        isValidEmail("demo@example.com"),
        true
    );
});

test("Rejects malformed email addresses", () => {
    for (const email of [
        "demo",
        "demo@",
        "@example.com",
        "demo@example",
        "demo@@example.com",
        "demo user@example.com"
    ]) {
        assert.equal(isValidEmail(email), false);
    }
});

test("Rejects email addresses longer than 254 characters", () => {
    const email = `${"a".repeat(250)}@example.com`;

    assert.equal(isValidEmail(email), false);
});

test("Rejects non-string email values", () => {
    assert.equal(isValidEmail(null), false);
    assert.equal(isValidEmail(123), false);
    assert.equal(isValidEmail({}), false);
});

test("Rejects an empty contact reason", () => {
    const result = validateContact({
        ...validData,
        reason: ""
    });

    assert.ok(result.errors.reason);
});

test("Rejects unknown contact reasons", () => {
    const result = validateContact({
        ...validData,
        reason: "unauthorized"
    });

    assert.ok(result.errors.reason);
});

test("Accepts all authorized contact reasons", () => {
    for (const reason of [
        "general",
        "commercial",
        "distribution",
        "supplier",
        "other"
    ]) {
        const result = validateContact({
            ...validData,
            reason
        });

        assert.equal(result.valid, true);
    }
});

test("Rejects messages shorter than 20 characters", () => {
    const result = validateContact({
        ...validData,
        message: "A".repeat(19)
    });

    assert.ok(result.errors.message);
});

test("Rejects messages longer than 2000 characters", () => {
    const result = validateContact({
        ...validData,
        message: "A".repeat(2001)
    });

    assert.ok(result.errors.message);
});

test("Accepts messages at allowed boundaries", () => {
    for (const length of [20, 2000]) {
        const result = validateContact({
            ...validData,
            message: "A".repeat(length)
        });

        assert.equal(result.valid, true);
    }
});

test("Trims whitespace from contact fields", () => {
    const result = normalizeContactData({
        ...validData,
        name: "  Usuario de prueba  ",
        email: "  demo@example.com  "
    });

    assert.equal(result.name, "Usuario de prueba");
    assert.equal(result.email, "demo@example.com");
});

test("Handles invalid input objects safely", () => {
    for (const data of [null, undefined, 123, "invalid"]) {
        const result = validateContact(data);

        assert.equal(result.valid, false);
    }
});
