
/**
 * EmpresaD1 — Careers Module
 */

import {
    normalizeSearch
} from "./catalog.js";

export function filterJobs(
    jobs = [],
    {
        department = "all",
        schedule = "all",
        search = ""
    } = {}
) {
    if (!Array.isArray(jobs)) {
        return [];
    }

    const query = normalizeSearch(search);

    return jobs.filter((job) => {
        if (!job || typeof job !== "object") {
            return false;
        }

        if (job.status !== "published") {
            return false;
        }

        const matchesDepartment =
            department === "all" ||
            job.department === department;

        const matchesSchedule =
            schedule === "all" ||
            job.schedule === schedule;

        const searchableText = normalizeSearch(
            `${job.title ?? ""} ${job.description ?? ""}`
        );

        return matchesDepartment &&
            matchesSchedule &&
            searchableText.includes(query);
    });
}

export function getDepartmentLabel(
    departmentId,
    departments = []
) {
    if (!Array.isArray(departments)) {
        return "Sin departamento";
    }

    return departments.find(
        (department) => department.id === departmentId
    )?.label ?? "Sin departamento";
}

export function getScheduleLabel(schedule) {
    switch (schedule) {
        case "full-time":
            return "Jornada completa";

        case "part-time":
            return "Jornada parcial";

        default:
            return "Jornada no especificada";
    }
}
