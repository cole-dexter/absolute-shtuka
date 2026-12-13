"""Test the projective collision and the two packing arguments on shared columns."""
from itertools import combinations, product
from math import comb, e, exp, gcd, isqrt, log

from check_benchmarks import P, valuation
from check_intrinsic_tensor import away_from_six, denominator, quotient
from check_orbit_box import orbit


def projective(R):
    if R is None:
        return (0, 1, 0)
    x, y = R
    d = isqrt(x.denominator)
    xyz = x.numerator*d, y.numerator, d**3
    assert d*d == x.denominator and d**3 == y.denominator and gcd(*xyz) == 1
    return xyz


def wedge(a, b):
    return gcd(*(a[i]*b[j]-a[j]*b[i] for i, j in combinations(range(len(a)), 2)))


def check_pairs():
    pts = orbit(0, -15552, quotient(P), 23)
    cols = [projective(q) for q in pts]
    for i, j in combinations(range(len(pts)), 2):
        assert away_from_six(wedge(cols[i], cols[j])) == denominator(pts[j-i])
    for p, depth in [(163, 1), (181, 2)]:
        assert valuation(wedge(cols[0], cols[21]), p) == depth
        x, y = 2.75, 1.3
        lam = 1e-6
        observed = y*log(2)+x*log(1+exp(-depth*log(p)*lam/x))
        assert abs(2*((x+y)*log(2)-observed)/lam-depth*log(p)) < 2e-5


def check_involution():
    # Test both ramified and unramified change-of-basis cases modulo prime powers.
    for p in (2, 3, 5):
        for depth in range(4):
            m = p**5
            for a in range(p**2):
                t = p**depth
                if depth and a % p == 0:
                    continue
                if depth == 0:
                    # Conjugate the swap by [[1,a],[0,1]].
                    S = (a, 1-a*a, 1, -a)
                    col = (a, 1)
                else:
                    S = (1, 0, t*pow(a, -1, m) % m, -1)
                    col = (1, S[2])
                r, s, u, v = S
                assert (r*v-s*u) % m == m-1 and (r, u) == col
                assert ((r*r+s*u) % m, (r*u+u*v) % m) == (1, 0)


def rank_mod(rows, p):
    pivots = {}
    for row in rows:
        vec = [a % p for a in row]
        for k in range(len(vec)):
            val = vec[k]
            if not val:
                continue
            if k not in pivots:
                pivots[k] = [a*pow(val, -1, p) % p for a in vec]
                break
            vec = [(a-b*val) % p for a, b in zip(vec, pivots[k])]
    return len(pivots)


def check_finite_packing():
    for n in (4, 5, 6, 7):
        # Restrict a tensor power of [[1,1],[0,p]] to words with two ones.
        # The rows of size >= p^{-1} reduce, after scaling, to the all-ones
        # row and the incidence rows. Include the constant row also at p=2.
        words = [w for w in product((0, 1), repeat=n) if sum(w) == 2]
        cols = [(1,)+word for word in words]
        for p in (2, 3, 5):
            d = rank_mod(cols, p)
            assert d == n
            K = len(cols)
            rest, blocks = cols[:], []
            while len(rest)*2 > K:
                block = []
                for col in rest:
                    if rank_mod(block+[col], p) > len(block):
                        block.append(col)
                assert 2*len(block) >= d
                rest = [col for col in rest if col not in block]
                blocks.append(block)
            assert len(blocks)*d <= 2*K
            # Verify the final disjoint-row map really has full column rank.
            padded = [tuple(a if j == i else 0 for j in range(len(blocks)) for a in col)
                      for i, block in enumerate(blocks) for col in block]
            assert rank_mod(padded, p) == len(padded) == K-len(rest)


def det(A):
    if len(A) == 1:
        return A[0][0]
    return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in A[1:]])
               for j, x in enumerate(A[0]))


def check_arch_packing():
    # Orthonormal rows of a Walsh matrix after dividing by sqrt(K).
    K = 16
    for d in (1, 2, 5, 9, 14, 16):
        cols = [[(-1)**((i & j).bit_count()) for j in range(d)] for i in range(K)]
        ell = (d+3)//4
        def volume(I):
            gram = [[sum(x*y for x, y in zip(cols[i], cols[j])) for j in I] for i in I]
            return det(gram)/K**ell
        rest, blocks = list(range(K)), 0
        while 2*len(rest) > K:
            values = [(volume(I), I) for I in combinations(rest, ell)]
            assert sum(x for x, _ in values) >= 4**-ell
            best, selected = max(values)
            assert best >= 4**-ell/comb(K, ell) >= (ell/(4*e*K))**ell
            assert (best/ell**ell)**(1/(2*ell)) >= 1/(4*e*K)**.5
            rest = [i for i in rest if i not in selected]
            blocks += 1
        assert K/2 <= blocks*ell <= K


if __name__ == "__main__":
    check_pairs()
    check_involution()
    check_finite_packing()
    check_arch_packing()
    print("All projective pairs through 23, local involutions and both packing estimates checked.")
