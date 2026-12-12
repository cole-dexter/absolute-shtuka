"""Exact half-field and returning-contact examples from ODD-ORBIT.md."""

from fractions import Fraction as Q
from math import isqrt


def check_half():
    # On y^2 = x^3 + 576, imposing x(2G) = 12 gives a quartic.
    # Imposing y(2G) = 48 then determines y(G) from x(G).
    b, d, e = -48, -4608, -27648
    for x in range(7):  # seven evaluations certify degree <= 6 identities
        f = x**4 + b*x**3 + d*x + e
        assert f == x**4 - 8*576*x - 4*12*(x**3 + 576)
        numerator = 3*x*x*(x - 12) - 2*(x**3 + 576)
        assert numerator**2 - 96**2*(x**3 + 576) == (x - 12)**2*f
    # Discriminant of x^4 + b*x^3 + d*x + e. Each root field thus has
    # degree at most four and can ramify only above 2 and 3.
    disc = (256*e**3 - 192*b*d*e**2 - 27*d**4 - 6*b*b*d*d*e
            - 27*b**4*e**2 - 4*b**3*d**3)
    assert disc == -(2**40 * 3**11)


def add(left, right):
    if left is None:
        return right
    if right is None:
        return left
    x, y = left
    u, v = right
    if x == u and y == -v:
        return None
    slope = 3*x*x/(2*y) if x == u else (v-y)/(u-x)
    z = slope**2 - x - u
    return z, slope*(x-z) - y


def valuation(a, p):
    assert a
    count = 0
    while a % p == 0:
        a //= p
        count += 1
    return count


def entries(point):
    t = (1 - point[1]/24)/2
    return t.numerator, t.denominator - t.numerator, t.denominator


def check_returns():
    half = Q(12), Q(48)
    assert add(half, half) == (Q(-15, 4), Q(183, 8))
    point = None
    for n in range(1, 22):
        point = add(point, half)
        for p in (163, 181):
            assert any(a % p == 0 for a in entries(point)) == (n == 21)
    # The first rank of H is odd, so doubling H preserves that rank.
    p21 = add(point, point)
    p42 = add(p21, p21)
    p63 = add(p21, p42)
    negative_labels = ((Q(0), Q(-24)), (Q(0), Q(24)), None)
    for mark, label in ((point, 0), (p21, 1), (p42, 0), (p63, 2)):
        for index, a in enumerate(entries(mark)):
            denominator = add(mark, negative_labels[index])[0].denominator
            root = isqrt(denominator)
            assert root**2 == denominator
            for p, depth in ((163, 1), (181, 2)):
                expected = depth if index == label else 0
                assert valuation(a, p) == 3*expected
                assert valuation(root, p) == expected


if __name__ == "__main__":
    check_half()
    check_returns()
    print("Verified the quartic for a half of H and the depths at 163 and 181 "
          "for 21H, 21P, 42P and 63P.")
