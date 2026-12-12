"""Exact checks of the beta moments, the Pell endpoint and the Hankel valuation."""

from fractions import Fraction as Q
from math import comb, isqrt, lcm


def sequences(limit):
    """Index n stores M_n and the sum of D_0,...,D_(n-1) over Q."""
    moments, sums = [Q(0)], [Q(0)]
    d = Q(1)
    for j in range(limit):
        c = Q((-12)**j, (2*j + 1)*comb(2*j, j))
        b = Q(1, 6*j + 1) - Q(1, 6*j + 5)
        moments.append(2*(-1)**j*c - b - moments[-1])
        sums.append(sums[-1] + d)
        d *= Q(-3*(6*j + 5), 6*j + 8)
    return moments, sums


def residue(q, p):
    return q.numerator * pow(q.denominator, -1, p) % p


def point_digit(p):
    """Use H+T = (-2,-1) on y^2 = x^3 + 9. Here dy/eta = 12."""
    x, y = -2, -1
    mod = p*p
    for j in range(1, 2*p):
        if (x + 2) % p == 0 and (y - 1) % p == 0:
            return ((y - 1) // p) * pow(2*(j + 1), -1, p) % p
        slope = 3*x*x*pow(2*y, -1, mod) if j == 1 else (y + 1)*pow(x + 2, -1, mod)
        u = (slope*slope - x + 2) % mod
        x, y = u, (slope*(x - u) - y) % mod
    raise AssertionError(f"no return at {p}")


def check_pell(p, n):
    a, b = 1, 0
    for _ in range(p - (-1)**n):
        a, b = (2*a + 3*b) % (p*p), (a + 2*b) % (p*p)
    chi = {1: 1, 5: -1, 7: -1, 11: 1}
    total = sum(chi.get(i % 12, 0) * pow(i, -1, p) for i in range(1, p))
    assert a == 1 and b == (total % p)*p


def hankel(d, start, size):
    """Unpivoted rational elimination checks positivity of all leading minors."""
    rows = [[d[start+i+j] for j in range(size)] for i in range(size)]
    det = Q(1)
    for i, row in enumerate(rows):
        assert row[i] > 0
        det *= row[i]
        for other in rows[i+1:]:
            ratio = other[i] / row[i]
            for k in range(i+1, size):
                other[k] -= row[k]*ratio
    return det


def main():
    limit = 2000
    M, sums = sequences(limit // 3 + 1)
    d = [-M[2*i+1] + Q(1, 12*i+5) + 3*sums[2*i+1] for i in range(len(M)//2)]
    assert d[:2] == [2, Q(309021, 80080)]
    common = 1
    for i, value in enumerate(d):
        common = lcm(common, *range(max(1, 12*i - 6), 12*i + 6))
        assert (common << (4*i)) % value.denominator == 0
        assert 0 < value <= 2*9**i
    for start in range(4):
        hankel(d, start, 8)
    count = pole_tests = 0
    hits = []
    for p in range(5, limit + 1):
        if any(p % i == 0 for i in range(2, isqrt(p) + 1)):
            continue
        n = (p + 1) // 6
        check_pell(p, n)
        digit = -2*M[n]
        if p % 6 == 5:
            digit += Q(2, p) + 6*sums[n]
        assert residue(digit, p) == point_digit(p), p
        count += 1
        if digit.numerator % p == 0:
            hits.append(p)
        if p % 12 == 5:
            s = (p - 5) // 12
            assert digit == 2*d[s]
            for i in range(2*s + 1):
                assert residue(p*d[i], p) == (0 if i <= s else p - 1)
            if s <= 10:
                for r in range(s + 1):
                    size = s - r + 1
                    det = hankel(d, r, size)
                    sign = (-1)**(size*(size-1)//2)
                    assert residue(p**(size-1) * det - sign*d[r], p) == 0
            pole_tests += 1
    assert hits == [181]
    print(f"Pell and point digits agree with their sums at {count} primes, hits {hits}.")
    print(f"Pole ranges verified at {pole_tests} inert primes, small Hankel tests passed.")


if __name__ == "__main__":
    main()
