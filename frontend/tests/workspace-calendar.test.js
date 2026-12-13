import test from "node:test";
import assert from "node:assert/strict";

import {
    createDemoDashboardData
} from "../assets/js/modules/workspace/dashboard-data.js";

import {
    CALENDAR_CONFIG,
    CALENDAR_SHIFT_TYPES,
    CALENDAR_WEEKDAYS,
    isValidCalendarMonth,
    createCalendarDate,
    getDaysInMonth,
    getMonthStartOffset,
    formatCalendarMonth,
    moveCalendarMonth,
    isValidCalendarShift,
    getCalendarShiftsForDate,
    createCalendarDay,
    createCalendarMonth
} from "../assets/js/modules/workspace/calendar.js";

function demoShifts() {
    return createDemoDashboardData().shifts;
}

function demoMonth() {
    return createCalendarMonth({
        year: 2026,
        month: 12,
        shifts: demoShifts(),
        referenceDate: "2026-12-13"
    });
}

test("Calendar configuration is immutable", () => {
    assert.ok(Object.isFrozen(CALENDAR_CONFIG));
});

test("Calendar uses Canary timezone", () => {
    assert.equal(
        CALENDAR_CONFIG.timeZone,
        "Atlantic/Canary"
    );
});

test("Calendar starts on Monday", () => {
    assert.equal(CALENDAR_CONFIG.firstDayOfWeek, 1);
    assert.equal(CALENDAR_WEEKDAYS[0], "Lunes");
});

test("Calendar defines seven weekdays", () => {
    assert.equal(CALENDAR_WEEKDAYS.length, 7);
});

test("Unassigned is a separate calendar state", () => {
    assert.equal(
        CALENDAR_SHIFT_TYPES.UNASSIGNED,
        "unassigned"
    );
});

test("Valid calendar month is accepted", () => {
    assert.equal(
        isValidCalendarMonth(2026, 12),
        true
    );
});

test("Month zero is rejected", () => {
    assert.equal(
        isValidCalendarMonth(2026, 0),
        false
    );
});

test("Month thirteen is rejected", () => {
    assert.equal(
        isValidCalendarMonth(2026, 13),
        false
    );
});

test("String months are rejected", () => {
    assert.equal(
        isValidCalendarMonth(2026, "12"),
        false
    );
});

test("Unsupported years are rejected", () => {
    assert.equal(
        isValidCalendarMonth(1800, 1),
        false
    );
});

test("Calendar date uses ISO format", () => {
    assert.equal(
        createCalendarDate(2026, 1, 5),
        "2026-01-05"
    );
});

test("Impossible dates are rejected", () => {
    assert.equal(
        createCalendarDate(2026, 2, 30),
        null
    );
});

test("December has thirty-one days", () => {
    assert.equal(getDaysInMonth(2026, 12), 31);
});

test("April has thirty days", () => {
    assert.equal(getDaysInMonth(2026, 4), 30);
});

test("February has twenty-eight days", () => {
    assert.equal(getDaysInMonth(2026, 2), 28);
});

test("Leap year February has twenty-nine days", () => {
    assert.equal(getDaysInMonth(2028, 2), 29);
});

test("December 2026 starts on Tuesday", () => {
    assert.equal(getMonthStartOffset(2026, 12), 1);
});

test("Monday uses zero offset", () => {
    assert.equal(getMonthStartOffset(2026, 6), 0);
});

test("Sunday uses six offset", () => {
    assert.equal(getMonthStartOffset(2026, 2), 6);
});

test("Month title is formatted in Spanish", () => {
    assert.equal(
        formatCalendarMonth(2026, 12),
        "diciembre de 2026"
    );
});

test("Invalid month title uses fallback", () => {
    assert.equal(
        formatCalendarMonth(2026, 13),
        "Mes no disponible"
    );
});

test("Next month crosses year boundary", () => {
    assert.deepEqual(
        moveCalendarMonth(2026, 12, 1),
        { year: 2027, month: 1 }
    );
});

test("Previous month crosses year boundary", () => {
    assert.deepEqual(
        moveCalendarMonth(2026, 1, -1),
        { year: 2025, month: 12 }
    );
});

test("Invalid navigation direction is rejected", () => {
    assert.equal(
        moveCalendarMonth(2026, 12, 0),
        null
    );
});

test("Navigation respects minimum year", () => {
    assert.equal(
        moveCalendarMonth(1900, 1, -1),
        null
    );
});

test("Navigation respects maximum year", () => {
    assert.equal(
        moveCalendarMonth(2100, 12, 1),
        null
    );
});

test("Morning assignment is valid", () => {
    assert.equal(
        isValidCalendarShift(demoShifts()[0]),
        true
    );
});

