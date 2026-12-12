"""Construct the equations and test the four evaluations in GRADED-MODEL.md."""

from fractions import Fraction
from itertools import product
from math import gcd, lcm, prod

from check_benchmarks import P, add, prime_support, residue_rank, strip, valuation
from check_fixed_orbit import smith_valuations
from check_global_sections import LocalCurve


def first_equation(curve):
    """Find the form F_p through all residue points by modular elimination."""
    p, n = curve.p, curve.n
    rows = [r for point in curve.sample(1) for r in curve.evaluate(point, n)]
    pivots = {}
    for j in range(n):
        idx = next((i for i, row in enumerate(rows) if row[j] % p), None)
        if idx is None:
            continue
        v = rows.pop(idx)
        unit = pow(v[j], -1, p)
        v = [x*unit % p for x in v]
        for row in rows:
            c = row[j] % p
            if c:
                row[:] = [(x-c*y) % p for x, y in zip(row, v)]
        pivots[j] = v
    assert len(pivots) == n-1
    answer = [1]*n
    for j, v in reversed(list(pivots.items())):
        answer[j] = 0
        answer[j] = -sum(x*y for x, y in zip(answer, v)) % p
    return answer


def generators(curve, form, point, count):
    """Evaluate G_h by dividing by p only once per step."""
    rows = curve.evaluate(point, curve.n)
    coords = [sum(a*b for a, b in zip(form, row)) % curve.q for row in rows]
    if not curve.inert:
        coords.append(0)
    q = curve.q
    g = tuple(coords)
    r = curve.n//3

    def power(x, exponent):
        out = (1, 0)
        while exponent:
            if exponent % 2:
                out = curve.mul(out, x)
            exponent //= 2
            x = curve.mul(x, x)
        return out

    for h in range(count):
        if h:
            # Homogenized inclusion-exclusion grouped by the least index.
            c = (0, 0)
            values = [power(x, curve.b-1) for x in point]
            for i, v in enumerate(values):
                term = power(v, r-len(values)+i+1)
                for t in values[i+1:]:
                    term = curve.mul(term, curve.add(v, t, -1))
                c = curve.add(c, term)
            assert tuple(a % curve.p for a in c) == (1, 0)
            g = curve.add(power(g, curve.b), curve.mul(c, g), -1)
            r *= curve.b
        assert all(a % curve.p == 0 for a in g)
        g = tuple(a % q // curve.p for a in g)
        q //= curve.p
        yield g


def scalar_point(xy):
    x, y = xy
    z = lcm(x.denominator, y.denominator)
    return int(x*z), int(y*z), z


def costs(curve, form, point, steps):
    """D=6 then D_h. Use one projective chart shared by the four marks."""
    p, q = curve.p, curve.q
    points = [(0, 1, 0), (0, 24, 1), (0, -24, 1), point]
    # Restrict to a linear form taking a unit at each point.
    for a, c in product(range(p), repeat=2):
        units = [(a*x+y+c*z) % q for x, y, z in points]
        if all(u % p for u in units):
            break
    else:
        raise AssertionError("no common chart")
    rows, gens = [], []
    for pt, u in zip(points, units):
        xyz = tuple((v*pow(u, -1, q) % q, 0) for v in pt)
        rows.append(curve.evaluate(xyz, 6)[0])
        gens.append([g[0] for g in generators(curve, form, xyz, steps)])
    result = [sum(smith_valuations(rows, p))]
    for column in zip(*gens):
        # Lower-degree sections are multiplied by powers of the chart form.
        for row, val in zip(rows, column):
            row.append(val)
        result.append(sum(smith_valuations(rows, p)))
    assert result[0] < 12 and result == [max(0, result[0]-i) for i in range(steps+1)]
    return result


def check():
    pts = {}
    point = None
    for n in range(1, 43):
        point = add(point, P)
        pts[n] = scalar_point(point)
    jumps, expected = {}, {}
    for p in (5, 7, 13, 19, 31, 37, 163, 181):
        curve = LocalCurve(p)
        form = first_equation(curve)
        if p in (5, 7):
            # All lifts at one residue point through three digits.
            base = next(iter(curve.sample(1)))
            assert base == curve.infinity((0, 0))
            outputs = set()
            for i, j in product(curve.residues, repeat=2):
                t = curve.mul((p, 0), curve.add(i, j, p))
                pt = curve.infinity(t)
                pair = tuple(tuple(x % p for x in g) for g in generators(curve, form, pt, 2))
                outputs.add(pair)
            assert len(outputs) == curve.b**2
        first = residue_rank(p)
        for n, pt in pts.items():
            costs_at_n = costs(curve, form, pt, 3)
            assert bool(costs_at_n[0]) == (n % first == 0)
            if n == first:
                expected[n] = expected.get(n, 1)*p**(costs_at_n[0]-1)
            for i, (a, b) in enumerate(zip(costs_at_n, costs_at_n[1:])):
                if a > b:
                    d = curve.n * curve.b**i
                    jumps[n, d] = jumps.get((n, d), 1)*p
    degrees = {d for n, d in jumps}
    for n in pts:
        terms = [(n, 1)]
        for p in prime_support(n):
            terms += [(d//p, -sign) for d, sign in terms]
        excess = 1
        for d in degrees:
            step = prod(Fraction(jumps.get((j, d), 1))**sign for j, sign in terms)
            assert step.denominator == 1
            t = strip(step.numerator, n)
            excess *= gcd(d, t)
            if n == 21 and d in (189, 34209):
                assert t == {189: 163*181, 34209: 181}[d]
                print(f"Rank 21, d={d}, sampled step {t}, gcd {gcd(d, t)}.")
        assert excess == expected.get(n, 1)
    assert jumps[25, 36*25**2] % 5 == 0 and expected[21] == 181
    print("Graded equations, four evaluations and rank extraction at 8 primes through rank 42 passed.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check()
