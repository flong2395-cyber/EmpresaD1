

# EmpresaD1

### Enterprise Digital Transformation Platform

![Status](https://img.shields.io/badge/Status-In_Development-orange)
![Python](https://img.shields.io/badge/Python-3.13-3776AB)
![Django](https://img.shields.io/badge/Django-5.2_LTS-092E20)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED)

**Digitalización · Automatización · Gestión · Seguridad**

---

## Descripción del proyecto

EmpresaD1 es un proyecto independiente y original de ingeniería de software, concebido desde cero (Greenfield), orientado al desarrollo de una plataforma integral de transformación digital empresarial.

Su propósito es proporcionar un ecosistema tecnológico centralizado que permita a las organizaciones modernizar sus procesos internos, optimizar sus recursos, mejorar la comunicación corporativa y facilitar la toma de decisiones mediante el análisis de información.

La plataforma está diseñada bajo una arquitectura modular, escalable y adaptable a diferentes sectores empresariales, independientemente de su tamaño o actividad económica.

## Visión y objetivos

Construir una solución tecnológica capaz de conectar las diferentes áreas de una organización dentro de un mismo entorno digital, reduciendo la dependencia de herramientas aisladas, procedimientos manuales y sistemas de información fragmentados.

- Centralizar la información empresarial.
- Digitalizar procesos administrativos y operativos.
- Automatizar tareas repetitivas.
- Mejorar la comunicación interna.
- Optimizar la gestión de recursos.
- Facilitar la toma de decisiones basada en datos.
- Garantizar la seguridad y trazabilidad de la información.
- Reducir la dependencia de documentación física.

---

## Arquitectura funcional

El proyecto se organiza en tres capas funcionales complementarias.

### Capa 1 — Presencia digital corporativa

- Portal web corporativo.
- Presentación de servicios y actividades empresariales.
- Comunicación institucional.
- Gestión de ofertas de empleo.
- Recepción de candidaturas.
- Formularios de contacto.
- Diseño responsive y accesible.

### Capa 2 — Gestión interna empresarial

- Portal privado de empleados.
- Dashboard personalizado.
- Gestión de recursos humanos.
- Calendario laboral y planificación de turnos.
- Gestión de incidencias.
- Gestión documental.
- Distribución y seguimiento de documentación.
- Gestión de mantenimiento industrial.
- Comunicación interna.
- Sistema de notificaciones.
- Administración de usuarios, roles y permisos.
- Generación de informes operativos.

### Capa 3 — Inteligencia empresarial y movilidad

- Aplicación móvil vinculada a la plataforma.
- Calendario laboral sincronizado.
- Notificaciones en tiempo real.
- Indicadores clave de rendimiento (KPI).
- Análisis de datos operativos.
- Generación automatizada de informes.
- Visualización de tendencias.
- Automatización avanzada de procesos.
- Apoyo a la toma de decisiones estratégicas.

---

## Arquitectura tecnológica

```mermaid
flowchart TD
    A["EmpresaD1"]

    A --> B["Portal corporativo"]
    A --> C["Portal de empleados"]
    A --> D["Administración"]
    A --> E["Aplicación móvil prevista"]

    B --> F["Frontend"]
    C --> F
    D --> F

    F --> G["API REST"]
    E --> G

    G --> H["Backend Django"]
    H --> I["PostgreSQL"]
    H --> J["Celery + Redis"]
    H --> K["Autenticación y RBAC"]
    H --> L["Gestión documental"]
    H --> M["Informes y analítica"]
```

*Arquitectura objetivo del proyecto.*

---

## Stack tecnológico

| Área | Tecnologías |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, JavaScript Vanilla |
| Backend | Python 3.13, Django 5.2 LTS |
| API | Django REST Framework |
| Base de datos | PostgreSQL 17, Django ORM |
| Infraestructura | Docker, Docker Compose |
| Servidores | Gunicorn, Nginx, Apache |
| Automatización | Celery, Redis |
| Seguridad | MFA, TOTP, RBAC, Argon2id |
| Control de versiones | Git, GitHub |
| DevOps | CI/CD |
| Auditoría de secretos | Gitleaks |
| Accesibilidad | WCAG 2.2 como objetivo |
| Seguridad de aplicaciones | OWASP ASVS Nivel 2 como objetivo |

### Frontend

Desarrollo de interfaces web mediante tecnologías estándar, sin dependencia de frameworks JavaScript complejos.

- Diseño responsive.
- Componentes reutilizables.
- Interfaces modulares.
- Accesibilidad.
- Separación de responsabilidades.
- Experiencia de usuario consistente.

### Backend

Arquitectura de monolito modular basada en Django, orientada a la mantenibilidad, seguridad y escalabilidad.

- API REST versionada.
- Lógica de negocio independiente.
- Validación de datos.
- Gestión de autenticación.
- Procesamiento de operaciones empresariales.
- Integración progresiva de módulos.

### Base de datos

Modelo relacional basado en PostgreSQL.

- Integridad referencial.
- Identificadores UUID.
- Migraciones versionadas.
- Relaciones entre entidades.
- Trazabilidad de operaciones.
- Gestión estructurada de información.

### Infraestructura y DevOps

- Entornos de desarrollo independientes.
- Contenedores Docker.
- Gestión de dependencias.
- Integración continua.
- Pruebas automatizadas.
- Control de versiones.
- Despliegue reproducible.

---

## Beneficios empresariales

| Área | Beneficio potencial |
|---|---|
| Productividad | Reducción de tareas manuales y repetitivas. |
| Administración | Centralización de información y procedimientos. |
| Recursos humanos | Optimización de la gestión del personal. |
| Comunicación | Mejora del flujo de información interna. |
| Documentación | Control de versiones, distribución y trazabilidad. |
| Mantenimiento | Seguimiento de incidencias y actuaciones técnicas. |
| Dirección | Disponibilidad de indicadores e informes operativos. |
| Seguridad | Protección de información y control de accesos. |
| Costes | Reducción potencial de costes administrativos. |
| Escalabilidad | Incorporación progresiva de nuevas funcionalidades. |
| Sostenibilidad | Reducción del consumo de documentación física. |

## Seguridad y privacidad

La seguridad constituye un principio transversal del diseño arquitectónico de EmpresaD1.

La estrategia de seguridad contempla:

- Security by Design.
- Privacy by Design.
- Autenticación multifactor (MFA/TOTP).
- Control de acceso basado en roles (RBAC).
- Gestión granular de permisos.
- Hashing de contraseñas mediante Argon2id.
- Principio de mínimo privilegio.
- Validación de entradas.
- Protección frente a vulnerabilidades web.
- Auditoría y trazabilidad.
- Gestión segura de credenciales.
- Análisis de secretos mediante Gitleaks.
- OWASP ASVS Nivel 2 como objetivo de seguridad.
- RGPD como marco de referencia para la protección de datos.

---

## Principios de ingeniería

- Arquitectura modular.
- Separación de responsabilidades.
- Escalabilidad.
- Mantenibilidad.
- Interoperabilidad.
- Accesibilidad.
- Desarrollo incremental.
- Documentación técnica.
- Pruebas automatizadas.
- Control de versiones.
- Decisiones arquitectónicas documentadas mediante ADR.

## Estado del desarrollo

**Proyecto en desarrollo activo.**

| Módulo | Estado |
|---|---|
| Fundamentos arquitectónicos | Desarrollado |
| Fundamentos del backend | Implementación inicial |
| Portal corporativo | En desarrollo |
| Portal de empleados | En desarrollo |
| Dashboard | En desarrollo |
| Calendario laboral | En desarrollo |
| Gestión de incidencias | En desarrollo |
| Mantenimiento industrial | En desarrollo |
| Gestión documental | En desarrollo |
| Administración empresarial | Desarrollo progresivo |
| Seguridad avanzada | Desarrollo y validación progresivos |
| Inteligencia empresarial | Planificado |
| Aplicación móvil | Planificado |
| Despliegue en producción | Planificado |

Las funcionalidades avanzadas, integraciones y mecanismos de seguridad se incorporan y validan progresivamente conforme a la hoja de ruta del proyecto.

## Organización del repositorio

El desarrollo se realiza mediante ramas independientes:

- `main`: documentación principal y versiones consolidadas.
- `develop`: rama de integración.
- `feature/*`: desarrollo de funcionalidades específicas.

La implementación sigue una planificación por fases, con controles de calidad, validaciones técnicas y auditorías de seguridad.

## Autor

**Francisco De la Cruz Longart**

Proyecto independiente de desarrollo de software, ingeniería de sistemas, ciberseguridad y transformación digital empresarial.

GitHub: [flong2395-cyber](https://github.com/flong2395-cyber)

---

### EmpresaD1

*Connecting people, processes and technology.*
