import test from 'node:test';
import assert from 'node:assert/strict';
import { createCalendarState, selectCalendarDate, moveCalendarSelection, moveCalendarFocus, getCalendarDetails } from '../assets/js/modules/workspace/calendar-state.js';

test('Navigation crosses years and clamps February including leap years', () => {
    let state = createCalendarState('2023-12-31');
    state = moveCalendarSelection(state, 1);
    assert.equal(state.selectedDate, '2024-01-31');
    state = moveCalendarSelection(state, 1);
    assert.equal(state.selectedDate, '2024-02-29');
    assert.equal(moveCalendarSelection(createCalendarState('2023-01-31'), 1).selectedDate, '2023-02-28');
    assert.equal(moveCalendarSelection(createCalendarState('2024-01-01'), -1).selectedDate, '2023-12-01');
});
test('Limits, invalid dates, reference and immutable state', () => {
    assert.equal(createCalendarState('2023-02-29'), null);
    assert.equal(createCalendarState('1899-12-31'), null);
    const state = createCalendarState('1900-01-01');
    assert.equal(moveCalendarSelection(state, -1), state);
    assert.equal(moveCalendarFocus(state, -1), state);
    assert.equal(moveCalendarSelection(createCalendarState('2100-12-31'), 1).selectedDate, '2100-12-31');
    assert.equal(selectCalendarDate(state, '2024-02-30'), state);
    const changed = selectCalendarDate(state, '1900-01-15');
    assert.equal(state.selectedDate, '1900-01-01');
    assert.equal(selectCalendarDate(changed, changed.referenceDate).selectedDate, state.referenceDate);
    assert.equal(moveCalendarFocus(changed, 7).focusDate, '1900-01-22');
});
test('Details retain multiple, incomplete and overlapping assignments without adding durations', () => {
    const date = '2026-12-17';
    const shifts = [{date,type:'night',start:'22:00',end:'06:00'}, {date,type:'morning',start:'05:00',end:'09:30'}, {date,type:'rest',start:null,end:null}, {date,type:'vacation',start:null,end:null}, {date,type:'morning',start:'08:00',end:null}];
    const result = getCalendarDetails(shifts, date);
    assert.equal(result.length, 5);
    assert.equal(result[0].duration, 480);
    assert.equal(result[0].overnight, true);
    assert.equal(result[1].duration, 270);
    assert.equal(result[2].label, 'Descanso');
    assert.equal(result[3].label, 'Vacaciones');
    assert.equal(result[4].duration, null);
    assert.equal(result[4].incomplete, true);
    assert.deepEqual(getCalendarDetails(shifts, '2026-12-18'), []);
    assert.deepEqual(getCalendarDetails(null, 'bad'), []);
});
