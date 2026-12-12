#!/usr/bin/env python3
"""Integer certificate for the restored Kummer test in SPECTRAL-RESTORATION.md."""

from fractions import Fraction
from math import factorial, isqrt


SCALE = 10**18
LIMIT = 9_000_000
RIGHT = (1, 4, 6, 8, 9, 10, 8, 5)
G = tuple(-u for u in reversed(RIGHT)) + RIGHT
C = [sum(u * v for u, v in zip(G, G[j:])) for j in range(len(G) + 1)]


def log_ratio(n, d):
    """Floor term by term in twice the atanh series at n / d <= 1/3."""
    assert 0 <= 3 * n <= d
    p = SCALE * n // d
    n2, d2 = n * n, d * d
    acc = 0
    for k in range(22):
        acc += p // (2 * k + 1)
        p = p * n2 // d2
    return 2 * acc


LOG_TWO = log_ratio(1, 3)


def scaled_log(n):
    k = n.bit_length() - 1
    t = 1 << k
    return k * LOG_TWO + log_ratio(n - t, n + t)


def correlation(u):
    """Piecewise linear autocorrelation, with argument and result scaled."""
    j, r = divmod(u, SCALE)
    if j >= 16:
        return 0
    return C[j] * (SCALE - r) + C[j + 1] * r


