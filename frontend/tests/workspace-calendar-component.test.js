import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
    createDemoDashboardData
} from "../assets/js/modules/workspace/dashboard-data.js";

import {
    CALENDAR_PRESENTATION,
    getCalendarShiftPresentation,
    getCalendarDayLabel,
    createCalendarViewModel,
    createCalendarHeader,
    createCalendarWeekday,
    createCalendarDayCell,
    createCalendarTable,
    createCalendarComponent,
    renderEmployeeCalendar
} from "../assets/js/components/calendar.js";

function demoCalendar() {
    return createCalendarViewModel(
        createDemoDashboardData()
    );
}

function demoDay(date) {
    return demoCalendar().cells.find(
        cell => cell.date === date
    );
}

const source = readFileSync(
    new URL(
        "../assets/js/components/calendar.js",
        import.meta.url
    ),
    "utf8"
);

const css = readFileSync(
    new URL(
        "../assets/css/calendar.css",
        import.meta.url
    ),
    "utf8"
);

const dashboard = readFileSync(
    new URL(
        "../assets/js/components/dashboard.js",
        import.meta.url
    ),
    "utf8"
);

const dashboardCss = readFileSync(
    new URL(
        "../assets/css/dashboard.css",
        import.meta.url
    ),
    "utf8"
);

test("Calendar defines six presentation states", () => {
    assert.equal(
        Object.keys(CALENDAR_PRESENTATION).length,
        6
    );
});

test("Presentation catalog is immutable", () => {
    assert.ok(Object.isFrozen(CALENDAR_PRESENTATION));
});

test("Individual presentations are immutable", () => {
    assert.ok(
        Object.values(CALENDAR_PRESENTATION)
            .every(Object.isFrozen)
    );
});

test("Morning uses M abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("morning")
            .abbreviation,
        "M"
    );
});

test("Afternoon uses T abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("afternoon")
            .abbreviation,
        "T"
    );
});

test("Night uses N abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("night")
            .abbreviation,
        "N"
    );
});

test("Rest uses D abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("rest")
            .abbreviation,
        "D"
    );
});

test("Vacation uses V abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("vacation")
            .abbreviation,
        "V"
    );
});

test("Unassigned days have no abbreviation", () => {
    assert.equal(
        getCalendarShiftPresentation("unassigned")
            .abbreviation,
        ""
    );
});

test("Unknown shift types use unassigned fallback", () => {
    assert.equal(
        getCalendarShiftPresentation("unknown").type,
        "unassigned"
    );
});

test("Inherited property names are rejected", () => {
    assert.equal(
        getCalendarShiftPresentation("constructor")
            .type,
        "unassigned"
    );
});

test("Presentation results are independent", () => {
    const first =
        getCalendarShiftPresentation("morning");

    first.label = "Modified";

    assert.equal(
        getCalendarShiftPresentation("morning").label,
        "Mañana"
    );
});

test("Calendar uses reference year", () => {
    assert.equal(demoCalendar().year, 2026);
});

test("Calendar uses reference month", () => {
    assert.equal(demoCalendar().month, 12);
});

test("Calendar contains thirty-five cells", () => {
    assert.equal(demoCalendar().cells.length, 35);
});

test("Calendar preserves five assignments", () => {
    assert.equal(
        demoCalendar().cells.filter(
            cell => cell.isAssigned
        ).length,
        5
    );
});

test("Missing reference date returns null", () => {
    assert.equal(
        createCalendarViewModel({}),
        null
    );
});

test("Null data is handled safely", () => {
    assert.equal(
        createCalendarViewModel(null),
        null
    );
});

test("Invalid reference date is rejected", () => {
    assert.equal(
        createCalendarViewModel({
            referenceDate: "2026-02-30"
        }),
        null
    );
});

test("Accessible day label includes date and shift", () => {
    const label = getCalendarDayLabel(
        demoDay("2026-12-14")
    );

    assert.match(label, /14 de diciembre/);
    assert.match(label, /Mañana/);
});

test("Overnight label includes next-day information", () => {
    assert.match(
        getCalendarDayLabel(
            demoDay("2026-12-17")
        ),
        /Finaliza al día siguiente/
    );
});

test("Reference date has an accessible description", () => {
    assert.match(
        getCalendarDayLabel(
            demoDay("2026-12-13")
        ),
        /Fecha de referencia/
    );
});

test("Unassigned date has explicit description", () => {
    assert.match(
        getCalendarDayLabel(
            demoDay("2026-12-19")
        ),
        /Sin asignar/
    );
});

test("Empty cells have no date label", () => {
    assert.equal(
        getCalendarDayLabel({
            isCurrentMonth: false
        }),
        ""
    );
});

test("Multiple assignments are announced", () => {
    const cell = {
        ...demoDay("2026-12-14"),
        hasMultipleAssignments: true,
        assignments: [{}, {}]
    };

    assert.match(
        getCalendarDayLabel(cell),
        /2 asignaciones/
    );
});

test("Calendar header component is exported", () => {
    assert.equal(
        typeof createCalendarHeader,
        "function"
    );
});

test("Calendar weekday component is exported", () => {
    assert.equal(
        typeof createCalendarWeekday,
        "function"
    );
});

test("Calendar day component is exported", () => {
    assert.equal(
        typeof createCalendarDayCell,
        "function"
    );
});

test("Calendar table component is exported", () => {
    assert.equal(
        typeof createCalendarTable,
        "function"
    );
});

test("Calendar component is exported", () => {
    assert.equal(
        typeof createCalendarComponent,
        "function"
    );
});

test("Missing container is handled safely", () => {
    assert.equal(
        renderEmployeeCalendar(null, {}),
        false
    );
});

test("Missing calendar mount is handled safely", () => {
    assert.equal(
        renderEmployeeCalendar({
            querySelector() {
                return null;
            }
        }, {}),
        false
    );
});

test("Calendar uses semantic table markup", () => {
    assert.match(source, /"table"/);
    assert.match(source, /"thead"/);
    assert.match(source, /"tbody"/);
    assert.match(source, /"caption"/);
});

test("Calendar includes column header semantics", () => {
    assert.match(source, /scope\s*=\s*"col"/);
});

test("Calendar identifies the reference date", () => {
    assert.match(source, /aria-current/);
});

test("Calendar uses safe text rendering", () => {
    assert.match(source, /textContent/);
    assert.doesNotMatch(source, /innerHTML/);
});

test("Calendar supports dark theme", () => {
    assert.match(css, /data-bs-theme="dark"/);
});

test("Calendar supports responsive presentation", () => {
    assert.match(css, /@media/);
    assert.match(css, /table-layout:\s*fixed/);
});

test("Dashboard integrates calendar renderer", () => {
    assert.match(
        dashboard,
        /renderEmployeeCalendar\s*\(/
    );
});

test("Dashboard imports calendar stylesheet", () => {
    assert.match(
        dashboardCss,
        /@import\s+url\("\.\/calendar\.css"\)/
    );
});
