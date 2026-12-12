"""Exact small tests for the two-slot construction in heights/CUBIC-JETS.md."""
from math import comb, isqrt, prod
from functools import lru_cache
from itertools import product
from check_benchmarks import P, add, exact_cube_root, valuation


def solve(rows, p):
    """Solve an augmented system mod p with free variables set to zero."""
    pivots = {}
    for row in rows:
        for j in range(len(row)):
            if not row[j] % p:
                continue
            assert j < len(row)-1, "inconsistent conditions"
            if j not in pivots:
                inv = pow(row[j], -1, p)
                pivots[j] = [v*inv % p for v in row]
                break
            val = row[j]
            row = [(v-val*w) % p for v, w in zip(row, pivots[j])]
    out = [0]*(len(rows[0])-1)
    for j in sorted(pivots, reverse=True):
        row = pivots[j]
        out[j] = (row[-1] - sum(x*y for x, y in zip(row, out))) % p
    assert all(sum(a*b for a, b in zip(row, out)) % p == row[-1] for row in rows)
    return out


def digit(n, p):
    return (n-pow(n, p, p*p)) % (p*p) // p


@lru_cache(maxsize=None)
def splitting(c, p):
    """Restrict the Witt carry to a+b+c'=0, in increasing powers of a."""
    assert p % 3 == 1
    r = (p-1)//3
    carry = [0] + [-(comb(p, i)//p) % p for i in range(1, p)] + [0]
    x, y, z = [digit(ci, p)*pow(ci, -1, p) for ci in c]
    carry[0] = (y-z) % p
    carry[p] = (x-z) % p
    matrix = [[comb(p-1-j, i-j) % p for j in range(r)]+[carry[i]]
              for i in range(r+1, 2*r+1)]
    v = solve(matrix, p)
    # C = a^(2r+1) L1 + b^(2r+1) L2 + (-a-b)^(2r+1) L3.
    last = [-sum(v[j]*comb(r-1-j, i-j) for j in range(i+1)) % p
            for i in range(r)]+[0]
    left = carry[:]
    for i, val in enumerate(last):
        for j in range(2*r+2):
            left[i+j] = (left[i+j]+val*comb(2*r+1, j)) % p
    assert not any(left[r+1:2*r+1])
    return left[2*r+1:], left[:r+1], last


def section(c, u, forms, p):
    a, b, _ = [ci*ui**3 % p for ci, ui in zip(c, u)]
    r = (p-1)//3
    return [(-pow(ci, 2*r, p)*ui*pow(3, -1, p) *
             sum(v*pow(a, i, p)*pow(b, r-i, p) for i, v in enumerate(form))) % p
            for ci, ui, form in zip(c, u, forms)]


def check_section():
    count = 0
    for p in (7, 13, 19, 31, 37):
        for c in ((-1, 1, -6), (3, 1, -2), (1, -3, -2), (1, 1, -1)):
            forms = splitting(c, p)
            for u in product(range(p), repeat=3):
                if sum(a*x**3 for a, x in zip(c, u)) % p:
                    continue
                v = section(c, u, forms, p)
                # Witt point (u,v) maps to u^p + pv mod p^2 over F_p.
                lift = [(pow(a, p, p*p)+p*b) % (p*p) for a, b in zip(u, v)]
                assert sum(a*x**3 for a, x in zip(c, lift)) % (p*p) == 0
                count += 1
    print(f"Verified the polynomial Witt section at {count} cone points on four twists.")


def marks():
    q = None
    for n in range(1, 22):
        q = add(q, P)
        t = (24-q[1])/48
        a, h = t.numerator, t.denominator
        entries = (a, h-a, -h)
        c = tuple((1 if x > 0 else -1)*2**(valuation(abs(x), 2)%3)*
                  3**(valuation(abs(x), 3)%3) for x in entries)
        u = [exact_cube_root(x//y) for x, y in zip(entries, c)]
        assert abs(prod(c)) == 6
        assert q[0]*c[2]*u[2]**2 == -4*prod(c)*u[0]*u[1]
        assert sum(ci*ui**3 for ci, ui in zip(c, u)) == 0
        if n == 21:
            assert valuation(u[1], 181) == 2
        yield n, c, u


def first_digit(p):
    """Compute log_E(P)/p mod p by adding until reduction is O."""
    mod = p*p
    x, y = (z.numerator*pow(z.denominator, -1, mod) % mod for z in P)
    point = q = (x, y)
    for n in range(2, p+2+isqrt(4*p)):
        if (q[0]-x) % p == 0 and (q[1]+y) % p == 0:
            # z=-X/Y equals the inverse slope mod p^2 in this final addition.
            num, den = (2*y, 3*x*x) if n == 2 else (q[0]-x, q[1]-y)
            assert num % p == 0
            return num//p * pow(n*den, -1, p) % p
        q = add(q, point, mod)
    raise AssertionError("No return within Hasse's bound")


def comparison(c, mark, p):
    u = [x % p for x in mark]
    w = [(digit(x, p)-y) % p for x, y in zip(mark, section(c, u, splitting(c, p), p))]
    values = []
    for i in range(3):
        if u[i]:
            j, k = (i+1) % 3, (i+2) % 3
            values.append((u[j]*w[k]-u[k]*w[j])*pow(3*c[i]*u[i]**2, -1, p) % p)
    assert len(values) >= 2 and len(set(values)) == 1
    return values[0]


def test_comparison():
    count = 0
    points = list(marks())
    for p in range(7, 200, 6):
        if any(p % i == 0 for i in range(2, isqrt(p)+1)):
            continue
        digit_p = first_digit(p)
        for n, c, mark in points:
            D = comparison(c, mark, p)
            assert prod(c)*D % p == 4*n*digit_p % p
            count += 1
    print(f"Matched the first elliptic logarithm digit on {count} pairs of primes and marks.")


def test_polynomial():
    # Below the asymptotic size hypothesis. Impose three target values at
    # once to check an actual example without using the exclusion estimate.
    p, m, c = 139, 4, (-1, 1, -6)
    r, h, d = (p-1)//3, p//2, (p+m-1)//m
    forms = splitting(c, p)
    cols = [(j, b, a) for j in range(3) for b in range(d-j+1) for a in range(m+1)]
    rows = []
    for n, twist, mark in marks():
        if n not in (3, 6, 21):
            continue
        assert twist == c
        u = [x % p for x in mark]
        assert all(u)
        D = comparison(c, mark, p)
        rows.append([pow(u[0], d-b-j, p)*pow(u[1], b, p)*pow(u[2], j, p)*pow(D, a, p) % p
                     for j, b, a in cols]+[1])

    # Branch expansions on u1=1, u2=t, v2=0. u3^p is constant mod t^h.
    def mul(f, g):
        return [sum(f[j]*g[k-j] for j in range(k+1)) % p for k in range(h)]

    def powers(f, top):
        result = [[1]+[0]*(h-1)]
        for _ in range(top):
            result.append(mul(result[-1], f))
        return result

    roots = [z for z in range(p) if (c[0]+c[2]*z**3) % p == 0]
    assert len(roots) == 3
    for z in roots:
        zt, dt = [z]+[0]*(h-1), [0]*h
        for k in range(1, (h-1)//3+1):
            zt[3*k] = zt[3*k-3]*(4-3*k)*c[1]*pow(3*k*c[0], -1, p) % p
        cube = mul(mul(zt, zt), zt)
        assert all((c[2]*x+c[0]*(i == 0)+c[1]*(i == 3)) % p == 0 for i, x in enumerate(cube))
        for k in range((h-2)//3+1):
            t = forms[1][r-k]*pow(c[0], r-k, p)*pow(c[1], k, p)
            dt[3*k+1] = -z*pow(c[1], 2*r, p)*pow(9*c[0], -1, p)*t % p
        basis = {(j, a): mul(zj, da) for j, zj in enumerate(powers(zt, 2))
                 for a, da in enumerate(powers(dt, m))}
        for k in range(h):
            rows.append([basis[j, a][k-b] if k >= b else 0 for j, b, a in cols]+[0])
    coeffs = solve(rows, p)
    assert any(v and a > 0 for v, (_, _, a) in zip(coeffs, cols))
    print(f"At {p}, {len(cols)} coefficients meet {3*h} branch conditions and "
          "give value one at multiples 3, 6 and 21.")


if __name__ == "__main__":
    check_section()
    test_comparison()
    test_polynomial()
