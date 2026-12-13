"""Exact finite-field and vanishing checks for LINE-JETS and LINE-PROBES."""
from collections import defaultdict
from itertools import permutations
from math import comb, factorial
from fractions import Fraction as Q

from check_cubic_jets import digit, solve
from check_cubic_wronskian import mul, powers, rank_profile


def carry(a, p):
    """Second slot for (t,0) + (a,digit(a)) as a polynomial, low to high."""
    return [digit(a, p)]+[-(comb(p, k)//p)*pow(a, p-k, p) % p for k in range(1, p)]


def transform(cols, a, p, d, M):
    """Use t'=t+a or take the chart at infinity when a is None."""
    if a is None:
        return [{(j, d-2*p*j-k): (-1)**j % p} for j, k in cols]
    prec = d+1
    xpow = powers([-a, 1]+[0]*(prec-2), d, p)
    cpow = powers(carry(-a, p)+[0]*(prec-p), M, p)
    terms = []
    for j, k in cols:
        col = {}
        for i in range(j+1):
            # Every shift has weight at most 2p per lost power of D.
            f = mul(cpow[j-i], xpow[k], p)
            for r, c in enumerate(f):
                if c:
                    assert r <= d-2*p*i
                    col[i, r] = c*comb(j, i) % p
        terms.append(col)
    return terms


def evaluate(f, x, z, p):
    return sum(c*pow(x, k, p)*pow(z, j, p) for (j, k), c in f.items()) % p


def horizontal(f, p):
    g = defaultdict(int)
    for (j, k), c in f.items():
        if k:
            g[j, k-1] += c*k
        if j:
            g[j-1, k+p-1] -= c*j
    return {mon: v % p for mon, v in g.items() if v % p}


def wronskian(derivatives, m, d, p):
    # Ordinary determinant in F_p[t], without evaluating t on rational points.
    cols = [[[(k, v) for (i, k), v in f.items() if i == j] for j in range(m+1)]
            for f in derivatives[:m+1]]
    out = defaultdict(int)
    for perm in permutations(range(m+1)):
        sign = (-1)**sum(i > j for k, i in enumerate(perm) for j in perm[k+1:])
        acc = {0: sign}
        for i, j in enumerate(perm):
            tmp = defaultdict(int)
            for a, u in acc.items():
                for b, v in cols[i][j]:
                    tmp[a+b] += u*v
            acc = {k: v % p for k, v in tmp.items() if v % p}
        for k, v in acc.items():
            out[k] += v
    out = {k: v % p for k, v in out.items() if v % p}
    assert out and max(out) <= (m+1)*d
    return out


def arcs(f, d, p):
    """Compare the Witt arc against iterated derivatives, including exceptional points."""
    prec = p//2+1
    m = max(j for j, k in f)
    assert 0 < m < prec
    derivatives = [f]
    for _ in range(p):
        derivatives.append(horizontal(derivatives[-1], p))
    assert derivatives[p] == {(j-1, k): c*j % p for (j, k), c in f.items() if j}
    W = wronskian(derivatives, m, d, p)
    failed = set()
    nontrivial = 0
    for x in range(p):
        xp = powers([x, 1]+[0]*(prec-2), d, p)
        for z in range(p):
            zp = powers([z]+carry(x, p)[1:prec], m, p)
            series = [0]*prec
            for (j, k), c in f.items():
                for h, val in enumerate(mul(xp[k], zp[j], p)):
                    series[h] += c*val
            series = [v % p for v in series]
            assert all(v*factorial(h) % p == evaluate(derivatives[h], x, z, p)
                       for h, v in enumerate(series))
            if not any(series):
                failed.add(x)
            elif not series[0]:
                nontrivial += 1
    for x in failed:
        for i in range(prec-m):
            assert sum(v*comb(k, i)*pow(x, k-i, p) for k, v in W.items() if k >= i) % p == 0
    assert len(failed)*(prec-m) <= max(W)
    return len(failed), nontrivial


def check(p, M, slopes):
    # Smaller scales than in the asymptotic argument. First direction is infinity.
    d = (9*p*M)//4
    cols = [(j, k) for j in range(M+1) for k in range(d-2*p*j+1)]
    assert len(cols) == (M+1)*(d+1-p*M)
    conditions, charts = [], []
    for a, slope in slopes:
        # The threshold a_i(t) = slope*(1-t) corresponds to a constant profile.
        terms = transform(cols, a, p, d, M)
        for j in range(M+1):
            for k in range(d-2*p*j+1):
                if k < p*slope*(M-j):
                    conditions.append([c.get((j, k), 0) for c in terms])
        charts.append((a, slope, terms))
    pivots = set(rank_profile(zip(*conditions), p))
    free = [j for j in range(len(cols)) if j not in pivots]
    assert free and len(conditions) < len(cols)
    # Take the last free coefficient so the solution uses the fibre.
    coeff = solve([r+[0] for r in conditions]+[
        [int(j == free[-1]) for j in range(len(cols))]+[1]], p)
    f = {mon: v for mon, v in zip(cols, coeff) if v}
    for a, slope, terms in charts:
        g = defaultdict(int)
        for c, col in zip(coeff, terms):
            for mon, val in col.items():
                g[mon] += c*val
        g = {mon: v % p for mon, v in g.items() if v % p}
        assert g
        for j, k in g:
            assert k >= p*slope*(M-j)
            assert k+p*j >= p*M*slope
            # All terms of (G^e Z)_1 have G_0-order at least (e-1)p.
            # Test the bound even if the translated carry uses an increment.
            for e in (1, 2, 3, 4, p, p+1):
                lam = min(slope, Q(e-1, e))
                assert e*k+(e-1)*p*j >= e*p*M*lam
                for h in range(1, p+1):
                    assert e*(p-h) >= (e-1)*p-e*h
        for u in range(p*p):
            v = 1+u % (p-1)+p*(u//p)  # always a Witt unit
            U, V = ((v, u) if a is None else (u+a*v, v))
            if V % p:
                def section(poly, X, Y):
                    t = X*pow(Y, -1, p*p) % (p*p)
                    return pow(Y, d, p)*evaluate(poly, t, digit(t, p), p) % p
                assert section(f, u, v) == section(g, U, V)
    failed, lifted = arcs(f, d, p)
    print(f"p={p}, M={M}, {len(slopes)} directions, rank {len(pivots)}/{len(cols)}, "
          f"{failed} exceptional ratios and {lifted} nonconstant arc extractions.")
    return lifted


if __name__ == "__main__":
    small = [(None, Q(4, 5)), (0, Q(2, 3)), (1, Q(3, 5))]
    four = [(None, Q(1, 2)), (0, Q(2, 3)), (1, Q(1, 2)), (-3, Q(2, 5))]
    assert check(11, 2, small) + check(13, 3, four) + check(17, 4, four) > 0