def limiting_fraction():
    # Machin's identity and alternating arctangent sums.
    def atan(x, terms):
        return sum((-1)**k * x**(2 * k + 1) / (2 * k + 1) for k in range(terms))

    pi_lo, pi_hi = Fraction(3141, 1000), Fraction(3142, 1000)
    assert pi_lo < 16 * atan(Fraction(1, 5), 6) - 4 * atan(Fraction(1, 239), 7)
    assert 16 * atan(Fraction(1, 5), 7) - 4 * atan(Fraction(1, 239), 6) < pi_hi
    n = 10000
    h = sum(SCALE // j for j in range(1, n + 1))
    gamma_lo = h - scaled_log(n + 1) - 4000
    gamma_hi = h + n - scaled_log(n)
    c_lo = Fraction(log_ratio(3750 - 3142, 3750 + 3142) - gamma_hi, SCALE)
    c_hi = Fraction(log_ratio(3750 - 3141, 3750 + 3141) + 4000 - gamma_lo, SCALE)

    def partial(u):
        return sum(u**2 / (a * (a**2 + u**2)) for a in
                   (Fraction(2 * k + 1, 2) for k in range(100)))

    lo, hi = Fraction(2404, 10000), Fraction(2414, 10000)
    assert c_hi + partial(lo) + lo**2 / (2 * 99**2) < 0 < c_lo + partial(hi)
    assert Fraction(150, 1000) < 2 * atan(lo, 8) / pi_hi
    assert 2 * atan(hi, 9) / pi_lo < Fraction(151, 1000)


def archimedean():
    # H_n - log(n+1) < gamma < H_n - log(n).
    n = 10000
    h = sum(SCALE // j for j in range(1, n + 1))
    assert h - scaled_log(n + 1) - 4000 > SCALE * 577 // 1000
    assert h + n - scaled_log(n) < SCALE * 578 // 1000
    assert sum(Fraction(577, 1000)**k / factorial(k) for k in range(15)) > Fraction(178, 100)
    assert sum(Fraction(578, 1000)**k / factorial(k) for k in range(15)) + Fraction(2, factorial(15)) < Fraction(1783, 1000)
    assert 44 < 8 * Fraction(314, 100) * Fraction(178, 100)
    assert 8 * Fraction(22, 7) * Fraction(1783, 1000) < 45
    # log(30 / (8*pi)) < .18.
    assert 1 + Fraction(18, 100) + Fraction(18, 100)**2 / 2 > Fraction(30, 8) / Fraction(314, 100)

    # q = exp(-1/2). Alternating Taylor bounds give its exact scaled floor.
    lo = sum(Fraction((-1)**k, 2**k * factorial(k)) for k in range(23 + 1))
    hi = lo + Fraction(1, 2**24 * factorial(24))
    q = lo * SCALE // 1
    assert q == hi * SCALE // 1 and q * 3 < 2 * SCALE
    powers = [SCALE]
    for _ in range(16 * 79):
        powers.append(powers[-1] * q // SCALE)
    ts = [Fraction(22, 7)**2 / 2]  # upper bound, multiplied by C[0]-C[1] > 0
    for j in range(1, 17):
        ts.append(Fraction(sum(4 * powers[j * k] // (k * k) for k in range(1, 80, 2)), SCALE))
    # Error below 10^-10 for each T_j with j>0.
    assert Fraction(40 * 25, SCALE) + 8 * Fraction(2, 3)**81 < Fraction(1, 10**10)
    diffs = [C[j] - C[j + 1] for j in range(16)]
    assert diffs[0] > 0
    acc = sum(d * (ts[j] - ts[j + 1]) for j, d in enumerate(diffs))
    acc += Fraction(2 * sum(map(abs, diffs)), 10**10)
    assert acc < 532
    return acc - Fraction(39, 100) * C[0]


def trace(p, k, n, ell):
    """Trace on the unnormalized augmentation representation at p^k."""
    if n % ell != 1:
        return 0
    if p % ell != 1 or k % ell == 0:
        return ell - 1
    f = 375 * pow(16384, -1, p) % p
    return ell - 1 if pow(f, (p - 1) // ell, p) == 1 else -1


def finite_places():
    for ell, residue in ((11, 67), (13, 105)):
        f = 375 * pow(16384, -1, ell**2)
        assert pow(f, ell - 1, ell**2) == residue
    assert Fraction(2719, 1000)**16 < LIMIT
    assert Fraction(9 * SCALE, 4 * 45 * 3**45) < 1
    assert scaled_log(8_886_110) + 4000 < 16 * SCALE < scaled_log(8_886_111)
    primes = bytearray([1]) * (LIMIT + 1)
    for p in range(2, isqrt(LIMIT) + 1):
        if primes[p]:
            primes[p * p::p] = bytes(1 + (LIMIT - p * p) // p)
    total = count = 0
    # At 2,3,5 all three relevant inertia invariant spaces vanish.
    for p in range(7, LIMIT + 1):
        if not primes[p]:
            continue
        n, k = p, 1
        while n <= LIMIT:
            a, b = trace(p, k, n, 11), trace(p, k, n, 13)
            weight = 12 * a + 10 * b - a * b  # 120 times the signed trace
            assert abs(weight) <= 120
            if weight:
                u = scaled_log(n)
                count += int(u < 16 * SCALE)
                total -= 2 * weight * (u // k) * correlation(u) * isqrt(SCALE**2 // n)
            n, k = n * p, k + 1
    assert count == 104249
    approx = Fraction(total, 120 * SCALE**3)
    # Each summand error is below 10^-10 including the floor in u // k.
    assert Fraction(2 * (4001 * 774 + 17 * 200 * 4000 + 17 * 774), SCALE) < Fraction(1, 10**10)
    err = Fraction(count, 10**10)
    assert -252 < approx - err < approx + err < -251
    return approx + err


def main():
    assert C == [774, 715, 580, 398, 210, 26, -132, -258, -338,
                 -377, -368, -324, -250, -164, -80, -25, 0]
    assert max(abs(C[i] - C[i + 1]) for i in range(16)) <= 200
    limiting_fraction()
    arch = archimedean()
    euler = finite_places()
    assert arch < 231 and arch + euler < -20
    print("Restored x=3/128, levels 11 and 13, 104249 nonzero traces inside the Fourier support")
    print("Archimedean term < 231, Euler term in (-252,-251), signed zero sum < -20")
    print("Q=30, both levels growing, limiting negative fraction between 15.0% and 15.1%")


if __name__ == "__main__":
    main()
