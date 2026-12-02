# Arquitectura base

EMPRESAD1-BASELINE-001 establece un monolito modular de cinco capas:

1. Presentación.
2. Infraestructura web.
3. API REST.
4. Dominio empresarial.
5. Persistencia.

Las áreas funcionales son la web corporativa pública, el workspace privado y la administración restringida. La API se versiona bajo `/api/v1/`. Las aplicaciones previstas figuran en [MODULE_CATALOG.md](MODULE_CATALOG.md).

Cada módulo utilizará models, services, selectors, permissions, serializers y views según sus necesidades, evitando archivos vacíos innecesarios, dependencias circulares y duplicación de lógica. Los límites detallados, flujos e interfaces entre módulos deberán concretarse antes de implementar los módulos afectados.
