"""Test the length-two transport using integer and modular arithmetic."""
from fractions import Fraction as Q
from itertools import product
from math import ceil, comb, exp, factorial, fsum, log
from random import Random

from check_shared_columns import rank_mod
from check_ordered_tensor import identity, inverse, mm


def group(g, h, m=None):
    x, y, z = g
    u, v, w = h
    out = x+u, y+v, z+w+x*v
    return out if m is None else tuple(a % m for a in out)


def neg(g):
    x, y, z = g
    return -x, -y, x*y-z


def normal(g, p):
    # W_2(F_p) in integer coordinates.
    x, y, z = g
    a, b = pow(x, p, p*p), pow(y, p, p*p)
    return a, b, (z-a*(y-b)) % (p*p)


def word(u, M):
    x, y, z = u
    d, h = divmod(abs(z), M)
    sign = -1 if z < 0 else 1
    moves = [(0, y, 0), (x, 0, 0)]
    for a, b in ((d, sign*M), (h, sign)):
        moves.extend([(a, 0, 0), (0, b, 0), (-a, 0, 0), (0, -b, 0)])
    return moves


def test_words():
    rng = Random(1294)
    for p in (3, 5, 11, 17):
        for _ in range(100):
            g, h = [tuple(rng.randrange(-p*p, p*p) for _ in range(3)) for _ in range(2)]
            small = (p*g[0], p*h[1], 0)
            assert normal(group(g, small), p) == normal(g, p)
            assert normal(group(g, normal(h, p)), p) == normal(group(g, h), p)
            # Variation invisible on the initial point affects a later step.
            hidden = (p, 0, 0)
            assert normal(hidden, p) == (0, 0, 0)
            assert normal(group(hidden, (0, 1, 0)), p) == (0, 1, p)
    for M in (3, 100, 10**9):
        for _ in range(120):
            def top(bound):
                return rng.randrange(-bound, bound+1)
            u = (top(M), top(M), top(M*M))
            prefix = (0, 0, 0)
            for step in word(u, M):
                assert max(map(abs, step)) <= M and step[2] == 0
                for v in ((4, 0, 0), (0, 4, 0)):
                    offset = group(group(prefix, v), neg(prefix))
                    assert abs(offset[2]) <= 4*10*M and offset[:2] == v[:2]
                prefix = group(prefix, step)
            assert prefix == u


def taylor(poly, x, h, p):
    return sum(c*comb(i, h)*pow(x, i-h, p) for i, c in enumerate(poly) if i >= h) % p


def test_extraction():
    rng = Random(781)
    for p in (3, 5, 11):
        for t in range(p):
            v = [rng.randrange(p) for _ in range(12*p+1)]
            A = [0]*(13*p)
            for i, coef in enumerate(v):
                for j in range(p):
                    A[i+j] += coef*comb(p-1, j)*(-t)**(p-1-j)
            w = [a % p for a in A[p-1::p]]
            assert len(w) == 13 and taylor(w, t, 0, p) == taylor(v, t, 0, p)
            for x, h in product(range(p), range(13)):
                assert taylor(w, x, h, p) == taylor(A, x, p*h+p-1, p)


def hermite(m, nu, shift):
    return [[Q(comb(j, h)*(shift+i)**(j-h)) if j >= h else Q(0)
             for j in range(m*nu)] for i in range(m) for h in range(nu)]


def test_interpolation():
    for m, nu in ((3, 2), (4, 3), (7, 1)):
        inv = inverse(hermite(m, nu, 0))
        for t in (-100, -1, 0, 2, 10**7):
            R = mm(hermite(m, nu, t), inv)
            S = mm(hermite(m, nu, -t), inv)
            assert mm(R, S) == identity(m*nu)
            denominator = factorial(m)**(2*nu)
            assert all(denominator % v.denominator == 0 for row in R for v in row)
            row_norm = max(sum(map(abs, row)) for row in R)
            assert log(row_norm)+log(denominator) <= 10*m*nu*log(2+m+abs(t))


def test_line_rank():
    # A univariate subspace of the full packet problem: modulo (X-x)^p
    # a polynomial in X^p is evaluated exactly at x. The ambient degree
    # is < h*p and the packet projects onto the first p monomials.
    m, p, t = 9, 23, 11
    R = mm(hermite(m, 1, t), inverse(hermite(m, 1, 0)))
    R = [[x.numerator*pow(x.denominator, -1, p) % p for x in row] for row in R]
    for h in (2, 3, 4):
        rows = [[R[i][j]*(j**l-(t+i)**l) % p for j in range(m)]
                for l in range(h) for i in range(m)]
        # This rank is repeated p times in the full discrepancy.
        assert rank_mod(rows, p) == h-1
        assert all(not sum(a*j**u for j, a in enumerate(row)) % p
                   for row in rows for u in range(m-h+1))
        assert all(t+i >= m for i in range(m))  # a matching alone loses every row


def test_scales():
    for start in (40, 80):
        for j in (1, 3, 12):
            end = (5/4)**j*start
            scales = [(5/4)**i*start for i in range(j)]
            sigma = [exp(-L/4)+exp(-start/4)*(L/end)**.5 for L in scales]
            assert fsum(sigma) <= 11*exp(-start/4)
            assert fsum(L/s for L, s in zip(scales, sigma)) <= 9*exp(start/4)*end
            assert all(ceil(12/s**2) <= 13*exp(L/2) for L, s in zip(scales, sigma))


if __name__ == "__main__":
    test_words()
    test_extraction()
    test_interpolation()
    test_line_rank()
    test_scales()
    print("Ten moves, Witt cosets, Cartier extraction, Hermite inverses and a packet rank checked.")
