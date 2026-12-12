"""Exact rational and good-reduction tests for CUBIC-SECTORS.md."""

from fractions import Fraction
from math import gcd, isqrt

from check_benchmarks import add, exact_cube_root, prime_support, strip, valuation


def triple_product(z):
    a, c = z.numerator, z.denominator
    return abs(a * (c-a) * c)


def check_rational(limit=84):
    # Use the isomorphic 576 model in the rational addition routine.
    mark = Fraction(12), Fraction(48)
    point = None
    values = {}
    for d in range(1, limit+1):
        point = add(point, mark)
        if d % 3 == 0:
            continue
        x, y = point[0]/4, point[1]/8
        if d % 3 == 2:
            y = -y
        cube = (y-3)/3
        root = exact_cube_root(abs(cube.numerator))
        u = Fraction(root if cube > 0 else -root, exact_cube_root(cube.denominator))
        assert 3*(u**3+1) == y
        a, b = u.numerator, u.denominator
        linear = strip(abs(a+b), 6)
        quadratic = strip(a*a-a*b+b*b, 6)
        assert linear*quadratic == strip(abs(y.numerator), 6)
        assert gcd(linear, quadratic) == 1
        support = triple_product((1-add(point, point)[1]/24)/2)
        for z in (-u, (u+1)**2/(3*u)):
            assert strip(triple_product(z), support) == 1
        values[d] = (x, y), u, linear, quadratic

    # Nonzero two-torsion persists through exactly the odd multiples.
    for d, (_, _, linear, quadratic) in values.items():
        for e, (_, _, first, second) in values.items():
            g = gcd(d, e)
            old = values[g][2:] if d//g % 2 and e//g % 2 else (1, 1)
            assert (gcd(linear, first), gcd(quadratic, second)) == old
            assert gcd(linear, second) == 1
    return values


def check_orders(values, bound=997):
    # Independently find the order of H by the finite group law.
    hits = [0, 0]
    for p in range(5, bound+1):
        if prime_support(p) != [p]:
            continue
        point = None
        for order in range(1, p+2+isqrt(4*p)):
            point = add(point, (3, 6), p)
            if point is None:
                break
        else:
            raise AssertionError("Missing order within Hasse bound")
        for d, (_, _, linear, quadratic) in values.items():
            in_sector = 2*d % order == 0 and d % order != 0
            assert ((linear*quadratic) % p == 0) == in_sector
            if not in_sector:
                continue
            branch = int(quadratic % p == 0)
            if branch:
                assert p % 3 == 1
            first = values[order//2][2+branch]
            assert valuation((linear, quadratic)[branch], p) == (
                valuation(first, p) + valuation(d, p))
            hits[branch] += 1
    assert min(hits) > 0
    return hits


def reduce_fraction(x, p):
    return x.numerator * pow(x.denominator, -1, p) % p


def cm_step(point, zeta, p):
    # h = 2*zeta-1. The chord law gives R_h as a quadratic ratio in y.
    x, y = point
    s = (2*zeta+1) % p
    denominator = (81-(3+2*s)*y*y) % p
    if not denominator:
        return None
    r = (81+(27-9*s)*y+s*y*y) * pow(denominator, -1, p) % p
    rotated = zeta*x % p, y
    image = add(add(rotated, rotated, p), (x, -y % p), p)
    assert image is not None and (image[1]-3-(y-3)*r**3) % p == 0
    if not y:
        assert r == 1
    return image, r


def check_cm(values, bound=499):
    compositions = two_torsion = 0
    for p in range(13, bound+1, 6):
        if prime_support(p) != [p]:
            continue
        for zeta in range(2, p):
            if (zeta*zeta+zeta+1) % p:
                continue
            for x in range(p):
                if (x**3+9) % p == 0:
                    assert cm_step((x, 0), zeta, p)[1] == 1
                    two_torsion += 1
            for d, (point, u, _, _) in values.items():
                if 7*d not in values:
                    continue
                seven, v = values[7*d][:2]
                if any(a.denominator % p == 0 for a in (*point, *seven, u, v)):
                    continue
                q = tuple(reduce_fraction(a, p) for a in point)
                first = cm_step(q, zeta, p)
                if first is None:
                    continue
                middle, r = first
                final, s = cm_step(middle, zeta**2 % p, p)
                assert final == tuple(reduce_fraction(a, p) for a in seven)
                assert r*s*reduce_fraction(u, p) % p == reduce_fraction(v, p)
                compositions += 1
    assert min(compositions, two_torsion) > 0
    return compositions, two_torsion


def multiple(point, n, p):
    result = None
    for _ in range(n):
        result = add(result, point, p)
    return result


def check_split_targets(values, bound=997):
    # For the cubic branch, enumerate the places by choices of a = cube root
    # of 3 and of the primitive cube root zeta. A nonunit is seen at the
    # numerator or denominator root, and a double target at w_1.
    hits = 0
    for p in range(7, bound+1, 6):
        if prime_support(p) != [p]:
            continue
        for n, (_, _, _, quadratic) in values.items():
            if quadratic % p:
                continue
            roots = [a for a in range(p) if (a**3-3) % p == 0]
            assert len(roots) == 3
            targets = zeros = poles = 0
            for a in roots:
                lift = (9+9*a+3*a*a) % p, (27*(a*a+a+2)) % p
                assert (lift[1]**2-lift[0]**3+243) % p == 0
                x, _ = multiple(lift, n, p)
                for zeta in range(2, p):
                    if (zeta*zeta+zeta+1) % p:
                        continue
                    w = 3*a*a % p
                    zeros += int((x+2*w) % p == 0)
                    poles += int((x-w*zeta*zeta) % p == 0)
                    targets += int((x-w*zeta) % p == 0)
            assert (zeros, poles, targets) == (2, 1, 1)
            hits += 1
    return hits


def check_six_torsion(bound=997, limit=84):
    hits = 0
    for p in range(5, bound+1):
        if prime_support(p) != [p]:
            continue
        mark = (3, 6)
        points = [None]
        for _ in range(p+1+isqrt(4*p)):
            points.append(add(points[-1], mark, p))
            if points[-1] is None:
                break
        order = len(points)-1
        assert points[-1] is None
        good_three = order % 3 == 0 and points[order//3][0] != 0
        for n in range(3, limit+1, 3):
            point = points[(n//3) % order]
            root = False
            if point:
                x, _ = point
                root = (x**9+2052*x**6+3888*x**3+46656) % p == 0
            expected = (good_three and order % 2 == 0 and 2*n % order == 0
                        and gcd(2*n//order, 6) == 1)
            assert root == expected
            if root:
                assert p % 3 == 1
                w = multiple(point, 3, p)
                s = multiple(point, 4, p)
                assert w[1] == 0 and (s[0]**3+36) % p == 0
                assert add(w, s, p) == point
                hits += 1
    return hits


if __name__ == "__main__":
    data = check_rational()
    hits = check_orders(data)
    compositions, torsion = check_cm(data)
    print(f"Verified {len(data)} cubic factorizations, {hits} branch hits, "
          f"{compositions} CM compositions and {torsion} torsion normalizations.")
    targets = check_split_targets(data)
    six = check_six_torsion()
    assert targets == hits[1] and six > 0
    print(f"Verified all {targets} cubic targets and {six} six-torsion hits.")
