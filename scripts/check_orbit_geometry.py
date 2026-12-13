"""Finite tests of the consecutive-orbit zero estimate and graph method."""
from itertools import combinations_with_replacement, product
from math import prod
from check_benchmarks import P
from check_intrinsic_tensor import quotient
from check_orbit_box import orbit
from check_shared_columns import rank_mod


def profiles(points, max_degree, p):
    # Linear functionals on the Veronese image, evaluated at the samples.
    # Products of degree-d monomials in each factor span the Segre test.
    for d in range(1, max_degree+1):
        tables = []
        for columns in zip(*points):
            tables.append([[prod(v[j] for j in idx) % p for v in columns]
                           for idx in combinations_with_replacement(range(len(columns[0])), d)])
        yield rank_mod(([prod(xs) % p for xs in zip(*rows)] for rows in product(*tables)), p)


def elliptic():
    p = 1000003
    affine = orbit(0, -15552, quotient(P), 37)
    def reduce(x):
        return x.numerator*pow(x.denominator, -1, p) % p
    pts = [(0, 1, 0)]+[(reduce(x), reduce(y), 1) for x, y in affine[1:]]
    assert len(set(pts)) == len(pts)
    pairs = list(zip(pts, pts[1:]))
    # Translation graph has degree 6 and genus one. These ranks are
    # witnesses over F_p, hence lower bounds on the rational ranks.
    assert list(profiles(pairs, 6, p)) == [6*d for d in range(1, 7)]
    assert list(profiles(pairs[:6], 1, p)) == [6]
    assert list(profiles(pairs[:5], 1, p)) == [5]


def line_examples():
    p = 1009
    for additive in (False, True):
        pts = [(j if additive else pow(2, j, p), 1) for j in range(22)]
        pairs = list(zip(pts[:5], pts[1:6]))
        assert list(profiles(pairs, 2, p)) == [3, 5]
        grid = [(pts[i], pts[j], pts[i+j]) for i, j in product(range(9), repeat=2)]
        assert list(profiles(grid, 3, p)) == [(d+1)**3-d**3 for d in range(1, 4)]
        # The (1,1,1) equation of the action and the bad boundary slices.
        for (x, u), (y, v), (z, w) in grid:
            out = x*v+y*u if additive else x*y
            assert (out*w-z*u*v) % p == 0
        infinity, zero = (1, 0), (0, 1)
        # At an indeterminate boundary pair the closure contains every output.
        (x, u), (y, v) = (infinity, infinity) if additive else (zero, infinity)
        assert (x*v+y*u if additive else x*y) == u*v == 0


def mixed_surface():
    # P^1 x P^1 with its Segre embedding. Translation by (1,2) on G_a x G_m.
    # Polynomial evaluations have the basis j^a * 2^(bj) by coordinates.
    p = 1000003
    degree, g, B = 2, 2, 8
    L = 1+B*sum(B**c for c in range(1, g+1))
    assert L == 577
    for d in (1, 2, 4, 8):
        width = (2*d+1)**2
        assert L >= width
        # Exponential polynomial basis is independent already on this prefix.
        table = [[pow(i, a, p)*pow(2, i*b, p) % p for i in range(width)]
                 for a, b in product(range(2*d+1), repeat=2)]
        assert rank_mod(table, p) == width
    assert degree*2**g == B


if __name__ == "__main__":
    elliptic()
    line_examples()
    mixed_surface()
    print("Translation graph ranks through degree 6, two boundary failures and mixed orbit checked.")
