
import {
    MFA_CODE_LENGTH,
    validateMfaCode
} from "./mfa.js";

export const MFA_SETUP_CONFIG = Object.freeze({
    mode: "demonstration",
    issuer: "EmpresaD1",
    algorithm: "SHA1",
    digits: MFA_CODE_LENGTH,
    periodSeconds: 30,
    enrollmentAvailable: false
});

export function getMfaSetupSteps() {
    return [
        {
            id: "install",
            order: 1,
            label: "Instala un autenticador"
        },
        {
            id: "link",
            order: 2,
            label: "Vincula tu cuenta"
        },
        {
            id: "confirm",
            order: 3,
            label: "Confirma tu autenticador"
        }
    ];
}

export function validateMfaSetup(code) {
    const result = validateMfaCode(code);

    return {
        valid: result.valid,
        error: result.error,
        enrollmentAvailable: false,
        activated: false
    };
}

export function getMfaSetupFeedback(result) {
    if (result?.valid !== true) {
        return "Introduce un código de seis dígitos válido.";
    }

    return (
        "Formato del código validado correctamente. " +
        "No se ha vinculado ningún autenticador. " +
        "La verificación en dos pasos no ha sido activada."
    );
}
