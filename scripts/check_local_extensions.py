"""Finite checks of the filtered column quotient and a formal torsion example."""

from collections import Counter
from itertools import product
from math import gcd


def column_invariants(p, t, precision):
    """Smith factors after killing the image of p^precision Lie(A) in X."""
    # In the h1,h2 basis pF(x,y)=(x-py,x). Apply 1-F to two
    # generators for V + p^precision H, without choosing a mark.
    def relation(x, y):
        assert x % p == 0
        return x - (x-p*y)//p, y - x//p

    a, b = relation(-p*t, 1)
    c, d = relation(p**precision, 0)
    det = abs(a*d - b*c)
    assert det == p**precision
    first = gcd(a, b, c, d)
    return first, det//first


def multiple_parameter(A, x0, y0, p, modulus):
    """Return -x/y of [p](x0,y0) on y²+y=x³+Ax by chord addition."""
    x, y = x0, y0
    for j in range(1, p):
        if j == 1:
            n, d = 3*x*x + A, 2*y+1
        else:
            n, d = y-y0, x-x0

        # The last chord is vertical modulo p. Clear d² in x' and
        # d³ in y' before evaluating the parameter at infinity.
        X = (n*n - (x+x0)*d*d) % modulus
        Y = (-n*(X-x0*d*d) - (1+y0)*d**3) % modulus
        if j == p-1:
            assert d % p == 0 and Y % p
            return -d*X*pow(Y, -1, modulus) % modulus
        inv = pow(d, -1, modulus)
        x, y = X*inv**2 % modulus, Y*inv**3 % modulus


def curve_invariants(p, A, precision):
    """Count p-torsion on E(Z/p^precision) by enumerating all lifts of U."""
    assert precision in (2, 3)
    modulus = p**precision
    killed = 0
    # U=(0,0) generates the order-p special fiber. Each x admits
    # one y reducing to zero since 2y+1 is a unit.
    for x in range(0, modulus, p):
        y = (A*x - (A*x)**2) % modulus
        assert (y*y + y - x**3 - A*x) % modulus == 0
        z = multiple_parameter(A, x, y, p, modulus)
        if x == 0:
            mark_parameter = z
        killed += z == 0

    # Multiplying by a p-unit permutes the fibers above generators.
    # The formal kernel has order p^(precision-1) and p-torsion of
    # size p, by the formal logarithm. The total order is p^precision.
    torsion = p + (p-1)*killed
    assert torsion in (p, p*p)
    first = torsion//p
    return (first, modulus//first), mark_parameter


def check_anomalous():
    p = 53
    assert (-64*(-1)**3 - 27) % p != 0  # discriminant
    assert 1 + sum((y*y+y-x**3+x) % p == 0
                   for x in range(p) for y in range(p)) == p

    # Compare distributions over all framed first digits. We do not
    # assume that the t coordinate equals a Weierstrass coefficient.
    columns = Counter(column_invariants(p, t, 2) for t in range(p))
    curves = Counter()
    for j in range(p):
        A = -1 + p*j
        factors, z = curve_invariants(p, A, 2)
        curves[factors] += 1
        assert z == p*((27-21*j) % p)
        assert (factors == (p, p)) == (A == 1271)
    assert curves == columns == {(1, p*p): p-1, (p, p): 1}

    columns = Counter(column_invariants(p, t, 3) for t in range(p*p))
    assert columns == {(1, p**3): p*(p-1), (p, p*p): p}
    for A, first in ((-1, 1), (1271, p)):
        factors, z = curve_invariants(p, A, 3)
        assert factors == (first, p**3//first)
        if A == 1271:
            assert z == p*p*35
    for i in range(p):
        z = multiple_parameter(1271+p*p*i, 0, 0, p, p**3)
        assert z == p*p*((35-21*i) % p)
    print("At 53, 52 cyclic groups and one split group modulo 53²."
          " Checked both types modulo 53³ and all 53 next digits of [53]U.")


def check_formal_torsion():
    # y²+xy=x³+4x+1. Count all primitive projective triples modulo
    # units over Z/2 and Z/4, normalizing the first unit to 1.
    def equation(x, y, z):
        return y*y*z + x*y*z - x**3 - 4*x*z*z - z**3

    def points(modulus):
        for x, y, z in product(range(modulus), repeat=3):
            if next((v for v in (x, y, z) if v % 2), None) != 1:
                continue
            if equation(x, y, z) % modulus == 0:
                yield x, y, z

    special = list(points(2))
    assert len(special) == 4
    for x, y, z in special:
        gradient = (y*z-3*x*x-4*z*z, 2*y*z+x*z, y*y+x*y-8*x*z-3*z*z)
        assert any(v % 2 for v in gradient)

    # T is fixed by negation, so log(T)=0. It is nonzero modulo 4,
    # where the whole group is killed by 8, ruling out T in 8E(Q_2).
    x, y, z = -2, 1, 8
    assert equation(x, y, z) == 0 and -y-x == y
    assert (x % 2, y % 2, z % 2) == (0, 1, 0)
    level = list(points(4))
    assert len(level) == 8
    assert (x % 4, y % 4, z % 4) == (2, 1, 0) in level
    print("At 2, formal 2-torsion survives modulo 4 in a group of order 8.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the exact checks are enabled.")
    check_anomalous()
    check_formal_torsion()
