import { normalizeDashboardSnapshot, classifyDashboardSnapshot } from './dashboard-provider.js';

// Latest request wins. Destroy invalidates all pending completions.
export function createDashboardLoadController({ provider, onChange }) {
    if (!provider || typeof provider.load !== 'function' || typeof onChange !== 'function') throw new TypeError('Proveedor o receptor inválido');
    let generation = 0, destroyed = false;
    let state = { status: 'initializing', data: null };
    function publish(next) { state = next; onChange(structuredClone(next)); }
    async function load() {
        if (destroyed) return false;
        const current = ++generation;
        publish({ status: 'loading', data: state.data });
        try {
            const raw = await provider.load();
            if (destroyed || current !== generation) return false;
            const data = normalizeDashboardSnapshot(raw);
            publish({ status: classifyDashboardSnapshot(data), data });
            return true;
        } catch (error) {
            if (destroyed || current !== generation) return false;
            const status = error?.kind === 'offline' && error?.confirmed === true ? 'offline' : error?.kind === 'demo-offline' ? 'simulated-offline' : 'error';
            publish({ status, data: state.data });
            return false;
        }
    }
    return { load, getState: () => structuredClone(state), destroy() { destroyed = true; generation++; } };
}
