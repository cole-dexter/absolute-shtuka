"""Finite arithmetic checks for QUADRATIC.md. Python 3, standard library only."""

from fractions import Fraction as F
from math import gcd


def endpoints():
    # Rational bounds for the two AGM iterations and 32*M*D_agm/pi.
    assert F(153, 1000)**2 < F(3, 128)
    assert (1 + F(153, 1000))/2 > F(575, 1000)
    assert F(39, 100)**2 < F(153, 1000)
    assert F(47, 100)**2 < F(575, 1000)*F(39, 100)
    assert F(98, 100)**2 < F(125, 128)
    assert 32*F(98, 100)*F(47, 100)/F(22, 7) > 4
    # Upper bound 6 as in RESEARCH.md. Each t is affine in gamma.
    return [(-12+g, -18+(g+12)/3, 8+g/6) for g in (F(4), F(6))]


def quadratic():
    limits = list(zip(*endpoints()))
    assert all(max(map(abs, pair)) < 13 for pair in limits)
    changes = [set() for _ in limits]
    for g0 in (1, 3, 5, 15):
        # All thresholds below 13. Every surviving h is squarefree.
        for h in range(1, (11*g0-1)//15 + 1):
            if gcd(30, h) != 1:
                continue
            assert h in (1, 7)
            for d in (-g0*h, g0*h):
                D = d if d % 4 == 1 else 4*d
                g = gcd(30, abs(D))
                M = 30//g
                assert F(abs(D), g*g) == F(h, g0)
                assert 30*M == (2**(1 if D % 2 == 0 else 2)
                                * 3**(1 if D % 3 == 0 else 2)
                                * 5**(1 if D % 5 == 0 else 2))
                penalty = F(M*M*abs(D), 4)
                for i, pair in enumerate(limits):
                    # Odd minimum minus even minimum is affine on each
                    # interval. A tie at an excluded endpoint is harmless.
                    gaps = [(15-abs(t))**2 + penalty - t*t for t in pair]
                    if max(gaps) <= 0 and min(gaps) < 0:
                        changes[i].add(D)
                    else:
                        assert min(gaps) >= 0 and max(gaps) > 0
    assert changes == [set(), {-3, 12, 5, -20, -15, 60, 105, -420}, {-15, 60}]
    for i, fields in enumerate(changes):
        print(f"E{i} changes over the quadratic discriminants {sorted(fields)}")


def cubic():
    # In basis 1,theta,theta^2, multiplication uses theta^3=10.
    def mul(x, y):
        a, b, c = x
        d, e, f = y
        return (a*d+10*(b*f+c*e), a*e+b*d+10*c*f, a*f+b*e+c*d)

    u = (F(1, 3),)*3
    v = mul(u, u)
    assert tuple(a-b for a, b in zip(v, u)) == (2, 1, 0)
    assert tuple(a-b-3*c for a, b, c in zip(mul(u, v), v, u)) == (3, 0, 0)
    assert -27*10**2 == 3**2*(-300)
    assert 300*(2*5*3**2) == 30**3
    # 4 < theta^2 < 5. At k=+/-1, any nonzero c costs more
    # than b^2=1. At |k|>=2 bound the displacement by 20-|t|.
    assert 4**3 < 10**2 < 5**3
    for t0, t1, t2 in endpoints():
        for t, k in zip((t0, t1, t2), (1, 1, -1)):
            assert (t+10*k)**2+5 <= 21
            assert min(abs(t), abs(t-10*k), 20-abs(t)) >= 6
            assert [b for b in (-1, 0, 1) if (b+k) % 3 == 0] == [-k]
    assert [m+10*k for m, k in zip((-12, -18, 8), (1, 1, -1))] == [-2, -8, -2]
    print("Cubic identities and all three strict improvements verified.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable exact checks.")
    quadratic()
    cubic()
