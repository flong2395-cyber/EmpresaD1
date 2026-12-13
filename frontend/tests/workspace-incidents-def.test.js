import test from 'node:test';
import assert from 'node:assert/strict';
import { validateIncidentForm, validateIncidentOperation, incidentIndicators, filterIncidents } from '../assets/js/modules/workspace/incidents-model.js';
import { createDemoIncidentsProvider } from '../assets/js/modules/workspace/incidents-provider.js';
import { createIncidentsController } from '../assets/js/modules/workspace/incidents-controller.js';
const valid={title:'Incidencia demo',description:'Descripción de demostración',center:'Centro demo',department:'Producción',area:'Área demo',line:'Línea 1',date:'2026-12-13',time:'09:15',shift:'morning',category:'Proceso',priority:'high',operationalImpact:'unknown',interruption:'unknown',downtimeMinutes:'',reporter:'Informante ficticio'};
const provider=()=>createDemoIncidentsProvider({profile:'administrator',clock:()=>new Date('2026-12-13T10:00:00Z')});
test('Form validates required fields, civil dates, catalog and relationships, preserving zero',()=>{
    assert.equal(validateIncidentForm(valid).valid,true);assert.equal(validateIncidentForm({...valid,date:'2026-02-30'}).valid,false);assert.equal(validateIncidentForm({...valid,title:'a',department:'Real'}).valid,false);
    assert.equal(validateIncidentForm({...valid,interruption:'no',downtimeMinutes:'0'}).valid,false);assert.equal(validateIncidentForm({...valid,interruption:'yes',downtimeMinutes:'0'}).value.downtimeMinutes,0);
    assert.equal(validateIncidentForm({...valid,operationalImpact:'not_applicable',interruption:'yes'}).valid,false);assert.equal(validateIncidentForm({...valid,interruption:'yes',downtimeMinutes:''}).value.downtimeMinutes,null);
});
test('Create is demo, unique, starts open and writes initial event without mutation',async()=>{
    const p=provider(),first=await p.load();const a=await p.create(valid),b=await p.create(valid);assert.notEqual(a.id,b.id);assert.notEqual(a.code,b.code);assert.equal(a.status,'open');assert.equal(a.events[0].type,'created');assert.equal(a.events[0].actor,'Actor de demostración');assert.equal(first.incidents.length,26);assert.equal((await p.load()).incidents.length,28);
    await assert.rejects(p.create({...valid,title:''}));assert.equal((await p.load()).incidents.length,28);
});
test('Comments and transitions validate reasons, responsibility and immutable history',async()=>{
    const p=provider(),created=await p.create(valid);await assert.rejects(p.transition(created.id,{to:'assigned'}),/responsable/i);await assert.rejects(p.comment(created.id,{text:''}));
    const commented=await p.comment(created.id,{text:'Seguimiento demo'});assert.equal(commented.events.length,2);assert.equal(created.events.length,1);
    await assert.rejects(p.transition(created.id,{to:'closed'}));await assert.rejects(p.transition(created.id,{to:'cancelled',reason:''}));const cancelled=await p.transition(created.id,{to:'cancelled',reason:'Motivo demo'});assert.equal(cancelled.status,'cancelled');assert.equal(cancelled.events.length,3);await assert.rejects(p.transition(created.id,{to:'open'}));
});
test('Resolution and reopening require details and append distinct events',async()=>{
    const p=provider(),items=(await p.load()).incidents,item=items.find(v=>v.status==='in_progress');await assert.rejects(p.transition(item.id,{to:'resolved',reason:'x'}));
    const resolved=await p.transition(item.id,{to:'resolved',reason:'Reparación ficticia'});assert.equal(resolved.resolution.summary,'Reparación ficticia');await assert.rejects(p.transition(item.id,{to:'in_progress',reason:''}));const reopened=await p.transition(item.id,{to:'in_progress',reason:'Revisión adicional'});assert.equal(reopened.events.length,2);assert.equal(reopened.status,'in_progress');
});
test('Unavailable and incomplete records cannot be changed',async()=>{
    assert.match(validateIncidentOperation({status:'open'},'comment',{text:'hola'}),/historial/i);const p=createDemoIncidentsProvider({scenario:'partial',profile:'administrator'});await assert.rejects(p.create(valid),/disponibles/i);await assert.rejects(p.comment('bad',{text:'hola'}),/disponibles/i);
});
test('Controller shares snapshot across views, filters, indicators and preserves context',async()=>{
    const p=provider(),events=[];const c=createIncidentsController(p,s=>events.push(s));await c.load();c.setFilter('query','incidencia');c.setView('kanban');c.setPage(2);let state=c.getState();assert.equal(state.view,'kanban');assert.equal(state.page,2);const before=incidentIndicators(state.data.incidents).open;
    await c.create(valid);state=c.getState();assert.equal(state.filters.query,'incidencia');assert.equal(state.view,'kanban');assert.equal(state.page,2);assert.equal(incidentIndicators(state.data.incidents).open,before+1);assert.equal(filterIncidents(state.data.incidents,state.filters).some(i=>i.title===valid.title),true);
    const item=state.data.incidents.at(-1);c.openDetail(item.id);assert.equal(c.getState().detailId,item.id);c.closeDetail();state=c.getState();assert.equal(state.page,2);assert.equal(state.filters.query,'incidencia');c.destroy();
});
test('Operation errors leave snapshot unchanged and stale loads do not override mutations',async()=>{
    const p=provider();const c=createIncidentsController(p,()=>{});await c.load();const before=c.getState();await assert.rejects(c.create({...valid,title:'x'}));assert.deepEqual(c.getState(),before);c.destroy();await assert.rejects(c.create(valid),/disponible/i);
});
