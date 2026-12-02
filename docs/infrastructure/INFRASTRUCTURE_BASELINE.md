# Base de infraestructura

El desarrollo será local-first. DEV, TEST, STAGING y PROD serán entornos independientes. Docker Compose utilizará recursos exclusivos de EmpresaD1; PostgreSQL y Redis estarán en redes privadas. No se publicará PostgreSQL 5432 en Windows ni se modificará el servicio PostgreSQL existente. El gateway local previsto es `127.0.0.1:8080`.

Se prevé compatibilidad futura con Vercel, Supabase y servidores Linux propios. Nginx y Apache forman parte del stack; su distribución y configuración concretas están pendientes. La compatibilidad futura no constituye una integración implementada ni una autorización para conexiones externas.

Los objetivos de recuperación son RPO máximo de 24 horas y RTO máximo de 4 horas. La topología, aislamiento verificable, copias, restauración y procedimientos de recuperación deberán concretarse y validarse antes de su implementación.
