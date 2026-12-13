"""Ordinary and Frobenius Taylor coefficients with both frame poles and zeros."""
from collections import defaultdict
from fractions import Fraction as Q
from math import comb


def choose(n, k):
    return comb(n, k) if n >= 0 else (-1)**k*comb(k-n-1, k)


def coeff(b, c, n, z, k):
    # [w^k] (z+w-2)^b (z+w+1)^c (z+w)^n.
    return sum(choose(b, i)*choose(c, j)*choose(n, k-i-j) *
               Q(z-2)**(b-i)*Q(z+1)**(c-j)*Q(z)**(n-k+i+j)
               for i in range(k+1) for j in range(k-i+1))


def universal(b, c, n, J, cutoff):
    # Q(W)=(W-2)^b (W+1)^c W^n. Extract H(t)=(t-2)^(b-2J)(t+1)^(c-2J).
    # No evaluation point or auxiliary prime enters this coefficient matrix.
    assert cutoff <= 2*J
    out = defaultdict(int)
    for i in range(cutoff+1):
        for j in range(cutoff-i+1):
            for k in range(min(n, cutoff-i-j)+1):
                factor = choose(b, i)*choose(c, j)*comb(n, k)
                m = i+j+k
                for a in range(2*J-i+1):
                    x = comb(2*J-i, a)*(-2)**(2*J-i-a)
                    for l in range(2*J-j+1):
                        y = comb(2*J-j, l)
                        for h in range(m+1):
                            deg = a+l+n-k+m-h
                            assert deg <= 4*J+n and deg >= 0
                            out[h, deg] += factor*x*y*comb(m, h)*(-1)**(m-h)
    return {k: v for k, v in out.items() if v}


def test(b, c, n, J):
    good = universal(b, c, n, J, 2*J)
    bad = universal(b, c, n, J, 2*J-1)
    observed = 0
    for z in (-11, -3, 1, 6, 23):
        matrix = [[coeff(b-2*J, c-2*J, i, z, k) for k in range(J+1)]
                  for i in range(4*J+n+1)]
        # Simultaneous finite bound (4), tested as integrality in Z.
        factor = Q(z-2)**b*Q(z+1)**c / ((z-2)*(z+1))**(3*J)
        assert all((a/factor).denominator == 1 for row in matrix for a in row)
        # Exact polynomial coefficients over Q before reduction, W=z+Xi_0^P.
        for row in (good, bad):
            data = [[sum(v*matrix[i][t]*comb(h, k)*z**(h-k)
                         for (h, i), v in row.items() if h >= k)
                     for t in range(J+1)] for k in range(J+1)]
            expected = [[coeff(b, c, n, z, k)]+[Q(0)]*J for k in range(J+1)]
            if row is good:
                assert data == expected
            else:
                assert all(data[k][t] == expected[k][t] for k in range(J+1)
                           for t in range(J+1) if k+t < 2*J)
                observed += data[J][J] != expected[J][J]
        # Increasing b cannot simply be ignored at the finite places.
        assert Q(z-2)**b * Q(z+1)**c == coeff(b, c, 0, z, 0)
    assert observed >= 4
    return observed


if __name__ == "__main__":
    count = sum(test(*args) for args in ((4, -3, 2, 1), (8, -5, 3, 2),
                                        (-1, -4, 0, 3), (5, -11, 7, 4)))
    print(f"Rational Taylor probes at 20 centres, {count} detected errors at cutoff 2J-1.")
