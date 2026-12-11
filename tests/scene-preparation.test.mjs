import assert from 'node:assert/strict';
import test from 'node:test';
import {createScenePreparation} from '../docs/scene-preparation.js';
import {buildWovenPortrait} from '../docs/geometry.js';

function harness() {
  const jobs = [];
  const preparation = createScenePreparation(() => {
    const worker = {
      postMessage(kind) { this.kind=kind; },
      terminate() { this.terminated=true; }
    };
    jobs.push(worker);
    return worker;
  });
  return {preparation, jobs};
}

test('requesting a warmed model shares the job and prevents speculative eviction', async () => {
  const {preparation,jobs} = harness();
  preparation.warm('unified');
  const pending = preparation.get('unified');
  preparation.warm('bare');
  assert.deepEqual(jobs.map(j=>j.kind), ['unified']);
  assert.equal(preparation.get('unified'), pending);
  const geometry = {};
  jobs[0].onmessage({data:{geometry, strokes:[], coordinates:new Float32Array()}});
  assert.equal(await pending, geometry);
  assert.equal(preparation.get('unified'), geometry);
  assert.ok(jobs[0].terminated);
  preparation.dispose();
});

test('interruptions and worker failures settle all waiters without reviving old scenes', async () => {
  const {preparation,jobs} = harness();
  const first = preparation.get('woven');
  const second = preparation.get('bare');
  assert.equal(await first, null);
  assert.ok(jobs[0].terminated);
  jobs[0].onmessage({data:{geometry:{stale:true}}});
  preparation.dispose();
  assert.equal(await second, null);
  const next = preparation.get('bare');
  jobs[2].onerror();
  assert.equal(await next, null);
  assert.equal(preparation.get('bare'), null);
  assert.ok(jobs[2].terminated);
  const restricted = createScenePreparation(() => { throw new Error('Worker disabled'); });
  assert.equal(restricted.get('woven'), null);
});

async function workerModels(t){
  const {preparation,jobs}=harness();
  const previous=Object.getOwnPropertyDescriptor(globalThis,'self');
  const scope={postMessage(message,transfer){
    assert.equal(transfer.length,5);
    jobs.at(-1).onmessage({data:structuredClone(message,{transfer})});
  }};
  Object.defineProperty(globalThis,'self',{value:scope,configurable:true});
  t.after(()=>{
    if(previous)Object.defineProperty(globalThis,'self',previous);
    else delete globalThis.self;
    preparation.dispose();
  });
  // A static worker entry installs one message handler per module instance.
  // Use the same installed dispatcher, with this test's fresh transport.
  if(!workerHandler){
    await import('../docs/scene-worker.js');
    workerHandler=scope.onmessage;
  }
  return async kind=>{
    const pending=preparation.get(kind);
    await workerHandler({data:kind});
    return pending;
  };
}
let workerHandler;

test('worker transfers the woven example and its exact path order for the canvas fallback',async t=>{
  const load=await workerModels(t),prepared=await load('woven');
  const direct = buildWovenPortrait();
  assert.deepEqual(prepared.positions, direct.positions);
  assert.deepEqual(prepared.indices, direct.indices);
  assert.deepEqual(prepared.anchors, direct.anchors);
  assert.equal(typeof Object.getOwnPropertyDescriptor(prepared, 'paths').get, 'function');
  const paths = prepared.paths;
  assert.equal(paths.length, direct.paths.length);
  for (const [i,path] of paths.entries()) {
    const source = direct.paths[i];
    assert.deepEqual(path.color, source.color);
    assert.equal(path.radius, source.radius);
    assert.equal(path.closed, source.closed);
    assert.equal(path.points.length, source.points.length);
    assert.deepEqual(path.points[0], source.points[0].map(Math.fround));
    assert.deepEqual(path.points.at(-1), source.points.at(-1).map(Math.fround));
  }
  assert.equal(prepared.paths, paths);
});

test('worker preparation preserves named assembly sites and their physical correspondence',async t=>{
  const load=await workerModels(t);
  const open=await load('unified'), bare=await load('bare');
  assert.deepEqual(open.portraitSites.map(s=>s.id).sort(),['A','B','C']);
  assert.deepEqual(bare.portraitSites.map(s=>s.id).sort(),['A','B','C']);
  assert.ok(open.portraitWeave.rows>0 && bare.portraitGrid.vertices instanceof Int32Array);
  const {createAssemblyGeometry}=await import('../docs/assembly-geometry.js');
  const mid=createAssemblyGeometry(open,bare).sample(.56);
  assert.ok(mid.positions.every(Number.isFinite));
  assert.ok(mid.assemblyWire.positions.every(Number.isFinite));
});
