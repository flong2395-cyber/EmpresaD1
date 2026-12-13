/**
 * EmpresaD1 - Dashboard Indicator Model
 * F4-C05-F04-C
 */

import {
    isValidCalendarDate,
    isWorkingShift,
    getShiftLabel
} from "./dashboard.js";

export const INDICATOR_IDS = Object.freeze([
    "next-shift",
    "notifications",
    "pending-documents",
    "active-incidents"
]);

export function normalizeIndicatorCount(value) {
    return Number.isSafeInteger(value) && value >= 0
        ? value
        : null;
}

export function formatDashboardDate(value) {
    if (!isValidCalendarDate(value)) {
        return "Fecha no disponible";
    }

    return new Intl.DateTimeFormat("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "UTC"
    }).format(new Date(`${value}T00:00:00Z`));
}

export function formatShiftHours(shift) {
    if (!isWorkingShift(shift)) {
        return "Sin asignar";
    }

    const overnight = shift.end < shift.start;

    return `${shift.start} – ${shift.end}${
        overnight ? " (+1 día)" : ""
    }`;
}

export function createNextShiftIndicator(shift) {
    if (!isWorkingShift(shift)) {
        return {
            id: "next-shift",
            value: "Sin asignar",
            detail: "No hay próximos turnos disponibles.",
            status: "Sin planificación",
            tone: "neutral"
        };
    }

    return {
        id: "next-shift",
        value: formatShiftHours(shift),
        detail: formatDashboardDate(shift.date),
        status: `Turno de ${getShiftLabel(shift.type).toLowerCase()}`,
        tone: "neutral"
    };
}

function createCountIndicator({
    id,
    count,
    detail,
    pendingStatus,
    emptyStatus
}) {
    const value = normalizeIndicatorCount(count);

    if (value === null) {
        return {
            id,
            value: "—",
            detail,
            status: "Información no disponible",
            tone: "neutral"
        };
    }

    return {
        id,
        value: String(value).padStart(2, "0"),
        detail,
        status: value > 0
            ? pendingStatus
            : emptyStatus,
        tone: value > 0
            ? "attention"
            : "success"
    };
}

export function createDashboardIndicators(summary = {}) {
    const source = summary ?? {};

    return [
        createNextShiftIndicator(source.nextShift),

        createCountIndicator({
            id: "notifications",
            count: source.unreadNotifications,
            detail: "Notificaciones sin leer",
            pendingStatus: "Pendientes",
            emptyStatus: "Estás al día"
        }),

        createCountIndicator({
            id: "pending-documents",
            count: source.pendingDocuments,
            detail: "Pendientes de confirmación",
            pendingStatus: "Requieren atención",
            emptyStatus: "Sin documentos pendientes"
        }),

        createCountIndicator({
            id: "active-incidents",
            count: source.activeIncidents,
            detail: "Solicitudes en seguimiento",
            pendingStatus: "En seguimiento",
            emptyStatus: "Sin incidencias activas"
        })
    ];
}
