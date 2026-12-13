/**
 * EmpresaD1 - Employee Dashboard Model
 * F4-C05-F04-A
 */

import {
    createDemoDashboardData
} from "./dashboard-data.js";

export const SHIFT_TYPES = Object.freeze({
    MORNING: "morning",
    AFTERNOON: "afternoon",
    NIGHT: "night",
    REST: "rest",
    VACATION: "vacation"
});

export const SHIFT_LABELS = Object.freeze({
    morning: "Mañana",
    afternoon: "Tarde",
    night: "Noche",
    rest: "Descanso",
    vacation: "Vacaciones"
});

const WORKING_SHIFT_TYPES = Object.freeze([
    SHIFT_TYPES.MORNING,
    SHIFT_TYPES.AFTERNOON,
    SHIFT_TYPES.NIGHT
]);

const ACTIVE_INCIDENT_STATUSES = Object.freeze([
    "open",
    "assigned",
    "in_progress"
]);

function asArray(value) {
    return Array.isArray(value) ? value : [];
}

export function isValidCalendarDate(value) {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const date = new Date(
        `${value}T00:00:00Z`
    );

    return (
        Number.isFinite(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
}

export function isValidShiftTime(value) {
    return (
        typeof value === "string" &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
    );
}

export function isWorkingShift(shift) {
    return Boolean(
        shift &&
        WORKING_SHIFT_TYPES.includes(shift.type) &&
        isValidCalendarDate(shift.date) &&
        isValidShiftTime(shift.start) &&
        isValidShiftTime(shift.end) &&
        shift.start !== shift.end
    );
}

export function getShiftLabel(type) {
    return Object.hasOwn(SHIFT_LABELS, type)
        ? SHIFT_LABELS[type]
        : "Sin asignar";
}

export function getNextShift(
    shifts,
    referenceDate
) {
    if (!isValidCalendarDate(referenceDate)) {
        return null;
    }

    const candidates = asArray(shifts)
        .filter(shift =>
            isWorkingShift(shift) &&
            shift.date > referenceDate
        )
        .sort((first, second) =>
            `${first.date}T${first.start}`
                .localeCompare(
                    `${second.date}T${second.start}`
                )
        );

    return candidates.length
        ? { ...candidates[0] }
        : null;
}

export function countUnreadNotifications(
    notifications
) {
    return asArray(notifications)
        .filter(item => item?.read === false)
        .length;
}

export function countPendingDocuments(
    documents
) {
    return asArray(documents)
        .filter(item =>
            item?.acknowledged === false
        )
        .length;
}

export function countActiveIncidents(
    incidents
) {
    return asArray(incidents)
        .filter(item =>
            ACTIVE_INCIDENT_STATUSES.includes(
                item?.status
            )
        )
        .length;
}

export function getRecentAnnouncements(
    announcements,
    limit = 3
) {
    if (
        !Number.isInteger(limit) ||
        limit <= 0
    ) {
        return [];
    }

    return asArray(announcements)
        .filter(item =>
            item &&
            typeof item.publishedAt === "string" &&
            Number.isFinite(
                Date.parse(item.publishedAt)
            )
        )
        .sort((first, second) =>
            Date.parse(second.publishedAt) -
            Date.parse(first.publishedAt)
        )
        .slice(0, limit)
        .map(item => ({ ...item }));
}

export function getDashboardSummary(data = {}) {
    const source = data ?? {};

    return {
        nextShift: getNextShift(
            source.shifts,
            source.referenceDate
        ),

        unreadNotifications:
            countUnreadNotifications(
                source.notifications
            ),

        pendingDocuments:
            countPendingDocuments(
                source.documents
            ),

        activeIncidents:
            countActiveIncidents(
                source.incidents
            ),

        recentAnnouncements:
            getRecentAnnouncements(
                source.announcements
            )
    };
}

export function createDashboardViewModel(
    data = createDemoDashboardData()
) {
    const source = data ?? {};

    return {
        source: source.source ?? "unknown",

        isDemo: source.source === "demo",

        referenceDate:
            isValidCalendarDate(source.referenceDate)
                ? source.referenceDate
                : null,

        employee: {
            displayName:
                source.employee?.displayName ??
                "Empleado",

            department:
                source.employee?.department ??
                "Sin departamento",

            position:
                source.employee?.position ??
                "Sin cargo asignado",

            workCenter:
                source.employee?.workCenter ??
                "Sin centro asignado"
        },

        summary: getDashboardSummary(source)
    };
}
