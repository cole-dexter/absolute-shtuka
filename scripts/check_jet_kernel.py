"""A geometric jet kernel at p=5, using unramified arithmetic modulo 625.

Represent W(F_625)/625 by coefficients in the basis 1,u,u^2,u^3, u^4=2.
An element with fourth power 2 in characteristic 5 has order 16. Since 5
has order 4 modulo 16, the polynomial is irreducible modulo 5.
"""

from collections import Counter
from functools import lru_cache
from itertools import product


MOD = 5**4
ZERO = (0, 0, 0, 0)
ONE = (1, 0, 0, 0)
FIELD = tuple(product(range(5), repeat=4))


def reduce(x, modulus=5):
    return tuple(a % modulus for a in x)


def scale(s, x):
    return tuple(s*a % MOD for a in x)


def plus(x, y, s=1):
    return tuple((a+s*b) % MOD for a, b in zip(x, y))


def mul(x, y):
    a, b, c, d = x
    w, t, u, v = y
    return ((a*w+2*(b*v+c*u+d*t)) % MOD,
            (a*t+b*w+2*(c*v+d*u)) % MOD,
            (a*u+b*t+c*w+2*d*v) % MOD,
            (a*v+b*u+c*t+d*w) % MOD)


@lru_cache(None)
def inverse_residue(x):
    # Fermat inversion in F_625 via x^623.
    e, y, z = 623, ONE, x
    while e:
        if e % 2:
            y = mul(y, z)
        e //= 2
        z = mul(z, z)
    return reduce(y)


def inverse(x):
    # Two Newton steps double precision from 5 to 25 and then 625.
    y = inverse_residue(reduce(x))
    for _ in range(2):
        y = mul(y, plus(scale(2, ONE), mul(x, y), -1))
    assert mul(x, y) == ONE
    return y


def rhs(x, a, b):
    return plus(mul(x, plus(mul(x, x), ONE, a)), ONE, b)


def hensel(x, y, a, b):
    target = rhs(x, a, b)
    for _ in range(2):
        y = plus(y, mul(plus(target, mul(y, y), -1), inverse(scale(2, y))))
    assert mul(y, y) == target
    return x, y


def affine(p, q, a):
    # Here denominators must be units, except that a tangent uses 2y.
    x, y = p
    u, v = q
    if p == q:
        slope = mul(plus(scale(3, mul(x, x)), ONE, a), inverse(scale(2, y)))
    else:
        slope = mul(plus(v, y, -1), inverse(plus(u, x, -1)))
    xx = plus(plus(mul(slope, slope), x, -1), u, -1)
    yy = plus(mul(slope, plus(x, xx, -1)), y, -1)
    return xx, yy


def add_residue(p, q):
    if p is None:
        return q
    if q is None:
        return p
    if p[0] == q[0] and reduce(plus(p[1], q[1])) == ZERO:
        return None
    x, y = affine(p, q, 1)
    return reduce(x), reduce(y)


def residue_group():
    squares = {}
    for y in FIELD:
        squares.setdefault(reduce(mul(y, y)), []).append(y)
    points = [(x, y) for x in FIELD for y in squares.get(reduce(rhs(x, 1, 1)), [])]
    assert len(points)+1 == 675
    assert sum(all(not t for t in (*x[1:], *y[1:])) for x, y in points)+1 == 9
    for candidate in points:
        g = None
        for _ in range(27):
            g = add_residue(g, candidate)
        line = [None]
        for _ in range(25):
            line.append(add_residue(line[-1], g))
        if line[5] is not None:
            assert line[25] is None and len(set(line[:25])) == 25
            return line[:25]
    raise AssertionError("no point of order 25")


def fifth(point, a):
    twice = affine(point, point, a)
    return affine(affine(twice, twice, a), point, a)


