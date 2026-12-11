// Each stop opens a real viewer route. Its action runs an experiment in that scene.
export const tourStops = [
  {
    id: 'woven-model', chapter: 'The proposed object', route: '#observatory', action: 'weave',
    title: 'Read the woven model',
    text: 'What can measurements at individual places tell us about a whole object? Imagine that each prime supplies a grid of allowed values, called a lattice. The weave gathers them together. The gold trace imagines a rule comparing the object with a transformed copy.',
    cue: 'Change the visual twist',
    result: 'The fabric can turn while the same three marks stay attached. Its twist and its number of legs are choices made for this drawing.'
  },
  {
    id: 'shell-contacts', chapter: 'The proposed object', route: '#base', action: 'shell',
    title: 'Where can the rule change?',
    text: 'Picture the shell as a map of places to inspect. The gold trace on the inner weave stands for one comparison rule across the object. A copper thread points to a ring on the map, marking a place where that rule could change the local data.',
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
    text: 'The release angle of this ideal one-metre pendulum selects an elliptic curve. During the swing, the bob’s angle and velocity locate the gold point on the oval. Both motions come from the same equation.',
    cue: 'Follow the swing',
    result: 'One full back-and-forth swing sends the point around the oval twice. Changing the release angle also changes the time a swing takes.'
  },
  {
    id: 'defined-legs', chapter: 'A leg you can calculate', route: '#base/legs', action: 'leg',
    title: 'See what makes a place a leg',
    text: 'Now the marked places have a rule you can calculate. Multiply by t(t − 1), using arithmetic modulo 5. At an ordinary place this can be undone. At 0 and 1 the multiplier vanishes once. At infinity it has a double pole.',
    cue: 'Inspect the pole at infinity',
    result: 'Use the local coordinate u = 1/t near infinity. The comparison becomes (1 − u)/u². The two powers downstairs account for the order −2.'
  },
  {
    id: 'classical-multiplier', chapter: 'A leg you can calculate', route: '#classical', action: 'multiplier',
    title: 'Two comparisons, one silhouette',
    text: 'Multiply the comparison by 2. Neither zero moves, and the pole keeps the same order. To distinguish the two shtukas, look at what each comparison does at the ordinary point t = 2.',
    cue: 'Switch the multiplier',
    result: 'At t = 2 the two multipliers are 2 and 4 in the field of five elements. The branches look identical even though the comparisons act differently.'
  },
  {
    id: 'arithmetic-depth', chapter: 'A leg you can calculate', route: '#arithmetic', action: 'contacts',
    title: 'Measure a contact at a prime',
    text: 'Start with 3 + 125 = 128 and the point x = 3/128. At the prime 2 it meets infinity. Its depth is seven because the denominator is 2⁷. Branch size can also display a different measurement of the elliptic curve.',
    cue: 'Compare the readings at 2',
    result: 'At 2 the contact depth is 7, while the pole order of the elliptic j-invariant is 6. The local balance below separately shows how the logarithms of x(1 − x) sum to zero.'
  },
  {
    id: 'abc-prime-support', chapter: 'One prime, three questions', route: '#principles/abc', action: 'radical',
    title: 'Count each prime once',
    text: 'In the same triple, 125 contains three factors of 5. The abc radical keeps one copy of every distinct prime dividing the triple. Each gold collar represents one of those primes.',
    cue: 'Inspect prime 5',
    result: 'The radical is 2 × 3 × 5 = 30. The abc conjecture asks how large c can be relative to this product, across all coprime triples.'
  },
  {
    id: 'vojta-truncation', chapter: 'One prime, three questions', route: '#principles/vojta', action: 'truncate',
    title: 'Read the depth of the same contact',
    text: 'At 5, the point x = 3/128 meets the boundary value 1. The three fine hoops record the three factors of 5 in 1 − x = 125/128. The gold collar shows what survives when the count is truncated.',
    cue: 'Read the two counts at 5',
    result: 'The full local term is 3 log 5. The truncated term is log 5. Summing the truncated terms gives log 30, exactly the logarithm of the abc radical.'
  },
  {
    id: 'grh-euler-factor', chapter: 'One prime, three questions', route: '#principles/grh', action: 'euler',
    title: 'Give each prime an Euler factor',
    text: 'Change questions again. A Dirichlet L-function has a product with a factor for each prime. Here an odd prime gets a plus sign if its remainder on division by 4 is 1, and a minus sign if it is 3. What factor does 7 contribute?',
    cue: 'Inspect the factor at 7',
    result: 'At 7 the character is −1, giving the factor 49/50 at s = 2. GRH concerns the nontrivial zeros of the whole L-function. This scene displays individual inputs to its Euler product.'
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
    result: 'At prime 3, one tick at 3/128 maps to three ticks at 27/32. In reverse, one tick at 27/32 maps to a third of a tick at 3/128. Here the ticks measure changes along the parameter line.'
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
    id: 'unified-model', chapter: 'The connected model', route: '#unified', action: 'unified',
    title: 'Explore the connected cutaway',
    text: 'Start at the weave and follow a thread out to a marked place, a torus, or a swinging pendulum. Solid paths show relationships you can calculate in these examples. Dashed strands ask whether one comparison could explain them together.',
    cue: 'Trace the links and turn the torus',
    result: 'The torus has two winding directions. Turning its four-dimensional embedding changes the shape you see in 3D. Its parameter and point counts stay fixed. The dashed strands show where a common comparison is still missing.'
  },
  {
    id: 'bare-form', chapter: 'The connected model', route: '#unified/bare', action: 'bare',
    title: 'See the bare form',
    text: 'Look at the rings on the far right of the cutaway. As the pieces draw together, those rings become the collar of one opening. Follow a ridge from its lip back into the twist. The shape and the way the pieces join are choices made for this portrait.',
    cue: 'Inspect the surface',
    result: 'Each rim flows back into the same body. Finish the tour to explore the bare form freely.'
  }
];
