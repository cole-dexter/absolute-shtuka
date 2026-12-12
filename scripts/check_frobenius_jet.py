"""Exact first differences and fixed lifts for the degree-seven CM map at (beta)."""
from collections import Counter
from fractions import Fraction


def map_values(t, beta, modulus):
    """Compute R(t) and its cover multiplier, and check the derivative identity."""
    a = t*t - beta*t + beta
    b = (1-t)**2 - beta*(1-t) + beta
    d = beta*t*t - beta*t + 1
    di = pow(d, -1, modulus)
    cover = a*b*di**2 % modulus
    value = t*(a*di)**3 % modulus
    derivative = a**2 * ((a + 3*t*(2*t-beta))*d - 3*t*a*beta*(2*t-1))*di**4
    assert derivative % modulus == beta*cover**2 % modulus
    return value, cover


def lifts_of(residue, previous_modulus, equation):
    modulus = 7*previous_modulus
    candidates = range(residue, modulus, previous_modulus)
    return [y for y in candidates if equation(y) % modulus == 0]


def cube_at_beta(a, b):
    """Coefficients of (a+b*beta)^3 given beta^2 = -beta-7."""
    return a**3 - 21*a*b*b + 7*b**3, 3*a*a*b - 3*a*b*b - 6*b**3


def fixed_polynomial():
    # Eight integer evaluations certify the identity of degree <=7 over Q(beta).
    for x in range(8):
        a3 = cube_at_beta(x*x, 1-x)
        d3 = cube_at_beta(1, x*x-x)
        factor = 3*x*(x-1)*(x+1)*(x-2)*(2*x-1)*(x*x-x+1)
        assert tuple(x*(a-d) for a, d in zip(a3, d3)) == (-factor, factor)


def torsion_checks():
    # For the two roots of x^2-x+1, w^3=1. Thus X^3=-64 in
    # Y^2=X^3+16 and psi_3=3X(X^3+64)=0. Here beta-1=3*zeta^2.
    assert (-4)**3 == -64
    # For the other three interior roots, beta-zeta=-2*zeta*(1-zeta).
    # Verify that 2P is fixed by rho using short Weierstrass doubling.
    for x in (Fraction(2), Fraction(1, 2), Fraction(-1)):
        x_cubed = (-4)**3*x*(1-x)
        y_coord = 4*(1-2*x)
        assert y_coord**2 == x_cubed+16
        if y_coord == 0:
            assert x == Fraction(1, 2)  # 2P is the origin.
            continue
        # Divide the doubled X coordinate by X, using slope 3X^2/(2Y).
        doubled_x_over_x = 9*x_cubed/(4*y_coord**2) - 2
        doubled_y = 3*x_cubed*(1-doubled_x_over_x)/(2*y_coord) - y_coord
        assert doubled_x_over_x == 0 and doubled_y in (-4, 4)


