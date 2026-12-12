"""Exact finite checks for TRANSLATED-EVALUATIONS.md."""

from fractions import Fraction
from itertools import combinations, product
from math import gcd, lcm

from check_benchmarks import P, add, residue_rank, strip, valuation
from check_global_sections import LocalCurve


def orbit(bound):
    pts = {0: (0, 1, 0)}
    point = None
    for k in range(1, bound+1):
        point = add(point, P)
        x, y = point
        c = lcm(x.denominator, y.denominator)
        a, b = int(c*x), int(c*y)
        assert gcd(a, b, c) == 1 and a**3 + 576*c**3 == b*b*c
        pts[k] = a, b, c
        pts[-k] = a, -b, c
    return pts


def abscissa(pt):
    x, _, z = pt
    return x**3 + 2304*z**3, x*x*z


def check_determinants(pts):
    slopes = (-1, 0, 1, 2)
    weights = (1, 2, 3, 1)
    pairs = list(combinations(range(len(slopes)), 2))
    order = sum(weights[i]*weights[j] for i, j in pairs)
    assert order == 17
    for n in range(3, 22):
        # Primitive X cuts out the three boundary sections, also at infinity.
        x = strip(abs(pts[n][0]), 6)
        total = 1
        cols = [abscissa(pts[1+n*q]) for q in slopes]
        for i, j in pairs:
            u, v = cols[i]
            w, z = cols[j]
            det = u*z-w*v
            assert det and det % x == 0
            total *= det**(weights[i]*weights[j])
        assert total % x**order == 0
        if n == 21:
            for p, depth in ((163, 1), (181, 2)):
                assert residue_rank(p) == n and valuation(x, p) == depth
                assert valuation(total, p) == depth*order
                print(f"Rank {n}, p={p}, translated determinant valuation {depth*order}.")


def check_one_layer(pts):
    residue_points = [(0, 1, 0)] + [
        (x, y, 1) for x, y in product(range(7), repeat=2)
        if (x**3 + 576 - y*y) % 7 == 0
    ]
    assert len(residue_points) == 9
    for x, y, z in residue_points:
        assert (x*(y*y-z*z)) % 7 == 0
        assert x or (y*y-z*z) % 7
    assert residue_rank(7) == 3
    for n in range(3, 43, 3):
        x, y, z = pts[n]
        v, rem = divmod(x*(y*y-z*z), 7)
        assert not rem and valuation(x, 7) == valuation(v, 7)+1
        if n == 21:
            assert valuation(v, 7) == 1
    print("Checked one lost layer at 7 on all 14 returns through rank 42.")


def residual_form(p):
    """Lift a form through the residue points outside B, including inert input."""
    curve = LocalCurve(p)
    degree = curve.n-3
    rows = [row for pt in curve.sample(1) if any(pt[0])
            for row in curve.evaluate(pt, degree)]
    pivots = {}
    for j in range(degree):
        i = next((i for i, row in enumerate(rows) if row[j] % p), None)
        if i is None:
            continue
        row = rows.pop(i)
        scale = pow(row[j], -1, p)
        pivots[j] = [x*scale % p for x in row]
        for other in rows:
            factor = other[j] % p
            if factor:
                other[:] = [(x-factor*y) % p for x, y in zip(other, pivots[j])]
    assert len(pivots) == degree-1
    coeffs = [1]*degree
    for j, row in reversed(list(pivots.items())):
        coeffs[j] = 0
        coeffs[j] = -sum(x*y for x, y in zip(row, coeffs)) % p
    for pt in curve.sample(1):
        vals = [sum(x*y for x, y in zip(row, coeffs)) % p
                for row in curve.evaluate(pt, degree)]
        assert any(vals) == (not any(pt[0]))

    def evaluate(point):
        x, y, z = point
        r = degree//3
        terms = (x**i*y**j*z**(r-i-j) for i in range(3) for j in range(r-i+1))
        return sum(c*t for c, t in zip(coeffs, terms))
    return curve.n, evaluate


def check_minimum(pts):
    # Enumerate every eligible prime by Hasse and evaluate products of generators.
    limit = 60
    points = [pts[n] for n in (1, 2, 3, 7, 21)]
    forms = {}
    for p in range(5, 4*limit + 1):
        if any(p % i == 0 for i in range(2, p)) or all(pt[0] % p for pt in points):
            continue
        if p % 3 == 2:
            size = (p+1)**2
        else:
            size = 1 + sum((y*y-x**3-576) % p == 0
                           for x in range(p) for y in range(p))
        if size <= limit:
            forms[p] = residual_form(p)
            assert forms[p][0] == size
    assert 5 in forms and 7 in forms
    cases = 0
    for point in points:
        x = point[0]
        for u in (1, 2, 4, 6):
            answers = {d: abs(x)**u for d in range(3*u, limit+1, 3)}
            expected = answers.copy()
            for p, (size, form) in forms.items():
                if x % p:
                    continue
                gen, rem = divmod(x*form(point), p)
                assert not rem
                for d in answers:
                    expected[d] //= p**min(u, (d-3*u)//(size-3))
                for j in range(1, limit//size+1):
                    extra = max(0, u-j)
                    cost = size*j + 3*extra
                    value = gen**j * x**extra
                    # Raising the degree by coordinate powers does not change
                    # the gcd of values, since the three coordinates are primitive.
                    for d in range(cost, limit+1, 3):
                        answers[d] = gcd(answers[d], value)
            assert answers == expected
            cases += len(answers)
    print(f"Checked {cases} evaluation ideals using {len(forms)} lifted forms.")


def check_optimization():
    slopes = (-2, 0, 1)
    degrees = (6, 33, 15)
    D = sum(d*q*q for d, q in zip(degrees, slopes))
    count = 0
    for n in range(1, 51):
        for offsets in product((-n, -(n//2), 0, n//2, n), repeat=3):
            ks = [a+n*q for a, q in zip(offsets, slopes)]
            J = sum(d*k*q for d, k, q in zip(degrees, ks, slopes))
            best = n - Fraction(J, D)
            for x in (best, best+1, best-Fraction(1, 3)):
                improvement = sum(
                    d*(k*k-(a+q*x)**2)
                    for d, k, q, a in zip(degrees, ks, slopes, offsets)
                )
                assert improvement == Fraction(J*J, D)-D*(best-x)**2
            if all(2*abs(a) <= n for q, a in zip(slopes, offsets) if q):
                assert 2*J >= n*D
            count += 1
    print(f"Checked {count} signed translation and degree configurations.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    points = orbit(43)
    check_determinants(points)
    check_one_layer(points)
    check_minimum(points)
    check_optimization()
