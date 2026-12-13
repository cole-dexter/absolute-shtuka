"""The full infinitesimal order-two maps at 5 for y² = x³ + 5a x + 576."""
from fractions import Fraction
from math import comb


def residue(a, modulus=5):
    return a.numerator * pow(a.denominator, -1, modulus) % modulus


def logarithm(limit):
    # s=-1/y satisfies s=z³+576s³ for z=-x/y, and eta/dz=ds/d(z³).
    return {6*k+1: Fraction(comb(3*k, k)*576**k, 6*k+1)
            for k in range((limit-2)//6+1)}


def deformed_logarithm(a, limit):
    # Residue of T^(-n) dx/(2y) with T=-x/y. Use exact integer binomials.
    out = {}
    for n in range(1, limit, 2):
        q = n//2
        coefficient = sum(comb(q, i)*comb(q-i, (q-2*i)//3) * (5*a)**i * 576**((q-2*i)//3)
                          for i in range((-q) % 3, q//2+1, 3))
        if coefficient:
            out[n] = Fraction(coefficient, n)
    return out


def infinitesimal_map(a):
    # Z^625=0, T=Z^25. [25](Z) reduces to Z^625 by the Frobenius equation.
    # Its value is therefore a multiple of 5 in this truncated ring. Applying
    # the formal logarithm changes it by zero modulo 125.
    log = deformed_logarithm(a, 625)
    if a == 0:
        assert log == logarithm(625)
    f = {i: residue(25*c, 125) for i, c in log.items()}
    assert all(a % 5 == 0 for a in f.values())
    # First output after the zero slot is [25](Z^5)/5 mod 25. All terms
    # of its fifth power vanish mod (25,Z^625), so the next is [25](Z^25)/25.
    first = {5*i: a//5 for i, a in f.items() if 5*i < 625}
    assert all(a % 5 == 0 or j >= 125 for j, a in first.items())
    assert all(a % 25 == 0 for i, a in f.items() if i < 25)
    assert all(j % 25 == 0 for j, a in first.items() if a % 5)
    x = {j//25: a % 5 for j, a in first.items() if a % 5}
    y = {i: a//25 for i, a in f.items() if i < 25 and a}
    expected = {1: 1, 7: 4, 19: 1}
    if a:
        expected[5] = 2*a % 5
    assert x == {5: 4} and y == expected
    # In W[2], F + V = (x^5, y^5+x) since the first slot of V is zero.
    assert all(5*i >= 25 for i in x)
    assert {5*i: -a % 5 for i, a in y.items() if 5*i < 25} == x
    return x, y


# Exact series in two parameters modulo X^25 and Y^25. Use the elliptic
# formal group law over Q, reducing only after the denominators cancel.
def add(a, b, scale=1):
    out = a.copy()
    for e, c in b.items():
        out[e] = out.get(e, 0)+scale*c
    return {e: c for e, c in out.items() if c}


def mul(a, b):
    out = {}
    for (i, j), c in a.items():
        for (k, l), d in b.items():
            if i+k < 25 and j+l < 25:
                e = i+k, j+l
                out[e] = out.get(e, 0)+c*d
    return out


def evaluate(poly, t):
    # Ascending powers, retaining all terms of degree below 25 in each input.
    out, power = {}, {(0, 0): 1}
    for i in range(1, max(poly)+1):
        power = mul(power, t)
        if i in poly:
            out = add(out, power, poly[i])
    return out


def check_scalar(a):
    # F_25 = F_5[λ]/(λ²-2). Teichmüller multiplication by λ on W[2]
    # acts by λ in slot 0 and λ^5 = -λ in slot 1.
    def shear(x, y):
        return x, tuple((t-2*a*s) % 5 for s, t in zip(x, y))

    def scale(x, y):
        return (2*x[1] % 5, x[0]), (-2*y[1] % 5, -y[0] % 5)

    field = [(r, s) for r in range(5) for s in range(5)]
    for x in field:
        for y in field:
            commutes = shear(*scale(x, y)) == scale(*shear(x, y))
            assert commutes == (not a or x == (0, 0))


def check():
    X, Y = {(1, 0): 1}, {(0, 1): 1}
    log = logarithm(49)
    total = add(evaluate(log, X), evaluate(log, Y))
    law = total
    # The first nonlinear term has degree seven, so each iteration gains six.
    nonlinear = {i: a for i, a in log.items() if i != 1}
    for _ in range(8):
        law = add(total, evaluate(nonlinear, law), -1)
    assert evaluate(log, law) == total
    reduced = {e: residue(c) for e, c in law.items() if residue(c)}
    # All five lifts have the same reduced formal group law.
    for a in range(5):
        x, y = infinitesimal_map(a)
        # chi(X+_E Y) = chi(X) +_W chi(Y), including the Witt carry.
        carry = {(5*i, 5*(5-i)): -(comb(5, i)//5)*x[5]**5 for i in range(1, 5)}
        for component, extra in ((x, {}), (y, carry)):
            expected = add(add(evaluate(component, X), evaluate(component, Y)), extra)
            difference = add(evaluate(component, reduced), expected, -1)
            assert all(c % 5 == 0 for c in difference.values())
        assert any(c % 5 for c in carry.values())
        # Undo (x,y) -> (x,y-2a x) on the entire infinitesimal kernel.
        assert {i: c % 5 for i, c in add(y, x, 2*a).items() if c % 5} == {1: 1, 7: 4, 19: 1}
        check_scalar(a)
    print("At 5, χ₂(T) = (−T⁵, T + 2aT⁵ + 4T⁷ + T¹⁹) modulo T²⁵. "
          "Verified all five group laws and the quadratic scalar test.")


if __name__ == "__main__":
    check()
