"""Exact tails, finite grid count, concentration and loss tests for EXPONENT-FLAGS."""
from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random


def harmonic(m, power=1):
    return sum(Q(1, j**power) for j in range(1, m+1))


def tail(m, t, order=0):
    # P(W>t) and the first two positive-part moments via inclusion-exclusion.
    return sum((-1)**(k-1)*comb(m, k)*max(0, 1-k*t)**(m+order)
               / Q(k**order*comb(m+order, order)) for k in range(1, m+1))


def test_volume():
    rng = Random(45405)
    for m in (*range(1, 14), 20, 40, 80):
        h, h2 = harmonic(m), harmonic(m, 2)
        a = h/(m+1)
        v2 = Q(m+1, m+2)*h2/h**2-Q(1, m+2)
        assert v2 >= 0 and v2 <= h2/h**2
        assert tail(m, Q(0)) == 1
        assert tail(m, Q(0), 1) == a
        assert tail(m, Q(0), 2) == a**2*(1+v2)
        t0 = Q(0)
        for t in (Q(j, 4*m) for j in range(1, min(4*m, 41)+1)):
            r = tail(m, t)
            C = (r*t+tail(m, t, 1))/a
            assert 0 <= r <= C <= min(1, r/a)
            assert (C-r)**2 <= v2*r*(1-r)
            # Supporting lines of the expected positive part.
            assert tail(m, t, 1) <= tail(m, t0, 1)-r*(t-t0)
            assert r <= tail(m, t0)
            if m == 1:
                assert C == 2*r-r*r
            t0 = t
        for _ in range(10):
            x = sorted([rng.randrange(100) for j in range(m)], reverse=True)+[0]
            u = [(j+1)*(x[j]-x[j+1]) for j in range(m)]
            assert sum(x) == sum(u)
            assert sum(Q(a, j+1) for j, a in enumerate(u)) == x[0]


def flag_checks():
    rng = Random(78512)
    for p, M, m in ((3, 50, 1), (5, 16, 2), (3, 12, 3), (2, 9, 4)):
        D = M*p**m
        grid = []

        def visit(j, energy, weight):
            if j > m:
                grid.append(weight)
                return
            step = j*p**j
            for cost in range(0, D+1-energy, step):
                visit(j+1, energy+cost, weight+cost//j)

        visit(1, 0, 0)
        assert all(0 <= w <= D for w in grid)
        for e, t in product(range(1, 8), (Q(0), Q(1, 5), Q(1, 3), Q(1, 2), Q(1))):
            for w in set(grid):
                n = max(0, -((D*t-w)//e))
                if n:
                    assert e*(D+n-1)-w < e*D-D*t
                assert e*(D+n)-w >= e*D-D*t
        # Exact quantile thresholds for a grid distribution (ties allowed).
        grid.sort(reverse=True)
        r = len(grid)
        a = Q(sum(grid), D*r)
        for _ in range(8):
            numbers = [0, r]+[rng.randrange(r+1) for j in range(4)]
            numbers.sort()
            masses = [b-c for b, c in zip(numbers[1:], numbers)]
            values = []
            for n in masses:
                t = grid[min(n, r-1)]
                amount = Q(sum(grid[:n]), D*r)
                assert amount == Q(n*t+sum(max(0, w-t) for w in grid), D*r)
                assert amount >= a*Q(n, r)
                values.append(amount)
            assert sum(values) >= a


def budgets():
    # Three equal laws with most mass at high powers. The gap is in units of a.
    for m in (1, 2, 3, 5, 10):
        a = harmonic(m)/(m+1)
        for i in range(3, 8):
            r = Q(1, i)
            # Use the exact c_1 here and feasible upper thresholds for other lengths.
            t = 1-r if m == 1 else min(1, 2*a)
            I = 3*tail(m, t, 1)
            gap = a-3*r*t-I
            if gap <= 0:
                continue
            mu = (3-a+I+gap/3)/3
            g = 2*gap/9
            assert Q(1, 2) < mu < 1 and mu+g == 1-r*t
            rho = g/(400*(m+1))
            assert 3*(2*(m+1)+3)*rho < g/10
    for b, m in product(range(3, 10), range(1, 5)):
        a = harmonic(m)/(m+1)
        assert Q(b-(b-2)*a, b) > Q(1, 2)
    for cap in range(2, 40):
        for n in range(cap+1, 500):
            assert Q((n+cap-1)//cap, n) <= Q(2, cap)


if __name__ == "__main__":
    test_volume()
    flag_checks()
    budgets()
    print("Simplex moments through 80 slots above the base, four grids and matrix margins checked.")
