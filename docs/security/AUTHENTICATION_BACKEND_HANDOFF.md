
# EmpresaD1 - Authentication Backend Handoff

## 1. Scope

This document defines the security requirements
for connecting the authentication frontend
to the future Django backend.

Implementation phase: F6.

Status: Pending implementation.

## 2. Backend technology

- Python 3.13
- Django 5.2 LTS
- Django REST Framework
- PostgreSQL 17
- Django authentication
- Argon2id password hashing
- Mandatory TOTP MFA
- Session-based authentication
- Centralized RBAC

## 3. Identity model

Employee records and authentication accounts
must remain separate entities.

The custom user model must be configured
before the first database migration.

Human internal accounts require mandatory MFA.

Technical identities require separately defined
authentication and authorization policies.

## 4. Authentication flow

1. Receive credentials over HTTPS.
2. Validate credentials on the server.
3. Establish a restricted authentication challenge.
4. Require MFA verification or initial enrollment.
5. Complete authentication after successful MFA.
6. Establish or rotate the authenticated session.
7. Evaluate permissions on every protected request.

Partial authentication must not grant access
to protected business resources.

## 5. Password policy

Proposed baseline:

- Minimum length: 12 characters.
- Maximum length: 128 characters.
- Argon2id hashing.
- Common password rejection.
- Compromised password controls.
- No arbitrary periodic password rotation.

Password policy must be enforced by the backend.

## 6. MFA policy

- TOTP authentication.
- Six-digit codes.
- Thirty-second time step.
- Cryptographically generated secrets.
- Encrypted secret storage.
- Replay prevention.
- Rate-limited verification.
- Secure enrollment confirmation.

Real QR codes must only be generated during
an authorized enrollment operation.

## 7. Recovery codes

- Generate using a cryptographically secure RNG.
- Display only during authorized issuance.
- Store only secure hashes.
- Enforce single-use consumption.
- Prevent concurrent reuse.
- Invalidate previous codes after regeneration.
- Require appropriate reauthentication.
- Never record raw codes in logs.

Recovery code issuance and recovery code
verification are separate operations.

## 8. Password reset

- Use generic responses.
- Prevent account enumeration.
- Apply rate limiting.
- Use unpredictable reset tokens.
- Enforce single-use token consumption.
- Proposed expiration: 15 minutes.
- Invalidate relevant sessions after reset.
- Never expose credentials in logs.

## 9. Session management

- Server-managed authenticated sessions.
- Secure cookies in HTTPS environments.
- HttpOnly session cookies.
- SameSite cookie policy.
- CSRF protection.
- Session identifier rotation.
- Explicit logout.
- Session revocation.

Proposed session limits:

- Idle timeout: 30 minutes.
- Absolute timeout: 12 hours.

## 10. Authorization

- Deny by default.
- Centralized permission evaluation.
- Global and departmental roles.
- Object-level authorization.
- Least privilege.
- Server-side enforcement.

Frontend navigation visibility is not
an authorization control.

## 11. API integration

Preliminary authentication endpoints:

POST /api/v1/auth/login/
POST /api/v1/auth/mfa/verify/
POST /api/v1/auth/mfa/setup/
POST /api/v1/auth/mfa/confirm/
POST /api/v1/auth/mfa/recovery/
POST /api/v1/auth/password/reset/request/
POST /api/v1/auth/password/reset/confirm/
POST /api/v1/auth/password/change/
POST /api/v1/auth/logout/
GET  /api/v1/auth/me/

Endpoint names and schemas require final
approval during the F6 contract definition.

## 12. Audit requirements

Record relevant authentication events:

- Successful authentication.
- Failed authentication.
- MFA enrollment.
- MFA verification failures.
- Recovery code consumption.
- Password reset operations.
- Session revocation.
- Authorization failures.

Never record passwords, TOTP secrets,
raw recovery codes or session credentials.

## 13. Release requirements

- OWASP ASVS Level 2 verification.
- Security regression tests.
- Authentication integration tests.
- Authorization tests.
- Session lifecycle tests.
- Rate limiting tests.
- CSRF tests.
- Recovery operation tests.
- Critical code coverage requirements.

The current demonstration frontend does not
satisfy these backend release requirements.

## 14. Production restrictions

Exclude development-only authentication
catalogs and demonstration controllers
from production delivery.

Replace demonstration operations with
approved backend integrations.

Do not deploy the authentication system
until the corresponding quality gates pass.
