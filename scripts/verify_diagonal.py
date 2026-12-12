"""SageMath checks for the diagonal Frobenius comparison at 5 and 7."""

from sage.all import CyclotomicField, EllipticCurve, PolynomialRing, QQ, Qp


if not __debug__:
    raise SystemExit("Run without -O so the arithmetic assertions are active.")


def quotient(p):
    if p == 7:
        K = CyclotomicField(3)
        beta = -2 - 3*K.gen()
        v = K.ideal(beta)
        x = PolynomialRing(K, 'x').gen()
        D = 1 + beta*(x**2-x)
        h = 2
    else:
        assert p == 5
        v = p
        x = PolynomialRing(QQ, 'x').gen()
        X = -36*x*(1-x)
        # psi_5 in X = abscissa^3 on the rescaled curve.
        D = 32*(X+9)**2*(X**2+180*X-648) - 27*X*(X+36)**3
        D /= D[0]
        h = 8
    A = D.reverse(h)
    F = x*A**3/D**3
    J = x*F.derivative()/(p*F)
    assert F(1-x) == 1-F and F(1/x) == 1/F
    assert A[0].valuation(v) == 1
    assert all(A[i].valuation(v) >= 1 for i in range(h))
    for i in (1, 2, 3, 6, 12):
        z = D.base_ring()(p**i)
        for _ in range(2):
            assert F(z).valuation(v) == z.valuation(v)+3
            assert J(z).valuation(v) == -1
            z = F(z)
    for i in range(2, p):
        assert J(D.base_ring()(i)).valuation(v) == 0
    # Check the complete inverse fiber by its Newton polygon. At m>1
    # these are model inputs and need not be points of the fixed orbit.
    degree = 3*h + 1
    for m in (1, 2, 3, 8):
        inverse = x*A**3 - p**(3*m)*D**3
        hull = []
        for i, coeff in enumerate(inverse.list()):
            if not coeff:
                continue
            height = coeff.valuation(v)
            while len(hull) >= 2:
                (j, a), (k, b) = hull[-2:]
                if (b-a)*(i-k) < (height-b)*(k-j):
                    break
                hull.pop()
            hull.append((i, height))
        expected = [(0, 3*m), (degree, 0)]
        if m >= 2:
            expected.insert(1, (1, 3))
        assert hull == expected, hull
    # Actual contact depths on the fixed orbit, in the chart at its label.
    E = EllipticCurve(QQ, [0, 576])
    P = E(-QQ(15)/4, QQ(183)/8)
    for n in range(1, 13):
        t = (1-(n*P)[1]/24)/2
        z = max((t, 1-t, 1/t), key=lambda u: u.valuation(p))
        h0 = z.valuation(p)
        z = D.base_ring()(z)
        assert J(z).valuation(v) == -int(h0 > 0)
        assert F(z).valuation(v) == h0 + 3*int(h0 > 0)
    print(f"p={p}: logarithmic derivative and first twelve multiples verified.")


def ramified(e, expected):
    k = Qp(7, 50)
    x = PolynomialRing(k, 'x').gen()
    beta, = [b for b in (x**2+x+7).roots(multiplicities=False) if b.valuation() == 1]
    L = k.extension(x**e - 7, names='u')
    y = PolynomialRing(L, 'y').gen()
    A = y**2 - beta*y + beta
    D = 1 + beta*(y**2-y)
    F = y*A**3/D**3
    J = y*F.derivative()/(7*F)
    z = L.gen()
    scores = []
    for _ in range(len(expected)):
        score = -QQ(J(z).valuation())/e
        image = F(z)
        assert QQ(image.valuation()-z.valuation())/e == 3*score
        scores.append(score)
        z = image
    assert scores == expected, scores
    print(f"e={e}: successive costs in units of log 7 are {scores}.")


quotient(5)
quotient(7)
ramified(2, [QQ(3)/2, 1, 1])
ramified(4, [QQ(1)/2, 1, 1])
ramified(20, [QQ(1)/10, QQ(7)/10, 1])
