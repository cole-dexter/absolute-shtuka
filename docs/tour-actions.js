// Run the same experiments as the manual controls, so the mesh, numbers and
// selection stay in agreement when a visitor leaves a lesson halfway through.
const byId = id => document.getElementById(id);
const read = id => byId(id).textContent.trim();

function setField(field, value, event) {
  if (field.value === String(value)) return;
  field.value = String(value);
  field.dispatchEvent(new Event(event, {bubbles: true}));
}

function setValue(id, value, event = 'change') {
  setField(byId(id), value, event);
}

function check(field, value) {
  if (field.checked === value) return;
  field.checked = value;
  field.dispatchEvent(new Event('change', {bubbles: true}));
}

function wait(ms, signal) {
  if (signal.aborted || ms === 0) return Promise.resolve();
  return new Promise(resolve => {
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', finish);
      resolve();
    };
    const timer = setTimeout(finish, ms);
    signal.addEventListener('abort', finish, {once: true});
  });
}

// These sliders regenerate the mesh. Sample the current time at most 24 times
// per second, so a slow frame skips ahead instead of queuing expensive renders.
function animateRange(field, end, duration, signal, reducedMotion) {
  if (signal.aborted) return Promise.resolve();
  const start = Number(field.value);
  if (reducedMotion || start === end || typeof requestAnimationFrame !== 'function') {
    setField(field, end, 'input');
    return Promise.resolve();
  }
  const step = Number(field.step) || 1;
  const min = Number(field.min) || 0;
  return new Promise(resolve => {
    let frame, started, lastSample = -1;
    function finish() {
      cancelAnimationFrame(frame);
      signal.removeEventListener('abort', finish);
      resolve();
    }
    function draw(now) {
      started ??= now;
      const elapsed = now - started;
      if (elapsed >= duration) {
        setField(field, end, 'input');
        finish();
        return;
      }
      const sample = Math.floor(elapsed * 24 / 1000);
      if (sample !== lastSample) {
        lastSample = sample;
        const p = elapsed / duration;
        const eased = p*p*(3 - 2*p);
        const value = min + step * Math.round((start + (end-start)*eased - min) / step);
        setField(field, value, 'input');
      }
      if (!signal.aborted) frame = requestAnimationFrame(draw);
    }
    signal.addEventListener('abort', finish, {once: true});
    frame = requestAnimationFrame(draw);
  });
}

