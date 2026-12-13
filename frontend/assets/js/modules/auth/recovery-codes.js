
export const RECOVERY_CONFIG = Object.freeze({
    mode: "demonstration",
    count: 10,
    prefix: "DEMO-",
    maskedValue: "•••• – ••••",
    filename: "empresad1-recovery-demo.txt",
    authenticationAvailable: false
});

export function getDemoRecoveryCodes() {
    return Array.from(
        { length: RECOVERY_CONFIG.count },
        (_, index) => {
            const number = String(index + 1)
                .padStart(4, "0");

            return `${RECOVERY_CONFIG.prefix}${number}`;
        }
    );
}

export function getRecoveryDisplayCodes(
    visible = false
) {
    return getDemoRecoveryCodes().map(code =>
        visible === true
            ? code
            : RECOVERY_CONFIG.maskedValue
    );
}

export function buildRecoveryCopyText() {
    return [
        "EMPRESAD1 — DEMOSTRACIÓN",
        "Códigos ficticios sin validez de autenticación.",
        "",
        ...getDemoRecoveryCodes()
    ].join("\n");
}

export function buildRecoveryDownload() {
    const content = [
        "EMPRESAD1",
        "CÓDIGOS DE RECUPERACIÓN — DEMOSTRACIÓN",
        "",
        "IMPORTANTE:",
        "Estos códigos son ficticios.",
        "No permiten iniciar sesión.",
        "No representan credenciales reales.",
        "",
        ...getDemoRecoveryCodes(),
        "",
        "En producción, conserva los códigos reales",
        "en un lugar seguro y no los compartas.",
        "",
        "Fin del documento de demostración."
    ].join("\n");

    return {
        filename: RECOVERY_CONFIG.filename,
        mimeType: "text/plain;charset=utf-8",
        content
    };
}

export function canConfirmRecovery({
    acknowledged = false,
    backupCompleted = false
} = {}) {
    return (
        acknowledged === true &&
        backupCompleted === true
    );
}

export function confirmRecoveryBackup(state) {
    const confirmed = canConfirmRecovery(state);

    return {
        confirmed,
        authenticated: false,
        mfaActivated: false,
        recoveryEnabled: false,
        message: confirmed
            ? (
                "Respaldo de demostración confirmado. " +
                "No se ha activado MFA ni iniciado sesión."
            )
            : (
                "Copia o descarga los códigos de " +
                "demostración y confirma su respaldo."
            )
    };
}
