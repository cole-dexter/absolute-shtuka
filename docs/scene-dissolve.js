// The live canvas keeps receiving input. This temporary, passive layer holds
// only the outgoing color buffer, so a second WebGL scene is never needed.
export function createSceneDissolve(canvas, onFinish) {
  const duration = 340;
  const host = canvas.ownerDocument?.defaultView;
  let layer = null;

  function finish() {
    if (!layer) return;
    const old = layer;
    layer = null;
    old.animation?.cancel();
    if (old.frame) host.cancelAnimationFrame(old.frame);
    old.image.remove();
    // Release the backing store promptly on devices with limited canvas memory.
    old.image.width = old.image.height = 1;
    onFinish?.();
  }

  function align() {
    if (!layer) return;
    const style = layer.image.style;
    style.left = canvas.offsetLeft + 'px';
    style.top = canvas.offsetTop + 'px';
    style.width = canvas.offsetWidth + 'px';
    style.height = canvas.offsetHeight + 'px';
  }

  function capture(surface, paintCurrent) {
    if (!canvas.offsetWidth || !canvas.offsetHeight) { finish(); return; }
    const image = canvas.ownerDocument.createElement('canvas');
    const scale = Math.min(1, 1280 / Math.max(surface.width, surface.height));
    image.width = Math.max(1, Math.round(surface.width * scale));
    image.height = Math.max(1, Math.round(surface.height * scale));
    const ctx = image.getContext('2d', {alpha:false});
    if (!ctx) { finish(); return; }
    // The browser may have discarded a presented WebGL framebuffer. Redraw
    // immediately before drawImage, in the same task and before its mesh changes.
    paintCurrent();
    try {
      ctx.drawImage(surface, 0, 0, image.width, image.height);
      if (layer) {
        ctx.globalAlpha = Number(host.getComputedStyle(layer.image).opacity);
        ctx.drawImage(layer.image, 0, 0, image.width, image.height);
      }
    } catch {
      finish();
      return;
    }
    finish();
    image.setAttribute('aria-hidden', 'true');
    image.className = 'scene-dissolve';
    image.style.cssText = 'position:absolute;inset:auto;pointer-events:none;object-fit:cover;z-index:0';
    surface.insertAdjacentElement('afterend', image);
    layer = {image, animation:null, frame:0, started:false};
    align();
  }

  function reveal() {
    if (!layer || layer.started) return;
    const current = layer;
    current.started = true;
    if (current.image.animate) {
      const animation = current.image.animate([{opacity:1}, {opacity:0}],
        {duration, easing:'cubic-bezier(.33,0,.67,1)', fill:'forwards'});
      current.animation = animation;
      animation.onfinish = () => { if (layer === current) finish(); };
    } else {
      const start = host.performance.now();
      const step = time => {
        if (layer !== current) return;
        const t = Math.min(1, Math.max(0, (time - start) / duration));
        if (t === 1) { finish(); return; }
        current.image.style.opacity = String(1 - t*t*(3-2*t));
        current.frame = host.requestAnimationFrame(step);
      };
      current.frame = host.requestAnimationFrame(step);
    }
  }
  return {capture, reveal, align, finish, get active() { return layer !== null; }};
}
