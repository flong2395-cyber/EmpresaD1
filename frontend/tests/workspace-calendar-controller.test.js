import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeCalendarController } from '../assets/js/modules/workspace/calendar-controller.js';

class Element {
    constructor(tag = 'div') { this.tag = tag; this.dataset = {}; this.children = []; this.attributes = {}; this.classList = { add() {} }; this.listeners = {}; }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; }
    setAttribute(name, value) { this.attributes[name] = value; }
    addEventListener(name, fn) { (this.listeners[name] ??= new Set()).add(fn); }
    removeEventListener(name, fn) { this.listeners[name]?.delete(fn); }
    querySelector() { return { focus() {}, disabled: false }; }
    contains() { return true; }
    dispatch(name, event) { for (const fn of this.listeners[name] ?? []) fn(event); }
}

test('Controller remount removes old listeners and destroy detaches events', () => {
    const oldDocument = globalThis.document;
    globalThis.document = { createElement: tag => new Element(tag) };
    try {
        const target = new Element();
        const data = { referenceDate: '2026-12-13', shifts: [] };
        const first = initializeCalendarController(target, data);
        const second = initializeCalendarController(target, data);
        assert.equal(target.listeners.click.size, 1);
        assert.equal(target.listeners.keydown.size, 1);
        const button = { dataset: { calendarAction: 'next' }, closest() { return this; } };
        target.dispatch('click', { target: button });
        assert.equal(second.getState().selectedDate, '2027-01-13');
        assert.equal(first.getState().selectedDate, '2026-12-13');
        second.destroy();
        assert.equal(target.listeners.click.size, 0);
        assert.equal(target.listeners.keydown.size, 0);
    } finally { globalThis.document = oldDocument; }
});

test('Keyboard moves focus without changing selection and selection uses click', () => {
    const oldDocument = globalThis.document;
    globalThis.document = { createElement: tag => new Element(tag) };
    try {
        const target = new Element();
        const controller = initializeCalendarController(target, { referenceDate: '2026-12-13', shifts: [] });
        const key = value => {
            let prevented = false;
            target.dispatch('keydown', { key: value, target: { dataset: { calendarDate: controller.getState().focusDate } }, preventDefault() { prevented = true; } });
            assert.equal(prevented, true);
        };
        key('ArrowRight'); assert.equal(controller.getState().focusDate, '2026-12-14');
        key('ArrowDown'); assert.equal(controller.getState().focusDate, '2026-12-21');
        key('ArrowUp'); assert.equal(controller.getState().focusDate, '2026-12-14');
        key('End'); assert.equal(controller.getState().focusDate, '2026-12-20');
        key('Home'); assert.equal(controller.getState().focusDate, '2026-12-14');
        key('PageDown'); assert.equal(controller.getState().focusDate, '2027-01-14');
        assert.equal(controller.getState().selectedDate, '2026-12-13');
        key('PageUp'); assert.equal(controller.getState().focusDate, '2026-12-14');
        const dateButton = { dataset: { calendarDate: '2026-12-14' }, closest() { return this; } };
        target.dispatch('click', { target: dateButton });
        assert.equal(controller.getState().selectedDate, '2026-12-14');
        const refButton = { dataset: { calendarAction: 'reference' }, closest() { return this; } };
        target.dispatch('click', { target: refButton });
        assert.equal(controller.getState().selectedDate, '2026-12-13');
        controller.destroy();
    } finally { globalThis.document = oldDocument; }
});

test('Controller rejects missing or out-of-range reference dates', () => {
    assert.equal(initializeCalendarController(null, {}), null);
    assert.equal(initializeCalendarController(new Element(), { referenceDate: '2101-01-01' }), null);
});
