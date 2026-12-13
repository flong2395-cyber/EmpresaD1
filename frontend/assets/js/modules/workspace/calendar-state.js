import { createCalendarDate, getDaysInMonth, moveCalendarMonth, isValidCalendarMonth } from './calendar.js';
import { isValidCalendarDate, isValidShiftTime, isWorkingShift, getShiftLabel } from './dashboard.js';

export function createCalendarState(referenceDate) {
    if (!isValidCalendarDate(referenceDate)) return null;
    const [year, month] = referenceDate.split('-').map(Number);
    if (!isValidCalendarMonth(year, month)) return null;
    return { referenceDate, selectedDate: referenceDate, focusDate: referenceDate };
}

export function selectCalendarDate(state, date) {
    if (!state || !isValidCalendarDate(date)) return state;
    const [year, month] = date.split('-').map(Number);
    if (!isValidCalendarMonth(year, month)) return state;
    return { ...state, selectedDate: date, focusDate: date };
}

export function moveCalendarSelection(state, direction, select = true) {
    if (!state) return state;
    const [year, month, day] = state.focusDate.split('-').map(Number);
    const next = moveCalendarMonth(year, month, direction);
    if (!next) return state;
    const date = createCalendarDate(next.year, next.month, Math.min(day, getDaysInMonth(next.year, next.month)));
    return { ...state, focusDate: date, selectedDate: select ? date : state.selectedDate };
}

export function moveCalendarFocus(state, days) {
    if (!state || !Number.isInteger(days)) return state;
    const date = new Date(`${state.focusDate}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + days);
    const value = date.toISOString().slice(0, 10);
    const [year, month] = value.split('-').map(Number);
    return isValidCalendarMonth(year, month) ? { ...state, focusDate: value } : state;
}

export function getCalendarDetails(shifts, date) {
    if (!isValidCalendarDate(date)) return [];
    return (Array.isArray(shifts) ? shifts : []).filter(item => item && item.date === date).map(item => {
        const working = isWorkingShift(item);
        const minutes = value => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
        const duration = working ? (minutes(item.end) - minutes(item.start) + 1440) % 1440 : null;
        return {
            label: getShiftLabel(item.type),
            start: isValidShiftTime(item.start) ? item.start : null,
            end: isValidShiftTime(item.end) ? item.end : null,
            duration,
            overnight: working && item.end < item.start,
            incomplete: !working && !(['rest', 'vacation'].includes(item.type) && item.start === null && item.end === null)
        };
    });
}
