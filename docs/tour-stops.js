// Each stop opens a real viewer route. Its action runs an experiment in that scene.
export const tourStops = [
  {
    id: 'woven-model', chapter: 'The proposed object', route: '#observatory', action: 'weave',
    title: 'Read the woven model',
    text: 'What can measurements at individual places tell us about a whole object? The weave pictures a possible collection of local data. At one prime, such data might be a lattice of allowed values. The gold trace asks what rule could compare the whole object with a transformed copy.',
    cue: 'Change the visual twist',
    result: 'The fabric can turn while the same three marks stay attached. A classical shtuka has specified marked places and a comparison rule. The shape and number of openings here belong to the sculpture.'
  },
  {
    id: 'shell-contacts', chapter: 'The proposed object', route: '#base', action: 'shell',
    title: 'Where can the rule change?',
    text: 'The shell gives places an address. After speaking with Levent Alpöge, Peter Scholze pointed to a richer arithmetic base that might also let us measure how a family changes. First follow a copper thread to one place. Later the tour measures a change on a base we understand.',
    cue: 'Follow the weave to a marked place',
    result: 'The ring answers “where?” An example with a known rule can also answer “what happens there?” In the classical model, multiplying by t(t − 1) gives a simple zero at t = 0.'
  },
  {
    id: 'parameter-sphere', chapter: 'Base and fiber', route: '#base/family', action: 'chart',
    title: 'Find the address of a curve',
    text: 'This sphere is the complex plane with one point added at infinity. Each allowed value λ selects an entire elliptic curve, drawn as a torus. The values 0, 1 and ∞ are excluded from this smooth family.',
    cue: 'Switch the coordinate chart',
    result: 'A sphere and a plane can describe the same finite parameter λ. In the plane, infinity has no finite position. The torus over λ keeps its shape when you switch charts.'
  },
  {
    id: 'vary-the-fiber', chapter: 'Base and fiber', route: '#base/family', action: 'fiber',
    title: 'Move the address, change the fiber',
    text: 'The gold arrow takes every point of the torus to the same address, λ. The entire torus over that address is called a fiber. Change λ and watch how the proportions of the torus respond.',
    cue: 'Change the parameter λ',
    result: 'Watch the gold point move and the torus change shape. The displayed period ratio gives you a number to compare between fibers.'
  },
  {
    id: 'physical-pendulum', chapter: 'Base and fiber', route: '#base/pendulum', action: 'swing',
    title: 'Turn a swing into a curve',
    text: 'Release a one-metre ideal pendulum from rest. Its starting angle selects an elliptic curve. During the swing, the bob’s angle and velocity locate the gold point on the oval. Both motions come from the same equation.',
    cue: 'Follow the swing',
    result: 'One full back-and-forth swing sends the point around the oval twice. Changing the release angle also changes the time a swing takes.'
  },
  {
    id: 'defined-legs', chapter: 'Legs and boundary contacts', route: '#base/legs', action: 'leg',
    title: 'See what makes a place a leg',
    text: 'On a line bundle over the projective t-line, compare its Frobenius pullback with the original by multiplying by t(t − 1). Frobenius acts on the base coefficients and fixes t. In this example over the field of five elements, the multiplier is invertible away from 0, 1 and infinity.',
    cue: 'Inspect the pole at infinity',
    result: 'Use the local coordinate u = 1/t near infinity. The comparison becomes (1 − u)/u². The two powers downstairs account for the order −2.'
  },
  {
    id: 'classical-multiplier', chapter: 'Legs and boundary contacts', route: '#classical', action: 'multiplier',
    title: 'Two comparisons, one silhouette',
    text: 'Multiply the comparison by 2. Each zero and pole keeps its place and order. Over the field of five elements every constant change of frame is fixed by Frobenius, so the factor of 2 persists. Read the two multipliers at the ordinary point t = 2.',
    cue: 'Switch the multiplier',
    result: 'At t = 2 the two multipliers are 2 and 4 in the field of five elements. The branches look identical even though the comparisons act differently.'
  },
  {
    id: 'arithmetic-depth', chapter: 'Legs and boundary contacts', route: '#arithmetic', action: 'contacts',
    title: 'Measure a contact at a prime',
    text: 'Start with 3 + 125 = 128 and the point x = 3/128. Modulo 2 this point meets the boundary at infinity. Its depth is seven because the denominator is 2⁷. These are contacts of a rational point on the projective line. Identifying them as legs of an absolute shtuka is an open question.',
    cue: 'Compare the readings at 2',
    result: 'At 2 the contact depth is 7, while the pole order of the elliptic j-invariant is 6. The local balance below separately shows how the logarithms of x(1 − x) sum to zero.'
  },
  {
    id: 'abc-prime-support', chapter: 'One prime, three questions', route: '#principles/abc', action: 'radical',
    title: 'Count each prime once',
    text: 'In the same triple, 125 contains three factors of 5. The abc radical keeps one copy of every distinct prime dividing the triple. Each gold collar represents one of those primes.',
    cue: 'Inspect prime 5',
    result: 'The radical is 2 × 3 × 5 = 30. For each ε > 0 the abc conjecture predicts a constant bounding c/rad(abc)¹⁺ᵋ over all coprime positive triples.'
  },
  {
    id: 'vojta-truncation', chapter: 'One prime, three questions', route: '#principles/vojta', action: 'truncate',
    title: 'Read the depth of the same contact',
    text: 'At 5, the point x = 3/128 meets the boundary value 1. The three fine hoops record the three factors of 5 in 1 − x = 125/128. The gold collar counts that prime once. This is the projective-line example of Vojta’s truncated count for the boundary 0, 1 and ∞.',
    cue: 'Read the two counts at 5',
    result: 'The full local term is 3 log 5. The truncated term is log 5. Summing the truncated terms gives log 30, exactly the logarithm of the abc radical.'
  },
  {
    id: 'grh-euler-factor', chapter: 'One prime, three questions', route: '#principles/grh', action: 'euler',
    title: 'Give each prime an Euler factor',
    text: 'Choose the Dirichlet character modulo 4 that takes the values +1 at primes congruent to 1 and −1 at primes congruent to 3. Its Euler product uses all primes, including 7, which divides none of the three integers in our example.',
    cue: 'Inspect the factor at 7',
    result: 'At 7 the character is −1, giving the factor 49/50 at s = 2. GRH predicts that every nontrivial zero of this L-function has real part ½. This scene displays individual inputs to its Euler product.'
  },
  {
    id: 'transport-cycle', chapter: 'A known global comparison', route: '#comparison', action: 'loop',
    title: 'Carry a cycle around a puncture',
    text: 'Two colored loops on this torus mark independent winding directions, A and B. The gold loop starts along B. Carry it as the parameter λ travels around 0 and returns to its starting point.',
    cue: 'Transport the gold cycle',
    result: 'Starting with B, a loop around 0 returns the cycle as 2A + B. Following the loops around 0, then 1, then infinity returns the full basis to its starting value.'
  },
  {
    id: 'cyclic-quotient', chapter: 'A known global comparison', route: '#comparison', action: 'quotient',
    title: 'Compare two different tori',
    text: 'Choose a point one third of the way along the B period. Identify points differing by that shift. The resulting quotient is another torus, and the map onto it is a degree-three isogeny.',
    cue: 'Take the degree-three quotient',
    result: 'The B cycle runs three times around its image. On this choice of quotient the parameter changes from 3/128 to 27/32. A different choice of subgroup gives another comparison.'
  },
  {
    id: 'tangent-rulers', chapter: 'A known global comparison', route: '#comparison', action: 'rulers',
    title: 'Compare two rulers at prime 3',
    text: 'Shift your attention from a loop on the torus to a small change of its parameter. Give each parameter a ruler whose tick marks are set by its arithmetic contacts. How far does one tick travel under the comparison?',
    cue: 'Compare the two rulers',
    result: 'At prime 3, one tick at 3/128 maps to three ticks at 27/32. In reverse, one tick at 27/32 maps to a third of a tick at 3/128. The factor of three measures the map in this chosen pair of arithmetic rulers.'
  },
  {
    id: 'hodge-line', chapter: 'A known global comparison', route: '#comparison/hodge', action: 'hodge',
    title: 'How does the fiber respond?',
    text: 'On each elliptic curve, its holomorphic differentials form a line, the Hodge line. Give each base point one tick on its own tangent ruler. The gold diagrams show the first-order change of that line. Their vertical scales give coefficients in the displayed bases.',
    cue: 'Apply one tangent tick',
    result: 'One local tick gives −32/15 and −8/15 in the two frames. Transport one source tick through the quotient and both routes give −16/5 in a common frame. Scholze’s proposed arithmetic base would need its own version of this calculation.'
  },
  {
    id: 'fiber-differentials', chapter: 'A known global comparison', route: '#comparison/norms', action: 'norms',
    title: 'Measure a differential on the curve',
    text: 'Now hold both parameters fixed. Pull a differential on the target curve back to the source along the degree-three quotient. Compare the integral units at prime 3 with the area measured by those differentials over the complex tori.',
    cue: 'Change the differential units',
    result: 'With integral units the pullback factor and the target-to-source area ratio are both 3. In the equation coordinates they are 3/2 and 3/4. In either frame, dividing the squared pullback factor by the covering degree gives the area ratio.'
  },
  {
    id: 'three-to-one', chapter: 'A known global comparison', route: '#correspondence', action: 'cover',
    title: 'Follow three points to one',
    text: 'Each bead on the source torus maps to the same gold point on the target. Follow the gold bead on the source as the target point makes one circuit.',
    cue: 'Make one circuit',
    result: 'The target returns home. Each source bead reaches its neighbor’s starting position. It takes three circuits to get all the beads back. You can also change the pair of curves to compare their tangent and area ratios.'
  },
  {
    id: 'arithmetic-twist', chapter: 'A known global comparison', route: '#comparison', action: 'frobenius',
    title: 'Distinguish two identical complex views',
    text: 'These two equations differ by a sign. Over the complex numbers, multiplying the vertical coordinate by i turns one curve into the other. Modulo 7 there is no square root of −1. Count the points to see what changes.',
    cue: 'Compare the point counts',
    result: 'The +1 form has 12 points at 7 and the −1 form has 4. Their Frobenius traces are −4 and +4. The period calculation below independently checks a Frobenius eigenvalue modulo 49.'
  },
  {
    id: 'reconstruct-twist', chapter: 'A known global comparison', route: '#comparison', action: 'descent',
    title: 'Reconstruct a twist from four primes',
    text: 'Suppose the hidden twist belongs to the 16 candidates in this experiment. Each simulated prime observation eliminates candidates with the wrong trace. This gives a small reconstruction we can check completely.',
    cue: 'Apply the four prime probes',
    result: 'The observations at 7, 13, 17 and 31 leave one twist in this list. For the proposed absolute shtuka, the corresponding comparison and the observations that would identify it are still open.'
  },
  {
    id: 'jet-transfer', chapter: 'The elliptic candidate', route: '#transfer?count=once', action: 'transfer',
    title: 'Why does 181 count twice?',
    text: 'The same elliptic point first reaches a boundary on its 21st multiple at both primes. Each teal band counts one prime once. The gold hands show the first Witt components, 23 and 0. The zero at 181 invites another step.',
    cue: 'Reveal the second layer',
    result: 'At 181 the next component is 73. The copper band adds a factor of 181, taking the least multiplier from 29,503 to 5,340,043. We can compute this extra cost. Bounding it across the whole orbit is still open.'
  },
  {
    id: 'unified-model', chapter: 'The connected model', route: '#unified', action: 'unified',
    title: 'Explore the connected cutaway',
    text: 'Follow the fraction 3/128 through the prime contacts, the torus and the pendulum experiment. Solid paths carry a shared input or a calculation. The dashed paths ask how these examples might relate to the proposed arithmetic base and its comparison.',
    cue: 'Trace the links and turn the torus',
    result: 'The torus has two winding directions. Turning its four-dimensional embedding changes the shape you see in 3D. Its parameter and point counts stay fixed. The dashed strands show where a common comparison is still missing.'
  },
  {
    id: 'bare-form', chapter: 'The connected model', route: '#unified/bare', action: 'bare',
    title: 'See the bare form',
    text: 'Follow the gold ring A on the woven center. As the fabric becomes the body, A opens into the gold rim. B and C keep their own rims. The two beaded rings at the far right count points on curves over a finite field. They withdraw with the other examples. The three openings belong to this illustration.',
    cue: 'Inspect the surface',
    result: 'Each rim flows back into the same body. Finish the tour to explore the bare form freely.'
  }
];
