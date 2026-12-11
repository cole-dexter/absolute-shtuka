// Persistent places in the three drawings of the portrait. Along and across
// are coordinates on the illustrated ribbon. The metals help the eye follow
// a place and carry no arithmetic value.
export const portraitSites = [
  {id:'A', along:20/104, across:.625, color:[.95,.70,.31]},
  {id:'B', along:60/104, across:.5, color:[.88,.45,.27]},
  {id:'C', along:99/104, across:.4375, color:[.74,.83,.84]}
];

// The optional 3/128 overlay places its contacts in boundary order 0, 1, ∞.
// Keep those primes in the same positions across the arithmetic examples.
// Several primes can meet a single boundary point when the triple changes.
export const portraitPrimeOrder = [3, 5, 2];
