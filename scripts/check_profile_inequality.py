"""Exact distribution, cutoff and loss checks for PROFILE-INEQUALITY."""
from fractions import Fraction as Q
from itertools import combinations_with_replacement, product
from math import gcd, prod
from random import Random

from check_benchmarks import P
from check_orbit_box import orbit


def law_checks():
    rationals = [Q(0), Q(1, 7), Q(1, 5), Q(1, 3), Q(1, 2), Q(1)]
    for n in range(1, 7):
        for values in combinations_with_replacement(rationals, n):
            # c is nonincreasing, with one equal-length interval per element.
            c = [1-x for x in values]
            l = [sum(c[j:], Q(0))/n for j in range(n+1)]
            S = (sum(l)-l[0]/2)/n
            expected = sum(max(x, y) for x, y in product(values, repeat=2))/(n*n)
            minimum = lambda a, u: min(x+Q(j, n)*u for j, x in enumerate(a))
            for u in set(c):
                assert minimum(l, u) == sum(min(u, v) for v in c)/n
            assert sum(minimum(l, u) for u in c)/n == 2*S == 1-expected
            mean = sum(values)/n
            assert mean <= expected <= 2*mean-mean**2
            assert expected == mean+sum(abs(x-y) for x, y in product(values, repeat=2))/(2*n*n)
            for t in (Q(1), Q(1, 2), Q(1, 3)):
                # A monotone clipped distribution concentrates if the maximum does.
                eps = t/(1+t)
                if max(values) <= t:
                    mass = Q(sum(x <= t-eps for x in values), n)
                    assert expected <= t-eps*mass**2
            for tilt in (Q(-1, 5), Q(1, 4), Q(1, 2)):
                # Alter the continuous profile, preserving linearity between knots.
                a = [x+tilt*Q(j, n) for j, x in enumerate(l)]
                area = (sum(a)-(a[0]+a[-1])/2)/n
                assert sum(minimum(a, u) for u in c)/n-area <= S


def cutoff_and_content():
    for cap in range(2, 21):
        for e in range(1, 501):
            n, r = divmod(e, cap)
            old = Q(1, e)
            new = Q(n+int(r > 0), e)
            assert old <= new <= old+Q(1, cap)
            assert n*cap+r == e
    # Ground example of overlapping factors and primes between fixed forms.
    forms = [(1, 0), (0, 1), (1, 1), (1, 3), (3, -2)]
    rng = Random(7181)
    for _ in range(200):
        x, y = rng.randrange(1, 2000), rng.randrange(1, 2000)
        if gcd(x, y) != 1:
            continue
        for (a, b), (c, d) in product(forms, repeat=2):
            assert (a*d-b*c) % gcd(a*x+b*y, c*x+d*y) == 0
    # Test loss estimates on exact powers, including the floor at zero.
    for b in (3, 4, 12):
        s = Q(1, 300)
        M, rho = int(1000*b/s), s/(100*b)
        mu = 2+24*s
        assert Q(1, 2*M) < rho and b*(5*rho+Q(1, M)) < s
        for p in (19, 101, 1009):
            d = int(mu*p*M)
            cost = p*M*(M*(1+20*s)+b)+b*(M+1)
            assert cost < (M+1)*(d+1-p*M)
        for T in (M, 7*M):
            J = int(T*rho)
            for e in range(1, 11):
                for x in (Q(0), rho, 3*rho, Q(1, 3), Q(1)):
                    b0 = int(e*T*max(0, x-2*rho))
                    assert e*T*(x-5*rho-Q(1, T)) <= max(0, b0-3*J) <= e*T


def orbit_checks():
    for pt in orbit(0, 576, P, 23)[1:]:
        t = (24-pt[1])/48
        A, C = t.numerator, t.denominator
        B = C-A
        assert gcd(A, C) == 1
        a = sorted(map(abs, (A, B, C)))
        assert a[0]+a[1] == a[2] and prod(a) % 6 == 0
        u3 = prod(a)//6
        # Exact cube check using a monotone search.
        lo, hi = 0, 1 << ((u3.bit_length()+2)//3)
        while lo+1 < hi:
            mid = (lo+hi)//2
            if mid**3 <= u3:
                lo = mid
            else:
                hi = mid
        assert lo**3 == u3 or hi**3 == u3


if __name__ == "__main__":
    law_checks()
    cutoff_and_content()
    orbit_checks()
    print("Checked two-sample costs, optimization, clipping, exponents, and the first 23 triples.")
