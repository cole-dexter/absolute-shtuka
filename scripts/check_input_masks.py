"""Verify the input-symbol determinant estimates and a sharp loss of split directions."""
from fractions import Fraction
from itertools import combinations, product
from math import comb, prod, sqrt
from random import Random

from check_shared_columns import rank_mod

P = 1009


def incidence():
    rng = Random(743)
    # Each row of J is an equation on the whole input space. U is its kernel.
    # Compute all image ranks as rank([J; evaluated rows]) minus rank(J).
    for N, b in ((6, 2), (7, 3), (8, 4)):
        for m in range(1, N+1):
            A = [list(range(a, N, m)) for a in range(m)]
            for _ in range(4):
                R = [[rng.randrange(P) for _ in range(N)] for _ in range(N)]
                assert rank_mod(R, P) == N
                J = [[rng.randrange(P) for _ in range(N*b)] for _ in range(rng.randrange(N*b))]
                err, split = rank_mod(J, P), 0
                deficits = []
                for I in A:
                    cut = [[row[x*b+i] for x in I for i in range(b)] for row in J]
                    lost = rank_mod(cut, P)
                    split += lost
                    chosen = []
                    for row in R:
                        on_I = [row[x] for x in I]
                        if rank_mod(chosen+[on_I], P) == len(chosen):
                            continue
                        chosen.append(on_I)
                        block = [[a*int(k == i) for a in on_I for i in range(b)]
                                 for k in range(b)]
                        deficits.append(b-rank_mod(cut+block, P)+lost)
                    assert len(chosen) == len(I)
                assert err <= split <= min(m*err, N*b)
                assert sum(deficits) <= split and len(deficits) == N
                for k in (Fraction(1, 10), Fraction(1, 4), Fraction(1, 3)):
                    assert sum(t > k*b for t in deficits)*k*b <= split


def calc():
    for d, r in ((1, 3), (2, 7), (9, 40)):
        for i in range(1, 100):
            E = d/(d+r)*i/100
            x = sqrt(d*E/(r*(1-E)))
            k = x/(1+x)
            assert E < k < d/(r+d)
            best = (sqrt(d*(1-E))-sqrt(r*E))**2
            f = lambda t: (1-E/t)*(d-r*t/(1-t))
            assert abs(f(k)-best) < 1e-12
            for j in range(1, 10):
                assert f(E+(d/(d+r)-E)*j/10) <= best+1e-12


def lagrange(i, m, y):
    return prod((y-j)*pow(i-j, -1, P) % P for j in range(m) if j != i) % P


def product_row(rows):
    out = [1]
    for row in rows:
        out = [x*y % P for x in out for y in row]
    return out


def separation():
    # m input centres repeated k times. km disjoint output centres.
    # Sections have first coordinate 1 and second coordinate x.
    # The discrepancy reduces on each repeat to a rank-one matrix.
    for m, k in ((3, 2), (4, 3), (7, 5), (35, 2)):
        D = m*k
        source = [x % m for x in range(D)]
        target = [m+y for y in range(D)]
        R = [[lagrange(a, m, b)*int(x//m == y//m) for x, a in enumerate(source)]
             for y, b in enumerate(target)]
        F = [[w*(a-b) % P for w, a in zip(row, source)] for row, b in zip(R, target)]
        assert rank_mod(R, P) == D and rank_mod(F, P) == k
        for a in range(m):
            assert rank_mod([row[a::m] for row in F], P) == k
        assert Fraction(rank_mod(F, P), D) == Fraction(1, m)
    # Verify tensor powers. Pick a small repetition-free example so that
    # a single nonzero coordinate is exactly one pinned input tuple.
    m, n, l = 4, 4, 2
    F = [[lagrange(a, m, b)*(a-b) % P for a in range(m)] for b in range(m, 2*m)]
    assert rank_mod(F, P) == 1
    Id = [[int(i == j) for j in range(m)] for i in range(m)]
    conditions = []
    for I in combinations(range(n), l):
        for rows in product(*([F[0]] if j in I else Id for j in range(n))):
            conditions.append(product_row(rows))
    assert rank_mod(conditions, P) == sum(comb(n, i)*(m-1)**(n-i) for i in range(l, n+1))
    assert all(any(column) for column in zip(*conditions))
    # Exact split defect E=1. The unseparated defect is O(1/m**l) for fixed n.
    assert Fraction(rank_mod(conditions, P), m**n) < Fraction(1, 3)


if __name__ == "__main__":
    incidence()
    calc()
    separation()
    print("Checked input incidences, optimized margin, and an interpolation with no split directions.")
