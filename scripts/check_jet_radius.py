"""Arithmetic checks for the evaluation radius and boundary in JET-RADIUS.md."""

from collections import Counter
from fractions import Fraction as Q
from math import comb, factorial, gcd
from itertools import product

from check_benchmarks import P, add, prime_support, residue_rank, valuation


def digit_divisor(i, b):
    total = 0
    while i:
        i //= b
        total += i
    return total


def rational_order(x, p):
    assert x
    return valuation(abs(x.numerator), p) - valuation(x.denominator, p)


def residue(x, p):
    # x has already been reduced as a rational in lowest terms.
    return x.numerator * pow(x.denominator, -1, p) % p


def elliptic_exp_derivatives(limit):
    # z = x/6 at (0,3) on y^2 = x^3+9.  The formal exponential w satisfies
    # w'' = 36 w^2, so the recurrence for the derivatives uses integers.
    row = [0]*(limit+1)
    row[1] = 1
    for i in range(4, limit+1, 3):
        n = i-2
        row[i] = 36*sum(comb(n, j)*row[j]*row[n-j] for j in range(1, n, 3))
    return row


def elliptic_log_coef(i):
    # Integral of (1+24 z^3)^(-1/2).
    if i % 3 != 1:
        return Q(0)
    j = (i-1)//3
    return Q(comb(2*j, j)*(-6)**j, i)


def multiplication_series(p, b, derivatives):
    # Compute [p] = exp(p log(z)) with exact polynomials stored sparsely.
    inner = {i: p*elliptic_log_coef(i) for i in range(1, b+1, 3)}
    power = {0: Q(1)}
    result = Counter()
    for i in range(1, b+1):
        next_power = Counter()
        for j, x in power.items():
            for k, y in inner.items():
                if j+k > b:
                    break
                next_power[j+k] += x*y
        power = next_power
        if derivatives[i]:
            factor = Q(derivatives[i], factorial(i))
            for j, x in power.items():
                result[j] += factor*x
    return result


