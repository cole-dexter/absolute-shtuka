// Standalone so the figure also works from a file:// checkout.
// Coefficients in increasing order. See research/jets/ABELIAN-QUOTIENT.md.
const structureModel = (() => {
  const groups = {
    curve: {label: 'Elliptic curve', equation: 'y² = x³ + 576', g: 1,
      polynomials: {5: [5, 0, 1], 7: [7, 1, 1]}},
    torus: {label: 'Norm-one torus', equation: 'α³ = 2', g: 2,
      polynomials: {5: [-25, 0, 1], 7: [49, 7, 1], 31: [-31, 1]}},
    surface: {label: 'Genus-two Jacobian', equation: 'y² = x⁵ + x² + 2', g: 2,
      polynomials: {5: [25, -5, 5, -1, 1], 11: [121, -33, 7, -3, 1]}},
  };

  function calculate(group, p, r) {
    const {g, polynomials, label, equation} = groups[group];
    const c = polynomials[p];
    const d = c.length - 1;
    const content = Math.abs(c[0]) / p;
    const minimum = content * p ** r;
    const transfer = Array.from({length: d}, (_, i) =>
      Array.from({length: d}, (_, j) => i === j ? minimum : 0));
    // Solve T times the preceding row = current row, modulo the polynomial.
    for (let i = 0; i < r; ++i) {
      const first = transfer[0];
      const last = -first[0] / c[0];
      transfer.unshift(first.slice(1).map((a, j) => a + last * c[j+1]).concat(last));
    }
    const quotient = Array.from({length: r}, (_, i) =>
      Array.from({length: d + r}, (_, j) => c[j-i] || 0));
    const a = c.findIndex(n => n % p);
    return {c, d, g, label, equation, content, minimum, transfer, quotient,
      pointExponent: (d-a)*r*g, lengthExponent: (a-1)*r*g};
  }

  // Exact digits of log(u^n)/5 in Z_5[α], α³=2. Since u=(1-α)²,
  // u^(-1)=(1+α+α²)². Work modulo 125 before dividing by 5.
  function mark(include31, digits, primary = false) {
    function times([a,b,c], [d,e,f]) {
      return [a*d + 2*(b*f+c*e), a*e+b*d+2*c*f, a*f+b*e+c*d]
        .map(n => (n % 125 + 125) % 125);
    }
    // At 5 the local 2-primary projection is u^n with n = 1 mod 4,
    // n = 0 mod 25. The order of u mod 125 divides 4 * 25.
    const exponent = -24 * (include31 ? -30 : 1) * (primary ? 25 : 1);
    let base = exponent < 0 ? [1,1,1] : [1,-1,0];
    let value = [1,0,0];
    for (let n = 2*Math.abs(exponent); n; n >>= 1) {
      if (n % 2) value = times(value, base);
      base = times(base, base);
    }
    const z = value.map((n, i) => (n - (i === 0 ? 1 : 0)) / 5);
    const square = times(z, z);
    // 5/2 = 15 mod 25. All subsequent logarithm terms vanish mod 25.
    const log = z.map((n, i) => (n - 15*square[i] + 25*125) % 25);
    return Array.from({length: digits}, (_, i) =>
      log.map(n => Math.floor(n / 5**i) % 5));
  }

  return {groups, calculate, mark};
})();
if (typeof module !== 'undefined') module.exports = structureModel;
