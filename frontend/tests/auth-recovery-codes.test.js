
import test from "node:test";
import assert from "node:assert/strict";

import {
    RECOVERY_CONFIG,
    getDemoRecoveryCodes,
    getRecoveryDisplayCodes,
    buildRecoveryCopyText,
    buildRecoveryDownload,
    canConfirmRecovery,
    confirmRecoveryBackup
} from "../assets/js/modules/auth/recovery-codes.js";

test("Uses demonstration mode", () => {
    assert.equal(
        RECOVERY_CONFIG.mode,
        "demonstration"
    );
});

test("Defines ten recovery codes", () => {
    assert.equal(RECOVERY_CONFIG.count, 10);
});

test("Disables real recovery authentication", () => {
    assert.equal(
        RECOVERY_CONFIG.authenticationAvailable,
        false
    );
});

test("Keeps recovery configuration immutable", () => {
    assert.ok(Object.isFrozen(RECOVERY_CONFIG));
});

test("Returns ten demonstration codes", () => {
    assert.equal(getDemoRecoveryCodes().length, 10);
});

test("Returns unique demonstration codes", () => {
    const codes = getDemoRecoveryCodes();

    assert.equal(new Set(codes).size, 10);
});

test("Marks every code as demonstration data", () => {
    assert.ok(
        getDemoRecoveryCodes().every(
            code => /^DEMO-\d{4}$/.test(code)
        )
    );
});

test("Returns predictable demonstration boundaries", () => {
    const codes = getDemoRecoveryCodes();

    assert.equal(codes[0], "DEMO-0001");
    assert.equal(codes[9], "DEMO-0010");
});

test("Returns independent code collections", () => {
    const codes = getDemoRecoveryCodes();

    codes.pop();

    assert.equal(getDemoRecoveryCodes().length, 10);
});

test("Masks codes by default", () => {
    assert.ok(
        getRecoveryDisplayCodes().every(
            code => code === RECOVERY_CONFIG.maskedValue
        )
    );
});

test("Masks codes when visibility is false", () => {
    assert.ok(
        getRecoveryDisplayCodes(false).every(
            code => code === RECOVERY_CONFIG.maskedValue
        )
    );
});

test("Reveals codes only with explicit visibility", () => {
    assert.deepEqual(
        getRecoveryDisplayCodes(true),
        getDemoRecoveryCodes()
    );
});

test("Rejects implicit truthy visibility values", () => {
    assert.ok(
        getRecoveryDisplayCodes("true").every(
            code => code === RECOVERY_CONFIG.maskedValue
        )
    );
});

test("Copy text includes a demonstration warning", () => {
    assert.ok(
        buildRecoveryCopyText().includes("DEMOSTRACIÓN")
    );
});

test("Copy text contains all demonstration codes", () => {
    const content = buildRecoveryCopyText();

    assert.ok(
        getDemoRecoveryCodes().every(
            code => content.includes(code)
        )
    );
});

test("Uses an explicitly marked demo filename", () => {
    assert.equal(
        buildRecoveryDownload().filename,
        "empresad1-recovery-demo.txt"
    );
});

test("Uses a UTF-8 plain text download", () => {
    assert.equal(
        buildRecoveryDownload().mimeType,
        "text/plain;charset=utf-8"
    );
});

test("Download includes every demonstration code", () => {
    const file = buildRecoveryDownload();

    assert.ok(
        getDemoRecoveryCodes().every(
            code => file.content.includes(code)
        )
    );
});

test("Download warns against treating codes as credentials", () => {
    assert.ok(
        buildRecoveryDownload().content.includes(
            "No representan credenciales reales"
        )
    );
});

test("Denies confirmation without backup or acknowledgement", () => {
    assert.equal(canConfirmRecovery(), false);
});

test("Denies acknowledgement without backup", () => {
    assert.equal(
        canConfirmRecovery({
            acknowledged: true,
            backupCompleted: false
        }),
        false
    );
});

test("Denies backup without acknowledgement", () => {
    assert.equal(
        canConfirmRecovery({
            acknowledged: false,
            backupCompleted: true
        }),
        false
    );
});

test("Requires explicit boolean confirmation values", () => {
    assert.equal(
        canConfirmRecovery({
            acknowledged: "true",
            backupCompleted: 1
        }),
        false
    );
});

test("Allows confirmation when both conditions are met", () => {
    assert.equal(
        canConfirmRecovery({
            acknowledged: true,
            backupCompleted: true
        }),
        true
    );
});

test("Confirms backup without activating authentication", () => {
    const result = confirmRecoveryBackup({
        acknowledged: true,
        backupCompleted: true
    });

    assert.equal(result.confirmed, true);
    assert.equal(result.authenticated, false);
    assert.equal(result.mfaActivated, false);
    assert.equal(result.recoveryEnabled, false);
});

test("Denies incomplete backup confirmation", () => {
    const result = confirmRecoveryBackup({
        acknowledged: true,
        backupCompleted: false
    });

    assert.equal(result.confirmed, false);
    assert.equal(result.authenticated, false);
});

test("Returns explicit non-activation feedback", () => {
    const result = confirmRecoveryBackup({
        acknowledged: true,
        backupCompleted: true
    });

    assert.ok(
        result.message.includes("No se ha activado MFA")
    );
});

test("Does not return authentication credentials", () => {
    const result = confirmRecoveryBackup({
        acknowledged: true,
        backupCompleted: true
    });

    assert.equal("token" in result, false);
    assert.equal("secret" in result, false);
    assert.equal("session" in result, false);
    assert.equal("codes" in result, false);
});
