"""Detect a change of the marked cubic at 7 by simultaneous unit tests."""
from itertools import product
from math import isqrt

from check_benchmarks import P, add


def residue(t, modulus):
    return t.numerator * pow(t.denominator, -1, modulus) % modulus


def disk_coordinate(point, p, order):
    x, y = point
    return residue(-x/y, p**order)


def check_points():
    for p, multiplier, expected in [(7, 3, 21), (37, 27, 999)]:
        reduction = tuple(residue(t, p) for t in P)
        count = 1 + sum((y*y-x**3-576) % p == 0
                        for x in range(p) for y in range(p))
        assert count == {7: 9, 37: 27}[p]
        Q = R = None
        for _ in range(multiplier):
            Q = add(Q, P)
            R = add(R, reduction, p)
        assert R is None
        assert disk_coordinate(Q, p, 2) == expected
        if p == 7:
            assert reduction == (5, 1)
            # T and the formal logarithm agree through 7^6 on 7Z_7.
            for k in (22, 31):
                R = None
                for _ in range(k):
                    R = add(R, Q)
                assert disk_coordinate(R, p, 6) == k*disk_coordinate(Q, p, 6) % p**6
    print("T([3]P) = 21 mod 49, T([27]P) = 999 mod 37². Both first vertical digits are units.")


def check_residue_characters():
    for t in (-1, 2, 3):
        # Product of quadratic characters at 5,7,11, and a cubic comparison.
        values = [pow(t, (p-1)//2, p) for p in (5, 7, 11)]
        assert sum(v != 1 for v in values) % 2 == 0
        i, = (i for i in range(3) if pow(t, 2, 7) == pow(2, 2*i, 7))
        assert pow(t, 12, 37) == pow(2, 12*i, 37)
    assert pow(2, 12, 37) != 1
    orbits = set()
    for s, a, b in product(range(2), range(36), range(36)):
        u = (-1)**s * 2**a * 3**b
        if u % 5 == u % 11 == u % 37 == 1:
            orbits.add(u % 7)
        if u % 5 == u % 11 == 1:
            assert pow(u, 3, 7) == 1
    assert orbits == {1}
    assert pow(31, 3, 7) == 6
    print("The tests at 5, 11 and 37 force the common unit to be 1 modulo 7.")


def check_higher_units():
    witnesses = (113, 1373, 530279, 728045627, 13992600623)
    for r, q in enumerate(witnesses, 1):
        n = 7**r
        assert all(q % i != 0 for i in range(2, isqrt(q)+1))
        assert q % 3 == 2 and (q-1) % (2*n) == 0
        # Matching kernels of two characters on the free generators 2,3.
        log = {pow(8, i, 7*n): i for i in range(n)}
        assert len(log) == n
        A, B = [log[pow(t, 6, 7*n)] for t in (2, 3)]
        h = B * pow(A, -1, n) % n
        g = pow(2, (q-1)//n, q)
        assert pow(g, n, q) == 1 and pow(g, n//7, q) != 1
        assert pow(3, (q-1)//n, q) == pow(g, h, q)
        assert pow(-1, (q-1)//n, q) == 1
        k = 1+3*n
        assert k % n == 1 and pow(k, 6, 7*n) != 1
        print(f"q={q} certifies 7^{r+1} for the principal unit. h={h}, g={g}.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check_points()
    check_residue_characters()
    check_higher_units()
