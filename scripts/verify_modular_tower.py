"""Check the two modular coordinates through unramified towers in MODULAR-CHECK.md.

Optional SageMath check, with no coefficient file required at level five.
"""
from sage.all import EllipticCurve, Zq
from sage.schemes.elliptic_curves.mod_poly import classical_modular_polynomial


if not __debug__:
    raise SystemExit("Run without -O to enable the arithmetic tests.")

p = 5
precision = 8
rings = {d: Zq(p**d, names=f"u{d}", prec=precision + 3) for d in [1, 2, 3, 6, 12]}
fields = {d: R.residue_field() for d, R in rings.items()}
phi = classical_modular_polynomial(p)
derivative = phi.derivative(phi.parent().gen(0))


def coordinate(x):
    R = x.parent()
    j = x.residue()
    poly = derivative if j**(p*p) == j else phi
    return poly(x, R.frobenius_endomorphism()(x))


def extend(x, target, embedding):
    """Map each Teichmüller digit by the chosen residue embedding."""
    source = x.parent()
    y = target.zero()
    assert x.precision_absolute() >= precision
    for i in range(precision):
        digit = x.residue()
        y += target.teichmuller(embedding(digit)) * p**i
        x = (x - source.teichmuller(digit)) >> 1
    return y.add_bigoh(precision)


def check_disk(d):
    R, k = rings[d], fields[d]
    j = k.multiplicative_generator()
    assert j not in (0, k(1728)) and j.minpoly().degree() == d
    assert EllipticCurve(j=j).is_ordinary()
    # Solve H(x) = 0 by inverting the semilinear digit map.
    c = k(-1) if d <= 2 else j**(p*p) - j
    center = R.teichmuller(j)
    for i in range(1, precision):
        residue = (coordinate(center) >> i).residue()
        step = (-residue / c)**(p**(d-1))
        center += p**i * R.teichmuller(step)
        assert coordinate(center).valuation() >= i + 1
    # Both branches must recover a root of the original modular relation.
    assert phi(center, R.frobenius_endomorphism()(center)).valuation() >= precision
    f = k.embeddings(fields[6])[0]
    g = fields[6].embeddings(fields[12])[0]
    h = next(e for e in k.embeddings(fields[12]) if e(j) == g(f(j)))
    for i in range(1, precision):
        x = center + p**i * R.teichmuller(j)
        y = coordinate(x)
        assert y.valuation() == i
        assert (y >> i).residue() == c*j**p
        intermediate = extend(x, rings[6], f)
        direct = extend(x, rings[12], h)
        composed = extend(intermediate, rings[12], g)
        assert (direct - composed).valuation() >= precision
        assert (coordinate(intermediate) - extend(y, rings[6], f)).valuation() >= precision
        assert (coordinate(composed) - extend(y, rings[12], h)).valuation() >= precision
    print(f"Verified residue degree {d} through 6 and 12 modulo {p}^{precision}.")


for degree in [1, 2, 3, 6]:
    check_disk(degree)
