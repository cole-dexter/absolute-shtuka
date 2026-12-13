"""Point counts, integral transfer lattices and quotient derivatives over Z."""
from fractions import Fraction
from math import gcd, isqrt


def count_curve(p, degree):
    # In F_{p^2} = F_p[t]/(t^2-n), z is a square iff its norm is.
    n = next(a for a in range(2, p) if pow(a, (p - 1) // 2, p) != 1)

    def mul(x, y):
        a, b = x
        c, d = y
        return ((a*c + n*b*d) % p, (a*d + b*c) % p)

    total = 1  # infinity
    for a in range(p):
        for b in range(1 if degree == 1 else p):
            x = (a, b)
            y = mul(x, x)
            z = mul(mul(y, y), x)
            s, t = y[0] + z[0] + 2, y[1] + z[1]
            norm = s if degree == 1 else s*s - n*t*t
            total += sum((i*i - norm) % p == 0 for i in range(p))
    return total


def jacobian(p):
    n, m = (count_curve(p, e) for e in (1, 2))
    a = n - p - 1
    b, remainder = divmod(a*a + m - p*p - 1, 2)
    assert remainder == 0
    c = [p*p, a*p, b, a, 1]
    assert all(i % 2 for i in c)  # cyclotomic Phi_5, ord_5(2) = 4
    disc, norm = a*a - 4*(b - 2*p), (b + 2*p)**2 - 4*p*a*a
    assert a % p and isqrt(norm)**2 != norm and 50216 % p
    assert (n, m, disc, norm) == {5: (5, 35, 21, 205), 11: (9, 127, 69, 445)}[p]
    return c


def integer(x):
    assert x.denominator == 1, x
    return x.numerator


def move(c, row):
    """Multiply by u in the monic power basis."""
    return [x - row[-1]*a for x, a in zip([0] + row[:-1], c)]


def reverse(c, row):
    """Solve u * result = row over Q, keeping denominators."""
    t = Fraction(-row[0], c[0])
    result = [x + a*t for x, a in zip(row[1:], c[1:])] + [t]
    assert move(c, result) == row
    return result


def check_rows(p, c, r):
    d = len(c) - 1
    m = d + r - 1
    content = abs(c[0]) // p
    D = content * p**r
    first = [D] + [0]*(d - 1)
    for _ in range(r):
        first = reverse(c, first)
    # In the proposed lattice basis the last d tests in (4) must give
    # a unimodular pairing. This checks the whole lattice in these examples.
    for power in range(d):
        rows = []
        row = list(map(integer, first))
        for i in range(m + 1):
            rows.append(row)
            if i < m:
                top = integer(Fraction(row[-1], p**i))
                if i == r - 1 + power:
                    assert abs(top) == 1
                elif i > r - 1 + power:
                    assert top == 0
            row = move(c, row)
        first = [p*x for x in reverse(c, first)]
        if power:
            continue
        transfer = [[integer(Fraction(x*p**j, p**i)) for j, x in enumerate(row)]
                    for i, row in enumerate(rows)]
        for i in range(d):
            assert rows[r+i] == [D*(i == j) for j in range(d)]
            assert transfer[r+i] == [content*(i == j) for j in range(d)]
        assert gcd(*(x for row in transfer for x in row)) == content
        derivative = [integer(Fraction(x*p**i, p)) for i, x in enumerate(c)]
        assert gcd(*derivative) == abs(derivative[0]) == content
        for i in range(r):
            for j in range(d):
                assert sum(x*rows[i+k][j] for k, x in enumerate(c)) == 0
                assert sum(x*transfer[i+k][j] for k, x in enumerate(derivative)) == 0


def check_pushout(left, right):
    """Diagonalize the pair of removal maps, one Lie component at a time."""
    def split(p, c):
        row = [n*p**i for i, n in enumerate(c)]
        h = gcd(*row)
        sign = row[0] // h
        assert abs(sign) == 1
        # Column basis with first vector a section, then primitive kernel.
        cols = [[sign] + [0]*(len(c)-1)]
        for i in range(1, len(c)):
            cols.append([-row[i]//row[0]] + [int(i == j) for j in range(1, len(c))])
        return row, h, cols

    a, x, u = split(*left)
    b, y, v = split(*right)
    assert gcd(x, y) == 1
    z = pow(x, -1, y)
    w = (1 - x*z) // y
    # (y,-x) is the free relation, (z,w) represents a free generator.
    assert y*w + x*z == 1
    for i, s in enumerate(u):
        for j, t in enumerate(v):
            tensor = [[l*r for r in t] for l in s]
            alpha = [sum(k*n for k, n in zip(line, b)) for line in tensor]
            beta = [sum(k*n for k, n in zip(col, a)) for col in zip(*tensor)]
            assert alpha == [y*k*(j == 0) for k in s]
            assert beta == [x*k*(i == 0) for k in t]
            assert sum(k*n for k, n in zip(a, alpha)) == sum(k*n for k, n in zip(b, beta))
    return x, y


def main():
    cases = 0
    for p in (5, 11):
        c = jacobian(p)
        a = next(i for i, x in enumerate(c) if x % p)
        assert a == (3 if p == 5 else 2)
        points, length = p**(2*(4-a)), p**(2*(a-1))
        assert points * length == p**6
        print(f"Jacobian at {p}, low coefficients first {c}, {points} points of length {length}")
        # Include nonreciprocal mixed groups and both constant signs.
        mixed = [x - p*y for x, y in zip([0] + c, c + [0])]
        for poly in (c, mixed, [-p, 1], [-p*p, 0, 1], [p*p, p, 1],
                     [p, 0, 1], [p, -1, 1], [p**3, 0, 0, 0, 0, 0, 1]):
            for r in range(1, 13):
                check_rows(p, poly, r)
                cases += 1
    assert check_pushout((5, jacobian(5)), (11, jacobian(11))) == (25, 121)
    assert check_pushout((5, [5, 0, 1]), (7, [7, 1, 1])) == (5, 7)
    assert check_pushout((5, [-25, 0, 1]), (31, [-31, 1])) == (25, 31)
    print(f"Checked {cases} transfer lattices, weighted tangent matrices and three pushouts.")


if __name__ == "__main__":
    main()
