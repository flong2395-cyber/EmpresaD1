import test from "node:test";
import assert from "node:assert/strict";

import {
    PASSWORD_CONFIRM_CONFIG,
    RESET_LINK_STATES,
    getPasswordLength,
    getPasswordRequirements,
    validateNewPassword,
    validatePasswordConfirmation,
    getPasswordStrength,
    getResetLinkState,
    canSubmitNewPassword,
    confirmPasswordResetDemo
} from "../assets/js/modules/auth/password-reset-confirm.js";

const DEMO_PASSWORD = "Demo password 2026";

test("Uses demonstration mode", () => {
    assert.equal(
        PASSWORD_CONFIRM_CONFIG.mode,
        "demonstration"
    );
});

test("Defines minimum password length", () => {
    assert.equal(
        PASSWORD_CONFIRM_CONFIG.minLength,
        12
    );
});

test("Defines maximum password length", () => {
    assert.equal(
        PASSWORD_CONFIRM_CONFIG.maxLength,
        128
    );
});

test("Disables real password changes", () => {
    assert.equal(
        PASSWORD_CONFIRM_CONFIG.passwordChangeAvailable,
        false
    );
});

test("Keeps configuration immutable", () => {
    assert.ok(
        Object.isFrozen(PASSWORD_CONFIRM_CONFIG)
    );
});

test("Defines proposed token lifetime", () => {
    assert.equal(
        PASSWORD_CONFIRM_CONFIG.tokenLifetimeMinutes,
        15
    );
});

test("Returns zero length for invalid input types", () => {
    [null, undefined, 123, {}, []].forEach(value => {
        assert.equal(getPasswordLength(value), 0);
    });
});

test("Counts Unicode code points correctly", () => {
    assert.equal(getPasswordLength("abc😀"), 4);
});

test("Rejects empty passwords", () => {
    assert.equal(
        validateNewPassword("").valid,
        false
    );
});

test("Rejects passwords shorter than twelve characters", () => {
    assert.equal(
        validateNewPassword("a".repeat(11)).valid,
        false
    );
});

test("Accepts minimum password length", () => {
    assert.equal(
        validateNewPassword("a".repeat(12)).valid,
        true
    );
});

test("Accepts maximum password length", () => {
    assert.equal(
        validateNewPassword("a".repeat(128)).valid,
        true
    );
});

test("Rejects passwords longer than maximum length", () => {
    assert.equal(
        validateNewPassword("a".repeat(129)).valid,
        false
    );
});

test("Rejects exclusively numeric passwords", () => {
    assert.equal(
        validateNewPassword("123456789012").valid,
        false
    );
});

test("Rejects exclusively Unicode decimal passwords", () => {
    assert.equal(
        validateNewPassword("١٢٣٤٥٦٧٨٩٠١٢").valid,
        false
    );
});

test("Rejects whitespace-only passwords", () => {
    assert.equal(
        validateNewPassword(" ".repeat(12)).valid,
        false
    );
});

test("Allows passwords containing spaces", () => {
    assert.equal(
        validateNewPassword("demo password").valid,
        true
    );
});

test("Does not require uppercase characters", () => {
    assert.equal(
        validateNewPassword("demonstration password").valid,
        true
    );
});

test("Does not require special characters", () => {
    assert.equal(
        validateNewPassword("DemoPassword2026").valid,
        true
    );
});

test("Allows Unicode passwords", () => {
    assert.equal(
        validateNewPassword("contraseña de prueba").valid,
        true
    );
});

test("Handles invalid password types", () => {
    [null, undefined, 123, {}, []].forEach(value => {
        assert.equal(
            validateNewPassword(value).valid,
            false
        );
    });
});

test("Returns all password requirements", () => {
    assert.deepEqual(
        getPasswordRequirements(DEMO_PASSWORD),
        {
            length: true,
            nonNumeric: true,
            nonWhitespace: true
        }
    );
});

test("Accepts exact password confirmation", () => {
    assert.equal(
        validatePasswordConfirmation(
            DEMO_PASSWORD,
            DEMO_PASSWORD
        ).valid,
        true
    );
});

