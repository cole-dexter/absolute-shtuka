"""Exact tests of the three-site invariant, its inverse, and first-contact extraction."""
from fractions import Fraction as Q
from itertools import product
from math import prod

from atlas_primes import candidates
from check_benchmarks import P, add, strip, valuation
from check_intrinsic_tensor import away_from_six, denominator, quotient, times


def invariant(w):
    return prod(value**(1 if sum(ijk) % 2 else -1) for ijk, value in w.items())


def check_tensor():
    for q in map(Q, [1, 2, -1, 181**3]):
        raw = {t: q if t == (1, 1, 1) else Q(1) for t in product(range(2), repeat=3)}
        w = {(i, j, k): entry*(1+i+2*j)*(3+2*j+k)*(5+i+k)
             for (i, j, k), entry in raw.items()}
        assert invariant(w) == q
        assert invariant({(i, 1-j, k): v for (i, j, k), v in w.items()}) == 1/q
        # Exhaust the nonzero slicing functionals over two fields.
        for p in (5, 7):
            if not q % p:
                continue
            count = 0
            for a, b, c, d in product(range(p), repeat=4):
                if not (a or b or c or d):
                    continue
                if (a*d-b*c) % p == (q*a*d-b*c) % p == 0:
                    count += 1
            # Quadric P^1 x P^1, or four lines meeting in four points.
            assert count == (p-1)*((p+1)**2 if q % p == 1 else 4*p)


def orbit(a, b, Z, limit):
    x, y = map(Q, Z)
    u, v = x, y
    points = [None, (u, v)]
    for j in range(2, limit+1):
        m = (3*x*x+a)/(2*y) if j == 2 else (v-y)/(u-x)
        u = m*m-u-x
        v = m*(x-u)-y
        assert v*v == u**3+a*u+b
        points.append((u, v))
    return points


def divisions(a, b, Z, limit):
    x, y = map(Q, Z)
    f = [Q(0), Q(1), 2*y, 3*x**4+6*a*x*x+12*b*x-a*a,
         4*y*(x**6+5*a*x**4+20*b*x**3-5*a*a*x*x-4*a*b*x-8*b*b-a**3)]
    for j in range(5, limit+1):
        m = j//2
        f.append(f[m+2]*f[m]**3-f[m-1]*f[m+1]**3 if j % 2 else
                 (f[m]/f[2])*(f[m+2]*f[m-1]**2-f[m-2]*f[m+1]**2))
    return f


def recover(r, s):
    A = ((r*s+1)*r*r-r)/(r-1)
    B = r-A
    return A, B


def unoriented(r):
    return frozenset([r, 1/r])


def predict(r, s):
    return [(r*s-1)/(r*s*s*(r-1)), r*r*s*s*(r-1)*(s-1)/(r*s-1)**3,
            -(r*s-1)**3*(r*r*s-2*r*s+1)/(r**3*s*(s-1)**3)]


def inverse_test(a, b, Z, limit):
    points = orbit(a, b, Z, limit)
    x, y = points[1]
    L = points[2][0]-x
    r = (points[3][0]-x)/L
    s = (points[4][0]-x)/(points[3][0]-x)
    A, B = recover(r, s)
    assert A == 2*(3*x*x+a)/L**2 and B == 4*y*y/L**3
    u = [None, Q(0), Q(1)]
    for j in range(2, limit):
        u.append(A/u[j]+B/u[j]**2-u[j-1])
    for j, (X, Y) in enumerate(points[1:], 1):
        t = u[j]
        assert t == (X-x)/L
        assert (Y/y)**2 == 1+2*A/B*t+((A/B)**2-4/B)*t**2+4/B*t**3
    data = [unoriented(u[j+1]/u[j]) for j in range(4, 7)]
    possible = [(i, j) for i in unoriented(r) for j in unoriented(s)
                if i*j != 1 and list(map(unoriented, predict(i, j))) == data]
    assert possible == [(r, s)]
    return points


def reduction_order(r, s, p):
    A, B = recover(r, s)
    a, b, c = [int(x.numerator * pow(x.denominator, -1, p)) % p
               for x in (4/B, (A/B)**2-4/B, 2*A/B)]
    assert a % p and (b*b*c*c-4*a*c**3-4*b**3-27*a*a+18*a*b*c) % p
    return 1+sum((y*y-1-x*(c+x*(b+a*x))) % p == 0
                 for x in range(p) for y in range(p))


def sharp_examples():
    r = Q(5, 2)
    assert predict(r, Q(2))[0] == predict(r, Q(1, 2))[0] == Q(4, 15)
    assert [reduction_order(r, Q(2), p) for p in (7, 19)] == [8, 19]
    assert [reduction_order(r, Q(1, 2), p) for p in (7, 11)] == [10, 9]
    for s, expected in ((4, 29), (5, 28)):
        assert pow(s, 7, 29) == 28 and s != 28
        assert reduction_order(Q(s+pow(s, -1, 29)), Q(s), 29) == expected
    assert recover(Q(2), Q(-1, 4)) == (0, 2)
    assert predict(Q(2), Q(-1, 4))[0] == -12


def check_origin():
    Z = quotient(P)
    assert Z == (Q(16009, 100), Q(2021723, 1000))
    roots = [add(P, times(i, (Q(0), Q(24)))) for i in range(3)]
    assert all(quotient(q) == Z for q in roots)
    def reduce5(q):
        if q[0].denominator % 5 == 0:
            return None
        return tuple(x.numerator*pow(x.denominator, -1, 5) % 5 for x in q)
    assert reduce5(P) == (0, 1)
    assert set(map(reduce5, roots)) == {(0, 1), None, (0, 4)}
    nmax = 26
    points = inverse_test(0, -15552, Z, nmax)
    f = divisions(0, -15552, Z, nmax)
    J = [None]+[denominator(R) for R in points[1:]]
    old = prod(J[1:4])
    for n in range(2, nmax-1):
        weights = {bits: f[n-1+sum(bits)] for bits in product(range(2), repeat=3)}
        R = (points[n+1][0]-Z[0])/(points[n][0]-Z[0])
        assert invariant(weights) == R
        ideal = Q(J[n+2]*J[n]**3, J[n-1]*J[n+1]**3)
        assert Q(away_from_six(R.numerator), away_from_six(R.denominator)) == ideal
        from_ratio = strip(ideal.numerator, old)
        assert from_ratio == strip(J[n+2], prod(J[1:n+2]))
        old *= ideal.numerator
        if n == 19:
            for p in candidates(21):
                assert valuation(from_ratio, p) == (2 if p == 181 else 1)
        if n == 21:
            assert valuation(ideal.numerator, 181) == 6
            assert valuation(ideal.denominator, 181) == 0


if __name__ == "__main__":
    check_tensor()
    sharp_examples()
    for a, b, Z in [(0, -2, (3, 5)), (-1, 1, (0, 1)), (0, 576, P)]:
        inverse_test(a, b, Z, 15)
    check_origin()
    print("Orbit tensors, both ambiguity examples, inversion, and first contacts through 26 checked.")
