"""Check both interpolation regions and the local determinant step in DEPTH-BOUNDS."""
from fractions import Fraction
from itertools import product
from math import comb, gcd, lcm, prod


def vectors(k, bound):
    return (v for v in product(range(bound+1), repeat=k) if sum(v) <= bound)


def multi(y, v):
    return prod(comb(i, j) for i, j in zip(y, v))


def full_rank(rows, prime=1000003):
    """An invertible minor mod a prime certifies the row rank over Q."""
    pivots = {}
    for row in rows:
        v = [x % prime for x in row]
        for index, x in enumerate(v):
            if x == 0:
                continue
            if index not in pivots:
                inv = pow(x, -1, prime)
                pivots[index] = [(t*inv) % prime for t in v[index:]]
                break
            v[index:] = [(a-x*b) % prime for a, b in zip(v[index:], pivots[index])]
        else:
            raise AssertionError("dependent row modulo test prime")


def check(m, q, v):
    k = len(v)
    D, K = m*q, (m+1)*q
    Y = m*K if k == 1 else 2*K+k
    assert all(i % m == 2**j and abs(i)*2 <= D for j, i in enumerate(v))
    region = []
    for y in vectors(k, Y):
        r = sum(a*b for a, b in zip(y, v))
        for s in range(r % D, K, D):
            region.append(((s-r)//D + (Y+1)//2, y))
    pts = region + [(x+1, y) for x, y in region if (x+1, y) not in region]
    assert min(x for x, _ in pts) >= 0
    basis = {(r, nu): [comb(x, r)*multi(y, nu) for x, y in pts]
             for r in range(m) for nu in vectors(k, D-q*r-1)}
    full_rank([row[:len(region)] for row in basis.values()])

    # Q-adic correction factors, chosen separately from any orbit example.
    Q = 7
    z = 1 + Q**q
    rho_star = 1 if k == 1 else 2
    rho = [1] if k == 1 else [3, 5]
    w = [Fraction(rho_star+Q*(i+1), a) for i, a in enumerate(rho)]
    f = [a*b/rho_star for a, b in zip(rho, w)]
    values = [z**x*prod(a**i for i, a in zip(y, w)) for x, y in pts]
    denom = lcm(*(x.denominator for x in values))
    scale = Fraction(denom, gcd(*(int(denom*x) for x in values)))
    assert gcd(Q, scale.numerator*scale.denominator) == 1
    b = [int(scale*x) for x in values]
    assert all(t == scale*x for t, x in zip(b, values))
    extra = []
    for beta in vectors(k, (D-1)//2):
        row = []
        for (_, y), coord in zip(pts, b):
            terms = multi(y, beta)
            if terms:
                terms *= coord * rho_star**(Y-sum(y))
                terms *= prod(a**(u-i) for a, u, i in zip(rho, y, beta))
            row.append(terms)
        extra.append(row)
        # After subtracting the lower binomial terms every entry has
        # the required Q-adic order. Work modulo the indicated power.
        mod = Q**(D-sum(beta))
        rem = row.copy()
        lead = scale*rho_star**(Y-sum(beta))*prod(a**i for a, i in zip(w, beta))
        for (r, nu), basis_row in basis.items():
            if not multi(nu, beta):
                continue
            c = lead*multi(nu, beta)*(z-1)**r
            c *= prod((a-1)**(u-i) for a, u, i in zip(f, nu, beta))
            coeff = c.numerator*pow(c.denominator, -1, mod) % mod
            rem = [x-coeff*y for x, y in zip(rem, basis_row)]
        assert all(x % mod == 0 for x in rem)
    full_rank(list(basis.values())+extra)
    return len(basis), len(extra)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    cases = [(2, 3, (1,)), (3, 2, (-2,)), (4, 3, (5,)),
             (4, 2, (1, 2)), (4, 2, (-3, -2)), (4, 3, (5, -2))]
    checked = [check(*case) for case in cases]
    assert checked[-1] == (150, 21)
    print("Six determinant examples passed, with row counts", checked)
