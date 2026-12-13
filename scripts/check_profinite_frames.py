"""Finite tests of the 3-primary frames of the units 2 and 3 over Z[1/6]."""
from fractions import Fraction
from math import gcd, isqrt, lcm

from check_benchmarks import P, add


PAIRS = ((1, 0), (0, 1), (3, 0), (3, 6))


def part(n):
    """Largest power of 3 dividing a positive integer."""
    assert n > 0
    k = 1
    while n % (3*k) == 0:
        k *= 3
    return k


def exponent(x, k):
    # Test integral and nonintegral rational exponents in Z_3.
    return x.numerator * pow(x.denominator, -1, k) % k


def primary(p, m, a, b):
    """Project to the 3-part modulo p, then take the Teichmüller lift."""
    k = part(p-1)
    if k == 1:
        return 1
    h = (p-1)//k
    t = pow(2, exponent(a, k), p)*pow(3, exponent(b, k), p) % p
    u = pow(t, h*pow(h, -1, k), p)
    return pow(u, p**(m-1), p**m)


def common_exponents(places, a, b):
    """One integral pair A,B with 2^A 3^B matching all requested places."""
    K = H = 1
    for p, m in places:
        k = part(p-1)
        K = lcm(K, k)
        H = lcm(H, (p-1)//k * p**(m-1))
    assert gcd(H, K) == 1
    return tuple(H*(exponent(x, K)*pow(H, -1, K) % K) for x in (a, b))


def check_compatibility():
    primes = (5, 7, 11, 13, 19, 37, 73, 109, 163, 181, 487, 1459)
    assert all(all(p % i for i in range(2, isqrt(p)+1)) for p in primes)
    assert primary(7, 1, 1, 0) == 2
    assert common_exponents([(5, 1), (7, 1), (11, 1)], 1, 0) == (40, 0)
    assert [pow(2, 40, p) for p in (5, 7, 11)] == [1, 2, 1]
    systems = [[(p, m) for p in primes] for m in range(1, 6)]
    systems.append([(p, 1+i % 5) for i, p in enumerate(primes)])
    pairs = PAIRS + ((Fraction(-1, 2), Fraction(4, 5)), (-2, 9))
    for a, b in pairs:
        for places in systems:
            A, B = common_exponents(places, a, b)
            for p, m in places:
                q, k = p**m, part(p-1)
                u = primary(p, m, a, b)
                assert pow(2, A, q)*pow(3, B, q) % q == u
                assert pow(u, k, q) == 1
                assert primary(p, m+1, a, b) % q == u
                assert primary(p, m, a+k, b-2*k) == u
                if p % 3 == 2:
                    assert u == 1
    print(f"Matched a single unit in each of {len(pairs)*len(systems)} tests on {len(primes)} primes.")


def check_mark():
    # In the order-three residue class of P, pick a multiple k == 1 mod 3
    # with k matching the primary scalar modulo 7^m. This gives the point
    # modulo 7^(m+1) since 3P lies in the first formal disk.
    def reduce_point(point, modulus):
        return tuple(t.numerator*pow(t.denominator, -1, modulus) % modulus for t in point)

    def multiple(k):
        result, base = None, P
        while k:
            if k % 2:
                result = add(result, base)
            k //= 2
            if k:
                base = add(base, base)
        return result

    assert reduce_point(P, 7) == (5, 1)
    assert reduce_point(P, 49) == (33, 29)
    for m, k, target in [(1, 16, (47, 15)), (2, 79, (47, 309))]:
        assert k % 3 == 1 and k % 7**m == primary(7, m, 1, 0)
        point = multiple(k)
        assert reduce_point(point, 7**(m+1)) == target
        assert reduce_point(point, 49) == (47, 15)
        assert reduce_point(point, 7) == reduce_point(P, 7)
    print("At 7 the new mark is (47,15) mod 49 and (47,309) mod 343.")


def check_vectors(a, b):
    """Count the nonvanishing dot products in each finite Kummer model."""
    d = part(gcd(a, b))
    mass = Fraction(0)
    for s in range(1, 6):
        k = 3**s
        hits = sum((a*x+b*y) % k != 0 for x in range(k) for y in range(k))
        assert k*k-hits == k*min(k, d)
        # Exact level v_3(p-1) = s has weight 1/3^s among all primes.
        mass += Fraction(hits, k**3)
    assert d <= k
    # Sum (1 - d/3^s)/3^s for subsequent levels by two geometric series.
    mass += Fraction(1, 2*k)-Fraction(d, 8*k*k)
    assert mass == Fraction(3, 8*d)
    return mass


def check_counts(limit):
    sieve = bytearray([1])*limit
    for p in range(2, isqrt(limit-1)+1):
        if sieve[p]:
            sieve[p*p::p] = bytes(len(range(p*p, limit, p)))
    primes = [p for p in range(5, limit) if sieve[p]]
    print(f"Observed counts for {len(primes)} primes with 5 <= p < {limit}.")
    for a, b in PAIRS:
        density = check_vectors(a, b)
        hits = 0
        for p in primes:
            k = part(p-1)
            u = primary(p, 1, a, b)
            assert pow(u, k, p) == 1
            # This simpler test kills the prime-to-three part without
            # needing to construct the idempotent exponent.
            assert (u != 1) == (pow(2**a*3**b, (p-1)//k, p) != 1)
            if p % 3 == 2:
                assert u == 1
            hits += u != 1
        print(f"({a},{b}): {hits} nontrivial ({hits/len(primes):.6%}), prediction {density}.")


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check_compatibility()
    check_mark()
    for pair in ((9, 18), (0, 27), (-27, 81), (243, 0)):
        check_vectors(*pair)
    check_counts(10**6)
