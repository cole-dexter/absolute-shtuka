"""Height certificates using only primes of rank greater than the orbit window."""
from fractions import Fraction
from math import gcd, isqrt, lcm, log, prod

from check_benchmarks import P, add, residue_rank


def plane(point):
    x, y = point
    z = lcm(x.denominator, y.denominator)
    a, b = int(x*z), int(y*z)
    assert gcd(a, b, z) == 1
    assert b*b*z == a**3 + 576*z**3
    return a, b, z


def recover_coordinate(residue, modulus):
    """Find a short pair, allowing a common factor from corrupted primes."""
    bound = isqrt((modulus - 1)//2)
    # Each pair (r, t) maintains r = t * residue modulo the product.
    prev, r = modulus, residue
    u, t = 0, 1
    while r > bound:
        q, s = divmod(prev, r)
        prev, r = r, s
        u, t = t, u - q*t
    if not 0 < abs(t) <= bound:
        raise ValueError("prefix does not determine a small coordinate")
    assert (r - t*residue) % modulus == 0
    # Cancel only after the check. The reduced fraction can miss some residues.
    return Fraction(r, t)


def decode(table):
    """Inputs consist only of prime labels and the readings on their curves."""
    n = len(table[0][1])
    accum = [[0, 0] for _ in range(n)]
    modulus = 1
    for p, readings in table:
        assert len(readings) == n
        inv = pow(modulus, -1, p)
        for pair, row in zip(accum, readings):
            for i in (0, 1):
                pair[i] += modulus*((row[i] - pair[i])*inv % p)
        modulus *= p

    lines = []
    for pair in accum:
        x, y = (recover_coordinate(t, modulus) for t in pair)
        a, b, z = plane((x, y))
        assert b*b*z == a**3 + 576*z**3
        assert 2*max(abs(a), abs(b), z)**2 < modulus
        lines.append((a, b, z))
    # Independently certify each line against every competing algebraic line,
    # charging one log p at each mismatch, including a zero denominator.
    for i, (a, b, z) in enumerate(lines):
        errors = prod(p for p, rows in table if (a - z*rows[i][0]) % p
                      or (b - z*rows[i][1]) % p)
        assert 2*(max(abs(a), abs(b), z)*errors)**2 < modulus
    return lines


def collect_readings(n):
    # Select primes directly by a modular test on the original mark.
    table = []
    for p in range(7, 10001, 3):
        if any(p % d == 0 for d in range(2, isqrt(p)+1)):
            continue
        base = tuple(t.numerator*pow(t.denominator, -1, p) % p for t in P)
        q = None
        readings = []
        for i in range(n):
            q = add(q, base, p)
            if q is None or q[0] == 0:
                break
            readings.append(q)
        else:
            table.append((p, readings))
    return table


def certificate(n):
    table = collect_readings(n)
    lines = decode(table)
    primes = [p for p, _ in table]
    assert len(primes) == 564 and 181 not in primes
    for p, readings in table:
        for (a, b, z), (x, y) in zip(lines, readings):
            assert z % p != 0 and (a - x*z) % p == (b - y*z) % p == 0

    # Change every reading at twelve places to its inverse on the curve.
    # The altered rows still describe locally consistent orbits. The decoder
    # is given neither the locations nor the number of the replacements.
    damaged = [(p, [(x, -y % p) for x, y in rows]) for p, rows in table[:12]]
    assert all(y for _, rows in damaged for _, y in rows)
    assert decode(damaged + table[12:]) == lines
    print(f"Recovered all {n} points with 12 altered primes."
          f" Log weight of changes {log(prod(primes[:12])):.6f}.")

    # Only after decoding, compare to the rational group law.
    point = None
    for line in lines:
        point = add(point, P)
        assert line == plane(point)
    modulus = prod(primes)
    sizes = [max(map(abs, line)) for line in lines]
    # The product formula excludes all competing algebraic lines.
    assert modulus > 2*max(sizes)**2
    assert residue_rank(181) == n
    assert lines[-1][0] % 181**2 == 0 and lines[-1][0] % 181**3
    assert lines[-1][2] % 181
    assert all(x % 181 for x, _, _ in lines[:-1])
    # Möbius transform of the recovered heights for 21 = 3 * 7.
    ratio = Fraction(sizes[20]*sizes[0], sizes[2]*sizes[6])
    print(f"n={n}: {len(primes)} split primes through 10000, all ranks > {n}.")
    print(f"log product {log(modulus):.6f}, required {log(2*max(sizes)**2):.6f}.")
    print(f"Möbius transform {log(ratio.numerator)-log(ratio.denominator):.6f}."
          " Separate rank-21 check gives v181(X)=2.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the exact checks are enabled.")
    certificate(21)
