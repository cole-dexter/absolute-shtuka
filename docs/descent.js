import {frobeniusProbe} from './frobenius.js';

export const probePrimes = [7, 13, 17, 31];

// Squarefree d, up to Q-square, with finite ramification allowed only at 2, 3, 5.
const positive = [1];
for (const p of [2, 3, 5]) positive.push(...positive.map(d => d*p));
const candidates = positive.flatMap(d => [-d, d]).sort((a,b) => a-b);

function character(d, p) {
  const residue = ((d % p) + p) % p;
  if (residue === 0) return 0;
  for (let z = 1; z <= (p-1)/2; z++) {
    if (z*z % p === residue) return 1;
  }
  return -1;
}

/**
 * Compare simulated traces of the chosen Legendre family member with all 16
 * constant twists. Only the four specified good primes of E_(3/128) are used.
 * The sign of a nonzero trace varies by the Legendre symbol (d/p).
 */
export function candidatesAfterPrimes(primes, observedTwist = 1) {
  if (observedTwist !== 1 && observedTwist !== -1) {
    throw new RangeError('Choose the simulated twist +1 or −1.');
  }
  let remaining = [...candidates];
  for (const p of new Set(primes)) {
    if (!probePrimes.includes(p)) throw new RangeError('Choose a listed good prime.');
    const base = frobeniusProbe(3, 128, p, 1).trace;
    const observed = frobeniusProbe(3, 128, p, observedTwist).trace;
    remaining = remaining.filter(d => character(d,p)*base === observed);
  }
  return remaining;
}
