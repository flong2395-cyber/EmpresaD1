import {CATEGORIES,SCOPES,STATES} from '../modules/workspace/documents-model.js';
import {
    createDocumentStatus,
    createDocumentIcon,
    formatDocumentDateTime
} from './documents-presentation.js';
import {hasPermission} from '../core/permissions.js';
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};const button=t=>{const n=el('button',t,'ed-documents-button');n.type='button';return n;};
function field(form,label,name,value='',options=null,type='text'){const wrap=el('label','','ed-documents-field');wrap.append(el('span',label));const n=el(options?'select':type==='textarea'?'textarea':'input');n.name=name;if(options){for(const [v,t] of options)n.append(new Option(t,v));n.value=value;}else {if(type!=='textarea')n.type=type;n.value=value;}wrap.append(n);form.append(wrap);return n;}
function editorForm(initial={}){const form=el('form','','ed-documents-filters');field(form,'Código documental','code',initial.code||'');field(form,'Título','title',initial.title||'');field(form,'Descripción','description',initial.description||'',null,'textarea');field(form,'Categoría','category',initial.category||CATEGORIES[0],CATEGORIES.map(x=>[x,x]));field(form,'Departamento','department',initial.department||'Producción',[['Producción','Producción'],['Mantenimiento','Mantenimiento']]);field(form,'Ámbito','scope',initial.scope||'department',Object.entries(SCOPES));field(form,'Responsable documental','responsible',initial.responsible||'');field(form,'Próxima revisión','nextReview',initial.nextReview||'',null,'date');field(form,'Versión','version',initial.version||'1.0');field(form,'Destinatario demo si individual','recipient',initial.recipientIds?.[0]||'EMP-DEMO-1');const label=el('label'),check=el('input');check.type='checkbox';check.name='readRequired';check.checked=initial.readRequired===true;label.append(check,document.createTextNode(' Requiere confirmación de lectura'));form.append(label);return form;}
function readForm(form){const fd=new FormData(form);return {code:fd.get('code'),title:fd.get('title'),description:fd.get('description'),category:fd.get('category'),department:fd.get('department'),scope:fd.get('scope'),responsible:fd.get('responsible'),nextReview:fd.get('nextReview'),version:fd.get('version'),readRequired:fd.has('readRequired'),recipientIds:fd.get('scope')==='individual'?[fd.get('recipient')]:[]};}
export function createDocumentWorkflow(host,provider,act,getProfile){let current=null,selected=null,urls=[];function dispose(){for(const url of urls)URL.revokeObjectURL(url);urls=[];}function render(state=current){current=state;dispose();host.replaceChildren();if(!state?.data){host.append(el('p','Operaciones documentales no disponibles.'));return;}const data=state.data,profile=getProfile(),allow=p=>hasPermission(p,profile?.permissions),error=el('p');error.setAttribute('role','alert');error.tabIndex=-1;host.append(el('h2','Gestión documental'),el('p','Operaciones temporales, sin persistencia ni autorización efectiva.'),error);async function run(name,...args){try{return await act(name,...args);}catch(e){error.textContent=e.message;error.focus();return false;}}
 if(allow('documents.create')){const details=el('details'),summary=el('summary','Crear borrador demo');details.append(summary);const form=editorForm(),submit=el('button','Crear borrador','ed-documents-button');submit.type='submit';form.append(submit);form.addEventListener('submit',async e=>{e.preventDefault();await run('createDraft',readForm(form));});details.append(form);host.append(details);}
 const list=el('ul');for(const d of data.documents||[]){const li=el('li',`${d.code} · ${d.title} `),b=button('Gestionar versiones');b.addEventListener('click',()=>{selected=d.id;render();host.querySelector('[data-workflow-heading]')?.focus();});li.classList.add('ed-documents-workflow-item');

const documentIcon=createDocumentIcon(
    'bi-file-earmark-text'
);

documentIcon.classList.add(
    'ed-documents-file-icon'
);

li.prepend(documentIcon);
li.append(b);
list.append(li);}host.append(el('h3','Documentos disponibles'),list);const d=data.documents?.find(x=>x.id===selected);if(!d)return;const title=el('h3',`Versiones de ${d.code}`);title.tabIndex=-1;title.dataset.workflowHeading='true';host.append(title);if(allow('documents.create')){const f=el('form','','ed-documents-filters');field(f,'Número de nueva versión','number');field(f,'Motivo de modificación','reason');const b=el('button','Crear nueva versión','ed-documents-button');b.type='submit';f.append(b);f.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(f);await run('createVersion',d.id,{number:fd.get('number'),reason:fd.get('reason')});});host.append(f);}
 for(const v of (data.versions||[]).filter(x=>x.documentId===d.id)){const section=el('section','','ed-documents-panel');const versionHeader=el('div','','ed-documents-version-header');
const versionTitle=el('h4',`Versión ${v.number}`);

versionHeader.append(
    versionTitle,
    createDocumentStatus(v.status)
);

if(v.id===d.currentVersionId){
    versionHeader.append(
        el(
            'span',
            'Versión vigente',
            'ed-documents-current-version'
        )
    );
}

section.append(versionHeader,el('p',`Autor: ${v.author||'No disponible'} · Fecha: ${formatDocumentDateTime(v.createdAt)} · Motivo: ${v.reason||'No disponible'}`));if(v.status==='draft'&&allow('documents.edit')){const details=el('details');details.append(el('summary','Editar borrador'));const f=editorForm({...d,...(v.metadata||{}),version:v.number});f.elements.code.readOnly=true;f.elements.version.readOnly=true;const save=el('button','Guardar borrador','ed-documents-button');save.type='submit';f.append(save);f.addEventListener('submit',async e=>{e.preventDefault();await run('editDraft',v.id,readForm(f));});details.append(f);section.append(details);}
 const mapping={draft:[['in_review','Solicitar revisión','documents.submit']],in_review:[['pending_approval','Remitir a aprobación','documents.review'],['draft','Solicitar correcciones','documents.review']],pending_approval:[['approved','Aprobar','documents.approve'],['rejected','Rechazar','documents.approve']],rejected:[['draft','Corregir borrador','documents.edit']],approved:[['published','Publicar versión','documents.publish']],published:[['archived','Archivar','documents.publish'],['superseded','Sustituir','documents.publish']]};const choices=(mapping[v.status]||[]).filter(x=>allow(x[2]));if(choices.length){const f=el('form','','ed-documents-filters'),note=field(f,'Observaciones o motivo','note');for(const [to,label] of choices){const b=button(label);b.addEventListener('click',()=>run('transition',v.id,to,note.value));f.append(b);}section.append(f);}section.append(el('h5','Adjuntos temporales'));const listFiles=el('ul');for(const a of (data.files||[]).filter(x=>x.versionId===v.id)){const li=el('li',`${a.name} · ${a.type} · ${a.size} bytes `),file=provider.getFile(a.id);if(file&&['image/jpeg','image/png','image/webp'].includes(a.type)){const url=URL.createObjectURL(file);urls.push(url);const img=el('img');img.src=url;img.alt=`Vista previa de ${a.name}`;img.className='ed-documents-preview';li.append(img);}if(v.status==='draft'&&allow('documents.attach')){const b=button('Retirar adjunto');b.addEventListener('click',()=>run('removeFile',v.id,a.id));li.append(b);}listFiles.append(li);}if(!listFiles.children.length)listFiles.append(el('li','Sin adjuntos temporales.'));section.append(listFiles);if(v.status==='draft'&&allow('documents.attach')){const f=el('form'),label=el('label','Seleccionar adjuntos demo'),input=el('input');input.type='file';input.multiple=true;input.accept='.pdf,.jpg,.jpeg,.png,.webp';label.append(input);const b=el('button','Añadir archivos demo','ed-documents-button');b.type='submit';f.append(label,b);f.addEventListener('submit',async e=>{e.preventDefault();await run('addFiles',v.id,Array.from(input.files));});section.append(f,el('p','Validación preliminar; no sustituye la inspección y antivirus del servidor.'));}const events=el('ol');for(const ev of (data.history||[]).filter(x=>x.versionId===v.id))events.append(el('li',`${formatDocumentDateTime(ev.occurredAt)} · ${ev.actor} · ${ev.type} · ${ev.detail}`));if(!events.children.length)events.append(el('li','Sin eventos registrados.'));section.append(el('h5','Historial'),events);host.append(section);}}
 return {update:render,destroy:dispose};}
