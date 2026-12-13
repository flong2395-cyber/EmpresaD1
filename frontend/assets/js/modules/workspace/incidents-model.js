export const INCIDENT_STATUS = Object.freeze({ open:'Abierta', assigned:'Asignada', in_progress:'En progreso', resolved:'Resuelta', closed:'Cerrada', cancelled:'Cancelada' });
export const INCIDENT_PRIORITY = Object.freeze({ low:'Baja', medium:'Media', high:'Alta', critical:'Crítica' });
export const INCIDENT_SHIFT = Object.freeze({ morning:'Mañana', afternoon:'Tarde', night:'Noche' });
export const INCIDENT_TRANSITIONS = Object.freeze({ open:Object.freeze(['assigned','cancelled']), assigned:Object.freeze(['in_progress','cancelled']), in_progress:Object.freeze(['resolved','cancelled']), resolved:Object.freeze(['in_progress','closed']), closed:Object.freeze([]), cancelled:Object.freeze([]) });
export const isIncidentTransitionAllowed = (from, to) => Object.hasOwn(INCIDENT_TRANSITIONS, from) && INCIDENT_TRANSITIONS[from].includes(to);
export const incidentLabel = (catalog, value) => Object.hasOwn(catalog, value) ? catalog[value] : 'No disponible';
export const searchText = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim();
const validRecord = item => item && typeof item === 'object' && !Array.isArray(item);
export function normalizeIncidentsSnapshot(raw) {
    if (!raw || typeof raw !== 'object' || raw.schemaVersion !== 1 || typeof raw.source !== 'string' || !raw.source.trim() || raw.timeZone !== 'Atlantic/Canary') throw new TypeError('Instantánea de incidencias inválida');
    const records = Array.isArray(raw.incidents) && raw.incidents.every(validRecord) ? structuredClone(raw.incidents) : null;
    const complete = item => typeof item.id === 'string' && !!item.id.trim() && typeof item.code === 'string' && !!item.code.trim() && typeof item.title === 'string' && !!item.title.trim() && typeof item.department === 'string' && !!item.department.trim() && typeof item.category === 'string' && !!item.category.trim() && Object.hasOwn(INCIDENT_STATUS,item.status) && Object.hasOwn(INCIDENT_PRIORITY,item.priority) && Object.hasOwn(INCIDENT_SHIFT,item.shift) && Array.isArray(item.assignees) && /^\d{4}-\d{2}-\d{2}$/.test(item.date ?? '') && Number.isFinite(Date.parse(item.date)) && new Date(item.date).toISOString().slice(0,10) === item.date;
    const partial = records === null || records.some(item => !complete(item));
    return { schemaVersion:1, source:raw.source.trim(), timeZone:raw.timeZone, incidents:records, status:partial ? 'partial' : records.length ? 'available' : 'empty' };
}
export function incidentIndicators(records) {
    if (!Array.isArray(records)) return null;
    const knownStatus = records.every(item => Object.hasOwn(INCIDENT_STATUS, item.status));
    const knownPriority = records.every(item => Object.hasOwn(INCIDENT_PRIORITY, item.priority));
    return { open:knownStatus ? records.filter(i => i.status === 'open').length : null, in_progress:knownStatus ? records.filter(i => i.status === 'in_progress').length : null, resolved:knownStatus ? records.filter(i => i.status === 'resolved').length : null, critical:knownPriority ? records.filter(i => i.priority === 'critical').length : null };
}
export function filterIncidents(records, filters = {}) {
    if (!Array.isArray(records)) return [];
    const term = searchText(filters.query);
    return records.filter(item => (!term || searchText(item.code).includes(term) || searchText(item.title).includes(term)) && ['status','priority','department','category','shift'].every(key => !filters[key] || item[key] === filters[key]))
        .slice().sort((a,b) => String(b.date ?? '').localeCompare(String(a.date ?? '')) || String(a.code ?? '').localeCompare(String(b.code ?? ''),'es') || String(a.id ?? '').localeCompare(String(b.id ?? ''),'es'));
}
export function paginateIncidents(records, page = 1, size = 20) {
    const list = Array.isArray(records) ? records : []; const limit = Number.isInteger(size) && size > 0 ? size : 20;
    const pages = Math.max(1, Math.ceil(list.length / limit)); const current = Math.min(pages, Math.max(1, Number.isInteger(page) ? page : 1));
    return { items:list.slice((current-1)*limit,current*limit), page:current, pages, total:list.length };
}

