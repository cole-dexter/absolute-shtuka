import {degreeThreeParameters} from './isogeny.js';
import {periodRatio} from './legendre.js';
import {primeFactors} from './models.js?v=library-1';

// These integer branches have 0 < α < β < 1. The selected quotient
// divides the imaginary period by 3. All displayed integers are safe here.
export const branches = [-5, -4, -3, -8];
export const weights = ['once', 'twice', 'none', 'depth'];

function contactData([numerator, denominator]) {
  const a = Number(numerator);
  const c = Number(denominator);
  const b = c - a;
  const primes = primeFactors(a*b*c);
  const radical = primes.reduce((r,p)=>r*p, 1);
  return {a,b,c,primes,radical,ratio:periodRatio(a/c)};
}

function orderAtThree(n) {
  let order = 0;
  while (n % 3 === 0) {
    order++;
    n /= 3;
  }
  return order;
}

function fraction(n,d) {
  let a=n, b=d;
  while (b) [a,b]=[b,a%b];
  return {n:n/a, d:d/a};
}

function denominator({a,b,c,radical}, rule) {
  switch (rule) {
    case 'once': return radical;
    case 'twice': return radical**2;
    case 'none': return 1;
    case 'depth': return a*b*c;
  }
}

export function compareBranch(t, rule='once') {
  if (!branches.includes(t) || !weights.includes(rule)) throw new RangeError('Unknown branch or counting rule.');
  const pair = degreeThreeParameters(BigInt(t));
  const source = contactData(pair.source);
  const target = contactData(pair.target);
  const left = denominator(source,rule);
  const right = denominator(target,rule);

  // β'/α' = (β/α)·(t+2)²/(3t²). Cancel β/α against the two
  // parameter units before multiplying so the arithmetic stays exact.
  const ticks = fraction((t+2)**2 * source.b * right, 3*t*t * target.b * left);

  // Independently pass from the Vélu multiplier (t−1)/(t+1) to
  // minimal differential units at 3. The dual forces index one elsewhere.
  const scale = point => Math.ceil(orderAtThree(point.c)/2);
  const order = orderAtThree(t-1) - orderAtThree(t+1) + scale(source) - scale(target);
  const pullback = 3**order;
  const area = fraction(pullback**2,3);
  return {source,target,left,right,ticks,pullback,area};
}
