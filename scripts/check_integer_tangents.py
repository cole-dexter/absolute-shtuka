"""Extract simultaneous prime residues from ordinary integer tangent vectors."""
from collections import defaultdict
from fractions import Fraction as Q
from math import prod
from random import Random

from check_logarithmic_mark import factors


def orders(t):
    x, y = factors(t.numerator), factors(t.denominator)
    return {p: x[p] - y[p] for p in x.keys() | y.keys()}


def factor_map(x, k):
    rows = [orders(a) for a in x]
    powers = {p: tuple(r.get(p, 0) for r in rows)
              for p in set().union(*rows)}
    groups = defaultdict(lambda: 1)
    num, den = [1]*len(x), [1]*len(x)
    for p, v in powers.items():
        quot = tuple((1 if a >= 0 else -1)*(abs(a)//k) for a in v)
        r = tuple(a - k*q for a, q in zip(v, quot))
        if any(r):
            groups[r] *= p
        for i, q in enumerate(quot):
            (num if q >= 0 else den)[i] *= p**abs(q)
    for i, a in enumerate(x):
        y = Q(num[i], den[i])**k * prod(Q(t)**r[i] for r, t in groups.items())
        assert abs(a) == y
        assert num[i]**k <= abs(a.numerator) and den[i]**k <= a.denominator
    return powers, groups, num, den


def image(x, k, rng):
    powers, groups, num, den = factor_map(x, k)
    D = prod(num+den)**2
    # Include repeated small and large exponents at the same primes.
    v = {r: rng.randint(-2*t, 2*t) for r, t in groups.items()}
    plus = [rng.randint(-2*t, 2*t) for t in num]
    minus = [rng.randint(-2*t, 2*t) for t in den]
    out = [D*(sum(Q(r[i]*v[r], t) for r, t in groups.items())
              + k*(Q(plus[i], num[i])-Q(minus[i], den[i])))
           for i in range(len(x))]
    assert D**k <= prod(abs(t.numerator)*t.denominator for t in x)**2
    for p, u in powers.items():
        if D % p == 0:
            c = 0
        else:
            t = groups[u]
            assert t % p == 0 and t % (p*p)
            c = D*v[u]*pow(t//p, -1, p) % p
        for a, e in zip(out, u):
            y = p*a
            assert y.denominator % p
            assert (y.numerator - c*e*y.denominator) % p == 0
    for y in out:
        assert prod(powers) % y.denominator == 0
    return sum((D % p != 0) for p in powers), len(powers)


def main():
    count = shared = total = 0
    rng = Random(372543)
    for k in (2, 3, 5, 8):
        for _ in range(200):
            n = rng.randint(1, 6)
            x = [rng.choice((-1, 1))*prod(Q(p)**rng.randint(-k-1, k+1)
                                         for p in (2, 3, 5)) for _ in range(n)]
            # Use pre-factored combinations with small numerators for the slow oracle.
            if max(max(abs(q.numerator), q.denominator) for q in x) > 10**10:
                x = [Q(rng.choice((-1, 1)))*Q(2, 3)**rng.randint(-2*k, 2*k)
                     for _ in range(n)]
            m, t = image(x, k, rng)
            count += 1
            shared += m
            total += t
    assert 0 < shared < total
    print(f"Integer inputs: {count} factorizations, {shared} shared prime columns,"
          f" {total-shared} cleared columns.")


if __name__ == "__main__":
    main()
