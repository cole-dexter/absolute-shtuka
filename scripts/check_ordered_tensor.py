"""Decode one three-site tensor from its mixed slices, then read the elliptic ratios."""
from fractions import Fraction as Q
from random import Random

from check_benchmarks import P
from check_intrinsic_tensor import quotient
from check_orbit_box import orbit
from check_marked_maps import solve


def transpose(A):
    return list(map(list, zip(*A)))


def mm(A, B):
    BT = transpose(B)
    return [[sum(a*b for a, b in zip(row, col)) for col in BT] for row in A]


def identity(n):
    return [[Q(i == j) for j in range(n)] for i in range(n)]


def inverse(A):
    columns = [solve(A, row) for row in identity(len(A))]
    if None in columns:
        return None
    B = transpose(columns)
    return B if mm(A, B) == identity(len(A)) else None


def random_basis(n, rng):
    A = identity(n)
    for _ in range(4*n):
        i, j = rng.sample(range(n), 2)
        k = rng.choice((-2, -1, 1, 2))
        A[i] = [x+k*y for x, y in zip(A[i], A[j])]
    return A


def combination(matrices, coeffs):
    return [[sum(a*b for a, b in zip(entries, coeffs)) for entries in zip(*rows)]
            for rows in zip(*matrices)]


def tensor(points, rng):
    m = len(points)
    r = len(points[0])+1
    scales = [rng.choice((1, 2, -3)) for _ in points]
    points = [[c*x for x in v] for v, c in zip(points, scales)]
    # One rescaling per vector, then independent GL changes at all three sites.
    A, B, C = (random_basis(n, rng) for n in (r, m, m))
    matrices = [[[v if i == j else Q(0) for j in range(m)]
                 for i, v in enumerate(coord)] for coord in transpose(points)]
    matrices.append([[Q(i+1 == j) for j in range(m)] for i in range(m)])
    return [mm(mm(B, combination(matrices, a)), C) for a in A]


def decode(matrices, rng):
    r, m = len(matrices), len(matrices[0])
    for _ in range(50):
        D = combination(matrices, [rng.randrange(1, 100) for _ in matrices])
        inv = inverse(D)
        if inv:
            break
    assert inv
    A = [mm(M, inv) for M in matrices]
    # For rational matrices the trace pairing is a Gram matrix in the
    # simultaneous triangular basis. Its sole kernel is the shift direction.
    gram = [[sum(x*y for X, Y in zip(M, transpose(L)) for x, y in zip(X, Y))
             for M in A] for L in A]
    for e in identity(r):
        vec = solve(gram+[e], [Q(0)]*r+[Q(1)])
        if vec is not None:
            break
    N = combination(A, vec)
    power, powers = identity(m), []
    for _ in range(m):
        powers.append(power)
        power = mm(N, power)
    assert not any(any(row) for row in power)
    j = next(j for j, v in enumerate(transpose(powers[-1])) if any(v))
    flag = transpose([transpose(H)[j] for H in reversed(powers)])
    F = inverse(flag)
    recovered = []
    for M in A:
        upper = mm(mm(F, M), flag)
        assert all(not upper[i][j] for i in range(m) for j in range(i))
        recovered.append([upper[i][i] for i in range(m)])
    return transpose(recovered)


def elliptic_ratios(points):
    origin, first, second, third, fourth = points
    basis = transpose([origin, first, second])
    a, b, c = solve(basis, third)
    u, v, w = solve(basis, fourth)
    # Coordinates relative to the projective frame. No choice of infinity.
    C = v*c/(w*b)
    D = u*c/(w*a)
    m4 = D/(D-C+1)
    s = m4-(m4-1)/C
    return m4/s, s


def check_curve(a, b, mark, rng):
    points = orbit(a, b, mark, 4)
    xyz = [(Q(0), Q(1), Q(0))]+[(x, y, Q(1)) for x, y in points[1:]]
    x1, x2, x3, x4 = (t[0] for t in points[1:])
    expected = (x3-x1)/(x2-x1), (x4-x1)/(x3-x1)
    assert elliptic_ratios(xyz) == expected
    mixed = tensor(xyz, rng)
    assert elliptic_ratios(decode(mixed, rng)) == expected


if __name__ == "__main__":
    generator = Random(92405)
    for data in [(0, 576, P), (0, -15552, quotient(P)), (-1, 1, (0, 1)), (0, -2, (3, 5))]:
        check_curve(*data, generator)
    repeat = [[Q(1), Q(y)] for y in [3, 0, 1, 3, 0]]
    recovered = decode(tensor(repeat, generator), generator)
    assert recovered[0] == recovered[3] and recovered[1] == recovered[4]
    assert len(set(map(tuple, recovered))) == 3
    print("One mixed tensor recovers each of four marked curves, plus an ordered list with repeats.")
