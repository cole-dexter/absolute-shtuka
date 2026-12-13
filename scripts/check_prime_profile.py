"""Finite controls for the reduction-order profile and the component coset."""
from itertools import product
from math import gcd, lcm

from check_benchmarks import valuation


def primes(bound):
    sieve = bytearray(b'\x01')*bound
    for p in range(2, bound):
        if sieve[p]:
            yield p
            for j in range(p*p, bound, p):
                sieve[j] = 0


def band(p):
    return [2, 3, 5, 7, 11, 13, 17, 19][valuation(p.bit_length(), 2)]


def mult_order(x, p):
    d = p-1
    r = d
    q = 2
    while q*q <= r:
        if r % q == 0:
            while r % q == 0:
                r //= q
            while d % q == 0 and pow(x, d//q, p) == 1:
                d //= q
        q += 1
    if r != 1 and pow(x, d//r, p) == 1:
        d //= r
    assert pow(x, d, p) == 1
    return d


def test_cosets():
    # Simulate J=C_d x C_e with component projection onto C_c.
    # The torsion witnesses have component 1. The exponent can be recovered
    # from these witnesses, including for nonsplit component maps.
    for d in range(1, 13):
        for e in range(1, 9):
            for c in range(1, 9):
                for u, v in product(range(c), repeat=2):
                    if (u*d) % c or (v*e) % c or gcd(u, v, c) != 1:
                        continue
                    orders = {lcm(d//gcd(a, d), e//gcd(b, e))
                              for a, b in product(range(d), range(e))
                              if (a*u+b*v-1) % c == 0}
                    assert orders and lcm(*orders) == lcm(d, e)
                    for ell in (2, 3, 5, 7):
                        assert max(valuation(x, ell) for x in orders) == valuation(lcm(d, e), ell)


def test_primes():
    assert [band(2**k) for k in range(8)] == [2, 3, 2, 5, 2, 3, 2, 7]
    sample = list(primes(2**16))[2:]
    ord2 = {p: mult_order(2, p) for p in sample}
    for m in (2, 3, 4, 5, 6, 12, 15, 60):
        # G_m with P=2^m and Q=2. The kernel has exponent m.
        seen, lost = {}, set()
        for p, r in ord2.items():
            ell = band(p)
            if ell == p:
                continue
            s = r//gcd(r, m)
            assert s == mult_order(pow(2, m, p), p)
            if r % ell and not s % ell:
                raise AssertionError("The power map introduced an order prime")
            if s % ell:
                seen[ell] = max(seen.get(ell, 0), valuation(r, ell))
                if not r % ell:
                    lost.add(ell)
        for ell in (2, 3, 5):
            assert seen[ell] == valuation(m, ell)
        assert lost == {ell for ell in (2, 3, 5) if m % ell == 0}

    # A disconnected relation. For (2,-2) both arrows need multiplier 2.
    bad = set()
    for p, r in ord2.items():
        s = mult_order(-2, p)
        if (r % band(p) == 0) != (s % band(p) == 0):
            assert band(p) == 2
            bad.add((r % 2, s % 2))
    assert bad == {(0, 1), (1, 0)}

    # Arbitrarily large heights can give exactly these initial observations.
    first = sample[:50]
    step = lcm(*(ord2[p] for p in first))
    assert step > 1000 and all(pow(2, step+1, p) == 2 for p in first)


if __name__ == "__main__":
    test_cosets()
    test_primes()
    print("Prime bands and multipliers on the torus, component cosets and finite ambiguity checked.")
