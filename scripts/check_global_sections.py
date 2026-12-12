"""Direct evaluation on the plane cubic for GLOBAL-SECTIONS.md.

Independently compute the Smith exponents and the costs of separating
pairs in the disk of O. Use two Z_p rows for each unramified quadratic
evaluation, so no Smith routines over extension rings are required.
"""

from itertools import product
from math import gcd

from check_benchmarks import valuation


class LocalCurve:
    """Work modulo p^24, using a + b*w with w² + w + 1 = 0 when inert."""

    def __init__(self, p):
        self.p = p
        self.q = p**24
        self.inert = p % 3 == 2
        self.b = p**2 if self.inert else p
        self.residues = list(product(range(p), range(p if self.inert else 1)))
        self.points = [(x, y) for x, y in product(self.residues, repeat=2)
                       if all(c % p == 0 for c in self.equation(x, y))]
        self.n = 1 + len(self.points)

    def add(self, x, y, scale=1):
        return tuple((a+scale*b) % self.q for a, b in zip(x, y))

    def mul(self, x, y):
        a, b = x
        c, d = y
        return (a*c-b*d) % self.q, (a*d+b*c-b*d) % self.q

    def inverse(self, x):
        a, b = x
        norm_inv = pow(a*a-a*b+b*b, -1, self.q)
        return (a-b)*norm_inv % self.q, -b*norm_inv % self.q

    def equation(self, x, y):
        cube = self.mul(x, self.mul(x, x))
        return self.add(self.add(cube, (576, 0)), self.mul(y, y), -1)

    def infinity(self, t):
        # Chart Y=1. The equation for Z is a strict contraction here.
        cube = self.mul(t, self.mul(t, t))
        z = cube
        for _ in range(4):
            z = self.add(cube, self.mul(z, self.mul(z, z)), 576)
        assert z == self.add(cube, self.mul(z, self.mul(z, z)), 576)
        return t, (1, 0), z

    def lift(self, x, y, t):
        solve_y = y != (0, 0)
        if solve_y:
            x = self.add(x, t)
        else:
            y = self.add(y, t)
        for _ in range(5):
            error = self.equation(x, y)
            if solve_y:
                y = self.add(y, self.mul(error, self.inverse(self.mul((2, 0), y))))
            else:
                dx = self.mul((3, 0), self.mul(x, x))
                x = self.add(x, self.mul(error, self.inverse(dx)), -1)
        assert self.equation(x, y) == (0, 0)
        return x, y, (1, 0)

    def sample(self, count):
        for index in range(count):
            # Use successive residue digits, including more than one layer at 7.
            t = (0, 0)
            factor = self.p
            while index:
                index, digit = divmod(index, self.b)
                t = self.add(t, self.residues[digit], factor)
                factor *= self.p
            yield self.infinity(t)
            for x, y in self.points:
                yield self.lift(x, y, t)

    def evaluate(self, point, d):
        r = d//3
        powers = []
        for coord in point:
            values = [(1, 0)]
            for _ in range(r):
                values.append(self.mul(coord, values[-1]))
            powers.append(values)
        x, y, z = powers
        row = [self.mul(x[i], self.mul(y[j], z[r-i-j]))
               for i in range(min(2, r)+1) for j in range(r-i+1)]
        assert len(row) == d
        parts = [list(part) for part in zip(*row)]
        return parts if self.inert else parts[:1]


def diagonalize(rows, targets, p, q):
    """Follow the target rows through the same changes of monomial basis."""
    costs = [valuation(q, p)]*len(targets)
    exponents = []
    while rows and rows[0]:
        power, i, j = min((gcd(x, q), i, j)
                          for i, row in enumerate(rows) for j, x in enumerate(row))
        assert power < q
        e = valuation(power, p)
        exponents.append(e)
        pivot = rows.pop(i)
        unit_inv = pow(pivot.pop(j)//power, -1, q)
        for t, row in enumerate(targets):
            assert row[j] % power == 0
            costs[t] = min(costs[t], valuation(gcd(row[j], q), p)-e)
        for row in rows + targets:
            scale = row.pop(j)//power * unit_inv % q
            if scale:
                row[:] = [(x-scale*y) % q for x, y in zip(row, pivot)]
    return exponents, costs


def check_residual(curve, degree):
    """Drop all three boundary disks as in (11), before Smith reduction."""
    remaining = curve.n-3
    a = degree//remaining
    retained = [point for point in curve.sample(a+3)
                if any(t % curve.p for t in point[0])]
    assert len(retained) == remaining*(a+3)
    rows = [row for point in retained for row in curve.evaluate(point, degree)]
    exponents, _ = diagonalize(rows, [], curve.p, curve.q)
    bound = 0
    while a:
        bound += a
        a //= curve.b
    assert len(exponents) == degree and exponents[-1] <= bound


def check_curve(p, degrees):
    curve = LocalCurve(p)
    n, b = curve.n, curve.b
    assert n == {5: 36, 7: 9, 13: 21, 19: 21, 31: 39, 37: 27}[p]
    if p in (5, 7, 13):
        for degree in (n-6, n-3, n, 2*(n-3), 42):
            check_residual(curve, degree)
    for d in degrees:
        assert d % 3 == 0
        rows = [row for point in curve.sample(d//n+2)
                for row in curve.evaluate(point, d)]
        origin = curve.evaluate(curve.infinity((0, 0)), d)[0]
        targets = []
        for m in range(1, 6):
            mark = curve.infinity((p**m, 0))
            value = curve.evaluate(mark, d)[0]
            targets.append([(x-y) % curve.q for x, y in zip(value, origin)])
        exponents, costs = diagonalize(rows, targets, p, curve.q)
        sizes = []
        size = n
        while size <= d:
            sizes.append(size)
            size *= b
        expected = [sum(i//size for size in sizes) for i in range(d)]
        expected[-1] += sum(d % size == 0 for size in sizes)
        assert p**(exponents[-1]+5) < curve.q
        assert exponents == expected, (p, d, exponents, expected)
        assert costs == [max(0, m-len(sizes)) for m in range(1, 6)], (p, d, costs)
        if p == 7 and d in (6, 9, 60, 63):
            print(f"p=7, d={d}, largest exponent {exponents[-1]}, pair depths {costs}")
    return sum(degrees), 5*len(degrees)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    cases = {5: (33, 36, 39, 72), 7: (3, 6, 9, 12, 18, 60, 63, 66, 126),
             13: (18, 21, 24, 42), 19: (21, 24, 42), 31: (39, 42), 37: (27, 54)}
    counts = [check_curve(p, ds) for p, ds in cases.items()]
    print("15 residual systems away from the three boundary disks passed.")
    print(f"{sum(a for a, _ in counts)} elementary exponents and "
          f"{sum(b for _, b in counts)} pair tests passed, including inert p=5.")
