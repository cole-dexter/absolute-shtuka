"""Optional SageMath check. Run sage -python scripts/verify_ideal_mass.py.

Test the finite ideal and label identities in CM-CUTOFF.md and IDEAL-MASS.md.
Exact denominator ideals avoid factoring large coordinates. Independently
test their local exponents using the original rational point and reduction.
This checks finite identities only, not the asymptotic error estimates.
"""
from itertools import combinations
from math import isqrt, prod

from sage.all import CyclotomicField, EllipticCurve, GF, QQ, ZZ, divisors, prime_range


if not __debug__:
    raise SystemExit("Run without -O so the arithmetic assertions are active.")

K = CyclotomicField(3)
zeta = K.gen()
lam = 1 - zeta
unit = K.ideal(1)
bad = K.primes_above(6)
b = 576
E = EllipticCurve(K, [0, b])
quotient = EllipticCurve(K, [0, -27*b])
P = E(-QQ(15)/4, QQ(183)/8)
T = E(0, 24)
marks = (E(0), T, -T)  # Multiples of T, in label order infinity, 0, 1.


def phi(R):
    x, y = R[0], R[1]
    return quotient(x + 4*b/x**2, y*(1 - 8*b/x**3))


Q = phi(P)


def rotate(R, root):
    return R if R.is_zero() else R.curve()(root*R[0], R[1])


def cm(alpha, R, root=zeta):
    a, c = map(ZZ, alpha.list())
    return a*R + c*rotate(R, root)


def good_poles(R):
    """At a pole, x and y have respective orders -2e and -3e."""
    dx = R[0].denominator_ideal()
    depth = R[1].denominator_ideal() / dx
    assert depth.is_integral() and depth**2 == dx
    for place in bad:
        depth /= place**depth.valuation(place)
    return depth


def pole_ideals(alpha):
    R = cm(alpha, P)
    S = cm(alpha, Q)
    assert phi(R) == S
    image = cm(lam, R)
    assert quotient(lam**2*image[0], lam**3*image[1]) == S
    parts = [good_poles(R - mark) for mark in marks]
    assert prod(parts, start=unit) == good_poles(S)
    return parts


def corrected_depths(I, parts):
    depths = parts.copy()
    # Only remove a return factor at the place actually seeing a pole.
    for place, exponent in I.factor():
        for j, depth in enumerate(depths):
            if place.divides(depth):
                assert depth.valuation(place) > exponent
                depths[j] /= place**exponent
    return depths


def invert(I, generators, depths):
    """Ideal Möbius inversion, transporting labels by the generator ratio."""
    new = [unit]*3
    primes = [place for place, _ in I.factor()]
    for size in range(len(primes) + 1):
        for subset in combinations(primes, size):
            J = I / prod(subset, start=unit)
            # zeta acts trivially on B, so a+c*zeta acts by a+c mod 3.
            scalar = ZZ(sum((generators[I]/generators[J]).list())) % 3
            for j, depth in enumerate(depths[J]):
                new[scalar*j % 3] *= depth**((-1)**size)
    return new


def annihilator(R, root, n):
    """Find the first h with [h*zeta]R in <R> by finite group arithmetic."""
    cyclic = {}
    point = R.curve()(0)
    for i in range(n):
        cyclic[point] = i
        point += R
    rotated = rotate(R, root)
    for h in divisors(n):
        target = h*rotated
        if target in cyclic:
            I = K.ideal(n, h*zeta - cyclic[target])
            assert I.norm() == n*h and I.smallest_integer() == n
            return I, h
    raise AssertionError("the order should kill the rotated point")


