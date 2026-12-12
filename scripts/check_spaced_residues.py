"""Exact small examples for SPACED-RESIDUES.md. No asymptotic claims."""
from fractions import Fraction
from math import comb, gcd, lcm, prod

from check_determinant import full_rank, multi, vectors


def power(a, v):
    assert len(a) == len(v)
    return prod(x**y for x, y in zip(a, v))


def check(s, q, v):
    k, m = len(v), s*len(v)
    D, K = m*q, m*q+q
    assert q >= s and all(2*abs(t) <= D and t % m == s*i
                          for i, t in enumerate(v))
    # Directly enumerate the inequalities in the interpolation statement.
    shift = (K+1)//2
    region = [(x+shift, y) for y in vectors(k, K)
              for x in range(-shift, shift+s+2)
              if 0 <= D*x + sum(a*b for a, b in zip(y, v)) < s*K]
    assert (shift, (0,)*k) in region
    seen = set(region)
    pts = region + [(j+1, y) for j, y in region if (j+1, y) not in seen]
    rows = {(r, nu): [comb(j, r)*multi(y, nu) for j, y in pts]
            for r in range(m) for nu in vectors(k, D-q*r-1)}
    full_rank([row[:len(region)] for row in rows.values()])
    p = 7
    for real in (False, True):
        if real:
            z = 1 + Fraction(1, p**q)
            w = [1 + Fraction((-1)**i, p) for i in range(k)]
            star, rho = 1, [1]*k
        else:
            z = 1-p**q
            star, rho = 2, [3, 5, 6][:k]
            w = [Fraction(star+p*(i+1), a) for i, a in enumerate(rho)]
        f = [a*b/star for a, b in zip(rho, w)]
        val = [z**j*power(w, y) for j, y in pts]
        den = lcm(*(t.denominator for t in val))
        gamma = Fraction(den, gcd(*(int(den*t) for t in val)))
        B = [int(gamma*t) for t in val]
        assert all(gamma*t == b for t, b in zip(val, B))
        assert gcd(*B) == 1
        height = max(map(abs, B))
        extra = []
        for beta in vectors(k, (D-1)//2):
            row = []
            for (_, y), b in zip(pts, B):
                entry = b * multi(y, beta)
                if entry:
                    entry *= star**(K-sum(y))
                    entry *= power(rho, [a-bb for a, bb in zip(y, beta)])
                row.append(entry)
            extra.append(row)
            rem = row.copy()
            lead = gamma * star**(K-sum(beta)) * power(w, beta)
            for (r, nu), basis in rows.items():
                if not multi(nu, beta):
                    continue
                coeff = lead * multi(nu, beta) * (z-1)**r
                coeff *= power([a-1 for a in f],
                               [a-bb for a, bb in zip(nu, beta)])
                for i, x in enumerate(basis):
                    if x:
                        rem[i] -= coeff*x
            modulus = p**(D-sum(beta))
            if real:
                # Triangle bound using the exact absolute binomial sums.
                for (j, y), a in zip(pts, rem):
                    assert abs(a)*modulus <= height * multi(y, beta)*2**(j+sum(y))
            else:
                assert all(a.numerator % modulus == 0 and a.denominator % p
                           for a in map(Fraction, rem))
        full_rank([*rows.values(), *extra])
    return len(region), len(rows), len(extra)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable arithmetic assertions.")
    cases = [(2, 2, (0, 2)), (2, 2, (-4, -2)), (2, 3, (4, -6)),
             (3, 3, (-3,)), (1, 2, (3, -2, 2))]
    counts = [check(*case) for case in cases]
    assert counts[2][1:] == (150, 21)
    print("Spaced finite and real determinants passed (region, A, C)", counts)
