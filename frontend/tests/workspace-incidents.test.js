import test from 'node:test';
import assert from 'node:assert/strict';
import { INCIDENT_STATUS, INCIDENT_PRIORITY, isIncidentTransitionAllowed, incidentLabel, normalizeIncidentsSnapshot, incidentIndicators, filterIncidents, paginateIncidents } from '../assets/js/modules/workspace/incidents-model.js';
import { createDemoIncidents, createDemoIncidentsProvider } from '../assets/js/modules/workspace/incidents-provider.js';
import { createIncidentsController } from '../assets/js/modules/workspace/incidents-controller.js';

test('Demo model contains deterministic fictional contract and independent copies', () => {
    const a=createDemoIncidents(),b=createDemoIncidents(); assert.equal(a.length,26);assert.deepEqual(a,b);a[0].assignees.push('modified');assert.notDeepEqual(a,b);
    for (const key of ['id','code','title','description','center','department','area','line','date','time','shift','category','priority','status','reporter','assignees','events','attachments','operationalImpact','downtimeMinutes','resolution']) assert.ok(Object.hasOwn(a[0],key));
});
test('Transition rules include ordinary flow, reopen and controlled cancellation', () => {
    for (const [from,to] of [['open','assigned'],['assigned','in_progress'],['in_progress','resolved'],['resolved','closed'],['resolved','in_progress'],['open','cancelled'],['assigned','cancelled'],['in_progress','cancelled']]) assert.equal(isIncidentTransitionAllowed(from,to),true);
    for (const [from,to] of [['open','closed'],['closed','open'],['cancelled','open'],['resolved','cancelled'],['constructor','open']]) assert.equal(isIncidentTransitionAllowed(from,to),false);
    assert.equal(Object.keys(INCIDENT_STATUS).length,6);assert.equal(Object.keys(INCIDENT_PRIORITY).length,4);assert.equal(incidentLabel(INCIDENT_PRIORITY,'critical'),'Crítica');assert.equal(incidentLabel(INCIDENT_PRIORITY,'constructor'),'No disponible');
});
test('Indicators reflect same data and unknowns do not become zero', () => {
    const data=[{status:'open',priority:'critical'},{status:'in_progress',priority:'medium'},{status:'resolved',priority:'low'}];
    assert.deepEqual(incidentIndicators(data),{open:1,in_progress:1,resolved:1,critical:1}); assert.equal(incidentIndicators(null),null);
    assert.deepEqual(incidentIndicators([{status:'?',priority:'?'}]),{open:null,in_progress:null,resolved:null,critical:null});
});
test('Search normalizes accents and case; filters combine and sort deterministically', () => {
    const data=[{id:'2',code:'Z',title:'Revisión ÁREA',department:'A',status:'open',priority:'high',category:'Proceso',shift:'night',date:'2026-01-02'}, {id:'1',code:'A',title:'Revision area',department:'A',status:'open',priority:'high',category:'Proceso',shift:'night',date:'2026-01-02'}, {id:'3',code:'Q',title:'Otra',department:'B',status:'closed',priority:'low',category:'Equipo',shift:'morning',date:'2026-01-03'}];
    const result=filterIncidents(data,{query:'REVISIÓN area',department:'A',status:'open',priority:'high',category:'Proceso',shift:'night'});assert.deepEqual(result.map(x=>x.id),['1','2']);assert.deepEqual(filterIncidents(data,{query:'q'}).map(x=>x.id),['3']);assert.equal(filterIncidents(data,{status:'open',department:'B'}).length,0);assert.equal(data[0].id,'2');
});
test('Pagination uses twenty items and clamps invalid pages', () => {
    const data=createDemoIncidents();assert.deepEqual([paginateIncidents(data,1).items.length,paginateIncidents(data,2).items.length],[20,6]);assert.equal(paginateIncidents(data,999).page,2);assert.equal(paginateIncidents([],0).page,1);
});
test('Snapshot distinguishes empty, unavailable, incomplete and invalid metadata', async () => {
    assert.equal(normalizeIncidentsSnapshot(await createDemoIncidentsProvider({scenario:'empty',profile:'administrator'}).load()).status,'empty');
    assert.equal(normalizeIncidentsSnapshot(await createDemoIncidentsProvider({scenario:'partial',profile:'administrator'}).load()).incidents,null);
    const source=await createDemoIncidentsProvider({profile:'administrator'}).load();const normalized=normalizeIncidentsSnapshot(source);normalized.incidents[0].title='changed';assert.notEqual(source.incidents[0].title,'changed');
    assert.equal(normalizeIncidentsSnapshot({...source,incidents:[{status:'open'}]}).status,'partial');assert.throws(()=>normalizeIncidentsSnapshot({...source,timeZone:'UTC'}));
});
test('Controller supports retry, filters, latest request and cleanup', async () => {
    let resolve; let calls=0; const snapshot=await createDemoIncidentsProvider({profile:'administrator'}).load();const states=[];
    const provider={load(){calls++;if(calls===1)return Promise.reject(Error('fail'));if(calls===2)return new Promise(r=>resolve=r);return Promise.resolve(snapshot);}};
    const c=createIncidentsController(provider,s=>states.push(s.status)); assert.equal(await c.load(),false);assert.equal(c.getState().status,'error'); const old=c.load();assert.equal(await c.load(),true);resolve(snapshot);assert.equal(await old,false);
    c.setFilter('query','demo');assert.equal(c.getState().filters.query,'demo');c.setPage(2);c.reset();assert.equal(c.getState().page,1);c.destroy();assert.equal(await c.load(),false);assert.deepEqual(states.slice(0,5),['loading','error','loading','loading','available']);
});

test('Table renders dynamic values as text, never as markup', async () => {
    const {renderIncidentsTable}=await import('../assets/js/components/incidents.js');
    const previous=globalThis.document;
    class Node {constructor(tag){this.tag=tag;this.children=[];this.textContent='';}append(...children){this.children.push(...children);}}
    globalThis.document={createElement:tag=>new Node(tag)};
    try {const unsafe='<img src=x onerror=alert(1)>';const table=renderIncidentsTable([{code:unsafe,title:unsafe}]);const flatten=n=>[n,...n.children.flatMap(flatten)];const nodes=flatten(table);assert.equal(nodes.filter(n=>n.textContent===unsafe).length,2);assert.equal(nodes.some(n=>n.tag==='img'),false);} finally {globalThis.document=previous;}
});
