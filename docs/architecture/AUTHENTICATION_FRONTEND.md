
# EmpresaD1 - Authentication Frontend

## 1. Identification

- Project: EmpresaD1
- Baseline: EMPRESAD1-BASELINE-001
- Phase: F4-C05-E
- Architecture: Modular frontend
- Status: Implemented in demonstration mode
- Backend integration: Pending F6

## 2. Technology

- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- Vanilla JavaScript
- Native ES modules
- Node.js Test Runner

All runtime frontend dependencies are served locally.

## 3. Architecture

The authentication frontend is divided into:

- HTML presentation.
- Shared authentication styles.
- Page controllers.
- Functional validation modules.
- Centralized route configuration.
- Demonstration navigation.
- Automated tests.

The frontend does not implement authoritative
authentication or authorization decisions.

## 4. Authentication interfaces

| Interface | Route |
|---|---|
| Login | /auth/login.html |
| MFA verification | /auth/mfa-verify.html |
| MFA setup | /auth/mfa-setup.html |
| Recovery codes | /auth/recovery-codes.html |
| Password reset | /auth/password-reset.html |
| New password | /auth/password-reset-confirm.html |
| Session expired | /auth/session-expired.html |
| Access denied | /auth/access-denied.html |

Development catalog:

/design-system/authentication.html

## 5. Centralized routing

The route registry is located at:

frontend/assets/js/core/auth-routes.js

Authentication destinations must be selected from
registered routes.

Arbitrary external destinations are not accepted
by the tested route resolution functions.

Static HTML links must remain consistent with
the registered destinations.

## 6. Visual design

The authentication interfaces use the shared
EmpresaD1 design system.

Requirements:

- Responsive layouts.
- Light and dark themes.
- Semantic HTML.
- Visible keyboard focus.
- Accessible form labels.
- Accessible validation messages.
- Consistent corporate identity.
- Spanish user-facing content.

WCAG 2.2 AA remains a release requirement.

## 7. Demonstration restrictions

The current frontend does not:

- Authenticate real users.
- Create authenticated sessions.
- Activate MFA.
- Verify real TOTP codes.
- Generate real recovery credentials.
- Reset real passwords.
- Grant protected access.
- Persist authentication tokens.
- Transmit authentication credentials.

All demonstration credentials must be fictitious.

## 8. Browser storage

The permitted persistent frontend preference
observed during validation is:

empresad1.theme

Authentication credentials and session tokens
must not be stored in browser localStorage.

## 9. Development environment

Development origin:

http://127.0.0.1:5501

The authentication catalog is intended for
development and presentation only.

Production exclusion must be implemented
through deployment configuration.

The noindex directive is not an access control.

## 10. Testing

The authentication frontend includes:

- Unit tests.
- Module integration tests.
- Route consistency tests.
- Static HTML validation.
- Local HTTP resource validation.
- Manual functional validation.
- Manual responsive validation.

Browser automation and formal security testing
remain pending F4-C08 and F6.

## 11. Change control

Changes must preserve the approved architecture,
security restrictions and project quality gates.

Backend integration requires separate authorization.

Frontend validation must never be treated as
proof of authenticated identity.
