"""Finite checks for the rank lattice, local interactions and Selberg weights."""
from fractions import Fraction
from math import gcd, isqrt, prod

from check_benchmarks import P, add, prime_support, residue_rank, valuation
from check_fixed_orbit import quotient


def times(point, n, q):
    """The chord law is the same on both curves because the linear term vanishes."""
    result = None
    while n:
        if n & 1:
            result = add(result, point, q)
        point = add(point, point, q)
        n //= 2
    return result


def split_test(q, n):
    # Count the group over F_q without using CM.
    roots = [[] for _ in range(q)]
    for y in range(q):
        roots[y*y % q].append(y)
    card = 1 + sum(len(roots[(x**3+576) % q]) for x in range(q))
    assert card % (3*n) == 0
    # Recover pi = a+b*zeta with pi = 0 in the residue field.
    trace = q+1-card
    b = isqrt((4*q-trace*trace)//3)
    a = (trace+b)//2
    assert a*a-a*b+b*b == q and 2*a-b == trace
    zeta = -a*pow(b, -1, q) % q
    assert (zeta*zeta+zeta+1) % q == 0
    x, y = (u.numerator*pow(u.denominator, -1, q) % q for u in quotient(P))
    point, rotated = (x, y), (x*zeta % q, y)
    assert (y*y-x**3+27*576) % q == 0

    # Compute [O Q : Z Q] by finding the first return of [i*zeta]Q to Z Q.
    orbit = set()
    value = None
    for _ in range(n):
        orbit.add(value)
        value = add(value, point, q)
    assert len(orbit) == n and value is None
    for h in range(1, n+1):
        value = add(value, rotated, q)
        if value in orbit:
            break
    else:
        raise AssertionError("No return")
    norm = n*h
    assert n % h == 0 and card % (3*norm) == 0 and (q-1) % h == 0
    assert add(times(point, (a-1) % n, q), times(rotated, b, q), q) is None
    full = gcd(a-1, b)
    # For primes with nontrivial full torsion check all residue points directly.
    if full > 1:
        assert card % (full*full) == 0
        for x in range(q):
            for y in roots[(x**3+576) % q]:
                assert times((x, y), card//full, q) is None
    for p in prime_support(q-1):
        if p >= 5:
            assert valuation(full, p) == min(valuation(q-1, p), valuation(card, p)//2)
    if q == 1801:
        # This example tests two full layers without imposing a common rank.
        assert (card, full) == (1875, 25)
        assert sum(times((x, y), 25, q) is None for x in range(q)
                   for y in roots[(x**3+576) % q]) == 25**2-1
    return norm, card, full


def check_rank_lattice():
    ranks = {}
    split = hits = 0
    for q in range(5, 4097, 2):
        if prime_support(q) != [q]:
            continue
        n = residue_rank(q)
        assert 1 <= n < q
        if q % 3 == 1:
            norm, card, full = split_test(q, n)
            split += 1
            if n % 3 == 0:
                point = tuple(u.numerator*pow(u.denominator, -1, q) % q for u in P)
                infinity = times(point, n, q) is None
                assert infinity == ((n*n//norm) % 3 == 0)
        else:
            assert (q+1) % (3*n) == 0
            norm, card, full = n, q+1, q+1
        for p in ranks.setdefault(n, []):
            h = valuation(full, p)
            if h:
                hits += 1
                g = 2 if q % 3 == 1 else 1
                assert card % (3*norm*p**(g*h)) == 0
                assert h == 1 or q > p*p
        ranks[n].append(q)
    assert ranks[2] == [11, 23, 61, 131]
    assert hits >= 1
    print(f"Checked {split} split Frobenius elements and {hits} same-rank pair(s) with full torsion through 4096.")


def check_weights():
    # Model the prime ideals by distinct indices and their norms. Both primes
    # above 7, 13 and 19 occur, along with the inert and ramified factors.
    norms = (3, 4, 7, 7, 13, 13, 19, 19, 25, 121)
    for modulus in (0, 1, 4, 7, 45):
        for cutoff in (6, 17, 50, 125):
            def size(mask, shift=0):
                return prod(q-shift for i, q in enumerate(norms) if mask >> i & 1)

            ideals = [d for d in range(1 << len(norms))
                      if d & modulus == 0 and size(d) <= cutoff]
            phi = {d: size(d, 1) for d in ideals}
            total = sum(Fraction(1, v) for v in phi.values())
            weights = {}
            for d in reversed(ideals):
                coefficient = (-1)**d.bit_count() / (total*phi[d])
                for m, w in weights.items():
                    if m & d == d:
                        coefficient -= w/size(m)
                weights[d] = coefficient*size(d)
                assert abs(weights[d])*phi[d] <= size(d)
            assert weights[0] == 1
            main = sum(weights[d]*weights[e]/size(d | e) for d in ideals for e in ideals)
            assert total*main == 1
    print("Selberg main term and weight bounds verified for 20 ideal sets.")


def check_adaptive_levels():
    """Work with (1) of COMPOSITE-SELMER, allowing every permitted loss."""
    def possible(k, h, cap):
        level = h+cap
        s = min(k, level)
        return range(s-max(0, s+h-level), s+1)

    cases = 0
    for k in range(129):
        for h in range(33):
            cap = 1
            while True:
                readings = possible(k, h, cap)
                assert all(min(cap, b) == min(cap, k) for b in readings)
                if cap > k:
                    assert list(readings) == [k]
                    break
                assert min(readings) >= cap
                cap *= 2
                assert cap <= 2*k
            assert cap <= max(1, 2*k)
            cases += 1
    print(f"Checked all admissible readings of the adaptive test in {cases} depth pairs.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check_rank_lattice()
    check_weights()
    check_adaptive_levels()
