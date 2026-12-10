// Monodromy on integral homology for the Legendre family over C minus {0,1}.
// Columns are cycles. For the chosen based loops, walking 0, 1, infinity gives
// M_infinity M_1 M_0 = I. Changing base paths or homology basis conjugates matrices.
export const monodromyMatrices = {
  zero: [[1, 2], [0, 1]],
  one: [[1, 0], [-2, 1]],
  infinity: [[-3, -2], [2, 1]]
};

/** Transport an integral cycle along a chronological word of based loops. */
export function transport(initialVector, word) {
  if (initialVector.length !== 2 || !initialVector.every(Number.isSafeInteger)) {
    throw new RangeError('A cycle needs two safe integer coordinates.');
  }
  let [a, b] = initialVector.map(BigInt);
  for (const leg of word) {
    if (!Object.hasOwn(monodromyMatrices, leg)) {
      throw new RangeError('Unknown Legendre loop.');
    }
    const [[p, q], [r, s]] = monodromyMatrices[leg];
    [a, b] = [BigInt(p) * a + BigInt(q) * b, BigInt(r) * a + BigInt(s) * b];
  }
  const result = [Number(a), Number(b)];
  if (!result.every(Number.isSafeInteger)) {
    throw new RangeError('This cycle exceeds the exact numerical drawing range.');
  }
  return result;
}

export function agmWithOne(value) {
  if (!(value > 0) || !Number.isFinite(value)) {
    throw new RangeError('The arithmetic-geometric mean needs a positive finite input.');
  }
  let arithmetic = 1;
  let geometric = value;
  while (Math.abs(arithmetic - geometric) > Number.EPSILON * arithmetic) {
    [arithmetic, geometric] = [(arithmetic + geometric) / 2, Math.sqrt(arithmetic * geometric)];
  }
  return (arithmetic + geometric) / 2;
}

/** Imaginary part of tau = i K(1-lambda)/K(lambda) in elliptic parameter notation. */
export function periodRatio(lambda) {
  if (!(lambda > 0 && lambda < 1) || !Number.isFinite(lambda)) {
    throw new RangeError('Choose a real Legendre parameter strictly between 0 and 1.');
  }
  // DLMF 19.8.5 uses modulus k, with lambda = k².
  return agmWithOne(Math.sqrt(1 - lambda)) / agmWithOne(Math.sqrt(lambda));
}
