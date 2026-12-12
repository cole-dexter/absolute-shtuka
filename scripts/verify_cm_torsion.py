"""Optional SageMath check. Run sage -python scripts/verify_cm_torsion.py.

The field calculations below certify exact torsion over the specified finite
fields of definition. The Frobenius scalar identities are separate inputs
to the argument bounding torsion over the full compositum of CM fields.
"""
from sage.all import CyclotomicField, EllipticCurve, GF, gcd


if not __debug__:
    raise SystemExit("Run without -O so the arithmetic assertions are active.")


def check_group(curve, points, order, primes):
    """Two good split primes bound the rational torsion over this field."""
    field = curve.base_field()
    assert len(set(points)) == order
    assert all(order*P == curve(0) for P in points)
    sizes = []
    for p in primes:
        factors = field.primes_above(p)
        assert len(factors) == field.absolute_degree() and all(P.norm() == p for P in factors)
        residue_curve = EllipticCurve(GF(p), [0, curve.a6()])
        assert residue_curve.discriminant() != 0
        sizes.append(residue_curve.cardinality())
    # Prime-to-residue-characteristic torsion injects by good reduction.
    # Each residue characteristic is excluded as torsion by the other bound.
    assert sizes[0] % primes[1] and sizes[1] % primes[0]
    assert gcd(sizes) == order
    print(f"b={curve.a6()}, degree {field.absolute_degree()}: order {order}; "
          f"point counts {list(zip(primes, sizes))}.")


def check_lambda_cubed():
    field = CyclotomicField(9)
    eta = field.gen()
    zeta = eta**3
    sqrt_minus_three = 1 + 2*zeta
    curve = EllipticCurve(field, [0, 16])
    P = curve(-4*(eta**3+eta**2+eta+1), -16*eta**5-8*eta**4-8*eta**2+8*eta+12)
    T = curve(-4, 4*sqrt_minus_three)
    assert 9*P == 3*T == curve(0) and 3*P != curve(0)
    points = [i*P + j*T for i in range(9) for j in range(3)]

    def lambda_action(point):
        if point == curve(0):
            return point
        return point - curve(zeta*point[0], point[1])

    assert all(lambda_action(lambda_action(lambda_action(Q))) == curve(0) for Q in points)
    assert lambda_action(lambda_action(P)) != curve(0)
    check_group(curve, points, 27, (19, 37))

    # b=16*d^3 is isomorphic after adjoining sqrt(d), here already in the field.
    d = -3
    twisted = EllipticCurve(field, [0, 16*d**3])
    images = [twisted(d*Q[0], d*sqrt_minus_three*Q[1]) if Q != curve(0)
              else twisted(0) for Q in points]
    check_group(twisted, images, 27, (19, 37))


def check_other_twists():
    field = CyclotomicField(3)
    zeta = field.gen()
    for d, square_root in ((1, field(1)), (-3, 1+2*zeta)):
        curve = EllipticCurve(field, [0, d**3])
        two_torsion = [curve(0)] + [curve(-d*zeta**i, 0) for i in range(3)]
        T = curve(0, d*square_root)
        assert 3*T == curve(0) and all(2*P == curve(0) for P in two_torsion)
        check_group(curve, [P+i*T for P in two_torsion for i in range(3)], 12, (7, 13))

    # The marked E_6 of 3/128 has b=576. Its known points already reach
    # the reduction bound over K, and the conjugation proof extends this to C.
    curve = EllipticCurve(field, [0, 576])
    T = curve(0, 24)
    assert 3*T == curve(0)
    check_group(curve, [curve(0), T, -T], 3, (7, 31))

    # Deliberate control: b=2 has only 3 torsion points over Q(zeta_8)
    # but b/16=(1/2)^3, so its full group over C has order 27.
    field = CyclotomicField(8)
    eta = field.gen()
    curve = EllipticCurve(field, [0, 2])
    T = curve(0, eta + 1/eta)  # square root of two
    assert 3*T == curve(0)
    check_group(curve, [curve(0), T, -T], 3, (41, 73))


def check_scalar_bounds():
    field = CyclotomicField(3)
    zeta = field.gen()
    sqrt_minus_three = 1 + 2*zeta
    beta, pi = -2-3*zeta, 4+3*zeta
    assert beta.norm() == 7 and pi.norm() == 13
    assert beta-beta.conjugate() == -3*sqrt_minus_three
    assert pi-pi.conjugate() == 3*sqrt_minus_three
    assert field.ideal(3*sqrt_minus_three) == field.ideal((1-zeta)**3)
    assert ((1-zeta)**3).norm() == 27  # degree of the CM map over its CM field
    bounds = []
    for scalar, coefficient in ((beta, 18), (pi, 36)):
        difference = scalar**3-scalar.conjugate()**3
        assert difference == coefficient*sqrt_minus_three
        for sign in (-1, 1):
            for i in range(3):
                unit = sign*zeta**i
                twisted = unit*scalar
                assert twisted**3-twisted.conjugate()**3 == sign*difference
        bounds.append(field.ideal(difference))
    assert bounds[0]+bounds[1] == field.ideal(2*(1-zeta)**5)
    print("Conjugate cubed-Frobenius differences and their ideal (2*(1-zeta)^5) verified.")


check_lambda_cubed()
check_other_twists()
check_scalar_bounds()
