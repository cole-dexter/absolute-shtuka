"""Exact checks for the quadratic lift experiment in RAMIFICATION.md. No packages."""

from fractions import Fraction as F
from math import gcd, isqrt, prod


def primes(n):
    """Prime factors with multiplicity, by trial division of each linear factor."""
    p = 2
    while p*p <= n:
        while n % p == 0:
            yield p
            n //= p
        p += 1
    if n > 1:
        yield n


def check(k):
    r, f, g = 16*k+5, 4*k+1, 144*k+37
    n, a, P = 17*r-16, f*g, f*g*r
    factors = [p for m in (r, f, g) for p in primes(m)]
    if len(factors) != len(set(factors)):
        return None
    assert prod(factors) == P and P % 4 == n % 4 == 1
    assert n*n-128*a == r*r
    # Completing the square gives X(X+S)(X+T).
    S, T = F(n+r, 8), F(n-r, 8)
    assert S+T == F(n, 4) and S*T == 2*a and a == (r-1)*S
    assert 0 < S/3 < T < S

    # Y^2+XY=X^3+B X^2+2a X. Check every bad prime and its node.
    B = (n-1)//4
    b2, b4, b8 = 1+4*B, 4*a, -4*a*a
    delta, c4 = -b2*b2*b8 - 8*b4**3, b2*b2 - 24*b4
    assert delta == (2*P)**2 and gcd(c4, delta) == 1
    m = P-a
    for p in [2] + factors:
        x = 0 if 2*a % p == 0 else -n*pow(8, -1, p) % p
        y = 0 if p == 2 else -x*pow(2, -1, p) % p
        assert (y*y+x*y-x**3-B*x*x-2*a*x) % p == 0
        assert (y-3*x*x-2*B*x-2*a) % p == (2*y+x) % p == 0
        assert (x+m) % p == 0

    # The columns for 2 sqrt(P) and 2 sqrt(P) theta in basis 1, theta,
    # theta=(1+sqrt(P))/2, give the norm of J by determinant.
    J_norm = abs((-2)*2 - 4*(P-1))
    assert J_norm == 4*P and P*J_norm == (2*P)**2
    # In J the two parities agree. The trace 2*P*j is a multiple of
    # 2*(2*P) exactly in the even class, retaining the rational optimum.
    assert [j for j in (0, 1) if (2*P*j) % (4*P) == 0] == [0]
    assert n+r == 2*g and g-r == 32*f and gcd(r, g) == 1

    # The compact oval lies in [-S,-T] and pi/area <= S/pi < S/3.
    # Therefore -S < gamma < 0. Put v=a-gamma in (a,a+S).
    # Over K the two parity classes minimize at m and -a +/- sqrt(P).
    # Squared distances are (P-v)^2 and v^2+P. Compare at the worst
    # endpoint v=a+S, since the first decreases and the second increases.
    v = a+S
    assert 0 < a < v < P
    ratio_sq = (P-v)**2 / (v*v+P)
    assert ratio_sq == (r-2)**2 / (1 + (r-1)/(r*S))
    assert ratio_sq > (r-F(9, 4))**2 > 1
    hundredths = isqrt((10000*ratio_sq.numerator)//ratio_sq.denominator)
    return r, n, a, P, S, hundredths


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so all exact checks are enabled.")
    examples = {5: 287, 53: 5078, 149: 14678, 1013: 101077, 10005: 1000277}
    count = 0
    for k in range(1000):
        row = check(k)
        if row is None:
            continue
        count += 1
        r, n, a, P, S, h = row
        if r in examples:
            assert examples.pop(r) == h
            print(f"r={r} n={n} a={a} P={P} S={S} ratio > {h//100}.{h%100:02}")
    assert not examples
    print(f"Verified {count} squarefree examples for 0 <= k < 1000.")
