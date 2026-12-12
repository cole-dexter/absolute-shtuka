"""Direct p-curvature calculation at (z,y)=(0,1) on y²=1−4z³.

Work over F_p by applying the connection to the standard basis. The
connection calculation uses no special formula for the predicted entries.
"""

from itertools import accumulate
from math import comb

from check_hypergeometric import (digit_at_three, elliptic_digit, primes,
                                 short_coefficients)


def derivative(f, p):
    return [i*f[i] % p for i in range(1, len(f))]


def quotient(f, g, p):
    """Divide power series with invertible denominator through deg(f)."""
    inv = pow(g[0], -1, p)
    out = []
    for j, value in enumerate(f):
        known = sum(g[j-i]*out[i] for i in range(j))
        out.append((value-known)*inv % p)
    return out


def connection(p):
    """Return the entries (12,13,23) of N in d-N dz modulo z^p."""
    half = pow(2, -1, p)
    # Solve y²=1−4z³ one coefficient at a time, including degree p
    # to leave room for differentiating the logarithmic factors.
    y = [1]
    for j in range(1, p+1):
        target = -4 if j == 3 else 0
        known = sum(y[i]*y[j-i] for i in range(1, j))
        y.append((target-known)*half % p)

    # a=(1+y+2z)/(y+y²).
    num = y[:p]
    num[0] += 1
    num[1] += 2
    den = y[:p]
    den[0] += 1
    den[3] -= 4
    a = quotient(num, den, p)

    def dlog(sign):
        f = [2*c for c in y]
        f[3] += sign*3
        return quotient(derivative(f, p), f, p)

    b = [(u-v)*half % p for u, v in zip(dlog(1), dlog(-1))]
    return a, [0]*p, b


def curvature(entries, p):
    """Apply (d/dz−N)^p to each column and evaluate at z=0."""
    a, c, b = entries
    assert len(a) == len(b) == len(c) == p
    # The first step gives columns 0, (-a,0,0), (-c,-b,0).
    # Each remaining step maps (X,Y,0) to (X'-aY,Y',0).
    # With j steps left only [z^j]X can affect the final X:
    # X never feeds back into the Y-coordinate. Keep all j+1 terms
    # of Y to compute the coefficient [z^(j-1)](aY) at every step.
    x2, x3, y3 = -a[-1], -c[-1], [-v for v in b]
    for j in range(p-1, 0, -1):
        product = sum(a[i]*y3[j-1-i] for i in range(j))
        x2 = j*x2 % p
        x3 = (j*x3-product) % p
        y3 = derivative(y3, p)
    return x2, x3, y3[0]


def main():
    samples = list(primes(200))
    for p in samples:
        entries = connection(p)
        A, B, L = curvature(entries, p)
        h, e = divmod(p, 3)
        C = comb(2*h+e-1, h) % p
        assert A == C != 0 and L == 0, (p, A, B, L)
        digit = elliptic_digit(p)
        assert digit == digit_at_three(p)
        # Positive logarithm ratio (2y+3z³)/(2y−3z³) gives −S_p.
        # Inverting it gives S_p. Check the two connections separately.
        w = short_coefficients(p)
        odd_sum = sum(w[k]*(pow(2, k, p)-pow(2, -k, p))*pow(k, -1, p)
                      for k in range(1, h+1, 2)) % p
        assert (4*odd_sum+3*digit) % p == 0
        assert (B + A*odd_sum) % p == 0, (p, A, B, digit)
        a, c, b = entries
        inverse = (a, c, [-v % p for v in b])
        assert curvature(inverse, p) == (A, A*odd_sum % p, L)

        # A second sign check. Through the required precision there
        # exists a primitive W of b with W(0)=0. In e3+W e2 the
        # 13 entry of N is aW, the 23 entry is zero, and the gauge
        # is the identity at zero. Thus B = −(p−1)! [z^(p−1)] aW.
        assert b[-1] == 0
        W = [0] + [b[j-1]*pow(j, -1, p) % p for j in range(1, p)]
        assert B == sum(a[j]*W[p-1-j] for j in range(p)) % p

        # Pull back by z=2u. Each differential coefficient of degree j
        # acquires 2^(j+1), while curvature at the origin acquires 2^p.
        scaled = [[v*pow(2, j+1, p) % p for j, v in enumerate(f)]
                  for f in entries]
        assert curvature(scaled, p) == tuple(2*x % p for x in (A, B, L))

        # In the rational frame e3 -> e3+f e2 with f=1/(1-z), the
        # entries are (a, fa, b-f'). At zero this conjugates by I+E23.
        fa = [v % p for v in accumulate(a)]
        shifted = [(v-j-1) % p for j, v in enumerate(b)]
        assert curvature((a, fa, shifted), p) == (A, (B+A) % p, L)
        if p in (5, 163, 181):
            print(f"p={p}: entries (12,13,23)={(A, B, L)},"
                  f" ratio={B*pow(A, -1, p) % p}, digit={digit}")
    print(f"Curvature, parameter and frame checks passed at {len(samples)}"
          " primes through 200.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    main()
