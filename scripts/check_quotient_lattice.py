"""Check subgroup intervals and graph composition using finite modules."""
from itertools import product


def plus(A, B, m):
    return frozenset(tuple((x+y) % m for x, y in zip(a, b)) for a in A for b in B)


def axis(i, m):
    return frozenset(tuple(k if j == i else 0 for j in range(3)) for k in range(m))


def graph(i, j, f, m):
    return frozenset(tuple(k if r == i else f*k % m if r == j else 0
                           for r in range(3)) for k in range(m))


def check_graphs():
    for m in (2, 3, 4, 5, 6):
        X, Y, Z = (axis(i, m) for i in range(3))
        zero = X & Y
        def compose(A, B):
            joint = plus(A, Z, m) & plus(X, B, m)
            return plus(joint, Y, m) & plus(X, Z, m)

        for f, g in product(range(m), repeat=2):
            A, B = graph(0, 1, f, m), graph(1, 2, g, m)
            assert A & Y == zero and plus(A, Y, m) == plus(X, Y, m)
            assert compose(A, B) == graph(0, 2, f*g, m)
            for i in range(1, m):
                D = graph(1, 2, i, m)
                if D & Y != zero:
                    continue
                G = compose(graph(0, 1, g, m), D)
                simultaneous = plus(A, Z, m) & plus(G, Y, m)
                difference = plus(simultaneous, D, m) & plus(X, Y, m)
                assert difference == graph(0, 1, f-g, m)


def all_subgroups(m, rank):
    zero = frozenset([(0,)*rank])
    cyclic = {frozenset(tuple(a*k % m for a in v) for k in range(m))
              for v in product(range(m), repeat=rank)}
    found, todo = {zero}, [zero]
    while todo:
        H = todo.pop()
        for C in cyclic:
            if C <= H:
                continue
            D = plus(H, C, m)
            if D not in found:
                found.add(D)
                todo.append(D)
    return found


def check_intervals():
    for m, r in [(4, 2), (6, 2), (2, 3), (3, 3)]:
        groups = all_subgroups(m, r)
        primes = [p for p in (2, 3) if not m % p]
        for p in primes:
            assert sum(len(G) == p for G in groups) == (p**r-1)//(p-1)
        zero = min(groups, key=len)
        for H in groups:
            if H == zero:
                continue
            covers = [C for C in groups if C < H and not any(C < D < H for D in groups)]
            assert all(len(H)//len(C) in primes for C in covers)
        for d in range(1, m+1):
            if m % d:
                continue
            J = zero
            for H in groups:
                if d % len(H) == 0:
                    J = plus(J, H, m)
            assert len(J) == d**r and all(not (a*d) % m for v in J for a in v)


if __name__ == "__main__":
    check_intervals()
    check_graphs()
    print("Subgroup counts, prime steps, torsion joins, composition and graph differences checked.")
