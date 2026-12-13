import test from "node:test";
import assert from "node:assert/strict";

import {
    createDemoDashboardData
} from "../assets/js/modules/workspace/dashboard-data.js";

import {
    SHIFT_TYPES,
    SHIFT_LABELS,
    isValidCalendarDate,
    isValidShiftTime,
    isWorkingShift,
    getShiftLabel,
    getNextShift,
    countUnreadNotifications,
    countPendingDocuments,
    countActiveIncidents,
    getRecentAnnouncements,
    getDashboardSummary,
    createDashboardViewModel
} from "../assets/js/modules/workspace/dashboard.js";

test("Demo source is explicitly identified", () => {
    assert.equal(
        createDemoDashboardData().source,
        "demo"
    );
});

test("Demo data instances are independent", () => {
    const first = createDemoDashboardData();
    const second = createDemoDashboardData();

    first.shifts.pop();

    assert.equal(second.shifts.length, 5);
});

test("Shift constants are immutable", () => {
    assert.ok(Object.isFrozen(SHIFT_TYPES));
    assert.ok(Object.isFrozen(SHIFT_LABELS));
});

test("Valid calendar date is accepted", () => {
    assert.equal(
        isValidCalendarDate("2026-12-14"),
        true
    );
});

test("Impossible calendar date is rejected", () => {
    assert.equal(
        isValidCalendarDate("2026-02-30"),
        false
    );
});

test("Invalid date format is rejected", () => {
    assert.equal(
        isValidCalendarDate("14/12/2026"),
        false
    );
});

test("Valid leap year date is accepted", () => {
    assert.equal(
        isValidCalendarDate("2028-02-29"),
        true
    );
});

test("Invalid leap year date is rejected", () => {
    assert.equal(
        isValidCalendarDate("2026-02-29"),
        false
    );
});

test("Missing date is rejected", () => {
    assert.equal(isValidCalendarDate(null), false);
});

test("Valid shift time is accepted", () => {
    assert.equal(isValidShiftTime("06:00"), true);
});

test("Invalid shift hour is rejected", () => {
    assert.equal(isValidShiftTime("24:00"), false);
});

test("Invalid shift minutes are rejected", () => {
    assert.equal(isValidShiftTime("06:60"), false);
});

test("Morning shift is recognized", () => {
    const data = createDemoDashboardData();

    assert.equal(
        isWorkingShift(data.shifts[0]),
        true
    );
});

test("Overnight shift is recognized", () => {
    const data = createDemoDashboardData();

    assert.equal(
        isWorkingShift(data.shifts[3]),
        true
    );
});

test("Rest day is not a working shift", () => {
    const data = createDemoDashboardData();

    assert.equal(
        isWorkingShift(data.shifts[4]),
        false
    );
});

test("Vacation is not a working shift", () => {
    assert.equal(
        isWorkingShift({
            type: "vacation",
            date: "2026-12-20"
        }),
        false
    );
});

test("Equal start and end times are rejected", () => {
    assert.equal(
        isWorkingShift({
            type: "morning",
            date: "2026-12-14",
            start: "06:00",
            end: "06:00"
        }),
        false
    );
});

test("Known shift label is translated", () => {
    assert.equal(
        getShiftLabel("night"),
        "Noche"
    );
});

test("Unknown shift label uses fallback", () => {
    assert.equal(
        getShiftLabel("unknown"),
        "Sin asignar"
    );
});

test("Inherited property is not a shift label", () => {
    assert.equal(
        getShiftLabel("constructor"),
        "Sin asignar"
    );
});

test("Next shift is selected correctly", () => {
    const data = createDemoDashboardData();

    const next = getNextShift(
        data.shifts,
        data.referenceDate
    );

    assert.equal(next.id, "SHIFT-001");
});

test("Next shift excludes reference day", () => {
    const data = createDemoDashboardData();

    const next = getNextShift(
        data.shifts,
        "2026-12-14"
    );

    assert.equal(next.id, "SHIFT-002");
});

