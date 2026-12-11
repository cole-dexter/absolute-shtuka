"""Degree-two negative control and the separate three-curve node calculation."""
from fractions import Fraction as F
from math import gcd


def quotient(x, a, b):
    # y^2 = x(x^2 + a x + b), quotient by (0,0).
    return x + a + b/x, 1 - b/x**2


def check_family():
    # Clear x^3. The difference has degrees at most 6 in x and 8 in t.
    # Also check the derivative identity after clearing (1+t)^6.
    for t in map(F, range(2, 12)):
        a, b = -1-t*t, t*t
        for x in map(F, range(1, 8)):
            X, slope = quotient(x, a, b)
            assert slope**2*x*(x*x+a*x+b) == X*(X+(1+t)**2)*(X+(1-t)**2)
        target = 4*t/(1+t)**2
        derivative = 4*(1-t)/(1+t)**3
        assert derivative*b*(1-b) == (2*t)*target*(1-target)*(1+t)**2/2

    # Pairs represent a + b*zeta with zeta^2 = -1-zeta.
    def mul(u, v):
        a, b = u
        c, d = v
        return a*c-b*d, a*d+b*c-b*d

    zeta = (0, 1)
    assert mul((1, 1), (1, 1)) == zeta  # target = 4*zeta/zeta
    assert mul(zeta, zeta) == (-1, -1)
    # Both zeta^2 and 1-zeta^2 remain nonzero in F_4.
    for a, b in [(-1, -1), (2, 1), (1, 1)]:
        assert a % 2 or b % 2

    for e in (1, 2):
        # On the target y^2 = x^3 - 5x^2 + 4x, replace x by u^2 X,
        # y by u^3 Y + u^2 X in the ramified case u=sqrt(2).
        power = e-1
        if power:
            u_squared = F(2)
            assert (-5-1)/u_squared == -3 and 4/u_squared**2 == 1
        assert 4*e < 12 and 0 <= 8*e-12*power < 12
        tangent, differential = 1-e, 2*power-e
        assert tangent-differential == (1 if e == 1 else -1)
        print(f"Degree 2, e={e}: tangent {tangent}, differential {differential}")


def check_nodes():
    for z in map(F, range(1, 9)):
        X, slope = quotient(z, 22, -135)
        assert slope**2*z*(z*z+22*z-135) == X*(X**2-44*X+1024)
        # After scaling, pullback of X2*omega2 minus (X1-4)*omega1
        # is -d(W/z)/4, where omega1=dz/W.
        assert X/8 - ((z+27)/4-4) == -(z+135/z)/8
    b2, b4, b8 = -11, 8, -16
    c4, delta = b2**2-24*b4, -b2**2*b8-8*b4**3
    assert (c4, delta, gcd(c4, delta)) == (-71, -2160, 1)
    nodes = []
    for p in (2, 3, 5):
        singular = [(x, y) for x in range(p) for y in range(p)
                    if (y*y+x*y-x**3+3*x*x-4*x) % p == 0
                    and (y-3*x*x+6*x-4) % p == (2*y+x) % p == 0]
        assert len(singular) == 1
        nodes.append(singular[0][0])
    assert nodes == [0, 1, 2]
    assert all((8+x) % p == 0 for x, p in zip(nodes, (2, 3, 5)))
    assert 12 + 3*(-4 + 2*8) == 6*8

    # For each curve use gamma in the indicated open interval. Distance
    # differences are affine in gamma, so it suffices to check the endpoints.
    # In each parity class only the nearest real progression can minimize.
    for m, limits, best in [(-12, (2, 6), {(0, 0)}),
                            (12, (4, 6), {(-1, -1), (-1, 1)}),
                            (8, (0, 1), {(0, 0)})]:
        for g in limits:
            assert abs(g+m) < 30  # |a| >= 4 cannot improve on a=b=0
            scores = {(a, b): (g+m+15*a)**2+75*b*b for a in range(-3, 4)
                      for b in ((-1, 1) if a % 2 else (0,))}
            winners = {p for p in scores if scores[p] == min(scores.values())}
            assert winners >= best
            if winners != best:
                assert m == -12 and g == 2  # strict lower bound on gamma0
    print("Degree-six chain, nodes and nearest lifts over Q(sqrt(3)) verified.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so all exact checks are enabled.")
    check_family()
    check_nodes()
