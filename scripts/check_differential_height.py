"""Compare tensor subspace lattice costs by minors and by enumeration."""
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import prod
from random import Random


def det(A):
    n = len(A)
    return sum((-1)**sum(s[j] > s[i] for j in range(n) for i in range(j+1, n))
               * prod(A[k][s[k]] for k in range(n)) for s in permutations(range(n)))


def val(n, p):
    assert n
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


def tensor(A, B):
    return [[u*v for u in a for v in b] for a in A for b in B]


def mul(A, W):
    return [[sum(u*v for u, v in zip(row, col)) for col in zip(*W)] for row in A]


def minors(A):
    for rows in combinations(A, len(A[0])):
        yield det(rows)


def lattice_cost(A, W, p):
    # W is saturated in the ambient coordinate lattice at p.
    assert any(t % p for t in minors(W))
    M = mul(A, W)
    exp = min(val(t.numerator, p)-val(t.denominator, p) for t in minors(M) if t)
    # Reduction of the entire image in (Q/Z)^N computes the index independently.
    d = max(x.denominator for row in M for x in row)
    B = [[int(t*d) for t in row] for row in M]
    residues = {tuple(sum(u*v for u, v in zip(row, z)) % d for row in B)
                for z in product(range(d), repeat=len(W[0]))}
    assert len(residues) == p**(-exp)
    return -exp


def trial(p, e, t, rng):
    # C = Z_p², K = ker((1,t) mod p^e). Matrix of C in the K basis.
    q = p**e
    K = [[Q(1, q), Q(t, q)], [Q(0), Q(1)]]
    A = tensor(K, K)
    assert abs(det(A)) == Q(1, q**4)
    assert det(K) == Q(1, q)
    # Second symmetric power, and the third ordered tensor power.
    u, v = Q(1, q), Q(t, q)
    sym = [[u**2, u*v, v**2], [0, u, 2*v], [0, 0, 1]]
    assert det(sym) == Q(1, q**3)
    cube = tensor(A, K)
    assert prod(cube[i][i] for i in range(8)) == Q(1, q**12)
    clean, normal = [[-t], [1]], [[1], [0]]
    for X, Y, k in ((clean, clean, 0), (normal, clean, 1), (clean, normal, 1), (normal, normal, 2)):
        assert lattice_cost(A, tensor(X, Y), p) == k*e
    # Two pure products each of cost 2e have a wedge of cost only 3e here.
    W = [[1, 1-t], [0, 1], [0, 0], [0, 0]]
    for v in zip(*W):
        assert lattice_cost(A, [[x] for x in v], p) == 2*e
    assert lattice_cost(A, W, p) == 3*e
    histogram = [0]*(4*e+1)
    for _ in range(36):
        W = [[rng.randint(-4, 4) for _ in range(2)] for _ in range(4)]
        if not any(t % p for t in minors(W)):
            continue
        cost = lattice_cost(A, W, p)
        histogram[cost] += 1
        assert cost <= 3*e
    return sum(histogram)


if __name__ == "__main__":
    rng = Random(191)
    total = sum(trial(p, e, t, rng) for p, e in ((2, 1), (2, 2), (3, 1), (5, 1), (3, 2))
                for t in (0, 1, 2))
    print(f"Tensor lattice defects on {total} saturated planes, checked by images and minors.")
