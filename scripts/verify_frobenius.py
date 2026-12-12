"""Optional SageMath check. Run sage -python scripts/verify_frobenius.py."""
from itertools import combinations

from sage.all import CyclotomicField, EllipticCurve, FunctionField, GF, PolynomialRing, QQ, prod


if not __debug__:
    raise SystemExit("Run without -O so the checks are enabled.")

K = CyclotomicField(3)
zeta = K.gen()
b = -2 - 3*zeta
assert b*b + b + 7 == 0
place = K.ideal(b)
assert place.is_prime() and place.norm() == 7

polynomials = PolynomialRing(K, "x")
x = polynomials.gen()
A = x*x - b*x + b
B = A(1-x)
D = b*x*x - b*x + 1
R = x*A**3 / D**3
assert x*A**3 + (1-x)*B**3 == D**3
assert R.derivative() == b*A**2*B**2 / D**4
assert R*(1-R) == x*(1-x)*(A*B/D**2)**3  # w^3=x(1-x)
assert max(R.numerator().degree(), R.denominator().degree()) == 7
extra = A*B*D
assert extra.degree() == 6 and extra.gcd(extra.derivative()) == 1
assert extra(0) != 0 and extra(1) != 0

# Reduce coefficients in the specified residue field, before forming R.
k = place.residue_field()
reduced_ring = PolynomialRing(k, "u")
u = reduced_ring.gen()
a, c, d = [reduced_ring([k(v) for v in f.list()]) for f in (A, B, D)]
assert k(b) == 0 and (a, c, d) == (u**2, (1-u)**2, 1)
assert u*a**3/d**3 == u**7
# In k(u)[w]/(w^3-u(1-u)) check the map on the other generator as well.
w_ring = PolynomialRing(reduced_ring.fraction_field(), "w")
w = w_ring.gen()
assert (w*a*c/d**2 - w**7) % (w**3-u*(1-u)) == 0
print("Degree 7, six extra geometric boundary points, derivative and Frobenius verified.")

# For the example clear the common denominator of A, B and D.
point = K(3)/128
U, V, W = [128**2 * f(point) for f in (A, B, D)]
triple = (3*U**3, 125*V**3, 128*W**3)
assert triple[0] + triple[1] == triple[2] and R(point) == triple[0]/triple[2]
ideals = [K.ideal(s) for s in triple]
assert all(left + right == K.ideal(1) for left, right in combinations(ideals, 2))
supports = [sorted((P.norm(), depth) for P, depth in ideal.factor()) for ideal in ideals]
assert supports == [
    [(3, 2), (127, 3), (14109103, 3)],
    [(13, 3), (19, 3), (25, 3), (968311, 3)],
    [(4, 7), (67, 3), (73, 3), (103, 3), (547, 3)],
]
assert prod(norm for support in supports for norm, depth in support) == 35428960667029263898994426100
for chart, support in zip(("0", "1", "infinity"), supports):
    print(f"At {chart}: (prime norm, contact depth) = {support}")

# Choose two distinct residue units and sample increasing depths in every chart.
for h in (1, 2, 3, 5):
    for unit in (1, zeta):
        t = unit*b**h
        images = [R(t), 1-R(1-t), 1/R(1/t)]
        assert t.valuation(place) == h
        assert all(y.valuation(place) == h+3 for y in images)
print("Depths h+3 verified at (b) for all three charts, h=1,2,3,5 and two units.")

# Use the actual elliptic group law on the generic point of C_1. Its two
# coordinates lie in a cubic extension of K(t), so these are map identities.
base = FunctionField(K, "t")
t = base.gen()
cubic = PolynomialRing(base, "v")
cover = base.extension(cubic.gen()**3 - t*(1-t), "v")
t, v = cover(t), cover.gen()
curve = EllipticCurve(cover, [0, 16])
P = curve(-4*v, 4*(1-2*t))

def cm_action(point, root):
    rho_point = curve(root*point[0], point[1])
    return (-2)*point - 3*rho_point

forward = cm_action(P, zeta)
backward = cm_action(P, zeta**2)
for point, conjugate in ((forward, False), (backward, True)):
    polynomials = (A, B, D)
    if conjugate:
        polynomials = [f.map_coefficients(lambda n: n.conjugate()) for f in polynomials]
    aa, bb, dd = [f(t) for f in polynomials]
    assert point[0] == -4*v*aa*bb/dd**2
    assert point[1] == 4*(1-2*t*aa**3/dd**3)
assert cm_action(forward, zeta**2) == cm_action(backward, zeta) == 7*P
print("Generic CM group-law maps agree in both coordinates. Both compositions equal [7].")

# The good model has full rational 3-torsion, so reduction of a
# normalized generator can be distinguished from a deck twist of Frobenius.
constant_curve = EllipticCurve(K, [0, 16])
torsion = [constant_curve(0)]
for sign in (1, -1):
    torsion.append(constant_curve(0, sign*4))
    torsion.extend(constant_curve(-4*zeta**i, sign*4*(1+2*zeta)) for i in range(3))
assert len(set(torsion)) == 9 and all(3*point == constant_curve(0) for point in torsion)

