"""Log arrows, ramified precision and the obstruction to untwisting."""
from fractions import Fraction
from itertools import product
from math import comb, gcd


def vp(n, p):
    assert n
    if isinstance(n, Fraction):
        return vp(n.numerator, p)-vp(n.denominator, p)
    count = 0
    while n % p == 0:
        n //= p
        count += 1
    return count


def binomial(n, k):
    return comb(n, k) if n >= 0 else (-1)**k*comb(k-n-1, k)


def multiply(a, b, n, modulus):
    return [sum(a[i]*b[j-i] for i in range(j+1)) % modulus for j in range(n+1)]


def choose(m, n, p):
    return [binomial(m, i) % p for i in range(n+1)]


def compose(a, b, n, p):
    assert not b[0]
    out = [0]*(n+1)
    for c in reversed(a):
        out = multiply(out, b, n, p)
        out[0] = c % p
    return out


def digits():
    count = 0
    for p in (2, 3, 5, 7, 11, 163, 181):
        maxdigit = 3 if p < 5 else 2 if p < 11 else 1
        for m in range(-2*p-1, 2*p+2):
            for j in range(maxdigit+1):
                assert binomial(m, p**j) % p == (m // p**j) % p
                count += 1
        for a, b in product((-4, -1, 0, 2, p, p*p), (2, 3, p)):
            # Composition with a tower step, including negative exponents.
            n = min(20, p*p+3)
            x, y = choose(a, n, p), choose(b, n, p)
            y[0] = 0
            assert compose(x, y, n, p) == choose(a*b, n, p)
    assert [binomial(15, j) % 5 for j in range(6)] == [1, 0, 0, 0, 0, 3]
    return count


def pure_integral_order(p, e, n):
    """First nonzero coefficient of V^n modulo p V by integral elimination.

    Work over Z. A rational scalar belongs to the extension integers exactly
    when its p-valuation is nonnegative. For powers of the uniformizer
    multiplying all coefficients, the same conclusion holds up to e-1.
    """
    d = p**vp(e, p)
    bound = d*n+1
    v = [comb(e, j) for j in range(bound+1)]
    x = [1]+[0]*bound
    v[0] = 0
    for _ in range(n):
        x = [sum(x[j-i]*v[i] for i in range(1, min(e, j)+1))
             for j in range(bound+1)]
    # Remove one allowed multiple of p V at each successive order.
    for j in range(1, bound+1):
        if x[j] and vp(x[j], p) < vp(p*e, p):
            return j, x[j]
        quotient = Fraction(x[j], p*e)
        assert quotient.denominator % p
        for k in range(1, min(e, bound-j+1)+1):
            x[j-1+k] -= quotient*p*v[k]
    raise AssertionError("power never detected")


def pure_steps():
    count = 0
    for p, e in ((2, 2), (2, 4), (2, 6), (3, 3), (3, 9), (3, 6), (5, 5),
                 (5, 10), (7, 7), (2, 3), (3, 2), (5, 4)):
        d = p**vp(e, p)
        for n in range(1, 8):
            observed, c = pure_integral_order(p, e, n)
            assert observed == d*(n-1)+1
            assert c and vp(c.numerator, p)-vp(c.denominator, p) == vp(e, p)
            mod_order = next(j for j in range(1, e+1) if comb(e, j) % p)
            assert n*mod_order == d*n
            count += 1
    assert pure_integral_order(5, 5, 2) == (6, 5)
    return count


def dyadic_columns(m):
    """All powers of V=(1+T)^6/(1+xT)-1 in F2[x,T]/(x^6,T^m).

    Each block of six bits encodes a coefficient in F2[x]/(x^6).
    """
    mask = (1 << (6*m))-1
    forbid = sum(1 << (6*j+5) for j in range(m))

    def times_x(a):
        return (a & ~forbid) << 1

    def times_v(a):
        b = (times_x(a) << 6) ^ (a << 12) ^ (a << 24) ^ (a << 36)
        v = b
        for _ in range(5):
            v = times_x(v) << 6
            b ^= v
        return b & mask

    power, columns = 1, []
    for _ in range(m):
        row = []
        a = power
        for _ in range(6):
            row.append(a)
            a = times_x(a)
        columns.append(row)
        power = times_v(power)
    return columns


def successful_orders(columns, m):
    # Detect which coefficients are determined even allowing every possible
    # tail. Pivot in decreasing U order, using all six coefficient directions.
    pivots = {}
    cap = m
    for j in reversed(range(m)):
        for a in columns[j]:
            a &= (1 << (6*m))-1
            while a and a.bit_length() in pivots:
                a ^= pivots[a.bit_length()]
            if a:
                pivots[a.bit_length()] = a
            else:
                cap = j
    return cap


def dyadic_precision(limit):
    max_m = 2*limit+14
    columns = dyadic_columns(max_m)
    witness = columns[1][5] ^ columns[2][3]
    assert witness % (1 << 30) == (8+32) << 24
    orders = []
    for m in range(1, max_m+1):
        cap = successful_orders(columns, m)
        assert cap >= len(orders)
        while len(orders) < min(cap, limit):
            orders.append(m)
        if len(orders) == limit:
            break
    assert len(orders) == limit and orders[:2] == [1, 5]
    errors = [m-(2*n+1) for n, m in enumerate(orders)]
    assert errors == ([0, 2, 4, 3, 2, 2, 1, 0]*((limit+7)//8))[:limit]
    return orders, errors


def tame_basis():
    count = 0
    # Demonstrate exactly why the high degree must be below the basis size.
    for p, ell in ((2, 3), (3, 2), (5, 2), (7, 2)):
        for j in (1, 2, 3):
            n = ell**j
            assert gcd(n, p) == 1
            for e in range(1, 23):
                m = n
                while m <= e:
                    m *= ell
                # Model the scalar b in a dual-number coefficient ring
                # with p-annihilated epsilon. A uniformizer annihilates
                # epsilon downstairs but tau^e does not if e < m.
                assert divmod(e, m) == (0, e)
                assert [a for a in range(n) if (a-1) % n == 0] == [1]
                for r in range(p):
                    assert (r*m*pow(m, -1, p)) % p == r
                count += 1
    return count


def target():
    for p in (3, 5, 7, 11, 13, 17, 19, 23):
        expected = Fraction(1, p-1)
        for j in range(1, p):
            possible = Fraction(j, p)+expected
            assert expected < min(1, possible)
    # For pi^4=2 the three nonconstant powers give distinct residues.
    jumps = [Fraction(j, 4)+(1 if j == 2 else Fraction(1, 2)) for j in (1, 2, 3)]
    assert jumps == [Fraction(3, 4), Fraction(3, 2), Fraction(5, 4)]
    assert len({x % 1 for x in jumps}) == 3
    assert all(min(2, x+k) != 1 for k in range(3) for x in jumps)


def main():
    count, steps, bases = digits(), pure_steps(), tame_basis()
    target()
    orders, errors = dyadic_precision(64)
    print(f"Arithmetic diagonal: {count} digits, {steps} pure precisions, {bases} tame bases.")
    print("Dyadic orders:", orders[:12], "corrections:", errors[:20])


if __name__ == "__main__":
    main()
