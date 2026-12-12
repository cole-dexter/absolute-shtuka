"""Check FILTERED-MARK from finite affine groups with prescribed absolute breaks.

Intersect the lower filtration with each subgroup, recompute relative upper
lengths from the indices, and compare the resulting areas with the mean
of the local root-field differents. No number fields are constructed.
"""
from fractions import Fraction
from itertools import product


def test(p, k, a, t, j):
    # Fix one p^a-division of the primitive formal point and all level-t
    # torsion. t=0, a>0 includes a nonnormal root field. The group is a
    # subgroup of the Galois closure at level j, where j-k >= a.
    f = 1 if p % 3 == 1 else 2
    B = p**f
    d = max(0, j-k)
    assert j >= t and d >= a

    def linear(i):
        return B**(j-i) if i else (B-1)*B**(j-1)

    def order(r, i):
        return B**(d-r)*linear(i)

    G, H = order(0, 0), order(a, t)
    e = G//H
    wild = f*(a+max(t-1, 0))
    assert e % p**wild == 0 and e % p**(wild+1)
    c = Fraction(1, B-1)
    # Each positive upper interval includes its right endpoint. Also test
    # inertia itself, essential at low levels and for tame linear action.
    breaks = {Fraction(i) for i in range(j)}
    breaks.update(i+c for i in range(d))
    counts = set()
    area = Fraction(0)
    beta = Fraction(0)
    previous = Fraction(0)
    relative = Fraction(0)
    for u in sorted(breaks):
        r = sum(i+c < u for i in range(d))
        i = -(-u.numerator//u.denominator)
        gr = order(r, i)
        hr = order(max(r, a), max(i, t))
        lower = (u-previous)*G/gr
        assert lower.denominator == 1
        width = lower*hr/H
        relative += width
        beta += lower*(gr-hr)/G
        # Pure translations have no fixed vectors. For the linear subgroup
        # reduce (w-1)x=0 in the formal module and include the etale disks.
        if max(a, r) == d:
            fixed = B**max(t, i)*(p**2//B)**j
            if fixed < p**(2*j):
                counts.add(fixed)
            area += width*(1-Fraction(fixed, p**(2*j)))/e
        previous = u
    assert 0 <= beta <= wild
    assert relative == e*(previous-beta)
    for q in range(1, j-wild):
        assert min(q, len(counts)) == min(q, k)
    if j >= k+a+wild+2:
        assert sorted(counts) == [p**(2*j)//B**s for s in range(k, 0, -1)]
        # Direct average over exact torsion orders (including the identity).
        total = d+sum((B**s-B**(s-1))*(d+s-c) for s in range(1, k+1))
        assert area == Fraction(total, B**k)-d
        if p == 181 and k == 1:
            assert area == Fraction(179, 181)
        return True
    return False


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Checks require assertions")
    cases = areas = 0
    for p, k, a, t in product((5, 7, 11, 163, 181), range(6), range(3), range(5)):
        wild = (1 if p % 3 == 1 else 2)*(a+max(0, t-1))
        for j in range(max(1, k+a if a else 0, t), k+a+wild+4):
            areas += test(p, k, a, t, j)
            cases += 1
    print(f"Checked {cases} filtered actions including {areas} high-level areas.")
