import {unifiedStations} from './unified-model.js';

export function readUnifiedRoute(station, query = '') {
  const params = new URLSearchParams(query);
  const angle = Number(params.get('angle'));
  return {
    selected: unifiedStations.some(item => item.id === station) ? station : 'whole',
    angle: Number.isFinite(angle) ? Math.max(0, Math.min(90, Math.round(angle))) : 0,
    showConjecture: params.get('links') !== 'off'
  };
}

export function unifiedHash({selected, angle, showConjecture}) {
  const params = new URLSearchParams();
  if (angle) params.set('angle', String(angle));
  if (!showConjecture) params.set('links', 'off');
  const suffix = params.toString();
  return '#unified' + (selected === 'whole' ? '' : '/' + selected) + (suffix ? '?' + suffix : '');
}