test("Next shift does not mutate original array", () => {
    const data = createDemoDashboardData();

    const shifts = Object.freeze(
        [...data.shifts].reverse()
    );

    const next = getNextShift(
        shifts,
        data.referenceDate
    );

    assert.equal(next.id, "SHIFT-001");
    assert.equal(shifts[0].id, "SHIFT-005");
});

test("Missing future shifts return null", () => {
    const data = createDemoDashboardData();

    assert.equal(
        getNextShift(
            data.shifts,
            "2026-12-31"
        ),
        null
    );
});

test("Invalid reference date returns null", () => {
    assert.equal(
        getNextShift([], "invalid"),
        null
    );
});

test("Unread notifications are counted", () => {
    const data = createDemoDashboardData();

    assert.equal(
        countUnreadNotifications(
            data.notifications
        ),
        3
    );
});

test("Pending documents are counted", () => {
    const data = createDemoDashboardData();

    assert.equal(
        countPendingDocuments(data.documents),
        2
    );
});

test("Active incidents are counted", () => {
    const data = createDemoDashboardData();

    assert.equal(
        countActiveIncidents(data.incidents),
        1
    );
});

test("Missing collections return zero", () => {
    assert.equal(
        countUnreadNotifications(null),
        0
    );

    assert.equal(
        countPendingDocuments(undefined),
        0
    );

    assert.equal(
        countActiveIncidents({}),
        0
    );
});

test("Announcements are sorted by publication", () => {
    const data = createDemoDashboardData();

    const recent = getRecentAnnouncements(
        [...data.announcements].reverse()
    );

    assert.equal(recent[0].id, "ANN-001");
});

test("Announcement limit is respected", () => {
    const data = createDemoDashboardData();

    assert.equal(
        getRecentAnnouncements(
            data.announcements,
            1
        ).length,
        1
    );
});

test("Invalid announcement limit returns empty array", () => {
    assert.deepEqual(
        getRecentAnnouncements([], -1),
        []
    );
});

test("Invalid announcement dates are excluded", () => {
    assert.deepEqual(
        getRecentAnnouncements([
            { publishedAt: "invalid" }
        ]),
        []
    );
});

test("Dashboard summary uses calculated values", () => {
    const summary = getDashboardSummary(
        createDemoDashboardData()
    );

    assert.equal(summary.unreadNotifications, 3);
    assert.equal(summary.pendingDocuments, 2);
    assert.equal(summary.activeIncidents, 1);
    assert.equal(summary.nextShift.id, "SHIFT-001");
    assert.equal(summary.recentAnnouncements.length, 3);
});

test("Empty dashboard summary is supported", () => {
    const summary = getDashboardSummary(null);

    assert.equal(summary.nextShift, null);
    assert.equal(summary.unreadNotifications, 0);
    assert.equal(summary.pendingDocuments, 0);
    assert.equal(summary.activeIncidents, 0);
    assert.deepEqual(summary.recentAnnouncements, []);
});

test("Dashboard view model identifies demo mode", () => {
    const model = createDashboardViewModel();

    assert.equal(model.isDemo, true);
    assert.equal(model.source, "demo");
});

test("Dashboard view model includes employee context", () => {
    const model = createDashboardViewModel();

    assert.equal(
        model.employee.department,
        "Producción"
    );

    assert.equal(
        model.employee.position,
        "Operario de producción"
    );
});

test("Missing employee uses safe presentation values", () => {
    const model = createDashboardViewModel({});

    assert.equal(
        model.employee.displayName,
        "Empleado"
    );

    assert.equal(model.isDemo, false);
});

test("Dashboard view model preserves original data", () => {
    const data = createDemoDashboardData();
    const before = JSON.stringify(data);

    createDashboardViewModel(data);

    assert.equal(JSON.stringify(data), before);
});

test("Dashboard summaries are independent", () => {
    const data = createDemoDashboardData();

    const first = getDashboardSummary(data);
    const second = getDashboardSummary(data);

    first.nextShift.start = "00:00";

    assert.equal(second.nextShift.start, "06:00");
});
