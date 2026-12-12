"""Local integers, Rees cotangent, and elliptic sections in ARITHMETIC-DIGITS.md."""

from collections import Counter
from itertools import product
from math import prod

from check_benchmarks import P, add, residue_rank, valuation
from check_hypergeometric import primes
from check_local_extensions import multiple_parameter


def power(pair, exponent, modulus, *, ramified=0):
    """Use a+b*w with w²+w+1=0, or w²=ramified for the ramified input test."""
    def mul(x, y):
        a, b = x
        c, d = y
        if ramified:
            return (a*c + b*d*ramified) % modulus, (a*d + b*c) % modulus
        return (a*c - b*d) % modulus, (a*d + b*c - b*d) % modulus

    out = (1, 0)
    while exponent:
        if exponent % 2:
            out = mul(out, pair)
        pair = mul(pair, pair)
        exponent //= 2
    return out


def digit_tuple(x, p, length, *, ramified=0):
    q = p if p % 3 == 1 else p*p
    digits = []
    while length:
        digits.append(tuple(a % p for a in x))
        if length == 1:
            break
        y = power(x, q, p**length, ramified=ramified)
        if any((a-b) % p for a, b in zip(y, x)):
            return None
        x = tuple((a-b)//p for a, b in zip(y, x))
        length -= 1
    return tuple(digits)


def check_local(p):
    q = p if p % 3 == 1 else p*p
    length = 3
    n = p**length
    elements = list(product(range(n), range(1 if q == p else n)))
    digits = [digit_tuple(x, p, length) for x in elements]
    assert None not in digits and len(set(digits)) == q**length
    # Prefixes must give exactly the original congruence partitions.
    for i in (1, 2):
        graph = {(tuple(a % p**i for a in x), d[:i]) for x, d in zip(elements, digits)}
        assert len(graph) == len({prefix for _, prefix in graph}) == q**i

    # An element of Z_p[sqrt(p)] passes h steps iff its second coefficient
    # is divisible by p^h. For the split alphabet only scalars are needed.
    for h in (1, 2):
        for a, b in product(range(p), range(p**(h+1))):
            d = digit_tuple((a, b), p, h+1, ramified=p)
            assert (d is not None) == (b % p**h == 0)

    # Direct valuations of the denominators in Lagrange interpolation.
    # Ord(a_i-a_j) equals the number of equal trailing base-q digits.
    costs = [0]
    for i in range(1, 201):
        costs.append(0)
        for j in range(i):
            t = i-j
            while t % q == 0:
                costs[i] += 1
                costs[j] += 1
                t //= q
        t, lead, weight = i, 0, 0
        while t:
            t, r = divmod(t, q)
            lead += r*weight
            weight = q*weight + 1
        assert costs[-1] == max(costs) == lead
    print(f"p={p}: {len(digits)} distinct digit tuples, quadratic inputs and 200 degrees")


def check_conormal():
    # Determinants of the h by h submatrices deleting each column from
    # the bidiagonal relation matrix, computed by cofactor expansion.
    def det(matrix):
        if not matrix:
            return 1
        return sum((-1)**i * x * det([r[:i]+r[i+1:] for r in matrix[1:]])
                   for i, x in enumerate(matrix[0]) if x)

    for b, h, a, e in product((5, 7, 25), (1, 2, 3), (0, 1, 2), (1, 4, 6, 24, 25, 48)):
        # Specialize the two entries to powers of 2 to measure valuation.
        matrix = [[2**(a*b**i*(b-1)) if j == i else 2**e if j == i+1 else 0
                   for j in range(h+1)] for i in range(h)]
        minors = [det([r[:i]+r[i+1:] for r in matrix]) for i in range(h+1)]
        assert minors == [2**((h-j)*e + (b**j-1)*a) for j in range(h+1)]
        assert min(minors) == prod(2**min(e, a*b**i*(b-1)) for i in range(h))


def check_sections():
    # Test every lift of the generator for each of the 53 curves.
    p = 53
    for j in range(p):
        A = -1 + j*p
        readings = {multiple_parameter(A, p*x, (p*x*A) % (p*p), p, p*p)
                    for x in range(p)}
        assert readings == {p*((27-21*j) % p)}
    # Evaluate the original rational mark, including the two distinct
    # jumps at rank 21. No prime factorization of the rank is used.
    point = None
    for n in range(1, 22):
        point = add(point, P)
        if n not in (1, 21):
            continue
        x, y = point
        for p, m, lead in ([(5, 1, 3)] if n == 1 else [(163, 1, 37), (181, 2, 116)]):
            assert residue_rank(p) == n and (y.numerator + 24*y.denominator) % p == 0
            assert valuation(x.numerator, p) == m
            t = x.numerator * pow(x.denominator, -1, p**(m+1)) % p**(m+1)
            assert t == lead * p**m
            ds = digit_tuple((t, 0), p, m+1)
            assert ds == ((0, 0),)*m + (((-1)**m * lead % p, 0),)
            q = p if p % 3 == 1 else p*p
            print(f"n={n}, p={p}: first separating degree {q**m}, residue {ds[-1][0]}")


def check_field():
    counts = Counter()
    for p in primes(10000):
        q = p if p % 3 == 1 else p*p
        # x=sqrt(2) in the two-dimensional residue algebra, x^q-x.
        success = pow(2, (q-1)//2, p) == 1
        assert success == (p % 3 == 2 or p % 8 in (1, 7))
        counts[success] += 1
    print(f"sqrt(2) passed {counts[True]} of {sum(counts.values())} primes through 10000")


if __name__ == "__main__":
    for p in (5, 7):
        check_local(p)
    check_conormal()
    check_sections()
    check_field()
