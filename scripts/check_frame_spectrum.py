"""Exact local Kummer checks on the three-punctured line at 59."""
from math import gcd, lcm


P = 59


def log_digit(x):
    """log(x)/p mod p² at p=59 by the first two terms on x^(p-1)."""
    a = (pow(x, P - 1, P**3) - 1) // P
    return (a - P*a*a*pow(2, -1, P**2)) * pow(P - 1, -1, P**2) % P**2


def exponent(t, m, tame):
    """The exponent congruent to 1+t mod p^m and to 1 mod tame."""
    return 1 + tame * (t * pow(tame, -1, P**m) % P**m)


def hensel(digits):
    # For each nonzero digit t mod p, evaluate the original equation
    # by exponentiation, then lift one digit at a time with no logarithms.
    t = 0
    for m in range(1, digits + 1):
        modulus = P**(m+2)
        hits = []
        for a in range(1 if m == 1 else 0, P):
            s = t + a * P**(m-1)
            k = exponent(s, m+1, P-1)
            if (pow(4, k, modulus) + pow(-3, k, modulus) - 1) % modulus == 0:
                hits.append(s)
        t, = hits
        assert t % P == 22
    return t


def degree(u, n):
    # The degree of the local Euler polynomial. Test principal-unit
    # divisibility directly, independently of the logarithm calculation.
    assert u % P
    return 1 + sum(pow(u, P-1, P**(i+1)) == 1 for i in range(1, n+1))


def check_monomials(y, digits):
    modulus = P**(digits+1)
    for a in range(P):
        for b in range(P):
            u = pow(4, a, modulus) * pow(-3, b, modulus)
            v = pow(y, a, modulus) * pow(1-y, b, modulus)
            assert degree(u, 1) == degree(v, 1) == 1 + ((43*a + 18*b) % P == 0)
    # Find the exponent b for which 4*(-3)^b acquires an extra
    # p-power root. Verify that the same exponent works after substitution.
    b = 0
    for n in range(1, digits+1):
        candidates = [b + i*P**(n-1) for i in range(P)]
        for x in (4, y):
            hits = [j for j in candidates
                    if degree(x * pow(1-x, j, modulus), n) == n+1]
            assert len(hits) == 1
            if x == 4:
                b, = hits
            assert hits == [b]
    assert b % P == 14
    assert degree(4*3**14, 1) == 2
    assert degree(y*3**14, 1) == 1


def check_towers(t, y, digits):
    levels = (1, 2, 3, 5, 29, 58, 59, 118, 177, 295, 3422, 3481, 6962)
    modulus = P**(digits+1)
    tame = lcm(*(n // gcd(n, P**digits) for n in levels))
    k = exponent(t, digits, tame * (P-1))
    for u, v in ((4, y), (-3, 1-y)):
        for n in levels:
            a = k % (n*(P-1))
            assert gcd(a, n) == 1
            d = pow(u, (k-a)//n, modulus)
            assert pow(u, a, modulus) * pow(d, n, modulus) % modulus == v % modulus
            for m in levels:
                if n % m:
                    continue
                # At level m the root variable satisfies Z^m = u.
                b = k % (m*(P-1))
                assert (a-b) % m == 0
                assert (pow(u, (a-b)//m, modulus) * pow(d, n//m, modulus)
                        - pow(u, (k-b)//m, modulus)) % modulus == 0


def check_constants(y, digits):
    # Use 2 as the primitive root at 59. Read an order from the number
    # of tame inertia orbits, then the unit from the two families of covers.
    assert len({pow(2, i, P) for i in range(P-1)}) == P-1
    assert pow(2, P-1, P**2) != 1
    for order in range(-15, 16):
        def orbit_count(i):
            return len({frozenset((z + a*(i+order)) % 32 for a in range(32))
                        for z in range(32)})
        assert [i for i in range(-15, 16) if orbit_count(i) == 32] == [-order]
    modulus = P**(digits+1)
    for w in (4, y, -3, 1-y):
        residue, = (j for j in range(P-1) if w*pow(2, j, P) % P == 1)
        j = 0
        for n in range(1, digits+1):
            j, = [k for k in (j + i*P**(n-1) for i in range(P))
                  if degree(w * pow(2, k, modulus), n) == n+1]
        # Choose k so w*2^k has residue 1 and zero logarithm at this precision.
        k = j + P**digits * ((residue-j) % (P-1))
        assert pow(2, -k, modulus) == w % modulus


def main():
    a, b = log_digit(4), log_digit(-3)
    assert (a, b) == (1636, 667)
    assert (4*a - 3*b) % P**2 == 18*P
    assert (4*a*a - 3*b*b) * pow(2, -1, P) % P == 26
    assert (18 + 26*22) % P == 0
    digits = 8
    t = hensel(digits)
    k = exponent(t, digits, P-1)
    y = pow(4, k, P**(digits+1))
    assert y % P**2 == 476
    assert (a % P, b % P) == (43, 18)
    assert (log_digit(y), log_digit(1-y)) == (k*a % P**2, k*b % P**2)
    check_towers(t, y, digits)
    check_monomials(y, digits)
    check_constants(y, digits)
    assert pow(4, 10, 121) != 1
    assert pow(23, 29, 59) == 58
    for g in (-1, 2, 3):
        assert (pow(g, 5, 11) == 1) == (pow(g, 29, 59) == 1)
    print(f"t = {t} mod 59^{digits}, y = {y} mod 59^{digits+1}")
    print("3,481 monomials at level 59, eight lifted cancellations, 13 mixed tower levels.")
    print("The shared frame at 11 and 59 and the roots of 3^14 x each expose the substitution.")
    print("Constant tests recovered 31 orders and all four units mod 59^9.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    main()
