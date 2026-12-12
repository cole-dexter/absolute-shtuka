"""Check the octic family and interpolation ranks in OCTIC-TEST.md."""

from fractions import Fraction as Q
from math import lcm


def f(q):
    return q**3 - 59*q - 138


def add(p, r, D):
    """Points (q,t) mean (q,t*sqrt(D)). We use positive multiples only."""
    x, t = p
    y, u = r
    slope = (3*x*x - 59)/(2*D*t) if p == r else (u - t)/(y - x)
    z = D*slope*slope - x - y
    return z, slope*(x - z) - t


def check_point(point, D, prime, n):
    q, t = point
    assert D*t*t == f(q)
    if n % 2:
        assert q.denominator % prime and (q + 6).numerator % prime == 0
    else:
        assert q.denominator % prime == 0

    # Quadratic integers after clearing one common denominator.
    a, b = 2*(q+13)*(q+6), t*(q-1)
    x, z = t*(q+13), 4*(q+6)*(q-1)
    scale = lcm(*(v.denominator for v in (a, b, x, z)))
    a, b, x, z = (int(v*scale) for v in (a, b, x, z))
    assert a*b*x*z and 4*a*b == 2*x*z
    assert D*b*b - a*a == D*x*x - 2*z*z

    def eighth(real, imag):
        for _ in range(3):
            real, imag = real*real + D*imag*imag, 2*real*imag
        return real, imag

    terms = [eighth(a, b), eighth(-a, b), (-2*D**4*x**8, 0), (-32*z**8, 0)]
    assert tuple(map(sum, zip(*terms))) == (0, 0)
    for i, (u, v) in enumerate(terms):
        assert (-u, -v) not in terms[i+1:]


def jets(point, D, d):
    """Evaluate degree-d products in the basis q+6, q(q+6), t, qt."""
    q, t = point
    size = 2*d
    one = [Q(1)] + [Q(0)]*(size-1)
    # Use local coordinate h and solve D*t(h)^2 = f(q+h) recursively.
    rhs = [f(q), 3*q*q-59, 3*q, Q(1)] + [Q(0)]*size
    root = [t]
    for n in range(1, size):
        cross = sum(root[i]*root[n-i] for i in range(1, n))
        root.append((rhs[n]/D - cross)/(2*t))

    def multiply(a, b):
        return [sum(a[i]*b[n-i] for i in range(n+1)) for n in range(size)]

    def powers(series):
        result = [one]
        for _ in range(d):
            result.append(multiply(result[-1], series))
        return result

    qs = powers([q, Q(1)] + [Q(0)]*(size-2))
    shifted = powers([q+6, Q(1)] + [Q(0)]*(size-2))
    roots = powers(root)
    # Every product has shape (q+6)^(d-i)*t^i*q^j. Column rescaling
    # by powers of sqrt(D) does not affect rank over the extension.
    columns = [multiply(multiply(shifted[d-i], roots[i]), qs[j])
               for i in range(d+1) for j in range(d+1)]
    return list(zip(*columns))


def rank(rows):
    basis = {}
    for row in rows:
        for i in range(len(row)):
            x = row[i]
            if not x:
                continue
            if i not in basis:
                basis[i] = [y/x for y in row]
                break
            row = [a - x*b for a, b in zip(row, basis[i])]
    return len(basis)


def main():
    assert -16*(4*(-59)**3 + 27*(-138)**2) == 2**11*7**4
    # delta=a/b, q=delta-6, D=b^4*f(q). The last two pairs use
    # two distinct ramified primes as in the counting argument.
    for a, b in [(5, 1), (17, 1), (11, 5), (-17, 11)]:
        D = a*b*(a*a - 18*a*b + 49*b*b)
        r = abs(a)
        assert D % r == 0 and D % (r*r)
        if b > 1:
            assert D % b == 0 and D % (b*b)
        p = (Q(a, b)-6, Q(1, b*b))
        current = p
        for n in range(1, 13):
            check_point(current, D, r, n)
            current = add(current, p, D)

    p = (Q(-1), Q(1))
    D = -80
    negative = (p[0], -p[1])
    double = add(p, p, D)
    for d in range(1, 7):
        first = jets(p, D, d)
        conjugates = rank(first + jets(negative, D, d))
        positive = rank(first + jets(double, D, d))
        assert conjugates == 4*d - (d % 2 == 0)
        assert positive == 4*d
        print(f"d={d}, conjugate rank={conjugates}, positive rank={positive}")


if __name__ == "__main__":
    main()
