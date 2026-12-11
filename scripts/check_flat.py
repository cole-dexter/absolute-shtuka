"""Exact checks for the dyadic degree-two map after adjoining a flex and a cube root.

Checks polynomial identities and valuation arithmetic. The formal group and
finite flat arguments that interpret the numbers are in the research notes.
"""

from fractions import Fraction as F


def cubic(x, a, b):
    return x * (x*x + a*x + b)


def flex(x, a, b):
    # At a root r, s^2 = f(r) and M = f'(r)/(2s) give M^2 = 3r+a.
    # Thus f(r+z) - (s+Mz)^2 = z^3, the identity for both model changes.
    return 4*cubic(x, a, b)*(3*x+a) - (3*x*x + 2*a*x + b)**2


def identities():
    # After clearing denominators the degrees are at most eight.
    # Nine distinct rational evaluations prove each polynomial identity.
    for x in map(F, range(1, 10)):
        image, slope = (x+1)**2/x, 1-1/x**2
        assert cubic(image, -5, 4) == cubic(x, 1, 1)*slope**2
        assert x**4 * flex(image, -5, 4) == flex(x, 1, 1)*(x**4-6*x*x-4*x-3)
        t = x-1
        assert flex(x, 1, 1) == 3*t**4 + 16*t**3 + 36*t*t + 36*t + 12
        assert flex(x, 1, 1) == 3*(t*t+2)**2 + 16*t**3 + 24*t*t + 36*t
        assert cubic(x, 1, 1) - x*x == 3*(t*t+2) - 4 + 4*t + t**3


def v2(n):
    assert n != 0
    return (n & -n).bit_length()-1


def ramification():
    # Temporarily normalize v(2)=1. The Newton polygon for t=r-1 has
    # just one edge. Its endpoints give the minimum, with no interior tie.
    vt = F(1, 2)
    terms = [v2(c)+i*vt for i, c in enumerate((12, 36, 36, 16, 3))]
    assert terms[0] == terms[-1] < min(terms[1:-1])
    # In the last two identities above the least term is unique.
    assert v2(36)+vt < min(v2(16)+3*vt, v2(24)+2*vt)
    v_t2_plus_2 = (v2(36)+vt)/2
    assert v_t2_plus_2 == F(5, 4) < min(v2(4), v2(4)+vt, 3*vt)
    # v((s-r)(s+r))=5/4. The factors differ by 2r of valuation 1.
    # Hence both valuations equal 5/8, forcing ramification index 8
    # in K(r,s) since the extension degree is at most 4*2.
    v_s_minus_r = v_t2_plus_2/2
    assert v_s_minus_r < 1 and v_s_minus_r.denominator == 4*2
    # u^3=2 contributes a coprime denominator and degree at most three.
    return v_s_minus_r.denominator * 3


def model(e, a, b, scale, v_s, v_m, offsets):
    # x=r+U^2 X, y=s+M U^2 X+U^3 Y, with scale=v(U).
    # Y^2 + (2M/U)XY + (2s/U^3)Y = X^3.
    assert e + v_m - scale > 0 and e + v_s - 3*scale == 0
    delta = 16*b*b*(a*a - 4*b)
    assert e*v2(delta) - 12*scale == 0  # integral with unit discriminant
    # For each marked root x_i, v(X_i) = v(x_i-r) - 2v(U) < 0.
    # In this formal neighborhood the conormal length is -v(X_i)/2.
    assert all(h < 2*scale and h % 2 == 0 for h in offsets)
    lengths = [scale-h//2 for h in offsets]
    assert sum(lengths) == e
    return lengths


def main():
    if not __debug__:
        raise SystemExit("Run without -O so all exact checks are enabled.")
    identities()
    e = ramification()
    assert e == 24
    # From now on v(2)=24. The source roots 0, zeta, zeta^2 all
    # reduce away from r=1 mod pi. M^2=4+3(r-1) has valuation e/2.
    u, t = e//3, e//2
    source = model(e, 1, 1, u, 0, t//2, [0, 0, 0])
    # r'=(r+1)^2/r, s'=s(r-1)(r+1)/r^2, so both have valuation e.
    # M'^2=3r'-5 is a unit. The ordered target roots are 0,1,4.
    assert 2*t == e
    target = model(e, -5, 4, 2*u, 2*t, 0, [e, 0, e])
    assert source == [8, 8, 8] and target == [4, 16, 4]
    # The raw quotient preserves dx/(2y). The minimal forms gain U
    # and U' respectively. Its kernel has x=0, the dual kernel x'=1.
    k = 2*u-u
    assert (k, e-k) == (source[0], target[1])
    for lengths, kernel in ((source, k), (target, e-k)):
        assert max(lengths) == max(kernel, e-2*kernel)
    # J=(1+zeta)^2/2. No poles, only the target has a contact.
    raw = -e+1
    corrected = -e - 2*max(source) + 2*max(target)
    assert (raw, corrected, raw-corrected) == (-23, -8, -15)
    assert corrected == 2*k-e
    print(f"e={e}, subgroup lengths {source} -> {target}")
    print(f"Original tangent {raw}, corrected {corrected}, differential {2*k-e}.")


if __name__ == "__main__":
    main()
