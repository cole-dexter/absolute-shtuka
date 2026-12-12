"""Run with sage -python. Compute CM endomorphisms on the actual p-adic curve."""

from sage.all import EllipticCurve, GF, Qp, Qq, ZZ


def parameter(point):
    return -point[0]/point[1]


def verify(p):
    split = p % 3 == 1
    K = Qp(p, prec=70) if split else Qq(ZZ(p*p), prec=70, names='w')
    curve = EllipticCurve(K, [0, 576])
    mark = curve(-K(15)/4, K(183)/8)
    count = EllipticCurve(GF(p), [0, 576]).cardinality()
    trace = p+1-count
    if split:
        zeta = K.zeta(3)
        # Choose the root of norm p and trace a_p acting inseparably.
        coeff = ZZ((4*p-trace**2)//3).sqrt()
        if ((trace+coeff)/2 + coeff*zeta).valuation() != 1:
            coeff = -coeff
        scalar = ZZ((trace+coeff)/2)
        alpha = scalar + coeff*zeta
        assert (alpha**2-trace*alpha+p).valuation() >= 50

        def frobenius(point):
            return scalar*point + coeff*curve(zeta*point[0], point[1])
    else:
        assert trace == 0
        alpha = -K(p)

        def frobenius(point):
            return -p*point

    assert alpha.valuation() == 1
    # The two points below agree on the original reduction. The difference
    # lives on the formal group, evaluated by the actual elliptic group law.
    delta = mark-frobenius(mark)
    depth = parameter(count*mark).valuation()
    assert parameter(delta).valuation() == depth >= 1
    if p in (163, 181):
        assert depth == (1 if p == 163 else 2)
    # Start in the identity disk at a point of depth one even at 181.
    x = K(p)**-2
    arg = curve(x, (x**3+576).sqrt())
    for j in range(1, 6):
        moved = frobenius(arg)
        a, b = parameter(arg), parameter(moved)
        assert (a.valuation(), b.valuation()) == (j, j+1)
        assert (b/a-alpha).valuation() >= 2
        # Same-level reduction kills the digit. Shifting one level makes
        # its multiplier a unit with residue alpha/p.
        assert (b/p**j).valuation() == 1
        assert ((b/p**(j+1))-(alpha/p)*(a/p**j)).valuation() >= 1
        assert parameter(delta).valuation() == depth+j-1
        arg, delta = moved, frobenius(delta)
    print(f"p={p}, contact depth {depth}, shifted slope {(alpha/p).residue()}")


if __name__ == "__main__":
    for prime in (5, 7, 11, 13, 17, 19, 31, 37, 43, 163, 181):
        verify(prime)
    print("CM shifts and displacement depths checked through five maps at 11 primes.")
