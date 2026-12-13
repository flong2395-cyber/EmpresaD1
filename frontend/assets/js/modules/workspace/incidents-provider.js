import { validateIncidentForm, validateIncidentOperation } from './incidents-model.js';
import { DEMO_EMPLOYEES, DEMO_PROFILES, canIncident, transitionCapability, validateDemoFiles } from './incidents-capabilities.js';
const statuses = ['open','assigned','in_progress','resolved','closed','cancelled'];
const priorities = ['low','medium','high','critical'];
export function createDemoIncidents() {
    return Array.from({length:26}, (_, index) => ({
        id:`DEMO-${String(index+1).padStart(3,'0')}`, code:`INC-DEMO-${String(index+1).padStart(3,'0')}`,
        title: index === 0 ? 'Revisión de línea de demostración' : `Incidencia ficticia ${index+1}`,
        description:'Descripción de demostración.', center:'Centro demo', department:index % 2 ? 'Mantenimiento' : 'Producción', area:'Área demo', line:`Línea ${index % 3 + 1}`,
        date:`2026-12-${String(1 + index % 26).padStart(2,'0')}`, time:'09:00', shift:['morning','afternoon','night'][index % 3],
        category:index % 2 ? 'Equipo' : 'Proceso', priority:priorities[index % priorities.length], status:statuses[index % statuses.length],
        reporter:'Informante ficticio', assignees:index % 3 ? (index % 2 ? ['Responsable demo C','Responsable demo D'] : ['Responsable demo A','Responsable demo B']) : [], events:[], attachments:[], operationalImpact:null, downtimeMinutes:null, resolution:null
    }));
}
export function createDemoIncidentsProvider({scenario='available', clock=()=>new Date(), profile=null}={}) {
    let records = scenario === 'empty' ? [] : scenario === 'partial' ? null : createDemoIncidents();
    let serial = 1, attachmentSerial=1, destroyed=false, activeProfile=Object.hasOwn(DEMO_PROFILES,profile) ? DEMO_PROFILES[profile] : null; const filesById=new Map();
    function snapshot() { return {schemaVersion:1,source:'demo',timeZone:'Atlantic/Canary',incidents:structuredClone(records)}; }
    function event(type, detail) { const date=clock(); if (!(date instanceof Date) || !Number.isFinite(date.getTime())) throw new Error('Reloj no disponible'); return {type, actor:'Actor de demostración', occurredAt:date.toISOString(), detail}; }
    function record(id) { if (destroyed || !Array.isArray(records)) throw new Error('Datos no disponibles'); const index=records.findIndex(item=>item.id===id); if(index<0) throw new Error('Incidencia no encontrada'); return index; }
    function requireCapability(permission,item=null) { if(destroyed) throw new Error('Proveedor destruido.'); if(!canIncident(activeProfile,permission,item)) throw new Error('Operación no disponible para este perfil demo o ámbito.'); }
    return Object.freeze({
        setDemoProfile(key) { activeProfile=Object.hasOwn(DEMO_PROFILES,key) ? DEMO_PROFILES[key] : null; },
        async load() { if (scenario === 'error') throw new Error('Error de demostración'); if (!['available','empty','partial'].includes(scenario)) throw new TypeError('Escenario no disponible'); requireCapability('incidents.view_incident'); const result=snapshot();if(Array.isArray(result.incidents))result.incidents=result.incidents.filter(item=>canIncident(activeProfile,'incidents.view_incident',item));return result; },
        async create(input) {
            requireCapability('incidents.create_incident',{department:input?.department});
            if(!Array.isArray(records)) throw new Error('Datos no disponibles');
            const validation=validateIncidentForm(input); if(!validation.valid) throw Object.assign(new Error('Formulario no válido'),{errors:validation.errors});
            let id,code; do { const suffix=String(serial++).padStart(3,'0');id='NEW-DEMO-'+suffix;code='INC-NUEVA-'+suffix; } while(records.some(item=>item.id===id || item.code===code));
            const created={...validation.value,id,code,status:'open',assignees:[],events:[event('created','Incidencia creada en demostración')],attachments:[],resolution:null};
            records=[...records,created]; return structuredClone(created);
        },
        async comment(id,payload) {
            const index=record(id), item=records[index]; requireCapability('incidents.comment',item); const error=validateIncidentOperation(item,'comment',payload); if(error) throw new Error(error);
            const next={...item,events:[...item.events,event('comment',payload.text.trim())]}; records=records.map((value,i)=>i===index?next:value); return structuredClone(next);
        },
        async setAssignees(id,payload) {
            const index=record(id),item=records[index]; requireCapability('incidents.assign',item); if(!Array.isArray(item.events) || !Array.isArray(payload?.assignees)) throw new Error('Responsables no disponibles.');
            const names=payload.assignees; if(new Set(names).size!==names.length || names.some(name=>!DEMO_EMPLOYEES.some(person=>person.name===name && person.department===item.department))) throw new Error('Responsables duplicados o ajenos al departamento.');
            if(['assigned','in_progress'].includes(item.status) && !names.length) throw new Error('El estado requiere al menos un responsable.');
            if((names.length && !names.includes(payload.primary)) || (!names.length && payload.primary)) throw new Error('Selecciona un responsable principal válido.');
            const next={...item,assignees:[...names],primaryAssignee:payload.primary || null,events:[...item.events,event('assignees','Responsables: '+(names.join(', ') || 'ninguno')+'; principal: '+(payload.primary || 'ninguno'))]};
            records=records.map((value,i)=>i===index?next:value);return structuredClone(next);
        },
        async addAttachments(id,input) {
            const index=record(id),item=records[index]; requireCapability('incidents.attach',item); if(!Array.isArray(item.events)||!Array.isArray(item.attachments))throw new Error('Adjuntos no disponibles.');
            const error=validateDemoFiles(input,item.attachments);if(error)throw new Error(error);if(!input.length)throw new Error('Selecciona archivos.');
            const pending=input.map(file=>({id:'ATT-DEMO-'+attachmentSerial++,name:file.name,type:file.type,size:file.size,lastModified:file.lastModified}));
            const ev=event('attachments_added',pending.map(f=>f.name).join(', '));
            pending.forEach((meta,i)=>filesById.set(meta.id,input[i]));const next={...item,attachments:[...item.attachments,...pending],events:[...item.events,ev]};records=records.map((value,i)=>i===index?next:value);return structuredClone(next);
        },
        async removeAttachment(id,attachmentId) {
            const index=record(id),item=records[index];requireCapability('incidents.attach',item);if(!Array.isArray(item.attachments)||!Array.isArray(item.events))throw new Error('Adjuntos no disponibles.');
            const attachment=item.attachments.find(f=>f.id===attachmentId);if(!attachment)throw new Error('Adjunto no encontrado.');const ev=event('attachment_removed',attachment.name);
            const next={...item,attachments:item.attachments.filter(f=>f.id!==attachmentId),events:[...item.events,ev]};records=records.map((value,i)=>i===index?next:value);filesById.delete(attachmentId);return structuredClone(next);
        },
        getAttachment(id) {const item=Array.isArray(records) ? records.find(value=>value.attachments?.some(file=>file.id===id)) : null;return destroyed || !item || !canIncident(activeProfile,'incidents.view_incident',item) ? null : filesById.get(id) ?? null;},
        destroy() {destroyed=true;filesById.clear();},
        async transition(id,payload) {
            const index=record(id),item=records[index];requireCapability(transitionCapability(item.status,payload?.to),item);const error=validateIncidentOperation(item,'transition',payload); if(error) throw new Error(error);
            if(['assigned','in_progress'].includes(payload.to) && (!Array.isArray(item.assignees) || !item.assignees.some(name=>DEMO_EMPLOYEES.some(person=>person.name===name && person.department===item.department)))) throw new Error('Se necesita un responsable válido del departamento.');
            const reason=typeof payload.reason==='string' ? payload.reason.trim() : '';
            const next={...item,status:payload.to,resolution:payload.to==='resolved' ? {summary:reason} : item.resolution,events:[...item.events,event('transition',item.status+' → '+payload.to+(reason ? ': '+reason : ''))]};
            records=records.map((value,i)=>i===index?next:value); return structuredClone(next);
        }
    });
}
