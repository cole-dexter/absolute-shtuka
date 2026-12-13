"""Exact finite tests of deformation digits in supersingular formal logarithms."""
from math import comb


def valuation(n, p):
    assert n
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


def numerator_table(p, stages):
    """Return C(n) = n[T^n] log_E(T) mod p^(2*stages), T = -x/y.

    For 4i+6j+1=n the coefficient of A^i B^j is the multinomial
    (2i+3j)!/(i! j! (i+2j)!). Keep factorial units apart from p-powers.
    """
    limit = p**(2*stages-1)
    modulus = p**(2*stages)
    units, inverses, orders = [1], [1], [0]
    for k in range(1, limit//2+1):
        v = valuation(k, p)
        u = units[-1]*(k//p**v) % modulus
        units.append(u)
        inverses.append(pow(u, -1, modulus))
        orders.append(orders[-1]+v)
    powers = [p**i for i in range(2*stages)]

    def C(n, a, b):
        assert 1 <= n <= limit
        if n % 2 == 0:
            return 0
        q = n//2
        out = 0
        # 2i + 3j = q. A or B divisible by p gives a sparse sum.
        start, stop = (-q) % 3, q//2+1
        if a % p == 0:
            stop = min(stop, 2*stages)
        if b % p == 0:
            # Use only j = q mod 2, (q mod 2)+2, ... below 2*stages.
            start = max(start, (q-3*(q % 2))//2-3*(stages-1))
        if start >= stop:
            return 0
        # Increasing i by 3 decreases j by 2.
        term = pow(a, start, modulus)*pow(b, (q-2*start)//3, modulus) % modulus
        step = a**3*pow(b, -2, modulus) % modulus if b % p else None
        for i in range(start, stop, 3):
            j = (q-2*i)//3
            v = orders[q]-orders[i]-orders[j]-orders[i+2*j]
            if v < len(powers):
                u = units[q]*inverses[i]*inverses[j]*inverses[i+2*j]
                if step is None:
                    term = pow(a, i, modulus)*pow(b, j, modulus)
                out += u*powers[v]*term
            if step is not None:
                term = term*step % modulus
        return out % modulus

    # Cross-check the modular factorials against direct integer arithmetic.
    for n in range(1, min(250, limit)+1, 2):
        q = n//2
        for a, b in ((1, 4), (p, 576), (1, p)):
            exact = 0
            for i in range((-q) % 3, q//2+1, 3):
                j = (q-2*i)//3
                exact += comb(q, i)*comb(q-i, j)*a**i*b**j
            assert C(n, a, b) == exact % modulus
    return C


def move(curve, p, step):
    a, b = curve
    return (a+step, b) if b % p else (a, b+step)


def compare(C, p, curve, s):
    other = move(curve, p, p**s)
    odd, even = p**(2*s-1), p**(2*s-2)
    # Check every degree at the first two stages. Higher up, C(n) is
    # integral polynomial data, so v_p(n) < s automatically gives a
    # log difference divisible by p. Even degrees vanish identically.
    degrees = range(1, odd) if s <= 2 else range(p**s, odd, 2*p**s)
    for n in degrees:
        assert (C(n, *other)-C(n, *curve)) % p**(valuation(n, p)+1) == 0
    delta = C(odd, *other)-C(odd, *curve)
    assert valuation(delta, p) == 2*s-1

    # The rescaled even coefficient is C(even)/p^(s-1).
    value = C(even, *curve)
    assert valuation(value, p) == s-1
    assert (C(even, *other)-value) % p**(2*s-1) == 0
    if s > 1:
        # Scaling the differential by u multiplies the logarithm by u.
        # A lower digit of u remains visible after varying the curve.
        for t in range(1, s):
            scaled = (1+p**t)*C(even, *other)
            assert valuation(scaled-value, p) == s-1+t
    return delta//odd % p


def distinguish(C, p, curve, s):
    """Exhaust the p^s normalized lifts modulo p^(s+1)."""
    def coordinate(lift, j):
        odd, even = p**(2*j-1), p**(2*j-2)
        num, den = C(odd, *lift), C(even, *lift)
        assert num % p**j == 0 and valuation(den, p) == j-1
        # The sign (-1)^(j-1) cancels in C_j/U_j.
        return num//p**j * pow(den//p**(j-1), -1, p**j) % p**j

    labels, ratios = set(), set()
    for digit in range(p**s):
        lift = move(curve, p, p*digit)
        labels.add(C(p**(2*s-1), *lift)//p**s % p**s)
        ratio = coordinate(lift, s)
        if s > 1:
            assert ratio % p**(s-1) == coordinate(lift, s-1)
        ratios.add(ratio)
    assert len(labels) == len(ratios) == p**s
    return len(ratios)


def framed_profiles(C, curve):
    """Test (3) of JET-PRECISION.md at p=5 for every order through four."""
    p = 5
    sizes = []
    for m in range(1, 5):
        # Compare the predictions and the actual equivalence relations.
        # Multiplying by the unit part of n does not affect equality.
        moduli = [p**(1+valuation(n, p)) for n in range(1, p**m)]
        classes = {}
        for digit in range(p**2):
            lift = move(curve, p, p*digit)
            values = [C(n, *lift) for n in range(1, p**m)]
            for unit in range(1, p**2):
                if unit % p:
                    key = digit % p**(m//2), unit % p**((m+1)//2)
                    signature = tuple(unit*x % q for x, q in zip(values, moduli))
                    assert classes.setdefault(key, signature) == signature
        assert len(set(classes.values())) == len(classes) == (p-1)*p**(m-1)
        sizes.append(len(classes))
    print(f"p=5: 500 pairs of normalized lifts and differential units give {sizes} classes.")


def check():
    for p, curve, stages in [(5, (0, 576), 4), (7, (1, 0), 3),
                             (11, (0, 576), 3), (13, (1, 4), 3)]:
        a, b = curve
        assert (4*a**3+27*b**2) % p
        assert sum((y*y-x**3-a*x-b) % p == 0
                   for x in range(p) for y in range(p)) == p
        C = numerator_table(p, stages)
        residues = [compare(C, p, curve, s) for s in range(1, stages+1)]
        counts = [distinguish(C, p, curve, s) for s in range(1, 4 if p == 5 else 3)]
        assert all(v == (-1)**i*residues[0] % p for i, v in enumerate(residues))
        if p == 5:
            framed_profiles(C, curve)
        print(f"p={p}, (A,B)={curve}: first differing log residues {residues}, "
              f"distinct normalized lifts {counts}.")


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check()
