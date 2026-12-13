"""Exercise the two combinatorial restrictions on weighted matrix multiplication."""
from collections import Counter
from itertools import permutations, product
from math import comb, gcd, prod
from random import Random

from check_benchmarks import valuation
from check_intrinsic_tensor import quotient, P
from check_orbit_box import divisions, invariant
from fractions import Fraction


def projection(edge):
    i, j, k = edge
    return (i, j), (j, k), (k, i)


def verify_hash():
    # Independent labels. Reproduce the projection and check inducedness,
    # including possible triples with three pairs from different edges.
    gen = Random(27059)
    for m in (2, 3, 4, 5):
        L = 2**m
        M = 6*L+1
        D = {0, 1, 3, 4, 9, 10, 12}
        assert all(x == y == z for x, y, z in product(D, repeat=3)
                   if (x+y-2*z) % M == 0)
        for _attempt in range(64):
            alpha, beta, gamma = [[gen.randrange(M) for _ in range(L)] for _ in range(3)]
            edges, count = [], [Counter() for _ in range(3)]
            for i, j, k in product(range(L), repeat=3):
                a, b = (alpha[i]-beta[j]) % M, (beta[j]-gamma[k]) % M
                c = ((alpha[i]-gamma[k])*pow(2, -1, M)) % M
                if a in D and b in D and c in D:
                    assert a == b == c
                    edge = projection((i, j, k))
                    edges.append(edge)
                    for counts, pair in zip(count, edge):
                        counts[pair] += 1
            good = [edge for edge in edges if all(row[pair] == 1 for row, pair in zip(count, edge))]
            if good:
                break
        selected = list(map(set, zip(*good)))
        assert good and all(len(row) == len(good) for row in selected)
        # Project the original support, without testing the hash condition.
        result = {projection(edge) for edge in product(range(L), repeat=3)
                  if all(p in row for row, p in zip(selected, projection(edge)))}
        assert result == set(good)


def check_code():
    # At length 8 enumerate all 2520 balanced strings and retain a packing.
    m, h = 8, 3
    code = []
    for symbols in product(range(4), repeat=m):
        if any(symbols.count(j) != m//4 for j in range(4)):
            continue
        word = tuple((b >> 1, b & 1, (b >> 1) ^ (b & 1)) for b in symbols)
        if all(sum(a != b for a, b in zip(word, old)) >= h for old in code):
            code.append(word)
    assert len(code) >= 2520/sum(comb(m, j)*3**j for j in range(h))
    lookup = [{} for _ in range(3)]
    for n, word in enumerate(code):
        for row, pair in zip(lookup, projection(tuple(zip(*word)))):
            assert pair not in row
            row[pair] = n
    # Run through every surviving edge, including nondiagonal edges.
    A, B, C = lookup
    diagonal, other = 0, 0
    for (I, J), a in A.items():
        for (J2, K), b in B.items():
            if J2 != J or (K, I) not in C:
                continue
            c = C[K, I]
            counts = Counter(zip(I, J, K))
            v = counts[1, 1, 1]
            assert all(counts[u] == (v if sum(u) % 2 else m//4-v)
                       for u in product(range(2), repeat=3))
            if a == b == c:
                assert not v
                diagonal += 1
            else:
                assert 4*v >= h
                other += 1
    assert diagonal == len(code) and other > 0


def check_weights():
    values = product(range(2), repeat=3)
    support = tuple(values)
    for d in permutations([1, 181, 163**3, 7**6]):
        w = {u: Fraction(d[sum(u)]) for u in support}
        even, odd = [prod(v for u, v in w.items() if sum(u) % 2 == k) for k in range(2)]
        assert gcd(int(even), int(odd)) == 1 and invariant(w) == odd/even
        for p in (181, 163, 7, 2):
            assert min(valuation(int(x), p) for x in (even, odd)) == 0
    raw = divisions(0, -15552, quotient(P), 22)
    for p, depth in ((163, 1), (181, 2)):
        assert [valuation(raw[i].numerator, p) for i in range(18, 22)] == [0, 0, 0, depth]
        assert all(raw[i].denominator % p for i in range(18, 22))


if __name__ == "__main__":
    verify_hash()
    check_code()
    check_weights()
    print("Triangle matching, balanced error code and two raw first contacts checked.")
