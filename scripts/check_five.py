#!/usr/bin/env python3
"""Exact degree-five comparison over Q(sqrt(145)). Run with python3, no packages."""

from fractions import Fraction as F
from math import gcd
from typing import NamedTuple


class K(NamedTuple):
    """a + b sqrt(145). All inputs are integers or fractions."""

    a: F
    b: F = 0

    def bar(self):
        return K(self.a, -self.b)

    def norm(self):
        return self.a * self.a - 145 * self.b * self.b

    def __add__(self, other):
        z = as_field(other)
        return K(self.a + z.a, self.b + z.b)

    __radd__ = __add__

    def __neg__(self):
        return K(-self.a, -self.b)

    def __sub__(self, other):
        return self + (-other)

    def __rsub__(self, other):
        return -self + other

    def __mul__(self, other):
        z = as_field(other)
        return K(self.a * z.a + 145 * self.b * z.b, self.a * z.b + self.b * z.a)

    __rmul__ = __mul__

    def __truediv__(self, other):
        z = as_field(other)
        return self * z.bar() * F(1, z.norm())

    def __rtruediv__(self, other):
        return as_field(other) / self

    def __pow__(self, n):
        if n < 0:
            return (1 / self) ** (-n)
        return K(1) if n == 0 else self * (self ** (n - 1))


def as_field(z):
    return z if isinstance(z, K) else K(z)


w = K(0, 1)
b = F(45, 4)
A, B, C = (b*b - 6*b + 1)/4, b*(b-1)/2, b*b/4
B1, C1 = F(-529335, 64), F(-343163205, 1024)


def f(x):
    return ((x + A)*x + B)*x + C


def fx(x):
    return (3*x + 2*A)*x + B


def double(x, y):
    slope = fx(x)/(2*y)
    X = slope*slope - A - 2*x
    return X, slope*(x-X) - y


def velu(x):
    """Normalized quotient (x,y) -> (h(x),h'(x)y) on the completed square."""
    h, dh = x, 1
    for u in (F(0), b):
        z = x - u
        h += 2*fx(u)/z + 4*f(u)/z**2
        dh -= 2*fx(u)/z**2 + 8*f(u)/z**3
    return h, dh


def check_quotient():
    # Tate's P=(0,0) becomes (0,-b/2) after completing the square.
    assert f(0) == (-b/2)**2 and f(b) == (b*b/2)**2
    assert double(F(0), -b/2) == (b, b*b/2)
    assert double(b, b*b/2) == (0, b/2)  # 4P = -P
    # h=P/D has degrees 5,4 with genuine double poles at 0 and b.
    # After clearing D^4 the curve identity has degree <= 19 in x.
    # Twenty distinct exact evaluations therefore prove it identically.
    for x in map(F, range(1, 21)):
        h, dh = velu(x)
        assert f(x)*dh**2 == ((h + A)*h + B1)*h + C1


def moving_root(r):
    """Differentiate f_b(r)=0 and the image of (r,0) with respect to b."""
    dA, dB, dC = (b-3)/2, b-F(1, 2), b/2
    dr = -(dA*r*r + dB*r + dC)/fx(r)
    # For a root only, h(r)=r+2 sum_u [ f(u)/(r-u)^2 - A - r - 2u ].
    dq = dr
    for u, du in ((F(0), 0), (b, 1)):
        df = dA*u*u + dB*u + dC + fx(u)*du
        dq += 2*(df/(r-u)**2 - 2*f(u)*(dr-du)/(r-u)**3 - dA - dr - 2*du)
    return dr, dq


def legendre(roots, derivatives):
    r0, r1, r2 = roots
    v0, v1, v2 = derivatives
    c = 64*(r2-r0)
    assert c.bar() == 64*(r1-r0)
    x = c.bar()/c
    dx = (v1-v0 - x*(v2-v0))/(r2-r0)
    return x, dx, c


def valuation(n, p):
    if not n:
        raise ValueError("expected nonzero norm")
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


def at_five(z):
    """Unique prime above 5, with residue degree 1 and v(5)=2."""
    n = z.norm()
    return valuation(n.numerator, 5) - valuation(n.denominator, 5)


def depths(c):
    """Return depths at 2+, 3+, 5 and 29. Conjugation exchanges poles and zeros."""
    # O_K = Z[theta], theta=(1+w)/2, theta^2-theta-36=0.
    u, v = c.a-c.b, 2*c.b
    assert u.denominator == v.denominator == 1
    n, m = c.norm(), (c-c.bar()).norm()
    assert n.denominator == m.denominator == 1
    n, m = abs(int(n)), abs(int(m))
    assert gcd(n, m) == 1  # c and its conjugate are coprime as ideals
    for p in (2, 3):
        # The split primes have theta=1 (+) or 0 (-) in the residue field.
        assert (u+v) % p == 0 and u % p != 0
    # 5 and 29 ramify and have residue degree 1, as do all four split primes.
    i, j = valuation(n, 2), valuation(n, 3)
    k, l = valuation(m, 5), valuation(m, 29)
    assert n == 2**i * 3**j and m == 5**k * 29**l  # exhaustive support
    return i, j, k, l


def main():
    if not __debug__:
        raise SystemExit("Run without -O so all exact checks are enabled.")
    check_quotient()
    roots = (K(-9), (-385-25*w)/128, (-385+25*w)/128)
    assert all(f(r) == K(0) for r in roots)
    images = tuple(velu(r)[0] for r in roots)
    assert images == (K(F(-231, 4)), (2735-841*w)/128, (2735+841*w)/128)
    dr, dq = zip(*(moving_root(r) for r in roots))
    a, da, ca = legendre(roots, dr)
    t, dt, ct = legendre(images, dq)
    assert da/a == 50*w/261 and dt/t == 58*w/45
    s = (157+13*w)/72
    assert ct/ca == s**2
    assert (dt/da)*a*(1-a)/(t*(1-t)) == s**2/5

    source, target = depths(ca), depths(ct)
    assert source == (9, 5, 5, 1) and target == (5, 1, 1, 5)
    # Both touch 1 at the unique prime over 5. The Legendre equations
    # are integral there, with discriminant valuations <12 and unit c4.
    for x, depth in ((a, source[2]), (t, target[2])):
        delta = 16*x**2*(1-x)**2
        c4 = 16*(1-x+x**2)
        assert at_five(x) == at_five(c4) == 0
        assert at_five(delta) == 2*depth < 12
        assert at_five(c4**3/delta) < 0  # nonintegral j rules out CM
    assert at_five(s) == 0  # unit at 5, hence local Neron index zero
    # Away from 5 the dual composite [5] forces both local indices to zero.
    radical = 6*w  # (2)(3) times the two ramified primes
    ua, ut = a*(1-a)*ca/radical, t*(1-t)*ct/radical
    ratio = dt/da * ua/ut
    assert ratio == K(F(1, 5)) and ratio.norm() == F(1, 25)
    assert (at_five(ratio), at_five(1/ratio)) == (-2, 2)
    # Rechoosing only the target denominator generator keeps the ideal.
    unit = 12+w
    changed = ratio/unit
    assert unit.norm() == -1 and changed**2 != ratio**2
    assert abs(changed.norm()) == ratio.norm()
    print("Degree 5 over Q(sqrt(145)): quotient and derivatives verified.")
    print("Depths at 2+, 3+, 5, 29:", source, "->", target)
    print("Tangent ratio 1/5, valuation -2 at 5, absolute norm 1/25.")
    print("A unit changes the pointwise magnitude but preserves the absolute norm.")


if __name__ == "__main__":
    main()
