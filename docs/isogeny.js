// Complex elliptic fibers C/(Z + tau Z), tau purely imaginary.
// Isogenies here change the marked period lattice. The chosen kernel has order p.
function requireOddPrime(p) {
  if (!Number.isSafeInteger(p) || p < 3 || p % 2 === 0) throw new RangeError('Choose an odd prime.');
  for (let divisor = 3; divisor*divisor <= p; divisor += 2) {
    if (p % divisor === 0) throw new RangeError('Choose an odd prime.');
  }
}

/** Representatives for the lines in E[p]. A pair (a,b) represents (a + b*tau)/p. */
export function cyclicSubgroups(p) {
  requireOddPrime(p);
  const lines = Array.from({length:p}, (_, k) => [1, k]);
  lines.push([0, 1]);
  return lines;
}

function gcd(a,b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b > 0) [a,b] = [b,a % b];
  return a;
}

/**
 * Quotient by <1/p> ('real') or <tau/p> ('imaginary'), or the original fiber.
 * Returns the period ratio Im(tau') and the direct and dual maps on H1 in marked
 * bases. 'cycle' retains all traversals; 'primitive' records the oriented slope.
 */
export function quotientFiber(sourceRatio, p, kernel = 'original', cycle = [1, 0]) {
  requireOddPrime(p);
  if (!Number.isFinite(sourceRatio) || sourceRatio <= 0) throw new RangeError('The period ratio must be positive.');
  if (!['original','real','imaginary'].includes(kernel)) throw new RangeError('Choose an available kernel.');
  if (!Array.isArray(cycle) || cycle.length !== 2 || !cycle.every(Number.isSafeInteger)) {
    throw new RangeError('A cycle needs two safe integer coordinates.');
  }
  // Real quotient: scale C/(p^-1 Z + tau Z) by p. Imaginary quotient: use
  // C/(Z + (tau/p) Z) directly. The identity baseline has degree one.
  const horizontal = kernel === 'real' ? p : 1;
  const vertical = kernel === 'imaginary' ? p : 1;
  const ratio = sourceRatio * (horizontal/vertical);
  const image = [horizontal * cycle[0], vertical * cycle[1]];
  if (!image.every(Number.isSafeInteger) || !Number.isFinite(ratio) || ratio <= 0) {
    throw new RangeError('The quotient exceeds the numerical drawing range.');
  }
  const multiplicity = gcd(...image);
  return {
    kernel, p, ratio, degree: horizontal * vertical,
    map: [[horizontal, 0], [0, vertical]], dual: [[vertical, 0], [0, horizontal]],
    cycle: image, primitive: multiplicity ? image.map(v => v/multiplicity) : [0, 0], multiplicity
  };
}

/** Monodromy action on the p+1 cyclic kernels, in coordinates of the marked lattice. */
export function transportKernel(generator, matrix, p) {
  requireOddPrime(p);
  if (!Array.isArray(generator) || generator.length !== 2 || !generator.every(Number.isSafeInteger) ||
      !Array.isArray(matrix) || matrix.length !== 2 ||
      !matrix.every(row => Array.isArray(row) && row.length === 2 && row.every(Number.isSafeInteger))) {
    throw new RangeError('A kernel generator and transport matrix need integral coordinates.');
  }
  const modulus = BigInt(p);
  const mod = value => (value % modulus + modulus) % modulus;
  const [[a,b],[c,d]] = matrix.map(row => row.map(BigInt));
  if (mod(a*d-b*c) === 0n) throw new RangeError('The transport must be invertible modulo p.');
  const [u,v] = generator.map(BigInt);
  const x = mod(a*u+b*v), y = mod(c*u+d*v);
  if (x === 0n && y === 0n) throw new RangeError('The zero vector generates no cyclic order-p subgroup.');
  if (x === 0n) return [0,1];
  // In F_p, x^(p−2) is the inverse of x; normalize (x,y) to (1,y/x).
  let exponent = modulus - 2n, base = x, inverse = 1n;
  while (exponent > 0n) {
    if (exponent % 2n) inverse = mod(inverse*base);
    base = mod(base*base);
    exponent /= 2n;
  }
  return [1,Number(mod(y*inverse))];
}

// The two parameters of the marked degree-three correspondence, with t=n/m.
// Fractions stay exact. Punctures are excluded because their fibers are singular.
export function degreeThreeParameters(n, m = 1n) {
  if (typeof n !== 'bigint' || typeof m !== 'bigint') {
    throw new TypeError('Use bigint numerator and denominator for the correspondence parameter.');
  }
  const linear = 2n * n + m, plus = m + n, minus = m - n;
  if (m === 0n || plus === 0n || minus === 0n || linear === 0n || n === 0n || n === -2n * m) {
    throw new RangeError('Choose a parameter over a smooth Legendre fiber.');
  }
  function reduce(num, den) {
    if (den < 0n) { num = -num; den = -den; }
    let a = num < 0n ? -num : num;
    let b = den;
    while (b) [a,b] = [b, a % b];
    return [num / a, den / a];
  }
  return {
    source: reduce(linear * m**3n, minus * plus**3n),
    target: reduce(linear**3n * m, minus**3n * plus),
    kernelX: reduce(m**2n, minus * plus)
  };
}