def check_scaled_series():
    cases = ((5, 625), (7, 343), (11, 121), (13, 169))
    derivatives = elliptic_exp_derivatives(max(limit for _, limit in cases))
    for p, limit in cases:
        b = p if p % 3 == 1 else p*p
        multiplication = multiplication_series(p, b, derivatives)
        assert multiplication[1] == p
        assert all(rational_order(a, p) >= 1 for i, a in multiplication.items()
                   if a and i < b)
        a_b = residue(multiplication[b], p)
        assert a_b and a_b == residue(p*elliptic_log_coef(b), p)
        if p == 5:
            assert a_b == 4
        # The coefficient of u^i after scaling by pi^(i-1) has valuation
        # v_p(coefficient) + (i-1)/(b-1). Its only possible unit degrees
        # are powers b^j. At those degrees pi^(i-1) is an integer power of p.
        inverse = {1: 1}
        degree = 1
        while b*degree <= limit:
            inverse[b*degree] = -a_b * pow(inverse[degree], b, p) % p
            degree *= b
        assert all(inverse.values())
        for i in range(1, limit+1):
            for coeff, expected in (
                    (elliptic_log_coef(i), {1: 1, b: a_b}.get(i, 0)),
                    (Q(derivatives[i], factorial(i)), inverse.get(i, 0))):
                if not coeff:
                    assert not expected
                    continue
                value = rational_order(coeff, p) + Q(i-1, b-1)
                assert value >= 0
                if value:
                    assert not expected
                else:
                    assert (i-1) % (b-1) == 0
                    assert residue(coeff*p**((i-1)//(b-1)), p) == expected
        print(f"p={p}, b={b}, boundary coefficient={a_b}, "
              f"scaled inverse through degree {limit}: {inverse}")


def poly_power_mod(n, p, modulus):
    # Compute x^n modulo the monic polynomial, low coefficients first.
    v = [1]+[0]*(len(modulus)-2)
    for _ in range(n):
        high = v[-1]
        v = [(x-high*y) % p for x, y in zip([0]+v[:-1], modulus)]
    return v


def check_affine_obstruction():
    # Frobenius on the 25 roots is z -> z^5. Its fixed count after f steps
    # equals deg gcd(X^25-X+1,X^(5^f)-X) over F5.
    def remainder(a, b):
        a = a[:]
        while a and a[-1] == 0:
            a.pop()
        while len(a) >= len(b):
            k = a[-1]*pow(b[-1], -1, 5)
            for i in range(1, len(b)+1):
                a[-i] = (a[-i]-k*b[-i]) % 5
            while a and a[-1] == 0:
                a.pop()
        return a

    def multiply(a, b, polynomial):
        values = [0]*(len(a)+len(b)-1)
        for i, x in enumerate(a):
            for j, y in enumerate(b):
                values[i+j] += x*y
        return remainder([x % 5 for x in values], polynomial)

    polynomial = [1, -1]+[0]*23+[1]
    assert poly_power_mod(25, 5, polynomial) == [4, 1]+[0]*23
    x = [0, 1]
    counts = []
    for _ in range(10):
        square = multiply(x, x, polynomial)
        x = multiply(multiply(square, square, polynomial), x, polynomial)
        a, b = polynomial, x[:]
        b[1] = (b[1]-1) % 5
        b = remainder(b, polynomial)
        while b:
            a, b = b, remainder(a, b)
        counts.append(len(a)-1)
    assert counts == [0, 0, 0, 0, 5, 0, 0, 0, 0, 25]
    print("Boundary equation at five, root counts over degrees 1 through 10:", counts)


def lift_depths(depths, b):
    c = Q(1, b-1)
    new = Counter()
    for h, size in depths.items():
        if h > 1+c:
            new[h-1] += size
            new[c] += (b-1)*size
        else:
            new[h/b] += b*size
    return new


def check_cutoffs_and_branches():
    examined = 0
    for b in (3, 5, 7, 25, 121):
        c = Q(1, b-1)
        best, power = Q(0), 1
        for i in range(1, 2*b*b+1):
            best = max(best, Q(digit_divisor(i, b), i))
            if i == power*b:
                power *= b
            assert best == c*(1-Q(1, power))
        assert lift_depths({1+c: 1}, b) == {c: b}
        for k in range(7):
            depths = Counter({Q(1+k): 1})
            for j in range(9):
                s = min(j, k)
                formula = Counter({c/b**(j-a): (b-1)*b**(j-a)
                                   for a in range(1, s+1)})
                if j <= k:
                    formula[Q(1+k-j)] += 1
                else:
                    formula[Q(1, b**(j-k))] += b**(j-k)
                assert depths == formula and sum(depths.values()) == b**j
                assert sum(size for h, size in depths.items() if h > c) == int(j <= k)
                closed = sum(size for h, size in depths.items() if h >= c)
                assert closed == (0 if j > k else b if j else 1)
                assert (b*max(depths) >= 1) == (j <= k+1)
                assert (b*b*max(depths) >= b+1) == (j <= k)
                depths = lift_depths(depths, b)
                examined += 1
    return examined


def check_split_smith():
    # Use exact pairwise distances on the labeled torsion tree, independently
    # computing every nonzero entry valuation of the Newton evaluation matrix.
    cases = ((3, 4), (5, 3), (7, 2), (25, 2))
    for b, j in cases:
        n, denominator = b**j, (b-1)*b**(j-1)
        entries = [0]*n
        diagonal = []
        for i in range(n):
            diagonal.append(entries[i])
            assert min(entries[i:]) == entries[i]
            for l in range(i+1, n):
                # For b=p^2 count whole base-b digits.
                delta, distance = l-i, 1
                while delta % b == 0:
                    distance *= b
                    delta //= b
                entries[l] += distance
        formula = [i+sum((i//b**r)*(b-1)*b**(r-1) for r in range(1, j))
                   for i in range(n)]
        assert diagonal == formula and diagonal == sorted(diagonal)
        assert all(x+y == j*denominator for x, y in zip(diagonal, reversed(diagonal)))
    return len(cases)


def check_ramification():
    for b, e, a, d in product((3, 5, 7, 25), range(1, 36), range(1, 14), range(1, 8)):
        def threshold(index):
            return 1+index//(b-1)
        def defect(base, ram):
            return ram*threshold(base)-threshold(ram*base)
        theta = defect(e, a)
        assert 0 <= theta <= a-1
        assert theta == a-1-(a*(e % (b-1)))//(b-1)
        assert defect(e, a*d) == d*theta+defect(e*a, d)
        assert (b-1)//gcd(b-1, e*a) == ((b-1)//gcd(b-1, e))//gcd(
            (b-1)//gcd(b-1, e), a)
        for m in (1, threshold(e), threshold(e)-1):
            assert (m >= threshold(e)) == (a*m >= threshold(a*e))
            assert threshold(a*e)-a*m == a*(threshold(e)-m)-theta


def check_orbit(bound=199):
    ranks = {p: residue_rank(p) for p in range(5, bound+1) if prime_support(p) == [p]}
    point = None
    data = {}
    for n in range(1, max(ranks.values())+1):
        point = add(point, P)
        x, y = point
        t = (24-y)/48
        for p, r in ranks.items():
            if r != n:
                continue
            vx = rational_order(x, p)
            h = vx if vx > 0 else -vx//2
            assert h > 0 and (vx == h or vx == -2*h)
            units = [u for u in (1-t, t, t/(t-1)) if rational_order(u-1, p) > 0]
            assert len(units) == 1
            m = rational_order(units[0]-1, p)
            assert m == 3*h
            data[p] = n, h-1, m-1
    assert data[163] == (21, 0, 2) and data[181] == (21, 1, 5)
    return len(data)


if __name__ == "__main__":
    check_scaled_series()
    check_affine_obstruction()
    cases = check_cutoffs_and_branches()
    trees = check_split_smith()
    check_ramification()
    contacts = check_orbit()
    print(f"Verified {cases} depth profiles, {trees} split Smith computations, "
          f"ramification identities and {contacts} first contacts.")
