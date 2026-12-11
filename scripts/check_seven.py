#!/usr/bin/env python3
"""Exact 7-isogeny and local comparison at 7. Run with python3, no packages."""

from fractions import Fraction as F


# Complete the square on Tate's curve. Dots are t-derivatives at t=-2.
t = F(-2)
b, c = t*t*(t-1), t*(t-1)
db, dc = t*(3*t-2), 2*t-1
A, B, C = (1-c)**2/4 - b, -b*(1-c)/2, b*b/4
dA, dB, dC = -(1-c)*dc/2 - db, (b*dc-db*(1-c))/2, b*db/2


def f(x):
    return ((x+A)*x+B)*x+C


def fx(x):
    return (3*x+2*A)*x+B


def df(x):
    return (dA*x+dB)*x+dC


def add_P(x, y):
    slope = fx(x)/(2*y) if x == 0 else (y+b/2)/x
    X = slope**2 - A - x
    return X, slope*(x-X) - y


def kernels():
    for u, du in ((F(0), 0), (b, db), (c, dc)):
        # Each +/- pair contributes h(x)-x terms m/(x-u) + n/(x-u)^2.
        m, n = 2*fx(u), 4*f(u)
        dm = 2*((6*u+2*A)*du + 2*dA*u + dB)
        dn = 4*(df(u) + fx(u)*du)
        yield u, du, m, n, dm, dn


def quotient():
    P = (F(0), -b/2)
    P2 = add_P(*P)
    P3 = add_P(*P2)
    assert f(0) == P[1]**2 and P2[0] == b and P3[0] == c
    assert add_P(*P3) == (c, -P3[1])  # 4P=-3P
    # Match coefficients at infinity in h'(x)^2 f(x)=g(h(x)),
    # where h(x)=x+T/x+W/x^2+... . The x^2 coefficient remains A.
    T = W = dT = dW = F(0)
    for u, du, m, n, dm, dn in kernels():
        T += m
        W += u*m+n
        dT += dm
        dW += du*m+u*dm+dn
    B1, C1 = B-5*T, C-4*A*T-7*W
    dB1, dC1 = dB-5*dT, dC-4*(dA*T+A*dT)-7*dW
    assert (A, B1, C1) == (F(73, 4), -2340, -122394)
    assert (dA, dB, dC, dB1, dC1) == (F(-57, 2), 70, -96, 3855, 442405)

    # h=P/D has degrees 7,6. After multiplying the identity by D^4,
    # both the residual and its t-derivative have degree <=27 in x.
    # At points where the residual vanishes, its derivative need only
    # be checked before clearing denominators. Use 28 distinct nonpoles.
    for x in map(F, range(7, 35)):
        h, hx, dh, dhx = x, F(1), F(0), F(0)
        for u, du, m, n, dm, dn in kernels():
            z = x-u
            h += m/z + n/z**2
            hx -= m/z**2 + 2*n/z**3
            dh += dm/z + (m*du+dn)/z**2 + 2*n*du/z**3
            dhx -= dm/z**2 + 2*(m*du+dn)/z**3 + 6*n*du/z**4
        assert hx**2*f(x) == ((h+A)*h+B1)*h+C1
        assert 2*hx*dhx*f(x) + hx**2*df(x) == (
            ((3*h+2*A)*h+B1)*dh + dA*h**2 + dB1*h + dC1)
    return B1, C1, dB1, dC1


def root_velocity(linear, constant, dlinear, dconstant, D):
    # A moving root r satisfies r'=D(r) iff f_x D + dot(f) = 0 mod f.
    # Verify the full degree-four polynomial identity at five points.
    d0, d1, d2 = D
    for x in map(F, range(5)):
        lhs = (3*x*x+2*A*x+linear)*((d2*x+d1)*x+d0) + (dA*x+dlinear)*x+dconstant
        rhs = (3*d2*x+3*d1-A*d2)*(((x+A)*x+linear)*x+constant)
        assert lhs == rhs
    # For lambda=(r2-r0)/(r1-r0), subtract the logarithmic derivatives
    # of r2-r0 and r1-r2. Only D2*(r0-r1) survives.
    return d2


def v7(x):
    if not x:
        raise ValueError("expected a nonzero rational")
    v = 0
    while x.numerator % 7 == 0:
        v += 1
        x /= F(7)
    while x.denominator % 7 == 0:
        v -= 1
        x *= 7
    return v


def local_data(linear, constant, expected):
    # Depress the cubic. The curve discriminant is 16 times its discriminant.
    a = linear - A**2/3
    z = constant - A*linear/3 + 2*A**3/27
    disc = -4*a**3 - 27*z**2
    assert (v7(a), v7(z), v7(disc)) == expected
    # x=7^(2k) X, y=7^(3k) Y after translation.
    k = v7(disc)//12
    a, z = a/7**(4*k), z/7**(6*k)
    disc = -4*a**3 - 27*z**2
    assert v7(a) >= 1 and v7(z) == 1 and v7(disc) == 2
    unit = disc/49
    assert unit.numerator % 7 == (4*unit.denominator) % 7
    # Eisenstein and square discriminant (Hensel) give a totally ramified
    # cubic splitting field. The isogeny identifies the two fields on E[2].
    # With v(7)=3 all three scaled roots have v=1. Differences have v>=1,
    # and their squared product has v=6, so every difference has v=1.
    return k, v7(a), v7(z)


def compare(source, target, e, d_ratio):
    # e=3 on the splitting field. Adjoining a seventh root of its
    # uniformizer is Eisenstein, giving the second test with e=21.
    spacings, scales = [], []
    for k, va, vz in (source, target):
        extra = (2*e)//12
        assert va*e >= 4*extra and vz*e >= 6*extra
        assert 2*e - 12*extra == 6  # integral and minimal in both tests
        scales.append(k*e+extra)
        spacings.append((1+6*k)*(e//3))
    # All three pairwise spacings have the same valuation on each side.
    # Thus lambda and 1-lambda are units, and no contact term contributes.
    tangent = v7(d_ratio)*e + spacings[1] - spacings[0]
    # The raw map preserves dx/y. Each coordinate rescaling multiplies
    # that differential by its scale, so the two extra factors cancel.
    index = scales[1]-scales[0]
    assert index == e and tangent == 2*index-e == e
    print(f"e={e}: raw spacing valuations {spacings}, Neron index exponent {index}, "
          f"tangent valuation {tangent}")


def main():
    if not __debug__:
        raise SystemExit("Run without -O so all exact checks are enabled.")
    B1, C1, dB1, dC1 = quotient()
    src = root_velocity(B, C, dB, dC, (F(-1, 7), F(-47, 84), F(1, 21)))
    dst = root_velocity(B1, C1, dB1, dC1, (F(-456, 49), F(-719, 588), F(1, 147)))
    assert dst/src == F(1, 7)
    print("Degree 7: quotient and derivative identities verified. D2 ratio =", dst/src)
    source = local_data(B, C, (1, 1, 2))
    target = local_data(B1, C1, (6, 7, 14))
    for e in (3, 21):
        compare(source, target, e, dst/src)


if __name__ == "__main__":
    main()
