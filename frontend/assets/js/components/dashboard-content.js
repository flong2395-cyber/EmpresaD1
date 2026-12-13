import { createNotificationState, markNotificationRead, markAllNotificationsRead, sortDashboardItems, formatWorkspaceDate, textOr, priorityLabel, incidentStatusLabel, documentStatus, getDashboardShortcuts } from '../modules/workspace/dashboard-content.js';
import { countUnreadNotifications } from '../modules/workspace/dashboard.js';
import { createDashboardIndicators } from '../modules/workspace/dashboard-indicators.js';
import { createDashboardIndicatorContent } from './dashboard-indicators.js';

const controllers = new WeakMap();
function el(tag, text = '', className = '') { const node = document.createElement(tag); if (text) node.textContent = text; if (className) node.className = className; return node; }
function field(parent, label, value) { parent.append(el('p', `${label}: ${value}`)); }
function heading(item, fallback) { return el('h3', textOr(item.title, fallback)); }
function listFor(collection, fieldName, emptyMessage, render) {
    const sorted = sortDashboardItems(collection, fieldName);
    if (!sorted.length) return el('p', emptyMessage);
    const list = el('ul', '', 'ed-dashboard-items');
    sorted.forEach(item => { const li = el('li', '', 'ed-dashboard-item'); render(li, item); list.append(li); });
    return list;
}
export function createNotificationList(notifications) {
    if (!Array.isArray(notifications)) return el('p', 'Notificaciones no disponibles.');
    const fragment = el('div');
    const all = el('button', 'Marcar todas como leídas', 'ed-dashboard-action');
    all.type = 'button'; all.dataset.notificationAction = 'all';
    all.disabled = countUnreadNotifications(notifications) === 0;
    fragment.append(all);
    fragment.append(listFor(notifications, 'publishedAt', 'No hay notificaciones.', (li, item) => {
        li.append(heading(item, 'Notificación sin título'));
        if (item.description) li.append(el('p', textOr(item.description)));
        field(li, 'Fecha', formatWorkspaceDate(item.publishedAt));
        field(li, 'Categoría', textOr(item.category));
        field(li, 'Prioridad', priorityLabel(item.priority));
        field(li, 'Lectura', item.read === false ? 'No leída' : item.read === true ? 'Leída' : 'Estado no disponible');
        if (item.read === false) { const button = el('button', 'Marcar como leída', 'ed-dashboard-action'); button.type = 'button'; button.dataset.notificationIndex = String(item.sourceIndex); button.setAttribute('aria-label', `Marcar como leída: ${textOr(item.title, 'notificación sin título')}`); li.append(button); }
    }));
    return fragment;
}
export function createAnnouncements(collection) {
    return listFor(collection, 'publishedAt', 'No hay comunicados.', (li, item) => {
        li.append(heading(item, 'Comunicado sin título'));
        field(li, 'Departamento', textOr(item.department)); field(li, 'Publicado', formatWorkspaceDate(item.publishedAt));
        if (item.summary) li.append(el('p', textOr(item.summary)));
        if (typeof item.content === 'string' && item.content.trim()) { const details = el('details'); details.append(el('summary', 'Consultar contenido'), el('p', item.content)); li.append(details); }
        else li.append(el('p', 'Contenido no disponible.'));
    });
}
export function createDocuments(collection) {
    return listFor(collection, 'updatedAt', 'No hay documentos.', (li, item) => {
        li.append(heading(item, 'Documento sin título'));
        field(li, 'Categoría', textOr(item.category));
        field(li, 'Lectura', item.read === true ? 'Leído' : item.read === false ? 'No leído' : 'No disponible');
        field(li, 'Reconocimiento', documentStatus(item));
        field(li, 'Aprobación', 'No disponible');
        field(li, 'Fecha', formatWorkspaceDate(item.updatedAt ?? item.publishedAt));
    });
}
export function createIncidents(collection) {
    return listFor(collection, 'createdAt', 'No hay incidencias.', (li, item) => {
        li.append(heading(item, 'Incidencia sin título'));
        field(li, 'Identificador', textOr(item.id)); field(li, 'Estado', incidentStatusLabel(item.status));
        field(li, 'Fecha', formatWorkspaceDate(item.createdAt)); field(li, 'Prioridad', priorityLabel(item.priority));
        field(li, 'Seguimiento', textOr(item.followUp));
    });
}
export function createShortcuts() {
    const list = el('ul', '', 'ed-dashboard-shortcuts');
    getDashboardShortcuts().forEach(item => {
        const li = el('li');
        if (item.target) { const link = el('a', item.label); link.href = `#${item.target}`; link.dataset.shortcutTarget = item.target; li.append(link); }
        else if (item.available) { const link = el('a', item.label); link.href = item.route; li.append(link); }
        else li.append(el('span', `${item.label} — No disponible`));
        list.append(li);
    });
    return list;
}
export function initializeDashboardContent(dashboard, data = {}, summary = {}) {
    if (!dashboard) return null;
    controllers.get(dashboard)?.destroy();
    const panel = id => dashboard.querySelector(`[data-dashboard-panel="${id}"]`);
    const notifications = panel('notifications-list'); const indicator = panel('notifications');
    const announcements = panel('announcements'); const documents = panel('documents'); const incidents = panel('incidents'); const shortcuts = panel('shortcuts');
    if ([notifications, indicator, announcements, documents, incidents, shortcuts].some(item => !item)) return null;
    indicator.setAttribute('aria-live', 'polite');
    let state = Array.isArray(data?.notifications) ? createNotificationState(data.notifications) : null;
    function renderNotifications() {
        notifications.replaceChildren(createNotificationList(state));
        const model = createDashboardIndicators({ ...summary, unreadNotifications: state && state.every(item => typeof item.read === 'boolean') ? countUnreadNotifications(state) : null }).find(item => item.id === 'notifications');
        indicator.replaceChildren(createDashboardIndicatorContent(model));
    }
    announcements.replaceChildren(data?.announcements === null ? el('p', 'Comunicados no disponibles.') : createAnnouncements(data?.announcements));
    documents.replaceChildren(data?.documents === null ? el('p', 'Documentación no disponible.') : createDocuments(data?.documents));
    incidents.replaceChildren(data?.incidents === null ? el('p', 'Incidencias no disponibles.') : createIncidents(data?.incidents));
    shortcuts.replaceChildren(createShortcuts());
    function onClick(event) {
        const button = event.target.closest('button');
        if (!button || !notifications.contains(button)) return;
        if (button.dataset.notificationAction === 'all') state = markAllNotificationsRead(state);
        else if (Object.hasOwn(button.dataset, 'notificationIndex')) state = markNotificationRead(state, Number(button.dataset.notificationIndex));
        else return;
        renderNotifications();
        const title = dashboard.querySelector('#dashboard-notifications-list-title');
        title?.focus();
    }
    function onShortcut(event) {
        const link = event.target.closest('[data-shortcut-target]');
        if (!link || !shortcuts.contains(link)) return;
        const target = dashboard.querySelector(`#${link.dataset.shortcutTarget}`);
        if (!target) return;
        event.preventDefault(); target.focus(); target.scrollIntoView({ block: 'start' });
        history.replaceState(null, '', `#${link.dataset.shortcutTarget}`);
    }
    notifications.addEventListener('click', onClick); shortcuts.addEventListener('click', onShortcut);
    const controller = { getNotifications: () => state?.map(item => ({ ...item })) ?? null, destroy() { notifications.removeEventListener('click', onClick); shortcuts.removeEventListener('click', onShortcut); if (controllers.get(dashboard) === controller) controllers.delete(dashboard); } };
    controllers.set(dashboard, controller); renderNotifications(); return controller;
}
