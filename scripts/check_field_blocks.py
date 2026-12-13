"""Restriction of scalars, selectors and moving-field margins in FIELD-BLOCKS."""
from fractions import Fraction as Q
from itertools import product

from random import Random

from check_ordered_tensor import identity, inverse, mm
from check_shared_columns import rank_mod


def matrix_add(A, B, sign=1):
    return [[u+sign*v for u, v in zip(a, b)] for a, b in zip(A, B)]


def mul2(z, n=2):
    a, b = z
    return [[a, n*b], [b, a]]


def join(rows):
    """Expand blocks in a common basis, with block indices first."""
    return [[a for b in blockrow for a in b[i]] for blockrow in rows
            for i in range(len(blockrow[0]))]


def reduction(A, p):
    return [[Q(x).numerator*pow(Q(x).denominator, -1, p) % p for x in row] for row in A]


def test_selectors():
    # In Q(sqrt(2)), the two primes over 7 require opposite selectors.
    unit = identity(2)
    zero = [[0, 0], [0, 0]]
    A = mul2((Q(3, 7), Q(1, 7)))
    B = mul2((Q(3, 7), Q(-1, 7)))
    S = [A+zero, zero+B]
    assert all(any(Q(x).denominator == 7 for row in M for x in row) for M in S)
    finite = mul2((-3, 1))
    arch = mul2((Q(1, 2), Q(-5, 14)))
    for sign in (-1, 1):
        r = 3*sign
        assert (r*r-2) % 7 == 0
        # The column selector is 1 at the negative root and 0 at the positive.
        assert (-3+r) % 7 == int(sign == -1)
    for c in (finite, arch):
        local = matrix_add(mm(S[0], c), mm(S[1], matrix_add(unit, c, -1)))
        assert matrix_add(S[0], local, -1) == mm(matrix_add(S[0], S[1], -1),
                                                  matrix_add(unit, c, -1))
        entries = [x for row in local for x in row]
        if c == finite:
            assert all(Q(x).denominator == 1 for x in entries) and max(map(abs, entries)) >= 1
        else:
            assert max(map(abs, entries)) < Q(1, 4)
            assert any(Q(x).denominator % 7 == 0 for x in entries)
    p = 17
    roots = [r for r in range(p) if r*r % p == 2]
    assert len(roots) == 2
    basis = [[Q(1), Q(r)] for r in roots]
    inv = inverse(basis)
    assert reduction(mm(basis, inv), p) == unit
    for a in (A, B):
        t = reduction(mm(mm(basis, a), inv), p)
        assert t[0][1] == t[1][0] == 0 and t[0][0]*t[1][1] % p
        assert rank_mod(t[:1], p) == 1 and rank_mod(t, p) == 2


def test_tower():
    rng = Random(995119)
    for _ in range(80):
        # Ordered basis 1, sqrt(2), sqrt(3), sqrt(6).
        z = [Q(rng.randrange(-19, 20), rng.randrange(1, 16)) for _ in range(4)]
        A, B = mul2(z[:2]), mul2(z[2:])
        indirect = join([[A, [[3*x for x in row] for row in B]], [B, A]])
        direct = [[z[i ^ j]*2**int(bool((i ^ j) & j & 1))*3**int(bool((i ^ j) & j & 2))
                   for j in range(4)] for i in range(4)]
        assert indirect == direct
        # The other tower permutes the middle basis vectors.
        C, D = mul2(z[::2], 3), mul2(z[1::2], 3)
        other = join([[C, [[2*x for x in row] for row in D]], [D, C]])
        perm = [0, 2, 1, 3]
        assert [[other[i][j] for j in perm] for i in perm] == direct


def test_norms():
    rng = Random(716)
    for d0, b in product((1, 2, 3, 7), (3, 5, 10)):
        # Heights per embedding, with a different small direction at each.
        H = 100
        x = [[Q(H) for _ in range(d0)] for _ in range(b)]
        for v in range(d0):
            i = rng.randrange(b)
            x[i][v] -= Q(rng.randrange(0, H+1))
        if d0 > 1:
            x[0][0] = Q(-50)
            for i in range(1, b):
                x[i][0] = Q(H)
            x[0][1] = Q(H)
        L = [sum(xs)/d0 for xs in x]
        assert min(L) >= 0
        small = sum(min(a) for a in zip(*x))/d0
        assert sum(L) == (b-1)*H+small
        eta, s = Q(1, 5), 101
        E = 1000*b*d0*5
        rho = eta/(2000*b*s*d0)
        T = 10**12
        for i in range(b):
            M = max(x[i])
            for t in x[i]:
                loss = 2*rho*(H-M)+(Q(1, E)+(2*s+3)*rho+Q(1, T))*(M-t)
                assert M-t <= d0*H and loss <= eta*H/10
                # The high exponent absorbs the entire change between embeddings.
                arch = (t-L[i])/E
                assert L[i]+E*arch == t and M-L[i]-E*arch == M-t
        for e in (1, 2, 3, E):
            power = int(T*max(e-1-2*e*s*rho, 0))
            J = int(rho*T)
            assert max(0, power-3*J) >= T*(e-1-e*(2*s+3)*rho)-1


if __name__ == "__main__":
    test_selectors()
    test_tower()
    test_norms()
    print("Opposite local choices above 7, two quadratic towers, archimedean and finite losses checked.")
