"""Rank-five p-curvature versus addition on the rationally marked cubic."""

from fractions import Fraction
from math import comb

from check_curvature_digit import curvature, derivative, quotient
from check_hypergeometric import fermat, primes, short_coefficients, short_sum


def branch(p):
    """Use v=z³ and solve R=1+vR² with R=1+u=2/(1+y)."""
    h = p//3
    R = [1]
    for j in range(h+1):
        R.append(sum(R[i]*R[j-i] for i in range(j+1)) % p)
    u = [0] + R[1:h+1]
    den = [1] + [-x for x in u[1:]]
    # a=R/(1-u) + z R²/(1-u), and R²=(R-1)/v.
    a = [0]*p
    for offset, num in enumerate((R[:-1], R[1:])):
        for i, value in enumerate(quotient(num, den, p)):
            if 3*i+offset < p:
                a[3*i+offset] = value
    return a, u


def w_prime(t, u, p):
    """Derivative of log(1+u/t)-log(1+tu) in z, with u a series in v."""
    def dlog(scale):
        f = [1] + [scale*x % p for x in u[1:]]
        return quotient(derivative(f, p), f, p)

    values = [0]*p
    for j, (x, y) in enumerate(zip(dlog(pow(t, -1, p)), dlog(t))):
        values[3*j+2] = 3*(x-y) % p
    return values


def v_prime(A, B, p):
    """Differentiate the integer binary recurrences before reducing mod p."""
    def L(s):
        # L_s' = s/(1-sz)-s/(1-z). No inverses of intermediate
        # integer labels are needed, even when p divides a label.
        value = 1
        out = []
        for _ in range(p):
            value = value*s % p
            out.append((value-s) % p)
        return out

    L2 = L(2)

    def T(n):
        if n < 0:
            return [-x for x in T(-n)]
        if n <= 1:
            return [0]*p
        m = n//2
        even = [(2*x-m*y) % p for x, y in zip(T(m), L2)]
        if n % 2:
            return [(x-y) % p for x, y in zip(even, L(n))]
        return even

    i, j = pow(A, -1, p), pow(B, -1, p)
    return [(i*x-j*y) % p for x, y in zip(T(A), T(B))]


def curvature_entries(A, B, p, a, u):
    """The six possible off-diagonal entries, ordered 13,24,35,45,15,25."""
    t = A*pow(B, -1, p) % p
    # Project to the chains (1,3,5) and (2,4,5). Both projections
    # commute with the connection since the shared vertex is the source.
    # The routine applies (d/dz-N)^p to columns on truncated series.
    zero = [0]*p
    c13, c15, c35 = curvature((a, zero, w_prime(t, u, p)), p)
    c24, c25, c45 = curvature(([1]*p, zero, v_prime(A, B, p)), p)
    return c13, c24, c35, c45, c15, c25


def point_digit(A, B, p):
    """Walk by R on Y²=X³+9s² modulo p² until reaching -R modulo p."""
    modulus = p*p
    t = A*pow(B, -1, modulus) % modulus
    s = -36*t*(1-t) % modulus
    X, Y = s, (3-6*t)*s % modulus
    assert (Y*Y-X**3-9*s*s) % modulus == 0
    x, y = X, Y
    # The group order is divisible by three and <3p by Hasse, so r
    # is a p-unit. Include r=2: no doubling is then required.
    for j in range(1, 3*p):
        if (x-X) % p == 0 and (y+Y) % p == 0:
            r = j+1
            # At -R, dY/eta=3s². Hence y+Y equals 3s² r log(R)
            # modulo p². Multiply log(R)/p by s/(2t).
            return (y+Y)//p * pow(6*t*s*r, -1, p) % p
        if j == 1:
            slope = 3*x*x*pow(2*y, -1, modulus)
        else:
            slope = (y-Y)*pow(x-X, -1, modulus)
        new_x = (slope*slope-x-X) % modulus
        y = (slope*(x-new_x)-y) % modulus
        x = new_x
    raise AssertionError(f"No first return at {(A, B, p)}")


def main():
    marks = [Fraction(n, d) for n, d in ((3, 1), (2, 1), (1, 2), (-2, 1),
              (3, 128), (1, 9), (-7, 11), (17, 5), (184, 1))]
    count = 0
    for p in primes(200):
        a, u = branch(p)
        h, e = divmod(p, 3)
        C = comb(2*h+e-1, h) % p
        w = short_coefficients(p)
        readings = {}
        for mark in marks:
            A, B = mark.numerator, mark.denominator
            if A*B*(A-B) % p == 0:
                continue
            t = A*pow(B, -1, p*p) % (p*p)
            c13, c24, c35, c45, x, y = curvature_entries(A, B, p, a, u)
            assert (c13, c24, c35, c45) == (C, 1, 0, 0) and C, (mark, p)
            assert x == C*short_sum(p, t, w) % p, (mark, p, x)
            assert y == fermat(p, t), (mark, p, y)
            # First two rows on the pair of columns e3-e4, e5.
            minor = (c13*y+c24*x) % p
            digit = point_digit(A, B, p)
            assert minor == C*digit % p, (mark, p, minor, digit)
            readings[mark] = x, y, digit
            count += 1
        # Inversion negates the two entries and reflection t -> 1-t
        # sends t*D(t) to its negative.
        assert readings[2][2] == 0
        assert readings[Fraction(1, 2)] == tuple(-v % p for v in readings[2])
        assert (3*readings[3][2] - 2*readings[-2][2]) % p == 0
        if p >= 7:
            assert (4*readings[Fraction(3, 128)][2] - 25*readings[3][2]) % p == 0
        if p == 181:
            # Same special value of t, distinct lifts modulo p².
            x, y, d = readings[3]
            dx, dy, dd = readings[184]
            assert d == 0 and dx == x and (dy-y) % p == dd == 60
            assert readings[Fraction(3, 128)] == (150, 99, 0)
            assert readings[Fraction(1, 9)] == (117, 83, 118)
            print(f"At 181, (15,25,digit) for t=3 and t=184:"
                  f" {readings[3]} and {readings[184]}.")
    print(f"Rank-five curvature agrees with point addition for {count}"
          f" good pairs across {len(marks)} rational marks through p=199.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    main()
