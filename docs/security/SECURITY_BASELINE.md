# Base de seguridad

- OWASP ASVS nivel 2 como referencia obligatoria.
- Argon2id y Django Auth; MFA TOTP obligatorio para usuarios internos.
- Django Sessions y protección CSRF.
- Denegación por defecto, mínimo privilegio y RBAC global y departamental, con autorización por recurso y ámbito departamental.
- Auditoría append-only durante la retención aplicable.
- Cuarentena y análisis de archivos con ClamAV.
- Secretos fuera del repositorio y tratamiento de datos conforme al RGPD.

Los roles, permisos concretos, flujos de MFA, gestión de secretos, retención y mecanismos de cuarentena y auditoría deberán definirse antes de implementar los módulos afectados. SEC-F4-001 permanece como riesgo residual aceptado, pendiente de remediación; no se dispone aquí de sus detalles.
