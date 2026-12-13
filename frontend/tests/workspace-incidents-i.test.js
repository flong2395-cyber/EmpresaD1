import test from 'node:test';
import assert from 'node:assert/strict';
import {createDemoIncidentsProvider} from '../assets/js/modules/workspace/incidents-provider.js';
test('Proveedor demo deniega perfil ausente, desconocido y capacidades no concedidas',async()=>{
 const p=createDemoIncidentsProvider();await assert.rejects(p.load(),/perfil demo/);await assert.rejects(p.comment('DEMO-001',{text:'demo'}),/perfil demo/);p.setDemoProfile('inexistente');await assert.rejects(p.load(),/perfil demo/);
 p.setDemoProfile('auditor');const all=await p.load();assert.equal(all.incidents.length,26);await assert.rejects(p.comment('DEMO-001',{text:'demo'}),/perfil demo/);await assert.rejects(p.setAssignees('DEMO-001',{assignees:['Responsable demo A'],primary:'Responsable demo A'}),/perfil demo/);await assert.rejects(p.transition('DEMO-001',{to:'cancelled',reason:'motivo'}),/perfil demo/);
});
test('Proveedor demo limita consultas y mutaciones al departamento y capacidad',async()=>{
 const p=createDemoIncidentsProvider({profile:'supervisor'});const data=await p.load();assert.equal(data.incidents.length,13);assert.ok(data.incidents.every(i=>i.department==='Producción'));await assert.rejects(p.comment('DEMO-002',{text:'demo'}),/perfil demo/);await assert.rejects(p.create({department:'Mantenimiento'}),/perfil demo/);p.setDemoProfile('technician');assert.ok((await p.load()).incidents.every(i=>i.department==='Mantenimiento'));await assert.rejects(p.setAssignees('DEMO-002',{assignees:['Responsable demo C'],primary:'Responsable demo C'}),/perfil demo/);await assert.rejects(p.transition('DEMO-002',{to:'cancelled',reason:'motivo'}),/perfil demo/);
});
test('Perfiles demo tienen ámbitos y capacidades independientes',async()=>{
 const p=createDemoIncidentsProvider();for(const [profile,department] of [['employee','Producción'],['supervisor','Producción'],['department_manager','Mantenimiento'],['technician','Mantenimiento']]) {p.setDemoProfile(profile);assert.ok((await p.load()).incidents.every(i=>i.department===department));}for(const profile of ['management','administrator','auditor']) {p.setDemoProfile(profile);assert.equal((await p.load()).incidents.length,26);}p.setDemoProfile('employee');await assert.rejects(p.setAssignees('DEMO-001',{assignees:['Responsable demo A'],primary:'Responsable demo A'}));
});

test('Destruir proveedor impide consultas y creación posteriores',async()=>{const p=createDemoIncidentsProvider({profile:'administrator'});p.destroy();await assert.rejects(p.load(),/destruido/);await assert.rejects(p.create({department:'Producción'}),/destruido/);});
