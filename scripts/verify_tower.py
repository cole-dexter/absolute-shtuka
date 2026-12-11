"""Optional independent SageMath check. Run sage -python scripts/verify_tower.py."""
from itertools import product

from sage.all import AA, NumberField, QQ, ZZ, matrix, polygen, prod

if not __debug__:
    raise SystemExit("Run without -O so the checks are enabled.")


def contact_ideal(field):
    return prod(P for p in (2, 3, 5) for P in field.primes_above(p))


x = polygen(QQ)
K = NumberField(x**3 - 10, "a")
F, inclusion = K.galois_closure("b", map=True)
theta = inclusion(K.gen())
zeta = F.zeta(3)
for field, disc, norm in ((K, -300, 90), (F, -270000, 2700)):
    J = contact_ideal(field)
    assert field.discriminant() == disc
    assert J.norm() == norm
    assert abs(disc) * norm == 30**field.degree()
    if field == F:
        sextic_ideal = J
        assert sextic_ideal == F.ideal(theta * (1 - zeta))
    print(f"degree {field.degree()}, discriminant {disc}, radical norm {norm}")

# Compare the Fourier basis directly with an integral basis of the field.
basis = [(1 + zeta**i*theta + (zeta**i*theta)**2)/3 for i in range(3)]
integral_basis = basis + [zeta*h for h in basis]
assert all(h.is_integral() for h in integral_basis)
assert F.discriminant(integral_basis) == F.discriminant()
print("The six Fourier-basis elements span the full integer ring.")

# Enumerate all points that could beat 10-theta somewhere on [6.3,13].
# Costs live in the field of real algebraic numbers (exact comparisons).
theta_squared = AA(100)**(QQ(1)/3)
endpoints = [QQ(63)/10, QQ(13)]
assert all((r-10)**2 + theta_squared < 21 for r in endpoints)
unit_scale = (1-zeta)/3

def weighted_coordinates(weight):
    # If weight*|lambda*(a+b*zeta)/3|^2 <= 21 and weight > 4,
    # N=a^2-ab+b^2 < 16. Since N >= 3*max(a^2,b^2)/4, |a|,|b| <= 4.
    assert weight > 4
    terms = []
    for a, b in product(range(-4, 5), repeat=2):
        penalty = weight * (a*a - a*b + b*b)/3
        if penalty <= 21:
            terms.append((unit_scale*(a+b*zeta), penalty))
    return terms

b_terms = weighted_coordinates(theta_squared)
c_terms = weighted_coordinates(theta_squared**2)
winners = set()
tested = 0
# Re(A)=5a and Im(A)^2=25(2b-a)^2/3. Cost <= 21 somewhere in
# the interval forces 1 <= a <= 3 and |2b-a| <= 1, hence 0 <= b <= 2.
for a, b in product(range(1, 4), range(3)):
    imag_squared = QQ(25)/3*(2*b-a)**2
    if imag_squared > 21:
        continue
    A = 10*unit_scale*(a+b*zeta)
    for (B, b_cost), (C, c_cost) in product(b_terms, c_terms):
        y = A + B*theta + C*theta**2
        if y not in sextic_ideal:
            continue
        tested += 1
        # The quadratic terms r^2 cancel. Checking the two endpoints
        # certifies the sign of this cost difference on the whole interval.
        gaps = [(r-5*a)**2 + imag_squared + b_cost + c_cost
                - ((r-10)**2 + theta_squared) for r in endpoints]
        if gaps == [0, 0]:
            winners.add(y)
        else:
            assert min(gaps) > 0, (a, b, B, C, gaps)
assert winners == {10 - zeta**i*theta for i in range(3)}
print(f"{tested} ideal elements in the bounding box. Exactly three minimize throughout.")


def check_projections(field, intermediate_generators, expected_basis):
    # Use a Z-basis of the contact ideal. Include the trivial and full groups.
    basis = contact_ideal(field).basis()
    coords = matrix(QQ, [b.list() for b in basis]).transpose()
    maps = field.automorphisms()
    subgroups = [frozenset(g for g in maps if g(a) == a)
                 for a in [field.gen(), field(1)] + intermediate_generators]
    averages = {}
    for group in subgroups:
        values = [sum(g(b) for g in group) / len(group) for b in basis]
        averages[group] = coords.inverse() * matrix(QQ, [b.list() for b in values]).transpose()

    # Projected coordinates must be integers. The dual of the lattice spanned
    # by the rows of all averages gives precisely these coefficient vectors.
    rows = [row for P in averages.values() for row in P.rows()]
    row_lattice = (QQ**field.degree()).span(rows, ZZ)
    admissible = row_lattice.basis_matrix().inverse()
    assert admissible.denominator() == 1
    relations = []
    for left, right in product(subgroups, repeat=2):
        join = min((g for g in subgroups if g >= left | right), key=len)
        relations.extend((averages[left] * averages[right] - averages[join]).rows())
    # Enforce the two-projection identities on the integral lattice.
    constraints = matrix(QQ, relations) * admissible
    integers = (constraints.denominator() * constraints).change_ring(ZZ)
    lattice = admissible * integers.right_kernel_matrix().transpose()
    computed = (coords * lattice).transpose().rows()
    expected = [v.list() for v in expected_basis]
    space = QQ**field.degree()
    assert space.span(computed, ZZ) == space.span(expected, ZZ)
    index = abs(lattice.det()) if lattice.is_square() else "infinite"
    print(f"Degree {field.degree()} compatible shifts: rank {lattice.ncols()}, index {index}.")


# A primitive element of the biquadratic field is sqrt(5) + sqrt(13).
N = NumberField(x**4 - 36*x**2 + 64, "s")
s = N.gen()
r5, r13 = (s - 8/s)/2, (s + 8/s)/2
assert r5**2 == 5 and r13**2 == 13
check_projections(N, [r5, r13, r5*r13], [N(30), 6*r5, 30*r13, 6*r5*r13])
check_projections(F, [zeta, theta, zeta*theta, zeta**2*theta], [F(30), 10*(1 + 2*zeta)])
