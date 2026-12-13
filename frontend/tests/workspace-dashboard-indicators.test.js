import test from "node:test";
import assert from "node:assert/strict";

import {
    createDemoDashboardData
} from "../assets/js/modules/workspace/dashboard-data.js";

import {
    getDashboardSummary
} from "../assets/js/modules/workspace/dashboard.js";

import {
    INDICATOR_IDS,
    normalizeIndicatorCount,
    formatDashboardDate,
    formatShiftHours,
    createNextShiftIndicator,
    createDashboardIndicators
} from "../assets/js/modules/workspace/dashboard-indicators.js";

import {
    createDashboardIndicatorContent,
    renderDashboardIndicators
} from "../assets/js/components/dashboard-indicators.js";

function getDemoIndicators() {
    return createDashboardIndicators(
        getDashboardSummary(
            createDemoDashboardData()
        )
    );
}

test("Four indicator identifiers are defined", () => {
    assert.equal(INDICATOR_IDS.length, 4);
});

test("Indicator identifiers are immutable", () => {
    assert.ok(Object.isFrozen(INDICATOR_IDS));
});

test("Zero is a valid count", () => {
    assert.equal(normalizeIndicatorCount(0), 0);
});

test("Positive integers are valid counts", () => {
    assert.equal(normalizeIndicatorCount(12), 12);
});

test("Negative counts are rejected", () => {
    assert.equal(normalizeIndicatorCount(-1), null);
});

test("Decimal counts are rejected", () => {
    assert.equal(normalizeIndicatorCount(1.5), null);
});

test("String counts are rejected", () => {
    assert.equal(normalizeIndicatorCount("3"), null);
});

test("Missing counts are rejected", () => {
    assert.equal(normalizeIndicatorCount(null), null);
});

test("Infinite counts are rejected", () => {
    assert.equal(normalizeIndicatorCount(Infinity), null);
});

test("Unsafe integer counts are rejected", () => {
    assert.equal(
        normalizeIndicatorCount(
            Number.MAX_SAFE_INTEGER + 1
        ),
        null
    );
});

test("Valid dates are formatted in Spanish", () => {
    assert.equal(
        formatDashboardDate("2026-12-14"),
        "lunes, 14 de diciembre"
    );
});

test("Invalid dates use fallback", () => {
    assert.equal(
        formatDashboardDate("2026-02-30"),
        "Fecha no disponible"
    );
});

test("Morning shift hours are formatted", () => {
    const data = createDemoDashboardData();

    assert.equal(
        formatShiftHours(data.shifts[0]),
        "06:00 – 14:00"
    );
});

test("Afternoon shift hours are formatted", () => {
    const data = createDemoDashboardData();

    assert.equal(
        formatShiftHours(data.shifts[2]),
        "14:00 – 22:00"
    );
});

test("Overnight shift indicates following day", () => {
    const data = createDemoDashboardData();

    assert.equal(
        formatShiftHours(data.shifts[3]),
        "22:00 – 06:00 (+1 día)"
    );
});

test("Rest days have no working hours", () => {
    const data = createDemoDashboardData();

    assert.equal(
        formatShiftHours(data.shifts[4]),
        "Sin asignar"
    );
});

test("Missing shift uses fallback", () => {
    assert.equal(
        createNextShiftIndicator(null).value,
        "Sin asignar"
    );
});

test("Next shift has a neutral tone", () => {
    assert.equal(
        getDemoIndicators()[0].tone,
        "neutral"
    );
});

test("Demo next shift is correct", () => {
    assert.equal(
        getDemoIndicators()[0].value,
        "06:00 – 14:00"
    );
});

test("Demo notifications are correct", () => {
    assert.equal(
        getDemoIndicators()[1].value,
        "03"
    );
});

test("Demo pending documents are correct", () => {
    assert.equal(
        getDemoIndicators()[2].value,
        "02"
    );
});

test("Demo active incidents are correct", () => {
    assert.equal(
        getDemoIndicators()[3].value,
        "01"
    );
});

test("Indicator order matches contract", () => {
    assert.deepEqual(
        getDemoIndicators().map(item => item.id),
        INDICATOR_IDS
    );
});

test("Pending indicators use attention tone", () => {
    assert.ok(
        getDemoIndicators()
            .slice(1)
            .every(item => item.tone === "attention")
    );
});

test("Zero notifications use success tone", () => {
    const indicators = createDashboardIndicators({
        unreadNotifications: 0
    });

    assert.equal(indicators[1].value, "00");
    assert.equal(indicators[1].tone, "success");
});

test("Zero documents use success tone", () => {
    const indicators = createDashboardIndicators({
        pendingDocuments: 0
    });

    assert.equal(indicators[2].tone, "success");
});

test("Zero incidents use success tone", () => {
    const indicators = createDashboardIndicators({
        activeIncidents: 0
    });

    assert.equal(indicators[3].tone, "success");
});

test("Unknown counts are not displayed as zero", () => {
    const indicators = createDashboardIndicators({});

    assert.ok(
        indicators
            .slice(1)
            .every(item => item.value === "—")
    );
});

test("Null summary is supported", () => {
    assert.equal(
        createDashboardIndicators(null).length,
        4
    );
});

test("Large counts are not truncated", () => {
    const indicators = createDashboardIndicators({
        unreadNotifications: 125
    });

    assert.equal(indicators[1].value, "125");
});

test("Indicator generation does not mutate summary", () => {
    const summary = getDashboardSummary(
        createDemoDashboardData()
    );

    const before = JSON.stringify(summary);

    createDashboardIndicators(summary);

    assert.equal(JSON.stringify(summary), before);
});

test("Indicator results are independent", () => {
    const first = getDemoIndicators();
    const second = getDemoIndicators();

    first[0].value = "Modified";

    assert.equal(
        second[0].value,
        "06:00 – 14:00"
    );
});

test("Indicator component is exported", () => {
    assert.equal(
        typeof createDashboardIndicatorContent,
        "function"
    );
});

test("Indicator renderer is exported", () => {
    assert.equal(
        typeof renderDashboardIndicators,
        "function"
    );
});

test("Missing container is handled safely", () => {
    assert.equal(
        renderDashboardIndicators(null, {}),
        false
    );
});

test("Missing panel mounts are handled safely", () => {
    const container = {
        querySelector() {
            return null;
        }
    };

    assert.equal(
        renderDashboardIndicators(container, {}),
        false
    );
});
