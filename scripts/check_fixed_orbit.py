"""Exact checks of the fixed-orbit results, independent of SageMath and PARI."""
from fractions import Fraction
from math import factorial, gcd, isqrt

from check_benchmarks import P, add, residue_rank, valuation


def quotient(point):
    x, y = point
    u = (x**3 + 4*576) / x**2
    v = y*(x**3 - 8*576) / x**3
    assert v*v == u**3 - 27*576
    return u, v


def matrix_and_points():
    """Evaluate a complete degree-26 linear system on 25 sections."""
    basis = [(u, v) for v in (0, 1) for u in range(14) if 2*u + 3*v <= 26]
    rows = [[int(e == (13, 0)) for e in basis]]
    points = [None]
    original = None
    for _ in range(24):
        original = add(original, P)
        x, y = quotient(original)
        points.append((x, y))
        a, c, d = x.numerator, isqrt(x.denominator), y.numerator
        assert (x.denominator, y.denominator) == (c*c, c**3)
        rows.append([a**u*d**v*c**(26-2*u-3*v) for u, v in basis])
    return rows, points


def smith_valuations(rows, p):
    """Find the pivots modulo p^70, including the 181^2 collision."""
    q = p**70
    matrix = [[z % q for z in row] for row in rows]
    while matrix:
        # The gcd with q is the p-part, with zero assigned the full modulus.
        power, i, j = min((gcd(x, q), i, j)
                          for i, row in enumerate(matrix) for j, x in enumerate(row))
        assert power < q
        yield valuation(power, p)
        pivot = matrix.pop(i)
        inverse = pow(pivot.pop(j) // power, -1, q)
        for row in matrix:
            scale = (row.pop(j) // power) * inverse % q
            row[:] = [(x-scale*y) % q for x, y in zip(row, pivot)]


def check_interpolation():
    rows, points = matrix_and_points()
    for p in (5, 7, 11, 13, 17, 19, 23, 31, 37, 43, 73, 97, 181):
        rank = residue_rank(p)
        depth = (valuation(points[rank][0].denominator, p) // 2
                 if rank < len(points) else 0)
        expected = []
        for j in range(25):
            n = j // rank
            expected.append(depth*n + valuation(factorial(n), p))
        assert list(smith_valuations(rows, p)) == expected
        if p == 181:
            assert expected == [0]*21 + [2]*4
        if p == 5:
            assert expected[-1] == 28
    # The two reductions in SPLIT-COUNT.md have the same CM relation and label.
    for p, z, depth in ((163, 58, 1), (181, 48, 2)):
        assert (z*z + z + 1) % p == 0 and residue_rank(p) == 21
        assert valuation(points[21][0].denominator, p) == 2*depth

        def reduced(point):
            return tuple(x.numerator * pow(x.denominator, -1, p) % p for x in point)

        orbit = [reduced(q) for q in points[1:21]]
        for h in (1, 2, 3):
            x, y = orbit[h-1]
            rotated = (z*x % p, y)
            if h < 3:
                assert rotated not in orbit
            else:
                assert rotated == orbit[11]
        mark = None
        for _ in range(21):
            mark = add(mark, reduced(P), p)
        assert mark == (0, p-24)


def check_tower():
    """Sum the conductors character by character order, then compare fields."""
    for b in (7, 13, 25, 121, 181):
        for a in range(1, 10):
            for k in range(11):
                d = max(0, a-k)
                s = a-d
                different = sum((b**j-b**(j-1))*2*b**(j-1) for j in range(1, d+1))
                relative = Fraction(different, b**d*(b-1)*b**(a-1))
                assert relative == Fraction(2*(b**(2*d)-1), (b*b-1)*b**(a+d-1))
                point = a-2*(1-Fraction(1, b**s))/(b-1)
                normal = a-Fraction(1, b-1)+relative
                assert normal >= point >= d
                if d == 1:
                    assert relative == Fraction(2, b**a)
                    assert (normal-point)*(b-1) == 1-relative
                    assert abs(normal-a) <= normal-point <= Fraction(1, b-1)


def check_split_tail():
    """Check the CM probability in (4) of CM-RANK.md by direct enumeration."""
    for prime in (7, 13, 19, 31, 37, 43):
        def phi(i):
            return (prime-1)*prime**(i-1) if i else 1

        for h in range(1, 10):
            weights = [(2*h-i-j, phi(i)*phi(j))
                       for i in range(h+1) for j in range(h+1) if max(i, j) == h]
            total = sum(w for _, w in weights)
            assert total == prime**(2*h) - prime**(2*h-2)
            for r in range(1, h+1):
                tail = sum(w for j, w in weights if j >= r)
                assert tail*(prime+1)*prime**(r-1) == 2*total


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check_interpolation()
    check_tower()
    check_split_tail()
    print("325 Smith valuations, paired reductions at 163 and 181, conductor sums and CM tails passed.")