def fifth_to_disk(point, a):
    # The residue has order five. The last chord has inverse slope s in
    # 5W, so compute -X/Y at infinity without dividing by a nonunit.
    twice = affine(point, point, a)
    x, y = affine(twice, twice, a)
    u, v = point
    s = mul(plus(u, x, -1), inverse(plus(v, y, -1)))
    assert reduce(s) == ZERO
    ss = mul(s, s)
    xx = plus(ONE, mul(ss, plus(x, u)), -1)
    yy = plus(mul(ss, plus(x, mul(s, y), -1)), xx, -1)
    return scale(-1, mul(mul(s, xx), inverse(yy)))


def parameter25(point, i, a):
    if not i:
        return ZERO
    if i % 5:
        return fifth_to_disk(fifth(point, a), a)
    return scale(5, fifth_to_disk(point, a))


def kernel(line, a, b):
    # Any [25]-kernel point reduces into this line since the group order
    # is 675 = 27*25. Choose a fresh lift of each residue, independently
    # of the chosen lift of G. Other lifts differ by a formal point.
    #
    # In z=-X/Y the formal addition law is z1+z2 modulo degree five
    # (the coefficients A,B have weights 4,6). Thus modulo 625 it is
    # addition on 5W. A lift digit d in k contributes [25](5d)=125d.
    # This also proves independence of the lift from 25 to 625.
    solutions = {0: ZERO}
    for i in range(1, 25):
        x, y = hensel(*line[i], a, b)
        z = parameter25((x, y), i, a)
        if i == 1:
            obstruction = z
        assert reduce(plus(z, obstruction, -i), 125) == ZERO
        if reduce(z, 125) != ZERO:
            continue
        digit = tuple((-t//125) % 5 for t in z)
        assert plus(z, digit, 125) == ZERO
        # Independently realize that digit in the affine chart using
        # dX/(2Y)=dz at the origin. Recompute [25] by the chord law.
        adjusted = plus(x, mul(y, digit), 10)
        actual = hensel(adjusted, y, a, b)
        assert parameter25(actual, i, a) == ZERO
        solutions[i] = digit
    expected = 1
    for m in (25, 125):
        if reduce(obstruction, m) == ZERO:
            expected *= 5
    assert list(solutions) == list(range(0, 25, 25//expected))
    return obstruction, solutions


def all_digits(line, a, b, solutions):
    # Exhaust both a residue of order 25 and one of order 5. Use two
    # different lifts to precision 625 for each of the 625 classes mod 25.
    for i in (1, 5):
        x, y = hensel(*line[i], a, b)
        z = parameter25((x, y), i, a)
        for d in FIELD:
            xd = plus(x, mul(y, d), 10)
            predicted = plus(z, d, 125)
            for lift in (xd, plus(xd, (1, 2, 3, 4), 25)):
                actual = parameter25(hensel(lift, y, a, b), i, a)
                assert actual == predicted
                assert (actual == ZERO) == (solutions.get(i) == d)


def check():
    line = residue_group()
    assert line[1] == ((2, 0, 2, 0), (0, 2, 0, 3))
    profile = Counter()
    for a, b in product(range(1, 125, 5), repeat=2):
        z, solutions = kernel(line, a, b)
        count = len(solutions)
        profile[count] += 1
        # Independent cross-check against the CM j-value of discriminant
        # (-3)^2-4*5 = -11, without assuming anything about the jet.
        j = 1728*4*a**3*pow(4*a**3+27*b**2, -1, 125) % 125
        assert j % 5 == 2
        assert count == (25 if (j+32768) % 125 == 0 else
                         5 if (j+32768) % 25 == 0 else 1)
        if a == 1 and b in (1, 16, 66):
            all_digits(line, a, b, solutions)
            print(f"A={a}, B={b}, j mod 125={j}, z([25]G) mod 625={z}, size={count}.")
    assert profile == {1: 500, 5: 100, 25: 25}
    print(f"Checked 625 coefficient pairs, kernel size counts {dict(profile)}.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check()
