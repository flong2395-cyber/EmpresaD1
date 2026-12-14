import {createDistributionDashboard} from './documents-distribution-dashboard.js';
import {distributionIndicators,confirmationState} from '../modules/workspace/documents-indicators.js';
import {DEMO_EMPLOYEES} from '../modules/workspace/incidents-capabilities.js';
import {
    createDocumentIcon,
    createConfirmationStatus,
    confirmationLabel,
    formatDocumentDate,
    formatDocumentDateTime,
    formatDocumentPercent
} from './documents-presentation.js';
import {hasPermission} from '../core/permissions.js';
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};const button=t=>{const n=el('button',t,'ed-documents-button');n.type='button';return n;};
function field(form,label,name,type='text',options=null){const wrap=el('label','','ed-documents-field');wrap.append(el('span',label));const n=el(options?'select':'input');n.name=name;if(options){for(const [v,t] of options)n.append(new Option(t,v));}else n.type=type;wrap.append(n);form.append(wrap);return n;}
export function createDocumentDistribution(host,act,getProfile,mineHost=host){return {update(state){host.replaceChildren();if(mineHost!==host)mineHost.replaceChildren();if(!state?.data){host.append(el('p','Distribución no disponible.'));
if(mineHost!==host){
    mineHost.append(
        el('h2','Mis documentos'),
        el('p','Asignaciones documentales no disponibles.')
    );
}
return;}const data=state.data,profile=getProfile(),error=el('p');error.setAttribute('role','alert');error.tabIndex=-1;const mineError=el('p');
mineError.setAttribute('role','alert');
mineError.tabIndex=-1;

async function run(name,...args){try{return await act(name,...args);}catch(e){const target=name==='acknowledge'?mineError:error;
target.textContent=e.message;
target.focus();return false;}}host.append(el('h2','Distribución y seguimiento documental'),el('p','Confirmar lectura no equivale a aprobar ni a firmar.'),error);const metrics=distributionIndicators(data);
host.append(createDistributionDashboard(metrics));
 const mine=(data.readConfirmations||[]).filter(c=>c.employeeId===profile?.id),list=el('ul');for(const c of mine){const doc=data.documents?.find(d=>d.id===c.documentId),v=data.versions?.find(v=>v.id===c.versionId),li=el('li','','ed-documents-assignment');

const icon=createDocumentIcon('bi-file-earmark-text');
icon.classList.add('ed-documents-file-icon');

const content=el('div','','ed-documents-assignment-content');

content.append(
    el('strong',doc?.title||'Documento no disponible'),
    el('p',`${doc?.code||'No disponible'} · Versión ${v?.number||'No disponible'}`),
    el('p',`Fecha límite: ${formatDocumentDate(c.dueDate,'Sin fecha')}`)
);

const metadata=el('div','','ed-documents-assignment-meta');

metadata.append(
    createConfirmationStatus(
        confirmationState(c,data.referenceDate)
    ),
    el('span',c.required?'Obligatoria':'Opcional','ed-documents-assignment-required')
);

content.append(metadata);
li.append(icon,content);if(c.read===false&&hasPermission('documents.acknowledge',profile.permissions)){const b=button('Confirmar lectura demo');b.addEventListener('click',()=>run('acknowledge',c.id));li.append(b);}list.append(li);}if(!mine.length)list.append(el('li',Array.isArray(data.readConfirmations)?'Sin documentos asignados.':'Asignaciones no disponibles.'));mineHost.append(
    el('h2','Mis documentos'),
    el('p','Consulta tus documentos asignados y confirma su lectura cuando corresponda.'),
    mineError,
    list
);
 if(hasPermission('documents.track',profile?.permissions)){const tracking=el('ul');for(const d of data.distributions||[]){const li=el('li',`${d.id} · ${d.versionId} · ${d.scope} · ${d.required?'Obligatoria':'Opcional'} · límite ${formatDocumentDate(d.dueDate,'Sin fecha')} · ${d.notes||'Sin observaciones'}`),recipients=el('ul');for(const c of (data.readConfirmations||[]).filter(c=>c.distributionId===d.id))recipients.append(el('li',`${c.employeeId} · ${confirmationLabel(confirmationState(c,data.referenceDate))} · confirmación ${formatDocumentDateTime(c.acknowledgedAt,'Sin fecha')}`));li.append(recipients);tracking.append(li);}if(!tracking.children.length)tracking.append(el('li',Array.isArray(data.distributions)?'Sin distribuciones visibles.':'Distribuciones no disponibles.'));host.append(el('h3','Seguimiento autorizado'),tracking);}
 if(hasPermission('documents.distribute',profile?.permissions)){const form=el('form','','ed-documents-filters'),published=(data.documents||[]).filter(d=>d.status==='published'&&d.currentVersionId).map(d=>[d.currentVersionId,`${d.code} · ${d.title}`]);if(published.length){field(form,'Versión publicada','versionId','text',published);field(form,'Ámbito','scope','text',[['corporate','Corporativo'],['department','Departamental'],['individual','Individual']]);field(form,'Departamento demo','department','text',[['Producción','Producción'],['Mantenimiento','Mantenimiento']]);field(form,'Destinatarios individuales, ID separados por comas','recipientIds');field(form,'Fecha límite opcional','dueDate','date');field(form,'Observaciones','notes');const required=el('label'),check=el('input');check.type='checkbox';check.name='required';required.append(check,document.createTextNode(' Confirmación obligatoria'));form.append(required);const submit=el('button','Distribuir versión demo','ed-documents-button');submit.type='submit';form.append(submit);form.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(form);await run('distribute',fd.get('versionId'),{scope:fd.get('scope'),department:fd.get('department'),recipientIds:String(fd.get('recipientIds')||'').split(',').map(x=>x.trim()).filter(Boolean),dueDate:fd.get('dueDate')||null,notes:String(fd.get('notes')||''),required:fd.has('required')});});host.append(el('h3','Distribuir versión'),el('p',`Identidades ficticias: ${DEMO_EMPLOYEES.map(x=>`${x.id} (${x.department})`).join(', ')}, EMP-DEMO-1 (Producción).`),form);}else host.append(el('p','No hay versiones publicadas para distribuir.'));}
 }};}
