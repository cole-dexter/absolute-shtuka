"""Recover affine addition from incidence alone, with labels scrambled."""
from itertools import product
from random import Random

from check_quotient_lattice import all_subgroups, plus


def scramble(points, rng):
    values = list(points)
    shuffled = list(range(len(values)))
    rng.shuffle(shuffled)
    return dict(zip(values, shuffled))


def recover(m, first, second, block, anchors):
    # No coordinates or numerical operations on the labels in this function.
    u0, u1, u2 = anchors
    candidates = set(second)
    tables = {}
    for a, b, c in product(first, repeat=3):
        plane = block((a, u0), (b, u1), (c, u2))
        assert len(plane) == m*m
        graph = {u: x for x, u in plane}
        assert len(graph) == m*m
        candidates &= {u for u, x in graph.items()
                       if (a != c or x == b) and (a != b or x == c)}
        tables[a, b, c] = graph
    assert len(candidates) == 1
    chosen = next(iter(candidates))
    return {triple: G[chosen] for triple, G in tables.items()}


def exercise(m, rank, rng, exhaustive):
    X = scramble(product(range(m), repeat=rank), rng)
    Y = scramble(product(range(m), repeat=2), rng)
    labels = {x+y: (a, b) for x, a in X.items() for y, b in Y.items()}
    inv = {v: k for k, v in labels.items()}
    if exhaustive:
        subgroups = all_subgroups(m, rank+2)

        def block(*points):
            # Every affine block containing the first point is a translate
            # of one subgroup. Take the intersection of all matching blocks.
            base = inv[points[0]]
            candidates = [plus(G, [base], m) for G in subgroups]
            return {labels[x] for x in frozenset.intersection(*(
                A for A in candidates if all(inv[z] in A for z in points)))}
    else:
        def block(a, b, c):
            return {labels[tuple((x+s*(y-x)+t*(z-x)) % m
                                 for x, y, z in zip(inv[a], inv[b], inv[c]))]
                    for s, t in product(range(m), repeat=2)}
    for U in [((0, 0), (1, 0), (0, 1)), ((1, 1), (0, 1), (1, 0))]:
        observed = recover(m, tuple(X.values()), tuple(Y.values()), block,
                           tuple(Y[u] for u in U))
        assert all(observed[X[a], X[b], X[c]] == X[tuple(
            (y+z-x) % m for x, y, z in zip(a, b, c))] for a, b, c in product(X, repeat=3))
        shifts = {tuple(observed[b, a, c] for a in X.values())
                  for b, c in product(X.values(), repeat=2)}
        assert len(shifts) == len(X)
        # Simulate affine Galois actions and a change of origin.
        for _ in range(5):
            origin = rng.choice(list(X))
            action = {X[a]: X[tuple((u-v) % m for u, v in zip(origin, a))] for a in X}
            assert all(action[x] == observed[action[a], action[b], action[c]]
                       for (a, b, c), x in observed.items())


def check_failure():
    # All singletons and the whole cyclic group of order five are preserved.
    # Swapping 0 and 1 still fails the affine operation.
    f = [1, 0, 2, 3, 4]
    assert sorted(f) == list(range(5))
    assert f[2+2-1] != (f[2]+f[2]-f[1]) % 5


if __name__ == "__main__":
    generator = Random(918243)
    for m, rank in [(2, 1), (2, 2), (3, 1), (4, 1), (5, 1), (6, 1),
                    (3, 2), (4, 2), (8, 1)]:
        exercise(m, rank, generator, m**(rank+2) <= 27)
    check_failure()
    print("Recovered ternary addition on scrambled division fibres at 2, 3, 4, 5, 6 and 8.")