export const DEMO_CATALOG = Object.freeze({center:Object.freeze(['Centro demo']),department:Object.freeze(['Producción','Mantenimiento']),area:Object.freeze(['Área demo']),line:Object.freeze(['Línea 1','Línea 2','Línea 3']),category:Object.freeze(['Proceso','Equipo']),reporter:Object.freeze(['Informante ficticio'])});
export function validateIncidentForm(raw={}) {
    const errors={}; const clean={};
    const required=(key,min,max)=>{const v=typeof raw[key] === 'string' ? raw[key].trim() : '';clean[key]=v;if(v.length<min || v.length>max)errors[key]=`Debe tener entre ${min} y ${max} caracteres.`;};
    required('title',3,120);required('description',10,2000);
    for (const [key,allowed] of Object.entries(DEMO_CATALOG)) {clean[key]=raw[key]; if(!allowed.includes(raw[key])) errors[key]='Selecciona una opción válida.';}
    for (const [key,catalog] of [['shift',INCIDENT_SHIFT],['priority',INCIDENT_PRIORITY]]) {clean[key]=raw[key];if(!Object.hasOwn(catalog,raw[key])) errors[key]='Selecciona una opción válida.';}
    clean.date=raw.date; clean.time=raw.time;
    if(typeof raw.date!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.date) || !Number.isFinite(Date.parse(raw.date)) || new Date(raw.date).toISOString().slice(0,10)!==raw.date) errors.date='Introduce una fecha válida.';
    if(typeof raw.time!=='string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(raw.time)) errors.time='Introduce una hora válida.';
    const impact=raw.operationalImpact;
    if(!['unknown','not_applicable','affected'].includes(impact)) errors.operationalImpact='Selecciona un impacto válido.';
    clean.operationalImpact=impact==='unknown' ? null : impact;
    if(!['unknown','no','yes'].includes(raw.interruption)) errors.interruption='Selecciona una opción válida.';
    clean.interruption=raw.interruption;
    const minutes=String(raw.downtimeMinutes ?? '').trim();
    if(raw.interruption!=='yes' && minutes) errors.downtimeMinutes='Solo indica minutos si hubo interrupción.';
    if(minutes && (!/^\d{1,6}$/.test(minutes) || Number(minutes)>100000)) errors.downtimeMinutes='Introduce minutos enteros válidos.';
    if(impact==='not_applicable' && raw.interruption==='yes') errors.operationalImpact='No aplicable no es compatible con interrupción.';
    clean.downtimeMinutes=minutes && !errors.downtimeMinutes ? Number(minutes) : null;
    return {valid:Object.keys(errors).length===0,errors,value:clean};
}
export function validateIncidentOperation(incident, action, payload={}) {
    if(!incident || !Array.isArray(incident.events)) return 'Incidencia o historial no disponible.';
    if(action==='comment') return typeof payload.text === 'string' && payload.text.trim().length>=1 && payload.text.trim().length<=1000 ? null : 'El comentario debe tener entre 1 y 1000 caracteres.';
    if(action!=='transition' || !isIncidentTransitionAllowed(incident.status,payload.to)) return 'Transición no permitida.';
    if(payload.to==='assigned' && (!Array.isArray(incident.assignees) || !incident.assignees.some(value=>typeof value==='string' && value.trim()))) return 'Se necesita un responsable ya asignado; su gestión estará disponible en F05-G.';
    if((payload.to==='resolved' || payload.to==='cancelled' || (incident.status==='resolved' && payload.to==='in_progress')) && (typeof payload.reason!=='string' || payload.reason.trim().length<3 || payload.reason.trim().length>1000)) return 'Indica un motivo o resolución de 3 a 1000 caracteres.';
    return null;
}
