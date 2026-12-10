// Point-count convention: P_p(T) = T² − a_p T + p, the characteristic
// polynomial of geometric Frobenius on H¹ étale (auxiliary prime ℓ ≠ p).
// This computes its two coefficients, with no choice of cohomological basis.
export function frobeniusProbe(a, c, p, d = 1) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(c) || c === 0) {
    throw new RangeError('The Legendre parameter needs an integer numerator and nonzero denominator.');
  }
  if (d !== 1 && d !== -1) throw new RangeError('Choose the twist +1 or −1.');
  if (!Number.isSafeInteger(p * p) || p < 2 || !Number.isInteger(p)) {
    throw new RangeError('Use a prime with exactly representable residue products.');
  }
  for (let divisor = 2; divisor * divisor <= p; divisor++) {
    if (p % divisor === 0) throw new RangeError('The probe requires a prime.');
  }

  const mod = value => ((value % p) + p) % p;
  // Only common factors of p affect reduction of this projective section.
  while (a % p === 0 && c % p === 0) {
    a /= p;
    c /= p;
  }

  const unavailable = (lambda, reason) => ({
    good: false, prime: p, lambda, reason,
    points: null, trace: null, determinant: null, character: null, ordinary: null
  });
  if (p === 2) return unavailable(null, 'This Legendre equation requires odd characteristic.');
  if (mod(c) === 0) return unavailable(null, 'The parameter meets infinity at this prime.');

  const denominator = mod(c);
  let inverse = 1;
  while (mod(denominator * inverse) !== 1) inverse++;
  const lambda = mod(mod(a) * inverse);
  if (lambda === 0 || lambda === 1) {
    return unavailable(lambda, 'Two branch points coincide at λ = ' + lambda + '.');
  }

  // Multiplicities of y², including y = 0 once, give an exact affine count.
  const roots = new Uint8Array(p);
  for (let y = 0; y < p; y++) roots[mod(y * y)]++;
  let points = 1; // The smooth projective cubic has one point at infinity.
  for (let z = 0; z < p; z++) {
    const cubic = mod(z * (z - 1)) * (z - lambda);
    points += roots[mod(d * cubic)];
  }
  const trace = p + 1 - points;
  return {
    good: true, prime: p, lambda, points, trace, determinant: p,
    character: roots[mod(d)] - 1, ordinary: trace % p !== 0
  };
}

// Extended Euclid for the small, exactly representable moduli of the experiment.
function unitInverse(value, modulus) {
  let r = modulus, next = value, u = 0, nextU = 1;
  while (next) {
    const q = Math.floor(r / next);
    [r, next] = [next, r - q*next];
    [u, nextU] = [nextU, u - q*nextU];
  }
  if (r !== 1) throw new RangeError('The period denominator is not a unit.');
  return ((u % modulus) + modulus) % modulus;
}

/**
 * Evaluate the ordinary Legendre unit eigenvalue to two p-adic digits.
 * The UI uses selected good primes up to 31. At a nonsmooth or
 * supersingular fiber there is no ordinary comparison to display.
 *
 * Beukers–Vlasenko, Dwork Crystals II, eq. (1); Kedlaya, p-adic
 * Differential Equations, Thms 0.3.5, 0.3.8 (sign and unit root).
 */
export function unitRootComparison(probe) {
  if (!probe.good || !probe.ordinary) return null;
  const {prime:p, lambda, trace, character} = probe;
  if (p > 31) throw new RangeError('The interactive period experiment uses primes up to 31.');
  const modulus = p*p;
  const reduce = value => ((value % modulus) + modulus) % modulus;
  // λ^p is the unique lift of λ satisfying z^p = z modulo p².
  const teichmuller = Number(BigInt(lambda) ** BigInt(p) % BigInt(modulus));
  const argument = reduce(teichmuller * unitInverse(16 % modulus, modulus));
  let power = 1, binomial = 1n, sum = 0, denominator = 0;
  for (let k = 0; k < modulus; k++) {
    // Coefficient of z^k is binom(2k,k)^2/16^k. Integer recurrence avoids
    // dividing by k+1 in a residue ring where it may not be invertible.
    const b = Number(binomial % BigInt(modulus));
    sum = reduce(sum + b*b*power);
    if (k === p-1) denominator = sum;
    power = reduce(power * argument);
    binomial = binomial * BigInt(4*k+2) / BigInt(k+1);
  }
  const numerator = sum;
  const sign = (p % 4 === 1 ? 1 : -1) * character;
  const periodRoot = reduce(sign * numerator * unitInverse(denominator, modulus));

  // Independently, the unit eigenvalue obeys u = trace − p/u.
  // Reducing first modulo p gives u ≡ trace; one lift gives u modulo p².
  const nonzeroResidue = (trace % p + p) % p;
  const henselRoot = reduce(trace - p*unitInverse(nonzeroResidue,p));
  return {modulus,teichmuller,numerator,denominator,sign,periodRoot,henselRoot};
}
