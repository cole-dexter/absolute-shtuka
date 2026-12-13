"""A universal root correction and actual matrix pairing in a quadratic family."""
from collections import defaultdict
from fractions import Fraction as Q
from math import comb


def binomial_half(n):
    out = Q(1)
    for i in range(n):
        out = out*(Q(1, 2)-i)/(i+1)
    return out


def residue(x, p):
    return Q(x).numerator*pow(Q(x).denominator, -1, p) % p


def root_poly(n, J, p, wrong=False):
    """Power n of the formal root y+h as coefficients of h's input W-y²."""
    if wrong:
        return [int(i == 0) for i in range(2*J+1)]
    a = [residue(binomial_half(i), p) for i in range(2*J+1)]
    out = [1]+[0]*(2*J)
    for _ in range(n):
        out = [sum(out[j]*a[i-j] for j in range(i+1)) % p for i in range(2*J+1)]
    return out


def universal(A, B, J, p, wrong=False):
    """Coefficients of W^a t_z^b t_y^c, before specialization to a centre.

    Expand W^A (Y^P)^B around ordinary t_z,t_y, clearing by (2t_y)^(4J).
    W-t_z and W-t_y^2 each count as one small factor.
    """
    h = defaultdict(int)
    C = root_poly(B, J, p, wrong)
    for i in range(min(A, 2*J)+1):
        for j in range(2*J-i+1):
            for a in range(i+1):
                for b in range(j+1):
                    coeff = comb(A, i)*C[j]*pow(2, 4*J, p)
                    coeff *= (-1)**(i+j-a-b)*comb(i, a)*comb(j, b)
                    h[a+b, A-a, B+4*J-2*b] += coeff
    out = {k: v % p for k, v in h.items() if v % p}
    assert all(min(k) >= 0 for k in out)
    return out


def representative(H, J, p, first, wrong=False):
    # Q1=(Y^P)^(2H)(1+Y^P), Q2=W^H(1+Y^P), identical on (Y^P)^2=W.
    factors = (0, 2*H-2*J) if first else (H-2*J, 0)
    L = defaultdict(int)
    for l in (0, 1):
        A, B = (0, 2*H+l) if first else (H, l)
        for (a, b, c), v in universal(A, B, J, p, wrong).items():
            assert b >= factors[0] and c >= factors[1]
            L[a, b-factors[0], c-factors[1]] += v
    return {k: v % p for k, v in L.items() if v % p}, factors


def pair(row, factors, J, p, z, y):
    """Pair a universal row with the integral Taylor coefficient matrix at (z,y)."""
    out = defaultdict(int)
    for (a, b, c), v in row.items():
        i, j = b+factors[0], c+factors[1]
        for u in range(min(J, i)+1):
            for t in range(min(J-u, j)+1):
                probe = comb(i, u)*pow(z, i-u, p)*comb(j, t)*pow(y, j-t, p)
                # W=(Z_0+Xi_0)^P = z+Xi_0^P. Each Xi_0^P costs P.
                for k in range(min(J, a)+1):
                    out[k, u, t] += v*probe*comb(a, k)*pow(z, a-k, p)
    return {k: v % p for k, v in out.items() if v % p}


def ideal_output(H, J, p, z, y):
    out = {}
    for k in range(J+1):
        coeff = sum(comb(H, k-l)*(int(l == 0)+y*residue(binomial_half(l), p))
                    for l in range(k+1))*pow(z, H-k, p)
        for t in range(J+1):
            v = coeff*pow(2, 4*J, p)*comb(4*J, t)*pow(y, 4*J-t, p) % p
            if v:
                out[k, 0, t] = v
    return out


def truncated_product(f, g, p, J):
    out = defaultdict(int)
    for (a, b, c), v in f.items():
        for (i, j, k), w in g.items():
            if a+i <= J and b+c+j+k <= J:
                out[a+i, b+j, c+k] += v*w
    return {k: v % p for k, v in out.items() if v % p}


def normalize(f, p, J):
    inv = pow(f[0, 0, 0], -1, p)
    unit = {(0, 0, 0): 1}
    n = {k: -v*inv % p for k, v in f.items() if k != (0, 0, 0)}
    v = unit
    for _ in range(2*J):
        v = {**unit, **truncated_product(n, v, p, J)}
    g = {k: x*inv % p for k, x in v.items()}
    assert truncated_product(f, g, p, J) == unit
    for j in range(J+1):
        for k in range(J-j+1):
            basis = {(0, j, k): 1}
            row = truncated_product(g, basis, p, J)
            assert truncated_product(row, f, p, J) == basis


def check(p, J, H):
    good = [representative(H, J, p, first) for first in (True, False)]
    bad = [representative(H, J, p, first, True) for first in (True, False)]
    seen = set()
    for y in range(2, p-1):
        z = y*y % p
        assert y != -y % p and pow(y, p, p) == y
        outputs = [pair(*row, J, p, z, y) for row in good]
        assert outputs[0] == outputs[1] == ideal_output(H, J, p, z, y)
        assert pair(*bad[0], J, p, z, y) != pair(*bad[1], J, p, z, y)
        normalize(outputs[0], p, J)
        seen.add(z)
    assert len(seen) == (p-3)//2
    print(f"p={p}, J={J}, {2*len(seen)} branches with coefficient pairing and target inverse.")


if __name__ == "__main__":
    for triple in ((7, 1, 4), (11, 2, 7), (13, 3, 10)):
        check(*triple)
