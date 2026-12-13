"""Exact determinant cancellation, graph isogenies, and Gaussian denominators."""
from fractions import Fraction as Q
from math import gcd, isqrt, lcm
from random import Random

from check_differential_height import det
from check_intrinsic_tensor import away_from_six, denominator
from check_orbit_box import orbit


def local_matrix():
    rng = Random(1442)
    count = exact = 0
    for p in (5, 7, 11):
        for size in range(1, 6):
            for _ in range(35):
                m = [rng.randint(0, p+1) for _ in range(size)]
                c = [rng.randrange(p) for _ in range(size)]
                M = []
                for e in m:
                    row = [rng.randint(-11, 11) for _ in range(size)]
                    if e:
                        unit = rng.randint(1, p-1)
                        row = [p**(e-1)*(p*x+unit*e*r) for x, r in zip(row, c)]
                    M.append(row)
                D = det(M)
                cost = p**(sum(m)-int(any(e % p for e in m)))
                assert D % cost == 0
                exact += int(D % (p*cost) != 0)
                count += 1
    assert exact > 0
    return count, exact


def inverse_graph():
    # The quotient map with kernel {O,(0,0)} on y²=x³-2x.
    T = orbit(-2, 0, (2, 2), 42)
    U = orbit(8, 0, (1, 3), 42)
    assert T[2][0] == Q(9, 4)
    for P, R in zip(T[1:], U[1:]):
        x, y = P
        assert R == (x-2/x, y*(1+2/x**2))
        assert gcd(denominator(P), denominator(R)) == denominator(P)
    # An independent component test. [n](P+(0,0)) hits O with [n]P
    # exactly at the even levels outside the fixed bad places.
    V = orbit(-2, 0, (-1, 1), 42)
    # Adding (0,0) uses x'=-2/x, y'=2y/x².
    for n in range(1, 43):
        x, y = T[n]
        assert V[n] == ((-2/x, 2*y/x**2) if n % 2 else T[n])
        assert gcd(denominator(T[n]), denominator(V[n])) == (
            1 if n % 2 else denominator(T[n]))


# Arithmetic on Q(i) using independent rational coordinates.
def plus(z, w):
    return z[0]+w[0], z[1]+w[1]


def neg(z):
    return -z[0], -z[1]


def mul(z, w):
    a, b = z
    c, d = w
    return a*c-b*d, a*d+b*c


def inv(z):
    a, b = z
    t = a*a+b*b
    return a/t, -b/t


def scalar(x):
    return Q(x), Q(0)


def elliptic(P, R):
    x, y = P
    z, w = R
    if x == z:
        assert y == w
        t = mul(mul(scalar(3), mul(x, x)), inv(plus(y, y)))
    else:
        t = mul(plus(w, neg(y)), inv(plus(z, neg(x))))
    u = plus(mul(t, t), neg(plus(x, z)))
    v = plus(mul(t, plus(x, neg(u))), neg(y))
    assert mul(v, v) == plus(mul(mul(u, u), u), scalar(-2))
    return u, v


def norm_and_gcd(z):
    # z=(a+bi)/d. The norm of (d,a+bi) is the gcd of the six rank-two
    # minors of the four columns d, id, a+bi, i(a+bi).
    x, y = z
    d = lcm(x.denominator, y.denominator)
    a, b = int(x*d), int(y*d)
    common = gcd(d*d, d*a, d*b, a*a+b*b)
    N = away_from_six(d*d//common)
    # d is the common rational denominator, hence has the *maximum*
    # exponent at the two split places. The norm uses their sum.
    m = away_from_six(d)
    assert isqrt(N)**2 == N and isqrt(m)**2 == m
    norm, high = isqrt(N), isqrt(m)
    g, r = divmod(norm, high)
    assert not r and norm % (g*g) == 0
    return norm, g


def gaussian(limit):
    P = (scalar(3), scalar(5))
    R = (scalar(1), (Q(0), Q(1)))
    S = elliptic(P, R)
    assert S == ((Q(2), Q(-5, 2)), (Q(-5, 4), Q(23, 4)))
    rational = orbit(0, -2, (3, 5), limit*2)
    twist = orbit(0, 2, (-1, 1), limit*2)
    x = S
    data = []
    for n in range(1, limit+1):
        N, g = norm_and_gcd(x[0])
        assert denominator(rational[n*2]) % g == 0
        assert denominator(twist[n*2]) % g == 0
        a = twist[n][0]
        t = denominator(twist[n])
        assert norm_and_gcd(scalar(-a)) == (t*t, t)
        # Away from 2 and 3 every remaining factor is a sum-of-squares
        # norm with no inert divisor. This congruence gives a quick check.
        assert (N//(g*g)) % 4 == 1
        data.append((n, N, g))
        x = elliptic(x, S)
    return data


def main():
    c, sharp = local_matrix()
    inverse_graph()
    rows = gaussian(32)
    common = [(n, g) for n, _, g in rows if g > 1]
    assert common and any(g == 1 for _, _, g in rows)
    print(f"Joint contacts: {c} determinants, {sharp} exact bounds,"
          " 42 isogeny and component levels, 32 Gaussian norms.")
    print("Common rational factors of conjugates:", common)


if __name__ == "__main__":
    main()
