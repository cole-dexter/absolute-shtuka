#!/usr/bin/env python3
"""Certify a simple pole in SPECTRAL-POLES.md with integer arithmetic.

The analytic bounds in that note give an absolute error below 10^-13 for
each value returned by completed_pair. No external libraries or zero tables.
"""
from fractions import Fraction
from math import factorial, isqrt

D = 120121
Q = 13 * D
B = 10**50
T = 10**9
LEFT = 6648453344
J = 160
LIMIT = 5000


def prime(n):
    return n >= 2 and all(n % i for i in range(2, isqrt(n) + 1))


def legendre(n, p):
    a = pow(n, (p - 1) // 2, p)
    return -1 if a == p - 1 else a


def local_checks():
    assert prime(D) and D % (8 * 5 * 13 * 3 * 7 * 11) == 1
    for p in (2, 3, 5, 7, 11, 13):
        assert legendre(p, D) == 1
    assert legendre(D, 5) == legendre(D, 13) == 1

    def coefficient(p):
        return (legendre(p, D) - 1) * legendre(p, 5) + legendre(p, 13)

    pair = (19, 19 + 6 * Q)
    assert all(map(prime, pair))
    assert tuple(map(coefficient, pair)) == (-3, 1)
    print(f"D={D}, Q={Q}, matching through 13, a_{pair[0]}=-3, a_{pair[1]}=1")

    p = 25741
    assert prime(p) and p % (30 * 11 * 13) == 1
    x = 3 * pow(128, -1, p) % p
    f = x * (1 - x) % p
    assert [pow(f, (p - 1) // q, p) for q in (11, 13)] == [8210, 7075]
    fixed = [sum(pow(n, q, p) == f for n in range(p)) for q in (1, 11, 13, 143)]
    assert fixed == [1, 0, 0, 0]
    coeffs = [Fraction(n, 120) for n in (-23, 13, 11, -1)]
    assert sum(c * n for c, n in zip(coeffs, (1, 11, 13, 143))) == 1
    assert sum(c * n for c, n in zip(coeffs, fixed)) == Fraction(-23, 120)
    print("Kummer x=3/128, Q=30, a_25741=-23/120")


def scaled_pi():
    # Machin's identity. The 40-term lower sum misses at most the next term.
    def atan(k):
        return sum(Fraction((-1)**j, (2 * j + 1) * k**(2 * j + 1))
                   for j in range(40))

    value = 16 * atan(5) - 4 * atan(239)
    lo = value - Fraction(4, 81 * 239**81)
    hi = value + Fraction(16, 81 * 5**81)
    assert B * hi // 1 == B * lo // 1
    return B * lo // 1


def scaled_exp(j, h):
    # Taylor sum through 220, all divisions exact until the return.
    denom = h**220 * factorial(220)
    total = term = denom
    for i in range(1, 221):
        term = term * j // (h * i)
        total += term
    return B * total // denom


def gaussian(a):
    # exp(-a/B) via a small negative argument and eight squarings.
    if a >= 140 * B:
        return 0
    total = term = B
    for i in range(1, 61):
        term = term * a // (256 * B * i)
        total += -term if i % 2 else term
    r = max(0, min(B, total))
    for _ in range(8):
        r = r * r // B
    return r


def theta(a, chi):
    power = B
    step = gaussian(a)
    step2 = step * step // B
    total = 0
    for n in range(1, LIMIT + 1):
        power = power * step // B
        if not power:
            break
        total += chi[n] * power
        step = step * step2 // B
    return total


def scaled_cos(t, j):
    # cos(t*j/(16*T)) by Taylor on [0,1] and seven doublings.
    u, v = t * j, 16 * T * 128
    assert 0 <= u <= v
    total = term = B
    for i in range(1, 31):
        term = term * u**2 // (v**2 * (2 * i - 1) * (2 * i))
        total += -term if i % 2 else term
    c = max(-B, min(B, total))
    for _ in range(7):
        c = 2 * c * c // B - B
    return c


def completed_pair(q, grid):
    chi = [legendre(n, q) if q in (5, 13) else legendre(n, 5) * legendre(n, D)
           for n in range(LIMIT + 1)]
    sums = [0, 0]
    for phase, weight, cosines in grid:
        term = weight * theta(phase // (q * B), chi)
        for k, c in enumerate(cosines):
            sums[k] += term * c
    return [Fraction(s, 8 * B**3) for s in sums]


def verify_pole():
    assert 3**20 * 20**221 * B < factorial(221)
    assert B < factorial(61) and B < factorial(62)
    assert Q == 1561573 and 5 * D == 600605
    assert 16 * 800 * 81 * 10**14 < Fraction(27, 10)**48 - 1
    assert 3 * Fraction(5, 2)**20 > 200 * (5 * D)
    assert 3 * LIMIT**2 > 120 * (5 * D)
    pi = scaled_pi()
    grid = [
        (pi * scaled_exp(j, 8), (2 if j else 1) * scaled_exp(j, 32),
         [scaled_cos(t, j) for t in (LEFT, LEFT + 1)])
        for j in range(J)
    ]
    err = Fraction(1, 10**13)
    left, right = completed_pair(5, grid)
    assert left - err > Fraction(1, 10**11)
    assert right + err < -Fraction(4, 10**12)
    assert (left - right - 2 * err) * T > Fraction(1, 100) > Fraction(64 * 800, T)
    for q in (13, 5 * D):
        pair = completed_pair(q, grid)
        assert max(pair) + err < -Fraction(8, 1000) < -Fraction(16 * 800, T)
    print("Certified one simple pole on the line, 6.648453344 < t < 6.648453345")


if __name__ == "__main__":
    local_checks()
    verify_pole()
