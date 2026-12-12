"""Finite layer and translation checks for SMITH-MOMENTS.md.

Use the division order's row sizes and different valuations as inputs.
The deeper synthetic disks are tests of the formulas, not claims about
exceptional primes on the orbit.
"""
from fractions import Fraction
from itertools import product
from math import prod


def residue_size(p):
    return p if p % 3 == 1 else p * p


def local_smith(p, j, k, d):
    """Peel off disjoint rows, then check the cumulative layer formula."""
    B = residue_size(p)
    s = min(j, k)
    disks = d // B**j
    values = [s] * (disks * B**(j-s))
    for a in range(s, 0, -1):
        values.extend([a-1] * (disks * (B-1) * B**(j-a)))
    assert len(values) == d
    for a in range(1, j+2):
        size = sum(v >= a for v in values)
        assert size == (d // B**a if a <= s else 0)
    assert sum(B**v for v in values) - d == Fraction(d*(B-1)*s, B)
    for q in (Fraction(1, B), Fraction(1, 2), Fraction(2)):
        # q = B^(-beta); compare the two moment formulas, before log p.
        left = sum(values.count(a) * (B*q)**a for a in range(s+1)) / d - 1
        right = (1 - 1/(B*q)) * sum(q**a for a in range(1, s+1))
        assert left == right
    return values


def check_smith(level):
    d = prod(p**j for p, j, k in level)**2
    local = [local_smith(p, j, k, d) for p, j, k in level]
    jumps = [(d // residue_size(p)**a, p)
             for p, j, k in level for a in range(1, min(j, k)+1)]
    previous = 0
    for m, vals in enumerate(zip(*local), 1):
        factor = prod(p**v for (p, _, _), v in zip(level, vals))
        assert factor == prod(p for last, p in jumps if m <= last)
        assert previous % factor == 0
        previous = factor
    return d


def disk(p, j, k):
    """Enumerate the additive formal torsion in low-digit-first order."""
    f = 1 if p % 3 == 1 else 2
    B, s = p**f, min(j, k)
    q = p**j
    digits = list(product(range(p), repeat=f))
    points = [tuple(sum(digits[b // B**i % B][l] * p**i for i in range(j))
                    for l in range(f)) for b in range(B**j)]
    assert len(set(points)) == B**j

    def conductor(z):
        # Divide by B-1 only at the end to keep all entries integral.
        for a in range(1, s+1):
            if any(x % p**a for x in z):
                return (a-1)*(B-1) + 1
        return s*(B-1)

    costs = {z: conductor(z) for z in points}
    maxima = [0] * B**j
    minima = [j*(B-1)] * B**j
    for h, t in enumerate(points, 1):
        for i, z in enumerate(points):
            cost = costs[tuple((x+y) % q for x, y in zip(z, t))]
            maxima[i] = max(maxima[i], cost)
            minima[i] = min(minima[i], cost)
        mean = Fraction(sum(maxima), B**j*(B-1))
        main = sum(min(1, Fraction(h, B**a)) for a in range(1, s+1))
        correction = max(Fraction(0), 1-Fraction(h, B**s)) / (B-1)
        assert mean == main + correction
        assert (mean == s) == (h >= B**s)
        if h == 1:
            assert mean == 2 * sum(Fraction(1, B**a) for a in range(1, s+1))
    assert set(minima) == {int(s > 0)}
    return len(points)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Enable assertions to check the identities.")
    examples = (((7, 1, 0),), ((181, 1, 1),), ((5, 2, 2),),
                ((5, 1, 1), (7, 2, 2)), ((7, 2, 1), (5, 1, 0)))
    total = sum(check_smith(level) for level in examples)
    disks = [(p, j, k) for p in (5, 7) for j in (1, 2)
             for k in range(j+1)] + [(181, 1, 1)]
    sizes = sum(disk(*case) for case in disks)
    print(f"Checked {total} Smith factors and {sizes} translation sizes on {len(disks)} disks.")
