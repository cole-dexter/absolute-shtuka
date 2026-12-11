// This experiment uses the two marked smooth Legendre fibers on the degree-three branch.
function fraction(n, d) {
  let a = Math.abs(n), b = d;
  while (b) [a, b] = [b, a % b];
  return d === a ? String(n / a) : (n / a) + '/' + (d / a);
}

export const legendreRulers = [[3, 125, 128], [27, 5, 32]].map(([a, b, c]) => {
  const radical = 2 * 3 * 5;
  return {a, b, c, radical, point: fraction(a, c), unit: fraction(a * b, c * radical)};
});

// ∇_(∂λ)ω mod F¹ = [η]/(2λ(λ−1)). Evaluated on u∂λ, this becomes
// −c[η]/(2R), since u=ab/(cR), λ=a/c and 1−λ=b/c. Only the drawing is rounded.
export function hodgeReading({a, b, c, radical}, quarters) {
  const n = -quarters * c;
  const d = 8 * radical;
  return {
    direction: fraction(quarters, 4),
    perParameter: fraction(-c * c, 2 * a * b),
    coefficient: fraction(n, d),
    slope: n / d
  };
}

// Pullback multiplies ω′ by 3/2 and [η′] by 2. Meanwhile the base map
// takes one source tick to three target ticks on the selected branch.
export function isogenyTilt(quarters) {
  const [source, target] = legendreRulers;
  return {
    sourcePath: fraction(-3 * quarters * source.c, 16 * source.radical),
    targetPath: fraction(-2 * 3 * quarters * target.c, 8 * target.radical)
  };
}

const signed = value => value.replace('-', '−');

function graph(ruler) {
  return `<figure class="ht-fiber">
    <figcaption><strong>λ = ${ruler.point}</strong><span>Ruler unit ${ruler.unit}</span></figcaption>
    <svg viewBox="0 0 224 100" aria-hidden="true" focusable="false">
      <path class="ht-grid" d="M25 12V88 M21 16H29 M21 50H29 M21 84H29" />
      <text class="ht-axis-value" x="19" y="20">+2</text>
      <text class="ht-axis-value" x="19" y="88">−2</text>
      <text x="35" y="15">[η]</text>
      <path class="ht-zero" d="M25 50H197" />
      <text x="201" y="54">ω</text>
      <path class="ht-projection" data-guide />
      <line class="ht-tilt" x1="25" y1="50" x2="175" data-line />
      <circle class="ht-tip" cx="175" r="3.6" data-tip />
    </svg>
    <div class="ht-value">Tilt coefficient <strong data-coefficient></strong></div>
  </figure>`;
}

export function createHodgeTilt(details) {
  details.className = 'hodge-tilt';
  details.innerHTML = `
    <summary>How does a tangent move the Hodge line?</summary>
    <p>The holomorphic differential ω spans a line in the two-dimensional cohomology of each elliptic curve. Choose a direction along the parameter line. The gold line shows how the Hodge line starts to turn at each marked fiber.</p>
    <div class="ht-charts">${legendreRulers.map(graph).join('')}</div>
    <label class="ht-control"><span>Tangent in local ruler units <output data-units aria-hidden="true"></output></span>
      <input type="range" min="-4" max="4" step="1" value="4" aria-label="Tangent in local ruler units">
    </label>
    <p class="ht-legend">The dashed line marks the original Hodge line. The gold tip gives the first-order change along [η] in each fiber’s chosen basis. The two plots share a scale. Changing the differential basis can change the drawn angle.</p>
    <details class="ht-calculation">
      <summary>Read the differential</summary>
      <p>On y² = x(x − 1)(x − λ), take ω = dx/y and η = x dx/y. The Gauss–Manin connection compares nearby fibers. Keeping only its component transverse to the Hodge line gives the Kodaira–Spencer map.</p>
      <p>For one coordinate tangent ∂/∂λ, the coefficient of [η] is 1/[2λ(λ − 1)]. Its values in the two charts are <span data-raw></span>. Multiplying by the local ruler unit u = ab/[c · rad(abc)] gives −c/[2 rad(abc)] per tick.</p>
      <p>The plots give each fiber the same number of its own ticks. The chosen degree-three isogeny q instead carries one source tick to three target ticks. Its pullback obeys q*ω′ = (3/2)ω and q*[η′] = 2[η] modulo the Hodge line. Following the current source tangent through either calculation gives <strong data-isogeny>.</strong></p>
      <p>In the tangent diagram, the coefficient is the slope to first order in an infinitesimal parameter. The calculation takes place on the Legendre parameter line over ℚ. Scholze’s proposed arithmetic analogue would need a Weil-type version of Spec ℤ with its own notion of differentials. Its Kodaira–Spencer class remains unknown here.</p>
      <p class="ht-sources"><a href="https://helper.ipam.ucla.edu/publications/scws1/scws1_6220.pdf#page=35">Kedlaya’s connection formula</a><a href="https://webusers.imj-prg.fr/~pierre.colmez/counterexample.pdf#page=13">Colmez, Nizioł and Shao, Remark 4.15</a><a href="https://mathoverflow.net/a/519575">Scholze on the arithmetic question</a></p>
    </details>`;
  const slider = details.querySelector('input');
  const units = details.querySelector('[data-units]');
  const figures = [...details.querySelectorAll('figure')];
  const raw = legendreRulers.map(ruler => signed(hodgeReading(ruler, 4).perParameter));
  details.querySelector('[data-raw]').textContent = raw.join(' and ');

  function draw() {
    const quarters = Number(slider.value);
    const comparison = legendreRulers.map(ruler => hodgeReading(ruler, quarters));
    const {sourcePath} = isogenyTilt(quarters);
    details.querySelector('[data-isogeny]').textContent =
      `(3/2) × (${signed(comparison[0].coefficient)}) = 2 × 3 × (${signed(comparison[1].coefficient)}) = ${signed(sourcePath)}.`;
    units.textContent = signed(comparison[0].direction);
    figures.forEach((figure, index) => {
      const {slope, coefficient} = comparison[index];
      const y = 50 - 17 * slope;
      figure.querySelector('[data-line]').setAttribute('y2', y);
      figure.querySelector('[data-tip]').setAttribute('cy', y);
      figure.querySelector('[data-guide]').setAttribute('d', 'M175 50 V' + y);
      figure.querySelector('[data-coefficient]').textContent = signed(coefficient);
    });
    slider.setAttribute('aria-valuetext', units.textContent + ' ruler units. Tilt coefficients ' +
      comparison.map((item, i) => signed(item.coefficient) + ' at ' + legendreRulers[i].point).join(' and '));
  }
  slider.addEventListener('input', draw);
  draw();
}
