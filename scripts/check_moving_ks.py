"""Moving short frames, the inverse twist, exact local and archimedean weights."""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import prod

from check_logarithmic_mark import factors


def variation(A, B, dA, dB):
    H = 4*A**3+27*B**2
    D = -16*H
    u, v = -48*A, -864*B
    assert u**3 - v**2 == 1728*D
    k = Q(-3*(2*A*dB - 3*B*dA), 2*H)
    if not A or not B:
        return k
    j = Q(u**3, D)
    dj = j*(Q(3*dA, A)-Q(12*A**2*dA+54*B*dB, H))
    a, b = dj/j, dj/(j-1728)
    U, V, theta = u*k**2, v*k**3, D*k**6
    assert U == a*b and V == a**2*b and U**3-V**2 == 1728*theta
    assert theta == dj**6/(j**4*(j-1728)**3)
    if k:
        assert a == V/U and b == U**2/V and 1728*b/(b-a) == j
        assert max(abs(a), abs(b))**6 == abs(theta)*max(abs(j), abs(j-1728)) * (
            max(1, abs(a/b))**2*max(1, abs(b/a))**3)
    return k


def frames():
    count = 0
    for X, Y, A in product(range(-3, 4), range(1, 5), range(-7, 8)):
        B = Y**2-X**3-A*X
        if not A or not B or not 4*A**3+27*B**2:
            continue
        dA, dB = 3, -5
        k = variation(A, B, dA, dB)
        u, du = Q(-4, 7), Q(3, 5)
        assert variation(u**4*A, u**6*B,
                         4*u**3*du*A+u**4*dA, 6*u**5*du*B+u**6*dB) == k/u**2
        assert not variation(A, B, 4*du*A, 6*du*B)
        if not k:
            continue
        # Coefficients of the normalized quadratic twist, then twist back by
        # the value of the cubic at the recovered abscissa.
        A0, B0, X0 = A*k**2, B*k**3, X*k
        d = X0**3 + A0*X0 + B0
        assert variation(A0, B0, dA*k**2+2*A*k*du, dB*k**3+3*B*k**2*du) == 1
        t = k**2*Y
        assert (d**2*A0, d**3*B0, d*X0, d**2) == (t**4*A, t**6*B, t**2*X, t**3*Y)
        count += 1

    for n in range(-60, 61):
        t = Q(n, 11)
        if t in (0, 1):
            continue
        A, B = -(t**2-t+1)/3, -(t+1)*(2*t-1)*(t-2)/27
        k = variation(A, B, (1-2*t)/3, (-6*t**2+6*t+3)/27)
        assert k == -1/(2*t*(1-t))
        assert -16*(4*A**3+27*B**2)*k**6 == 1/(4*t**4*(1-t)**4)
        q, dq = t/(t-1), -1/(t-1)**2
        assert variation(-q/48, -q/864, -dq/48, -dq/864) == 1/t
    return count


def val(t):
    a = Q(t)
    r = Counter(factors(a.numerator))
    r.subtract(factors(a.denominator))
    return r


def gap(A, B):
    D = -16*(4*A**3+27*B**2)
    x = Q((-48*A)**3, 1728*D)
    u, v, d = val(-48*A), val(-864*B), val(D)
    x0, x1, ell = val(x), val(x-1), val(1728)
    primes = set(u) | set(v) | set(d) | set(x0) | set(x1) | {2, 3}
    cost, R = Q(1), 1
    saved, negative = 0, 0
    for p in primes:
        n, m0, m1 = max(0, -x0[p]), max(0, x0[p]), max(0, x1[p])
        alpha = min(v[p]-u[p], 2*u[p]-v[p])
        assert d[p]-6*alpha == n+2*m0+3*m1-ell[p]
        lam = int((n+m0+m1) % p != 0)
        rho = lam+alpha
        cost *= Q(p)**(d[p]-6*rho)
        R *= p**lam
        negative += rho < 0
        if p > 3 and (u[p] < 4 or v[p] < 6):
            conductor = 0 if not d[p] else 1 if not u[p] else 2
            assert rho <= conductor
            saved += rho < conductor
        for e, r in ((1, -1), (5, 0), (7, -3), (p, 2)):
            U, V, DD = e*u[p]+4*r, e*v[p]+6*r, e*d[p]+12*r
            assert DD-6*(e*lam+min(V-U, 2*U-V)) == e*(d[p]-6*rho)
    M = max(abs(x), abs(x-1))
    H = max(abs(x.numerator), abs(x.numerator-x.denominator))
    assert cost*1728*M*(M/x)**2*(M/abs(x-1))**3 == Q(H, R)**6
    return len(primes), saved, negative


def main():
    f = frames()
    results = [gap(A, B)
               for A, B in product(range(-16, 17), repeat=2)
               if A*B and 4*A**3+27*B**2]
    count, saved, negative = map(sum, zip(*results))
    assert negative > 0 and saved > 0
    print(f"Kodaira-Spencer: {f} marked twists, {len(results)} exact height gaps,"
          f" {count} finite terms including {negative} negative weights"
          f" and {saved} strict savings away from 2 and 3.")


if __name__ == "__main__":
    main()
