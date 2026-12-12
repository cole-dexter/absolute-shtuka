"""Finite checks of the three restricted benchmarks and the marked orbit."""
from fractions import Fraction as Q
from math import gcd, isqrt, prod


def prime_support(n):
    """Trial division for the small inputs in the index and sieve checks."""
    factors = []
    for p in range(2, isqrt(n)+1):
        if n % p == 0:
            factors.append(p)
            while n % p == 0:
                n //= p
    if n > 1:
        factors.append(n)
    return factors


def radical(n):
    return prod(prime_support(n))


def projected_size(m):
    return m // radical(m) * prod(
        p - (0 if p == 3 else 1 if p % 3 == 1 else -1) for p in prime_support(m)
    ) // (3 if m % 3 == 0 else 1)


def check_cm_images():
    # Enumerate a / conjugate(a) in Z[zeta]/m, a a unit in the CM image.
    for m in range(1, 100):
        ratios = set()
        for x in range(m):
            for y in range(m):
                if m % 3 == 0 and (x % 3, y % 3) != (1, 0):
                    continue
                norm = x*x-x*y+y*y
                if gcd(norm, m) != 1:
                    continue
                inv = pow(norm, -1, m)
                ratios.add(((x*x-y*y)*inv % m, (2*x*y-y*y)*inv % m))
        assert len(ratios) == projected_size(m)
    assert [projected_size(m) for m in (2, 3, 7, 9, 91, 1729)] == [3, 1, 6, 3, 72, 1296]
    print("CM ratio images verified modulo 1 through 99.")


def check_szpiro():
    count = 0
    for r in range(1, 502, 2):
        factors = (r, 2*r-1, 2*r+1, 4*r*r+1)
        if any(radical(x) != x for x in factors):
            continue
        q = prod(factors)
        a, b, c = (4*r*r-1)**2, (4*r)**2, (4*r*r+1)**2
        m = 2*q*q
        assert a+b == c and gcd(a,b) == 1 and a*b*c == 16*q*q
        assert Q(a*b,c*c) == m*Q(2,c)**3
        primes = {2}
        for x in factors:
            for p in prime_support(x):
                assert p not in primes
                primes.add(p)
        assert 3 in primes
        conductor = prod(primes)**2
        assert conductor == 2*m and 16*27*m**4 == 27*conductor**4
        count += 1
    assert count > 0
    print(f"Sharp slope four: {count} qualifying odd r through 501.")


def check_form_masses():
    from math import gamma, pi
    masses = []
    for k in range(3):
        a = (k+1)/8
        masses.append(pi*gamma(a)*gamma(0.5-a)/(2*gamma(1-a)*gamma(0.5+a)))
    assert abs(masses[0]-masses[2]) < 1e-12
    assert masses[1] < 15 < masses[0]
    print("Genus-two quadratic differential masses:", [round(m, 6) for m in masses])


def check_gap_constants():
    # log(2) > 2/3 by the first term of twice the atanh(1/3) series.
    assert 18*Q(2,3)-Q(48,5) > 1
    assert 36*81*2**38 < 2**50 and 6**5 < 2**13
    assert 2**70 >= 9*2**63 and 2**70 >= 12*18**4
    # Disjoint ordered pairs in the ramified clusters including one image.
    for e in range(1, 1001):
        assert e*(e-1)+2*e == e*(e+1)


P = (Q(-15,4), Q(183,8))


def add(a, b, p=None):
    """Affine chord law on Y² = X³ + 576, exact or modulo a good prime."""
    if a is None:
        return b
    if b is None:
        return a
    x, y = a
    z, w = b
    if x == z:
        if y != w or y == 0:
            return None
        u, v = 3*x*x, 2*y
    else:
        u, v = w-y, z-x
    slope = u/v if p is None else u*pow(v, -1, p) % p
    X = slope*slope-x-z
    Y = slope*(x-X)-y
    if p is not None:
        return X % p, Y % p
    assert Y*Y == X**3+576
    return X, Y


