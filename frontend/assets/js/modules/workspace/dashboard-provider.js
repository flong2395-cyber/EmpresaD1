import { createDemoDashboardData } from './dashboard-data.js';
import { isValidCalendarDate } from './dashboard.js';
import { isValidCalendarShift } from './calendar.js';

export const DASHBOARD_COLLECTIONS = Object.freeze(['shifts', 'notifications', 'documents', 'incidents', 'announcements']);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// Snapshot contract: absent or malformed collections are null; [] is known empty.
export function normalizeDashboardSnapshot(raw) {
    if (!object(raw) || typeof raw.source !== 'string' || !raw.source.trim() || raw.timeZone !== 'Atlantic/Canary') throw new TypeError('Instantánea de Dashboard inválida');
    const result = {
        schemaVersion: raw.schemaVersion === 1 ? 1 : null,
        source: raw.source.trim(), timeZone: raw.timeZone,
        referenceDate: isValidCalendarDate(raw.referenceDate) && Number(raw.referenceDate.slice(0, 4)) >= 1900 && Number(raw.referenceDate.slice(0, 4)) <= 2100 ? raw.referenceDate : null,
        employee: object(raw.employee) ? structuredClone(raw.employee) : null
    };
    for (const name of DASHBOARD_COLLECTIONS) {
        const value = raw[name];
        result[name] = Array.isArray(value) && value.every(object) && (name !== 'shifts' || value.every(isValidCalendarShift)) ? structuredClone(value) : null;
    }
    return result;
}
export function classifyDashboardSnapshot(snapshot) {
    const unavailable = DASHBOARD_COLLECTIONS.some(name => snapshot[name] === null) || !snapshot.employee || !snapshot.referenceDate || snapshot.schemaVersion !== 1 || snapshot.notifications?.some(item => typeof item.read !== 'boolean') || snapshot.documents?.some(item => typeof item.acknowledged !== 'boolean') || snapshot.incidents?.some(item => !['open','assigned','in_progress','resolved','closed'].includes(item.status));
    if (unavailable) return 'partial';
    return DASHBOARD_COLLECTIONS.every(name => snapshot[name].length === 0) ? 'empty' : 'available';
}
export function createDemoDashboardProvider({ scenario = 'available' } = {}) {
    return Object.freeze({
        async load() {
            if (scenario === 'error') throw Object.assign(new Error('Error de demostración'), { kind: 'demo-error' });
            if (scenario === 'offline') throw Object.assign(new Error('Desconexión simulada'), { kind: 'demo-offline' });
            const data = createDemoDashboardData();
            if (scenario === 'partial') { data.notifications = null; data.documents = null; }
            if (scenario === 'empty') DASHBOARD_COLLECTIONS.forEach(name => { data[name] = []; });
            if (!['available', 'partial', 'empty'].includes(scenario)) throw new TypeError('Escenario desconocido');
            return data;
        }
    });
}
