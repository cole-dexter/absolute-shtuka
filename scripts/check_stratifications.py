"""Integral transport, tame recovery, wild forgetting, and global tensor groups."""
from fractions import Fraction
from itertools import product
from math import comb, prod

from check_arithmetic_diagonal import binomial
from check_finite_criterion import factors


def grades():
    # Recover idempotent projections from coefficients in (Y-1)^j.
    count = 0
    for p, j in ((2, 1), (2, 3), (3, 2), (5, 2), (7, 1)):
        q = p**j
        for weight in range(-2*q, 2*q):
            power = [binomial(weight, k) % p for k in range(q)]
            basis = [sum(power[k]*comb(k, i)*(-1)**(k-i) for k in range(i, q)) % p
                     for i in range(q)]
            assert [i for i, a in enumerate(basis) if a] == [weight % q]
            assert basis[weight % q] == 1
            for b in (-q-1, -1, 1, q, q+2):
                coeff = [sum(power[i]*binomial(b, k-i) for i in range(k+1)) % p
                         for k in range(q)]
                assert coeff == [binomial(weight+b, k) % p for k in range(q)]
                count += 1
    return count


def generator_counts():
    # Over R=Z_p[pi]/(pi^e-p) represent a submodule by the minimum
    # p-exponent in each power-basis position. Multiply by n=pR explicitly.
    count = 0
    for p, e in ((2, 3), (3, 4), (5, 3), (5, 6), (7, 8)):
        found = []
        for d in range(-2*e, 3*e):
            positions = [0 if j == d else 1 for j in range(e)]
            radical = [10]*e
            for i, j in product(range(e), repeat=2):
                carry, k = divmod(i+j, e)
                radical[k] = min(radical[k], 1+positions[i]+carry)
            dimension = sum(radical)-sum(positions)
            assert dimension == (d+1 if 0 <= d < e else e)
            if dimension == 2:
                found.append(d)
            # Scalar extension and unique root modulo p^h for h=1,2,3.
            for h in range(1, 4):
                assert d*e*pow(e, -1, p**h) % p**h == d % p**h
            count += 1
        assert found == [1]
    return count


def imul(z, w):
    a, b = z
    c, d = w
    return a*c-b*d, a*d+b*c


def ipow(n):
    return ((1, 0), (0, 1), (-1, 0), (0, -1))[n % 4]


def dyadic():
    # Compare Q_2(sqrt(2)) and Q_2(i) by evaluating the horizontal
    # conjugation and the vertical grading separately in the two bases.
    count = 0
    for d in range(-12, 13):
        k = d % 2
        ri = imul((-1, 1) if k else (1, 0), ipow((k-d)//2))
        coeff = set()
        for a, b in product(range(-8, 9), repeat=2):
            z = (a, b)  # a+b*i
            horizontal = (a, -b) == imul(z, ipow(d))
            vertical = all(not c % 2 or j == d for j, c in enumerate((a+b, b)))
            if horizontal:
                h = Fraction(a, ri[0]) if ri[0] else Fraction(b, ri[1])
                assert h.denominator == 1 and (h*ri[0], h*ri[1]) == z
                if vertical:
                    coeff.add(int(h))
            # Independent computation for a+b*sqrt(2).
            hor2 = (a, -b) == (a*(-1)**k, b*(-1)**k)
            ver2 = all(not c % 2 or j == d for j, c in enumerate((a, b)))
            assert (hor2 and ver2) == (
                (a == 0 if k else b == 0) and (d in (0, 1) or (b if k else a) % 2 == 0))
            count += 1
        assert coeff == {h for h in range(-8, 9) if d in (0, 1) or not h % 2}
        for f in range(-12, 13):
            rf = imul((-1, 1) if f % 2 else (1, 0), ipow((f % 2-f)//2))
            s = d+f
            rs = imul((-1, 1) if s % 2 else (1, 0), ipow((s % 2-s)//2))
            assert imul(ri, rf) == tuple(c*2**((k+f % 2)//2) for c in rs)
    return count


def tower():
    # Check product carries and their compatibility with a two-step change
    # of scalar ring. Keep the powers of the final tame uniformizer.
    count = 0
    for p, t, j, b, h, c, l in product((2, 3), (1, 5), range(3), (1, 5),
                                      range(2), (1, 5), range(2)):
        w = p**j
        w2, w3 = w*p**h, w*p**(h+l)
        a, a2 = b*p**h, c*p**l
        for d, f in product(range(-4, 5), repeat=2):
            k, i = d % w, f % w
            r1, k2 = divmod(a*k, w2)
            r2, k3 = divmod(a2*k2, w3)
            assert k3 == (a*a2*d) % w3
            assert (c*r1+r2, k3) == divmod(a*a2*k, w3)
            via_product = b*((k+i)//w)+a*((k+i) % w)//w2
            product_after = r1+a*i//w2+(k2+(a*i) % w2)//w2
            assert via_product == product_after
            if 0 <= d < t*w:
                assert r1+b*(d//w) == (a*d)//w2
            count += 1
    return count


def compositions():
    total = 0
    for a in range(1, 800):
        f = factors(a)
        direct = prod(f)
        via = prod(p**m for p, m in f.items())
        assert via == a
        assert sum(1 for i in range(a) if pow(i, a, a) == 0) == via//direct
        total += 1
    for p, exponent, full, first in ((5, 15, 5, 1), (181, 6, 181, 181), (163, 3, 163, 163)):
        assert (p if exponent else 1) == full
        assert (p if exponent % p else 1) == first
    return total


def mm(a, b, p):
    return tuple(sum(a[2*i+k]*b[2*k+j] for k in (0, 1)) % p
                 for i, j in product(range(2), repeat=2))


def generated_groups():
    # Upper and lower conjugates. Inspect the generated point groups at
    # small primes as a check, separate from the algebraic group proof.
    def closure(generators, p):
        seen = set()
        queue = [(1, 0, 0, 1)]
        while queue:
            x = queue.pop()
            if x in seen:
                continue
            seen.add(x)
            queue.extend(mm(x, g, p) for g in generators)
        return seen

    for p in (5, 7, 11):
        diag = [(z, 0, 0, pow(z, -1, p)) for z in range(1, p)]
        upper = [(a, (b-a) % p, 0, b) for a, _, _, b in diag]
        lower = [(a, 0, (a-b) % p, b) for a, _, _, b in diag]
        for a, b, _, d in upper:
            assert mm((a, b, 0, d), (d, 0, 0, a), p) == (1, (1-a*a) % p, 0, 1)
        assert len(closure(diag+upper, p)) == p*(p-1)
        assert len(closure(diag+upper+lower, p)) == p*(p*p-1)


def main():
    totals = grades(), generator_counts(), dyadic(), tower(), compositions()
    generated_groups()
    print("Transport checks (weights, generators, dyadic Hom, tower carries, nilradicals):", totals)


if __name__ == "__main__":
    main()
