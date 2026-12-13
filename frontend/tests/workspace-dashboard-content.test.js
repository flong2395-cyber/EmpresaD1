import test from 'node:test';
import assert from 'node:assert/strict';
import { createNotificationState, markNotificationRead, markAllNotificationsRead, sortDashboardItems, formatWorkspaceDate, priorityLabel, incidentStatusLabel, documentStatus, getDashboardShortcuts } from '../assets/js/modules/workspace/dashboard-content.js';
import { countUnreadNotifications } from '../assets/js/modules/workspace/dashboard.js';
import { initializeDashboardContent, createAnnouncements, createDocuments, createIncidents, createNotificationList } from '../assets/js/components/dashboard-content.js';

test('Notifications update one and all without mutating input, preserving unknown read states', () => {
    const input = [{ id:'a', read:false }, { id:'b', read:false }, { id:'c', read:true }, { id:'d' }];
    const state = createNotificationState(input); const next = markNotificationRead(state, 1);
    assert.equal(countUnreadNotifications(next), 1); assert.equal(state[1].read, false);
    assert.equal(markNotificationRead(next, 9), next);
    const all = markAllNotificationsRead(next); assert.equal(countUnreadNotifications(all), 0);
    assert.equal(all[3].read, undefined); assert.equal(input[0].read, false);
});
test('Sort is deterministic, missing and invalid dates follow dated items', () => {
    const input = [{id:'missing'}, {id:'b',publishedAt:'2026-12-10'}, {id:'a',publishedAt:'2026-12-12'}, {id:'equal',publishedAt:'2026-12-12'}, {id:'invalid',publishedAt:'2026-02-30'}];
    assert.deepEqual(sortDashboardItems(input, 'publishedAt').map(x => x.id), ['a','equal','b','missing','invalid']);
    assert.equal(formatWorkspaceDate('2026-02-30'), 'Fecha no disponible');
    assert.deepEqual(sortDashboardItems(null, 'publishedAt'), []);
});
test('Labels handle priorities, incident lifecycle, incomplete data and inherited properties', () => {
    assert.deepEqual(['open','assigned','in_progress','resolved','closed','constructor'].map(incidentStatusLabel), ['Abierta','Asignada','En progreso','Resuelta','Cerrada','Estado no disponible']);
    assert.deepEqual(['high','normal','low','constructor'].map(priorityLabel), ['Alta','Normal','Baja','No disponible']);
    assert.equal(documentStatus({acknowledged:false}), 'Recepción pendiente');
    assert.equal(documentStatus({acknowledged:true}), 'Recepción reconocida');
    assert.equal(documentStatus(), 'Reconocimiento no disponible');
    const shortcuts = getDashboardShortcuts(); assert.equal(shortcuts.length, 6);
    assert.equal(shortcuts.at(-1).available, false); assert.ok(shortcuts.slice(0,5).every(item => item.target));
});
class Node {
    constructor(tag='div') { this.tag=tag; this.dataset={}; this.children=[]; this.attributes={}; this.listeners={}; this.textContent=''; }
    append(...values) { this.children.push(...values); }
    replaceChildren(...values) { this.children=values; }
    setAttribute(k,v) { this.attributes[k]=v; }
    addEventListener(k,v) { (this.listeners[k] ??= new Set()).add(v); }
    removeEventListener(k,v) { this.listeners[k]?.delete(v); }
    contains() { return true; }
    focus() { this.focused = true; }
    dispatch(k,event) { for (const listener of this.listeners[k] ?? []) listener(event); }
}
function flatten(node) { return [node, ...node.children.flatMap(flatten)]; }
test('Dynamic content uses text nodes and handles empty and incomplete collections', () => {
    const prior=globalThis.document; globalThis.document={ createElement: tag => new Node(tag) };
    try {
        assert.match(createAnnouncements([]).textContent, /No hay comunicados/);
        assert.match(createDocuments(null).textContent, /No hay documentos/);
        assert.match(createIncidents([]).textContent, /No hay incidencias/);
        const unsafe='<img src=x onerror=alert(1)>';
        const nodes=flatten(createAnnouncements([{title:unsafe, content:unsafe}]));
        assert.equal(nodes.filter(n => n.textContent === unsafe).length, 2);
        assert.equal(nodes.some(n => n.tag === 'img'), false);
        assert.ok(flatten(createNotificationList([{read:false}])).some(n => n.textContent === 'Notificación sin título'));
    } finally { globalThis.document=prior; }
});
test('Notification controller synchronizes counter, remounts once and leaves calendar untouched', () => {
    const prior=globalThis.document; globalThis.document={ createElement: tag => new Node(tag) };
    try {
        const mounts=Object.fromEntries(['notifications-list','notifications','announcements','documents','incidents','shortcuts'].map(id => [id,new Node()]));
        const title=new Node('h2'); const calendar={ token:'preserved' };
        const dashboard={ querySelector(sel) { if(sel === '#dashboard-notifications-list-title') return title; const match=sel.match(/data-dashboard-panel="([^"]+)"/); return match ? mounts[match[1]] : null; }, calendar };
        const data={ notifications:[{id:'one',read:false},{id:'two',read:false}] };
        const first=initializeDashboardContent(dashboard,data,{}); const second=initializeDashboardContent(dashboard,data,{});
        assert.equal(mounts['notifications-list'].listeners.click.size,1);
        const button={dataset:{notificationIndex:'0'},closest(){return this;}};
        mounts['notifications-list'].dispatch('click',{target:button});
        assert.equal(countUnreadNotifications(second.getNotifications()),1);
        assert.equal(countUnreadNotifications(first.getNotifications()),2);
        assert.ok(flatten(mounts.notifications).some(n => n.textContent === '01'));
        assert.equal(dashboard.calendar,calendar); assert.equal(title.focused,true);
        const all={dataset:{notificationAction:'all'},closest(){return this;}};
        mounts['notifications-list'].dispatch('click',{target:all});
        assert.ok(flatten(mounts.notifications).some(n => n.textContent === '00'));
        second.destroy(); assert.equal(mounts['notifications-list'].listeners.click.size,0);
    } finally { globalThis.document=prior; }
});

test('Unavailable collections produce unknown indicator and explicit unavailable panels', () => {
    const prior=globalThis.document; globalThis.document={ createElement: tag => new Node(tag) };
    try {
        const mounts=Object.fromEntries(['notifications-list','notifications','announcements','documents','incidents','shortcuts'].map(id => [id,new Node()]));
        const dashboard={ querySelector(sel) { const match=sel.match(/data-dashboard-panel="([^"]+)"/); return match ? mounts[match[1]] : null; } };
        const controller=initializeDashboardContent(dashboard,{notifications:null,announcements:null,documents:null,incidents:null},{});
        assert.ok(flatten(mounts.notifications).some(n => n.textContent === '—'));
        assert.match(mounts['notifications-list'].children[0].textContent,/no disponibles/i);
        for (const id of ['announcements','documents','incidents']) assert.match(mounts[id].children[0].textContent,/no disponible/i);
        controller.destroy();
    } finally { globalThis.document=prior; }
});
