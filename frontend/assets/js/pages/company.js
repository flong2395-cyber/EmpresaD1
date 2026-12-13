
/**
 * EmpresaD1 — Corporate Company Page
 */

import {
    initializeCorporatePage
} from "../core/corporate-layout.js";

initializeCorporatePage({
    activePage: "company",

    breadcrumbs: [
        {
            label: "Inicio",
            path: "/public/index.html"
        },
        {
            label: "Empresa"
        }
    ]
});