def recover_digits(t, expected, digits=5):
    """Recover U/7 from iterated R and derivative, using no elliptic logarithm."""
    # At step n cancel 7^(n+1), retaining at most n+1 further digits.
    modulus = 7**(2*digits)
    beta = 0
    for j in range(1, 2*digits):
        beta, = lifts_of(beta, 7**j, lambda x: x*x+x+7)
    x = t.numerator * pow(t.denominator, -1, modulus) % modulus
    center = x % 7
    for j in range(1, 2*digits):
        mod = 7**(j+1)
        center, = lifts_of(center, mod//7, lambda y: map_values(y, beta, mod)[0]-y)
    unit = 1
    for n in range(digits):
        scale = 7**(n+1)
        distance = x-center
        assert distance % scale == 0
        reading = (distance//scale)*pow(unit, -1, scale) % scale
        assert reading == expected % scale
        x, cover = map_values(x, beta, modulus)
        unit = unit*(beta//7)*cover**2 % modulus
    print(f"{t} gives U/7 = {reading} mod 7^{digits} by iteration.")
    return reading


def valuation(n, p):
    assert n
    count = 0
    while n % p == 0:
        count += 1
        n //= p
    return count


def reduction_and_ramification():
    # Compare the coefficient in p-curvature to a point count on Y^2=X^3+16.
    from math import comb, isqrt
    for p in range(5, 200):
        if any(p % j == 0 for j in range(2, isqrt(p)+1)):
            continue
        h = (p-1)//2
        coeff = 0
        for i in range(h+1):
            if 3*i == p-1:
                coeff = comb(h, i)*16**(h-i) % p
        ys = Counter(y*y % p for y in range(p))
        count = 1 + sum(ys[(x**3 + 16) % p] for x in range(p))
        assert (p+1-count) % p == coeff
        if p % 3 == 2:
            assert coeff == 0 and count == p+1
            continue
        assert coeff != 0
        # Exact valuations in the contact expansion at t = p^(1/e).
        e = (p+2)//3
        v = [n + e*(valuation(3*comb(2*n, n), p)-valuation(3*n+1, p))
             for n in range(3*p)]
        assert [(i, a) for i, a in enumerate(v) if a < 0] == [(e-1, -1)]
        assert 1 + min(v) - e == -(e-1)-1
    print("All primes from 5 to 199: curvature coefficient vs point count and split contact terms.")


def height_test():
    t = Fraction(3, 128)
    u = t*(1-t)

    def residue(x, p):
        return x.numerator*pow(x.denominator, -1, p) % p

    k5 = residue(-3*Fraction(6, 128)/t, 5)
    first = recover_digits(t, 2392)
    second = recover_digits(Fraction(1, 9), 754)
    assert (first % 49, second % 49) == (40, 19)
    k7 = residue(Fraction(30, 128)*first/u, 7)
    assert (k5, k7) == (4, 5)
    k, = [a for a in range(-17, 18) if a % 5 == k5 and a % 7 == k7]
    assert k == -16 and abs(k)*Fraction(64, 15) == Fraction(1024, 15)
    assert Fraction(30, 128)/u * (-6*6*Fraction(5, 32)**2) == -9
    print("Reduced lattice: CRT representative -16 and minimum norm 1024/15.")



def main():
    reduction_and_ramification()
    height_test()
    fixed_polynomial()
    torsion_checks()
    values = {a: [a] for a in range(2, 7)}
    beta = 0
    for r in (2, 3, 4):
        n = 7**r
        beta, = lifts_of(beta, n//7, lambda x: x*x+x+7)
        zeta = -(beta+2)*pow(3, -1, n) % n
        assert zeta % 7 == 4 and (zeta*zeta+zeta+1) % n == 0
        exact = (2, -zeta, pow(2, -1, n), 1+zeta, -1)
        for (a, row), target in zip(values.items(), exact):
            y, = lifts_of(row[-1], n//7, lambda t: map_values(t, beta, n)[0]-t)
            assert y == target % n
            _, multiplier = map_values(y, beta, n)
            assert multiplier == (1 if a in (3, 5) else zeta)
            row.append(y)
        if r == 2:
            beta_mod_49 = beta
    assert [row[1:] for row in values.values()] == [
        [2, 2, 2], [31, 325, 1354], [25, 172, 1201],
        [19, 19, 1048], [48, 342, 2400],
    ]

    def discrepancy(t):
        image, _ = map_values(t, beta_mod_49, 49)
        assert (image-t) % 7 == 0
        return (image-t)//7 * pow(beta_mod_49//7, -1, 7) % 7

    counts = Counter()
    raw, log = [], []
    for a, row in values.items():
        d = discrepancy(a)
        raw.append(d)
        log.append(d*pow(a*(1-a), -1, 7) % 7)
        for j in range(7):
            shifted = discrepancy(a+7*j)
            assert shifted == (d+j) % 7
            counts[shifted] += 1
        print(f"{a}: fixed lifts {row[1:]} mod 49, 343, 2401; delta={d}, log={log[-1]}")
    assert raw == [0, 3, 4, 5, 1] and log == [0, 3, 2, 5, 3]
    assert counts == {d: 5 for d in range(7)}

    point = 3*pow(128, -1, 49) % 49
    image, _ = map_values(point, beta_mod_49, 49)
    d = discrepancy(point)
    assert (point, beta_mod_49, image, d, d*pow(point*(1-point), -1, 7) % 7) == (5, 42, 19, 5, 5)
    print("3/128 has delta=5, log=5. Five vanishing and 30 nonvanishing first differences.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the exact checks are enabled.")
    main()
