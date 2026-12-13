import { hasPermission } from '../../core/permissions.js';

// Presentation-only demo identities, never authentication or backend authorization.
export const DEMO_EMPLOYEES = Object.freeze([
    {id:'p1',name:'Responsable demo A',department:'Producción'}, {id:'p2',name:'Responsable demo B',department:'Producción'},
    {id:'m1',name:'Responsable demo C',department:'Mantenimiento'}, {id:'m2',name:'Responsable demo D',department:'Mantenimiento'}
].map(Object.freeze));
const view=['incidents.view_incident','incidents.view_history'];
const comment=[...view,'incidents.create_incident','incidents.comment','incidents.attach'];
const operate=[...comment,'incidents.classify','incidents.assign','incidents.transition','incidents.resolve','incidents.reopen','incidents.close','incidents.cancel'];
export const DEMO_PROFILES=Object.freeze({
    employee:{label:'Empleado',permissions:comment,scope:'department',department:'Producción'},
    supervisor:{label:'Supervisor',permissions:operate,scope:'department',department:'Producción'},
    department_manager:{label:'Responsable departamental',permissions:operate,scope:'department',department:'Mantenimiento'},
    technician:{label:'Técnico',permissions:[...comment,'incidents.transition','incidents.resolve'],scope:'department',department:'Mantenimiento'},
    management:{label:'Dirección',permissions:view,scope:'all'},
    administrator:{label:'Administrador autorizado',permissions:operate,scope:'all'},
    auditor:{label:'Auditor',permissions:view,scope:'all'}
});
export function canIncident(profile,permission,incident=null) {
    if (!profile || !hasPermission(permission,profile.permissions)) return false;
    if (!incident) return profile.scope==='all' || (profile.scope==='department' && typeof profile.department==='string' && !!profile.department);
    return profile.scope==='all' || (profile.scope==='department' && !!incident.department && incident.department===profile.department);
}
export function transitionCapability(from,to) {
    if(to==='resolved')return 'incidents.resolve'; if(from==='resolved'&&to==='in_progress')return 'incidents.reopen';
    if(to==='closed')return 'incidents.close'; if(to==='cancelled')return 'incidents.cancel'; return 'incidents.transition';
}
export const ATTACHMENT_LIMITS=Object.freeze({perFile:25*1024*1024,count:5,total:50*1024*1024});
const types=Object.freeze({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',pdf:'application/pdf'});
export function validateDemoFiles(files, existing=[]) {
    if(!Array.isArray(files)||!Array.isArray(existing))return 'Archivos no disponibles.';
    if(existing.length+files.length>ATTACHMENT_LIMITS.count)return 'Máximo 5 archivos por incidencia.';
    let total=existing.reduce((n,f)=>n+f.size,0);const seen=new Set(existing.map(f=>`${f.name}\0${f.size}\0${f.lastModified}`));
    for(const f of files){const ext=typeof f?.name==='string'?f.name.split('.').pop().toLowerCase():'';if(!Object.hasOwn(types,ext)||types[ext]!==f.type)return 'Extensión o tipo de archivo no permitido.';
        if(!Number.isSafeInteger(f.size)||f.size<=0||f.size>ATTACHMENT_LIMITS.perFile)return 'Cada archivo debe tener entre 1 byte y 25 MB.';
        if(!Number.isSafeInteger(f.lastModified)||f.lastModified<0)return 'Metadatos de archivo inválidos.';
        const key=`${f.name}\0${f.size}\0${f.lastModified}`;if(seen.has(key))return 'Archivo duplicado.';seen.add(key);total+=f.size;}
    return total>ATTACHMENT_LIMITS.total?'Máximo 50 MB por incidencia.':null;
}
