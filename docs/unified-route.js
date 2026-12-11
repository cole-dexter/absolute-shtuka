import {unifiedStations} from './unified-model.js?v=accuracy-1';

export function readUnifiedRoute(station, query = '') {
  const params = new URLSearchParams(query);
  const requested = params.get('assembly') ?? '';
  const percent = /^\d+(?:\.\d+)?$/.test(requested) ? Number(requested) : NaN;
  const held = percent <= 100 ? {assembly: percent} : {};
  if (station === 'bare') return {bare: true, ...held};
  const angle = Number(params.get('angle'));
  return {
    selected: unifiedStations.some(item => item.id === station) ? station : 'whole',
    angle: Number.isFinite(angle) ? Math.max(0, Math.min(90, Math.round(angle))) : 0,
    showConjecture: params.get('links') !== 'off',
    ...held
  };
}

export function unifiedHash({bare, selected, angle, showConjecture, assembly}) {
  const params = new URLSearchParams();
  if (!bare && angle) params.set('angle', String(angle));
  if (!bare && !showConjecture) params.set('links', 'off');
  if (Number.isFinite(assembly) && assembly >= 0 && assembly <= 100) params.set('assembly', String(assembly));
  const suffix = params.toString();
  const path = bare ? '#unified/bare' : selected && selected !== 'whole' ? '#unified/' + selected : '#unified';
  return path + (suffix ? '?' + suffix : '');
}
