"""Check the quotient contact ideal from the two global jet outputs."""
from fractions import Fraction
from math import gcd, isqrt, prod

from check_benchmarks import P, add, strip
from atlas_primes import candidates


def times(n, point):
    result = None
    while n:
        if n % 2:
            result = add(result, point)
        point = add(point, point)
        n //= 2
    return result


def negate(point):
    return (point[0], -point[1]) if point else None


def quotient(point):
    if point is None or not point[0]:
        return None
    x, y = point
    return ((x**3+4*576)/x**2, y*(x**3-8*576)/x**3)


def add_on_image(a, b):
    # Both curves have coefficient of x equal to zero, hence the same chord law.
    if a is None:
        x, y = b
    else:
        u,v = a
        w,t = b
        slope = 3*u*u/(2*v) if a == b else (t-v)/(w-u)
        x = slope*slope-u-w
        y = slope*(u-x)-v
    assert y*y == x**3 - 27*576
    return x,y


def away_from_six(n):
    assert n
    for p in (2,3):
        while n % p == 0:
            n //= p
    return abs(n)


def denominator(point):
    d = isqrt(point[0].denominator)
    assert d*d == point[0].denominator
    return away_from_six(d)


def main():
    counts = [1 + sum((y*y-x**3-576) % p == 0 for x in range(p) for y in range(p))
              for p in (5,7)]
    assert counts == [6,9] and gcd(*counts) == 3
    outputs = [times(k,P) for k in counts]
    difference = add(outputs[1],negate(outputs[0]))
    assert difference == times(3,P)
    assert denominator(difference) % 7 == 0 and denominator(quotient(P)) % 7 != 0

    # Rational preimages in the example, independently certified below.
    torsion = (Fraction(0), Fraction(24))
    assert times(3,torsion) is None
    roots = [add(P,times(i,torsion)) for i in range(3)]
    assert len(set(roots)) == 3
    for root in roots:
        assert [times(k,root) for k in counts] == outputs
        assert times(3,root) == difference
        assert quotient(root) == quotient(P)

    ideals = {}
    image = None
    for n in range(1,22):
        image = add_on_image(image,quotient(roots[1]))
        ideal = denominator(image)
        for root in roots:
            point = times(n,root)
            assert quotient(point) == image
            x,y = point
            # Primitive projective coordinates [A*D:B:D^3].
            d = isqrt(x.denominator)
            assert d*d == x.denominator and d**3 == y.denominator
            assert away_from_six(x.numerator*d) == ideal
        earlier = prod(ideals.values())
        exceptional = prod(ideals[n//ell] for ell in (2,3,5,7,11,13,17,19)
                           if n % ell == 0)
        fresh = strip(ideal, exceptional)
        assert fresh == strip(ideal, earlier)
        ideals[n] = ideal
        if n == 21:
            assert exceptional == ideals[3]*ideals[7]
            support = prod(candidates(n))
            assert fresh % support == 0
            remainder = strip(fresh,support)
            assert fresh == support*181*remainder and len(str(remainder)) == 144
            assert ideal % 163 == 0 and ideal % 163**2 != 0
            assert ideal % 181**2 == 0 and ideal % 181**3 != 0
    print("Three lifts, 21 multiples, all good-prime ideals agree. Tripling alone fails at 7.")


if __name__ == "__main__":
    main()
