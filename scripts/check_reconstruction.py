"""Small exact tests for NORMAL-FORM.md and the ideal counts in IDEAL-MASS.md."""
from fractions import Fraction
from math import gcd, isqrt, prod


def multiply(matrix, vector):
    return tuple(sum(x*y for x, y in zip(row, vector)) for row in matrix)


def check_planes(p, n):
    """Enumerate the planes without using the three scalar test polynomials."""
    q = p**n
    m = p*q
    ip = Fraction(1, p)
    frobenius = ((ip, -1, 1), (ip, 0, 0), (0, 0, 1))
    inverse = ((0, p, 0), (-1, 1, 1), (0, 0, 1))
    for vector in [(1, 0, 0), (0, 1, 0), (0, 0, 1)]:
        assert multiply(frobenius, multiply(inverse, vector)) == vector
        assert multiply(inverse, multiply(frobenius, vector)) == vector
    fixed = (1, ip, 1)
    assert multiply(frobenius, fixed) == fixed
    mark_count = curve_count = both_count = fixed_count = 0
    for t in range(q):
        for b in range(q):
            def projection(v):
                return v[0] + p*t*v[1] + p*b*v[2]

            first = (-p*t, 1, 0)
            second = (-p*b, 0, 1)
            assert projection(first) == projection(second) == 0
            mark = projection((p, 1, p)) % m == 0
            curve = projection(multiply(inverse, first)) % m == 0
            pointed = curve and projection(multiply(inverse, second)) % m == 0
            assert mark == ((1+t+p*b) % q == 0)
            assert curve == ((1+t+p*t*t) % q == 0)
            assert pointed == (curve and (b-t*t) % q == 0)
            if pointed:
                assert mark
            mark_count += mark
            curve_count += curve
            both_count += curve and mark
            fixed_count += pointed
    assert (mark_count, curve_count, both_count, fixed_count) == (q, q, p, 1)


def factors(n):
    result = {}
    d = 2
    while d*d <= n:
        while n % d == 0:
            result[d] = result.get(d, 0) + 1
            n //= d
        d += 1
    if n != 1:
        result[n] = 1
    return result


def primitive_norms(limit):
    # One generator in the half-open sector of angle 60 degrees per ideal.
    # For 0 <= b < a, a²−ab+b² >= 3a²/4.
    for a in range(1, isqrt(4*limit//3) + 1):
        for b in range(a):
            d = a*a - a*b + b*b
            if d <= limit and gcd(a, b) == 1:
                yield d


def check_ideal_counts(limit):
    norms = list(primitive_norms(limit))
    for n in range(1, limit + 1):
        primes = factors(n)
        count = total = 0
        labels = [0, 0, 0]
        for d in norms:
            if n % d:
                continue
            h = n//d
            # Each split prime has two factors in (h) and at most one in
            # the primitive factor. The norm is n*h by Smith normal form.
            phi = n*h
            for ell in primes:
                norm = ell*ell if ell % 3 == 2 else ell
                copies = 2 if ell % 3 == 1 and h % ell == 0 else 1
                for _ in range(copies):
                    assert phi % norm == 0
                    phi = phi//norm*(norm-1)
            count += 1
            total += phi
            # Six times the predicted weights, divided by the height.
            parts = (2, 2, 2) if n % 3 else (0, 0, 6) if d % 3 == 0 else (3, 3, 0)
            for i in range(3):
                labels[i] += phi*parts[i]
        assert count == (1 + (3 in primes))*prod(
            2*a+1 for ell, a in primes.items() if ell % 3 == 1)
        jordan = prod(ell**(2*a-2)*(ell*ell-1) for ell, a in primes.items())
        assert total == jordan
        if n % 3:
            assert labels == [2*jordan]*3
        else:
            assert [4*v for v in labels] == [9*jordan, 9*jordan, 6*jordan]


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the arithmetic tests.")
    for prime, levels in [(5, 3), (7, 2), (11, 2), (53, 1)]:
        for level in range(1, levels + 1):
            check_planes(prime, level)
    check_ideal_counts(500)
    print("Verified eight finite plane spaces and CM ideal and label counts at ranks 1–500.")