export function createTourActions({selectSite, clearSelection, focusSite, setTurntable}) {
  let current = null;
  let ownsSwing = false;
  let ownsTurntable = false;

  function stopSwing() {
    if (ownsSwing && byId('swing-play').getAttribute('aria-pressed') === 'true') {
      byId('swing-play').click();
    }
    ownsSwing = false;
  }

  function stopTurntable() {
    if (ownsTurntable) setTurntable(false);
    ownsTurntable = false;
  }

  function cancel() {
    current?.abort();
    current = null;
    stopSwing();
    stopTurntable();
  }

  function setup(action) {
    if (action === 'transfer') {
      document.querySelector('#transfer-controls [data-setting="view"][value="pair"]').click();
      byId('tr-once').click();
    }
    if (action === 'cover') setValue('cover-turn', 0, 'input');
    if (action === 'unified') byId('unified-reset').click();
    if (['weave', 'shell'].includes(action)) {
      check(byId('prime-overlay-toggle'), false);
    }
    if (action === 'shell') document.querySelector('[data-shell-part="whole"]').click();
    if (['weave', 'multiplier', 'contacts'].includes(action)) {
      setValue('twist', 100, 'input');
      check(byId('trace'), true);
      check(byId('labels'), true);
    }
    if (['chart', 'fiber', 'swing'].includes(action)) {
      setValue('base-lambda', 0.5);
      if (action === 'swing') {
        if (byId('swing-play').getAttribute('aria-pressed') === 'true') byId('swing-play').click();
        setValue('swing-phase', 0, 'input');
      } else {
        setValue('base-chart', 'sphere');
      }
    }
    const comparison = ['loop', 'quotient', 'rulers', 'hodge', 'norms', 'frobenius', 'descent'].includes(action);
    if (comparison || ['multiplier', 'contacts', 'radical', 'truncate', 'euler'].includes(action)) {
      setValue('variant', 0);
    }
    if (action === 'contacts') {
      clearSelection?.();
      setValue('defect', 'contact');
    }
    if (['radical', 'truncate', 'euler'].includes(action)) {
      check(byId('include-seven'), false);
    }
    if (comparison) {
      byId('loop-clear').click();
      setValue('quotient-kernel', ['rulers', 'hodge', 'norms'].includes(action) ? 'imaginary' : 'original');
      setValue('probe-prime', 7);
      setValue('curve-twist', 1);
      byId('descent').open = action === 'descent';
      if (action === 'descent') {
        for (const input of byId('descent').querySelectorAll('input')) check(input, false);
      }
      if (action === 'hodge') setField(document.querySelector('.hodge-tilt input'), 0, 'input');
      if (action === 'norms') setField(document.querySelector('.isogeny-comparison select'), 'minimal', 'change');
    }
  }

  function prepare(stop) {
    cancel();
    setup(stop.action);
  }

  function inspect(index) {
    selectSite(index, false);
    focusSite?.(index);
  }

  function inspectPrime(prime) {
    const labels = Array.from(byId('sites').querySelectorAll('.sigil'), node => node.textContent);
    const index = labels.indexOf(String(prime));
    if (index >= 0) inspect(index);
  }

  async function demonstrate(stop, signal, reducedMotion, report, annotate) {
    const pause = ms => wait(reducedMotion ? 0 : ms, signal);
    switch (stop.action) {
      case 'cover': {
        report('Follow the three source points as their common image makes a full turn.');
        await pause(950);
        if (signal.aborted) return;
        annotate('turning');
        await animateRange(byId('cover-turn'),360,4200,signal,reducedMotion);
        if (signal.aborted) return;
        annotate('returned');
        return stop.result;
      }
      case 'transfer': {
        report('Counting both primes once gives a least multiplier of '+read('tr-cost')+'. At 181 the gold hand points to zero.');
        await pause(1600);
        if (signal.aborted) return;
        byId('tr-full').click();
        annotate('layer');
        return stop.result;
      }
      case 'bare': {
        if (reducedMotion) return stop.result;
        report('Watch how the surface folds around each opening as the body turns.');
        ownsTurntable = true;
        setTurntable(true);
        await pause(6000);
        if (!signal.aborted) return stop.result;
        return;
      }
      case 'unified': {
        const links = byId('unified-conjecture');
        check(links, false);
        report('The proposed links are hidden. Follow the solid path from the arithmetic example to its torus at λ = 3/128.');
        await pause(2100);
        if (signal.aborted) return;
        annotate('turning');
        report('Watch the torus while the rest of the scene stays still. The control turns its embedding in four dimensions before projecting it into three.');
        await animateRange(byId('unified-angle'), 60, 1500, signal, reducedMotion);
        if (signal.aborted) return;
        await pause(900);
        if (signal.aborted) return;
        check(links, true);
        annotate('links');
        return 'The 4D view has turned '+byId('unified-angle').value+'°. The torus still has λ = 3/128. The dashed strands return, showing where a common comparison would have to explain the connections.';
      }
      case 'weave': {
        await animateRange(byId('twist'), 20, 1400, signal, reducedMotion);
        if (signal.aborted) return;
        annotate('turned');
        return 'Visual twist '+read('twistval')+'. All three marks are still attached to the fabric.';
      }
      case 'shell': {
        document.querySelector('[data-shell-part="weave"]').click();
        report('Start where the copper thread touches the blue-green weave.');
        // Give each static annotation reading time, including with reduced motion.
        await wait(1900,signal);
        if (signal.aborted) return;
        document.querySelector('[data-shell-part="contact"]').click();
        annotate('thread');
        report('The bright copper strand runs from the weave toward the blue shell.');
        await wait(1900,signal);
        if (signal.aborted) return;
        inspect(0);
        annotate('ring');
        return 'The copper thread ends at ring A. The ring locates a possible change. In the classical example, a marked place has a computable change, such as a simple zero at t = 0.';
      }
      case 'chart':
        setValue('base-chart', 'plane');
        annotate('plane');
        return 'Now using the complex plane. The same gold point still selects λ = 1/2, and infinity is indicated by an arrow.';
      case 'fiber': {
        const values = byId('base-values');
        const before = values.lastElementChild.lastElementChild.textContent;
        setValue('base-lambda', 0.125);
        annotate('changed');
        const after = values.lastElementChild.lastElementChild.textContent;
        return 'Changing λ from 1/2 to 1/8 changes the period ratio from '+before.replace('τ ≈ ', '')+' to '+after.replace('τ ≈ ', '')+'.';
      }
      case 'leg':
        inspect(2);
        return read('detail');
      case 'multiplier':
        setValue('variant', 1);
        annotate('changed');
        return 'At t = 2 the value changes from 2 to 4 in 𝔽₅. The orders at the three marked places are still +1, +1 and −2.';
      case 'swing': {
        const period = byId('base-values').firstElementChild.lastElementChild.textContent;
        annotate('oval');
        if (reducedMotion) {
          setValue('swing-phase', 45, 'input');
          const point = byId('base-values').lastElementChild.lastElementChild.textContent;
          return 'At phase 45° the coupled curve point is '+point+'. The predicted full swing period is '+period+'.';
        }
        report('Follow the bob and the gold point through one full swing.');
        ownsSwing = true;
        byId('swing-play').click();
        await pause(parseFloat(period)*1000);
        if (signal.aborted) return;
        stopSwing();
        return 'A full swing takes about '+period+'. The point on the curve goes around its oval twice.';
      }
      case 'contacts': {
        inspectPrime(2);
        report('At 2 the denominator 128 = 2⁷ gives a contact of depth 7.');
        await pause(900);
        if (signal.aborted) return;
        clearSelection?.();
        setValue('defect', 'j');
        inspectPrime(2);
        annotate('pole');
        return 'At prime 2 the depth is 7. Switching the branch measurement gives a pole of order 6 for j.';
      }
      case 'radical':
        inspectPrime(5);
        return read('detail')+' The three distinct primes give 2 × 3 × 5 = 30.';
      case 'truncate':
        inspectPrime(5);
        report('Read the three fine hoops at 5. The full term is 3 log 5.');
        await wait(1700,signal);
        if (signal.aborted) return;
        annotate('counted');
        return read('detail');
      case 'euler':
        check(byId('include-seven'), true);
        // Rebuilding geometry adds the fourth site on the next render frame.
        await wait(32, signal);
        if (signal.aborted) return;
        inspectPrime(7);
        annotate('seven');
        return read('detail');
      case 'loop': {
        for (const loop of ['zero', 'one', 'infinity']) {
          document.querySelector('[data-loop="'+loop+'"]').click();
          annotate({zero:'aroundZero', one:'aroundOne', infinity:'returned'}[loop]);
          report(read('loop-path')+' · gold cycle '+read('class-value'));
          if (loop !== 'infinity') await pause(1000);
          if (signal.aborted) return;
        }
        return 'After 0 → 1 → ∞ the cycle is back at '+read('class-value')+'. The full transport matrix is the identity.';
      }
      case 'quotient':
        setValue('quotient-kernel', 'imaginary');
        annotate('image');
        return 'Gold image class '+read('class-value')+'. The B cycle winds three times around its image. On this branch λ′ = 27/32.';
      case 'hodge': {
        const slider = document.querySelector('.hodge-tilt input');
        report('At zero tangent both first-order changes vanish. Watch each gold line as its base tangent grows to one local tick.');
        await animateRange(slider, Number(slider.max), 1600, signal, reducedMotion);
        if (signal.aborted) return;
        annotate('moved');
        return stop.result;
      }
      case 'norms': {
        report('In integral units the pullback factor is 3. The target-to-source complex area ratio is also 3.');
        await pause(1700);
        if (signal.aborted) return;
        setField(document.querySelector('.isogeny-comparison select'), 'legendre', 'change');
        annotate('equation');
        return stop.result;
      }
      case 'frobenius': {
        const before = read('point-count'), trace = read('frob-trace');
        report('At 7 the original curve has '+before+' points and Frobenius trace '+trace+'.');
        await pause(950);
        if (signal.aborted) return;
        setValue('curve-twist', -1);
        annotate('twisted');
        return 'At 7 the point count changes from '+before+' to '+read('point-count')+'. The Frobenius trace, 7 + 1 minus the count, changes from '+trace+' to '+read('frob-trace')+'. The complex torus keeps its shape.';
      }
      case 'descent': {
        for (const probe of byId('descent').querySelectorAll('input')) {
          check(probe, true);
          annotate(probe.value === '31' ? 'identified' : 'candidates');
          report('After the probe at '+probe.value+', '+read('descent-count')+' candidates survive.');
          if (probe.value !== '31') await pause(800);
          if (signal.aborted) return;
        }
        return 'The four simulated traces identify one twist from the 16 candidates. '+read('survivors')+'.';
      }
    }
  }

  async function run(stop, {signal, reducedMotion = false, onReading = () => {}, onAnnotation = () => {}} = {}) {
    cancel();
    if (signal?.aborted) return;
    const session = new AbortController();
    current = session;
    const abort = () => session.abort();
    signal?.addEventListener('abort', abort, {once: true});
    try {
      setup(stop.action);
      const annotate = phase => {
        if (!session.signal.aborted) onAnnotation(phase);
      };
      annotate('start');
      return await demonstrate(stop, session.signal, reducedMotion, text => {
        if (!session.signal.aborted) onReading(text);
      }, annotate);
    } finally {
      signal?.removeEventListener('abort', abort);
      if (current === session) {
        current = null;
        stopSwing();
        stopTurntable();
      }
    }
  }

  return {prepare, run, cancel};
}
