"""Check the field-degree obstruction and construct splitting witnesses."""
from fractions import Fraction
from itertools import product
from math import prod

from check_benchmarks import valuation


def roots_near(p, e, residue, degree):
    # One free parameter avoids collisions between the last two roots.
    step = p**e
    roots = [residue + step*j for j in range(1, degree-1)]
    x = residue + step*(degree-1)
    roots.extend((x, Fraction(1, x*prod(roots))))
    assert len(set(roots)) == degree and prod(roots) == 1
    assert all((z.numerator-residue*z.denominator) % step == 0 for z in roots)
    assert all(z.denominator % p for z in roots)
    return roots


def local_polynomial(p, e, residue, degree):
    roots = roots_near(p, e, residue, degree)
    # The local roots are distinct rational p-integral numbers.
    losses = [sum(valuation(abs((x-y).numerator), p) for y in roots if x != y)
              for x in roots]
    precision = max(2*max(losses), max(losses)+e)+1
    modulus = p**precision
    reduced = [x.numerator*pow(x.denominator, -1, modulus) % modulus for x in roots]
    poly = [1]
    for x in reduced:
        poly = [(t-x*s) % modulus for t, s in zip([0]+poly, poly+[0])]
    assert poly[0] == (-1)**degree % modulus
    return poly, modulus, list(zip(reduced, losses))


def combine(x, m, y, n):
    z = x+m*((y-x)*pow(m, -1, n) % n)
    return z if 2*z < m*n else z-m*n


def splitting_witness(r, q):
    degree = 7**r
    a, m, roots7 = local_polynomial(7, r+1, 22, degree)
    b, n, rootsq = local_polynomial(q, 1, 1, degree)
    poly = [combine(x, m, y, n) for x, y in zip(a, b)]
    assert (poly[0], poly[-1]) == (-1, 1)
    for p, roots, modulus, step, target in [(7, roots7, m, 7**(r+1), 22),
                                            (q, rootsq, n, q, 1)]:
        for x, d in roots:
            value, derivative = 0, 0
            for c in reversed(poly):
                derivative = (derivative*x+value) % modulus
                value = (value*x+c) % modulus
            assert value == 0 and valuation(derivative, p) == d
            assert modulus > p**(2*d) and modulus > step*p**d
            assert (x-target) % step == 0
            assert all(x == y or (x-y) % (modulus//p**d) for y, _ in roots)
    if r == 1:
        print("Degree-seven polynomial, constant coefficient first:", poly)
    print(f"Degree {degree} verified by {2*degree} separate Hensel tests at 7 and {q}.")


def check():
    rows = [tuple(int(pow(x, (p-1)//2, p) != 1) for x in (-1, 2, 3))
            for p in (5, 7, 13)]
    assert rows == [(0, 1, 1), (1, 0, 1), (0, 1, 0)]
    assert len({tuple(sum(x*y for x, y in zip(row, v)) % 2 for row in rows)
                for v in product(range(2), repeat=3)}) == 8

    for r, q in enumerate((113, 1373, 530279, 728045627, 13992600623), 1):
        n = 7**r
        # Compare a primitive character mod q and the sixth powers mod 7n.
        assert (q-1) % (2*n) == 0
        g = pow(2, (q-1)//n, q)
        assert pow(g, n, q) == 1 and pow(g, n//7, q) != 1
        h, = (i for i in range(n) if pow(g, i, q) == pow(3, (q-1)//n, q))
        assert pow(2, 6*h, 7*n) == pow(3, 6, 7*n)
        assert pow(22, n, 7*n) == 1 and pow(22, 6*n//7, 7*n) != 1
        if r <= 2:
            splitting_witness(r, q)
    print("Sharp field degrees from the character tests: 7, 49, 343, 2401, 16807.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check()
