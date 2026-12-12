"""Independent finite certificates for the marked Galois image.

Run sage -python scripts/verify_affine_image.py. In each row the first two
reductions certify the full linear image. The third proves that a Galois
element fixing every p-torsion point still moves every p-th part of U.
These are explicit checks at six levels, with no extrapolation in p.
"""

from sage.all import EllipticCurve, GF, PolynomialRing, QQ, ZZ, prime_divisors


if not __debug__:
    raise SystemExit("Run without -O so the arithmetic assertions are active.")


# (division level p, prime of a transvection, prime of a primitive quadratic
# Frobenius eigenvalue, prime of a nonzero translation). No database needed.
CERTIFICATES = {
    -1: [(2, 17, 3, 67), (3, 43, 2, 811), (5, 61, 3, 1181),
         (7, 43, 5, 68447), (11, 23, 7, 8317), (13, 677, 11, 311533)],
    221: [(2, 11, 3, 89), (3, 139, 2, 13), (5, 101, 3, 6491),
          (7, 127, 5, 11579), (11, 1409, 13, 83689), (13, 1483, 11, 19319)],
    -223: [(2, 53, 3, 17), (3, 43, 2, 223), (5, 31, 3, 3851),
           (7, 71, 17, 49547), (11, 661, 19, 313699), (13, 599, 11, 110917)],
}


def reduction(E, p, q):
    assert ZZ(q).is_prime() and p != q and E.discriminant() % q != 0
    return E.change_ring(GF(q))


def check_linear(E, p, q1, q2):
    # det = 1 mod p and #E(F_q1) = 0 mod p give a repeated eigenvalue 1.
    # If Frobenius were identity, the order would be divisible by p^2.
    n = reduction(E, p, q1).cardinality()
    assert q1 % p == 1 and n.valuation(p) == 1
    # A primitive eigenvalue over F_(p^2) rules out a common invariant
    # line and its norm generates F_p^*. The two conjugate transvections
    # on distinct lines then yield SL_2, and the determinant gives GL_2.
    a = q2 + 1 - reduction(E, p, q2).cardinality()
    R = PolynomialRing(GF(p), "t")
    t = R.gen()
    f = t*t - a*t + q2
    assert f.is_irreducible()
    order = p*p - 1
    assert pow(t, order, f) == 1
    assert all(pow(t, int(order // r), f) != 1 for r in prime_divisors(order))


def check_fiber(E, p, q, polynomial):
    reduced = reduction(E, p, q)
    U = reduced(0, 0)
    assert not (2*U).is_zero()
    # Enumerate rational points above the division polynomial's roots.
    # Counting x-values alone would miss a possible action by minus one.
    torsion = [reduced(0)]
    for x in reduced.division_polynomial(p).roots(multiplicities=False):
        torsion.extend(reduced.lift_x(x, all=True))
    assert len(set(torsion)) == p*p
    assert all((p*T).is_zero() for T in torsion)

    # x([p]R) = x(U) = 0. Each root has one lift to [p]R=U and
    # the opposite lift to [p]R=-U, since U != -U. Test the finite
    # Frobenius permutation directly by factor degrees.
    f = polynomial.change_ring(GF(q))
    assert f.degree() == p*p and f.is_squarefree()
    assert sorted((g.degree(), m) for g, m in f.factor()) == [(p, 1)]*p

    # Negative control. Multiplication by p erases the translation at
    # this level. This works even if [p]U happens to reduce to O.
    target = p*U
    control = [U + T for T in torsion]
    assert len(set(control)) == p*p and all(p*R == target for R in control)


def check_family(A, rows):
    E = EllipticCurve(QQ, [0, 0, 1, A, 0])
    delta = E.discriminant()
    assert A % 6 == 5 and delta == -64*A**3 - 27 and delta.valuation(37) == 1
    for p, q1, q2, q in rows:
        assert ZZ(p).is_prime()
        check_linear(E, p, q1, q2)
        f = E.multiplication_by_m(p, x_only=True).numerator().monic()
        assert f.degree() == p*p and f.is_irreducible()
        check_fiber(E, p, q, f)
        if p == 2:
            x = f.parent().gen()
            assert f == x**4 - 2*A*x**2 - 2*x + A**2
            # Complex conjugation acts as two swaps, or just one.
            assert f.number_of_real_roots() == (0 if delta > 0 else 2)
            assert f.galois_group().order() == 24
        print(f"A={A}, p={p}, witnesses {q1}, {q2}, {q}. "
              f"U gives {p} cycles of length {p}, [p]U gives {p*p} fixed points.")


def check_real_halves():
    """Verify the paired example and four marks with increasing height."""
    E = EllipticCurve(QQ, [0, 0, 1, -445, 0])
    U, V = E(0, 0), E(-17, 51)
    double_x = E.multiplication_by_m(2, x_only=True)
    points = [U + 2*j*V for j in range(4)]
    for P in points + [V, U - V]:
        f = (double_x - P[0]).numerator().monic()
        assert f.degree() == 4 and f.is_irreducible()
        assert f.number_of_real_roots() == (4 if P == U - V else 0)
    # Exponentiate six times the scaled log-height bound (3), so all
    # comparisons with the unknown canonical height use exact integers.
    def scale_squared(P):
        x = P[0]
        return max(x.numerator()**2, 445*x.denominator()**2)
    for P, Q in zip(points, points[1:]):
        assert scale_squared(P)**3 * 9**2 < scale_squared(Q)**3 / 4
    print("A=-445: six irreducible quartics, four real halves only for U-V.")
    print("Heights of U+2jV strictly increase for j=0,1,2,3.")


if __name__ == "__main__":
    check_real_halves()
    for coefficient, certificates in CERTIFICATES.items():
        check_family(coefficient, certificates)
