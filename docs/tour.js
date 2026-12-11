// The guide has one browser history entry. Moving between stops updates it in place.
import {tourStops} from './tour-stops.js?v=accuracy-1';
import {annotationFor} from './tour-callouts.js?v=callouts-1';

const welcomeKey = 'shtuka-observatory.guide-seen.v1';
const tourRoute = /^#tour(?:\/([a-z0-9-]+))?\/?$/;
export const compactTourQuery = '(max-width: 820px), (max-width: 960px) and (max-height: 500px) and (pointer: coarse)';

function alreadyWelcomed() {
  try { return localStorage.getItem(welcomeKey) === 'yes'; }
  catch { return false; }
}

function rememberWelcome() {
  try { localStorage.setItem(welcomeKey, 'yes'); }
  catch { /* Private browsing and embedded pages can disable storage. */ }
}

function readingTime(text, minimum) {
  return Math.max(minimum, 1500 + text.trim().split(/\s+/).length * 340);
}

export function createTour({enterStop, runAction, leaveStop, getManualHash, onPause,
  compactLayout = window.matchMedia(compactTourQuery)}) {
  const byId = id => document.getElementById(id);
  const welcome = byId('tour-welcome');
  const panel = byId('tour-panel');
  const launcher = byId('tour-open');
  const picker = byId('tour-select');
  const progress = byId('tour-progress');
  const meter = byId('tour-meter');
  const navigation = byId('tour-navigation');
  const controls = byId('tour-controls');
  const copy = byId('tour-copy');
  const title = byId('tour-title');
  const cue = byId('tour-cue');
  const result = byId('tour-result');
  const play = byId('tour-play');
  const next = byId('tour-next');
  const back = byId('tour-back');
  const stage = byId('viewport');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let welcomed = alreadyWelcomed();
  let active = false;
  let index = 0;
  let playing = false;
  let timer = 0;
  let action = null;
  let demonstrated = false;
  let textMotion;
  let resultMotion;
  let panelMotion;
  const slots = new Map();

  const groups = new Map();
  for (const stop of tourStops) {
    if (!groups.has(stop.chapter)) {
      const group = document.createElement('optgroup');
      group.label = stop.chapter;
      groups.set(stop.chapter, group);
      picker.append(group);
    }
    groups.get(stop.chapter).append(new Option(stop.title, stop.id));
  }
  progress.max = tourStops.length;

  // The compact guide brings experiments into reach. Desktop keeps the workbench's own controls.
  function dockControls() {
    const shouldDock = active && compactLayout.matches;
    const focused = document.activeElement;
    const controlsParent = active && !compactLayout.matches ? panel : navigation;
    if (controls.parentElement !== controlsParent) controlsParent.append(controls);
    if (shouldDock && !slots.size) {
      const modelPicker = byId('mode').parentElement;
      for (const id of ['prime-lenses', 'base-scenes', 'tangent-rulers', 'unified-panel']) {
        const control = byId(id);
        const slot = document.createComment(id);
        control.before(slot);
        slots.set(control, slot);
        if (id === 'prime-lenses' || id === 'base-scenes') modelPicker.after(control);
        else panel.append(control);
      }
    } else if (!shouldDock && slots.size) {
      for (const [control, slot] of slots) {
        slot.replaceWith(control);
      }
      slots.clear();
    }
    if (focused && document.activeElement !== focused) focused.focus({preventScroll: true});
  }

  function reveal(element, shift) {
    if (motionPreference.matches || document.hidden) return;
    return element.animate?.([
      {opacity: .5, transform: 'translateX('+shift+'px)'},
      {opacity: 1, transform: 'translateX(0)'}
    ], {duration: 235, easing: 'cubic-bezier(.2,.75,.2,1)'});
  }

  function revealPanel(element) {
    if (motionPreference.matches || document.hidden) return;
    const rect=element.getBoundingClientRect();
    if (rect.top >= window.innerHeight || rect.bottom <= 0) return;
    // Only opacity changes on controls, so they keep their hit areas as they appear.
    return element.animate?.([{opacity:.68},{opacity:1}], {duration:180,easing:'ease-out'});
  }

  function scrollToGuide(fromUrl) {
    const top = stage.getBoundingClientRect().top;
    const navBottom = Math.max(navigation.getBoundingClientRect().bottom, controls.getBoundingClientRect().bottom);
    if (top < -8 || (top > 16 && navBottom > window.innerHeight - 8)) {
      stage.scrollIntoView({block: 'start', behavior: fromUrl || motionPreference.matches ? 'instant' : 'smooth'});
    }
  }

  function revealCueScene() {
    if (!compactLayout.matches || !annotationFor(tourStops[index].action)?.target) return;
    const canvas = byId('scene');
    const {top,bottom} = canvas.getBoundingClientRect();
    const viewportTop = window.visualViewport?.offsetTop ?? 0;
    const height = window.visualViewport?.height ?? window.innerHeight;
    const available = Math.min(height,bottom-top);
    const visible = Math.min(bottom,viewportTop+height) - Math.max(top,viewportTop);
    if (available > 0 && visible < available * 2/3) {
      canvas.scrollIntoView({block:'center', behavior:motionPreference.matches ? 'instant' : 'smooth'});
    }
  }

  function stopReadingMotion() {
    textMotion?.cancel();
    resultMotion?.cancel();
    panelMotion?.cancel();
  }

  function renderWelcome() {
    const home = ['', '#', '#observatory'].includes(location.hash);
    welcome.hidden = active || welcomed || !home;
  }

  function dismissWelcome() {
    welcomed = true;
    rememberWelcome();
    welcome.hidden = true;
  }

  function clearPlayback() {
    window.clearTimeout(timer);
    timer = 0;
  }

  function setPlaying(value) {
    playing = value;
    play.setAttribute('aria-pressed', String(value));
    play.textContent = value ? 'Pause' : 'Play tour';
  }

  function cancelAction() {
    action?.abort();
    action = null;
    cue.removeAttribute('aria-busy');
  }

  function pause() {
    clearPlayback();
    setPlaying(false);
    cancelAction();
    onPause?.();
  }

  // Preserve the final reading and leave Finish tour available when playback ends.
  function advancePlayback() {
    if (!playing || !active) return;
    if (index === tourStops.length - 1) {
      setPlaying(false);
    } else {
      showStop(index + 1);
    }
  }

  function schedulePlayback() {
    clearPlayback();
    if (!playing || !active || action || document.hidden) return;
    const stop = tourStops[index];
    if (demonstrated || !stop.action) {
      timer = window.setTimeout(advancePlayback, readingTime(result.textContent || stop.text, 5500));
    } else {
      timer = window.setTimeout(demonstrate, readingTime(stop.text, 5000));
    }
  }

  async function demonstrate() {
    clearPlayback();
    cancelAction();
    const stop = tourStops[index];
    const current = new AbortController();
    action = current;
    demonstrated = false;
    result.textContent = '';
    cue.setAttribute('aria-busy', 'true');
    const onReading = message => {
      if (action === current && !current.signal.aborted && typeof message === 'string') {
        if (result.textContent === message) return;
        result.textContent = message;
        resultMotion?.cancel();
        resultMotion = reveal(result, 0);
      }
    };
    try {
      const message = await runAction(stop, {
        signal: current.signal,
        reducedMotion: motionPreference.matches,
        onReading
      });
      if (current.signal.aborted || action !== current) return;
      onReading(message || result.textContent || stop.result);
      demonstrated = true;
    } catch (error) {
      if (current.signal.aborted || action !== current) return;
      setPlaying(false);
      onReading('The demonstration stopped. Try it again or continue to the next stop.');
      console.error('Tour demonstration failed', error);
    } finally {
      if (action === current) {
        action = null;
        cue.removeAttribute('aria-busy');
        schedulePlayback();
      }
    }
  }

  function showStop(target, {first = false, focus = false, push = false} = {}) {
    clearPlayback();
    cancelAction();
    stopReadingMotion();
    const previousStop = first ? null : tourStops[index];
    const direction = first ? 0 : Math.sign(target-index);
    if (previousStop) leaveStop(previousStop, {exiting: false, reason: 'step'});
    index = target;
    const stop = tourStops[index];
    demonstrated = false;
    enterStop(stop, {first, previousStop, nextStop: tourStops[index+1], direction, reducedMotion: motionPreference.matches});
    const hash = '#tour/' + stop.id;
    if (location.hash !== hash) {
      if (push) history.pushState(null, '', hash);
      else history.replaceState(null, '', hash);
    }
    picker.value = stop.id;
    progress.value = index + 1;
    meter.style.setProperty('--tour-complete', (index + 1) / tourStops.length);
    byId('tour-count').textContent = (index + 1) + ' of ' + tourStops.length;
    title.textContent = stop.title;
    byId('tour-text').textContent = stop.text;
    cue.hidden = !stop.action;
    cue.textContent = stop.cue || '';
    result.textContent = '';
    // Expanded or compact reading panels may have been scrolled at the last stop.
    if (panel.scrollTop) panel.scrollTop=0;
    const lastBack = index === 0 && document.activeElement === back;
    back.disabled = index === 0;
    next.textContent = index === tourStops.length - 1 ? 'Finish tour' : 'Next';
    if (direction) textMotion = reveal(copy, direction * 12);
    if (lastBack) next.focus({preventScroll: true});
    else if (focus) (playing ? play : next).focus({preventScroll: true});
    schedulePlayback();
  }

  function start(id, {fromUrl = false, autoplay = false} = {}) {
    const requested = id ? tourStops.findIndex(stop => stop.id === id) : index;
    const target = requested < 0 ? 0 : requested;
    if (active && target === index && !autoplay) return;
    const first = !active;
    if (!first && fromUrl) pause();
    dismissWelcome();
    active = true;
    panel.hidden = false;
    if (first) dockControls();
    setPlaying(autoplay && !motionPreference.matches && !document.hidden);
    showStop(target, {first, focus: !fromUrl, push: first && !fromUrl});
    if (first) {
      panelMotion = revealPanel(panel);
      scrollToGuide(fromUrl);
    }
  }

  function exit({reason = 'exit', updateUrl = true, focus = true} = {}) {
    if (!active) return;
    const stop = tourStops[index];
    pause();
    stopReadingMotion();
    active = false;
    leaveStop(stop, {exiting: true, reason});
    if (updateUrl && tourRoute.test(location.hash)) {
      history.replaceState(null, '', getManualHash?.() || stop.route);
    }
    if (reason === 'complete') index = 0;
    dockControls();
    panel.hidden = true;
    panelMotion = revealPanel(byId('mode').closest('aside'));
    if (focus) launcher.focus({preventScroll: true});
  }

  function handleRoute(hash) {
    const match = hash.match(tourRoute);
    if (match) {
      start(match[1] || tourStops[0].id, {fromUrl: true, autoplay: !match[1]});
      return true;
    }
    if (active) exit({reason: 'navigate', updateUrl: false, focus: false});
    renderWelcome();
    return false;
  }

  function manualStep(target) {
    pause();
    showStop(target);
  }

  byId('tour-start').addEventListener('click', () => start(tourStops[0].id, {autoplay: true}));
  launcher.addEventListener('click', () => start());
  byId('tour-skip').addEventListener('click', () => {
    dismissWelcome();
    launcher.focus({preventScroll: true});
  });
  byId('tour-exit').addEventListener('click', () => exit());
  back.addEventListener('click', () => {
    if (index > 0) manualStep(index - 1);
  });
  next.addEventListener('click', () => {
    if (index === tourStops.length - 1) exit({reason: 'complete'});
    else manualStep(index + 1);
  });
  picker.addEventListener('change', () => {
    const target = tourStops.findIndex(stop => stop.id === picker.value);
    if (target >= 0) manualStep(target);
  });
  play.addEventListener('click', () => {
    if (playing) pause();
    else {
      setPlaying(true);
      schedulePlayback();
    }
  });
  cue.addEventListener('click', () => {
    setPlaying(false);
    revealCueScene();
    demonstrate();
  });

  // Manual manipulation suspends the director without taking away the narration.
  const workbench = byId('observatory');
  function onManualInput(event) {
    if (active && event.isTrusted &&
        (!panel.contains(event.target) || event.target.closest('#tangent-rulers, #unified-panel'))) pause();
  }
  for (const type of ['pointerdown', 'wheel', 'keydown', 'input', 'change']) {
    workbench.addEventListener(type, onManualInput, {capture: true, passive: true});
  }
  document.addEventListener('keydown', event => {
    if (!active || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      exit();
    }
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && active) { stopReadingMotion(); pause(); }
  });
  window.addEventListener('pagehide', () => { if (active) pause(); });
  compactLayout.addEventListener('change', dockControls);
  motionPreference.addEventListener('change', () => {
    stopReadingMotion();
    if (active) pause();
  });

  setPlaying(false);
  renderWelcome();
  return {
    start, exit, pause, handleRoute,
    takeOver: () => exit({reason: 'manual', focus: false}),
    get active() { return active; }
  };
}
