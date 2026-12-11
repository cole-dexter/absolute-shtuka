"""Exact intermediate averages in TOWERS.md, using only the standard library."""

from fractions import Fraction
from itertools import product


def check_biquadratic():
    # Coordinates of x in the basis sqrt(5), sqrt(65) after each automorphism.
    # s and t are the signs of sqrt(5) and sqrt(13), respectively.
    signs = list(product((1, -1), repeat=2))
    subfields = (
        ("Q", signs, (0, 0)),
        ("Q(sqrt(5))", [(s, t) for s, t in signs if s == 1], (15, 0)),
        ("Q(sqrt(13))", [(s, t) for s, t in signs if t == 1], (0, 0)),
        ("Q(sqrt(65))", [(s, t) for s, t in signs if s * t == 1], (0, 15)),
    )
    for field, subgroup, expected in subfields:
        terms = [(15 * s, 15 * s * t) for s, t in subgroup]
        a, b = (Fraction(sum(values), len(terms)) for values in zip(*terms))
        assert (a, b) == expected, field
        assert a * b == 0  # Hence the square of the average is rational.
        square = 5*a**2 + 65*b**2
        assert square % 3 == square % 5 == 0
        assert (square % 2 == 0) == (field in ("Q", "Q(sqrt(13))"))
    print("Four biquadratic averages checked. Two miss the contact at 2.")


def cubic_projection(values, fixed_root):
    """Average with the transposition fixing one of the three roots."""
    swapped = [i for i in range(3) if i != fixed_root]
    a, b = swapped
    mean = (values[a] + values[b]) / 2
    return tuple(values[i] if i == fixed_root else mean for i in range(3))


def check_cubics():
    # Coefficients on the three conjugate roots. Since their sum is zero,
    # (a,b,b) denotes (a - b)*theta; (b,a,b) denotes (a - b)*theta'.
    # The identical computation applies to their squares (also trace zero).
    coefficients = (Fraction(3), Fraction(0), Fraction(0))
    for step in range(8):
        initial = Fraction(3, 4**step)
        a, b, c = coefficients
        assert b == c and a - b == initial
        at_conjugate = cubic_projection(coefficients, 1)
        a, b, c = at_conjugate
        assert a == c and b - a == -initial / 2
        if step == 0:
            assert 10 * (b - a)**3 == Fraction(-135, 4)
        coefficients = cubic_projection(at_conjugate, 0)
        a, b, c = coefficients
        assert b == c and a - b == initial / 4
    print("Conjugate-cubic averages checked. Eight round trips each divide by four.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the checks are enabled.")
    check_biquadratic()
    check_cubics()
