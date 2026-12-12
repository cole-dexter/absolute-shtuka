// STEPANOV-JETS.md (1) and (2), at 5. All displayed orders are below 5³.
export function derivativeRow(order) {
  if (!Number.isInteger(order) || order < 0 || order > 49) {
    throw new RangeError('The derivative order must be between 0 and 49.');
  }
  const fixed = order === 0 ? 0 : Math.floor((5*order - 1) / 24);
  const compatible = Math.floor(order / 5);
  const factorial = compatible + Math.floor(order / 25);
  return {fixed, compatible, adds: [fixed === factorial, compatible === factorial]};
}

export function createDerivativeTest(root) {
  const input = root.querySelector('input');
  const output = root.querySelector('output');
  const reading = root.querySelector('.dr-reading');
  const rows = Array.from({length: 50}, (_, i) => derivativeRow(i));
  const grids = Array.from(root.querySelectorAll('.dr-dots'), (grid, side) =>
    rows.map(row => {
      const dot = document.createElement('i');
      dot.classList.toggle('adds', row.adds[side]);
      grid.append(dot);
      return dot;
    }));
  const counts = root.querySelectorAll('.dr-count');
  function render(a) {
    input.value = a;
    output.textContent = a;
    const ranks = grids.map((dots, side) => {
      let rank = 0;
      dots.forEach((dot, i) => {
        dot.classList.toggle('future', i > a);
        dot.classList.toggle('current', i === a);
        if (i <= a && rows[i].adds[side]) rank++;
      });
      counts[side].textContent = rank + ' of ' + (a + 1) + ' independent';
      return rank;
    });
    const {fixed, compatible} = rows[a];
    const factors = fixed === compatible
      ? 'Both rules remove ' + fixed + (fixed === 1 ? ' factor' : ' factors') + ' of 5.'
      : 'A fixed frame allows ' + fixed + ' factors of 5 to be removed. Changing frames allows ' + compatible + '.';
    reading.textContent = (a === 0 ? 'The first dot is the value itself.' : factors)
      + ' The two counts are ' + ranks.join(' and ') + '.'
      + (a < 29 ? ' Try order 29 to see them separate.' : a === 49 ? ' Both have reached their limits.' : '');
  }
  input.addEventListener('input', () => {
    render(input.valueAsNumber);
    history.replaceState(history.state, '', '#research/derivatives?a=' + input.value);
  });
  function show(query) {
    const a = new URLSearchParams(query).get('a');
    render(/^[0-9]{1,2}$/.test(a) && Number(a) < rows.length ? Number(a) : 29);
  }
  show('');
  return show;
}
