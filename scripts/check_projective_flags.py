"""Length-three changes of chart, normalized powers and simultaneous coefficient flags."""
from collections import defaultdict
from functools import lru_cache
from itertools import product

from check_cubic_wronskian import rank_profile
from check_cubic_jets import solve

# The three exponents in a dictionary represent t_0, n_1, n_2, in that order.
ONE = {(0, 0, 0): 1}
T = {(1, 0, 0): 1}
U = {(0, 1, 0): 1}
V = {(0, 0, 1): 1}


def add(*terms, p=None):
    out = defaultdict(int)
    for scale, f in terms:
        for mon, v in f.items():
            out[mon] += scale*v
    if p:
        return {mon: v % p for mon, v in out.items() if v % p}
    return {mon: v for mon, v in out.items() if v}


def mul(f, g, p=None):
    h = defaultdict(int)
    for (i, j, k), u in f.items():
        for (l, m, n), v in g.items():
            h[i+l, j+m, k+n] += u*v
    return add((1, h), p=p)


def power(f, n, p=None):
    assert n >= 0
    if not n:
        return ONE
    if n == 1:
        return f
    q = power(f, n//2, p)
    q = mul(q, q, p)
    return mul(q, f, p) if n % 2 else q


def value(f, t, x, y, p):
    return sum(c*pow(t, u, p)*pow(x, a, p)*pow(y, b, p) for (u, a, b), c in f.items()) % p


def unnormalized(p, shift):
    # Take integral ghost differences before reduction modulo p.
    assert shift in (-1, 1)
    t = add((1, T), (shift, ONE))
    u, v = {(p, 1, 0): 1}, {(p*p, 0, 1): 1}
    def divided(f, by):
        assert all(x % by == 0 for x in f.values())
        return {mon: x//by for mon, x in f.items()}

    c = divided(add((1, power(T, p)), (shift, ONE), (-1, power(t, p))), p)
    a = add((1, u), (1, c))
    b = add((1, v), (1, divided(add((1, power(T, p*p)), (shift, ONE),
                                      (-1, power(t, p*p)), (p, power(u, p)),
                                      (-p, power(a, p))), p*p)))
    return t, a, b


@lru_cache(None)
def unit_monomial(p, e, a, b):
    # (1+Vn)^e, valid also at e=-1 for inversion.
    u = add((e, U), p=p)
    v = add((e, V), ((e-e**p)//p, power(U, p)), (e*(e-1)//2, power(U, 2*p)), p=p)
    h = mul(power(u, a, p), power(v, b, p), p)
    assert all(j*p+2*k*p*p <= a*p+2*b*p*p for _, j, k in h)
    return h


def substitute(f, p, e, invert=False, d=None):
    terms = []
    for (u, a, b), c in f.items():
        deg = d-u if invert else u
        terms.append((c, {(deg, i, j): v for (_, i, j), v in unit_monomial(p, e, a, b).items()}))
    return add(*terms, p=p)


def lift(t, x, y, p):
    return sum(p**j*pow(slot, p*p, p**3) for j, slot in enumerate((t, x, y))) % p**3


def normalized(n, p):
    assert n % p
    t = n % p
    m = n*pow(lift(t, 0, 0, p), -1, p**3) % p**3
    x = (m-1)//p % p
    y = (m-lift(1, x, 0, p))//(p*p) % p
    assert lift(t, 0, 0, p)*lift(1, x, y, p) % p**3 == n % p**3
    return t, x, y


def test_units():
    for p in (3, 5, 7):
        for shift in (-1, 1):
            changes = unnormalized(p, shift)
            for t, x, y in product(range(p), repeat=3):
                z = lift(t, 0, 0, p)*lift(1, x, y, p)
                actual = lift(*(value(f, t, x, y, p) for f in changes), p)
                assert actual == (z+shift) % p**3
        for e in (-1, 1, 2, 3, p, p+1):
            for x, y in product(range(p), repeat=2):
                u, v = [value(unit_monomial(p, e, j, 1-j), 1, x, y, p) for j in (1, 0)]
                assert lift(1, u, v, p) == pow(lift(1, x, y, p), e, p**3)
        assert unit_monomial(p, 2, 0, 1)[0, 2*p, 0] == 1
        # A last-slot logarithm is additive but has twice the expected pole.
        half = pow(2, -1, p)
        if p > 3:
            for e in (-1, 2, 3):
                logarithm = add((1, V), (-half, power(U, 2*p)), p=p)
                left = substitute(logarithm, p, e)
                # Scalar multiplication in the logarithm's Witt coordinates.
                right = add((e, logarithm), ((e-e**p)//p, power(U, p)), p=p)
                assert left == right


def check_system():
    p, D, d = 5, 50, 137
    weights = {(i, j): p*i+p*p*j for i in range(D//p+1) for j in range(D//(2*p*p)+1)
               if p*i+2*p*p*j <= D}
    # At zero and infinity impose u >= D first. At the other mark t'=t+1.
    cols = sorted(((u, a, b) for u in range(D, d-D+1) for a, b in weights), key=lambda x: x[2])
    charts = [[], [], []]
    t, x, y = unnormalized(p, -1)
    xp = [power(t, j, p) for j in range(d+1)]
    basis = {(a, b): mul(power(x, a, p), power(y, b, p), p) for a, b in weights}
    for u, a, b in cols:
        z = {(u, a, b): 1}
        charts[0].append(z)
        charts[1].append(substitute(z, p, -1, True, d))
        charts[2].append(mul(xp[u-weights[a, b]], basis[a, b], p))
    # T_e is D times the chosen threshold. The additional count at a mark
    # is the sum of ceilings of (w-T_e)_+/e, even for incompatible flags.
    thresholds = {1: 50, 2: 30, 3: 47}
    total = sum((max(w-t, 0)+e-1)//e for e, t in thresholds.items() for w in weights.values())
    lower = (d+1)*len(weights)-2*sum(weights.values())-3*(D*len(weights)-sum(weights.values())+total)
    assert lower > 0
    rows = []
    for chart in charts:
        constraints = {}
        for i, f in enumerate(chart):
            assert all(weights[a, b] <= u for u, a, b in f)
            for mon, v in f.items():
                if mon[0] < D:
                    constraints.setdefault((0, mon), [0]*len(cols))[i] = v
            for e, threshold in thresholds.items():
                if threshold == D:
                    continue
                for mon, v in substitute(f, p, e).items():
                    u, a, b = mon
                    if u >= D and e*u-weights[a, b] < e*D-threshold:
                        constraints.setdefault((e, mon), [0]*len(cols))[i] = v
        rows.extend(constraints.values())
    assert len(rows) <= len(cols)-lower
    pivots = set(rank_profile(zip(*rows), p))
    free = max(i for i in range(len(cols)) if i not in pivots and cols[i][2])
    sol = solve([r+[0] for r in rows]+[[int(i == free) for i in range(len(cols))]+[1]], p)
    systems = [add(*zip(sol, chart), p=p) for chart in charts]
    for f in systems:
        assert any(b > 0 for u, a, b in f)
        assert min(u for u, a, b in f) >= D
        for e, threshold in thresholds.items():
            h = substitute(f, p, e)
            assert min(e*u-weights[a, b] for u, a, b in h) >= e*D-threshold
    # Every unit t with t+1 a unit in W_3(F_5). Check the actual shifts,
    # inversion and degree-d twist, independently of the formal expansions.
    for n in range(p**3):
        if n % p and (n+1) % p:
            a = value(systems[0], *normalized(n, p), p)
            b = value(systems[1], *normalized(pow(n, -1, p**3), p), p)
            c = value(systems[2], *normalized(n+1, p), p)
            assert a == b*pow(n, d, p) % p == c
    print(f"W_3 at p={p}, {len(cols)} columns, rank {len(pivots)}, "
          f"dimension at least {lower}, three charts, three powers.")


if __name__ == "__main__":
    test_units()
    check_system()
