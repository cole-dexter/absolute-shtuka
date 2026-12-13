"""Mixed square-zero variations and invariant derivatives on the marked cubic."""
from fractions import Fraction as Q
from itertools import product
from math import factorial, gcd, lcm, log, prod
from random import Random

from check_benchmarks import P, add, valuation


def vp(x, p):
    return valuation(abs(x.numerator), p) - valuation(x.denominator, p) if x else 10**9


def residue(x, p):
    return x.numerator*pow(x.denominator, -1, p) % p


def cubes():
    rng = Random(1390)
    total = 0
    for p in (2, 3, 5, 7, 11):
        for m in range(-p-1, p+3):
            for choices in range(32):
                entries = [rng.randrange(1, p) if (choices >> i) & 1 else 0
                           for i in range(5)]
                x = Q(p)**m
                coeff = [x]
                for c in entries:
                    coeff += [a*(Q(c*vp(a, p), p)+rng.randint(-2, 2))
                              for a in coeff]
                for j, a in enumerate(coeff):
                    r = j.bit_count()
                    z = p**r*a/x
                    assert vp(z, p) >= 0
                    expected = prod(m-k for k in range(r))*prod(
                        c for i, c in enumerate(entries) if (j >> i) & 1)
                    assert residue(z, p) == expected % p
                assert min(vp(y, p) for y in coeff) == m-min(m % p, choices.bit_count())
                total += 1
    return total


def cube_product(x, y):
    z = [Q(0)]*len(x)
    for i, a in enumerate(x):
        for j, b in enumerate(y):
            if not i & j:
                z[i+j] += a*b
    return z


def cube_power(x, k):
    r = [Q(1)] + [Q(0)]*(len(x)-1)
    if k < 0:
        # Invert by summing the geometric series of the nilpotent part.
        t = [Q(0)] + [-a/x[0] for a in x[1:]]
        u = r
        inv = r
        for _ in range(len(x).bit_length()-1):
            u = cube_product(u, t)
            inv = [a+b for a, b in zip(inv, u)]
        x = [a/x[0] for a in inv]
    for _ in range(abs(k)):
        r = cube_product(r, x)
    return r


def contacts():
    rng = Random(19482)
    checks = 0
    for p, m, k in product((11, 13, 17), (1, 2, 3), (-5, -3, -1, 1, 2, 4)):
        # Generic change of parameter, integral unit factor and mixed slots.
        scale = 1 if m == 1 else p**m
        z = [Q(p**m)]+[Q(scale*rng.randint(1, 10)) for _ in range(15)]
        unit = [Q(rng.randint(1, 10)) for _ in range(16)]
        f = cube_product(cube_power(z, k), unit)
        slots = [residue(p*z[1 << i]/z[0], p) if m == 1 else 0 for i in range(4)]
        for j, a in enumerate(f):
            r = j.bit_count()
            expected = prod(m*k-t for t in range(r))*prod(
                c for i, c in enumerate(slots) if (j >> i) & 1)
            assert residue(p**r*a/f[0], p) == expected % p
            checks += 1
        assert min(vp(a, p) for a in f) == m*k-min((m*k) % p, 4 if m == 1 else 0)
    # Weakening the scale at m=2 satisfies the first but fails the second rule.
    for p in (5, 7, 11):
        z = [Q(p*p), Q(p), Q(p), Q(0)]
        c = pow(2, -1, p)
        assert residue(p*z[1]/z[0], p) == (2*c) % p
        assert residue(p*p*z[3]/z[0], p) != (2*c*c) % p
    return checks



def repeated_prime(p, m, slots, orders):
    r = len(slots)
    cuts = {Q((h*m) % p, h) for h in orders if h and (h*m) % p < r}
    assert len(cuts) <= 1
    beta = next(iter(cuts), Q(m))
    assert residue(beta, p) == m % p
    z = []
    for mask in range(1 << r):
        j = mask.bit_count()
        unit = prod(c for i, c in enumerate(slots) if (mask >> i) & 1)
        coeff = Q(p)**(m-j)*unit*prod(beta-k for k in range(j))
        assert vp(coeff, p) >= 0
        z.append(coeff)
    return beta, z


