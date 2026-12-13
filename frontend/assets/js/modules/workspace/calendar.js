/**
 * EmpresaD1 - Employee Calendar Model
 * F4-C05-F04-D01
 */

import {
    SHIFT_TYPES,
    isValidCalendarDate,
    isWorkingShift,
    getShiftLabel
} from "./dashboard.js";

export const CALENDAR_CONFIG = Object.freeze({
    locale: "es-ES",
    timeZone: "Atlantic/Canary",
    firstDayOfWeek: 1,
    minYear: 1900,
    maxYear: 2100
});

export const CALENDAR_SHIFT_TYPES = Object.freeze({
    ...SHIFT_TYPES,
    UNASSIGNED: "unassigned"
});

export const CALENDAR_WEEKDAYS = Object.freeze([
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo"
]);

export function isValidCalendarMonth(year, month) {
    return (
        Number.isInteger(year) &&
        Number.isInteger(month) &&
        year >= CALENDAR_CONFIG.minYear &&
        year <= CALENDAR_CONFIG.maxYear &&
        month >= 1 &&
        month <= 12
    );
}

export function createCalendarDate(year, month, day) {
    if (
        !isValidCalendarMonth(year, month) ||
        !Number.isInteger(day) ||
        day < 1 ||
        day > 31
    ) {
        return null;
    }

    const value = [
        String(year).padStart(4, "0"),
        String(month).padStart(2, "0"),
        String(day).padStart(2, "0")
    ].join("-");

    return isValidCalendarDate(value)
        ? value
        : null;
}

export function getDaysInMonth(year, month) {
    if (!isValidCalendarMonth(year, month)) {
        return null;
    }

    return new Date(
        Date.UTC(year, month, 0)
    ).getUTCDate();
}

export function getMonthStartOffset(year, month) {
    if (!isValidCalendarMonth(year, month)) {
        return null;
    }

    const weekday = new Date(
        Date.UTC(year, month - 1, 1)
    ).getUTCDay();

    return (weekday + 6) % 7;
}

export function formatCalendarMonth(year, month) {
    if (!isValidCalendarMonth(year, month)) {
        return "Mes no disponible";
    }

    return new Intl.DateTimeFormat(
        CALENDAR_CONFIG.locale,
        {
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }
    ).format(
        new Date(Date.UTC(year, month - 1, 1))
    );
}

export function moveCalendarMonth(
    year,
    month,
    direction
) {
    if (
        !isValidCalendarMonth(year, month) ||
        ![-1, 1].includes(direction)
    ) {
        return null;
    }

    const target = new Date(
        Date.UTC(year, month - 1 + direction, 1)
    );

    const nextYear = target.getUTCFullYear();
    const nextMonth = target.getUTCMonth() + 1;

    if (!isValidCalendarMonth(nextYear, nextMonth)) {
        return null;
    }

    return {
        year: nextYear,
        month: nextMonth
    };
}

export function isValidCalendarShift(shift) {
    if (
        !shift ||
        !isValidCalendarDate(shift.date)
    ) {
        return false;
    }

    if (
        shift.type === SHIFT_TYPES.REST ||
        shift.type === SHIFT_TYPES.VACATION
    ) {
        return (
            shift.start === null &&
            shift.end === null
        );
    }

    return isWorkingShift(shift);
}

export function getCalendarShiftsForDate(
    shifts,
    date
) {
    if (
        !Array.isArray(shifts) ||
        !isValidCalendarDate(date)
    ) {
        return [];
    }

    return shifts
        .filter(shift =>
            isValidCalendarShift(shift) &&
            shift.date === date
        )
        .map(shift => ({ ...shift }))
        .sort((first, second) =>
            (first.start ?? "").localeCompare(
                second.start ?? ""
            )
        );
}

export function createCalendarDay(
    date,
    shifts = [],
    referenceDate = null
) {
    if (!isValidCalendarDate(date)) {
        return null;
    }

    const assignments = getCalendarShiftsForDate(
        shifts,
        date
    );

    const primary = assignments[0] ?? null;

    return {
        date,
        day: Number(date.slice(-2)),
        isReferenceDate: date === referenceDate,
        isAssigned: assignments.length > 0,
        hasMultipleAssignments: assignments.length > 1,

        type: primary?.type ??
            CALENDAR_SHIFT_TYPES.UNASSIGNED,

        label: primary
            ? getShiftLabel(primary.type)
            : "Sin asignar",

        isOvernight: Boolean(
            primary &&
            isWorkingShift(primary) &&
            primary.end < primary.start
        ),

        assignments
    };
}

export function createCalendarMonth({
    year,
    month,
    shifts = [],
    referenceDate = null
} = {}) {
    if (!isValidCalendarMonth(year, month)) {
        return null;
    }

    const dayCount = getDaysInMonth(year, month);
    const offset = getMonthStartOffset(year, month);

    const cellCount = Math.ceil(
        (offset + dayCount) / 7
    ) * 7;

    const cells = Array.from(
        { length: cellCount },
        (_, index) => {
            const day = index - offset + 1;

            if (day < 1 || day > dayCount) {
                return {
                    isCurrentMonth: false,
                    date: null
                };
            }

            return {
                isCurrentMonth: true,
                ...createCalendarDay(
                    createCalendarDate(
                        year,
                        month,
                        day
                    ),
                    shifts,
                    referenceDate
                )
            };
        }
    );

    return {
        year,
        month,
        title: formatCalendarMonth(year, month),
        dayCount,
        offset,
        weekCount: cellCount / 7,
        weekdays: [...CALENDAR_WEEKDAYS],
        cells
    };
}
