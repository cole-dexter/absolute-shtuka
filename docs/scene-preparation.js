// Restore fallback paths only when a 2D renderer requests them. WebGL reads
// the four transferred mesh buffers and keeps the stroke coordinates packed.
function receive({geometry, strokes, coordinates}) {
  Object.defineProperty(geometry, 'paths', {configurable:true, get() {
    let offset = 0;
    const paths = strokes.map(({length, ...style}) => {
      const points = Array.from({length}, () => {
        const point = [coordinates[offset], coordinates[offset+1], coordinates[offset+2]];
        offset += 3;
        return point;
      });
      return {...style, points};
    });
    Object.defineProperty(geometry, 'paths', {value:paths});
    return paths;
  }});
  return geometry;
}

// A prepared scene uses a single slot, shared by a speculative warm-up and a
// visible request. Advancing to another heavy model retires superseded work.
export function createScenePreparation(createWorker = () =>
  new Worker(new URL('./scene-worker.js?v=accuracy-1', import.meta.url), {type:'module'})) {
  let current = null;
  let enabled = true;

  function clear() {
    const old = current;
    current = null;
    if (old?.worker) {
      old.worker.terminate();
      old.resolve(null);
    }
  }

  function request(kind, visible) {
    if (!enabled || !kind) return null;
    if (current?.kind === kind) {
      if (visible) current.visible = true;
      return current.geometry ?? current.pending;
    }
    if (!visible && current?.worker && current.visible) return null;
    clear();

    const job = {kind, visible};
    current = job;
    try {
      job.worker = createWorker();
      job.pending = new Promise(resolve => { job.resolve=resolve; });
      const fail = () => {
        if (current !== job) return;
        enabled = false;
        clear(); // Continue with the normal synchronous builder.
      };
      job.worker.onerror = fail;
      job.worker.onmessageerror = fail;
      job.worker.onmessage = ({data}) => {
        if (current !== job) return;
        if (!data?.geometry) { fail(); return; }
        job.geometry = receive(data);
        job.worker.terminate();
        job.worker = null;
        job.resolve(job.geometry);
        job.pending = job.resolve = null;
      };
      job.worker.postMessage(kind);
      return job.pending;
    } catch {
      // A static preview can be embedded under a worker-restricting policy.
      enabled = false;
      clear();
      return null;
    }
  }

  return {
    get:kind=>request(kind, true),
    warm(kind) { request(kind, false); },
    dispose:clear
  };
}
