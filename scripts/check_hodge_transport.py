"""Check the split period calculation using algebraic CM coordinates."""
from fractions import Fraction as Q
from itertools import product
from math import isqrt


# Coordinates a+b sqrt(2)+c sqrt(3). Only rational combinations are needed.
def mul(a, x):
    return tuple(a*t for t in x)


def plus(*xs):
    return tuple(sum(c) for c in zip(*xs))


def evaluate(v, p, r, s):
    return sum(x.numerator*pow(x.denominator, -1, p)*c for x, c in zip(v, (1, r, s))) % p


def roots(limit):
    for p in range(73, limit, 24):
        if any(not p % d for d in range(2, isqrt(p)+1)):
            continue
        r = next(i for i in range(p) if (i*i-2) % p == 0)
        s = next(i for i in range(p) if (i*i-3) % p == 0)
        t = next(i for i in range(1, p) if (i*i+i+1) % p == 0)
        yield p, t, r, s


def matrices(p, t, x, y):
    # (e1, e2, e0) order. The last column is e0-x e1-y e2.
    u = t*t % p
    assert (t*u) % p == 1 and u != t
    b = ((-t, -u, -x), (1, 1, -y), (0, 0, 1))
    k = pow(u-t, -1, p)
    c = ((k, u*k, (x+u*y)*k), (-k, -t*k, -(x+t*y)*k), (0, 0, 1))
    return b, c


def product_matrix(a, b, p):
    return tuple(tuple(sum(i*j for i, j in zip(row, col)) % p
                       for col in zip(*b)) for row in a)


def preserves(P, P1, a, b, r, h, primes):
    # c=a+b*zeta, zeta^2=-1-zeta. The rational lift can have denominators.
    checks = bad = 0
    for p, t, u, v in primes:
        def encode(Q0):
            x, y = [evaluate(z, p, u, v) for z in Q0]
            B, C = matrices(p, t, x, y)
            assert product_matrix(B, C, p) == ((1, 0, 0), (0, 1, 0), (0, 0, 1))
            return B, C
        x, y = [evaluate((z, Q(0), Q(0)), p, u, v) for z in h]
        T = ((a, -b, x), (b, a-b, y), (0, 0, r))
        B = encode(P)[0]
        C = encode(P1)[1]
        M = product_matrix(C, product_matrix(T, B, p), p)
        if any(M[i][j] for i, j in product(range(3), repeat=2) if i != j):
            bad += 1
        checks += 1
    return not bad, checks


def main():
    zero = (Q(0), Q(0), Q(0))
    t = (Q(1, 3), Q(0), Q(0))
    T = (t, mul(-1, t))
    origin = (zero, zero)
    # An analytic point, without asserting algebraicity of its image on E.
    P = ((Q(0), Q(1), Q(0)), (Q(0), Q(0), Q(1)))
    P1 = tuple(plus(x, y) for x, y in zip(P, T))
    primes = list(roots(650))
    assert len(primes) >= 8
    count = rational = integral = 0
    for A, B in ((P, P), (P, P1), (P, T), (T, origin), (T, T)):
        for a, b, r in product(range(-2, 3), repeat=3):
            h = (plus(mul(a, A[0]), mul(-b, A[1]), mul(-r, B[0])),
                 plus(mul(b, A[0]), mul(a-b, A[1]), mul(-r, B[1])))
            exact = all(x[1:] == zero[1:] for x in h)
            shift = (h[0][0], h[1][0])
            ok, cases = preserves(A, B, a, b, r, shift, primes)
            assert ok == exact
            rational += int(ok)
            integral += int(ok and all(t.denominator == 1 for t in shift))
            count += cases
    assert rational > integral
    assert preserves(T, T, 0, 1, 1, (Q(0), Q(1)), primes)[0]
    assert not preserves(T, T, 0, 1, 1, (Q(0), Q(0)), primes)[0]
    # Difference by a 3-torsion point. No integral shift works for r=1.
    assert preserves(P1, P, 1, 0, 1, (Q(1, 3), Q(-1, 3)), primes)[0]
    assert preserves(P1, P, 3, 0, 3, (Q(1), Q(-1)), primes)[0]
    for p, *_ in primes:
        labels = [(a, b) for a, b in product(range(-6, 7), repeat=2)]
        assert len({p*a+p*p*b for a, b in labels}) == len(labels)
    print(f"Period transport: {count} matrices at {len(primes)} split primes, "
          f"{rational} rational and {integral} integral matches.")


if __name__ == "__main__":
    main()