def local_data(p):
    """Compute r, label and log depth directly on E, independently of Q."""
    curve = EllipticCurve(GF(p), [0, b])
    point = curve(QQ(P[0]), QQ(P[1]))
    torsion = curve(0, 24)
    N, m = curve.cardinality(), point.order()
    assert N % p and N % m == 0
    r = m
    if m % 3 == 0 and (m//3)*point in (torsion, -torsion):
        r = m//3
    label = (curve(0), torsion, -torsion).index(r*point)
    rational = EllipticCurve(QQ, [0, b])
    multiple = N*rational(QQ(P[0]), QQ(P[1]))
    depth = (-multiple[0]/multiple[1]).valuation(p)
    assert depth >= 1
    if p == 181:
        assert (r, label, depth) == (21, 2, 2)
    return m, r, label, depth


def check_place(place, p, data, generators, poles, new):
    m, r, label, depth = data
    field = place.residue_field()
    reduce = field.reduction_map()
    root = reduce(zeta)
    curve = EllipticCurve(field, [0, b])
    point = curve(reduce(P[0]), reduce(P[1]))
    torsion = curve(0, 24)
    labels = (curve(0), torsion, -torsion)
    target = EllipticCurve(field, [0, -27*b])
    q = target(0) if p == 5 else target(reduce(Q[0]), reduce(Q[1]))
    assert q.order() == r and r*point == labels[label]
    A, _ = annihilator(point, root, m)
    I, h = annihilator(q, root, r)
    assert I == A / (A + K.ideal(lam))
    if p % 3 == 1:
        assert (p - 1) % h == 0 and curve.cardinality() % (r*h) == 0
    else:
        assert I == K.ideal(r) and (p + 1) % (3*r) == 0
    if r % 3 == 0:
        assert (label == 0) == (r % (3*h) == 0)
    if p == 181:
        assert I.norm() == 63 and I in generators

    for J, alpha in generators.items():
        expected = [0, 0, 0]
        if J.norm() % I.norm() == 0 and I.divides(J):
            index = labels.index(cm(alpha, point, root))
            expected[index] = depth + J.valuation(place)
            if I == J:
                scalar = ZZ(sum((K(r)/alpha).list())) % 3
                assert scalar*index % 3 == label
        # The inexpensive norm test skips places away from the support.
        raw = [D.valuation(place) if D.norm() % p == 0 else 0 for D in poles[J]]
        primitive = [D.valuation(place) if D.norm() % p == 0 else 0 for D in new[J]]
        assert raw == expected
        assert primitive == (expected if I == J else [0]*3)


def check_rational_ranks(limit, generators, new):
    """Recombine all new ideals of each exponent and compare with t(nP)."""
    previous = ZZ(6)
    for n in range(1, limit + 1):
        combined = [unit]*3
        for I, alpha in generators.items():
            if I.smallest_integer() == n:
                scalar = ZZ(sum((K(n)/alpha).list())) % 3
                for j, part in enumerate(new[I]):
                    combined[scalar*j % 3] *= part

        t = (1 - QQ((n*P)[1])/24)/2
        a, c = t.numerator(), t.denominator()
        for j, entry in enumerate((c, a, c-a)):
            fresh = abs(entry)
            # Strip 2, 3 and all occurrences of previously seen primes.
            while (common := fresh.gcd(previous)) > 1:
                fresh //= common
            assert K.ideal(fresh) == combined[j]**3
        previous *= abs(a*(c-a)*c)
    print(f"Recombined all three rational labels for ranks 1 through {limit}.")


def main():
    bound = 144
    ideals = K.ideals_of_bdd_norm(bound)
    generators = {I: I.gens_reduced()[0] for group in ideals.values() for I in group}
    poles = {I: pole_ideals(alpha) for I, alpha in generators.items()}
    depths = {I: corrected_depths(I, parts) for I, parts in poles.items()}
    new = {I: invert(I, generators, depths) for I in generators}
    seen = unit
    for I, parts in new.items():
        if K.ideal(lam).divides(I):
            assert parts[0] == unit
        for part in parts:
            assert part.is_integral() and part.is_coprime(seen)
            seen *= part
    print(f"Verified labelled ideal inversion for {len(new)} ideals of norm <= {bound}.")
    # Every ideal of exponent n divides (n), so its norm is at most n^2.
    check_rational_ranks(isqrt(bound), generators, new)

    primes = prime_range(5, 200)
    places = 0
    for p in primes:
        data = local_data(p)
        for place in K.primes_above(p):
            check_place(place, p, data, generators, poles, new)
            places += 1
    print(f"Verified {places} places over {len(primes)} primes, including both over 181.")


if __name__ == "__main__":
    main()
