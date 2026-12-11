// Resolve geometry and its camera move together. A slow or superseded worker
// result must never replace a newer chapter, even when the visitor clicks Back.
export function createScenePresenter(renderer, preparation, describe, buildEndpoint) {
  let revision = 0, frame = 0, pending = false, resuming = false;
  let activeKey, activeFamily, activeKind, activeMesh, lastOpen;
  let manual=null, companion=null;
  let loadingKind = null, nextKind = null, guide = null;
  // Keep both visited assembly endpoints while viewing this pair. Reversing a
  // partially assembled surface should never wait for the worker to rebuild it.
  const endpoints = new Map();
  const unifiedKey = key => key === 'unified' || key === 'unified/bare';

  // The range can be touched before either mesh has arrived. Keep only the
  // latest requested position, sharing any in-flight preparation with navigation.
  function tryManual() {
    if(!manual || pending || activeKey!==manual.key) return;
    const apply=(open,closed)=>{
      if(manual.seek!==null && !renderer.scrubAssembly(manual.seek,open,closed)) return false;
      return manual.goal===null || renderer.playAssemblyTo(manual.goal,open,closed);
    };
    if(apply()) {manual=null;return;} // An assembly is already on screen.
    const open=lastOpen ?? endpoints.get('unified'), closed=endpoints.get('bare');
    const kind=open ? 'bare' : 'unified';
    if(open && closed) {
      apply(open,closed);
      manual=null;
      return;
    }
    if(companion?.kind===kind) return;
    const job={kind};
    companion=job;
    const resolve=prepared=>{
      if(companion!==job) return;
      companion=null;
      if(!manual || activeKey!==manual.key || !unifiedKey(activeKey)) return;
      const mesh=prepared ?? buildEndpoint?.(kind);
      if(!mesh) {manual=null;return;}
      endpoints.set(kind,mesh);
      if(kind==='unified') lastOpen=mesh;
      tryManual();
    };
    const prepared=preparation.get(kind);
    if(prepared && typeof prepared.then==='function') prepared.then(resolve,()=>resolve(null));
    else resolve(prepared);
  }
  function command(seek,goal) {
    if(resuming && !pending) return;
    const key=pending ? describe().key : activeKey;
    if(!unifiedKey(key)) return;
    // If Play follows a cold seek, begin at that requested fraction when the
    // second endpoint arrives. Pause can cancel playback while retaining the seek.
    manual={key,seek:seek ?? (manual?.key===key ? manual.seek : null),goal};
    tryManual();
  }

  function warmNext() {
    if (!pending && nextKind && nextKind !== activeKind && !endpoints.has(nextKind)) preparation.warm(nextKind);
  }

  function redraw(resetCamera = false, keepCamera = false) {
    const ticket = ++revision;
    pending = true;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      frame = 0;
      const scene = describe();
      if(manual && manual.key!==scene.key) {manual=null;companion=null;}
      if(!unifiedKey(scene.key)) {endpoints.clear();lastOpen=null;companion=null;}
      if (loadingKind && loadingKind !== scene.kind) preparation.dispose();
      loadingKind = null;
      function commit(prepared) {
        if (ticket !== revision) return;
        const mesh = prepared || scene.build();
        const sameFrame = activeFamily === scene.family;
        const reuse = activeMesh === mesh && activeKey === scene.key;
        activeKey = scene.key;
        activeFamily = scene.family;
        activeKind = scene.kind;
        activeMesh = scene.kind ? mesh : null;
        if (scene.kind && unifiedKey(scene.key)) endpoints.set(scene.kind, mesh);
        if (scene.key==='unified') lastOpen=mesh;
        if (!reuse) renderer.setGeometry(mesh, {sceneKey:scene.key, keepCamera:keepCamera && sameFrame, motion:!resuming});
        resuming = false;
        if (resetCamera === true && !renderer.assembling) renderer.reset();
        pending = false;
        loadingKind = null;
        if (guide) {
          renderer.guideTo(guide);
          guide = null;
        }
        tryManual();
        warmNext();
      }
      const prepared = scene.kind === activeKind && activeMesh ? activeMesh
        : scene.kind ? endpoints.get(scene.kind) ?? preparation.get(scene.kind) : null;
      if (prepared && typeof prepared.then === 'function') {
        loadingKind = scene.kind;
        prepared.then(commit, () => commit(null));
      } else commit(prepared);
    });
  }

  function cancelGuide() {
    guide = null;
    renderer.cancelGuide();
  }
  function suspend({keepHeld=false}={}) {
    ++revision;
    resuming = true;
    cancelAnimationFrame(frame);
    frame = 0;
    pending = false;
    loadingKind = nextKind = null;
    preparation.dispose();
    endpoints.clear();
    lastOpen=manual=companion=null;
    cancelGuide();
    if(!keepHeld || !renderer.holdingAssembly) renderer.finishSceneTransition();
  }
  return {
    redraw, cancelGuide, suspend,
    scrubAssembly(value) { if(Number.isFinite(value)) command(value,null); },
    playAssemblyTo(goal) { if(goal===0 || goal===1) command(null,goal); },
    pauseAssembly() {
      if(manual) {
        manual.goal=null;
        if(manual.seek===null) {manual=null;companion=null;}
      }
      renderer.pauseAssembly();
    },
    get assemblyPending(){return !!manual;},
    guideTo(pose = {}) {
      if (pending) guide = pose;
      else renderer.guideTo(pose);
    },
    focus(index) {
      if (pending) guide = {site:index};
      else renderer.focus(index);
    },
    warm(kind) {
      nextKind = kind;
      warmNext();
    },
    get key() { return activeKey; }
  };
}
