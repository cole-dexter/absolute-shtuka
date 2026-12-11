import {unifiedOverview, unifiedStations} from './unified-model.js';

export function createUnifiedView({onSelect, onChange, onReset}) {
  const byId = id => document.getElementById(id);
  const panel = byId('unified-panel');
  const inspector = byId('unified-inspector');
  const sidebar = byId('unified-side');
  const viewport = byId('viewport');
  const picker = byId('unified-station');
  const angle = byId('unified-angle');
  const conjecture = byId('unified-conjecture');
  const compact = window.matchMedia('(max-width: 720px)');
  const stations = new Map([unifiedOverview, ...unifiedStations].map(station => [station.id, station]));

  for (const {name, id, pin} of stations.values()) {
    picker.add(new Option(pin ? pin + ' · ' + name : name, id));
  }

  function setStation(id) {
    const station = stations.get(id) || unifiedOverview;
    picker.value = station.id;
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
    byId('unified-angle-value').textContent = safeAngle + '°';
    angle.setAttribute('aria-valuetext', safeAngle + ' degrees');
  }

  function settings() {
    return {angle: Number(angle.value), selected: picker.value, showConjecture: conjecture.checked};
  }

  function setSettings({angle: degrees, selected, showConjecture}) {
    if (degrees !== undefined) setAngle(degrees);
    if (selected !== undefined) setStation(selected);
    if (showConjecture !== undefined) conjecture.checked = showConjecture;
  }

  function reset() {
    setSettings({angle: 0, selected: 'whole', showConjecture: true});
  }

  // Keep the same live controls beside the scene on desktop, and with the
  // canvas on phones or in the expanded viewer. Moving them preserves state.
  function dockInspector() {
    if (panel.hidden) return;
    const inline = compact.matches || viewport.classList.contains('expanded');
    const destination = inline ? panel : sidebar;
    if (inspector.parentElement !== destination) destination.append(inspector);
    sidebar.hidden = inline;
  }

  function show(visible) {
    panel.hidden = !visible;
    if (visible) dockInspector();
    else sidebar.hidden = true;
  }

  picker.addEventListener('change', () => {
    setStation(picker.value);
    onSelect(picker.value);
  });
  angle.addEventListener('input', () => {
    setAngle(Number(angle.value));
    onChange();
  });
  conjecture.addEventListener('change', onChange);
  byId('unified-reset').addEventListener('click', () => { reset(); onReset(); });
  compact.addEventListener('change', dockInspector);
  new MutationObserver(dockInspector).observe(viewport, {attributes: true, attributeFilter: ['class']});

  reset();
  return {show, settings, setSettings, setStation, setAngle, reset};
}
