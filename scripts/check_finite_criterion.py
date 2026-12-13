"""Integer lattice basis, projections, and distances in the rational criterion."""
from fractions import Fraction as Q
from math import gcd, prod
from itertools import product

from check_logarithmic_mark import factors
from check_carry_compression import cross, norm


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def scale(x, t):
    return tuple(t*a for a in x)


def subtract(x, y, t):
    return tuple(a-t*b for a, b in zip(x, y))


def row_vectors(x):
    entries = [factors(u.numerator) if u.denominator == 1 else
               {p: factors(u.numerator)[p]-factors(u.denominator)[p]
                for p in factors(u.numerator).keys() | factors(u.denominator).keys()}
               for u in x]
    return {p: tuple(v.get(p, 0) % p for v in entries)
            for p in set().union(*entries) if any(v.get(p, 0) % p for v in entries)}


def lattice(rows, n):
    """Impose every prime, without assuming any alignment or smoothness."""
    basis = [tuple(int(i == k) for i in range(n)) for k in range(n)]
    for p, row in rows.items():
        j = next(j for j, v in enumerate(basis) if dot(v, row) % p)
        inv = pow(dot(row, basis[j]), -1, p)
        basis = [scale(v, p) if i == j else
                 subtract(v, basis[j], dot(row, v)*inv % p)
                 for i, v in enumerate(basis)]
    assert all(dot(v, row) % p == 0 for v in basis for p, row in rows.items())
    return basis


def row_content(basis, w):
    return gcd(*(dot(v, w) for v in basis))


def alignment(rows, w):
    w0 = tuple(t//gcd(*w) for t in w)
    return prod(p for p, u in rows.items() if all(t % p == 0 for t in cross(w0, u)))


def three_marks():
    count = 0
    for a in range(-40, 41):
        for c in range(1, 42):
            b = c-a
            if not a*b or gcd(a, b) != 1:
                continue
            rows = row_vectors((Q(a, c), Q(b, c)))
            R = prod(p for p, e in factors(a*b*c).items() if e % p)
            z, w = lattice(rows, 2)
            assert abs(z[0]*w[1]-z[1]*w[0]) == R
            assert row_content([z, w], (b, -a)) == R
            count += 1
    print(f"Three marks: exact dual distances at {count} primitive signed triples.")


def reduce_plane(a, basis):
    """Gauss reduce the orthogonal projection, scaled by ||a||, via cross products."""
    u, v = basis
    while True:
        b, c = cross(a, u), cross(a, v)
        if norm(c) < norm(b):
            u, v = v, u
            continue
        t = round(Q(dot(b, c), norm(b)))
        if t == 0:
            assert 2*abs(dot(b, c)) <= norm(b) <= norm(c)
            return b, c
        v = subtract(v, u, t)


def bezout(a, b):
    r, s, x, y = a, b, 1, 0
    while s:
        t = r//s
        r, s, x, y = s, r-t*s, y, x-t*y
    scale_sign = 1 if r > 0 else -1
    u = scale_sign*x
    return abs(r), u, (abs(r)-u*a)//b


def projection_basis(a, rows):
    # Unimodular completion of a. Preserve a when imposing the prime equations.
    A, B, C = a
    g, u, v = bezout(A, B)
    one, s, t = bezout(g, C)
    assert one == 1
    b, c = (-v, u, 0), (-t*(A//g), -t*(B//g), s)
    assert dot(a, cross(b, c)) == 1
    for p, r in rows.items():
        assert not dot(a, r) % p
        if not dot(b, r) % p:
            b, c = c, b
        c = subtract(c, b, dot(c, r)*pow(dot(b, r), -1, p) % p)
        b = scale(b, p)
    assert abs(dot(a, cross(b, c))) == prod(rows)
    return b, c


def conic():
    count = miss = 0
    for u, v in product(range(-34, 35), range(1, 36)):
        if not u or u == v or gcd(u, v) != 1:
            continue
        a = (u*u, v*v, -2*u*v)
        x = tuple(Q(t, sum(a)) for t in a)
        w = (2*v, 2*u, u+v)
        rows = row_vectors(x)
        basis = lattice(rows, 3)
        R = (1 if factors(u*v)[2] % 2 else 2)*prod(
            p for p, e in factors(u*v*(u-v)).items() if p != 2 and e % p)
        assert R == prod(rows) == row_content(basis, w)
        assert alignment(rows, w)*gcd(*w) == R
        miss += alignment(rows, w) != R
        b, c = projection_basis(a, rows)
        # A primitive vector in the kernel of w on this two-dimensional basis.
        r, s = dot(b, w), dot(c, w)
        v0 = subtract(scale(b, s//R), c, r//R)
        assert cross(a, v0) in (w, scale(w, -1))
        assert norm(cross(a, v0)) == norm(w)
        # The unrestricted shortest projection is bounded by this vector.
        d, e = reduce_plane(a, (b, c))
        assert norm(d) <= norm(w)
        assert norm(d)*norm(e)-dot(d, e)**2 == R**2*norm(a)
        # Solve w.z=R with the same lattice and reduce by v0.
        if s:
            _, i, j = bezout(r, s)
            z = subtract(scale(b, i), c, -j)
        else:
            z = scale(b, r//R)
        h = cross(a, v0)
        z = subtract(z, v0, round(Q(dot(cross(a, z), h), norm(h))))
        assert dot(z, w) == R
        deficit = norm(cross(a, z))*norm(w)-R**2*norm(a)
        assert 0 <= 4*deficit <= norm(w)**2
        count += 1
    assert miss
    print(f"Conic: both spacings and residual interval at {count} inputs, "
          f"{miss} would miscount without the alignment check at 2.")


def higher():
    count = 0
    for k in range(2, 8):
        for r in range(1, k):
            s = k-r
            if gcd(r, k) != 1:
                continue
            for u, v in product(range(-6, 7), range(1, 7)):
                if not u or u == v or gcd(u, v) != 1:
                    continue
                a = (r*u**k, s*v**k, -k*u**r*v**s)
                d = sum(a)
                if not d:
                    continue
                x = tuple(Q(t, d) for t in a)
                w = tuple(t//(u-v) for t in cross(a, (r, s, -k)))
                assert scale(w, u-v) == cross(a, (r, s, -k))
                assert gcd(*w)
                rows = row_vectors(x)
                assert row_content(lattice(rows, 3), w) == gcd(*w)*alignment(rows, w)
                assert d % (u-v)**2 == 0
                P = u*v*d//(u-v)
                predicted = prod(p for p, e in factors(P).items() if e % p and p > k)
                seen = prod(p for p in factors(alignment(rows, w)) if p > k)
                assert predicted == seen
                count += 1
    print(f"Higher degrees through 7: primitive tangent images checked at {count} inputs.")


if __name__ == "__main__":
    three_marks()
    conic()
    higher()
