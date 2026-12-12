"""Exact checks for ALL-LAYERS.md. Standard library, Python 3.9+."""
from fractions import Fraction
from itertools import product
from math import gcd, isqrt, prod


def norm(a, b):
    """Norm of a + b*zeta, zeta^2 + zeta + 1 = 0."""
    return a*a - a*b + b*b


def multiply(u, v):
    a, b = u
    x, y = v
    return a*x - b*y, a*y + b*x - b*y


def quotient(u, v):
    a, b = v
    x, y = multiply(u, (a-b, -b))
    d = norm(a, b)
    assert x % d == y % d == 0
    return x//d, y//d


def plus(P, Q, p):
    """Chord law for either short cubic with vanishing linear coefficient."""
    if P is None or Q is None:
        return P if Q is None else Q
    x, y = P
    z, w = Q
    if x == z:
        if (y+w) % p == 0:
            return None
        slope = 3*x*x * pow(2*y, -1, p) % p
    else:
        slope = (w-y)*pow(z-x, -1, p) % p
    u = (slope*slope-x-z) % p
    return u, (slope*(x-u)-y) % p


def check_contacts(limit=4096):
    # Enumerate generators by norm without factoring the annihilator ideal.
    bound = isqrt(4*limit//3)
    generators = {}
    for a, b in product(range(-bound, bound+1), repeat=2):
        d = norm(a, b)
        if d <= limit and gcd(a, b) == 1:
            generators.setdefault(d, []).append((a, b))

    split = inert = primitive = 0
    for p in range(7, limit+1, 2):
        if any(p % i == 0 for i in range(3, isqrt(p)+1, 2)):
            continue
        x = -15*pow(4, -1, p) % p
        y = 183*pow(8, -1, p) % p
        # Quotient by the three boundary points.
        Q = ((x**3 + 4*576)*pow(x, -2, p) % p,
             y*(x**3 - 8*576)*pow(x, -3, p) % p)
        assert (Q[1]**2-Q[0]**3+27*576) % p == 0
        orbit = {None: 0}
        R = Q
        while R is not None:
            assert R not in orbit
            orbit[R] = len(orbit)
            R = plus(R, Q, p)
        n = len(orbit)
        assert 1 < n < p
        if p % 3 == 2:
            assert (p+1) % (3*n) == 0
            inert += 1
            continue

        # Choose a CM orientation independently of the group order.
        zeta = next(t for t in range(2, p) if (t*t+t+1) % p == 0)
        Z = (Q[0]*zeta % p, Q[1])
        R = Z
        h = 1
        while R not in orbit:
            R = plus(R, Z, p)
            h += 1
        assert n % h == 0
        d = n//h
        # a*h*Q + b*h*zeta*Q vanishes exactly when the following
        # integer combination of two indices is zero modulo n.
        J = [(a, b) for a, b in generators[d]
             if (a*h + b*orbit[R]) % n == 0]
        assert len(J) == 6
        primitive += int(d > 1)

        # Count the original curve rather than using the CM trace formula.
        squares = {i*i % p for i in range(1, p)}
        trace = 0
        for i in range(p):
            rhs = (i**3 + 576) % p
            if rhs:
                trace += -1 if rhs in squares else 1
        candidates = [(a, b) for a, b in generators[p]
                      if 2*a-b == trace and (a+b*zeta) % p == 0]
        assert len(candidates) == 1
        a, b = candidates[0]
        assert (a-1) % h == b % h == 0
        beta = ((a-1)//h, b//h)
        assert beta[1] and 1+h*(2*beta[0]-beta[1])+h*h*norm(*beta) == p
        for alpha in J:
            z = quotient(beta, alpha)
            assert multiply(alpha, z) == beta
            assert 0 < norm(*z) * (n*h) <= 4*p
        if p == 181:
            assert n == 21
            print(f"p=181: n={n}, h={h}, d={d}, NI={n*h}, beta={beta}.")
        split += 1
    print(f"First ranks at 7..{limit}: {split} split ({primitive} with d>1), "
          f"{inert} inert. All norm and rank tests passed.")


def check_sieves():
    # Use z=zeta, h=1 and beta=zeta for local tests. In the lattice
    # variable, evaluate the norms directly in the Eisenstein basis.
    primes = (7, 13, 19)
    u = Fraction(1, 3)
    for dimension in (1, 2):
        densities = []
        for q in primes:
            counts = [0, 0]
            for vec in product(range(q), repeat=dimension):
                if dimension == 1:
                    h = vec[0]
                    primary = norm(1, h) % q == 0
                    secondary = h == 0
                else:
                    a, b = multiply(vec, (0, 1))
                    primary = norm(1+a, b) % q == 0
                    secondary = norm(*vec) % q == 0
                counts[0] += int(primary)
                counts[1] += int(primary or secondary)
            expected = (2, 3) if dimension == 1 else (2*q-1, 4*q-4)
            assert tuple(counts) == expected
            densities.append([Fraction(c, q**dimension) for c in counts])

        rho = [u*d[0]+(1-u)*d[1] for d in densities]
        # Work with a non-product level and compute the mean of the
        # squared divisor sum over all random sieve decisions exactly.
        for level in (20, 100, 150, 300, 2000):
            def value(mask, factors):
                return prod((q for i, q in enumerate(factors) if mask >> i & 1),
                            start=Fraction(1))

            masks = [m for m in range(1 << len(primes)) if value(m, primes) <= level]
            g = [r/(1-r) for r in rho]
            G = sum(value(m, g) for m in masks)
            weights = {}
            for m in reversed(masks):
                mu = (-1)**bin(m).count("1")
                correction = sum(w*value(l, rho) for l, w in weights.items()
                                 if m & l == m)
                weights[m] = (mu*value(m, g)/G-correction)/value(m, rho)
                assert abs(weights[m]) <= value(m, primes)
            assert weights[0] == 1
            mean = 0
            for flags in product((0, 1), repeat=len(primes)):
                probability = prod((1-u if flag else u) for flag in flags)
                local = [d[flag] for flag, d in zip(flags, densities)]
                mean += probability * sum(weights[m]*weights[l]*value(m | l, local)
                                          for m in masks for l in masks)
            assert mean == 1/G
    print("Randomized residue counts and all 10 Selberg main terms verified exactly.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check_contacts()
    check_sieves()
