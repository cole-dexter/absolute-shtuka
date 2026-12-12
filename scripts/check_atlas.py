"""Rebuild the 46 displayed first contacts and check the rank-21 height identity."""
from itertools import chain
from math import gcd, isqrt, prod
from pathlib import Path
import re
import sys

from check_benchmarks import P, add, exact_cube_root, strip, valuation

ROOT = Path(__file__).resolve().parents[1]


def prove_prime(p):
    """Lucas's criterion. Factor hints need no trust, including the final cofactor."""
    assert p >= 2
    if p <= 10**8:
        assert all(p % i for i in range(2, isqrt(p) + 1))
        return
    # Small divisors plus PARI/GP hints for splitting p−1 and its descendants.
    hints = (11329, 17189, 23539, 23567, 28099, 40127, 41149, 67987, 259163,
             685427, 1076279, 1180721, 4623589, 2018882429, 35737463623)
    rest = p - 1
    factors = []
    for q in chain(range(2, 10001), hints):
        if rest % q == 0:
            factors.append(q)
            rest = strip(rest, q)
    if rest > 1:
        factors.append(rest)
    for q in factors:
        prove_prime(q)
    # A unit of order p−1 forces the full set of nonzero residues to be units.
    assert any(pow(g, p-1, p) == 1 and all(pow(g, (p-1)//q, p) != 1 for q in factors)
               for g in range(2, 1000)), p


def candidates(n):
    """Read only the candidate integers, discarding PARI's conclusions."""
    source = (ROOT / 'scripts/verify_cubic_discriminants.gp').read_text()
    block = source.split(f'rows[{n}] = [')[1].split(']')[0]
    return list(map(int, re.findall(r'\d+', block)))


def atlas():
    rows = [
        '// Proved first contacts at [21]P. The list is partial. Two composite remainders remain.',
        '// p is a decimal string to preserve large primes. Regenerate with scripts/check_atlas.py --emit.',
        'export const atlasPrimes = [',
    ]
    point = None
    seen = 6
    for n in range(1, 22):
        point = add(point, P)
        x, y = point
        t = (24 - y) / 48
        a, c = t.numerator, t.denominator
        triple = a, c-a, c
        u = exact_cube_root(abs(prod(triple)) // 6)
        assert u == abs(c*x/24) and abs(prod(triple)) == 6*u**3
        if n != 21:
            seen *= u
    # Test rank against all earlier multiples, with no bound on the intervening primes.
    fresh = [exact_cube_root(strip(abs(k), seen)) for k in triple]
    primes = candidates(21)
    assert len(primes) == 46 and sorted(set(primes)) == primes
    labels = []
    for p in primes:
        prove_prime(p)
        assert gcd(p, seen) == 1
        i, = (i for i, part in enumerate(fresh) if part % p == 0)
        label = '01∞'[i]
        depth = valuation(fresh[i], p)
        assert depth == (2 if p == 181 else 1)
        assert valuation(triple[i], p) == 3*depth
        labels.append(label)
        rows.append(f"  {{p:'{p}', label:'{label}', depth:{depth}}},")
    assert [labels.count(symbol) for symbol in '01∞'] == [12, 20, 14]
    rest = [strip(part, prod(primes)) for part in fresh]
    assert [len(str(r)) for r in rest] == [143, 144, 1] and rest[2] == 1
    assert all(pow(2, r-1, r) != 1 for r in rest[:2])  # Fermat witnesses
    residual = prod(rest)
    assert len(str(residual)) == 286

    # At rank 21, only ranks 1, 3 and 7 can return. There is one return
    # correction at 7. At 2 and 3 the cube parameter contributes 2² · 3.
    old = [p for d in (1, 3, 7) for p in candidates(d)]
    for p in old:
        prove_prime(p)
        assert seen % p == 0 and valuation(u, p) == (2 if p == 7 else 1)
    assert len(set(old)) == len(old) == 31
    assert (valuation(u, 2), valuation(u, 3)) == (2, 1)
    U, Z = 2**2 * 3 * 7, 181
    # R_plus equals the true radical times residual/rad(residual).
    # The unknown multiplier cancels against the same factor missing from Z.
    R_plus = 6 * prod(old) * prod(primes) * residual
    assert 6*u == R_plus * U * Z
    A, B, H = sorted(map(abs, triple))
    assert A+B == H and gcd(A, B) == 1
    assert 36*A*B*H == (R_plus*U*Z)**3
    assert (R_plus*U*Z)**3 <= 9*H**3
    return '\n'.join(rows + ['];', ''])


if __name__ == '__main__':
    data = atlas()
    if sys.argv[1:] == ['--emit']:
        print(data, end='')
    else:
        assert (ROOT / 'docs/atlas-data.js').read_text() == data
        print('Rank 21: 46 first contacts verified, two composite remainders. Height identity passed.')
