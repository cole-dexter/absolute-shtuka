"""Independent SageMath check of the two removal arrows in EMPTY-CORNER.md."""
from sage.all import GF, HyperellipticCurve, PolynomialRing, ZZ, identity_matrix, matrix


def removal(p):
    x = PolynomialRing(GF(p), 'x').gen()
    curve = HyperellipticCurve(x**5 + x**2 + 2)
    c = curve.frobenius_polynomial()
    print(f"p={p}, Frobenius polynomial {c}")
    assert c.is_irreducible() and c.degree() == 4
    assert list(c) == {5: [25, -5, 5, -1, 1], 11: [121, -33, 7, -3, 1]}[p]
    return matrix(ZZ, [[a * p**j for j, a in enumerate(c)]])


def main():
    a, b = removal(5), removal(11)
    # Tensor order is first prime, second prime, Lie component.
    axis = identity_matrix(ZZ, 5)
    lie = identity_matrix(ZZ, 2)
    alpha = axis.tensor_product(b).tensor_product(lie)
    beta = a.tensor_product(axis).tensor_product(lie)
    relation = alpha.stack(-beta)
    assert relation.dimensions() == (20, 50)
    assert relation.elementary_divisors() == [1]*10 + [25*121]*8 + [0, 0]
    # Rather than specifying the missing arrows, recover them from the
    # primitive integral left kernel, up to a change of basis in the output.
    output = relation.left_kernel().basis_matrix()
    assert output.base_ring() == ZZ and output.dimensions() == (2, 20)
    assert output.elementary_divisors() == [1, 1]
    for image, exponent in [(output[:, :10], 25), (output[:, 10:], 121)]:
        assert image.elementary_divisors() == [exponent, exponent]
    print("Recovered rank 2, indices 25^2 and 121^2, torsion (Z/3025)^8.")


if __name__ == "__main__":
    main()
