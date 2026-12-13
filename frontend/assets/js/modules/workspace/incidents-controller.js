import { normalizeIncidentsSnapshot } from './incidents-model.js';
export function createIncidentsController(provider, onChange) {
    if (typeof provider?.load !== 'function' || typeof onChange !== 'function') throw new TypeError('Contrato de proveedor invÃ¡lido');
    let generation=0, destroyed=false, busy=false, state={status:'initializing',data:null,filters:{},page:1,view:'list',detailId:null};
    const emit=()=>onChange(structuredClone(state));
    async function operation(name,...args) {
        if(destroyed || busy || typeof provider[name]!=='function' || !Array.isArray(state.data?.incidents)) throw new Error('OperaciÃ³n no disponible.');
        busy=true; const token=++generation;
        try {
            const item=await provider[name](...args); if(destroyed || token!==generation) return false;
            const records=state.data.incidents.slice(), index=records.findIndex(value=>value.id===item.id);
            if(name==='create') { if(index!==-1) throw new Error('Identificador duplicado.'); records.push(structuredClone(item)); }
            else { if(index<0) throw new Error('Incidencia no encontrada.'); records[index]=structuredClone(item); }
            const data=normalizeIncidentsSnapshot({...state.data,incidents:records}); state={...state,data,status:data.status}; emit(); return true;
        } finally {busy=false;}
    }
    return { getState:()=>structuredClone(state), async load() {
        if (destroyed || busy) return false;
        const token=++generation; state={...state,status:'loading'}; emit();
        try { const snapshot=normalizeIncidentsSnapshot(await provider.load()); if (destroyed || token !== generation) return false; state={...state,status:snapshot.status,data:snapshot,page:1}; emit(); return true; }
        catch { if (destroyed || token !== generation) return false; state={...state,status:'error',data:null}; emit(); return false; }
    }, setFilter(key,value) { if (destroyed || !['query','status','priority','department','category','shift'].includes(key)) return; state={...state,filters:{...state.filters,[key]:String(value ?? '')},page:1}; emit(); }, reset() { if (destroyed) return; state={...state,filters:{},page:1}; emit(); }, setPage(page) { if (destroyed || !Number.isInteger(page)) return; state={...state,page}; emit(); }, setView(view) {if(destroyed || !['list','kanban'].includes(view))return;state={...state,view};emit();}, openDetail(id) {if(destroyed || !state.data?.incidents?.some(item=>item.id===id))return;state={...state,detailId:id};emit();}, closeDetail() {if(destroyed)return;state={...state,detailId:null};emit();}, create:input=>operation('create',input), comment:(id,payload)=>operation('comment',id,payload), transition:(id,payload)=>operation('transition',id,payload), setAssignees:(id,payload)=>operation('setAssignees',id,payload), addAttachments:(id,files)=>operation('addAttachments',id,files), removeAttachment:(id,attachmentId)=>operation('removeAttachment',id,attachmentId), destroy() {destroyed=true;generation++;provider.destroy?.();} };
}
