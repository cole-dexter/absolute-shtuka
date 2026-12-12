// The two coefficients represent 2H and the incompatible adelic choice
// 2 in Z_2 and 0 at all odd primes. Each displayed modulus is at least 5.
const sequences = {
  mixed: j => 4 * (2*j + 1),
  two: j => 2 ** (j + 1),
  odd: j => 2*j + 1,
};

export function flowReading(mode, step) {
  const family = Object.hasOwn(sequences, mode) ? mode : 'mixed';
  const index = Number.isInteger(step) && step >= 2 && step <= 12 ? step : 2;
  const m = sequences[family](index);
  // Write m = b * 2^a. The mixed coefficient is 0 mod b and 2 mod 2^a.
  // In the mixed family 2b is exactly halfway around the circle.
  const other = family === 'two' ? 2 : family === 'odd' ? 0 : m / 2;
  return {family, index, m, global: 2, other};
}

function dial(value, m) {
  const angle = 2*Math.PI*value/m;
  const x = 80 + 60*Math.sin(angle), y = 80 - 60*Math.cos(angle);
  const arc = value ? '<path d="M80 20 A60 60 0 0 1 ' + x + ' ' + y + '" stroke-width="7"/>' : '';
  return `<svg aria-hidden="true" viewBox="0 0 160 160" fill="none" stroke="currentColor">
    <circle cx="80" cy="80" r="71" stroke-width="5" stroke-dasharray="1 9" pathLength="480" opacity=".40"/>
    <circle cx="80" cy="80" r="60" stroke-width="2" opacity=".23"/>
    <path d="M80 5V19 M80 141V150" stroke-width="2"/>
    ${arc}
    <circle cx="80" cy="20" r="4" fill="var(--surface)" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="6" fill="currentColor" stroke="var(--surface)" stroke-width="2"/>
    <text x="80" y="87" text-anchor="middle" font-size="23" fill="currentColor" stroke="none">${(value/m*100).toFixed(2)}%</text>
  </svg>`;
}

export function createMarkFlow(root) {
  const slider = root.querySelector('input');
  const buttons = root.querySelectorAll('[data-flow-family]');
  const level = root.querySelector('output');
  const readout = root.querySelector('.mf-reading');
  let mode = 'mixed';
  function render(data, user) {
    const {family, index, m, global, other} = data;
    mode = family;
    slider.value = index;
    slider.setAttribute('aria-valuetext', 'Level ' + m);
    level.textContent = 'm = ' + m;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.flowFamily === family)));
    for (const [key, value] of [['global', global], ['local', other]]) {
      root.querySelector('.mf-' + key + ' .mf-dial').innerHTML = dial(value, m);
      root.querySelector('.mf-' + key + ' .mf-turns').textContent =
        value === 0 ? '0 turns' : value + ' / ' + m + ' turns';
    }
    readout.textContent = family === 'mixed'
      ? `At level ${m}, the mixed coefficient is ${other}. It must be 2 modulo 4 and 0 modulo ${m/4}. That puts it exactly half a turn away, however large the odd factor gets.`
      : family === 'two'
        ? 'Both readings agree at every power of 2. Even checking all these levels would miss the conflict with the odd primes.'
        : 'At odd levels the mixed coefficient is zero. Both distances tend to zero here. Try a mixed level to see why that evidence is incomplete.';
    if (user) history.replaceState(history.state, '', '#research/continuity?' +
      new URLSearchParams({family, step: index}));
  }
  buttons.forEach(button => button.addEventListener('click', () =>
    render(flowReading(button.dataset.flowFamily, Number(slider.value)), true)));
  slider.addEventListener('input', () => render(flowReading(mode, Number(slider.value)), true));
  function show(query) {
    const params = new URLSearchParams(query);
    render(flowReading(params.get('family'), Number(params.get('step'))), false);
  }
  show('');
  return show;
}
