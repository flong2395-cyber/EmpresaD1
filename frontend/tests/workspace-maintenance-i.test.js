import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoMaintenanceProvider,createDemoMaintenanceSnapshot} from '../assets/js/modules/workspace/maintenance-provider.js';
import {createMaintenanceController} from '../assets/js/modules/workspace/maintenance-controller.js';
import {maintenanceIndicators} from '../assets/js/modules/workspace/maintenance-model.js';
test('One provider synchronizes orders, indicators, history and profile-scoped snapshots',async()=>{
 const p=createDemoMaintenanceProvider({profile:'administrator'}),before=await p.load();
 let s=await p.createOrder({title:'Orden ficticia',description:'Revisión ficticia',assetId:'ASSET-DEMO-1',type:'corrective',priority:'high',responsibleIds:[],plannedStart:'2026-12-13',plannedEnd:'2026-12-14',breakdown:'Parada ficticia'});
 const id=s.orders.at(-1).id;assert.equal(maintenanceIndicators(s).openOrders,maintenanceIndicators(before).openOrders+1);
 s=await p.scheduleOrder(id,{technicianIds:['TEC-DEMO-1'],primary:'TEC-DEMO-1',shift:'night',start:'2026-12-13T22:00Z',end:'2026-12-14T01:00Z'});
 s=await p.transitionOrder(id,{to:'assigned'});assert.equal(s.orders.find(o=>o.id===id).primaryTechnicianId,'TEC-DEMO-1');assert.ok(s.history.some(e=>e.orderId===id&&e.type==='schedule'));
 p.setDemoProfile('department_manager');s=await p.load();assert.ok(s.assets.every(a=>a.department==='Mantenimiento'));assert.ok(!s.orders.some(o=>o.id===id));assert.ok(!s.history.some(e=>e.orderId===id));await assert.rejects(p.transitionOrder(id,{to:'in_progress'}),/perfil/);p.destroy();
});
test('Profile reset clears state and rejects a stale outstanding load',async()=>{
 let resolve;const snapshot=createDemoMaintenanceSnapshot(),p={load:()=>new Promise(r=>resolve=r)};const c=createMaintenanceController(p,()=>{});const pending=c.load();c.clearProfile();assert.equal(c.getState().data,null);assert.equal(c.getState().detailId,null);resolve(snapshot);assert.equal(await pending,false);assert.equal(c.getState().data,null);c.destroy();
});
