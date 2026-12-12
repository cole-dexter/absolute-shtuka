"""Direct Smith checks for the contact cutoffs in MULTICENTER.md."""

from math import comb, gcd

from check_benchmarks import P, add, residue_rank, valuation
from check_fixed_orbit import quotient
from check_stepanov_jets import factorial_order


def height_power(p):
    return p if p % 3 == 1 else p*p


def exponents(p, precision, centers):
    """Smith exponents clipped at precision, using the original Taylor matrix."""
    modulus = p**precision
    b = height_power(p)
    n = sum(s for _, s in centers)
    matrix = []
    for t, s in centers:
        powers = [1]
        for _ in range(n - 1):
            powers.append(powers[-1]*t % modulus)
        for i in range(s):
            weight = p**factorial_order(i, b)
            matrix.append([0]*i + [
                weight*comb(j, i)*powers[j-i] % modulus for j in range(i, n)
            ])

    result = []
    while matrix:
        # Pivot on a least p-part. Division is only by a common power and a unit.
        pivots = ((gcd(x, modulus), i, j)
                  for i, row in enumerate(matrix) for j, x in enumerate(row) if x)
        power, r, c = min(pivots, default=(modulus, 0, 0))
        if power == modulus:
            return result + [precision]*len(matrix)
        result.append(valuation(power, p))
        pivot = matrix.pop(r)
        inverse = pow(pivot.pop(c)//power, -1, modulus)
        for row in matrix:
            x = row.pop(c)
            if x:
                scale = (x//power)*inverse % modulus
                row[:] = [(a-scale*b0) % modulus for a, b0 in zip(row, pivot)]
    return result


def check_pairs():
    """Test both cutoffs, including binomial losses and nontrivial row weights."""
    cases = losses = 0
    for p in (5, 7, 11):
        b = height_power(p)
        for s in (1, 2, 4, 5, 7, 8, 11, 13, 26):
            length = 2*s - 1
            for e in range(5):
                t = (p+1)*p**e
                cutoff = length*max(e, 1) + 1
                rows = exponents(p, cutoff, [(0, s), (t, s)])
                assert rows[-1] < cutoff
                assert sum(rows) == s*s*e + 2*sum(factorial_order(i, b) for i in range(s))
                if not e:
                    assert rows[-1] == factorial_order(s-1, b)
                else:
                    loss = length*e - rows[-1]
                    assert 0 <= loss <= valuation(comb(2*s-2, s-1), p)
                    losses += int(loss > 0)
                    largest = max(
                        (s+i-j)*e + factorial_order(j, b) - valuation(comb(s+i-j-1, i-j), p)
                        for i in range(s) for j in range(i+1)
                    )
                    assert rows[-1] == largest
                for k in range(6):
                    h = k*length if k else (s-1)//2
                    assert min(s, max(rows[-1]-h, 0)) == s*int(e > k)
                assert (max(rows[-1]-length, 0)+length-1)//length == max(e-1, 0)
                cases += 1
    assert losses > 0
    print(f"{cases} equal pairs passed, including {losses} strict binomial losses.")


def check_unequal():
    cases = 0
    for p, s in ((5, 1), (5, 4), (5, 26), (7, 7), (7, 9), (11, 3)):
        b = height_power(p)

        def total(n):
            return sum(factorial_order(i, b) for i in range(n))

        for e in (0, 1, 2, 4):
            tails = {}
            for ell in (4, 5):
                a = ell*s
                h = a + 2*s
                precision = (a+s)*max(e, 1)+1
                rows = exponents(p, precision, [(0, a), (p**e, s)])
                assert rows[-1] < precision
                assert sum(rows) == a*s*e + total(a) + total(s)
                tails[ell] = sum(max(0, x-h) for x in rows)
                assert tails[ell] == (a*s*(e-1)-2*s*s+total(s) if e >= 2 else 0)
                cases += 1
            assert tails[5]-tails[4] == s*s*max(e-1, 0)
    print(f"{cases} unequal pairs passed, including s > b in both reduction types.")


def check_clusters():
    cases = 0
    for p in (5, 7, 11, 13, 17, 19):
        for c in range(2, p+1):
            for s in range(1, p//c + 1):
                for e in (1, 2, 4):
                    centers = [(p+(2*j+p*j*j)*p**e, s) for j in range(c)]
                    rows = exponents(p, e*c*s, centers)
                    assert rows == [0]*s + [e*j for j in range(1, c*s) if j % c]
                    cases += 1
    print(f"{cases} equidistant clusters passed.")


def check_orbit():
    """Obtain residue ranks and formal coordinates from the rational orbit."""
    point = None
    parameters = [0]
    for _ in range(21):
        point = add(point, P)
        x, y = quotient(point)
        parameters.append(-x/y)
    for p in (5, 7, 11, 13, 17, 19, 163, 181):
        r = residue_rank(p)
        t = parameters[r]
        e = valuation(t.numerator, p) - valuation(t.denominator, p)
        assert e >= 1
        if p in (163, 181):
            assert r == 21 and e == (1 if p == 163 else 2)
            modulus = p**100
            gap = t.numerator * pow(t.denominator, -1, modulus) % modulus
            rows = exponents(p, 100, [(0, r), (gap, r)])
            assert rows == [0]*r + [e*j for j in range(1, 2*r, 2)]
            print(f"p={p} at rank {r}, largest exponent {rows[-1]}, depth {e}.")

        b = height_power(p)
        cache = {}

        def counts(c, s):
            if (c, s) not in cache:
                # In each disk use translation to the origin, then z = -x/y.
                centers = []
                for j in range(c):
                    z = parameters[j*r]
                    centers.append((z.numerator*pow(z.denominator, -1, p*p) % (p*p), s))
                rows = exponents(p, 2, centers)
                cache[c, s] = rows.count(0), rows.count(1)
            return cache[c, s]

        def layer(m, s):
            disks = [counts(len(range(i, m, r)), s) for i in range(min(r, m))]
            assert sum(x for x, _ in disks) == min(m, r)*min(s, b)
            first = sum(y for _, y in disks)
            expected = max(0, min(s, 2*b)-b)*min(m, r)
            if s < b and s % p and e == 1:
                expected += min(max(m-r, 0), r)
            assert first == expected
            return first

        for m in range(1, 23):
            for s in (1, 2, 3, 5, 7):
                layer(m, s)
        for n in range(1, 22):
            s = (n+1)//2
            difference = layer(n+1, s)-2*layer(n, s)+layer(n-1, s)
            assert difference == (int(n == r)-int(n == 2*r))*int(e == 1)
        if b <= 25:
            for s in (b-1, b, b+1, 2*b, 2*b+1):
                layer(r+1, s)
    print("Ranks, valuation-one counts and second differences passed on the first 22 centers.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check_pairs()
    check_unequal()
    check_clusters()
    check_orbit()
