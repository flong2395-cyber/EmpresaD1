
import test from "node:test";
import assert from "node:assert/strict";

import {
    filterJobs,
    getDepartmentLabel,
    getScheduleLabel
} from "../assets/js/modules/corporate/careers.js";

import {
    jobs,
    departments
} from "../assets/js/data/jobs.js";

test("Returns all published jobs by default", () => {
    assert.equal(filterJobs(jobs).length, 4);
});

test("Filters production jobs", () => {
    const result = filterJobs(jobs, {
        department: "production"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].department, "production");
});

test("Filters maintenance jobs", () => {
    const result = filterJobs(jobs, {
        department: "maintenance"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].department, "maintenance");
});

test("Filters logistics jobs", () => {
    const result = filterJobs(jobs, {
        department: "logistics"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].department, "logistics");
});

test("Filters administration jobs", () => {
    const result = filterJobs(jobs, {
        department: "administration"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].department, "administration");
});

test("Filters full-time jobs", () => {
    const result = filterJobs(jobs, {
        schedule: "full-time"
    });

    assert.equal(result.length, 3);
});

test("Filters part-time jobs", () => {
    const result = filterJobs(jobs, {
        schedule: "part-time"
    });

    assert.equal(result.length, 1);
});

test("Searches titles without accents", () => {
    const result = filterJobs(jobs, {
        search: "TECNICO"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-job-002");
});

test("Searches job descriptions", () => {
    const result = filterJobs(jobs, {
        search: "mercancias"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-job-003");
});

test("Combines department, schedule and search", () => {
    const result = filterJobs(jobs, {
        department: "maintenance",
        schedule: "full-time",
        search: "tecnico"
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "demo-job-002");
});

test("Returns empty results for unmatched searches", () => {
    assert.deepEqual(
        filterJobs(jobs, {
            search: "puesto inexistente"
        }),
        []
    );
});

test("Excludes unpublished and unknown job statuses", () => {
    const unpublished = [
        { ...jobs[0], status: "draft" },
        { ...jobs[1], status: "closed" },
        { ...jobs[2], status: "archived" },
        { ...jobs[3], status: undefined }
    ];

    assert.deepEqual(filterJobs(unpublished), []);
});

test("Handles invalid job collections", () => {
    assert.deepEqual(filterJobs(null), []);
    assert.deepEqual(filterJobs({}), []);
    assert.deepEqual(filterJobs([null]), []);
});

test("Returns the correct department label", () => {
    assert.equal(
        getDepartmentLabel("maintenance", departments),
        "Mantenimiento"
    );
});

test("Handles unknown departments", () => {
    assert.equal(
        getDepartmentLabel("unknown", departments),
        "Sin departamento"
    );
});

test("Returns full-time schedule label", () => {
    assert.equal(
        getScheduleLabel("full-time"),
        "Jornada completa"
    );
});

test("Returns part-time schedule label", () => {
    assert.equal(
        getScheduleLabel("part-time"),
        "Jornada parcial"
    );
});

test("Handles unknown schedules", () => {
    assert.equal(
        getScheduleLabel("unknown"),
        "Jornada no especificada"
    );
});
