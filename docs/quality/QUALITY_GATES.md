# Puertas de calidad

- Cobertura general mínima: 90 %; cobertura crítica mínima: 95 %.
- Capacidad objetivo: 200 usuarios concurrentes.
- Accesibilidad: WCAG 2.2 AA obligatorio; WCAG AAA como objetivo.
- Recuperación: RPO máximo de 24 horas y RTO máximo de 4 horas.
- Seguridad: OWASP ASVS nivel 2.

Herramientas previstas: Ruff, ESLint, Stylelint, Pytest, pytest-django, Coverage.py, Playwright, axe-core, Bandit, pip-audit, Gitleaks, OWASP ZAP y Locust. Deben concretarse el alcance de código crítico, los escenarios y criterios de medición, los procedimientos y la integración de estas comprobaciones antes de aplicarlos. No se declara ninguna prueba como superada sin ejecutarla.
