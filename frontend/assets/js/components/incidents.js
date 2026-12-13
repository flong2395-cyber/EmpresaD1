import { DEMO_PROFILES, canIncident, transitionCapability } from '../modules/workspace/incidents-capabilities.js';
import { createIncidentResources } from './incidents-resources.js';
import { createIncidentForm, createIncidentDetail, createKanban } from './incidents-interactive.js';
import { INCIDENT_STATUS, INCIDENT_PRIORITY, INCIDENT_SHIFT, incidentLabel, incidentIndicators, filterIncidents, paginateIncidents } from '../modules/workspace/incidents-model.js';
import { createDemoIncidentsProvider } from '../modules/workspace/incidents-provider.js';
import { createIncidentsController } from '../modules/workspace/incidents-controller.js';

const mounted = new WeakMap();
const text = (value, fallback='No disponible') => typeof value === 'string' && value.trim() ? value.trim() : fallback;
function el(tag, value='', cls='') { const n=document.createElement(tag); if (value) n.textContent=value; if (cls) n.className=cls; return n; }
function makeButton(label) { const n=el('button',label,'ed-incidents-button'); n.type='button'; return n; }
function field(label, key, options=[]) {
    const group=el('label','','ed-incidents-field'); group.append(el('span',label));
    const select=el('select'); select.name=key;
    select.append(new Option('Todos',''));
    options.forEach(([value,name])=>select.append(new Option(name,value)));
    group.append(select); return {group,select};
}
function showDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value) return 'No disponible';
    return new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
}
export function renderIncidentsTable(records, onDetail = null) {
    const table=el('table','','ed-incidents-table'); table.append(el('caption','Listado de incidencias'));
    const head=el('thead'), row=el('tr'); ['Código','Título','Departamento','Turno','Prioridad','Estado','Responsables','Fecha',...(onDetail ? ['Detalle'] : [])].forEach(label=>{const th=el('th',label);th.scope='col';row.append(th);}); head.append(row); table.append(head);
    const body=el('tbody'); records.forEach(item=>{const row=el('tr'); const values=[text(item.code),text(item.title),text(item.department),incidentLabel(INCIDENT_SHIFT,item.shift),incidentLabel(INCIDENT_PRIORITY,item.priority),incidentLabel(INCIDENT_STATUS,item.status),Array.isArray(item.assignees) ? item.assignees.filter(v=>typeof v==='string' && v.trim()).join(', ') || 'Sin asignar' : 'No disponible',showDate(item.date)]; values.forEach(value=>row.append(el('td',value))); if(onDetail) {const cell=el('td'); const button=makeButton('Ver detalle'); button.dataset.incidentId=typeof item.id==='string' ? item.id : ''; button.setAttribute('aria-label',`Ver detalle: ${text(item.code)}`); button.disabled=!button.dataset.incidentId; button.addEventListener('click',()=>onDetail(item.id));cell.append(button);row.append(cell);} body.append(row);}); table.append(body); return table;
}
export function mountIncidentsPage(root, provider=createDemoIncidentsProvider({profile:'supervisor'})) {
    if (!root) return null;
    mounted.get(root)?.destroy();
    const page=el('div','','ed-incidents');
    const header=el('header'); header.append(el('h1','Incidencias'),el('p','Consulta las incidencias de demostración y su seguimiento.'));
    const indicators=el('section','','ed-incidents-indicators'); indicators.setAttribute('aria-label','Indicadores de incidencias');
    const cards={}; for (const [key,label] of [['open','Abiertas'],['in_progress','En progreso'],['resolved','Resueltas'],['critical','Críticas']]) { const card=el('div','','ed-incidents-card'); card.append(el('h2',label)); cards[key]=el('p','—'); card.append(cards[key]); indicators.append(card); }
    const profileLabel=el('label','Perfil de presentación demo (no es una sesión autenticada) '), profileSelect=el('select'); Object.entries(DEMO_PROFILES).forEach(([key,value])=>profileSelect.append(new Option(value.label,key)));profileSelect.value='supervisor';profileLabel.append(profileSelect);
    const actions=el('section','','ed-incidents-actions'); actions.setAttribute('aria-label','Acciones'); const newButton=makeButton('Nueva incidencia');actions.append(el('h2','Acciones'),newButton,el('p','Demostración: los cambios no tienen persistencia real.'));
    const filters=el('form','','ed-incidents-filters'); filters.setAttribute('aria-label','Buscar y filtrar incidencias');
    const searchGroup=el('label','','ed-incidents-field'); searchGroup.append(el('span','Buscar por código o título')); const query=el('input');query.type='search';query.name='query';searchGroup.append(query);filters.append(searchGroup);
    const fields={}; [['status','Estado',Object.entries(INCIDENT_STATUS)],['priority','Prioridad',Object.entries(INCIDENT_PRIORITY)],['department','Departamento',[]],['category','Categoría',[]],['shift','Turno',Object.entries(INCIDENT_SHIFT)]].forEach(([key,label,options])=>{fields[key]=field(label,key,options);filters.append(fields[key].group);});
    const reset=makeButton('Restablecer filtros'); filters.append(reset);
    const status=el('p','','ed-incidents-status'); status.tabIndex=-1; status.setAttribute('role','status'); status.setAttribute('aria-live','polite');
    const retry=makeButton('Reintentar'); retry.hidden=true;
    const viewControls=el('div','','ed-incidents-views');const listButton=makeButton('Listado'), boardButton=makeButton('Kanban');viewControls.append(listButton,boardButton);
    const editorHost=el('div'),detailHost=el('div');
    const listSection=el('section','','ed-incidents-list'); listSection.setAttribute('aria-label','Resultados de incidencias');
    const result=el('p'); result.setAttribute('aria-live','polite');
    const scroller=el('div','','ed-incidents-scroll'); scroller.setAttribute('role','region'); scroller.setAttribute('aria-label','Tabla de incidencias, desplazamiento horizontal'); scroller.tabIndex=0;
    const boardHost=el('div'); const empty=el('p'); const pagination=el('nav','','ed-incidents-pagination'); pagination.setAttribute('aria-label','Paginación de incidencias');
    const previous=makeButton('Anterior'), next=makeButton('Siguiente'), pageText=el('span'); pagination.append(previous,pageText,next); listSection.append(result,scroller,boardHost,empty,pagination);
    page.append(header,profileLabel,indicators,actions,filters,status,retry,viewControls,editorHost,detailHost,listSection); root.replaceChildren(page);
    let controller, lastRecords=null, destroyed=false, editor=null, returnId=null, resources=null;
    const profile=()=>DEMO_PROFILES[profileSelect.value];
    const permitted=(permission,item=null)=>canIncident(profile(),permission,item);
    const guard=(permission,item)=>{if(!permitted(permission,item))throw new Error('Operación no disponible para este perfil demo o ámbito.');};
    function disposeResources(){resources?.destroy();resources=null;}
    function openDetail(id) { returnId=id; controller.openDetail(id); const title=detailHost.querySelector('h2'); title?.focus(); }
    function backToResults() {controller.closeDetail(); const triggers=Array.from(listSection.querySelectorAll('[data-incident-id]')); (triggers.find(button=>button.dataset.incidentId===returnId) ?? (controller.getState().view==='kanban' ? boardButton : listButton)).focus();}
    function openEditor() {if(editor)return;editor=createIncidentForm(async raw=>{guard('incidents.create_incident',{department:raw.department});await controller.create(raw);editor=null;editorHost.replaceChildren();update(controller.getState());status.textContent='Incidencia creada en demostración; no hay persistencia real.';newButton.focus();},()=>{editor=null;editorHost.replaceChildren();update(controller.getState());newButton.focus();});editorHost.replaceChildren(editor.element);update(controller.getState());editor.focus();}
    function beforeUnload(event) {if(editor?.isDirty()){event.preventDefault();event.returnValue='';}}
    window.addEventListener('beforeunload',beforeUnload);
    function update(state) {
        const allRecords=state.data?.incidents ?? null;
        const records=Array.isArray(allRecords)?allRecords.filter(item=>permitted('incidents.view_incident',item)):null;
        const detail=state.detailId && records?.find(item=>item.id===state.detailId);
        profileSelect.disabled=Boolean(editor);filters.hidden=Boolean(detail || editor);actions.hidden=Boolean(detail || editor);viewControls.hidden=Boolean(detail || editor);listSection.hidden=Boolean(detail || editor);
        listButton.setAttribute('aria-pressed',String(state.view==='list'));boardButton.setAttribute('aria-pressed',String(state.view==='kanban'));
        newButton.disabled=!records || state.status==='loading' || !permitted('incidents.create_incident');
        disposeResources();
        if(detail){const focus=()=>detailHost.querySelector('h2')?.focus();const component=createIncidentDetail(detail,backToResults,async payload=>{guard('incidents.comment',detail);await controller.comment(detail.id,payload);focus();},async payload=>{guard(transitionCapability(detail.status,payload.to),detail);await controller.transition(detail.id,payload);focus();},{history:permitted('incidents.view_history',detail),comment:permitted('incidents.comment',detail),transition:to=>permitted(transitionCapability(detail.status,to),detail)});
            resources=createIncidentResources(detail,{assignees:async payload=>{guard('incidents.assign',detail);await controller.setAssignees(detail.id,payload);focus();},add:async files=>{guard('incidents.attach',detail);await controller.addAttachments(detail.id,files);focus();},remove:async id=>{guard('incidents.attach',detail);await controller.removeAttachment(detail.id,id);focus();},getFile:id=>provider.getAttachment?.(id)},{assign:permitted('incidents.assign',detail),attach:permitted('incidents.attach',detail)});component.element.append(resources.element);detailHost.replaceChildren(component.element);
        }else detailHost.replaceChildren();
        const messages={initializing:'Inicializando incidencias…',loading:'Cargando incidencias…',error:'No se han podido cargar las incidencias.',partial:'Información parcialmente disponible.',empty:'No hay incidencias registradas.',available:'Incidencias disponibles.'};
        status.textContent=messages[state.status] || 'Información no disponible.';
        const retryHadFocus = document.activeElement === retry;
        retry.hidden=!['error','partial'].includes(state.status);
        if (retryHadFocus && retry.hidden) status.focus();
        const counts=incidentIndicators(records); Object.keys(cards).forEach(key=>cards[key].textContent=counts?.[key] === null || !counts ? '—' : String(counts[key]));
        filters.querySelectorAll('input,select,button').forEach(element=>{element.disabled=!records || state.status === 'loading';});
        if (records && JSON.stringify(records) !== lastRecords) {
            for (const key of ['department','category']) {const select=fields[key].select;select.replaceChildren(new Option('Todos','')); [...new Set(records.map(i=>i[key]).filter(v=>typeof v==='string' && v.trim()))].sort((a,b)=>a.localeCompare(b,'es')).forEach(value=>select.append(new Option(value,value)));select.value=state.filters[key] || '';}
            lastRecords=JSON.stringify(records);
        }
        if (!records || state.status === 'loading') {result.textContent='Resultados no disponibles.';scroller.replaceChildren();boardHost.replaceChildren();empty.textContent='';pagination.hidden=true;return;}
        const filtered=filterIncidents(records,state.filters); const model=paginateIncidents(filtered,state.page);
        result.textContent=`${model.total} ${model.total === 1 ? 'resultado' : 'resultados'}.`;
        empty.textContent=model.total ? '' : records.length ? 'No hay resultados para los filtros seleccionados.' : 'No hay incidencias registradas.';
        scroller.hidden=state.view!=='list';boardHost.hidden=state.view!=='kanban';scroller.replaceChildren(...(model.total && state.view==='list' ? [renderIncidentsTable(model.items,openDetail)] : []));boardHost.replaceChildren(...(state.view==='kanban' ? [createKanban(filtered,openDetail)] : []));
        pagination.hidden=state.view!=='list' || model.pages <= 1; const nextHadFocus=document.activeElement===next; const previousHadFocus=document.activeElement===previous; previous.disabled=model.page <= 1;next.disabled=model.page >= model.pages;pageText.textContent=`Página ${model.page} de ${model.pages}`; if(nextHadFocus && next.disabled) previous.focus(); if(previousHadFocus && previous.disabled) next.focus();
    }
    controller=createIncidentsController(provider,update);
    function input(event) { const input=event.target; if (input.name && ((input.name === 'query' && event.type === 'input') || (input.name !== 'query' && event.type === 'change'))) controller.setFilter(input.name,input.value); }
    function onReset() {filters.reset();controller.reset();}
    function onPrev() {controller.setPage(controller.getState().page-1);}
    function onNext() {controller.setPage(controller.getState().page+1);}
    function onRetry() {controller.load();}
    function onList() {controller.setView('list');listButton.focus();}
    function onBoard() {controller.setView('kanban');boardButton.focus();}
    function onProfile() {if(editor){profileSelect.value='supervisor';return;} provider.setDemoProfile?.(profileSelect.value);controller.closeDetail();controller.reset();controller.load();profileSelect.focus();}
    function submit(event) {event.preventDefault();}
    profileSelect.addEventListener('change',onProfile);newButton.addEventListener('click',openEditor);listButton.addEventListener('click',onList);boardButton.addEventListener('click',onBoard);filters.addEventListener('input',input);filters.addEventListener('change',input);filters.addEventListener('submit',submit);reset.addEventListener('click',onReset);previous.addEventListener('click',onPrev);next.addEventListener('click',onNext);retry.addEventListener('click',onRetry);
    const instance={getState:controller.getState,load:controller.load,destroy(){ if(destroyed)return;destroyed=true;disposeResources();controller.destroy();profileSelect.removeEventListener('change',onProfile);window.removeEventListener('beforeunload',beforeUnload);newButton.removeEventListener('click',openEditor);listButton.removeEventListener('click',onList);boardButton.removeEventListener('click',onBoard);filters.removeEventListener('input',input);filters.removeEventListener('change',input);filters.removeEventListener('submit',submit);reset.removeEventListener('click',onReset);previous.removeEventListener('click',onPrev);next.removeEventListener('click',onNext);retry.removeEventListener('click',onRetry);if(mounted.get(root)===instance)mounted.delete(root);}};
    mounted.set(root,instance);update(controller.getState());controller.load();return instance;
}
