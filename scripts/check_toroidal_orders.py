"""Exact crossing, Kummer flag and mixed-unit tests for TOROIDAL-ORDERS."""
from collections import defaultdict
from itertools import product
from math import comb, gcd

from check_cubic_wronskian import rank_profile
from check_projective_flags import lift, unit_monomial


def ray(v):
    """Factor the order vector by the actual unimodular coordinate changes."""
    w = list(v)
    n = len(v)
    columns = [[int(i == j) for i in range(n)] for j in range(n)]
    while sum(x > 0 for x in w) >= 2:
        i, j = sorted((k for k in range(n) if w[k]), key=w.__getitem__)[:2]
        w[j] -= w[i]
        columns[i] = [a+b for a, b in zip(columns[i], columns[j])]
    i = next(k for k in range(n) if w[k])
    assert w[i] == gcd(*v)
    assert tuple(x*w[i] for x in columns[i]) == tuple(v)
    assert gcd(*columns[i]) == 1
    return w[i], columns[i]


def crossings():
    small = large = 0
    for n in (1, 2, 3, 4):
        for v in product(range(12), repeat=n):
            if not any(v):
                continue
            g, r = ray(v)
            for m in (2, 3, 4):
                if max(v) <= m*m:
                    assert sum(v) == g*sum(r)
                    small += 1
                else:
                    cost = sum(x//m+x % m for x in v)
                    assert m*cost <= (n+1)*sum(v)
                    large += 1
    assert ray((6, 10))[0] == 2
    return small, large


def mul(f, g, p):
    h = defaultdict(int)
    for i, u in f.items():
        for j, v in g.items():
            h[tuple(a+b for a, b in zip(i, j))] += u*v
    return {i: v % p for i, v in h.items() if v % p}


def mixed(p, e, energy):
    """Expand all monomials in (N_X)^e N_Y on W_3 over the polynomial ring."""
    one = {(0, 0, 0, 0): 1}
    x = {(1, 0, 0, 0): e}
    y = {(0, 0, 1, 0): 1}
    a = {**x, **y}
    b = { (j, k, 0, 0): v for (_, j, k), v in unit_monomial(p, e, 0, 1).items() }
    b[0, 0, 0, 1] = 1
    b[p, 0, p, 0] = pow(e, p, p)
    for i in range(1, p):
        b[i, 0, p-i, 0] = -(comb(p, i)//p)*pow(e, i, p) % p
    for x1, x2, y1, y2 in product(range(p), repeat=4):
        values = (x1, x2, y1, y2)
        def evaluate(h):
            return sum(c*x1**j*x2**k*y1**l*y2**m
                       for (j, k, l, m), c in h.items()) % p
        expected = pow(lift(1, values[0], values[1], p), e, p**3)*lift(1, y1, y2, p)
        assert lift(1, evaluate(a), evaluate(b), p) == expected % (p**3)
    table = {}
    last = one
    for k in range(energy//(2*p*p)+1):
        z = last
        for j in range(energy//p-2*p*k+1):
            table[j, k] = z
            z = mul(z, a, p)
        last = mul(last, b, p)
    return table


def flag_test(p, e):
    energy, d = 4*p*p, p*p
    table = mixed(p, e, energy)
    # Control one example that the raw last slot would get wrong.
    assert table[0, 1][2*p, 0, 0, 0] == comb(e, 2) % p
    all_vars = sorted(table)
    def weight(i, j):
        return i*p+j*p*p
    total = checks = savings = 0
    for u in range(0, energy+1, p):
        # Use the coefficient space in degree u on the base. Compare row
        # spaces, not point values (x and x^p agree on F_p).
        cap = defaultdict(lambda: [0]*len(table))
        ordinary = defaultdict(lambda: [0]*len(table))
        mixed_bad = defaultdict(lambda: [0]*len(table))
        for col, (i, j) in enumerate(all_vars):
            if weight(i, j) > d+u:
                ordinary[i, j][col] = 1
            for (_, k, l), value in unit_monomial(p, e, i, j).items():
                if weight(k, l) > d+e*u:
                    cap[k, l][col] = value
            for mon, value in table[i, j].items():
                a, b, c, f = mon
                if weight(a, b) > d+e*u or weight(c, f) > d+u:
                    mixed_bad[mon][col] = value
        rows = list(cap.values())+list(ordinary.values())
        r = len(list(rank_profile(rows, p)))
        assert len(list(rank_profile([*rows, *mixed_bad.values()], p))) == r
        assert len(list(rank_profile(cap.values(), p))) == len(cap)
        total += len(cap)
        checks += len(mixed_bad)
        savings += len(rows)-r
    assert savings > 0
    # The count in (4), at all base orders, without thinning by p.
    expected = sum((max(0, weight(i, j)-d)+e-1)//e for i, j in all_vars)
    assert expected == sum(weight(i, j) > d+e*u for i, j in all_vars
                            for u in range(energy+1))
    return total, checks


if __name__ == "__main__":
    small, large = crossings()
    print(f"Orders in dimensions 1–4: {small} bounded and {large} large tests.")
    for p, e in ((3, 2), (5, 2), (5, 3), (7, 4)):
        a, b = flag_test(p, e)
        print(f"W3 at p={p}, exponent {e}: {a} normal equations, {b} mixed rows verified.")
