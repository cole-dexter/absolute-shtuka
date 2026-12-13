"""Rebuild the 48 displayed first contacts and check the rank-21 height identity."""
from math import gcd, prod
from pathlib import Path
import sys

from atlas_primes import candidates, prove_prime
from check_benchmarks import P, add, exact_cube_root, strip, valuation

ROOT = Path(__file__).resolve().parents[1]


def atlas():
    rows = [
        '// Proved first contacts at [21]P. The list is partial. One composite remainder remains.',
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
    assert len(primes) == 48 and sorted(set(primes)) == primes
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
    assert [labels.count(symbol) for symbol in '01∞'] == [14, 20, 14]
    rest = [strip(part, prod(primes)) for part in fresh]
    assert [len(str(r)) for r in rest] == [1, 144, 1] and rest[0] == rest[2] == 1
    assert pow(2, rest[1]-1, rest[1]) != 1  # Fermat witness
    residual = prod(rest)
    assert len(str(residual)) == 144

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
        print('Rank 21: 48 first contacts verified, one composite remainder. Height identity passed.')
