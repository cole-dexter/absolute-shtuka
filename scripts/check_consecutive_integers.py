"""Exhaustive centred CRT table tests for the obstruction to an internal derivative."""
from collections import Counter
from itertools import product
from math import prod

from check_logarithmic_mark import factors


def interval(a, radius):
    assert a > 2*radius+1
    span = range(a, 2*a+1)
    weights = {m: [(p, (m//p)*e) for p, e in factors(m).items()] for m in range(a-1, 2*a+1)}
    primes = sorted({p for w in weights.values() for p, _ in w})
    tests = Counter()
    for table in product(*(range(p) for p in primes)):
        c = dict(zip(primes, table))
        u = {m: sum(c[p]*h for p, h in weights[m]) % m for m in weights}
        R = {}
        for m in span:
            mod = m*(m-1)
            r = u[m]+m*((u[m-1]-u[m]) % (m-1))
            r -= mod*(2*r >= mod)
            assert -mod <= 2*r < mod
            assert r % m == u[m] and r % (m-1) == u[m-1]
            R[m] = r
        tests["all"] += 1
        # The same proposed value is the derivative of m and of m-1.
        if any(abs(v) > radius*(m-1) for m, v in R.items()):
            continue
        tests["size"] += 1
        if not all(R[m] == R[m+1] for m in range(a, 2*a)):
            continue
        tests["adjacent"] += 1
        if R[2*a] != 2*R[a]:
            continue
        tests["double"] += 1
        assert not any(R.values()) and not any(table)
    assert tests['all'] == prod(primes) and tests['double'] == 1
    print(f"Interval [{a}, {2*a}], radius {radius}: "
          + " → ".join(f"{k} {tests[k]}" for k in ('all','size','adjacent','double')))
    return tests


if __name__ == "__main__":
    for a, radius in ((5, 1), (6, 2), (7, 2)):
        interval(a, radius)
