
/**
 * EmpresaD1 — Legal Documents
 *
 * Development drafts.
 * Not approved for production publication.
 */

export const legalDocuments = Object.freeze([
    {
        id: "legal",
        title: "Aviso legal",
        path: "/public/legal.html",
        icon: "bi-bank",
        version: "0.1.0",
        status: "draft",
        sections: [
            {
                title: "Identificación del titular",
                paragraphs: [
                    "Empresa S.L. es una denominación provisional utilizada en esta versión de desarrollo.",
                    "La razón social definitiva, NIF, domicilio, datos registrales y canales oficiales de contacto están pendientes de confirmación."
                ]
            },
            {
                title: "Objeto del sitio web",
                paragraphs: [
                    "El proyecto EmpresaD1 tiene como finalidad proporcionar información corporativa y facilitar futuros servicios digitales empresariales.",
                    "La versión actual contiene información y funcionalidades de demostración."
                ]
            },
            {
                title: "Condiciones de utilización",
                paragraphs: [
                    "Esta versión está destinada exclusivamente a pruebas y validaciones de desarrollo.",
                    "No deben introducirse datos personales reales ni utilizarse sus contenidos como información comercial definitiva."
                ]
            },
            {
                title: "Propiedad intelectual",
                paragraphs: [
                    "La titularidad y las condiciones de utilización de los contenidos, imágenes, marcas y recursos deberán verificarse antes de su publicación."
                ]
            },
            {
                title: "Responsabilidad",
                paragraphs: [
                    "Las condiciones definitivas de responsabilidad y utilización del servicio quedan pendientes de revisión jurídica."
                ]
            }
        ]
    },
    {
        id: "privacy",
        title: "Política de privacidad",
        path: "/public/privacy.html",
        icon: "bi-shield-check",
        version: "0.1.0",
        status: "draft",
        sections: [
            {
                title: "Responsable del tratamiento",
                paragraphs: [
                    "La identificación del responsable del tratamiento y sus canales oficiales de contacto están pendientes de aprobación."
                ]
            },
            {
                title: "Datos personales",
                paragraphs: [
                    "Los formularios de esta versión están destinados a pruebas con datos ficticios.",
                    "El formulario de contacto realiza validaciones locales sin enviar ni almacenar sus campos de forma persistente.",
                    "El portal de empleo no admite candidaturas ni currículums."
                ]
            },
            {
                title: "Finalidades y bases jurídicas",
                paragraphs: [
                    "Las futuras finalidades incluyen la gestión de consultas corporativas y procesos de selección.",
                    "Las bases jurídicas aplicables deberán determinarse y documentarse antes de activar dichos tratamientos."
                ]
            },
            {
                title: "Conservación y destinatarios",
                paragraphs: [
                    "Los plazos de conservación, destinatarios, encargados del tratamiento y posibles transferencias internacionales están pendientes de definición."
                ]
            },
            {
                title: "Derechos de las personas",
                paragraphs: [
                    "La política definitiva deberá informar sobre los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, cuando resulten aplicables.",
                    "También deberá informar sobre los mecanismos de reclamación y el ejercicio de derechos ante el responsable."
                ]
            },
            {
                title: "Infraestructura y seguridad",
                paragraphs: [
                    "Antes del despliegue deberán verificarse los registros técnicos, proveedores de alojamiento, medidas de seguridad y demás tratamientos asociados a la infraestructura."
                ]
            }
        ]
    },
    {
        id: "cookies",
        title: "Política de cookies",
        path: "/public/cookies.html",
        icon: "bi-cookie",
        version: "0.1.0",
        status: "draft",
        sections: [
            {
                title: "Cookies y almacenamiento local",
                paragraphs: [
                    "Las cookies y otras tecnologías de almacenamiento permiten conservar información en el dispositivo del usuario.",
                    "Esta página describe las tecnologías previstas en la versión de desarrollo."
                ]
            },
            {
                title: "Preferencias de apariencia",
                paragraphs: [
                    "La interfaz utiliza localStorage para conservar la preferencia de tema claro u oscuro.",
                    "La clave utilizada por el componente de apariencia es empresad1.theme.",
                    "Esta preferencia permanece en el navegador hasta que se modifica o elimina."
                ]
            },
            {
                title: "Servicios de terceros",
                paragraphs: [
                    "La implementación prevista utiliza recursos Bootstrap e iconos alojados localmente.",
                    "No se han incorporado deliberadamente servicios de publicidad ni analítica en esta fase.",
                    "El inventario definitivo deberá verificarse en el entorno de despliegue."
                ]
            },
            {
                title: "Gestión de preferencias",
                paragraphs: [
                    "El usuario puede cambiar el tema mediante los controles de apariencia disponibles.",
                    "También puede eliminar los datos almacenados desde la configuración de su navegador."
                ]
            },
            {
                title: "Futura configuración de cookies",
                paragraphs: [
                    "La incorporación de autenticación, servicios externos u otras tecnologías requerirá actualizar el inventario.",
                    "Se determinará si corresponde implementar mecanismos de consentimiento antes de activar tecnologías no exentas."
                ]
            }
        ]
    },
    {
        id: "accessibility",
        title: "Accesibilidad",
        path: "/public/accessibility.html",
        icon: "bi-universal-access",
        version: "0.1.0",
        status: "draft",
        sections: [
            {
                title: "Compromiso de accesibilidad",
                paragraphs: [
                    "EmpresaD1 incorpora la accesibilidad como requisito de diseño y desarrollo.",
                    "El objetivo es facilitar el acceso a la información mediante diferentes dispositivos y tecnologías de asistencia."
                ]
            },
            {
                title: "Objetivo de conformidad",
                paragraphs: [
                    "El proyecto establece WCAG 2.2 nivel AA como objetivo obligatorio de calidad.",
                    "Se promoverá el cumplimiento de criterios AAA cuando resulte viable."
                ]
            },
            {
                title: "Estado actual",
                paragraphs: [
                    "La conformidad integral todavía no ha sido evaluada.",
                    "Las comprobaciones realizadas durante el desarrollo no constituyen una certificación de accesibilidad."
                ]
            },
            {
                title: "Medidas de diseño",
                paragraphs: [
                    "La implementación incorpora navegación mediante teclado, etiquetas de formularios, estructuras semánticas y enlaces de salto al contenido.",
                    "Se contemplan temas claro y oscuro, diseño responsive y preferencias de movimiento reducido."
                ]
            },
            {
                title: "Comunicación de incidencias",
                paragraphs: [
                    "El canal oficial para comunicar problemas de accesibilidad está pendiente de aprobación.",
                    "Las incidencias detectadas durante el desarrollo deberán registrarse y corregirse conforme a los criterios de calidad del proyecto."
                ]
            }
        ]
    }
]);
