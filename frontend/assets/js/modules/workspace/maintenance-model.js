export const ASSET_STATUS=Object.freeze({operational:'Operativo',stopped:'Parado',maintenance:'En mantenimiento',retired:'Fuera de servicio'});
export const CRITICALITY=Object.freeze({low:'Baja',medium:'Media',high:'Alta',critical:'Crítica'});
export const ORDER_STATUS=Object.freeze({pending:'Pendiente',assigned:'Asignada',in_progress:'En curso',on_hold:'En espera',completed:'Finalizada técnicamente',closed:'Cerrada administrativamente',cancelled:'Cancelada'});
export const label=(catalog,key)=>Object.hasOwn(catalog,key)?catalog[key]:'No disponible';
export const normalizeText=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').trim();
const dateOk=v=>typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10)===v;
export function normalizeMaintenanceSnapshot(raw){
 if(!raw||raw.schemaVersion!==1||raw.source!=='demo'||raw.timeZone!=='Atlantic/Canary'||!dateOk(raw.referenceDate))throw new TypeError('Instantánea de mantenimiento inválida');
 const keys=['assets','categories','orders','preventivePlans','technicians','tasks','executions','downtimes','attachments','history'];let partial=false;const result={schemaVersion:1,source:'demo',timeZone:'Atlantic/Canary',referenceDate:raw.referenceDate};
 for(const key of keys){const list=raw[key];result[key]=Array.isArray(list)&&list.every(v=>v&&typeof v==='object'&&!Array.isArray(v))?structuredClone(list):null;if(result[key]===null)partial=true;}
 for(const key of ['operatingWindows','plannedOccurrences']) result[key]=Array.isArray(raw[key])?structuredClone(raw[key]):null;for(const key of ['downtimeCoverageComplete','scheduleCoverageComplete','interventionCoverageComplete'])result[key]=raw[key]===true;
 if(result.assets?.some(a=>!a.id||!a.code||!a.name||!a.category||!a.center||!a.department||!a.line||!Object.hasOwn(ASSET_STATUS,a.operationalStatus)||!Object.hasOwn(CRITICALITY,a.criticality)))partial=true;
 result.status=partial?'partial':result.assets.length===0?'empty':'available';return result;
}
export function maintenanceIndicators(s){
 const assets=Array.isArray(s?.assets)?s.assets:null,orders=Array.isArray(s?.orders)?s.orders:null,plans=Array.isArray(s?.preventivePlans)?s.preventivePlans:null;
 const date=s?.referenceDate; const limit=dateOk(date)?new Date(Date.parse(date)+30*86400000).toISOString().slice(0,10):null;
 return {assets:assets?.length??null,openOrders:orders&&orders.every(o=>Object.hasOwn(ORDER_STATUS,o.status))?orders.filter(o=>['pending','assigned','in_progress','on_hold'].includes(o.status)).length:null,criticalBreakdowns:orders&&orders.every(o=>typeof o.type==='string'&&Object.hasOwn(CRITICALITY,o.priority)&&Object.hasOwn(ORDER_STATUS,o.status))?orders.filter(o=>o.type==='corrective'&&o.priority==='critical'&&['pending','assigned','in_progress','on_hold'].includes(o.status)).length:null,upcoming:plans&&limit&&plans.every(p=>dateOk(p.nextDate))?plans.filter(p=>p.nextDate>=date&&p.nextDate<=limit).length:null};
}
export function filterAssets(items,filters={}){if(!Array.isArray(items))return [];let q=normalizeText(filters.query);return items.filter(a=>(!q||[a.code,a.name].some(v=>normalizeText(v).includes(q)))&&['category','department','operationalStatus','criticality'].every(k=>!filters[k]||a[k]===filters[k])).slice().sort((a,b)=>String(a.name??'').localeCompare(String(b.name??''),'es')||String(a.code??'').localeCompare(String(b.code??''),'es'));}
export function paginateAssets(items,page=1,size=20){let arr=Array.isArray(items)?items:[],n=Number.isInteger(size)&&size>0?size:20,pages=Math.max(1,Math.ceil(arr.length/n)),current=Math.min(pages,Math.max(1,Number.isInteger(page)?page:1));return {items:arr.slice((current-1)*n,current*n),page:current,pages,total:arr.length};}
