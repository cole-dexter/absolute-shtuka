// Target names refer to geometry on the current mesh. Selectors point to the
// actual experiment when the relevant measurement lives outside the sculpture.
const at = (target, title, text) => ({target, title, text});
const beside = (selector, title, text) => ({selector, title, text});

const callouts = {
  weave: {
    start: at('weave', 'The woven surface', 'These strands picture local data held together in one object.'),
    turned: at('comparisonTrace', 'The dashed comparison', 'Its path imagines a rule relating the data. The visual twist changes only the drawing.')
  },
  shell: {
    start: at('shellWeave', 'Start at the weave', 'The inner fabric pictures the whole object. One copper thread starts here.'),
    thread: at('shellThread', 'Follow the copper thread', 'Trace this strand from the fabric to its ring on the blue shell.'),
    ring: at('shellRing', 'Ring A marks a place', 'Here we can ask what the comparison changes locally. The shell gives that question an address.')
  },
  chart: {
    start: at('parameter', 'One address on the sphere', 'The gold point marks λ. A whole elliptic curve sits over that one address.'),
    plane: at('chartInfinity', 'The arrow toward infinity', 'The plane contains every finite parameter. The arrow indicates the point added to complete the sphere.')
  },
  fiber: {
    start: at('parameter', 'The parameter λ', 'Moving this point selects another elliptic curve.'),
    changed: at('fiber', 'The fiber over λ', 'Every point on this torus projects to the same gold address.')
  },
  swing: {
    start: at('bob', 'Watch the bob', 'Its angle and velocity locate a point on the elliptic curve.'),
    oval: at('ovalPoint', 'The matching curve point', 'This point travels twice around the oval during one full swing.')
  },
  leg: {
    start: at('legInfinity', 'The leg at infinity', 'The comparison has a double pole here. Its image lies two lattice levels below the original ring.')
  },
  multiplier: {
    start: at('site2', 'A pole of order two', 'Track this branch at infinity while the multiplier changes.'),
    changed: at('site2', 'The same pole', 'Doubling the multiplier preserves the order and location of this pole.')
  },
  contacts: {
    start: at('prime2', 'At the prime 2', 'The denominator 128 contains seven factors of 2, giving contact depth seven.'),
    pole: at('prime2', 'A second measurement at 2', 'The branch now encodes the pole order of the elliptic j-invariant. It is six here.')
  },
  radical: {
    start: at('prime5Collar', 'One collar for 5', 'Even though 125 = 5³, the radical includes a single factor of 5.')
  },
  truncate: {
    start: at('prime5Depth', 'Three fine hoops', 'Each hoop records a factor of 5 in 1 − λ = 125/128. Together they give 3 log 5.'),
    counted: at('prime5Collar', 'One gold collar', 'The truncated count records this prime once. Its contribution is log 5.')
  },
  euler: {
    start: at('prime5Sign', 'A positive sign at 5', 'The character assigns +1 because 5 leaves remainder 1 modulo 4.'),
    seven: at('prime7Sign', 'A negative sign at 7', 'Seven leaves remainder 3 modulo 4. Its sign gives the Euler factor 49/50 at s = 2.')
  },
  loop: {
    start: at('cycle', 'Follow the gold cycle', 'The gold loop starts in the B direction. A turn of the parameter can change its winding.'),
    aroundZero: at('cycle', 'Two extra A windings', 'After a loop around 0, the original B cycle returns as 2A + B.'),
    aroundOne: at('cycle', 'The transported loop', 'The next turn takes the current winding through the monodromy around 1.'),
    returned: at('cycle', 'Back to the B cycle', 'The three parameter loops together return the winding to its starting value.')
  },
  quotient: {
    start: at('cycleB', 'The source B direction', 'The quotient identifies points a third of a B period apart.'),
    image: at('cycle', 'The image on the quotient', 'The gold line traces the image once. The source B cycle goes around it three times.')
  },
  rulers: {
    start: beside('#tangent-rulers .tr-graph', 'One parameter tick', 'The upper ruler measures an infinitesimal change of the source parameter.'),
    mapped: beside('#tangent-rulers .tr-reading', 'Read the destination ruler', 'The lower ruler measures the same transported change in its own units.')
  },
  hodge: {
    start: beside('.hodge-tilt .ht-charts', 'Two Hodge lines', 'Each dashed baseline marks the line of holomorphic differentials in one fiber.'),
    moved: beside('.hodge-tilt .ht-charts', 'Read the gold tips', 'Each tip gives the first-order change for one tick of that fiber’s own ruler.')
  },
  norms: {
    start: beside('.isogeny-comparison .ic-readings', 'Integral units', 'The upper bar measures pullback of a differential. The lower bar measures complex area.'),
    equation: beside('.isogeny-comparison .ic-readings', 'Equation units', 'In these coordinates the pullback factor is 3/2 and the area ratio is 3/4.')
  },
  cover: {
    start: at('preimage', 'One of three points', 'The two pale beads and this gold one are separated by a third of a period.'),
    turning: at('image', 'One common image', 'All three points map here. Watch the gold point complete one circuit.'),
    returned: at('preimage', 'One third of a turn', 'The gold bead now occupies a pale bead’s starting position.')
  },
  frobenius: {
    start: beside('#point-count', 'Count the original curve', 'Include the point at infinity. The original curve has 12 points modulo 7.'),
    twisted: beside('#frob-trace', 'Read the twisted trace', 'The twisted curve has 4 points. The trace becomes 7 + 1 − 4 = 4.')
  },
  descent: {
    start: beside('#descent .checks', 'Four prime observations', 'Each checked prime tests which candidate twists have the observed trace.'),
    candidates: beside('#descent-count', 'Surviving twists', 'Each surviving candidate agrees with every checked observation.'),
    identified: beside('#survivors', 'One squareclass survives', 'These four traces distinguish one twist within the 16 allowed candidates.')
  },
  transfer: {
    start: at('dial181', 'A zero at 181', 'The first component vanishes. Check the next layer of this contact.'),
    layer: at('layer181', 'An extra factor of 181', 'The second component is 73. The contact stops at this layer.')
  },
  unified: {
    start: at('primes', 'Start with the same triple', 'The triple 3 + 125 = 128 supplies the parameter for the solid path to the torus.'),
    turning: at('fiber', 'The source torus', 'Turning its four-dimensional embedding changes the projection while λ stays fixed.'),
    links: at('weave', 'Back to the woven center', 'The dashed links show where a common arithmetic comparison is still open.')
  },
  bare: {
    start: at('placeA', 'Place A on the finished surface', 'The gold rim carries the same mark A that you saw on the weave. Follow its edge into the body.')
  }
};

export function annotationFor(action, phase = 'start') {
  return callouts[action]?.[phase] ?? null;
}