def residue_rank(p):
    point = tuple(x.numerator*pow(x.denominator, -1, p) % p for x in P)
    q = None
    for r in range(1, p+2+isqrt(4*p)):
        q = add(q, point, p)
        if q is None or q[0] == 0:
            return r
    raise AssertionError("No contact within Hasse's bound")


def valuation(x, p):
    assert x
    v = 0
    while x % p == 0:
        v += 1
        x //= p
    return v


def exact_cube_root(n):
    x = 1 << ((n.bit_length()+2)//3)
    while True:
        y = (2*x + n//(x*x))//3
        if y >= x:
            assert x**3 == n
            return x
        x = y


def strip(n, primes):
    """Remove all powers of primes occurring in primes, without factoring it."""
    common = gcd(n, primes)
    while common > 1:
        n //= common
        common = gcd(n, common)
    return n


def push_index(i, multiplier):
    # At a good prime 0, 1, infinity lift to the points T, -T, O of order dividing 3.
    return ((i+1)*multiplier-1) % 3


def primitive_parts(triples):
    from math import log
    rows, old = [], []
    for n, triple in enumerate(triples, 1):
        full = [exact_cube_root(strip(abs(x), 6)) for x in triple]
        previous = prod(prod(old[d-1]) for d in range(1,n) if n % d == 0)
        new = [strip(x, previous) for x in full]
        assert all(gcd(prod(row), prod(new)) == 1 for row in old)
        old.append(new)

        # Rebuild every good prime power, including the extra v_p(n) on returns.
        rebuilt = [1,1,1]
        for d, entries in enumerate(old, 1):
            if n % d:
                continue
            for i, entry in enumerate(entries):
                extra = n//strip(n, entry)
                rebuilt[push_index(i, n//d)] *= entry*extra
        assert rebuilt == full
        if n == 21:
            assert valuation(triple[1],181) == 6 and valuation(new[1],181) == 2
        rows.append([round(log(x), 8) for x in new])
    return rows


def check_or_write_rows(rows, write):
    import json
    from pathlib import Path
    path = Path(__file__).resolve().parents[1]/'docs'/'orbit-data.js'
    prefix = 'export const orbitWeights = '
    if write:
        body = ',\n'.join('  '+json.dumps(row) for row in rows)
        path.write_text('// Generated by python3 scripts/check_benchmarks.py --write-data\n'
                        + prefix + '[\n' + body + '\n];\n', encoding='utf-8')
    data = json.loads(path.read_text(encoding='utf-8').split(prefix)[1].strip().rstrip(';'))
    assert len(data) == len(rows)
    for expected, stored in zip(rows, data):
        assert len(stored) == 3 and all(abs(x-y) < 2e-8 for x,y in zip(expected,stored))
    print("Verified exact primitive products and the viewer's 60 rows of logarithmic weights.")



def check_orbit(write=False):
    mark = None
    products, triples = [], []
    for n in range(1, 61):
        mark = add(mark, P)
        t = (1-mark[1]/24)/2
        a, c = t.numerator, t.denominator
        b = c-a
        u = -mark[0]/24
        assert t*(1-t) == 6*u**3
        assert (c*u).denominator == 1 and a*b*c == 6*int(c*u)**3
        products.append(abs(a*b*c))
        triples.append((a,b,c))
        if n == 1:
            assert t == Q(3,128)
        if n == 2:
            print(f"At 2P, t={t}, |abc|={products[-1]}.")
    check_or_write_rows(primitive_parts(triples), write)
    hits = 0
    for p in range(5, 350):
        if prime_support(p) != [p]:
            continue
        rank = residue_rank(p)
        assert rank % p
        if rank > len(products):
            assert all(a % p for a in products)
            continue
        first = valuation(products[rank-1], p)
        assert first >= 3 and first % 3 == 0
        for n, a in enumerate(products, start=1):
            expected = first+3*valuation(n,p) if n % rank == 0 else 0
            assert valuation(a,p) == expected, (p,n)
            hits += expected > 0
    print(f"{hits} contact depths verified across multiples 1–60 and primes 5–349.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the exact checks are enabled.")
    check_cm_images()
    check_szpiro()
    check_gap_constants()
    check_form_masses()
    import sys
    check_orbit("--write-data" in sys.argv[1:])
