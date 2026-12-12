"""SageMath checks for KS-RECOVERY.md. Run sage -python scripts/verify_ks_recovery.py.

Predict 5-adic distances from Eisenstein integer arithmetic first, then
compute the Newton polygons of independent Hilbert class polynomials
and resultants of pairs of those polynomials using PARI.
"""
from collections import Counter
from fractions import Fraction
from itertools import combinations_with_replacement, product
from math import isqrt

from sage.all import ZZ, pari


if not __debug__:
    raise SystemExit("Run without -O to enable the arithmetic assertions.")


def norm(x, y):
    return x*x - x*y + y*y


def rotations(z):
    """Multiply x+y*omega by 1, omega, omega^2 in that order."""
    x, y = z
    return (z, (-y, x-y), (y-x, -x))


def coordinates(D, p):
    """Enumerate endomorphisms a+b*Pi of trace -1, discriminant D."""
    assert D < -3 and D % 4 == 1 and ZZ(-D).is_squarefree()
    assert pow(D, (p-1)//2, p) == p-1
    N = (1-D)//4
    # a=(u-omega)/lambda, b=(x+y*omega)/lambda, lambda=omega-omega^2.
    # 3N = u^2+u+1 + p N(x+y*omega). Enumerate both u roots.
    bound = isqrt(6*N//p)
    reps = Counter()
    for x, y in product(range(-bound, bound+1), repeat=2):
        t = 3*N - p*norm(x, y)
        if t < 1:
            continue
        r = isqrt(4*t-3)
        if r*r != 4*t-3:
            continue
        for u in [(-1+r)//2, (-1-r)//2]:
            if (u-1-x-y) % 3 != 0:
                continue
            assert norm(u, -1) + p*norm(x, y) == 3*N
            assert (2*u+1) % p and (x or y)
            z = (Fraction(-x, 2*u+1), Fraction(-y, 2*u+1))
            reps[min(rotations(z))] += 1
    # Three markings from cubic automorphisms, and two conjugate maps.
    assert reps and set(reps.values()) == {6}
    return sorted(reps)


def difference_valuation(z, w, p):
    """Unramified quadratic basis, all denominators prime to p."""
    x = z[0] - w[0]
    y = z[1] - w[1]
    assert x or y
    assert x.denominator % p and y.denominator % p
    a, b = x.numerator, y.numerator
    v = 0
    while a % p == b % p == 0:
        a //= p
        b //= p
        v += 1
    return v


def j_distance(z, w, p):
    return 3 + sum(difference_valuation(z, u, p) for u in rotations(w))


def polygon(poly, p):
    values = list(poly.newtonpoly(p))
    assert all(v == int(v) for v in values)
    return Counter(map(int, values))


def check_cm():
    p = 5
    disc = [-183, -543, -723, -1263, -1623, -3783, -4503]
    sets = {D: coordinates(D, p) for D in disc}
    expected = {D: Counter(j_distance(z, (0, 0), p) for z in sets[D]) for D in disc}
    pairs = list(combinations_with_replacement(disc[:4], 2))
    differences = {(D, E): Counter(j_distance(z, w, p)
                                  for z in sets[D] for w in sets[E] if z != w)
                   for D, E in pairs}

    # The comparisons below use no identification of individual CM roots.
    H = {D: pari.polclass(D) for D in disc}
    for D in disc:
        assert H[D].poldegree() == len(sets[D])
        assert polygon(H[D], p) == expected[D]
        print(f"D={D}, v_5(j) frequencies {dict(sorted(expected[D].items()))}")
    tally = Counter()
    for D, E in pairs:
        R = H[D].polresultant(H[E].subst("x", pari("x+y")), "x")
        diagonal = len(sets[D]) if D == E else 0
        assert R.valuation("y") == diagonal
        R = R // (pari("y")**diagonal)
        actual = polygon(R, p)
        assert actual == differences[D, E]
        tally.update(actual)
    print(f"Verified {sum(map(len, sets.values()))} CM invariants and "
          f"{sum(tally.values())} distances from {len(pairs)} resultants: "
          f"{dict(sorted(tally.items()))}")


def check_parameters(p, n):
    """Solve t-z+p*conj(z)*t^2=0 by contraction, checking the full disk."""
    m = p**n
    seen = set()
    for x, y in product(range(m), repeat=2):
        a = b = 0
        for _ in range(n+1):
            # t=a+b*omega. Write t^2=u+v*omega.
            u = a*a-b*b
            v = 2*a*b-b*b
            s = (x-p*((x-y)*u+y*v)) % m
            t = (y-p*(x*v-y*u)) % m
            a, b, previous = s, t, (a, b)
        assert (a, b) == previous
        seen.add((a, b))
    assert len(seen) == m*m
    print(f"Verified all {m*m} comparison parameters modulo {p}^{n}.")


if __name__ == "__main__":
    for prime, digits in [(5, 3), (11, 2)]:
        check_parameters(prime, digits)
    check_cm()
