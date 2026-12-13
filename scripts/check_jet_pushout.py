"""Test the first two pushout characters at 5 in W(F_625) with u^4 = 2."""
from collections import Counter
from itertools import product

from check_jet_kernel import (FIELD, MOD, ZERO, fifth_to_disk, hensel, mul,
                              parameter25, plus, reduce, residue_group)


# sigma(u) = omega*u lifts u^5 = 2u. In particular sigma^{-1}(u) = -omega*u.
OMEGA, = (w for w in range(2, MOD, 5) if (w*w+1) % MOD == 0)


def sigma(x, power=1):
    return tuple(t*pow(OMEGA, i*power, MOD) % MOD for i, t in enumerate(x))


def divided(z, modulus):
    assert reduce(z) == ZERO
    return tuple(t//5 % modulus for t in z)


def characters(line, a, b):
    # Values indexed by multiples of G. Compute chi_1 independently on the
    # order-five subgroup, choosing different lifts from those for chi_2.
    chi1 = {0: ZERO}
    for i in range(5, 25, 5):
        x, y = line[i]
        lift = hensel(plus(x, (5, 10, 15, 20)), y, a, b)
        chi1[i] = divided(fifth_to_disk(lift, a), 5)

    raw, chi2 = [ZERO], [ZERO]
    for i in range(1, 25):
        x, y = line[i]
        z = parameter25(hensel(x, y, a, b), i, a)
        raw.append(divided(z, 25))
        chi2.append(reduce(sigma(raw[i], -1), 25))
        # Translate the lift by an independent residue digit in the x-chart.
        # A formal difference has parameter in 5W, killed by [25] modulo 125.
        other = hensel(plus(x, (5, 20, 15, 10)), y, a, b)
        assert divided(parameter25(other, i, a), 25) == raw[i]
    return chi1, chi2, raw


def check():
    assert OMEGA == 182
    for x in FIELD:
        square = mul(x, x)
        assert reduce(sigma(x)) == reduce(mul(x, mul(square, square)))
        assert sigma(sigma(x), -1) == sigma(x, 4) == x
    line = residue_group()
    trace = 5+1-9  # E: y² = x³ + x + 1 has nine points over F_5.
    frobenius = [0]+[line.index((reduce(sigma(x)), reduce(sigma(y))))
                     for x, y in line[1:]]
    assert frobenius == [7*i % 25 for i in range(25)]
    verschiebung = [5*frobenius.index(i) % 25 for i in range(25)]
    assert verschiebung == [15*i % 25 for i in range(25)]

    counts = Counter()
    normalized = {}
    units = [c for c in range(25) if c % 5]
    failures = 0
    for a, b in product(range(1, 125, 5), repeat=2):
        chi1, chi2, raw = characters(line, a, b)
        for i, value in enumerate(chi2):
            # Translation by the generator proves additivity on the whole line.
            assert chi2[(i+1) % 25] == reduce(plus(value, chi2[1]), 25)
            assert chi2[frobenius[i]] == reduce(sigma(value), 25)
            relation = plus(plus(sigma(value), value, -trace), sigma(value, -1), 5)
            assert reduce(relation, 25) == ZERO
            assert reduce(value) == chi1[verschiebung[i]]
            assert reduce(raw[i]) == chi1[5*i % 25]
            failures += reduce(raw[i]) != chi1[verschiebung[i]]

        # Compare with the canonical j-value modulo 5³, independently of G.
        j = 1728*4*a**3*pow(4*a**3+27*b**2, -1, 125) % 125
        size = 25 if (j+32768) % 125 == 0 else 5 if (j+32768) % 25 == 0 else 1
        assert [i for i, value in enumerate(chi2) if value == ZERO] == list(range(0, 25, 25//size))
        assert set(chi2) == {(0, t, 0, 0) for t in range(0, 25, size)}
        counts[size, len(set(chi2))] += 1
        if a == 1:
            # Fix A=1. For every normalized B compute the orbit of the
            # entire pair of characters under a common differential unit.
            # Additivity and truncation make one generator at each level enough.
            pair = (chi2[1][1], chi1[15][1])
            orbit = frozenset((c*pair[0] % 25, c*pair[1] % 5) for c in units)
            assert pair not in normalized
            normalized[pair] = orbit
        if a == 1 and b in (1, 16, 66):
            print(f"A={a}, B={b}: raw={raw[1][1]}u, chi_2(G)={chi2[1][1]}u, "
                  f"chi_1(V_E G)={chi1[15][1]}u.")
    assert counts == {(1, 25): 500, (5, 5): 100, (25, 1): 25}
    assert failures == 10000
    classes = set(normalized.values())
    assert len(normalized) == 25 and sorted(map(len, classes)) == [1, 4, 20]
    assert all(pair in orbit and orbit.issubset(normalized)
               for pair, orbit in normalized.items())
    print("25 normalized ordinary lifts give three unit orbits of sizes 1, 4, 20.")
    print(f"Checked 625 lifts on all 25 points. Kernel/image orders: {dict(counts)}.")
    print(f"Omitting inverse Frobenius breaks reduction at {failures} of 15625 inputs.")


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check()
