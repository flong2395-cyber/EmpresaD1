import { isValidCalendarDate } from './dashboard.js';
import { isWorkspaceRouteAvailable, WORKSPACE_ROUTES } from '../../core/workspace-routes.js';

const items = value => Array.isArray(value) ? value.filter(item => item && typeof item === 'object') : [];
const dateValue = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value) && isValidCalendarDate(value.slice(0, 10)) && Number.isFinite(Date.parse(value)) ? Date.parse(value) : null;
export const textOr = (value, fallback = 'No disponible') => typeof value === 'string' && value.trim() ? value.trim() : fallback;
export function formatWorkspaceDate(value) {
    const timestamp = dateValue(value);
    if (timestamp === null) return 'Fecha no disponible';
    const options = { day: 'numeric', month: 'long', year: 'numeric', timeZone: value.length === 10 ? 'UTC' : 'Atlantic/Canary' };
    return new Intl.DateTimeFormat('es-ES', options).format(new Date(timestamp));
}
export function sortDashboardItems(collection, field) {
    return items(collection).map((item, index) => ({ ...item, sourceIndex: index })).sort((a, b) => {
        const first = dateValue(a[field] ?? (field === 'updatedAt' ? a.publishedAt : null)); const second = dateValue(b[field] ?? (field === 'updatedAt' ? b.publishedAt : null));
        if (first === null && second === null) return a.sourceIndex - b.sourceIndex;
        if (first === null) return 1;
        if (second === null) return -1;
        return second - first || a.sourceIndex - b.sourceIndex;
    });
}
export function createNotificationState(notifications) { return items(notifications).map(item => ({ ...item })); }
export function markNotificationRead(state, index) {
    if (!Array.isArray(state) || !Number.isInteger(index) || index < 0 || index >= state.length || state[index]?.read !== false) return state;
    return state.map((item, i) => i === index ? { ...item, read: true } : { ...item });
}
export function markAllNotificationsRead(state) {
    return (Array.isArray(state) ? state : []).map(item => ({ ...item, ...(item.read === false ? { read: true } : {}) }));
}
export function priorityLabel(value) {
    const labels = { high: 'Alta', normal: 'Normal', low: 'Baja' };
    return Object.hasOwn(labels, value) ? labels[value] : 'No disponible';
}
export function incidentStatusLabel(value) {
    const labels = { open: 'Abierta', assigned: 'Asignada', in_progress: 'En progreso', resolved: 'Resuelta', closed: 'Cerrada' };
    return Object.hasOwn(labels, value) ? labels[value] : 'Estado no disponible';
}
export function documentStatus(item = {}) {
    return item.acknowledged === false ? 'Recepción pendiente' : item.acknowledged === true ? 'Recepción reconocida' : 'Reconocimiento no disponible';
}
export function getDashboardShortcuts() {
    return [
        { label: 'Calendario laboral', target: 'dashboard-calendar-title' },
        { label: 'Notificaciones', target: 'dashboard-notifications-list-title' },
        { label: 'Comunicados', target: 'dashboard-announcements-title' },
        { label: 'Documentación', target: 'dashboard-documents-title' },
        { label: 'Incidencias', target: 'dashboard-incidents-title' },
        { label: 'Mi perfil', route: WORKSPACE_ROUTES.PROFILE, available: isWorkspaceRouteAvailable(WORKSPACE_ROUTES.PROFILE) }
    ].map(item => ({ ...item }));
}
