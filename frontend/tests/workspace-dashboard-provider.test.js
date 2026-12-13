import test from 'node:test';
import assert from 'node:assert/strict';
import { createDemoDashboardProvider, normalizeDashboardSnapshot, classifyDashboardSnapshot } from '../assets/js/modules/workspace/dashboard-provider.js';
import { createDashboardLoadController } from '../assets/js/modules/workspace/dashboard-load-controller.js';

const deferred = () => { let resolve, reject; const promise = new Promise((a,b) => {resolve=a; reject=b;}); return {promise,resolve,reject}; };
test('Demo provider scenarios distinguish empty, partial, errors and simulation', async () => {
    const ready = await createDemoDashboardProvider().load();
    assert.equal(classifyDashboardSnapshot(normalizeDashboardSnapshot(ready)), 'available');
    assert.equal(classifyDashboardSnapshot(normalizeDashboardSnapshot(await createDemoDashboardProvider({scenario:'empty'}).load())), 'empty');
    const partial = normalizeDashboardSnapshot(await createDemoDashboardProvider({scenario:'partial'}).load());
    assert.equal(classifyDashboardSnapshot(partial), 'partial'); assert.equal(partial.notifications, null);
    await assert.rejects(createDemoDashboardProvider({scenario:'error'}).load(), {kind:'demo-error'});
    await assert.rejects(createDemoDashboardProvider({scenario:'offline'}).load(), {kind:'demo-offline'});
});
test('Normalization validates origin, timezone, malformed collections and immutable input', async () => {
    const raw = await createDemoDashboardProvider().load();
    const copy = normalizeDashboardSnapshot(raw); copy.notifications[0].title='changed';
    assert.notEqual(raw.notifications[0].title, 'changed');
    assert.throws(() => normalizeDashboardSnapshot({...raw,timeZone:'UTC'}));
    assert.equal(normalizeDashboardSnapshot({...raw, notifications:[null]}).notifications, null);
    assert.equal(normalizeDashboardSnapshot({...raw, shifts:[{date:'bad'}]}).shifts, null);
    assert.equal(classifyDashboardSnapshot(normalizeDashboardSnapshot({...raw,notifications:[{id:'x'}]})), 'partial');
});
test('Latest concurrent request wins, retry works and destruction rejects late results', async () => {
    const queue = [deferred(), deferred(), deferred(), deferred()]; let index=0;
    const changes=[]; const controller=createDashboardLoadController({provider:{load:()=>queue[index++].promise},onChange:s=>changes.push(s)});
    const first=controller.load(), second=controller.load();
    const demo=await createDemoDashboardProvider().load();
    queue[1].resolve({...demo,source:'latest'}); assert.equal(await second,true);
    queue[0].resolve({...demo,source:'stale'}); assert.equal(await first,false);
    assert.equal(controller.getState().data.source,'latest');
    const failed=controller.load(); queue[2].reject(new Error('fail')); assert.equal(await failed,false);
    assert.equal(controller.getState().status,'error'); assert.equal(controller.getState().data.source,'latest');
    const retry=controller.load(); controller.destroy(); queue[3].resolve(demo); assert.equal(await retry,false);
    assert.equal(controller.getState().status,'loading');
    assert.deepEqual(changes.map(s=>s.status),['loading','loading','available','loading','error','loading']);
});
test('Offline requires explicit evidence; demo offline is labeled simulation', async () => {
    for (const [error,expected] of [[{kind:'offline'},'error'],[{kind:'offline',confirmed:true},'offline'],[{kind:'demo-offline'},'simulated-offline']]) {
        const c=createDashboardLoadController({provider:{load:async()=>{throw error;}},onChange:()=>{}});
        assert.equal(await c.load(),false); assert.equal(c.getState().status,expected);
    }
});

test('Retry after failure loads a fresh snapshot', async () => {
    let attempts=0; const snapshot=await createDemoDashboardProvider().load();
    const controller=createDashboardLoadController({provider:{ async load(){ if (++attempts === 1) throw Error('temporary'); return snapshot; } },onChange:()=>{}});
    assert.equal(await controller.load(), false); assert.equal(controller.getState().status,'error');
    assert.equal(await controller.load(), true); assert.equal(controller.getState().status,'available');
    const result=controller.getState(); result.data.notifications[0].read=true;
    assert.equal(controller.getState().data.notifications[0].read,false);
});
