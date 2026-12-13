import { createCalendarState, selectCalendarDate, moveCalendarSelection, moveCalendarFocus } from './calendar-state.js';
import { createCalendarMonth } from './calendar.js';
import { createCalendarComponent } from '../../components/calendar.js';

const controllers = new WeakMap();
export function getCalendarController(target) { return controllers.get(target) ?? null; }
export function initializeCalendarController(target, data, previousState = null) {
    if (!target) return null;
    controllers.get(target)?.destroy();
    let state = createCalendarState(data?.referenceDate);
    if (!state) return null;
    if (previousState?.selectedDate && previousState?.focusDate) state = { ...previousState, referenceDate: state.referenceDate };
    const shifts = Array.isArray(data?.shifts) ? data.shifts.map(item => item && { ...item }) : [];
    function render(focus = false, focusControl = null) {
        const [year, month] = state.focusDate.split('-').map(Number);
        const model = createCalendarMonth({ year, month, shifts, referenceDate: state.referenceDate });
        model.cells.forEach(cell => {
            if (!cell.date) return;
            const assignments = shifts.filter(item => item && item.date === cell.date);
            if (assignments.length > 1) { cell.hasMultipleAssignments = true; cell.assignments = assignments; }
            if (assignments.length && !cell.isAssigned) cell.hasIncompleteAssignments = true;
        });
        target.replaceChildren(createCalendarComponent(model, state, shifts));
        const control = focusControl && target.querySelector(`[data-calendar-action="${focusControl}"]`);
        if (control && !control.disabled) control.focus();
        else if (focus || focusControl) target.querySelector(`[data-calendar-date="${state.focusDate}"]`)?.focus();
    }
    function onClick(event) {
        const button = event.target.closest('button');
        if (!button || !target.contains(button)) return;
        const action = button.dataset.calendarAction;
        if (button.dataset.calendarDate) state = selectCalendarDate(state, button.dataset.calendarDate);
        else if (action === 'previous' || action === 'next') state = moveCalendarSelection({ ...state, focusDate: state.selectedDate }, action === 'previous' ? -1 : 1);
        else if (action === 'reference') state = selectCalendarDate(state, state.referenceDate);
        else return;
        render(!action, action);
    }
    function onKeydown(event) {
        if (!event.target.dataset.calendarDate) return;
        let next = state;
        const day = new Date(`${state.focusDate}T00:00:00Z`).getUTCDay();
        const offset = (day + 6) % 7;
        if (event.key === 'ArrowLeft') next = moveCalendarFocus(state, -1);
        else if (event.key === 'ArrowRight') next = moveCalendarFocus(state, 1);
        else if (event.key === 'ArrowUp') next = moveCalendarFocus(state, -7);
        else if (event.key === 'ArrowDown') next = moveCalendarFocus(state, 7);
        else if (event.key === 'Home') next = moveCalendarFocus(state, -offset);
        else if (event.key === 'End') next = moveCalendarFocus(state, 6 - offset);
        else if (event.key === 'PageUp') next = moveCalendarSelection(state, -1, false);
        else if (event.key === 'PageDown') next = moveCalendarSelection(state, 1, false);
        else return;
        event.preventDefault();
        state = next;
        render(true);
    }
    target.addEventListener('click', onClick);
    target.addEventListener('keydown', onKeydown);
    const controller = { destroy() { target.removeEventListener('click', onClick); target.removeEventListener('keydown', onKeydown); if (controllers.get(target) === controller) controllers.delete(target); }, getState: () => ({ ...state }) };
    controllers.set(target, controller);
    render();
    return controller;
}
