"""Check the universal primitive congruence as Laurent polynomials, including inert p=5."""

from math import comb, factorial


def add(dest, src, factor=1, shift=0):
    for i, a in src.items():
        dest[i+shift] = dest.get(i+shift, 0) + factor*a


def product(left, right, modulus=None):
    out = {}
    for i, a in left.items():
        add(out, right, a, i)
    if modulus:
        return {i: a % modulus for i, a in out.items() if a % modulus}
    return {i: a for i, a in out.items() if a}


def divide(a, b, p, modulus):
    """Reduce an integral p-adic ratio, detecting any uncancelled poles."""
    while b % p == 0:
        assert a % p == 0, (a, b, p)
        a //= p
        b //= p
    return a * pow(b, -1, modulus) % modulus


def denominator(p, modulus):
    """Independent CM formulas. Return (D-1)/p modulo modulus."""
    if p == 7:
        # The root of beta^2+beta+7 reducing to zero, FROBENIUS.md.
        beta = 0
        while (beta*beta+beta+7) % (p*modulus):
            beta = (-7-beta*beta) % (p*modulus)
        return {2: beta//p, 1: -beta//p}
    assert p == 5
    # psi_5 = psi_4 psi_2^3 - psi_3^3 on y^2=x^3+9, X=x^3.
    X = {1: -36, 2: 36}
    a, b, c = X | {0: 9}, X | {0: 36}, product(X, X)
    add(c, X, 180)
    c[0] = -648
    D = {}
    add(D, product(product(a, a), c), 32)
    add(D, product(product(X, b), product(b, b)), -27)
    assert max(D) == 8 and D[0] % p
    return {i: divide(v, p*D[0], p, modulus) for i, v in D.items() if i}


def reference_log(p, d):
    """Return log(F/t^B)/p via F=t^B(D(1/t)/D(t))^3."""
    modulus = p**d
    D = denominator(p, modulus)
    out = {}
    power = {0: 1}
    # k-1-v_p(k) >= d for all k beyond this range.
    for k in range(1, 2*d+2):
        power = product(power, D, modulus)
        scalar = divide(3*(-p)**(k-1), k, p, modulus)
        add(out, power, -scalar)
        add(out, {-i: a for i, a in power.items()}, scalar)
    return {i: a % modulus for i, a in out.items() if a % modulus}


def check_map(p, r):
    """Substitute X=log(F/t^B)/p in the primitive and check every coefficient."""
    f = 1 if p == 7 else 2
    B, d = p**f, 1+f*(r-1)
    h, H, modulus = (B**r-1)//3, (B**(r-1)-1)//3, p**d
    C, prev = comb(2*h, h), comb(2*H, H)
    x = reference_log(p, d)
    # Constant term as a polynomial in X, combining fractions before reduction.
    residual = {}
    coefficient = C
    for k in range(1, h+1):
        coefficient = -coefficient*(h-k+1)//(h+k)
        numerator = prev*coefficient
        if k % B == 0:
            j = k//B
            numerator -= C*(-1)**j*comb(2*H, H-j)
        value = divide(numerator, k*prev, p, modulus)
        if value:
            residual[k], residual[-k] = value, -value
    # The i-th log derivative of C_prev J_prev is (t d/dt)^(i-1) K^H.
    unit = divide(p*C, B*prev, p, modulus)
    assert unit % p
    power = {0: 1}
    for i in range(1, 2*d+2):
        power = product(power, x, modulus)
        scalar = divide(unit*p**(i-1), factorial(i), p, modulus)
        if scalar == 0:
            continue
        coeffs = {B*j: (-1)**(j % 2)*comb(2*H, H-j)*j**(i-1)
                  for j in range(-H, H+1)}
        add(residual, product(power, coeffs, modulus), -scalar)
    for exponent, value in residual.items():
        assert value % modulus == 0, (p, r, exponent, value % modulus)
    print(f"p={p}, r={r}: all Laurent coefficients vanish modulo {modulus}.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to keep the congruence checks active.")
    for prime in (5, 7):
        for level in range(1, 4):
            check_map(prime, level)
