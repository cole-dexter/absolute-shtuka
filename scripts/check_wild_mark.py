"""Finite affine actions for WILD-MARK.md and CYCLIC-JUMP.md.

Inputs are the CM inertia groups. This checks deductions from the groups,
without constructing the number fields or testing the height asymptotic.
"""
from fractions import Fraction
from itertools import product
from math import gcd


def orbit_sizes(elements, generators):
    unseen = set(elements)
    sizes = []
    while unseen:
        orbit = [unseen.pop()]
        for x in orbit:
            for g in generators:
                y = g(x)
                if y in unseen:
                    unseen.remove(y)
                    orbit.append(y)
        sizes.append(len(orbit))
    return sorted(sizes)


def check_disk(p, j, k):
    """Enumerate the affine action on the formal factor modulo p^j."""
    f = 1 if p % 3 == 1 else 2
    B, m, s = p**f, p**j, min(j, k)
    points = list(product(range(m), repeat=f))
    unit_vectors = [x for x in product(range(p), repeat=f) if any(x)]
    basis = [tuple(int(i == l) for i in range(f)) for l in range(f)]

    def multiply(x, w):
        if f == 1:
            return (x[0]*w[0] % m,)
        a, b = x
        c, d = w
        return ((a*c-b*d) % m, (a*d+b*c-b*d) % m)

    def translate(x, v):
        return tuple((a+p**k*b) % m for a, b in zip(x, v))

    wild = [lambda x, v=v: translate(x, v) for v in basis]
    for v in basis:
        u = tuple(a+p*b for a, b in zip(basis[0], v))
        wild.append(lambda x, u=u: multiply(x, u))
    full = wild + [lambda x, w=w: multiply(x, w) for w in unit_vectors]
    orbits = orbit_sizes(points, full)
    assert orbits == sorted([B**(j-s)] + [(B-1)*B**(j-a) for a in range(1, s+1)])
    assert gcd(*orbits) == B**(j-s)
    sizes = orbit_sizes(points, wild)
    assert gcd(*sizes) == B**(j-s)
    assert (1 in sizes) == (j <= k)
    return len(points)


def check_jump(p, k, h):
    """Test the cyclic choice against the two rational Tate coordinates."""
    j, B = k+h, p if p % 3 == 1 else p*p
    # The two split inertia directions, or the full inert plane.
    directions = [(1, 0), (0, 1)] if B == p else [None]
    order = p**h
    levels = []
    for v in directions:
        # C translates in the first coordinate. Intersect with the
        # inertia direction and project to every smaller fiber.
        inside = [a for a in range(order) if v is None or a*v[1] % order == 0]
        last = max(i for i in range(j+1) if all(a*p**k % p**i == 0 for a in inside))
        assert len(inside) == p**(j-last)
        levels.append(last)
    assert j - Fraction(sum(levels), len(levels)) == Fraction(h, len(directions))
    for b in (2, 3, 5):
        t = b*j
        # Sum conductor exponents with their exact character counts.
        v = Fraction(sum(2*(B-1)*B**(2*i-2) for i in range(1, h+1)),
                     B**h*(B-1)*B**(t-1))
        assert v == Fraction(2*(B**(2*h)-1), (B**2-1)*B**(t+h-1))
        assert 0 < v <= Fraction(3, B**b)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Enable assertions to check the group actions.")
    total = sum(check_disk(p, j, k) for p in (5, 7, 13)
                for j in (1, 2, 3) for k in range(j+1))
    jumps = list(product((5, 7, 11, 13, 163, 181), range(4), (1, 2)))
    for case in jumps:
        check_jump(*case)
    print(f"Wild and full inertia orbits on {total} elements, {len(jumps)} cyclic jumps passed.")
