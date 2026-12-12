"""Exact checks of the real signs and primitive flips in INERT-SECTORS.md."""

from collections import Counter
from fractions import Fraction
from itertools import product
from math import gcd, isqrt

from check_benchmarks import add, prime_support


POINTS = ((3, 6), (-2, -1), (6, -15))
TABLE = {1: (4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6, 5),
         5: (5, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4)}


def real_key(point):
    # Along the connected real component from O, x first falls then rises.
    x, y = point
    assert y
    return y > 0, x if y > 0 else -x


def division_values(x, y, limit):
    psi = [0, 1, 2*y, 3*x**4+108*x, 4*y*(x**6+180*x**3-648)]
    for n in range(5, limit+1):
        m = n//2
        if n % 2:
            v = psi[m+2]*psi[m]**3 - psi[m-1]*psi[m+1]**3
        else:
            num = psi[m]*(psi[m+2]*psi[m-1]**2 - psi[m-2]*psi[m+1]**2)
            v, rem = divmod(num, 2*y)
            assert rem == 0
        psi.append(v)
    return psi


def check_signs(limit=79):
    for a, counts in TABLE.items():
        for i, count in enumerate(counts):
            signs = []
            for k, (_, y) in enumerate(POINTS):
                z = 2*i+1-4*a*k  # 12 times the shifted midpoint
                signs.append(a * (1 if (z//12) % 2 == 0 else -1) % 3)
                signs.append((1 if y < 0 else -1) *
                             (1 if ((z+6)//12) % 2 == 0 else -1) % 3)
            assert signs.count(2) == count
    # add() uses the isomorphic model Y^2=X^3+576.
    rows = {d: [] for d in range(1, limit+1) if gcd(d, 30) == 1}
    for k, (x, y) in enumerate(POINTS):
        base = Fraction(4*x), Fraction(8*y)
        point, wraps = None, 0
        psi = division_values(x, y, limit)
        for d in range(1, limit+1):
            old, point = point, add(point, base)
            if old and real_key(point) < real_key(old):
                wraps += 1
            if d not in rows:
                continue
            xd, yd = point[0]/4, point[1]/8
            b = isqrt(xd.denominator)
            assert b*b == xd.denominator
            c = abs(yd * b**3 / y)
            assert c.denominator == 1 and gcd(b*c.numerator, 6) == 1
            e = (d*d-1)//3
            scale = (2**e if k != 0 else 1)*(3**e if k != 1 else 1)
            sign = (-1)**wraps
            assert psi[d] == sign * scale * b
            assert (b-d*sign) % 3 == 0
            assert (c.numerator-sign*(1 if y*yd > 0 else -1)) % 3 == 0
            rows[d].append(((2*wraps+int(yd > 0)) % 4,
                            int(b % 3 == 2)+int(c.numerator % 3 == 2)))
    for d, row in rows.items():
        a = d % 6
        # Each grid interval is identified by the three half-turn counts.
        indices = [i for i in range(12)
                   if all((2*i+1-4*a*k)//6 % 4 == row[k][0] for k in range(3))]
        assert len(indices) == 1
        assert sum(count for _, count in row) == TABLE[a][indices[0]]


def check_flips():
    for m in range(1, 130):
        if gcd(m, 30) != 1:
            continue
        ds = [m]
        for p in prime_support(m):
            ds += [d//p for d in ds]
        for a in (1, 5):
            for k, b in product(range(3), range(2)):
                def parity(i):
                    return sum((d*(2*i+1-4*m*a*k)+6*m*b)//(12*m)
                               for d in ds) % 2
                changes = [j for j in range(12*m) if parity(j-1) != parity(j)]
                assert changes == [j for j in range(12*m)
                                   if (j-2*m*a*k+3*m*b) % 6 == 0 and gcd(j, m) == 1]
    counts = Counter()
    for initial in product((0, 1), repeat=6):
        bits = list(initial)
        successes, pairs = 0, [0]*3
        for i in range(12):
            for j in range(3):
                pairs[j] += bits[j]*bits[j+3]
            hits = all(bits[j] or bits[j+3] for j in range(3))
            successes += int(hits and sum(bits) >= 4)
            bits[i % 6] ^= 1
        assert pairs == [3, 3, 3]
        counts[successes] += 1
    assert counts == {2: 12, 3: 28, 5: 24}


if __name__ == "__main__":
    check_signs()
    check_flips()
    print("Verified inert-sector signs through 79, primitive flips through 129 "
          "and all 64 initial bit patterns.")
