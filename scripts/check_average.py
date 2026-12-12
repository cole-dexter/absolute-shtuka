"""Exact tests for the averaged excess and the division-field discriminant."""
from fractions import Fraction
from math import gcd, isqrt, prod, log


def check_primitivity():
    """The finite height search on y²=x³+9, using integer inequalities only."""
    resultant = 36 * 324**3

    def small(height, multiplier_squared):
        return height**75 <= (2*resultant)**25 * (16**3*73)**multiplier_squared

    assert not small(2048, 1)
    candidates, survivors = set(), set()
    for s in range(1, isqrt(2047)+1):
        b = s*s
        for a in range(-2047, 2048):
            if gcd(a, b) != 1 or not small(max(abs(a), b), 1):
                continue
            y2 = a**3 + 9*b**3
            if y2 < 0 or isqrt(y2)**2 != y2:
                continue
            candidates.add((a, b))
            x, z = a, b
            for j in range(5):
                if not small(max(abs(x), z), 4**j):
                    break
                f, g = x**4 - 72*x*z**3, 4*x**3*z + 36*z**4
                common = gcd(f, g)
                assert resultant % common == 0
                x, z = f//common, g//common
            else:
                survivors.add((a, b))
    assert candidates == {(-2, 1), (0, 1), (3, 1), (6, 1), (40, 1),
                          (-15, 16), (24, 25), (-629, 441)}
    assert survivors == {(0, 1)}


def check_discriminant():
    for b in (7, 13, 25, 121, 181):
        for a in range(1, 8):
            for k in range(10):
                d, s = max(0, a-k), min(k, a)
                # Fraction of conjugates with torsion offset of order p^j.
                costs = [Fraction(d)] + [d+j-Fraction(1, b-1) for j in range(1, s+1)]
                mult = [1] + [b**j-b**(j-1) for j in range(1, s+1)]
                actual = sum(x*y for x, y in zip(costs, mult))/b**s
                assert sum(mult) == b**s and min(costs) == d
                assert actual == a - 2*(1-Fraction(1, b**s))/(b-1)
                if a == k+1:
                    assert Fraction(5*k, 7) <= actual-d <= k


def forms(a, c):
    def norm(u, v):
        return u*u-u*v+7*v*v
    return [
        (a+c, a-2*c, 2*a-c),
        (a**3+3*a*a*c-6*a*c*c+c**3, a**3-6*a*a*c+3*a*c*c+c**3, a*a-a*c+c*c),
        (a**4+10*a**3*c-12*a*a*c*c+4*a*c**3-2*c**4,
         a**4-14*a**3*c+24*a*a*c*c-14*a*c**3+c**4,
         2*a**4-4*a**3*c+12*a*a*c*c-10*a*c**3-c**4),
        (norm(a*a, c*(c-a)), norm((c-a)**2, a*c), norm(c*c, a*(a-c)))
    ]


def chord(P, Q, twist):
    x, y = P
    u, v = Q
    slope = 3*x*x/(2*y) if P == Q else (v-y)/(u-x)
    z = slope**2-x-u
    w = slope*(x-z)-y
    assert w*w == z**3+16*twist**2
    return z, w


def check_maps():
    samples = 0
    hits = [0]*4
    means = [0.0]*4
    for c in range(2, 51):
        for a in range(1, c):
            if gcd(a, c) > 1 or 2*a == c:
                continue
            samples += 1
            t = Fraction(a, c)
            m = t*(1-t)
            P = -4*m, 4*m*(1-2*t)
            Q = chord(P, P, m)
            R = chord(Q, P, m)
            S = chord(Q, Q, m)
            f2, f3, f4, beta = forms(a, c)
            triples = [
                ((a-c)*f2[0]**3, -a*f2[1]**3, c*f2[2]**3),
                (f3[0]**3, -f3[1]**3, 27*a*(a-c)*c*f3[2]**3),
                (a*(f2[1]*f4[0])**3, (c-a)*(f2[0]*f4[1])**3, c*(f2[2]*f4[2])**3),
            ]
            for (_, y), (A, B, C) in zip((Q, R, S), triples):
                assert A+B == C and Fraction(A, C) == (1-y/(4*m))/2
            for i, row in enumerate((f2, f3, f4, beta)):
                factor = 1
                for f in row:
                    x = abs(f)
                    assert x
                    p = 2
                    while p*p <= x:
                        if x % p == 0:
                            x //= p
                            while x % p == 0:
                                x //= p
                                if p >= 5 and (i != 3 or p != 7):
                                    factor *= p
                        p += 1
                hits[i] += factor > 1
                means[i] += log(factor)
    assert samples == 772 and hits == [112, 80, 64, 52]
    assert [round(x/samples, 6) for x in means] == [0.260138, 0.297199, 0.25966, 0.22512]

    for p in (5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 181):
        for i in range(3 if p == 7 else 4):
            for t in range(p):
                if prod(forms(t, 1)[i]) % p == 0:
                    assert t not in (0, 1)
                    lifts = [t+p*j for j in range(p) if prod(forms(t+p*j, 1)[i]) % (p*p) == 0]
                    assert len(lifts) == 1


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    check_primitivity()
    check_discriminant()
    check_maps()
    print("Division-field height search and different averages passed. Checked 772 fractions.")
