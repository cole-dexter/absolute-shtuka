"""Exact two-variable Taylor expansions for COUPLED-DERIVATIVES.md."""

from collections import defaultdict
from fractions import Fraction
from math import comb, factorial


def valuation(n, p):
    """The p-adic valuation of a nonzero integer."""
    assert n
    order = 0
    while n % p == 0:
        n //= p
        order += 1
    return order


def series(p, limit, higher):
    """Expand exp(c G) with c^(p-1) = p^(2-p), recording (p-1)*v."""
    # G = Gamma_1, optionally plus Gamma_1^p and Gamma_3.
    terms = {(p, 1): 1, (1, p): 1}
    if higher:
        for a in range(p + 1):
            terms[p*a + p-a, a + p*(p-a)] = comb(p, a)
        terms[p**3, 1] = terms[1, p**3] = 1
    powers = {(0, 0): 1}
    coeff = defaultdict(lambda: defaultdict(Fraction))
    for m in range(limit // (p + 1) + 1):
        q, r = divmod(m, p - 1)
        denom = factorial(m) * p**((p - 2)*q)
        next_power = defaultdict(int)
        for (j, k), value in powers.items():
            coeff[j, k][r] += Fraction(value, denom)
            for (u, w), weight in terms.items():
                if j + k + u + w <= limit:
                    next_power[j + u, k + w] += value * weight
        powers = next_power
    # Different residual powers c^r have distinct valuations modulo 1.
    return {
        index: min((p - 1) * (valuation(x.numerator, p)
                               - valuation(x.denominator, p)) - (p - 2)*r
                   for r, x in row.items() if x)
        for index, row in coeff.items()
    }


def check(p):
    limit = max(138, p*(p + 1))
    q = p*p - 1
    v = [valuation(factorial(i), p) for i in range(limit + 1)]
    f = [(p - 2)*i + (p - 1)*v[i] for i in range(limit + 1)]
    basic = series(p, limit, False)
    higher = series(p, limit, True)
    best = {}
    bounds = {}
    for n in range(limit + 1):
        for j in range(n + 1):
            k = n - j
            # Allow multiplication by any integral monomial W. This takes
            # the minimum over the rectangle of coefficients up to (j, k).
            best[j, k] = min(basic.get((j, k), 0), best.get((j-1, k), 0),
                             best.get((j, k-1), 0))
            cost = max(f[a] + f[b]
                       for a in range(min(j // p, k) + 1)
                       for b in range(min(j - p*a, (k - a) // p) + 1))
            assert best[j, k] == -cost
            assert higher.get((j, k), 0) >= -cost
            # Valuations of the unscaled derivatives in uniformizer units.
            bound = bounds[j, k] = q*(v[j] + v[k]) - n - (p + 1)*cost
            if j == p*k:
                assert basic[j, k] == -cost
                assert bound == q*v[k]
                assert valuation(factorial(j) // p**k, p) == v[k]
            if n <= 2*p + 2:
                for r in range(j + 1):
                    for s in range(k + 1):
                        binomial = comb(j, r) * comb(k, s)
                        assert bound <= (bounds[r, s] + bounds[j-r, k-s]
                                         + q*valuation(binomial, p))

    # Columns W=1 and W=z^p w. The second entry of column two vanishes,
    # so there is only one nonzero term in the determinant.
    for m in range(1, limit // (p + 1) + 1):
        i, j = p*m, m
        assert basic[i, j] == basic[j, i]
        assert (j-p, i-1) not in basic
        row_factor = q*(v[i] + v[j]) - i - j
        det = 2*row_factor + (p + 1)*(basic[j, i] + basic[i-p, j-1])
        assert det == q*(2*v[m] + valuation(m, p)) + (p + 1)*(p - 2)
        # For either exponential, every nonconstant monomial W gives
        # the required extra divisibility, even with higher couplings.
        for expansion in (basic, higher):
            assert expansion[i, j] == expansion[j, i]
            for (r, s), order in expansion.items():
                if r <= i and s <= j and r+s < i+j:
                    assert row_factor + (p + 1)*order >= det - q*v[m]
    print(f"p={p}, {len(bounds)} mixed orders, J(p,1)={factorial(p-1)}, "
          f"determinant checks through m={m}, last valuation={Fraction(det, q)}")


if __name__ == "__main__":
    for prime in (5, 7, 11):
        check(prime)
