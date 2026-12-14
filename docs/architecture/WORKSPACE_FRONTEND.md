
# EmpresaD1 - Workspace Frontend

## Identification

- Project: EmpresaD1
- Baseline: EMPRESAD1-BASELINE-001
- Phase: F4-C05-F
- Status: In development
- Mode: Demonstration

## Architecture

The Workspace uses a modular frontend
architecture based on HTML5, CSS3,
Bootstrap 5 and Vanilla JavaScript.

Presentation, controllers, functional
modules and core services remain separate.

## Application shell

The Workspace application shell includes:

- Responsive sidebar.
- Shared application header.
- Breadcrumb navigation.
- Main content area.
- Notification interface.
- Employee profile interface.
- Light and dark themes.

## Layout

- Expanded sidebar: 260 px.
- Collapsed sidebar: 72 px.
- Header height: 64 px.
- Desktop breakpoint: 992 px.

Layout values must remain consistent
with the shared CSS design tokens.

## Planned routes

- /workspace/index.html
- /workspace/incidents.html
- /workspace/maintenance.html
- /workspace/documents.html
- /workspace/communications.html
- /workspace/profile.html
- /workspace/notifications.html

The route registry distinguishes planned
routes from available physical interfaces.

## Core modules

assets/js/core/workspace-routes.js

assets/js/modules/workspace/config.js

assets/js/modules/workspace/demo-context.js

## Security restrictions

The demonstration context is not an
authenticated user identity.

No real session or protected access
is created by frontend demonstration code.

Effective permissions remain empty.

Demonstration navigation must not
modify authoritative permissions.

Production deployment must exclude
development-only demonstration code.

## Future integration

- Django REST Framework.
- Django session authentication.
- Mandatory TOTP MFA.
- Centralized RBAC.
- Object-level authorization.
- PostgreSQL persistence.
- Centralized audit events.

## Implementation roadmap

F01 - Architecture and structure.
F02 - Application shell.
F03 - Responsive sidebar.
F04 - Header, profile and notifications.
F05 - Employee dashboard.
F06 - Industrial maintenance.
F07 - Document management.
F08 - Communications.
F09 - Employee profile.
F10 - Activity and statistics.

## Quality requirements

- WCAG 2.2 AA.
- Responsive layouts.
- Keyboard navigation.
- Local runtime dependencies.
- Automated regression tests.
- No unauthorized backend integration.


## F02 - Application Shell

### Status

Implementation complete.
Final validation pending owner acceptance.

### Physical interface

/workspace/index.html

The dashboard is the first available
physical Workspace route.

All other planned routes remain unavailable.

### Components

- Workspace sidebar.
- Application header.
- Breadcrumb navigation.
- Demonstration banner.
- Main content area.
- Development footer.
- Informational employee avatar.
- Shared theme controller.

### Implementation files

frontend/workspace/index.html

frontend/assets/js/components/workspace-shell.js

frontend/assets/js/modules/workspace/shell.js

frontend/assets/js/pages/workspace/index.js

### Updated files

frontend/assets/css/workspace.css

frontend/assets/js/core/workspace-routes.js

frontend/assets/js/core/navigation.js

frontend/tests/workspace-foundation.test.js

### Navigation

Workspace route values are centralized in
core/workspace-routes.js.

The dashboard is the only available route.

Pending destinations remain non-interactive.

Effective permissions remain empty.

### Visual corrections

- Restored valid Workspace route values.
- Confirmed Workspace stylesheet application.
- Replaced invalid incident icon.
- Corrected header action alignment.
- Improved dark theme button contrast.

The seven corrective checks were confirmed
by the project owner.

The original stylesheet loading issue
was not conclusively diagnosed.

### Responsive behavior

Desktop uses the two-column application shell.

Smaller screens use a provisional stacked layout.

Collapsible and mobile sidebar behavior
will be implemented in F03.

### Security restrictions

The Workspace does not establish authentication.

No real session or protected access is created.

All employee and organization data are fictitious.

API integration and persistence remain disabled.

Production authorization remains pending F6.

### Validation targets

- Workspace foundation tests: 30.
- Workspace shell tests: 30.
- Total Workspace tests: 60.
- Accumulated frontend tests: 406.
- Backend regression tests: 5.
- Total automated tests: 411.
- JavaScript syntax checks: 68 files.
- Authentication HTML regression: 9 pages.

Final execution results remain pending
owner validation.

### Pending improvements

- Responsive sidebar interaction.
- Collapsed sidebar navigation.
- Accessible mobile focus management.
- Profile and notification controls.
- Consolidation of navigation metadata.
- Formal accessibility and contrast testing.
- Backend authentication and authorization.

### Residual risks

SEC-F4-001 remains accepted and unresolved.

Development demonstration code must not
be deployed as a protected production area.
