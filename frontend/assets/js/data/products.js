
/**
 * EmpresaD1 — Demonstration Product Catalog
 *
 * Temporary development data.
 * Not an official commercial catalog.
 */

export const categories = Object.freeze([
    { id: "bakery", label: "Panadería" },
    { id: "pastry", label: "Bollería" },
    { id: "professional", label: "Soluciones profesionales" }
]);

export const products = Object.freeze([
    {
        id: "demo-001",
        name: "Pan rústico",
        category: "bakery",
        description: "Propuesta de pan de estilo tradicional.",
        icon: "bi-basket",
        image: null
    },
    {
        id: "demo-002",
        name: "Barra de pan",
        category: "bakery",
        description: "Formato clásico para el sector profesional.",
        icon: "bi-basket",
        image: null
    },
    {
        id: "demo-003",
        name: "Croissant",
        category: "pastry",
        description: "Propuesta de bollería de masa laminada.",
        icon: "bi-box-seam",
        image: null
    },
    {
        id: "demo-004",
        name: "Napolitana",
        category: "pastry",
        description: "Formato individual de bollería.",
        icon: "bi-box-seam",
        image: null
    },
    {
        id: "demo-005",
        name: "Pan de hamburguesa",
        category: "professional",
        description: "Formato destinado al sector de restauración.",
        icon: "bi-shop",
        image: null
    },
    {
        id: "demo-006",
        name: "Panecillos",
        category: "professional",
        description: "Formatos individuales para servicios de alimentación.",
        icon: "bi-shop",
        image: null
    }
]);
