"""Exact invariant derivatives and local elementary divisors for STEPANOV-JETS.md."""

from collections import Counter
from fractions import Fraction
from math import comb, factorial, gcd, isqrt

from check_benchmarks import P, add, residue_rank, valuation
from check_fixed_orbit import quotient


def derivatives(limit):
    """Rows (D^a z^j)(T) via D² on the rescaled curve, with integer entries."""
    rows = [[1], [0, 1]]
    for a in range(2, limit + 1):
        prev = rows[-2] + [0] * 3
        rows.append([
            j * (j - 1) * prev[j - 2] + 12 * j * (2 * j + 1) * prev[j + 1]
            for j in range(a + 1)
        ])
    return rows


def content(a, p):
    if not a or p % 3 == 1:
        return 0
    return (p * a - 1) // (p * p - 1)


def factorial_order(a, p):
    v = 0
    while a:
        a //= p
        v += a
    return v


def compatible(a, p):
    b = p if p % 3 == 1 else p * p
    return factorial_order(a, p) - factorial_order(a, b)


def check_duality(rows, p):
    """Direct pairing with the divided monomials, without Smith elimination."""
    b = p if p % 3 == 1 else p*p
    weights = [p**factorial_order(i, b) for i in range(len(rows))]
    for a, row in enumerate(rows):
        diagonal = p**compatible(a, p) * weights[a]
        assert row[-1] % diagonal == 0 and row[-1] // diagonal % p
        scale = p**compatible(a, p)
        assert all(x % (scale*weights[j]) == 0 for j, x in enumerate(row))
        if a >= 2:
            # The smaller of the two factors can be restricted to a/2.
            cost = min(weights[a] // (weights[i]*weights[a-i])
                       for i in range(1, a//2+1))
            power = a
            while power % b == 0:
                power //= b
            assert cost == (p if power == 1 else 1)


def check_projector(rows, p):
    """Compare the conormal correction from the differential and the exponential."""
    b = p if p % 3 == 1 else p*p
    j, remainder = divmod(b-1, 3)
    assert remainder == 0
    log_term = Fraction(p * comb(2*j, j) * (-6)**j, b)
    exp_term = Fraction(p * rows[b][1], factorial(b))
    def reduce_unit(x):
        assert x.numerator % p and x.denominator % p
        return x.numerator * pow(x.denominator, -1, p) % p
    correction = reduce_unit(log_term)
    assert correction == reduce_unit(-exp_term)
    if p == 5:
        assert correction == 4
    print(f"p={p}, degree={b}, logarithm correction={correction}")


def check_frames(limit, p):
    """Optimize the triangular change-of-frame inequalities directly."""
    c = [content(i, p) for i in range(limit + 1)]
    v = [factorial_order(i, p) for i in range(limit + 1)]
    best = [0]
    for a in range(1, limit + 1):
        best.append(min(best[i] + c[a-i] + v[a] - v[i] - v[a-i] for i in range(a)))
    assert best == [compatible(i, p) for i in range(limit + 1)]
    if p == 5:
        # Change frame by 1 + z^4. Column 25 in row 29 has a denominator.
        assert valuation(comb(29, 25) * factorial(4), p) + c[25] - c[29] == -1
        assert best[29] == 5


def eliminate(row, basis, modulus):
    """Clear in insertion order, including nonunit entries in pivot columns."""
    for col, pivot in basis.items():
        if col in row:
            factor = row[col]
            for j, x in pivot.items():
                y = (row.get(j, 0) - factor * x) % modulus
                if y:
                    row[j] = y
                else:
                    row.pop(j, None)


def smith_orders(matrix, p, precision):
    """Eliminate unit pivots over Z/p^precision, dividing the residual block by p."""
    modulus = p**precision
    rows = [{j: x % modulus for j, x in enumerate(row) if x % modulus}
            for row in matrix]
    counts = Counter()
    for depth in range(precision):
        basis = {}
        residual = []
        for row in rows:
            eliminate(row, basis, modulus)
            col = next((j for j, x in row.items() if x % p), None)
            if col is None:
                residual.append(row)
            else:
                scale = pow(row[col], -1, modulus)
                basis[col] = {j: x * scale % modulus for j, x in row.items()}
        # Some pivots came after the residual rows.
        for row in residual:
            eliminate(row, basis, modulus)
            for j in row:
                assert row[j] % p == 0
                row[j] //= p
        if basis:
            counts[depth] = len(basis)
        if not residual:
            return counts
        rows = residual
        modulus //= p
    raise AssertionError("unresolved elementary divisor")


def check_residues(matrix, p):
    """Verify every normalized row against the predicted lines and planes."""
    q = p * p
    period = q - 1
    # D^q/p^p on z determines the unit u modulo p since Dz(T) = 1.
    u = matrix[q][1] % p
    assert u
    size = len(matrix)

    def scaled(k, r):
        row = matrix[k * period + r]
        return [(x * pow(u, -k, p)) % p for x in row] + [0] * (size - len(row))

    for n in range(q, size):
        k, residue = divmod(n - 1, period)
        r = residue + 1
        base = scaled(0, r)
        if r == 1 or r % p == 0:
            start = 1 if r == 1 else 0
            if k > start:
                other = scaled(start + 1, r)
                pivot = q + (period if r == 1 else r - 1)
                assert other[pivot] and not any(other[pivot + 1:])
                base = [(x + (k - start) * (y - x)) % p for x, y in zip(base, other)]
        assert scaled(k, r) == base, (p, n)


def check_orbit():
    """Confluent evaluation on the unique colliding pair among O,...,21Q."""
    s = 21
    point = None
    for _ in range(s):
        point = add(point, P)
    x, y = quotient(point)
    z = -x / y
    for p, depth in ((163, 1), (181, 2)):
        assert residue_rank(p) == s
        assert valuation(z.numerator, p) == depth and z.denominator % p
        precision = 2 * s * depth
        modulus = p**precision
        t = z.numerator * pow(z.denominator, -1, modulus) % modulus
        # For s < p, Taylor coefficients and invariant rows differ by an
        # integral invertible triangular matrix at each point.
        rows = [[comb(j, i) * pow(center, j-i, modulus) if j >= i else 0
                 for j in range(2*s)] for center in (0, t) for i in range(s)]
        observed = smith_orders(rows, p, precision)
        length = sum(k * count for k, count in observed.items())
        assert 2*s - observed[0] == s and length == s*s*depth
        print(f"rank {s}, p={p}, lost rows={s}, intersection length={length}")


def main():
    limit = 375
    rows = derivatives(limit)
    inert = [p for p in range(5, limit + 1, 3)
             if all(p % d for d in range(2, isqrt(p) + 1))]
    for a, row in enumerate(rows):
        assert row[-1] == factorial(a)
        g = gcd(*row)
        for p in (2, 3):
            while g % p == 0:
                g //= p
        expected = 1
        for p in inert:
            expected *= p ** content(a, p)
        assert g == expected, (a, g, expected)
    print(f"Exact common divisors away from 6 for orders 0 through {limit}")
    assert content(29, 5) == 6 and content(25, 5) == 5
    for p, size in ((5, 155), (7, 66), (11, 247), (17, 310)):
        check_frames(limit, p)
        check_duality(rows, p)
        check_projector(rows, p)
        for scale in (content, compatible):
            matrix = []
            for a, row in enumerate(rows):
                divisor = p**scale(a, p)
                assert gcd(*row) % divisor == 0
                matrix.append([x // divisor for x in row])
            if scale == content and p % 3 == 2:
                check_residues(matrix, p)
            expected = Counter(factorial_order(a, p) - scale(a, p) for a in range(size))
            observed = smith_orders(matrix[:size], p, max(expected) + 1)
            assert observed == expected, (p, observed, expected)
            if p == 5:
                assert observed[0] == (30 if scale == content else 25)
            print(f"p={p}, size={size}, {scale.__name__} rank={observed[0]}")
    check_orbit()


if __name__ == "__main__":
    main()
