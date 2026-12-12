"""First excess layer on y^2 = x^3 + 9, using just integers and fractions."""

from fractions import Fraction
from math import isqrt


def primes(limit):
    for p in range(5, limit + 1):
        if all(p % d for d in range(2, isqrt(p) + 1)):
            yield p


def short_coefficients(p):
    """(theta)_j / (2 theta)_j modulo p for 0 <= j <= floor(p/3)."""
    e = p % 3
    values = [1]
    for j in range(p // 3):
        values.append(values[-1] * (3*j + e) * pow(3*j + 2*e, -1, p) % p)
    return values


def short_sum(p, z, coeff):
    inverse = pow(z, -1, p)
    pos = neg = 1
    total = 0
    for k in range(1, len(coeff)):
        pos = pos*z % p
        neg = neg*inverse % p
        total += coeff[k] * (pos - neg) * pow(k, -1, p)
    return total % p


def fermat(p, z):
    return (pow(z, p - 1, p*p) - 1) // p


def digit_at_three(p):
    coeff = short_coefficients(p)
    harmonic = sum(pow(k, -1, p) for k in range(1, p // 3 + 1))
    rational_part = -2 * pow(3, -1, p) * harmonic % p
    assert rational_part == fermat(p, 3)
    return (rational_part + short_sum(p, 3, coeff)) % p


def elliptic_digit(p):
    """Walk from R to -R on the special fiber, retaining the next digit."""
    x0, y0 = 6, -15
    modulus = p*p
    x, y = x0, y0
    # The first occurrence of -R is at j = ord(R) - 1, including j = 1 at 5.
    for j in range(1, 2*p):
        if (x - x0) % p == 0 and (y + y0) % p == 0:
            return (y + y0) // p * pow(18 * (j + 1), -1, p) % p
        if j == 1:
            slope = 3 * x*x * pow(2*y, -1, modulus)
        else:
            slope = (y - y0) * pow(x - x0, -1, modulus)
        new_x = (slope*slope - x - x0) % modulus
        y = (slope * (x - new_x) - y) % modulus
        x = new_x
    raise AssertionError(f"no first return at {p}")


def residue(q, p):
    return q.numerator * pow(q.denominator, -1, p) % p


def compare_long_sum(p):
    """Compute all A_j over Q first, keeping the singular j separate."""
    b = p if p % 3 == 1 else p*p
    J = (b - 1) // 3
    terms = []
    rising = Fraction(1)
    for j in range(2*J + 1):
        a = rising / (3*j + 1)
        if j == J:
            unit = residue(p*a, p)
            assert unit and (p % 3 == 1 or unit == p - 1)
        else:
            terms.append((j - J, residue(a, p)))
        rising *= Fraction(3*j + 2, 3*j + 3)
    coeff = short_coefficients(p)
    for z in range(1, p):
        weighted = sum(c * (pow(z, i, p) - 1) for i, c in terms) % p
        assert 3 * pow(unit, -1, p) * weighted % p == short_sum(p, z, coeff)
        if (p, z) == (181, 3):
            assert (unit, weighted, fermat(p, z)) == (174, 54, 49)


def check_shift_rank(p):
    """Test the largest m allowed by the forward-difference argument."""
    h = p // 3
    m = (h - 2) // 3
    coeff = short_coefficients(p)
    a = [w * (pow(3, k, p) - pow(3, -k, p)) % p for k, w in enumerate(coeff)]
    for offset, bound in [(0, m + 1), (2 * pow(3, -1, p), m)]:
        pivots = {}
        for k in range(1, h - m + 1):
            row = [(x - offset) % p for x in a[k:k+m+1]]
            for i in range(m + 1):
                if not row[i]:
                    continue
                if i not in pivots:
                    inv = pow(row[i], -1, p)
                    pivots[i] = [x * inv % p for x in row]
                    break
                row = [(x - row[i]*y) % p for x, y in zip(row, pivots[i])]
        assert len(pivots) >= bound


def main():
    samples = list(primes(2000))
    hits = []
    for p in samples:
        digit = digit_at_three(p)
        assert digit == elliptic_digit(p), p
        if digit == 0:
            hits.append(p)
    assert hits == [181]
    print(f"{len(samples)} primes through 2000, all digits agree with addition, hits {hits}")
    for p in [*primes(53), 181]:
        compare_long_sum(p)
    print("Exact long sum agrees at every unit through p=53 and at p=181.")
    for p in primes(181):
        if p >= 7:
            check_shift_rank(p)
    print("Shift rank bounds verified at every prime from 7 through 181.")


if __name__ == "__main__":
    main()
