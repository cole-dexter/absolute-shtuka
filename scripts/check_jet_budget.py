"""Check finite jet and weighted interpolation ranks for coprime blocks.

The Hasse calculation works directly over prime fields containing the roots.
A second calculation uses characters and also works when the roots occur only
over an extension. Full rank at a few parameter choices is a finite test.
"""

from itertools import combinations
from math import comb, gcd, prod


def vectors(length, budget):
    """Nonnegative vectors of given length, in order of increasing total."""
    def degree(n, total):
        if n == 1:
            yield (total,)
            return
        for i in range(total+1):
            for tail in degree(n-1, total-i):
                yield (i,) + tail

    for total in range(budget+1):
        yield from degree(length, total)


def parameters(blocks, C, K):
    assert C >= 2 and K >= 1 and all(b > 1 for b in blocks)
    assert all(gcd(a, b) == 1 for a, b in combinations(blocks, 2))
    r = len(blocks)
    m = prod(blocks)
    v = tuple(a*(m//b) for b in blocks for a in range(1, b))
    # Test the original all-coordinate Hermite budget, also valid for K
    # below the last block size. check_terminal tests the improved budget.
    h = (C-1)**r
    Y = (C*(K+r) + C-2)//(C-1)
    return m, v, h*K, Y


def rank(rows, width, p):
    """Incremental row reduction, stopping once the span is full."""
    pivots = {}
    for row in rows:
        assert len(row) == width
        for i, x in enumerate(row):
            if x == 0:
                continue
            if i not in pivots:
                inv = pow(x, -1, p)
                pivots[i] = [a*inv % p for a in row[i:]]
                if len(pivots) == width:
                    return width
                break
            row[i:] = [(a-x*b) % p for a, b in zip(row[i:], pivots[i])]
    return len(pivots)


def dot(a, b):
    assert len(a) == len(b)
    return sum(i*j for i, j in zip(a, b))


def hasse_rank(m, v, height, Y, K, p):
    roots = [z for z in range(1, p) if pow(z, m, p) == 1]
    assert len(roots) == m
    points = [(z,) + tuple(pow(z, -a, p) for a in v) for z in roots]
    return point_rank(points, height, Y, K, p)


def point_rank(points, height, Y, K, p):
    """One column per point and multi-index, one row per monomial."""
    length = len(points[0])
    assert all(len(point) == length for point in points)
    jets = list(vectors(length, K-1))

    def rows():
        for y in vectors(length-1, Y):
            for j in range(height):
                powers = (j,) + y
                # Coefficients of X^alpha in (point+X)^powers. No
                # division by factorials, including in small characteristic.
                coeffs = [prod(comb(n, a) for n, a in zip(powers, alpha)) % p
                          for alpha in jets]
                yield [c*prod(pow(t, n-a, p) for n, a, t
                              in zip(powers, alpha, point)) % p if c else 0
                       for point in points for alpha, c in zip(jets, coeffs)]

    return rank(rows(), len(points)*len(jets), p)


def character_rank(m, v, height, Y, K, p):
    """Split by the m characters after extension of the ground field."""
    assert gcd(m, p) == 1
    jets = list(vectors(1+len(v), K-1))

    def rows(residue):
        # Scale each Hasse column by point^alpha. Every entry in the
        # resulting row then carries z^(j-v.y). Fourier transformation
        # in z leaves a single nonzero character block for each row.
        for y in vectors(len(v), Y):
            for j in range((residue+dot(v, y)) % m, height, m):
                yield [prod(comb(n, a) for n, a in zip((j,)+y, alpha)) % p
                       for alpha in jets]

    return sum(rank(rows(c), len(jets), p) for c in range(m))


def check_jets(blocks, C, K, p):
    args = parameters(blocks, C, K)
    m, v, height, Y = args
    dimension = m*comb(K+len(v), K-1)
    assert hasse_rank(*args, K, p) == dimension
    assert character_rank(*args, K, p) == dimension
    print(f"blocks {blocks}, C={C}, K={K}, p={p}, j<{height}, |y|≤{Y}:"
          f" both jet ranks {dimension}.")


def check_weighted():
    blocks, q, C = (3,), 2, 2
    D = prod(blocks)*q
    K = D+q
    args = parameters(blocks, C, K)
    m, residues, height, Y = args
    # Even over F_2 the character blocks are evaluated in F_2. Only
    # the proof that the transformation is invertible uses F_4.
    dimension = m*comb(K+len(residues), K-1)
    assert character_rank(*args, K, q) == dimension == 360
    basis = [(i,) + a for i in range(m)
             for a in vectors(len(residues), D-q*i-1)]
    assert len(basis) == 34

    for v in ((1, 2), (-2, 2), (1, -1), (-2, -1)):
        assert len(v) == len(residues)
        assert all((a-b) % m == 0 for a, b in zip(v, residues))
        region = []
        for y in vectors(len(v), Y):
            w = dot(v, y)
            for j in range(w % D, height, D):
                x = (j-w)//D
                assert 0 <= D*x+w < height
                region.append((x,) + y)

        # A full-rank monomial evaluation minor modulo 1009 certifies
        # injectivity for the rational polynomials with these weights.
        rows = ([prod(t**e for t, e in zip(point, a)) % 1009 for a in basis]
                for point in region)
        assert rank(rows, len(basis), 1009) == len(basis)
        # A second minor works modulo q in a translated binomial basis.
        # These are integer evaluations, computed before reduction.
        offset = -min(point[0] for point in region)
        shifted = ((x+offset,) + tuple(y) for x, *y in region)
        rows = ([prod(comb(t, e) for t, e in zip(point, a)) % q for a in basis]
                for point in shifted)
        assert rank(rows, len(basis), q) == len(basis)
    print("m=3, q=2: jet rank 360 in characteristic 2,"
          " weighted rank 34 for all four signed choices of v.")


def check_terminal():
    """Four vertex bins, each with two distinct samples of the extra Z."""
    h, b, K, p = 2, 4, 4, 11
    values = (1, 2, 5, 8, 10, 4, 7, 3)
    # Omit the last E-coordinate using sum(E)=1. Vary the slope of
    # the interpolating line g_i(U) from one bin to the next.
    points = []
    for i in range(b):
        vertex = tuple(int(i == j) for j in range(b))
        u = 1+h*i
        slope = (values[u]-values[u-1]) % p
        intercept = (values[u-1]-slope*u) % p
        for t in (u, u+1):
            z = values[t-1]
            assert (z-slope*t-intercept) % p == 0
            points.append((t,) + vertex[:-1] + (z,))

    # For every homogeneous term E^d (Z')^gamma of degree K-1,
    # its coefficient polynomial in U interpolates lengths 1+d_i in bin i.
    # Check each univariate Hasse system, including lengths > 1.
    total = 0
    height = 0
    for d in vectors(b, K-1):
        gamma = K-1-sum(d)
        conditions = [(u, a) for i in range(b) for u in range(1+h*i, 1+h*(i+1))
                      for a in range(1+d[i])]
        length = len(conditions)
        rows = ([comb(j, a)*pow(u, j-a, p) % p for u, a in conditions]
                for j in range(length))
        assert rank(rows, length, p) == length
        total += length
        # Expanding Z' = Z - sum_i E_i*g_i(U) adds at most (h-1)*gamma.
        height = max(height, length+(h-1)*gamma)
    assert height == h*(b+K-1) < 2*h*K
    assert total == len(points)*comb(K+b, K-1) == 448
    # Independently evaluate ordinary monomials in the original affine
    # coordinates, without first straightening Z or changing charts.
    assert point_rank(points, height, K-1, K, p) == total
    print(f"Four terminal bins: rank {total}, U degree <{height}, T degree ≤{K-1}.")


def main():
    for C, K, p in ((2, 2, 7), (2, 3, 7), (3, 3, 13)):
        check_jets((2, 3), C, K, p)
    check_jets((2, 5), 3, 2, 11)
    check_weighted()
    check_terminal()
    # Keep enough monomials to meet the dimension count, but cut
    # the y budget too far. There are 105 rows and 90 columns.
    m, v, height, _ = parameters((2, 3), 2, 3)
    args = (m, v, height, 4, 3, 7)
    short = hasse_rank(*args)
    assert short == character_rank(*args) == 87
    print(f"Negative control |y|≤4: rank {short} of 90.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the rank assertions are enabled.")
    main()
