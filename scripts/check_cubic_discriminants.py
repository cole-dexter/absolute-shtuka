"""Check the cubic field construction using exact rational arithmetic.

The cube-class test through rank 60 is factorization-free. Only ranks 1-6
are completely factored here. See verify_cubic_discriminants.gp for direct
PARI field discriminants and checks at larger known primes.
"""

from fractions import Fraction
from math import gcd, prod

from check_benchmarks import P, add, exact_cube_root, prime_support, strip, valuation


def cube_test(value):
    a = exact_cube_root(abs(value.numerator))
    b = exact_cube_root(value.denominator)
    assert Fraction(a if value > 0 else -a, b)**3 == value


def order_at(value, p):
    return valuation(value.numerator, p) - valuation(value.denominator, p)


def factor_small(value):
    """Trial division with a shrinking bound for the first six ranks."""
    p = 2
    while p*p <= value:
        if value % p == 0:
            yield p
            value = strip(value, p)
        p = 3 if p == 2 else p+2
    if value > 1:
        yield value


def basis_discriminant(value, primes):
    # theta^3=A*B^2 is the positive representative, up to rational cubes.
    # 1,theta,theta^2/B is maximal: theta is Eisenstein at p|A and
    # theta^2/B at p|B. The trace determinant has no primes off 3*A*B.
    exponents = {p: order_at(value, p) % 3 for p in primes}
    assert exponents[2] == exponents[3] == 1
    a = prod(p for p, e in exponents.items() if e == 1)
    b = prod(p for p, e in exponents.items() if e == 2)
    assert gcd(a, b) == 1
    cube_test(value / (a*b*b))
    # Multiplication by theta and theta^2/B has zero trace, while the
    # product of the two is A*B. Compute the Gram determinant.
    gram = ((3, 0, 0), (0, 0, 3*a*b), (0, 3*a*b, 0))
    return sum(gram[0][j]*(gram[1][(j+1) % 3]*gram[2][(j+2) % 3] -
                           gram[1][(j+2) % 3]*gram[2][(j+1) % 3])
               for j in range(3))


def ranks(limit, bound):
    result = {}
    for p in range(5, bound+1):
        if prime_support(p) != [p]:
            continue
        mark = tuple(a.numerator*pow(a.denominator, -1, p) % p for a in P)
        point = None
        for n in range(1, limit+1):
            point = add(point, mark, p)
            if point is None or point[0] == 0:
                result[p] = n
                break
        else:
            result[p] = None
    return result


def adjusted(xs, n, first):
    # Expand the Mobius product by subsets of the distinct prime divisors.
    terms = [(n, 1)]
    for p in prime_support(n):
        terms += [(d//p, -sign) for d, sign in terms]
    raw = prod(xs[d]**sign for d, sign in terms)
    z = Fraction(strip(raw.numerator, 6), strip(raw.denominator, 6))
    old = [p for p in prime_support(n) if p >= 5 and first[p] == strip(n, p)]
    return 6*z/prod(old), old


def check(limit=60, bound=2003):
    first = ranks(limit, bound)
    xs, seen, point, returns = {}, 6, None, []
    for n in range(1, limit+1):
        point = add(point, P)
        xs[n], y = point
        z, old = adjusted(xs, n, first)
        returns.extend((n, p) for p in old)
        # Independently recover M_n from the *ordinate*, removing all
        # earlier primes by repeated gcd, including powers on returns.
        t = (1-y/24)/2
        a, c = t.numerator, t.denominator
        parts = [exact_cube_root(strip(abs(i), seen)) for i in (a, c-a, c)]
        mass = prod(parts)
        assert gcd(mass, seen) == 1
        seen *= mass
        cube_test(z/(6*mass))
        assert order_at(z, 2) == order_at(z, 3) == 1
        for p, r in first.items():
            m = valuation(mass, p)
            assert bool(m) == (r == n)
            assert (order_at(z, p)-m) % 3 == 0
            if p in old:
                assert order_at(z*p, p) % 3 == 1
        if n <= 6:
            good = {p for row in parts for p in factor_small(row)}
            places = good | {2, 3}
            assert prod(good) == mass
            assert basis_discriminant(z, places) == -4*3**5*mass**2
            if n == 5:
                assert old == [5]
                assert basis_discriminant(5*z, places | {5}) == -4*3**5*(5*mass)**2
        if n == 21:
            assert old == [7]
            assert [valuation(mass, p) for p in (163, 181)] == [1, 2]
            assert [order_at(z, p) for p in (163, 181)] == [1, 2]
    assert (25, 5) in returns and (22, 11) in returns
    for m in range(-6, 7):
        disc = basis_discriminant(6*Fraction(17)**m, {2, 3, 17})
        assert disc == -4*3**5*(17**2 if m % 3 else 1)
    print(f"Exact cube classes through rank {limit}, {len(first)} primes through {bound}.")
    print(f"Old returns (rank, prime): {returns}")
    print("Trace determinants at ranks 1-6 and synthetic exponents -6 through 6 verified.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check()
