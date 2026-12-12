"""Finite checks of the additive comparison on b-Witt jets, b=p or p^2.

All arithmetic is exact, with p-adic comparisons modulo explicit powers of p.
Depth below means common divisibility of the *coordinates*. Divisibility in the
additive Witt group is a different test, also checked here.
"""

from collections import Counter
from functools import lru_cache
from math import comb, isqrt

from check_benchmarks import P, add, residue_rank, valuation


C = 576
PREC = 16
LENGTH = 8


@lru_cache(None)
def multiple(n):
    """Exact rational [n]P, with n nonzero."""
    if n < 0:
        x, y = multiple(-n)
        return x, -y
    if n == 1:
        return P
    half = multiple(n//2)
    point = add(half, half)
    return add(point, P) if n % 2 else point


def residue(r, modulus):
    return r.numerator * pow(r.denominator, -1, modulus) % modulus


def parameter(n, modulus):
    x, y = multiple(n)
    return residue(-x/y, modulus)


def formal_log(z, p):
    # With w=1/sqrt(X) signed at infinity, w=z*sqrt(1+C*w^6) and
    # dX/(2Y)=dw/sqrt(1+C*w^6). Lagrange inversion gives the series below.
    # The n-th term has valuation >= n-v_p(n) >= 3*n/4 for z in pZ_p.
    assert z % p == 0
    modulus = p**PREC
    result = 0
    for n in range(1, 2*PREC, 6):
        j, scale = n//6, p**valuation(n, p)
        power = pow(z, n, modulus*scale)
        assert power % scale == 0
        result += comb(3*j, j)*C**j*(power//scale)*pow(n//scale, -1, modulus)
    return result % modulus


def formal_sum(z1, z2, modulus):
    # Chord law in the chart z=-X/Y, w=-1/Y, w=z^3+C*w^3. The
    # divided-difference slope works even for a tangent or a zero input.
    def w(z):
        value = 0
        for _ in range(PREC):
            value = (z**3+C*value**3) % modulus
        assert not (value-z**3-C*value**3) % modulus
        return value

    u, v = w(z1), w(z2)
    slope = (z1*z1+z1*z2+z2*z2)*pow(1-C*(u*u+u*v+v*v), -1, modulus) % modulus
    intercept = (u-slope*z1) % modulus
    extra = 3*C*slope**2*intercept*pow(1+C*slope**3, -1, modulus)
    return (z1+z2+extra) % modulus


def formal_mul(n, z, modulus):
    value = 0
    if n < 0:
        n, z = -n, -z
    while n:
        if n % 2:
            value = formal_sum(value, z, modulus)
        n //= 2
        z = formal_sum(z, z, modulus)
    return value


def frobenius(p, trace):
    # alpha=h+k*zeta at a split prime. Select the embedding with alpha
    # divisible by p, then lift that root of T^2-trace*T+p.
    if p % 3 == 2:
        assert trace == 0
        return -p, 0, 0
    k = isqrt((4*p-trace**2)//3)
    h = (trace+k)//2
    assert 2*h-k == trace and h*h-h*k+k*k == p
    alpha = 0
    for i in range(1, PREC):
        mod = p**(i+1)
        alpha = (alpha-(alpha**2-trace*alpha+p)*pow(2*alpha-trace, -1, mod)) % mod
    mod = p**PREC
    root = (alpha-h)*pow(k, -1, mod) % mod
    assert valuation(alpha, p) == 1 and (root**2+root+1) % mod == 0
    return h, k, root


def difference_parameter(h, k, root, p):
    """Compute z(P-[alpha]P) by the group law, without the logarithm."""
    mod = p**PREC
    if not k:
        return parameter(1-h, mod)
    if h == 1:
        return root*parameter(-k, mod) % mod
    x, y = (residue(a, mod) for a in multiple(1-h))
    u, v = (residue(a, mod) for a in multiple(-k))
    u = u*root % mod
    # The summands reduce to opposites. Use the inverse slope so no
    # p-adic precision is lost in computing the destination at infinity.
    s = (u-x)*pow(v-y, -1, mod) % mod
    assert s % p == 0
    xx = (1-(x+u)*s*s) % mod
    yy = (x*s*s-xx-y*s**3) % mod
    assert (yy*yy-xx**3-C*s**6) % mod == 0
    return -s*xx*pow(yy, -1, mod) % mod


# The inert test uses the full unramified ring Z_p[zeta], written as pairs
# a+b*zeta. The split tests use its scalar subring (second component zero).
def power(pair, exponent, mod):
    x, y = pair
    if not y:
        return pow(x, exponent, mod), 0
    u, v = 1, 0
    while exponent:
        if exponent % 2:
            u, v = (u*x-v*y) % mod, (u*y+v*x-v*y) % mod
        x, y = (x*x-y*y) % mod, (2*x*y-y*y) % mod
        exponent //= 2
    return u, v


def ghost(coords, i, p, mod):
    b = p if p % 3 == 1 else p*p
    u, v = 0, 0
    for j, x in enumerate(coords[:i+1]):
        a, c = power(x, b**(i-j), mod)
        u, v = u+p**j*a, v+p**j*c
    return u % mod, v % mod


def decode(ghosts, p, mod):
    # At input precision p^N the i-th coordinate is determined mod p^(N-i).
    # Test the b-Frobenius Dwork criterion against triangular inversion.
    dwork = all((a-b) % p**i == 0 for i in range(1, len(ghosts))
                for a, b in zip(ghosts[i], ghosts[i-1]))
    coords = []
    for i, pair in enumerate(ghosts):
        prev = ghost(coords, i, p, mod)
        diff = tuple((a-b) % mod for a, b in zip(pair, prev))
        if any(t % p**i for t in diff):
            assert not dwork
            return None
        coords.append(tuple(t//p**i for t in diff))
        assert ghost(coords, i, p, mod) == pair
    assert dwork
    return coords


def check_additive(p):
    # Test integral and nonintegral ghost tuples, including inputs with
    # every ghost divisible by p whose quotients fail Dwork.
    mod = p**PREC
    if p % 3 == 2:
        # Over F_{p^2}, p-power Frobenius cannot replace the identity.
        assert power((0, 1), p, p) != (0, 1)
        assert power((0, 1), p*p, p) == (0, 1)
    coords = [(j*j+2, 2*j+1 if p % 3 == 2 else 0) for j in range(LENGTH)]
    ghosts = [ghost(coords, j, p, mod) for j in range(LENGTH)]
    assert decode(ghosts, p, mod) == coords
    for i in range(1, LENGTH):
        bad = ghosts[:i+1]
        u, v = bad[i]
        bad[i] = (u+p**(i-1)) % mod, v
        assert decode(bad, p, mod) is None
        scaled = [(p*a % mod, p*b % mod) for a, b in bad]
        assert decode(scaled, p, mod) is not None
        assert decode([(a//p, b//p) for a, b in scaled], p, mod//p) is None
    scaled = [(p*a % mod, p*b % mod) for a, b in ghosts]
    product = decode(scaled, p, mod)
    assert decode([(a//p, b//p) for a, b in scaled], p, mod//p) == coords
    for i in range(LENGTH):
        # Multiplication by p reduces to a shift, but its diagonal is p.
        expected = coords[i-1] if i else (0, 0)
        assert all((a-b) % p == 0 for a, b in zip(product[i], expected))
        changed = coords.copy()
        changed[i] = (coords[i][0]+1, coords[i][1])
        perturbed = [tuple(p*a % mod for a in ghost(changed, j, p, mod))
                     for j in range(i+1)]
        new = decode(perturbed, p, mod)
        assert new[:i] == product[:i]
        assert (new[i][0]-product[i][0]-p) % (mod//p**i) == 0


def moving_jet(p, cm, z, reading):
    # Elliptic ghosts Q_i=P+R_i, R_0=O. Move the i+1-st ghost by a
    # formal increment divisible by p^(i+1). Compute the comparison both
    # geometrically and from logarithms, then perturb one increment.
    h, k, root = cm
    mod = p**PREC
    alpha = (h+k*root) % mod

    def run(change):
        r, ghosts, increments = 0, [], []
        for i in range(LENGTH):
            increment = p**(i+1)*(3*i+2+int(i == change))
            next_r = formal_sum(r, increment, mod)
            image = formal_sum(formal_mul(h, r, mod), formal_mul(k, root*r % mod, mod), mod)
            diff = formal_sum(z, formal_sum(next_r, -image, mod), mod)
            log = formal_log(diff, p)
            assert (log-p*reading-formal_log(next_r, p)+alpha*formal_log(r, p)) % mod == 0
            ghosts.append((log//p, 0))
            increments.append(formal_log(next_r, p))
            r = next_r
        result = decode(ghosts, p, mod//p)
        assert result is not None
        # Recover every elliptic ghost logarithm relative to the initial
        # mark, using only the output coordinates and constant reading.
        relative = 0
        for i in range(LENGTH):
            g, _ = ghost(result, i, p, mod//p)
            relative = (alpha*relative + p*(g-reading)) % mod
            assert relative == increments[i]
        return result

    baseline = run(None)
    for i in range(LENGTH):
        changed = run(i)
        assert changed[:i] == baseline[:i]
        assert (changed[i][0]-baseline[i][0]) % p == 1


def check_mark(p):
    ys = Counter(y*y % p for y in range(p))
    n = 1+sum(ys[(x**3+C) % p] for x in range(p))
    assert n % p
    mod = p**PREC
    cm = frobenius(p, p+1-n)
    h, k, root = cm
    alpha = (h+k*root) % mod
    ell = formal_log(parameter(n, mod), p)*pow(n, -1, mod) % mod
    z = difference_parameter(h, k, root, p)
    depth = valuation(ell, p)-1
    assert depth == int(p == 181)
    if p in (163, 181):
        assert residue_rank(p) == 21
    if p == 181:
        assert ell//p**2 % p == 150
    for a in range(7):
        # Multiply the actual formal difference by p, independently of
        # the linear prediction for the logarithm of [p^a]P.
        log = formal_log(z, p)
        assert (log-p**a*(1-alpha)*ell) % mod == 0
        y = log//p
        assert valuation(y, p) == depth+a
        coords = decode([(y, 0)]*LENGTH, p, mod//p)
        assert coords is not None
        visible = next(i for i, (x, _) in enumerate(coords) if x % p)
        assert visible == depth+a
        assert coords[visible][0] % p == y//p**visible % p
        # In contrast, additive divisibility is independent of the length.
        unit = y//p**visible
        assert decode([(unit, 0)]*LENGTH, p, mod//p**(visible+1)) is not None
        for m in range(1, LENGTH+1):
            actual = min(valuation(x, p) if x else PREC-i-1
                         for i, (x, _) in enumerate(coords[:m]))
            assert actual == max(0, depth+a-(m-1))
        if not a:
            moving_jet(p, cm, z, y)
            if p in (5, 163, 181):
                rank = residue_rank(p)
                value = rank*y % (mod//p)
                first = decode([(value, 0)]*2, p, mod//p)
                digits = tuple(entry[0] % p for entry in first)
                assert digits == {5: (4, 1), 163: (23, 60), 181: (0, 73)}[p]
                print(f"p={p}, [{rank}]P has Witt coordinates {digits} mod p.")
            print(f"p={p}, #E={n}, first nonzero coordinate mod p: "
                  f"x_{visible}={coords[visible][0] % p}.")
        z = formal_mul(p, z, mod)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    for prime in (5, 7, 163, 181):
        check_mark(prime)
        check_additive(prime)
    print("Checked 224 prefix depths, moving elliptic ghosts and additive Witt tests.")