test("Overnight assignment is valid", () => {
    assert.equal(
        isValidCalendarShift(demoShifts()[3]),
        true
    );
});

test("Rest assignment is valid", () => {
    assert.equal(
        isValidCalendarShift(demoShifts()[4]),
        true
    );
});

test("Vacation assignment is valid", () => {
    assert.equal(
        isValidCalendarShift({
            date: "2026-12-20",
            type: "vacation",
            start: null,
            end: null
        }),
        true
    );
});

test("Rest assignment with hours is rejected", () => {
    assert.equal(
        isValidCalendarShift({
            date: "2026-12-20",
            type: "rest",
            start: "06:00",
            end: "14:00"
        }),
        false
    );
});

test("Invalid shift type is rejected", () => {
    assert.equal(
        isValidCalendarShift({
            date: "2026-12-20",
            type: "unknown",
            start: "06:00",
            end: "14:00"
        }),
        false
    );
});

test("Missing assignment is rejected", () => {
    assert.equal(isValidCalendarShift(null), false);
});

test("Assignments are filtered by date", () => {
    const result = getCalendarShiftsForDate(
        demoShifts(),
        "2026-12-14"
    );

    assert.equal(result.length, 1);
    assert.equal(result[0].type, "morning");
});

test("Missing assignments return empty collection", () => {
    assert.deepEqual(
        getCalendarShiftsForDate(
            null,
            "2026-12-14"
        ),
        []
    );
});

test("Assignment copies are independent", () => {
    const shifts = demoShifts();

    const result = getCalendarShiftsForDate(
        shifts,
        "2026-12-14"
    );

    result[0].start = "08:00";

    assert.equal(shifts[0].start, "06:00");
});

test("Multiple assignments are preserved", () => {
    const shifts = [
        {
            date: "2026-12-14",
            type: "morning",
            start: "06:00",
            end: "10:00"
        },
        {
            date: "2026-12-14",
            type: "afternoon",
            start: "14:00",
            end: "18:00"
        }
    ];

    const day = createCalendarDay(
        "2026-12-14",
        shifts
    );

    assert.equal(day.assignments.length, 2);
    assert.equal(day.hasMultipleAssignments, true);
});

test("Unassigned day is not a rest day", () => {
    const day = createCalendarDay(
        "2026-12-19",
        demoShifts()
    );

    assert.equal(day.type, "unassigned");
    assert.equal(day.isAssigned, false);
});

test("Rest day remains explicitly assigned", () => {
    const day = createCalendarDay(
        "2026-12-18",
        demoShifts()
    );

    assert.equal(day.type, "rest");
    assert.equal(day.isAssigned, true);
});

test("Overnight day is identified", () => {
    const day = createCalendarDay(
        "2026-12-17",
        demoShifts()
    );

    assert.equal(day.isOvernight, true);
});

test("Reference date is identified", () => {
    const day = createCalendarDay(
        "2026-12-13",
        demoShifts(),
        "2026-12-13"
    );

    assert.equal(day.isReferenceDate, true);
});

test("December calendar has thirty-five cells", () => {
    assert.equal(demoMonth().cells.length, 35);
});

test("December calendar has thirty-one dates", () => {
    const dates = demoMonth().cells.filter(
        cell => cell.isCurrentMonth
    );

    assert.equal(dates.length, 31);
});

test("Calendar starts with an empty Monday", () => {
    assert.equal(
        demoMonth().cells[0].isCurrentMonth,
        false
    );
});

test("Calendar includes first day correctly", () => {
    assert.equal(
        demoMonth().cells[1].date,
        "2026-12-01"
    );
});

test("Calendar supports six-week months", () => {
    const calendar = createCalendarMonth({
        year: 2026,
        month: 8
    });

    assert.equal(calendar.cells.length, 42);
    assert.equal(calendar.weekCount, 6);
});

test("Calendar contains all demo assignments", () => {
    const assigned = demoMonth().cells.filter(
        cell => cell.isAssigned
    );

    assert.equal(assigned.length, 5);
});

test("Invalid calendar month returns null", () => {
    assert.equal(
        createCalendarMonth({
            year: 2026,
            month: 13
        }),
        null
    );
});

test("Calendar generation does not mutate data", () => {
    const shifts = demoShifts();
    const before = JSON.stringify(shifts);

    createCalendarMonth({
        year: 2026,
        month: 12,
        shifts
    });

    assert.equal(JSON.stringify(shifts), before);
});

test("Calendar models are independent", () => {
    const first = demoMonth();
    const second = demoMonth();

    first.cells[1].day = 99;

    assert.equal(second.cells[1].day, 1);
});
