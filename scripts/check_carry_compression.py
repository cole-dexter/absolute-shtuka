"""Witt-carry coefficient compression by exact centred division modulo p^j."""
from collections import defaultdict
from fractions import Fraction as Q
from itertools import product
from math import comb, gcd, prod

from check_logarithmic_mark import factors


def lower_row(k, r, p):
    s = k-r
    j = 0
    while p**j < 5*k**k*4**j:
        j += 1
    d = k+j*p
    den = p**j
    F = [((r, s, 0), k**k), ((0, 0, k), -(-1)**k*r**r*s**s)]
    # den * R^j F. Work with this sparse numerator, never expand Q^j.
    row = defaultdict(int)
    for a in range(j+1):
        for b in range(j-a+1):
            for c in range(j-a-b+1):
                v = (-1)**(a+b+c)*comb(j, a)*comb(j-a, b)*comb(j-a-b, c)
                for (x, y, z), t in F:
                    row[a*p+x, b*p+y, c*p+z] += v*t
    assert 2*sum(map(abs, row.values())) < den
    # At each coefficient, U mod 1 is forced by integrality of R^j F+L U.
    # Propagate the centred residue along the three positive terms of L.
    out = {}
    for a in range(d+1):
        for b in range(d-a+1):
            for c in range(d-a-b+1):
                total = row.pop((a, b, c), 0)
                if not total:
                    continue
                v, residue = divmod(total+den//2, den)
                residue -= den//2
                assert v*den+residue == total and abs(v) <= 2
                if v:
                    out[a, b, c] = v
                if residue:
                    assert a+b+c < d
                    row[a+1, b, c] += residue
                    row[a, b+1, c] += residue
                    row[a, b, c+1] += residue
    assert not row and out
    return d, j, out


def cross(a, b):
    x, y, z = a
    u, v, w = b
    return y*w-z*v, z*u-x*w, x*v-y*u


def norm(v):
    return sum(x*x for x in v)


def example(k, r, m):
    s = k-r
    a = r*m**k, s*(m+1)**k, -k*m**r*(m+1)**s
    x = tuple(Q(v, sum(a)) for v in a)
    z = (r, s, -k)
    t = prod(u**v for u, v in zip(x, z))
    assert t == Q((-1)**k*r**r*s**s, k**k)
    h = prod(factors(r*s*k))
    for p in factors(r*s*k):
        assert (h*(factors(t.numerator)[p]-factors(t.denominator)[p])) % p == 0
    c = cross(a, z)
    assert norm(c) > 0
    if k == 2:
        assert t == Q(1, 4)
        assert norm(c) == 12*m*(m+1)+5
        if m >= 5:
            normals = [v for v in product((-1, 0, 1), repeat=4)
                       if sum(b*u for b, u in zip(v, (1, *x))) == 0]
            assert len(normals) == 3
    return x, z


def test_rows():
    for k in range(2, 16):
        for r in range(1, k):
            if gcd(k, r) == 1:
                for m in (1, 5, 10, 1000):
                    example(k, r, m)
    for k, r, p in ((2, 1, 5), (3, 1, 11), (4, 3, 11)):
        d, j, row = lower_row(k, r, p)
        x, z = example(k, r, 5)
        den = max(q.denominator for q in x)
        assert all(den % q.denominator == 0 for q in x)
        a = tuple(int(q*den) for q in x)
        powers = [[u**t for t in range(d+1)] for u in (*a, den)]
        # Evaluate after homogenization to degree d over the integers.
        g, total = [0]*3, 0
        for mon, v in row.items():
            term = v*prod(t[e] for t, e in zip(powers, (*mon, d-sum(mon))))
            total += term
            for i, e in enumerate(mon):
                g[i] += e*term
        assert total == 0
        Qnum = den**p - sum(u**p for u in a)
        assert Qnum and Qnum % p == 0
        multiplier = (Qnum//p)**j * k**k * a[0]**r * a[1]**(k-r)
        assert cross(a, g) == tuple(multiplier*u for u in cross(a, z))
        print(f"k={k}, p={p}, degree ≤ {d}: {len(row)} terms with coefficients ≤ 2, "
              "same additional normal.")


if __name__ == "__main__":
    test_rows()