# At either prime the matching factor is Frobenius. The other stays
# separable of degree seven, hence gives the companion Verschiebung.
for prime, scalar in ((place, b), (K.ideal(b.conjugate()), b.conjugate())):
    residue = prime.residue_field()
    s = PolynomialRing(residue, "s").gen()
    assert residue(scalar) == 0 and residue(scalar.conjugate()) == -1
    companion_a = s**2+s-1
    companion_d = 1+s-s**2
    companion = s*companion_a**3/companion_d**3
    assert max(companion.numerator().degree(), companion.denominator().degree()) == 7
    assert companion.derivative() != 0

# Twist equation m*w^3=u*(1-u), at the same prime as above. Compute
# the cubic deck factor in the coordinate ring and count the entire curve.
counts = []
for m in map(k, range(1, 7)):
    equation = m*w**3-u*(1-u)
    assert (w*a*c/d**2 - m**2*w**7) % equation == 0
    count = 1 + sum(m*y0**3 == x0*(1-x0) for x0 in k for y0 in k)
    counts.append(count)
assert counts == [9, 12, 3, 3, 12, 9]
print("At 7 the three cubic twist classes give Frobenius traces -1, -4, 5.")

# Normalize at a marked section s.  The ratio removes even the deck ambiguity.
def branch(value):
    return A(value)*B(value)/D(value)**2

def mass(value):
    return value*(1-value)

def pointed(value, marked):
    return branch(value)/branch(marked)

s0 = K(3)/128
for marked in (s0, K(2), K(3), K(4), K(5), K(6)):
    L = pointed(x, marked)
    assert L(marked) == 1
    assert L**3 == mass(R)*mass(marked)/(mass(x)*mass(R(marked)))
    assert L == (mass(R)/mass(x))*R.derivative()(marked)/(
        mass(R(marked))/mass(marked)*R.derivative())
    assert R.derivative()/L**2 == R.derivative()(marked)
    assert k(branch(marked)) == k(mass(marked))**2
    assert (w*a*c/k(branch(marked)) - w**7) % (
        k(mass(marked))*w**3-u*(1-u)) == 0

# Both ways around the square with either generator of the relabeling group.
for perm, lift in ((lambda z: 1-z, lambda z: K(1)), (lambda z: 1/z, lambda z: -1/z)):
    assert R(perm(x)) == perm(R)
    assert lift(x)/lift(s0)*pointed(perm(x), perm(s0)) == (
        pointed(x, s0)*lift(R)/lift(R(s0)))
print("Pointed normalization, all nonboundary residues, differential and relabelings verified.")

# In a target boundary coordinate y, the integral frame is dy/y, including
# y = 1/R at infinity. The input s0 is an interior point at every new prime.
group_orders = []
for ideal, chart in zip(ideals, (R, 1-R, 1/R)):
    for prime, depth in sorted(ideal.factor(), key=lambda pair: pair[0].norm()):
        if prime.norm() in (3, 4, 25):
            continue
        assert chart(s0).valuation(prime) == depth == 3
        assert chart.derivative()(s0).valuation(prime) == 2
        assert (chart.derivative()(s0)/chart(s0)).valuation(prime) == -1
        order = EllipticCurve(prime.residue_field(), [0, 576]).cardinality()
        assert order % 21 == 0
        group_orders.append(order)
assert group_orders == [147, 14113764, 21, 21, 968436, 84, 84, 84, 588]
print("Nine first contacts: log pullbacks have a simple denominator and 21 divides every group order.")

# The extra coordinate in the division extension for 3/128.
# On the rational twist E_6, P_6 = (-15/4,183/8) reduces to (5,1).
k7 = GF(7)
e7 = EllipticCurve(k7, [0, 576])
mark7 = e7(k7(QQ(-15)/4), k7(QQ(183)/8))
assert mark7 == e7(5, 1)
assert e7.cardinality() == 9 and all(3*Q == e7(0) for Q in e7.points())
assert not any(3*Q == mark7 for Q in e7.points())
k343 = GF(7**3, "h")
e343 = e7.change_ring(k343)
mark343 = e343(5, 1)


def frob7(Q):
    return e343([x**7 for x in Q])


thirds = [Q for Q in e343.points() if 3*Q == mark343]
assert len(thirds) == 9
shift = frob7(thirds[0])-thirds[0]
assert shift == e343(3, 1)
assert shift != e343(0) and 3*shift == e343(0) and frob7(shift) == shift
for Q in thirds:
    assert frob7(Q)-Q == shift
    assert frob7(frob7(Q)) == Q+2*shift != Q
    assert frob7(frob7(frob7(Q))) == Q
print(f"All nine thirds of P_6 form three 7-Frobenius orbits of length three. Common shift {shift}.")


# Work with division polynomials to avoid enumerating all points over F_(7^9).
e9 = e7.change_ring(GF(7**9, "j"))
mark9 = e9(5, 1)
ninths = [Q for R3 in mark9.division_points(3) for Q in R3.division_points(3)]
assert len(ninths) == len(set(ninths)) == 81
for Q in ninths:
    assert 9*Q == mark9
    assert all(e9([x**(7**d) for x in Q]) != Q for d in (1, 3))
print("All 81 ninths have exact residue degree nine.")
