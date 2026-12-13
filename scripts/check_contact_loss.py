"""Finite controls for the universal lcm schedule and multiplicity loss."""
from fractions import Fraction as Q
from itertools import product
from math import gcd, lcm

from check_prime_profile import mult_order, primes
from check_benchmarks import valuation


def schedule(k, ell):
    n = lcm(*range(1, k+1))
    return n//ell**valuation(n, ell)


def lost_factor(x, n, y, m):
    # gcd(x^n-1, y^m-1) by reduction before the second large power
    d = pow(x, n)-1
    return d//gcd(d, pow(y, m, d)-1)


def torus():
    ncases = failures = 0
    for ell in (2, 3, 5):
        n = schedule(9, ell)
        for d in (1, 2, 3, 4, 5, 12, 15):
            for a in range(4):
                L = lost_factor(2**d, n, 2, ell**a*n*n)
                assert L == (2**(d*n)-1)//(2**gcd(d*n, ell**a*n*n)-1)
                assert (L == 1) == (a >= valuation(d, ell))
                ncases += 1
                failures += L > 1
        for k in range(4, 10):
            n = schedule(k, ell)
            assert lost_factor(2, n, 8, n) == 1
            L = lost_factor(2, n, 3, n*n)
            for p in list(primes(300))[2:]:
                if n % mult_order(2, p) == 0 and mult_order(3, p) % ell == 0:
                    assert L % p == 0
    return ncases, failures


def matrices(q):
    total = good = 0
    for a, b, c, d in product(range(q), repeat=4):
        if (a*d-b*c) % q == 0:
            continue
        total += 1
        if ((1-a)*(1-d)-b*c) % q == 0 and (a+d-2) % q:
            good += 1
            if q <= 5:
                lifts = sum((((1-a-q*r)*(1-d-q*u)-(b+q*s)*(c+q*t)) % (q*q)) != 0
                            for r, s, t, u in product(range(q), repeat=4))
                assert lifts == q**4-q**3
    assert Q(good, total) == Q(q-2, (q-1)**2)
    rate = Q(good, total)*Q(q-1, q)
    assert rate == Q(q-2, q*(q-1)) and rate >= Q(1, 2*q)
    # Split CM at q, using a fixed ordering of the two factors.
    units = [i for i in range(q*q) if i % q]
    keep = sum((x-1) % q == 0 and x != 1 and (y-1) % q != 0
               for x, y in product(units, repeat=2))
    assert Q(keep, len(units)**2) == rate


def schedule_lemma():
    cases = 0
    for k in range(12, 105):
        D = lcm(*range(1, k+1))
        for q in primes(k+1):
            for t in range(1, k+1):
                if t % q:
                    assert D % (q*t) == 0
                    cases += 1
    # A repeated prime factor need not divide D to its full power.
    assert lcm(*range(1, 8)) % 49 != 0
    return cases


if __name__ == "__main__":
    for q in (3, 5, 7, 11):
        matrices(q)
    k = schedule_lemma()
    t, f = torus()
    print(f"Sparse contacts: {k} lcm inclusions, 4 matrix distributions,"
          f" {t} exact multiplier tests ({f} failed inclusions as expected).")
