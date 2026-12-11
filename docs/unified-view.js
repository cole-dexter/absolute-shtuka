import {unifiedOverview, unifiedStations} from './unified-model.js?v=accuracy-1';
import {unifiedHash} from './unified-route.js?v=accuracy-1';

export function createUnifiedView({onSelect, onChange, onReset, onCurrentView}) {
  const byId = id => document.getElementById(id);
  const panel = byId('unified-panel');
  const inspector = byId('unified-inspector');
  const sidebar = byId('unified-side');
  const viewport = byId('viewport');
  const picker = byId('unified-station');
  const angle = byId('unified-angle');
  const conjecture = byId('unified-conjecture');
  const compact = window.matchMedia('(max-width: 720px)');
  const explodedLink = byId('unified-exploded-link');
  const bareLink = byId('unified-bare-link');
  const stations = new Map([unifiedOverview, ...unifiedStations].map(station => [station.id, station]));

  for (const {name, id} of stations.values()) {
    picker.add(new Option(name, id));
  }

  function setStation(id) {
    const station = stations.get(id) || unifiedOverview;
    picker.value = station.id;
    syncExplodedLink();
    byId('unified-status').textContent = station.status;
    byId('unified-text').textContent = station.text;
    const links = station.links || [];
    byId('unified-links').replaceChildren(...links.map(({label, href}) => {
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      return link;
    }));
  }

  function setAngle(degrees) {
    const safeAngle = Number.isFinite(degrees) ? Math.max(0, Math.min(90, Math.round(degrees))) : 0;
    angle.value = String(safeAngle);
    syncExplodedLink();
    byId('unified-angle-value').textContent = safeAngle + '°';
    angle.setAttribute('aria-valuetext', safeAngle + ' degrees');
  }

  function settings() {
    return {angle: Number(angle.value), selected: picker.value, showConjecture: conjecture.checked};
  }
  function syncExplodedLink() {
    explodedLink.setAttribute('href', unifiedHash(settings()));
  }

  function setSettings({angle: degrees, selected, showConjecture}) {
    if (degrees !== undefined) setAngle(degrees);
    if (selected !== undefined) setStation(selected);
    if (showConjecture !== undefined) {
      conjecture.checked = showConjecture;
      syncExplodedLink();
    }
  }

  function reset() {
    setSettings({angle: 0, selected: 'whole', showConjecture: true});
  }

  // Keep the same live controls beside the scene on desktop, and with the
  // canvas on phones or in the expanded viewer. Moving them preserves state.
  function dockInspector() {
    if (panel.hidden || inspector.hidden) {
      sidebar.hidden = true;
      return;
    }
    const inline = compact.matches || viewport.classList.contains('expanded');
    const destination = inline ? panel : sidebar;
    if (inspector.parentElement !== destination) destination.append(inspector);
    sidebar.hidden = inline;
  }

  // A held cutaway can be between the two links even while its layout and URL
  // stay put. Only mark an endpoint when the surface actually reaches it.
  let marked = explodedLink;
  function markAssemblyPosition(position) {
    const current = position === 0 ? explodedLink : position === 1 ? bareLink : null;
    if (current === marked) return;
    marked?.removeAttribute('aria-current');
    if (current) current.setAttribute('aria-current', 'true');
    marked = current;
  }

  function show(visible, bare = false) {
    const entering = visible && panel.hidden;
    panel.hidden = !visible;
    panel.classList.toggle('is-bare', visible && bare);
    inspector.hidden = bare;
    byId('unified-legend').hidden = bare;
    syncExplodedLink();
    if (entering) markAssemblyPosition(bare ? 1 : 0);
    dockInspector();
  }

  // In manual mode, following the current view again should keep the camera
  // and station. In a tour, either link deliberately returns to manual viewing.
  for (const link of [explodedLink, bareLink]) {
    link.addEventListener('click', event => {
      if (link.getAttribute('href') !== location.hash || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onCurrentView?.(link === bareLink ? 1 : 0);
    });
  }
  picker.addEventListener('change', () => {
    setStation(picker.value);
    onSelect(picker.value);
  });
  angle.addEventListener('input', () => {
    setAngle(Number(angle.value));
    onChange();
  });
  conjecture.addEventListener('change', () => { syncExplodedLink(); onChange(); });
  byId('unified-reset').addEventListener('click', () => { reset(); onReset(); });
  compact.addEventListener('change', dockInspector);
  new MutationObserver(dockInspector).observe(viewport, {attributes: true, attributeFilter: ['class']});

  reset();
  return {show, markAssemblyPosition, settings, setSettings, setStation, setAngle, reset};
}
