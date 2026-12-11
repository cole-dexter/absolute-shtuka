import test from 'node:test';
import assert from 'node:assert/strict';
import {createScenePresenter} from '../docs/scene-presenter.js';

function harness(t) {
  const previous = new Map();
  const frames = new Map();
  let id = 0;
  for (const [name, value] of Object.entries({
    requestAnimationFrame: cb => { frames.set(++id, cb); return id; },
    cancelAnimationFrame: key => frames.delete(key)
  })) {
    previous.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, {configurable:true,value});
  }
  t.after(() => {
    for(const [name,descriptor] of previous) {
      if(descriptor) Object.defineProperty(globalThis,name,descriptor);
      else delete globalThis[name];
    }
  });
  const log = [];
  const renderCommand=(kind,value,open,closed)=>{
    if(!open || !closed) return false;
    log.push([kind,value,open,closed]);
    return true;
  };
  const renderer = {
    scrubAssembly:(...args)=>renderCommand('seek',...args),
    playAssemblyTo:(...args)=>renderCommand('play',...args),
    pauseAssembly:()=>log.push(['hold']),
    setGeometry:(mesh, opts)=>log.push(['mesh',mesh,opts.keepCamera]),
    reset:()=>log.push(['reset']), guideTo:pose=>log.push(['guide',pose]),
    cancelGuide(){}, finishSceneTransition(){}
  };
  let descriptor;
  const workers=new Map();
  const prep={
    get:kind=>new Promise(resolve=>workers.set(kind,resolve)),
    dispose(){}, warm:kind=>log.push(['warm',kind])
  };
  const presenter=createScenePresenter(renderer,prep,()=>descriptor);
  function request(key,family,kind) {
    descriptor={key,family,kind,build:()=>key};
    presenter.redraw(false,true);
    const batch=[...frames.values()];
    frames.clear();
    batch.forEach(callback=>callback());
  }
  return {presenter,request,log,workers,renderer};
}

test('rapid chapter navigation commits only the latest mesh and its camera', async t=>{
  const {presenter,request,log,workers}=harness(t);
  request('pendulum','base');
  request('bare','unified','bare');
  presenter.guideTo({yaw:1});
  presenter.cancelGuide();
  request('quotient','comparison');
  presenter.guideTo({yaw:.2});
  workers.get('bare')('obsolete surface');
  await Promise.resolve();
  assert.deepEqual(log,[['mesh','pendulum',false],['mesh','quotient',false],['guide',{yaw:.2}]]);
});

test('defer the guide and speculative work until the intended scene is on screen', async t=>{
  const {presenter,request,log,workers}=harness(t);
  request('overview','unified','unified');
  presenter.guideTo({yaw:.3});
  presenter.warm('bare');
  assert.deepEqual(log,[]);
  workers.get('unified')('prepared surface');
  await Promise.resolve();
  assert.deepEqual(log,[['mesh','prepared surface',false],['guide',{yaw:.3}],['warm','bare']]);
  presenter.warm(null);
  request('overview','unified','unified');
  assert.equal(log.length,3);
  request('selected','unified');
  assert.deepEqual(log.at(-1),['mesh','selected',true]);
});

test('suspending a page drops queued frames, poses and late worker replies', async t=>{
  const {presenter,request,log,workers}=harness(t);
  request('bare','unified','bare');
  presenter.focus(2);
  presenter.suspend();
  workers.get('bare')(null);
  await Promise.resolve();
  assert.deepEqual(log,[]);
});

test('a visited default endpoint reverses immediately without another worker',async t=>{
  const {request,workers,log}=harness(t);
  request('unified','unified','unified');
  workers.get('unified')('open mesh');await Promise.resolve();
  request('unified/bare','bare','bare');
  workers.get('bare')('closed mesh');await Promise.resolve();
  workers.clear(); log.length=0;
  request('unified','unified','unified');
  assert.equal(workers.size,0);
  assert.deepEqual(log,[['mesh','open mesh',false]]);
  request('classical','classical');
  request('unified/bare','bare','bare');
  assert.ok(workers.has('bare'),'unrelated models release the pair of endpoints');
});

test('cold scrubbing from either endpoint commits only the latest requested fraction',async t=>{
  const {presenter,request,workers,log}=harness(t);
  request('unified/bare','bare','bare');
  presenter.scrubAssembly(.2);
  presenter.scrubAssembly(.713);
  assert.equal(presenter.assemblyPending,true);
  workers.get('bare')('actual bare');await Promise.resolve();
  assert.ok(workers.has('unified'));
  presenter.scrubAssembly(.625);
  workers.get('unified')('default open');await Promise.resolve();
  assert.deepEqual(log.at(-1),['seek',.625,'default open','actual bare']);
  assert.equal(presenter.assemblyPending,false);
  request('unified','unified',null); // a non-default rotation/lens
  presenter.playAssemblyTo(1);
  assert.deepEqual(log.at(-1),['play',1,'unified','actual bare']);
});

test('late preparation cannot resurrect a scrub after an unrelated chapter or research page',async t=>{
  const {presenter,request,workers,log}=harness(t);
  request('unified','unified','unified');
  workers.get('unified')('open'); await Promise.resolve();
  presenter.scrubAssembly(.5);
  request('classical','classical');
  workers.get('bare')('stale bare');await Promise.resolve();
  assert.equal(presenter.assemblyPending,false);
  assert.equal(log.some(entry=>entry[0]==='seek'),false);
});

test('Play and Pause during cold preparation keep the chosen starting position',async t=>{
  const {presenter,request,workers,log}=harness(t);
  request('unified','unified','unified');
  workers.get('unified')('open');await Promise.resolve();
  presenter.scrubAssembly(.253);
  presenter.playAssemblyTo(1);
  presenter.pauseAssembly();
  workers.get('bare')('closed');await Promise.resolve();
  assert.deepEqual(log.at(-1),['seek',.253,'open','closed']);
  assert.equal(log.some(entry=>entry[0]==='play'),false);
});

test('a held frame survives a cached browser page and is released on leaving the observatory',t=>{
  const {presenter,renderer}=harness(t);
  let finishes=0;
  renderer.holdingAssembly=true;
  renderer.finishSceneTransition=()=>{finishes++;};
  presenter.suspend({keepHeld:true});
  assert.equal(finishes,0);
  presenter.suspend();
  assert.equal(finishes,1);
});