test("Rejects different passwords", () => {
    assert.equal(
        validatePasswordConfirmation(
            DEMO_PASSWORD,
            "different password"
        ).valid,
        false
    );
});

test("Rejects empty password confirmation", () => {
    assert.equal(
        validatePasswordConfirmation("", "").valid,
        false
    );
});

test("Password confirmation is case sensitive", () => {
    assert.equal(
        validatePasswordConfirmation(
            DEMO_PASSWORD,
            DEMO_PASSWORD.toLowerCase()
        ).valid,
        false
    );
});

test("Password confirmation preserves whitespace", () => {
    assert.equal(
        validatePasswordConfirmation(
            DEMO_PASSWORD,
            `${DEMO_PASSWORD} `
        ).valid,
        false
    );
});

test("Returns zero strength level for empty passwords", () => {
    assert.equal(
        getPasswordStrength("").level,
        0
    );
});

test("Returns level one for invalid passwords", () => {
    assert.equal(
        getPasswordStrength("short").level,
        1
    );
});

test("Returns level two for valid medium-length passwords", () => {
    assert.equal(
        getPasswordStrength(DEMO_PASSWORD).level,
        2
    );
});

test("Returns level three for valid longer passwords", () => {
    assert.equal(
        getPasswordStrength(
            "Demonstration password 2026"
        ).level,
        3
    );
});

test("Accepts the explicit valid demo link state", () => {
    assert.equal(
        getResetLinkState(
            RESET_LINK_STATES.VALID
        ).available,
        true
    );
});

test("Rejects invalid demo link state", () => {
    assert.equal(
        getResetLinkState(
            RESET_LINK_STATES.INVALID
        ).available,
        false
    );
});

test("Rejects expired demo link state", () => {
    const result = getResetLinkState(
        RESET_LINK_STATES.EXPIRED
    );

    assert.equal(result.available, false);
    assert.equal(result.title, "Enlace expirado");
});

test("Rejects unknown link states by default", () => {
    [null, undefined, "", "unknown", true].forEach(value => {
        const result = getResetLinkState(value);

        assert.equal(result.available, false);
        assert.equal(result.state, "invalid");
    });
});

test("Allows submission only when all requirements pass", () => {
    assert.equal(
        canSubmitNewPassword({
            password: DEMO_PASSWORD,
            confirmation: DEMO_PASSWORD,
            linkState: RESET_LINK_STATES.VALID
        }),
        true
    );
});

test("Denies submission with invalid or expired links", () => {
    ["invalid", "expired", "unknown"].forEach(linkState => {
        assert.equal(
            canSubmitNewPassword({
                password: DEMO_PASSWORD,
                confirmation: DEMO_PASSWORD,
                linkState
            }),
            false
        );
    });
});

test("Denies submission with invalid or mismatched passwords", () => {
    assert.equal(
        canSubmitNewPassword({
            password: "short",
            confirmation: "short",
            linkState: "valid"
        }),
        false
    );

    assert.equal(
        canSubmitNewPassword({
            password: DEMO_PASSWORD,
            confirmation: "different password",
            linkState: "valid"
        }),
        false
    );
});

test("Completes demonstration without changing account state", () => {
    const result = confirmPasswordResetDemo({
        password: DEMO_PASSWORD,
        confirmation: DEMO_PASSWORD,
        linkState: "valid"
    });

    assert.equal(result.accepted, true);
    assert.equal(result.authenticated, false);
    assert.equal(result.passwordChanged, false);
    assert.equal(result.mfaDisabled, false);
    assert.equal(result.tokenValidated, false);

    assert.equal("password" in result, false);
    assert.equal("confirmation" in result, false);
    assert.equal("token" in result, false);
    assert.equal("session" in result, false);

    assert.equal(
        JSON.stringify(result).includes(DEMO_PASSWORD),
        false
    );
});

test("Rejects incomplete or malformed demonstration requests", () => {
    [null, undefined, 123, {}, [], "invalid"].forEach(value => {
        const result = confirmPasswordResetDemo(value);

        assert.equal(result.accepted, false);
        assert.equal(result.passwordChanged, false);
        assert.equal(result.authenticated, false);
    });
});
