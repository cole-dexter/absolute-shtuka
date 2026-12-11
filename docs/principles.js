// Each preset is a reduced point x=a/c of P¹(Q) with 1−x=b/c.
// The Dirichlet character is fixed across triples; only the displayed primes vary.
import {arithmeticModel, triples} from './models.js?v=accuracy-1';

function reducedFraction(n, d) {
  let a = n, b = d;
  while (b !== 0n) [a, b] = [b, a % b];
  return [n/a, d/a];
}

function fractionText([n, d]) {
  return d === 1n ? String(n) : n+'/'+d;
}

function primeData(p, boundary, depth) {
  const atInfinity = boundary === '∞';
  const local = atInfinity ? '1/x' : boundary === '1' ? '1 − x' : boundary === '0' ? 'x' : null;
  const vx = atInfinity ? -depth : boundary === '0' ? depth : 0;
  const vOneMinusX = atInfinity ? -depth : boundary === '1' ? depth : 0;

  // χ₋₄ is the primitive quadratic character mod 4. At s=2,
  // (1−χ₋₄(p)/p²)⁻¹ is rational, including the factor 1 at the ramified prime 2.
  const chi = p === 2 ? 0 : p % 4 === 1 ? 1 : -1;
  const square = BigInt(p) ** 2n;
  const factor = reducedFraction(square, square - BigInt(chi));
  const count = depth ? Math.log(p) : 0;
  return {
    factor,
    place: {
      p, boundary, local, depth, vx, vOneMinusX, chi,
      radicalFactor: depth ? p : 1,
      count, fullCount: depth*count, eulerFactor: fractionText(factor)
    }
  };
}

function eulerProduct(entries) {
  let n = 1n, d = 1n;
  for (const {factor} of entries) {
    [n,d] = reducedFraction(n*factor[0], d*factor[1]);
  }
  return fractionText([n,d]);
}

/** Compute the local terms for this preset. Exact fractions are returned as strings. */
export function principleModel(tripleIndex = 0, includeSeven = false) {
  if (!Number.isInteger(tripleIndex) || tripleIndex < 0 || tripleIndex >= triples.length) {
    throw new RangeError('Choose a listed coprime triple.');
  }
  const triple = triples[tripleIndex];
  const [a,,c] = triple;
  const support = arithmeticModel(tripleIndex).contacts.map(({p, boundary, depth}) =>
    primeData(p, boundary, depth));
  const entries = [...support];
  if (includeSeven && !support.some(({place})=>place.p === 7)) {
    entries.push(primeData(7, null, 0));
    entries.sort((u,v)=>u.place.p-v.place.p);
  }
  const places = entries.map(entry=>entry.place);
  return {
    triple: [...triple], places,
    radical: places.reduce((product,place)=>product*place.radicalFactor,1),
    height: Math.max(a,c), logHeight: Math.log(Math.max(a,c)),
    // h([x:1]) = Σ log max(1, |x|ᵥ). The reduced denominator supplies
    // every finite term. Our positive triples have 0 < a/c < 1 at the real place.
    realHeightTerm: Math.log(Math.max(1, a/c)),
    truncatedCount: places.reduce((total,place)=>total+place.count,0),
    fullCount: places.reduce((total,place)=>total+place.fullCount,0),
    supportEulerProduct: eulerProduct(support), eulerProduct: eulerProduct(entries)
  };
}
