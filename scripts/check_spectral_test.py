"""Exact finite checks for SPECTRAL-TEST.md. No approximation of zeta zeros."""
from collections import Counter, deque
from fractions import Fraction as Q
from itertools import product


# F_25 = F_5[w]/(w^2+w+1).
points = list(product(range(5), repeat=2))
edges = [(x, y) for x in points for y in points if x != y]


def mul(x, y):
    a, b = x
    c, d = y
    return ((a*c-b*d) % 5, (a*d+b*c-b*d) % 5)


def cycles(permutation):
    remaining = set(permutation)
    result = Counter()
    while remaining:
        start = x = next(iter(remaining))
        length = 0
        while x in remaining:
            remaining.remove(x)
            length += 1
            x = permutation[x]
        assert start == x
        result[length] += 1
    return result


def cycle_basis():
    """Fundamental cycles of the connected graph, oriented left to right."""
    adjacency = {(i, x): [] for i in range(2) for x in points}
    for edge in edges:
        x, y = edge
        adjacency[0, x].append(((1, y), edge, 1))
        adjacency[1, y].append(((0, x), edge, -1))
    root = (0, points[0])
    paths = {root: Counter()}
    pending = deque([root])
    tree = set()
    while pending:
        v = pending.popleft()
        for u, edge, sign in adjacency[v]:
            if u not in paths:
                paths[u] = paths[v].copy()
                paths[u][edge] += sign
                tree.add(edge)
                pending.append(u)
    assert len(paths) == 50 and len(tree) == 49
    for edge in edges:
        if edge in tree:
            continue
        x, y = edge
        vector = paths[0, x].copy()
        vector[edge] += 1
        vector.subtract(paths[1, y])
        boundary = Counter()
        for (a, b), c in vector.items():
            boundary[0, a] -= c
            boundary[1, b] += c
        assert not any(boundary.values())
        yield edge, vector


def graph_check():
    count = 1 + sum((y*y-x**3-576) % 7 == 0 for x, y in product(range(7), repeat=2))
    assert 8-count == -1
    pi = (3, 2)  # -2-3w modulo 5, trace -1 and norm 7 before reduction
    sigma = {x: mul(pi, x) for x in points}
    pair = {(x, y): (sigma[x], sigma[y]) for x, y in edges}
    assert cycles(sigma) == {1: 1, 24: 1}
    assert cycles(pair) == {24: 25}
    basis = list(cycle_basis())
    assert len(basis) == 551
    power = {edge: edge for edge in edges}
    for m in range(1, 49):
        power = {x: pair[y] for x, y in power.items()}
        # Each chord occurs only in its own basis vector, with coefficient one.
        trace = sum(c for chord, vec in basis for edge, c in vec.items()
                    if power[edge] == chord)
        assert trace == (551 if m % 24 == 0 else -1)
    # At 5 the affine inertia on the formal disk is sharply two-transitive.
    orbit = {(b, ((a[0]+b[0]) % 5, (a[1]+b[1]) % 5))
             for b in points for a in points if a != (0, 0)}
    assert orbit == set(edges)


def form(moments, coeffs):
    return sum(a*b*(moments[i+j+1]-moments[i+j+2])
               for i, a in enumerate(coeffs) for j, b in enumerate(coeffs))


def positivity_check():
    # Test the algebra on finite synthetic spectra, including a central zero.
    good = [Q(1), Q(1, 2), Q(1, 3)]
    moments = [sum(x**m for x in good) for m in range(9)]
    for coeffs in product(range(-2, 3), repeat=4):
        direct = sum(x*(1-x)*sum(a*x**i for i, a in enumerate(coeffs))**2 for x in good)
        assert form(moments, coeffs) == direct >= 0
    # 6X^2-5X+1 kills 1/2 and 1/3. The remaining weight at 6/5 is negative.
    real_bad = [a+Q(6, 5)**m for m, a in enumerate(moments)]
    assert form(real_bad, [1, -5, 6]) < 0
    # Pair 3/4 +/- i/4. Its first two scalar weights pass, the 2 by 2 test fails.
    pair = [Q(2), Q(3, 2)]
    for _ in range(3):
        pair.append(Q(3, 2)*pair[-1]-Q(5, 8)*pair[-2])
    assert form(pair, [1]) > 0 and form(pair, [0, 1]) > 0
    assert form(pair, [-1, 1]) == -Q(1, 32)
    # Cauchy bound for Q truncated at 7. Divide by (4/3)^m first.
    m = 51
    assert 15*(m+Q(9, 8)*(m+1))*Q(27, 32)**m < Q(1, 3)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable arithmetic assertions.")
    graph_check()
    positivity_check()
    print("Checked 551 cycles, 48 Frobenius powers, affine inertia, "
          "synthetic spectra and the truncation failure at moment 51.")
