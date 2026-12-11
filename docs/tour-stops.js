// Each stop opens a real viewer route. Its action runs an experiment in that scene.
export const tourStops = [
  {
    id: 'woven-model', chapter: 'The proposed object', route: '#observatory', action: 'weave',
    title: 'Read the woven model',
    text: 'A lattice is a grid of allowed values. Imagine one at each prime. In this sketch, the ribbon gathers them into one picture. The gold thread stands for the missing rule that would compare them.',
    cue: 'Change the visual twist',
    result: 'The fabric can turn while the same three marks stay attached. Its twist and its number of legs are choices made for this drawing.'
  },
  {
    id: 'shell-contacts', chapter: 'The proposed object', route: '#base', action: 'shell',
    title: 'Follow a thread to the shell',
    text: 'Trace a thread from the inner weave to a patch on the cutaway sphere. This is the shell analogy. It gives each attachment a visible location and lets us ask what a contact could measure.',
    cue: 'Inspect a shell contact',
    result: 'The patch marks an attachment in the sketch. Giving it a physical meaning would require a rule connecting its location to a measurement.'
  },
  {
    id: 'parameter-sphere', chapter: 'Base and fiber', route: '#base/family', action: 'chart',
    title: 'Find the address of a curve',
    text: 'Here the sphere has a mathematical meaning. Each allowed point λ is the address of an entire elliptic curve, drawn as a torus. The three punctures mark parameters where the family ceases to be smooth.',
    cue: 'Switch the coordinate chart',
    result: 'A sphere and a plane can describe the same finite parameter λ. In the plane, infinity has no finite position. The torus over λ keeps its shape when you switch charts.'
  },
  {
    id: 'vary-the-fiber', chapter: 'Base and fiber', route: '#base/family', action: 'fiber',
    title: 'Move the address, change the fiber',
    text: 'The gold guide links the chosen λ to its torus. A fiber is everything above one address. Moving λ selects a different curve and changes the ratio between its two basic periods.',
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
    text: 'In this classical shtuka, the comparison multiplies by t(t − 1) over the field of five elements. It is invertible away from three places. Two simple zeros have order +1. The pole at infinity has order −2.',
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
    text: 'Now the object is a Dirichlet L-function. A character assigns a sign to each odd prime. Even 7, which divides none of our three integers, contributes a factor to this product.',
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
    text: 'A quadratic twist changes the equation by a sign. The two complex tori are isomorphic. Counting points using arithmetic modulo 7 gives a way to distinguish the original curve from its twist.',
    cue: 'Compare the point counts',
    result: 'The +1 form has 12 points at 7 and the −1 form has 4. Their Frobenius traces are −4 and +4. The period calculation below independently checks a Frobenius eigenvalue modulo 49.'
  },
  {
    id: 'reconstruct-twist', chapter: 'A known global comparison', route: '#comparison', action: 'descent',
    title: 'Reconstruct a twist from four primes',
    text: 'Suppose the hidden twist belongs to the 16 candidates in this experiment. Each simulated prime observation eliminates candidates with the wrong trace. This gives a small reconstruction we can check completely.',
    cue: 'Apply the four prime probes',
    result: 'The observations at 7, 13, 17 and 31 leave one twist in this list. For the proposed absolute shtuka, the corresponding comparison and the observations that would identify it are still open.'
  }
];
