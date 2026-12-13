"""Check the contact atlas from local equations, including the chart at infinity."""
from math import log, log1p, exp
from check_benchmarks import P, add, valuation
from atlas_primes import candidates


def coefficients(x, y, p, precision):
    # Truncated ordinary series at the actual multiple, not at the branch.
    modulus = p**precision

    def residue(z):
        return z.numerator * pow(z.denominator, -1, modulus) % modulus

    t = (24 - y) / 48
    infinity = t.denominator % p == 0
    z = residue(-x/y if infinity else x)
    w = residue(1/t if infinity else t)
    assert z % p == 0
    variable = [z, 1, 0, 0]

    def multiply(a, b):
        return [sum(a[k]*b[j-k] for k in range(j+1)) % modulus for j in range(4)]

    def cube(a):
        return multiply(a, multiply(a, a))

    def equation(series):
        # 2304 t(1-t)+X³ = 0. At infinity z=-X/Y and w=1/t,
        # giving w(1-w)+6z³(w-2)³ = 0.
        square = multiply(series, series)
        cubic = cube(variable)
        if infinity:
            term = multiply(cubic, cube([w-2]+series[1:]))
            return [(a-b+6*c) % modulus for a, b, c in zip(series, square, term)]
        return [(2304*(a-b)+c) % modulus for a, b, c in zip(series, square, cubic)]

    result = [w, 0, 0, 0]
    assert equation(result)[0] == 0
    for k in range(1, 4):
        base = equation(result)[k]
        result[k] = 1
        slope = equation(result)[k] - base
        result[k] = -base * pow(slope, -1, modulus) % modulus
    assert equation(result) == [0]*4
    return result[1:]


def check_precision():
    """Follow [5^r]P near the two finite branch points without large denominators."""
    modulus = 5**55
    point = tuple(z.numerator * pow(z.denominator, -1, modulus) % modulus for z in P)

    def add_nearby(first, second):
        # The points reduce to the same nonzero 3-torsion point. Cancel
        # X2-X1 using the cubic, including the tangent case by continuity.
        x, y = first
        u, v = second
        slope = (x*x + x*u + u*u) * pow(y+v, -1, modulus) % modulus
        a = (slope**2-x-u) % modulus
        b = (slope*(x-a)-y) % modulus
        assert (b*b-a**3-576) % modulus == 0
        return a, b

    def line_contact(pair):
        x, y = pair
        assert (y+24) % 5 == 0
        depth = valuation((y+24) % modulus, 5)
        assert depth == 3*valuation(x, 5)
        return depth

    for r in range(17):
        assert valuation(point[0], 5) == r+1
        if r in (4, 14):
            earlier = point
        if r in (6, 16):
            assert all((a-b) % 5**(r-1) == 0 for a, b in zip(point, earlier))
            assert line_contact(earlier) % 5 == 0
            assert line_contact(point) % 5 == 1
        twice = add_nearby(point, point)
        four = add_nearby(twice, twice)
        point = add_nearby(four, point)
    print("At 5 the marks agree through 5 and 15 digits but have different Euler images.")


def check():
    check_precision()
    pt = None
    for _ in range(21):
        pt = add(pt, P)
    x, y = pt
    t = (24-y)/48
    a, c = t.numerator, t.denominator
    h = log(max(abs(a), abs(c-a), c))
    totals = [0]*5
    gap = excess = 0
    for p in candidates(21):
        coeffs = coefficients(x, y, p, 5)
        m = valuation(a*(c-a)*c, p)//3
        assert [valuation(k, p) for k in coeffs] == [2*m, m, 0]
        orders = [next(k for k, v in enumerate(coeffs, 1) if v % p**(j+1))
                  for j in range(5)]
        assert orders == [3]*m + [2]*m + [1]*(5-2*m)
        totals = [u+v for u, v in zip(totals, orders)]
        gap += 22*log1p((p**(-1/h)-p**(-m/h))/(21+p**(-m/h)))
        excess += (m-1)*log(p)
    assert totals == [144, 97, 49, 49, 48]
    assert excess == log(181)
    assert exp(-1/3)*excess/h < gap < excess/h
    print(f"Series at all 48 contacts verified. Strands {totals}. Restricted matrix gap {gap:.9f}.")


if __name__ == '__main__':
    check()
