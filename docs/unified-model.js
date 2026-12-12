// Station order also determines the order of pickable anchors in the 3D scene.
function station(id, pin, name, status, text, links) {
  const [link, linkLabel] = links[0];
  return {id, pin, name, status, text, link, linkLabel,
    links: links.map(([href, label]) => ({href, label}))};
}

export const unifiedOverview = station('whole', '', 'The whole model', 'Worked examples and visual analogies',
  'The weave and dashed threads picture the open arithmetic question. Follow the solid gold paths to see what the fraction 3/128 actually determines. One gold branch leads to the jet comparison on a cubic. Another leads to a Legendre torus and, via the turquoise path, a pendulum. Choose a station to inspect a connection.',
  [['#transfer/atlas', 'Trace 46 prime contacts'], ['#unified/jets', 'Inspect the jet comparison'], ['#tour', 'Take the guided tour'], ['#comparison/hodge', 'Move a differential on a known family'],
   ['#comparison/norms', 'Compare integral and complex measurements'], ['#research/height', 'Hold four prime readings fixed'], ['#research', 'Read the evidence']]);

export const unifiedStations = [
  station('weave', 'W', 'The woven center', 'Interpretive sculpture',
    'The weave stands for data belonging to one imagined global object. Its rings A, B and C mark the same three places in the bare portrait. The dashed copper trace pictures a comparison with a transformed copy. Its action on the data is still unknown. The number of strands, the twist and the paths out to the rim are choices for the sculpture.',
    [['#observatory', 'Inspect the original weave'], ['#research', 'Read about the proposal']]),
  station('shell', 'S', 'A place on the shell', 'Visual analogy',
    'The shell gives each illustrated place an address. Scholze suggests a richer arithmetic base where one could measure infinitesimal change. Its geometry is open. Try this on a known base by moving along the Legendre parameter line and measuring what happens to a differential on its elliptic curve.',
    [['#base', 'Read the shell cutaway'], ['#comparison/hodge', 'See a change on a known base'], ['#tour/shell-contacts', 'Follow one contact']]),
  station('classical', 't', 'The classical legs', 'Defined example',
    'These legs are three marked points of a projective line over the field of five elements. Each ring marks a point where the comparison on a line bundle may change integral sections. For the multiplier t(t − 1), the two zeros give orders +1, +1 and the pole at infinity gives −2. The signed stacks show those orders.',
    [['#base/legs', 'Inspect the three places'], ['#classical', 'Compare the two rules']]),
  station('primes', 'p', 'The prime contacts', 'Exact arithmetic',
    'The three stacks show how 3/128 meets the boundary at primes 2, 3 and 5, with depths 7, 1 and 3. Two gold wires leave the strip. The same fraction selects a Legendre curve and a point on a different cubic. Try a different triple with these same depths and the same point count at 7.',
    [['#unified/jets', 'Follow the point on the cubic'], ['#principles/abc?p=5', 'Count 5 in abc'], ['#principles/vojta?p=5', 'Read its contact depth'], ['#principles/grh?p=5', 'Read its Euler factor'], ['#research/height', 'Hold four prime readings fixed']]),
  station('fiber', 'E', 'The complex torus', 'Geometric projection',
    'At λ = 3/128, the complex points of the elliptic curve form a real surface with two independent cycles. Their marked period ratio is τ ≈ 2.07353i. The 4D control turns a particular embedding of this torus before projection into 3D. To change the fiber itself, move its parameter in the family.',
    [['#base/family?lambda=3/128', 'See the curve over its parameter'], ['#tour/transport-cycle', 'Transport a loop'], ['#comparison/hodge', 'Measure a first-order change']]),
  station('quotient', 'E′', 'The degree-three quotient', 'Exact map',
    'Identify points separated by one third of the B period. On this branch the target has parameter 27/32, and the B loop winds three times around its image. The two curves have different rational parameters but the same marked equation modulo 7. Both reduction paths reach the gold bead for their shared point at infinity.',
    [['#correspondence', 'Follow three points to one'], ['#comparison/rulers', 'Check the tangent rulers'], ['#comparison/norms', 'Measure a differential on the fiber'], ['#research/nodes', 'Test one condition per prime']]),
  station('frobenius', '7', 'Reduction at seven', 'Finite-field calculation',
    'Both rational curve equations reduce to y² = x(x − 1)(x − 5) at 7. Their gold paths meet at its point at infinity. Count 12 beads on the upper ring to get Frobenius trace 7 + 1 − 12 = −4. The lower ring tallies a separate quadratic twist, with 4 points and trace +4. Bead positions are a way to count.',
    [['#tour/arithmetic-twist', 'Count both arithmetic forms'], ['#comparison/norms', 'Inspect the quotient at 7'], ['#principles/grh?p=7&extra=7', 'Inspect the factor at 7'], ['#tour/reconstruct-twist', 'Reconstruct the twist']]),
  station('pendulum', 'θ', 'The physical pendulum', 'Physical model',
    'Release an ideal pendulum from rest at about 17.6° to select λ = 3/128. Its angle and velocity give a point on the bounded real oval of that elliptic curve. One complete swing traces the oval twice. The turquoise link follows this energy equation. The pendulum supplies a physical example of the curve.',
    [['#base/pendulum?lambda=3/128', 'Play the matching swing']]),
  station('jets', 'J', 'The jet comparison', 'Our elliptic model · rank 21',
    'The fraction 3/128 lifts to a point P on Y² = X³ + 576. Each dial reads the first nonzero Witt digit of the displacement at [21]P. Count clockwise from gold. At 163 the hand points to 23. At 181 the first digit vanishes and the second is 73. That extra step, shown in copper, multiplies the least transfer factor by 181.',
    [['#transfer/atlas', 'See the wider orbit'], ['#transfer', 'Compare the two multipliers'], ['#research/transfer', 'Read the proposed definition'], ['#research/arithmetic-digits?jet=2', 'Check both Witt digits']])
];
