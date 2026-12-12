"""Exact small lattice and Gram determinant checks for EXTERIOR-COST.md."""
from fractions import Fraction
from math import comb, prod

from check_determinant import full_rank, multi, vectors


def minor_gcd(rows):
    """Column Euclidean operations reduce a full-rank matrix to triangular form."""
    a = [row[:] for row in rows]
    value = 1
    for i, row in enumerate(a):
        for j in range(i + 1, len(row)):
            while row[j]:
                quotient = row[i] // row[j]
                for line in a[i:]:
                    line[i], line[j] = line[j], line[i] - quotient * line[j]
        assert row[i]
        value *= abs(row[i])
    return value


def gram(rows):
    """Bareiss elimination on a positive definite integral Gram matrix."""
    assert all(len(row) == len(rows[0]) for row in rows)
    a = [[sum(x*y for x, y in zip(u, v)) for v in rows]
         for u in rows]
    previous = 1
    for i in range(len(a) - 1):
        pivot = a[i][i]
        assert pivot > 0
        for j in range(i + 1, len(a)):
            for l in range(i + 1, len(a)):
                entry = pivot*a[j][l] - a[j][i]*a[i][l]
                a[j][l], rem = divmod(entry, previous)
                assert not rem
        previous = pivot
    return a[-1][-1]


def simplex(k, t, K):
    points = list(vectors(k, K))
    basis = list(vectors(k, t))
    rows = [[multi(y, nu) for y in points] for nu in basis]
    assert minor_gcd(rows) == 1
    actual = gram(rows)
    predicted = prod(Fraction(n+k+i, n-i)**comb(i+k-1, k-1)
                     for n in range(t+1, K+1) for i in range(t+1))
    assert predicted == actual
    return actual


def check_extraction(starts, pos, s, row, nu):
    values = {}
    for j, y in starts:
        values[y] = sum((-1)**(s-i)*comb(s, i)*row[pos[j+i, y]]
                        for i in range(s+1))
        assert values[y] == multi(y, nu)
    # The full set of finite differences recovers the unit coefficient vector.
    for beta in values:
        coefficient = sum((-1)**(sum(beta)-sum(y))*multi(beta, y)*a
                          for y, a in values.items() if a and sum(y) <= sum(beta))
        assert coefficient == int(beta == nu)


def check(s, q, v):
    k = len(v)
    m = k*s
    D, K, h = m*q, (m+1)*q, s*q
    assert all(2*abs(a) <= D and a % m == s*i for i, a in enumerate(v))
    shift = (K+1)//2
    region = []
    for y in vectors(k, K):
        assert len(y) == k
        c = sum(a*b for a, b in zip(v, y))
        region.extend(((z-c)//D+shift, y) for z in range(c % D, s*K, D))
    points = sorted(set(region) | {(j+1, y) for j, y in region})
    pos = {pt: i for i, pt in enumerate(points)}
    edges = [(pos[j, y], pos[j+1, y], j) for j, y in region]
    starts = [(j, y) for j, y in points if (j-1, y) not in pos]
    assert len(starts) == comb(K+k, k)

    rows, kernel = [], []
    for r in range(m):
        for nu in vectors(k, D-q*r-1):
            row = [comb(j+r, r)*multi(y, nu) for j, y in points]
            rows.append(row)
            assert all((j+1)*row[b] - (j+s+1)*row[a] == (r-s)*row[a]
                       for a, b, j in edges)
            if r == s:
                kernel.append(row)
                check_extraction(starts, pos, s, row, nu)
    full_rank([[row[a] for a, _, _ in edges] for row in rows])
    assert len(kernel) == comb(D-h+k-1, k) and minor_gcd(kernel) == 1
    g = minor_gcd(rows)
    assert minor_gcd([[6*x for x in rows[0]], *rows[1:]]) == 6*g
    height_sq, rem = divmod(gram(rows), g*g)
    assert not rem
    kernel_sq = gram(kernel)
    assert height_sq * (6*D)**(2*(len(rows)-len(kernel))) >= kernel_sq
    assert kernel_sq >= simplex(k, D-h-1, K)
    return len(points), len(rows), len(kernel), g, height_sq.bit_length()


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable arithmetic assertions.")
    cases = [(1, 2, (0, 1)), (1, 3, (-2, 1)), (2, 2, (0, 2)),
             (2, 2, (-4, -2)), (1, 2, (3, -2, 2))]
    print("Exterior lattice checks (columns, rank, kernel, gcd, squared height bits)",
          [check(*case) for case in cases])
