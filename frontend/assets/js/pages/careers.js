
/**
 * EmpresaD1 — Careers Page Controller
 */

import {
    initializeCorporatePage
} from "../core/corporate-layout.js";

import {
    jobs,
    departments
} from "../data/jobs.js";

import {
    filterJobs
} from "../modules/corporate/careers.js";

import {
    createJobCard
} from "../components/job-card.js";

initializeCorporatePage({
    activePage: "careers",

    breadcrumbs: [
        {
            label: "Inicio",
            path: "/public/index.html"
        },
        {
            label: "Empleo"
        }
    ]
});

const state = {
    department: "all",
    schedule: "all",
    search: ""
};

const elements = {
    search: document.getElementById("job-search"),
    department: document.getElementById("job-department"),
    schedule: document.getElementById("job-schedule"),
    count: document.getElementById("jobs-count"),
    grid: document.getElementById("jobs-grid"),
    empty: document.getElementById("jobs-empty"),
    reset: document.getElementById("jobs-reset"),
    emptyReset: document.getElementById("jobs-empty-reset")
};

function renderJobs() {
    const results = filterJobs(jobs, state);

    const fragment = document.createDocumentFragment();

    results.forEach((job) => {
        fragment.append(
            createJobCard(job, departments)
        );
    });

    elements.grid.replaceChildren(fragment);

    const total = results.length;

    elements.count.textContent = total === 1
        ? "1 oferta encontrada"
        : `${total} ofertas encontradas`;

    elements.empty.hidden = total !== 0;
}

function populateDepartments() {
    const fragment = document.createDocumentFragment();

    departments.forEach((department) => {
        const option = document.createElement("option");

        option.value = department.id;
        option.textContent = department.label;

        fragment.append(option);
    });

    elements.department.append(fragment);
}

function resetFilters() {
    state.search = "";
    state.department = "all";
    state.schedule = "all";

    elements.search.value = "";
    elements.department.value = "all";
    elements.schedule.value = "all";

    renderJobs();
}

function initializeCareers() {
    if (Object.values(elements).some(
        (element) => !element
    )) {
        throw new Error(
            "Required careers elements are missing."
        );
    }

    populateDepartments();

    elements.search.addEventListener("input", (event) => {
        state.search = event.target.value;

        renderJobs();
    });

    elements.department.addEventListener("change", (event) => {
        state.department = event.target.value;

        renderJobs();
    });

    elements.schedule.addEventListener("change", (event) => {
        state.schedule = event.target.value;

        renderJobs();
    });

    elements.reset.addEventListener(
        "click",
        resetFilters
    );

    elements.emptyReset.addEventListener("click", () => {
        resetFilters();

        elements.search.focus();
    });

    renderJobs();
}

initializeCareers();