def crt_contacts():
    # Work in the coordinate z=exp(A)-1+z0. Its invariant derivative at
    # zero is 1. Solve the mixed-coefficient problem locally, form global
    # integral A by CRT, then exponentiate and test all powers together.
    rng = Random(724)
    orders = [-4, -2, -1, 0, 1, 2, 3, 4]
    count = fractions = 0
    for trial in range(10):
        r = 3
        size = 1 << r
        data = [(43, 22), (47, 2), (53, 18), (59, 59), (61, 30)]
        z0 = prod(p**m for p, m in data)
        conditions = []
        for p, m in data:
            slots = [rng.randrange(1, p) if rng.randrange(4) else 0 for _ in range(r)]
            beta, z = repeated_prime(p, m, slots, orders)
            fractions += beta.denominator != 1
            delta = [Q(0)]+[a*(z0//p**m) for a in z[1:]]
            # Mixed coefficients of log(1+delta).
            a = [Q(0)]*size
            for j in range(1, r+1):
                a = [x+Q((-1)**(j+1), j)*y for x, y in zip(a, cube_power(delta, j))]
            conditions.append((p, m, slots, a))
        a = [0]*size
        modulus = 1
        for p, m, slots, local in conditions:
            mod = p**(m+r)
            for i, x in enumerate(local):
                b = x.numerator*pow(x.denominator, -1, mod) % mod
                a[i] += modulus*((b-a[i])*pow(modulus, -1, mod) % mod)
            modulus *= mod
        # Mixed factorials cancel over Z. Reduce A per prime afterwards.
        z = [Q(z0)]+[Q(0)]*(size-1)
        for j in range(1, r+1):
            z = [x+y/factorial(j) for x, y in zip(z, cube_power(list(map(Q, a)), j))]
        assert all(x.denominator == 1 for x in z)
        for p, m, slots, local in conditions:
            # Avoid giant rational intermediates from unit factors and powers.
            mod = p**(m+r)
            value = [Q(p**m)]+[Q(int(x)*pow(z0//p**m, -1, mod) % mod) for x in z[1:]]
            for h in orders:
                unit = [Q(1)]+[Q(rng.randrange(11)) for _ in range(size-1)]
                f = cube_product(cube_power(value, h), unit)
                for j in range(1, r+1):
                    active = sum(bool(c) for c in slots[:j])
                    assert min(vp(x, p) for x in f[:1 << j]) == h*m-min(active, (h*m) % p)
                for i, x in enumerate(f):
                    j = i.bit_count()
                    expected = prod(h*m-k for k in range(j))*prod(
                        c for k, c in enumerate(slots) if (i >> k) & 1)
                    assert residue(p**j*x/f[0], p) == expected % p
                    count += 1
    assert fractions
    # The naive rule for m=6 fails after squaring at 11.
    beta, good = repeated_prime(11, 6, (1, 1, 1), (1, 2))
    _, naive = repeated_prime(11, 6, (1, 1, 1), (1,))
    assert beta == Q(1, 2)
    assert min(vp(x, 11) for x in cube_power(good, 2)) == 11
    assert min(vp(x, 11) for x in cube_power(naive, 2)) == 10
    for p in (2, 3, 5, 7, 11):
        for c in range(-p, p+1):
            y = [Q(1), Q(1, p), Q(p-1, p), Q(c, p)]
            assert vp(cube_power(y, p)[3], p) == -1
    return count, fractions


def derivative(f):
    g = {}
    for (i, j), a in f.items():
        # X^i Y^j, reducing Y²=X³+576 after each derivative.
        def accumulate(key, x):
            g[key] = g.get(key, 0)+x
        if not j:
            accumulate((i-1, 1), 2*i*a)
        else:
            accumulate((i+2, 0), (2*i+3)*a)
            accumulate((i-1, 0), 2*i*576*a)
    return {k: a for k, a in g.items() if a}


def orders(k, r):
    forms = [{(k, 0): Q(-2304)**(-1 if k == 3 else 1)}]
    for _ in range(r):
        forms.append(derivative(forms[-1]))
    # Compute the common base divisor directly from the monomial support.
    # At X=0, Y=±24 each individual derivative has a fixed parity in Y.
    assert all(len({j for i, j in f}) == 1 for f in forms)
    out = []
    for d in range(r+1):
        keys = set().union(*forms[:d+1])
        out.append(max(2*i+3*j for i, j in keys)-2*min(i for i, j in keys))
    return forms, out


def h(z):
    c = lcm(*(a.denominator for a in z))
    v = [abs(int(c*a)) for a in z]
    return log(max(v))-log(gcd(*v))


def invariant_heights(limit):
    powers, a = orders(3, 8)
    reciprocal, b = orders(-3, 8)
    assert a == [r+2*min(3, r) for r in range(9)]
    assert b == [2*r+min(6, r) for r in range(9)]
    z = None
    for n in range(1, limit+1):
        z = add(z, P)
        x, y = z
        L = h([Q(1), x])/2
        measured = []
        for seq in (powers, reciprocal):
            f = [sum(a*x**i*y**j for (i, j), a in u.items()) for u in seq]
            measured.append([h(f[:k+1])/L for k in range(len(f))])
        yield n, measured
    for v, target in zip(measured, (a, b)):
        assert all(abs(s-t) < 0.12 for s, t in zip(v, target))


def main():
    count = cubes()
    local = contacts()
    bits, fractions = crt_contacts()
    print(f"Simultaneous CRT: {bits} residues, {fractions} fractional exponents.")
    table = list(invariant_heights(32))
    print(f"Mixed variations: {count} cubes, {local} residue tests, {len(table)} orbit levels.")
    for seq in table[-1][1]:
        print("Measured at 32:", [round(i, 3) for i in seq])


if __name__ == "__main__":
    main()
