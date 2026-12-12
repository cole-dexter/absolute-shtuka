"""Finite linear algebra checks for research/heights/WITT-DEGREE.md."""
from functools import lru_cache
from itertools import combinations, product
from math import comb, gcd, prod


def indices(f, bound):
    if not f:
        yield ()
    else:
        for i in range(bound+1):
            for rest in indices(f-1, bound-i):
                yield (i,) + rest


@lru_cache(None)
def translated(p, z, a, b):
    """Expand X^a Y^b at the integer Witt point z in one pair of increments."""
    x, y = z % p, (z-z**p)//p % p
    terms = {(i, 0): comb(a, i)*x**(a-i) % p for i in range(a+1)}
    second = {(0, 0): y, (0, 1): 1}
    for i in range(1, p):
        second[i, 0] = -(comb(p, i)//p)*x**(p-i) % p
    for _ in range(b):
        result = {}
        for (i, j), c in terms.items():
            for (k, l), d in second.items():
                key = i+k, j+l
                result[key] = (result.get(key, 0) + c*d) % p
        terms = result
    return tuple((i, j, c) for (i, j), c in terms.items() if c)


def rank(rows, p):
    """Rank of sparse rows over F_p."""
    pivots = {}
    for row in rows:
        v = {k: c % p for k, c in row.items() if c % p}
        while v:
            i = min(v)
            if i not in pivots:
                inverse = pow(v[i], -1, p)
                pivots[i] = {k: c*inverse % p for k, c in v.items()}
                break
            factor = v[i]
            for k, c in pivots[i].items():
                v[k] = (v.get(k, 0) - factor*c) % p
                if not v[k]:
                    del v[k]
    return len(pivots)


def check_extraction(p, z, degree, cutoff, second):
    """Check the implication for every polynomial by inclusion of row spaces."""
    f = len(z)
    order = cutoff-second-f
    assert order >= 1
    witt, ordinary = {}, {}
    # All monomials through weighted degree p*degree and total Y-degree second.
    for b in indices(f, second):
        for a in indices(f, p*(degree-sum(b))):
            col = a, b
            factors = [translated(p, t, i, j) for t, i, j in zip(z, a, b)]
            for term in product(*factors):
                if sum(i+p*j for i, j, _ in term) <= p*cutoff:
                    key = tuple((i, j) for i, j, _ in term)
                    witt.setdefault(key, {})[col] = prod(c for _, _, c in term) % p
            if any(b):
                continue
            # Taylor rows of every H_I independently, using X-exponents modulo p.
            residue = tuple(i % p for i in a)
            exponent = tuple(i//p for i in a)
            for k in indices(f, order):
                if all(j <= i for i, j in zip(exponent, k)):
                    value = prod(comb(i, j)*t**(i-j) for i, j, t in zip(exponent, k, z))
                    ordinary.setdefault((residue, k), {})[col] = value % p
    old = rank(witt.values(), p)
    assert rank([*witt.values(), *ordinary.values()], p) == old
    return len(ordinary)


def check_cutoff(p, cutoff):
    """The translated jet alone cannot recover the base row at high degree."""
    # At the Witt point of p, namely (0,1), the polynomial (Y-1)^(cutoff+1)
    # becomes eta^(cutoff+1). Setting Y=0 first gives a nonzero constant.
    terms = {}
    for b in range(cutoff+2):
        coefficient = (-1)**(cutoff+1-b) * comb(cutoff+1, b)
        for i, j, value in translated(p, p, 0, b):
            terms[i, j] = (terms.get((i, j), 0)+coefficient*value) % p
    assert {k: v for k, v in terms.items() if v} == {(0, cutoff+1): 1}
    assert (-1)**(cutoff+1) % p != 0


def determinant(rows):
    """Fraction-free elimination with exact division."""
    a = [list(row) for row in rows]
    sign = previous = 1
    for j in range(len(a)-1):
        if not a[j][j]:
            i = next((i for i in range(j+1, len(a)) if a[i][j]), None)
            if i is None:
                return 0
            a[j], a[i] = a[i], a[j]
            sign *= -1
        pivot = a[j][j]
        for i in range(j+1, len(a)):
            for k in range(j+1, len(a)):
                v = pivot*a[i][k] - a[i][j]*a[j][k]
                assert v % previous == 0
                a[i][k] = v//previous
        previous = pivot
    return sign*a[-1][-1]


def norm_sq(row):
    return sum(x*x for x in row)


def check_lattices():
    # Toy probes with one column, three disjoint blocks, ordinary degree 3,
    # and jet order 1. Check the covolume steps before asymptotic estimates.
    constraints = []
    for target, (z, scalars) in enumerate([(0, (2, 3, 5)), (1, (7, 11, 13)),
                                            (3, (17, 19, 23))]):
        jets = []
        for i, scalar in enumerate(scalars):
            jets.append([[scalar*comb(a, k)*z**(a-k) if a >= k and i == j else 0
                          for j in range(3) for a in range(4)] for k in range(2)])
        for block in jets[1:]:
            constraints.extend([[a-b for a, b in zip(x, y)] for x, y in zip(jets[0], block)])
        minors = []
        for subset in combinations(range(12), len(constraints)):
            minors.append(determinant([[row[k] for k in subset] for row in constraints]))
        gram = [[sum(a*b for a, b in zip(x, y)) for x in constraints] for y in constraints]
        assert norm_sq(minors) == determinant(gram) > 0
        index = gcd(*minors)
        saturated_sq = norm_sq(minors)//index**2
        assert saturated_sq <= prod(map(norm_sq, constraints))

        # The full row rank mod 101 witnesses the corresponding rational rank.
        # Compare with 2, where the first target map vanishes on reduction.
        rows = [dict(enumerate(row)) for row in constraints]
        augmented = rows + [dict(enumerate(row)) for row in jets[0]]
        assert rank(rows, 101) == len(constraints)
        gamma = rank(augmented, 101) - len(constraints)
        assert gamma == (2 if target < 2 else 0)
        if target == 0:
            assert rank(augmented, 2) == rank(rows, 2)
        # The common lattice is divisible by the lcm of the three coprime
        # scalars. Use the Frobenius norm to bound the smallest block.
        operator_sq = sum(map(norm_sq, jets[0]))
        assert prod(scalars)**(2*gamma) <= saturated_sq * operator_sq**gamma
    assert index > 1 and saturated_sq == 1


if __name__ == "__main__":
    total = 0
    for prime in (2, 3, 5, 7):
        total += check_extraction(prime, (prime+1,), 7, 5, 2)
        check_cutoff(prime, 5)
    for prime in (2, 3):
        total += check_extraction(prime, (prime+1, 2*prime-1), 5, 4, 1)
    print(f"Verified {total} ordinary Taylor rows in the span of truncated Witt jets.")
    check_lattices()
    print("Checked saturation, common image divisibility bounds and exceptional rank reduction.")
