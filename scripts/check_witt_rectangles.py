"""Exact tests for digit distributions and first relations in truncated rings."""
from itertools import combinations, combinations_with_replacement, product


def multiply(f, g, cap):
    out = {}
    for u, a in f.items():
        for v, b in g.items():
            w = tuple(i+j for i, j in zip(u, v))
            if all(t <= lim for t, lim in zip(w, cap)):
                out[w] = out.get(w, 0)+a*b
    return {v: a for v, a in out.items() if a}


def power(f, k, cap):
    out = {(0,)*len(cap): 1}
    for _ in range(k):
        out = multiply(out, f, cap)
    return out


def add_pure_slots(p, variables, slots, cap):
    # Sum Witt vectors supported on independent parameters, with the given
    # slot index for each one. Compute with integer ghosts before reducing.
    out = []
    for index in range(slots):
        ghost = {}
        for j, h in enumerate(variables):
            if h <= index and p**(index-h) <= cap[j]:
                word = tuple(p**(index-h) if i == j else 0 for i in range(len(variables)))
                ghost[word] = p**h
        for h, slot in enumerate(out):
            for word, coefficient in power(slot, p**(index-h), cap).items():
                ghost[word] = ghost.get(word, 0)-p**h*coefficient
        assert all(a % p**index == 0 for a in ghost.values())
        out.append({w: a//p**index for w, a in ghost.items() if a})
    return out


def monomials(weights, degree):
    if not weights:
        if degree == 0:
            yield ()
        return
    for j in range(degree//weights[0]+1):
        for tail in monomials(weights[1:], degree-j*weights[0]):
            yield (j,)+tail


def coefficient(slots, monomial, cap, p):
    f = {(0,)*len(cap): 1}
    for slot, e in zip(slots, monomial):
        f = multiply(f, power(slot, e, cap), cap)
    return f.get(cap, 0) % p


def frobenius_tests():
    for p, s, j in [(2, 2, 0), (2, 3, 1), (2, 3, 2), (3, 2, 0),
                    (3, 3, 1), (5, 2, 0)]:
        for h in range(s):
            cap = (p**j,)*p
            slots = add_pure_slots(p, [h]*p, s, cap)
            for m in monomials([p**i for i in range(s)], p**(h+j+1)):
                expected = h+1 < s and m[h+1] == p**j
                assert coefficient(slots, m, cap, p) == expected


def distribution_basis():
    # Compute pairing matrices directly with separate pure-slot inputs.
    for p, s, cutoff in [(2, 3, 7), (3, 2, 7), (5, 2, 9)]:
        for weight in range(1, cutoff+1):
            basis = sorted(monomials([p**k for k in range(s)], weight), key=lambda m: m[::-1])
            for i, powers in enumerate(basis):
                variables, limits = [], []
                expected = 1
                for level, value in enumerate(powers):
                    unit = 1
                    while value:
                        value, digit = divmod(value, p)
                        for idx in range(digit):
                            variables.append(level)
                            limits.append(unit)
                            expected *= idx+1
                        unit *= p
                cap = tuple(limits)
                slots = add_pure_slots(p, variables, s, cap)
                row = [coefficient(slots, m, cap, p) for m in basis]
                assert not any(row[:i]) and row[i] == expected % p != 0


def sparse_rank(vectors, p):
    pivots = {}
    for vec in vectors:
        while vec:
            j = min(vec)
            scalar = vec[j] % p
            if scalar == 0:
                del vec[j]
            elif j not in pivots:
                pivots[j] = {i: v*pow(scalar, -1, p) % p for i, v in vec.items()}
                break
            else:
                for i, v in pivots[j].items():
                    vec[i] = (vec.get(i, 0)-scalar*v) % p
    return len(pivots)


def relations(f, copies, q, d, p):
    rows = list(product((-1, 1), repeat=f))*copies
    n = len(rows)
    assert 1 <= d <= n*q//32

    def words(k):
        for w in combinations_with_replacement(range(n), k):
            if all(w.count(i) < q for i in set(w)):
                yield w

    def E(j, w):
        return {tuple(sorted(w+(i,))): a[j] for i, a in enumerate(rows)
                if w.count(i)+1 < q}

    def pairs():
        for w in words(d-2):
            for i, j in combinations(range(f), 2):
                v = {(i, u): a for u, a in E(j, w).items()}
                v.update({(j, u): -a for u, a in E(i, w).items()})
                yield v
    domain = f*sum(1 for _ in words(d-1))
    rank = sparse_rank((E(j, w) for j in range(f) for w in words(d-1)), p)
    assert rank+sparse_rank(pairs(), p) == domain


def power_rectangle():
    # Hilbert series of the free low-digit basis over the top p^j powers.
    for p in (3, 5):
        for q in range(2, p+1):
            for s in (1, 2, 3):
                cap = [q*p**(s-1-j)-1 for j in range(s)]
                assert sum(p**j*lim for j, lim in enumerate(cap)) < s*q*p**(s-1)
                for j in range(s):
                    h = p**(s-1-j)
                    assert {u+h*v for u in range(h) for v in range(q)} == set(range(cap[j]+1))


if __name__ == "__main__":
    frobenius_tests()
    distribution_basis()
    power_rectangle()
    for params in [(3, 4, 2, 2, 101), (3, 2, 6, 3, 103), (2, 2, 16, 4, 107)]:
        relations(*params)
    print("Witt powers and triangular pairings, digit rectangles and first relations checked.")
