// Resolve geometry and its camera move together. A slow or superseded worker
// result must never replace a newer chapter, even when the visitor clicks Back.
export function createScenePresenter(renderer, preparation, describe) {
  let revision = 0, frame = 0, pending = false;
  let activeKey, activeFamily, activeKind, activeMesh;
  let loadingKind = null, nextKind = null, guide = null;

  function warmNext() {
    if (!pending && nextKind && nextKind !== activeKind) preparation.warm(nextKind);
  }

  function redraw(resetCamera = false, keepCamera = false) {
    const ticket = ++revision;
    pending = true;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      frame = 0;
      const scene = describe();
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
        if (!reuse) renderer.setGeometry(mesh, {sceneKey:scene.key, keepCamera:keepCamera && sameFrame});
        if (resetCamera === true) renderer.reset();
        pending = false;
        loadingKind = null;
        if (guide) {
          renderer.guideTo(guide);
          guide = null;
        }
        warmNext();
      }
      const prepared = scene.kind === activeKind && activeMesh ? activeMesh
        : scene.kind ? preparation.get(scene.kind) : null;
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
  function suspend() {
    ++revision;
    cancelAnimationFrame(frame);
    frame = 0;
    pending = false;
    loadingKind = nextKind = null;
    preparation.dispose();
    cancelGuide();
    renderer.finishSceneTransition();
  }
  return {
    redraw, cancelGuide, suspend,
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
