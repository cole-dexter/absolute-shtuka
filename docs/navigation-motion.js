// The route and its controls commit synchronously. Animate only the incoming
// text once the calls that update a scene have settled in the same frame.
export function createNavigationMotion() {
  const byId = id => document.getElementById(id);
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Map();
  let frame = null;
  let previous = null;
  let pageLink = null;

  function rememberPageLink(event) {
    pageLink = null;
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const hash = link.getAttribute('href');
    if (!/^#(research|observatory|base|principles|classical|arithmetic|comparison|correspondence|transfer|unified)(?:$|[/?])/.test(hash)) return;
    const page = /^#research(?:$|[/?])/.test(hash) ? 'research' : 'observatory';
    // Links below a sculpture also need to reveal the incoming model. Within
    // research, let the notes index position the requested section instead.
    if (window.location.hash === hash || (page === 'research' && !byId(page).hidden)) return;
    const intent = {hash, page, link, focus:document.activeElement};
    pageLink = intent;
    // Default anchor navigation updates the fragment in this task. A link
    // canceled later in the event chain must not be reused on Back/Forward.
    window.setTimeout(() => {
      if (pageLink === intent && window.location.hash !== hash) pageLink = null;
    }, 0);
  }

  function orientPage(page) {
    const intent = pageLink;
    pageLink = null;
    if (!intent || intent.page !== page || window.location.hash !== intent.hash) return;
    const main = byId(page), heading = main.querySelector('h1');
    const active = document.activeElement;
    if (active && active !== document.body && active !== main && active !== intent.link && active !== intent.focus) return;
    const experiment = {
      '#research/height': '#height-window > details > summary',
      '#research/nodes': '#node-heading',
      '#research/isogenies': '#prime-check-heading',
      '#research/fields': '#field-heading',
      '#observatory/local': '#local-leg > summary',
      '#comparison/hodge': '.hodge-tilt > summary',
      '#comparison/norms': '.isogeny-comparison > summary'
    }[intent.hash.split('?')[0]];
    if (experiment) {
      const summary = main.querySelector(experiment);
      if (summary) {
        summary.focus({preventScroll:true});
        return;
      }
    }
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    const rect = heading.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) return;
    // Across a long document, start the incoming page at its heading. For a
    // nearby heading a short native scroll keeps the movement continuous.
    const smooth = !preference.matches && Math.abs(rect.top) < window.innerHeight;
    window.scrollTo({top:0,behavior:smooth ? 'smooth' : 'auto'});
  }

  function state() {
    if (!byId('research').hidden) return {page:'research'};
    const mode = byId('mode').value;
    let scene = mode;
    if (mode === 'base' || mode === 'principles') {
      const group = mode === 'base' ? 'base-scene' : 'prime-lens';
      scene += '/' + (document.querySelector(`input[name="${group}"]:checked`)?.value || '');
    } else if (mode === 'unified' && byId('unified-panel').classList.contains('is-bare')) {
      scene += '/bare';
    }
    const reading = mode === 'unified' ? byId('unified-station').value
      : byId('detail').hidden ? '' : byId('detail').textContent;
    return {page:'observatory', scene, reading, title:byId('viewer-title').textContent,
      intro:byId('intro').textContent, shell:byId('shell-reading').textContent,
      formula:byId('formula').textContent, foot:byId('foot').textContent};
  }

  function settle() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    for (const animation of animations.values()) animation.cancel();
    animations.clear();
    pageLink = null;
    previous = state();
  }

  function arrive(selector, duration, rise = 0) {
    const targets = [...document.querySelectorAll(selector)].filter(node => {
      if (!node.animate || node.closest('[hidden]')) return false;
      const rect = node.getBoundingClientRect();
      return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
    });
    for (const node of targets) {
      const running = animations.get(node);
      const current = running ? window.getComputedStyle(node) : null;
      const start = {opacity: current?.opacity ?? .46}, end = {opacity: 1};
      if (rise) {
        start.transform = current?.transform || 'translateY(' + rise + 'px)';
        end.transform = 'translateY(0)';
      }
      running?.cancel();
      const motion = node.animate([start, end], {duration, easing:'cubic-bezier(.2,.72,.25,1)'});
      animations.set(node, motion);
      const release = () => { if (animations.get(node) === motion) animations.delete(node); };
      motion.onfinish = motion.oncancel = release;
    }
  }

  function render() {
    frame = null;
    const before = previous;
    previous = state();
    if (pageLink && pageLink.hash !== window.location.hash) pageLink = null;
    if (pageLink && !document.hidden && previous.page === pageLink.page) orientPage(previous.page);
    if (!before || preference.matches || document.hidden) return;

    const pageChanged = previous.page !== before.page;
    const sceneChanged = previous.scene !== before.scene;
    if (pageChanged || sceneChanged) {
      for (const [node, animation] of animations) {
        if (node.closest('[hidden]')) {
          animation.cancel();
          animations.delete(node);
        }
      }
    }
    if (previous.page === 'research') {
      if (pageChanged) {
        arrive('#research .headrow', 260, 5);
        arrive('#research article > *, #research .sources > h2, #sources > a', 240);
      }
      return;
    }
    if (pageChanged || previous.title !== before.title) {
      arrive('#viewer-title, #viewer-summary', 240, 4);
    }
    if (pageChanged || sceneChanged) {
      arrive('#intro, #base-values, #unified-inspector .unified-reading, #shell-reading, #sites, #formula, #foot, #prime-results > h2', 210);
    } else {
      if (previous.reading !== before.reading) arrive('#detail, #unified-inspector .unified-reading', 165);
      if (previous.shell !== before.shell) arrive('#shell-reading', 165);
      if (previous.intro !== before.intro) arrive('#intro', 165);
      if (previous.formula !== before.formula) arrive('#formula', 165);
      if (previous.foot !== before.foot) arrive('#foot', 165);
    }
  }

  function update() {
    if (frame === null) frame = window.requestAnimationFrame(render);
  }
  preference.addEventListener('change', settle);
  document.addEventListener('click', rememberPageLink);
  document.addEventListener('visibilitychange', settle);
  window.addEventListener('pagehide', settle);
  return {update};
}
