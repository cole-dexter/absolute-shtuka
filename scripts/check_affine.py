"""Small exact checks for the division, recovery and torsion calculations."""
from fractions import Fraction
from itertools import product
from math import gcd, isqrt, prod


def check_fibers(p):
    """Exhaust affine permutations and count fixed points by enumeration."""
    vectors = list(product(range(p), repeat=2))
    misses = total = 0
    by_sign = {1: [0, 0], -1: [0, 0]}
    for a, b, c, d in product(range(p), repeat=4):
        if (a*d - b*c) % p == 0:
            continue
        images = [((a*x+b*y) % p, (c*x+d*y) % p) for x, y in vectors]
        assert len(set(images)) == p*p
        perm = [vectors.index(v) for v in images]
        sign = (-1)**sum(x > y for i, x in enumerate(perm) for y in perm[i+1:])
        counts = [sum((x+u) % p == X and (y+v) % p == Y
                      for (x, y), (X, Y) in zip(images, vectors)) for u, v in vectors]
        assert counts[0] in (1, p, p*p)
        assert set(counts) <= {0, counts[0]} and sum(counts) == p*p
        misses += counts.count(0)
        total += p*p
        by_sign[sign][0] += counts.count(0)
        by_sign[sign][1] += p*p
    if p == 2:
        assert Fraction(*by_sign[1]) == Fraction(1, 4)
        assert Fraction(*by_sign[-1]) == Fraction(1, 2)
    rate = Fraction(misses, total)
    assert rate == Fraction(p*p-1, p**3)
    return rate


def check_pair_orbits():
    for n in range(1, 9):
        for m in range(1, n+1):
            if n % m:
                continue
            sl, gl = set(), set()
            for a, b, c, d in product(range(n), repeat=4):
                det = a*d - b*c
                if gcd(det, n) != 1:
                    continue
                pair = (a, c, (b*(n//m)) % n, (d*(n//m)) % n)
                gl.add(pair)
                if (det-1) % n == 0:
                    sl.add(pair)
            assert len(sl) == m*n*n*prod(Fraction(p*p-1, p*p)
                                          for p in (2, 3, 5, 7) if n % p == 0)
            assert len(gl) == len(sl)*sum(gcd(i, m) == 1 for i in range(m))
            if n == m == 6:
                assert [25*len(sl)//i for i in (6, 2)] == [600, 1800]


def check_halves():
    # A fixed positive example with squarefree discriminant. In addition
    # to the criterion, check a direct obstruction to halving modulo 13.
    a = 1271
    delta = 64*a**3+27
    factors = (7, 5087, 3690259)
    assert prod(factors) == delta and len(set(factors)) == len(factors)
    assert all(all(p % i for i in range(2, isqrt(p)+1)) for p in factors)
    assert a**9 > 144**2 and a % 3
    assert all(((x*x-a)**2 - 2*x) % 13 for x in range(13))

    def parameter(u):
        return 4*u**4 - 2*u

    for target in (a, -1, 105204, 133294, 7549054):
        u, modulus = 5, 53
        for _ in range(8):
            assert (parameter(u)-target) % modulus == 0
            v = u + modulus * (((1-u)*pow(modulus, -1, 3)) % 3)
            b = parameter(v)
            assert b != target and b % 3 and (b-target) % modulus == 0
            x, y = 2*v*v, 4*v**3-1
            assert y*y+y == x**3+b*x
            slope = Fraction(3*x*x+b, 2*y+1)
            assert slope**2-2*x == 0 and slope*x-y-1 == 0
            u += modulus * (((target-parameter(u))//modulus *
                              pow(16*u**3-2, -1, 53)) % 53)
            modulus *= 53


def check_order_bits():
    for p in (2, 3):
        for n in range(1, 5):
            m = p**n
            for offset in (1, 2, 3, 4, 6, 8, 9, 16, 27, m):
                disagreements = sum((u == 0) != ((u+offset*v) % m == 0)
                                    for u, v in product(range(m), repeat=2))
                assert disagreements == 2*(m-gcd(m, offset))
    check_certificate(66239, {0: 32928, 13: 1029}, 21952)
    check_certificate(220147, {12: 130, 28: 3445})


def check_certificate(q, orders, v_order=None):
    # Independent certificates by chord and tangent on (2y+1)^2=4x^3-1780x+1.
    assert all(q % i for i in range(2, isqrt(q)+1))

    def add(P, Q):
        if P is None or Q is None:
            return Q if P is None else P
        (x, y), (u, v) = P, Q
        if x == u and (y+v+1) % q == 0:
            return None
        if x == u:
            slope = (3*x*x-445)*pow(2*y+1, -1, q)
        else:
            slope = (v-y)*pow(u-x, -1, q)
        z = (slope*slope-x-u) % q
        return z, (slope*(x-z)-y-1) % q

    def order(P):
        x, y = P
        assert (x**3-445*x-y*y-y) % q == 0
        Q, n = P, 1
        while Q is not None:
            Q, n = add(Q, P), n+1
            assert n <= q + 1 + isqrt(4*q)
        return n

    U, V = (0, 0), (q-17, 51)
    if v_order:
        assert order(V) == v_order
    for j, expected in orders.items():
        P = U
        for _ in range(2*j):
            P = add(P, V)
        assert order(P) == expected


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    assert prod(check_fibers(p) for p in (2, 3, 5)) == Fraction(8, 375)
    check_pair_orbits()
    check_halves()
    check_order_bits()
    print("Affine fibers, sign, pair orbits, local lifts and order recovery passed.")
