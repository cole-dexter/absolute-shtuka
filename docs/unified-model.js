// Station order also determines the order of pickable anchors in the 3D scene.
function station(id, pin, name, status, text, links) {
  const [link, linkLabel] = links[0];
  return {id, pin, name, status, text, link, linkLabel,
    links: links.map(([href, label]) => ({href, label}))};
}

export const unifiedOverview = station('whole', '', 'The whole model', 'Conceptual synthesis',
  'Start at the weave. Follow a dashed thread to a place on the rim where you could inspect the proposed object. The solid paths carry one example, λ = 3/128, into different calculations. Tap a small ring or choose a part from the list to move closer.',
  [['#tour', 'Take the guided tour'], ['#research', 'Read the evidence']]);

export const unifiedStations = [
  station('weave', 'W', 'The woven center', 'Proposed structure',
    'Each strand pictures data seen at one place. The gold trace imagines a single rule that compares those data across the whole object. Its path through the weave is a drawing choice. A definition would need to specify how the rule acts at each place.',
    [['#observatory', 'Inspect the original weave'], ['#research', 'Read about the proposal']]),
  station('shell', 'S', 'A place on the shell', 'Visual analogy',
    'The shell gives places visible addresses. Scholze suggests that the arithmetic base itself should carry a way to measure infinitesimal change. Its geometry is open. For a base we understand, move along the Legendre parameter line and watch what happens to a differential on the fiber.',
    [['#base', 'Read the shell cutaway'], ['#comparison/hodge', 'See a change on a known base'], ['#tour/shell-contacts', 'Follow one contact']]),
  station('classical', 't', 'The classical legs', 'Defined example',
    'Over the field of five elements, the rule multiplies by t(t − 1). It has simple zeros at 0 and 1 and a double pole at infinity. The three signed orders are +1, +1 and −2. Doubling the multiplier keeps all three marks while changing the rule.',
    [['#base/legs', 'Inspect the three places'], ['#classical', 'Compare the two rules']]),
  station('primes', 'p', 'The prime contacts', 'Exact arithmetic',
    'The triple 3 + 125 = 128 gives the point 3/128. The stacks at 2, 3 and 5 record contact depths 7, 1 and 3. Both the abc radical and Vojta’s truncated count register 5 once. In the GRH example a separate input, a character, assigns a sign to 5.',
    [['#principles/abc?p=5', 'Count 5 in abc'], ['#principles/vojta?p=5', 'Read its contact depth'], ['#principles/grh?p=5', 'Read its Euler factor'], ['#research/height', 'Hold four prime readings fixed']]),
  station('fiber', 'E', 'The complex torus', 'Geometric projection',
    'Use λ = 3/128 as the address of an elliptic curve. Its complex points form a torus with two independent directions and period ratio τ ≈ 2.07353i. We draw it using four real coordinates. The fourth-coordinate control turns that representation before projection into 3D. The two loops keep their identities.',
    [['#base/family?lambda=3/128', 'See the curve over its parameter'], ['#tour/transport-cycle', 'Transport a loop']]),
  station('quotient', 'E′', 'The degree-three quotient', 'Exact map',
    'Identify points separated by one third of the B period. This maps the source torus onto a second one with parameter 27/32 on the chosen branch. The B loop winds three times around its image. On the parameter line, a separate tangent calculation sends one source tick to three target ticks.',
    [['#tour/cyclic-quotient', 'Construct the quotient'], ['#comparison/rulers', 'Check the tangent rulers'], ['#comparison/norms', 'Measure a differential on the fiber']]),
  station('frobenius', '7', 'Reduction at seven', 'Finite-field calculation',
    'Read the source equation modulo 7. It has 12 points including infinity, giving Frobenius trace 7 + 1 − 12 = −4. Its twist by −1 has 4 points and trace +4. The sign change uses the same character value, −1 at 7, that enters the separate Dirichlet Euler factor.',
    [['#tour/arithmetic-twist', 'Count both curves'], ['#principles/grh?p=7&extra=7', 'Inspect the factor at 7'], ['#tour/reconstruct-twist', 'Reconstruct the twist']]),
  station('pendulum', 'θ', 'The physical pendulum', 'Physical model',
    'Release an ideal pendulum from about 17.6° to select λ = 3/128. Its angle and velocity determine a point on the bounded real oval of the very same elliptic curve. During one full swing the point goes around the oval twice. This path connects a measurement to the model through its energy equation.',
    [['#base/pendulum?lambda=3/128', 'Play the matching swing']])
];
